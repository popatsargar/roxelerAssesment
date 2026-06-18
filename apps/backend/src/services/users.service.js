import { prisma } from '../db.js';
import { hashPassword } from '../auth.js';
import { namePattern, addressPattern, passwordPattern, validateEmail } from '../validation.js';

export async function listUsers(req, res) {
  const users = await prisma.user.findMany({ select: { id: true, name: true, email: true, address: true, role: true, createdAt: true, updatedAt: true } });
  res.json(users);
}

export async function createUser(req, res) {
  const { name, email, address, password, role = 'NORMAL_USER' } = req.body;
  if (!namePattern.test(name || '')) throw Object.assign(new Error('Invalid name'), { status: 400 });
  if (!addressPattern.test(address || '')) throw Object.assign(new Error('Invalid address'), { status: 400 });
  if (!validateEmail(email || '')) throw Object.assign(new Error('Invalid email'), { status: 400 });
  if (!passwordPattern.test(password || '')) throw Object.assign(new Error('Invalid password'), { status: 400 });

  const normalizedRole = role === 'SYSTEM_ADMIN' || role === 'STORE_OWNER' ? role : 'NORMAL_USER';
  const user = await prisma.user.create({ data: { name, email, address, role: normalizedRole, password: await hashPassword(password) } });
  res.status(201).json({ id: user.id });
}

export async function getUser(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.params.id }, include: { ratings: true, stores: true } });
  if (!user) throw Object.assign(new Error('User not found'), { status: 404 });
  res.json(user);
}

export async function updateUser(req, res) {
  const data = { ...req.body };
  if (data.password) data.password = await hashPassword(data.password);
  const user = await prisma.user.update({ where: { id: req.params.id }, data });
  res.json({ id: user.id });
}

export async function updateMe(req, res) {
  const { name, address, email } = req.body;
  const data = {};

  if (name !== undefined) {
    if (!namePattern.test(name)) throw Object.assign(new Error('Invalid name'), { status: 400 });
    data.name = name;
  }

  if (address !== undefined) {
    if (!addressPattern.test(address)) throw Object.assign(new Error('Invalid address'), { status: 400 });
    data.address = address;
  }

  if (email !== undefined) {
    if (!validateEmail(email)) throw Object.assign(new Error('Invalid email'), { status: 400 });
    data.email = email;
  }

  const user = await prisma.user.update({ where: { id: req.user.id }, data });
  res.json({ user: { id: user.id, name: user.name, email: user.email, address: user.address, role: user.role } });
}

export async function deleteUser(req, res) {
  await prisma.user.delete({ where: { id: req.params.id } });
  res.json({ message: 'Deleted' });
}
