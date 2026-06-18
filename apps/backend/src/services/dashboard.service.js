import { prisma } from '../db.js';

function ratingSummary(ratings) {
  const total = ratings.length;
  const average = total ? ratings.reduce((sum, item) => sum + item.rating, 0) / total : 0;
  return { total, average };
}

export async function getAdminDashboard(_req, res) {
  const [users, stores, ratings, recentRatings] = await Promise.all([
    prisma.user.count(),
    prisma.store.count(),
    prisma.rating.count(),
    prisma.rating.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { id: true, name: true, email: true } }, store: { select: { id: true, name: true } } },
    }),
  ]);

  res.json({
    totals: { users, stores, ratings },
    recentRatings,
  });
}

export async function getOwnerDashboard(req, res) {
  const store = await prisma.store.findFirst({
    where: { ownerId: req.user.id },
    include: {
      ratings: {
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { id: true, name: true, email: true } } },
      },
    },
  });

  if (!store) {
    return res.json({ store: null, summary: { total: 0, average: 0 }, recentRatings: [] });
  }

  const summary = ratingSummary(store.ratings);
  res.json({
    store: { id: store.id, name: store.name, address: store.address, email: store.email },
    summary,
    recentRatings: store.ratings.slice(0, 10),
  });
}