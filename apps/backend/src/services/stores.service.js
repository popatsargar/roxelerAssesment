import { prisma } from '../db.js';
import { namePattern, addressPattern, validateEmail } from '../validation.js';

export async function listStores(req, res) {
  const stores = await prisma.store.findMany({
    include: {
      ratings: true,
      owner: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  const userRatingMap = new Map();
  if (req.user?.role === 'NORMAL_USER') {
    const personalRatings = await prisma.rating.findMany({ where: { userId: req.user.id } });
    personalRatings.forEach((rating) => userRatingMap.set(rating.storeId, rating.rating));
  }

  const data = stores.map((store) => {
    const averageRating = store.ratings.length
      ? store.ratings.reduce((sum, item) => sum + item.rating, 0) / store.ratings.length
      : 0;

    return {
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      owner: store.owner,
      averageRating,
      totalRatings: store.ratings.length,
      myRating: userRatingMap.get(store.id) || null,
    };
  });

  res.json({ data });
}

export async function createStore(req, res) {
  const { name, email, address, ownerId = null } = req.body;
  if (!namePattern.test(name || '')) throw Object.assign(new Error('Invalid name'), { status: 400 });
  if (!addressPattern.test(address || '')) throw Object.assign(new Error('Invalid address'), { status: 400 });
  if (!validateEmail(email || '')) throw Object.assign(new Error('Invalid email'), { status: 400 });
  const store = await prisma.store.create({ data: { name, email, address, ownerId } });
  res.status(201).json(store);
}

export async function getStore(req, res) {
  const store = await prisma.store.findUnique({ where: { id: req.params.id }, include: { ratings: { include: { user: true } }, owner: true } });
  if (!store) throw Object.assign(new Error('Store not found'), { status: 404 });
  const averageRating = store.ratings.length ? store.ratings.reduce((sum, item) => sum + item.rating, 0) / store.ratings.length : 0;
  const myRating = req.user?.role === 'NORMAL_USER'
    ? await prisma.rating.findUnique({ where: { userId_storeId: { userId: req.user.id, storeId: store.id } } })
    : null;

  res.json({
    ...store,
    averageRating,
    myRating: myRating?.rating || null,
  });
}

export async function updateStore(req, res) {
  const store = await prisma.store.update({ where: { id: req.params.id }, data: req.body });
  res.json(store);
}

export async function deleteStore(req, res) {
  await prisma.store.delete({ where: { id: req.params.id } });
  res.json({ message: 'Deleted' });
}
