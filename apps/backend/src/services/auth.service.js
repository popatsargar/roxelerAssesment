import { prisma } from '../db.js';
import { comparePassword, hashPassword, signAccessToken, signRefreshToken, verifyRefreshToken } from '../auth.js';
import { namePattern, addressPattern, passwordPattern, validateEmail } from '../validation.js';

function assertUserPayload({ name, email, address, password }) {
  if (!namePattern.test(name || '')) throw Object.assign(new Error('Name must be 20 to 60 characters'), { status: 400 });
  if (!addressPattern.test(address || '')) throw Object.assign(new Error('Address must be up to 400 characters'), { status: 400 });
  if (!validateEmail(email || '')) throw Object.assign(new Error('Invalid email'), { status: 400 });
  if (!passwordPattern.test(password || '')) throw Object.assign(new Error('Password policy violation'), { status: 400 });
}

export async function register(req, res) {
  const { name, email, address, password, role = 'NORMAL_USER' } = req.body;
  assertUserPayload({ name, email, address, password });

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw Object.assign(new Error('Email already registered'), { status: 409 });

  const normalizedRole = role === 'SYSTEM_ADMIN' || role === 'STORE_OWNER' ? role : 'NORMAL_USER';
  const user = await prisma.user.create({ data: { name, email, address, role: normalizedRole, password: await hashPassword(password) } });
  const payload = { id: user.id, role: user.role, email: user.email };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  await prisma.user.update({ where: { id: user.id }, data: { refreshToken } });
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, accessToken, refreshToken });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const ok = await comparePassword(password || '', user.password);
  if (!ok) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const payload = { id: user.id, role: user.role, email: user.email };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  await prisma.user.update({ where: { id: user.id }, data: { refreshToken } });
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, accessToken, refreshToken });
}

export async function refresh(req, res) {
  const { refreshToken } = req.body;
  const payload = verifyRefreshToken(refreshToken);
  const user = await prisma.user.findUnique({ where: { id: payload.id } });
  if (!user || user.refreshToken !== refreshToken) throw Object.assign(new Error('Invalid refresh token'), { status: 401 });

  res.json({ accessToken: signAccessToken({ id: user.id, role: user.role, email: user.email }) });
}

export async function logout(req, res) {
  const { refreshToken } = req.body;
  if (refreshToken) {
    const payload = verifyRefreshToken(refreshToken);
    await prisma.user.update({ where: { id: payload.id }, data: { refreshToken: null } });
  }
  res.json({ message: 'Logged out' });
}

export async function me(req, res) {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { id: true, name: true, email: true, address: true, role: true, createdAt: true, updatedAt: true },
  });
  res.json({ user });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  if (!newPassword || !passwordPattern.test(newPassword)) {
    throw Object.assign(new Error('New password does not meet policy'), { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) throw Object.assign(new Error('User not found'), { status: 404 });

  const currentValid = await comparePassword(currentPassword || '', user.password);
  if (!currentValid) throw Object.assign(new Error('Current password is invalid'), { status: 401 });

  await prisma.user.update({ where: { id: user.id }, data: { password: await hashPassword(newPassword) } });
  res.json({ message: 'Password updated' });
}
