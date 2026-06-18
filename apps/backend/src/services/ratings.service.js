import { prisma } from '../db.js';

export async function upsertRating(req, res) {
  const ratingValue = Number(req.body.rating);
  if (!Number.isInteger(ratingValue) || ratingValue < 1 || ratingValue > 5) {
    throw Object.assign(new Error('Rating must be between 1 and 5'), { status: 400 });
  }

  const storeId = req.body.storeId;
  const userId = req.user.id;
  const rating = await prisma.rating.upsert({
    where: { userId_storeId: { userId, storeId } },
    update: { rating: ratingValue },
    create: { userId, storeId, rating: ratingValue },
    include: { user: true, store: true },
  });

  res.json(rating);
}

export async function getStoreRatings(req, res) {
  const ratings = await prisma.rating.findMany({ where: { storeId: req.params.storeId }, include: { user: true } });
  res.json(ratings);
}
