import { Router } from 'express';
import { authenticate, authorize, asyncHandler } from '../middleware.js';
import { upsertRating, getStoreRatings } from '../services/ratings.service.js';

export const ratingsRouter = Router();

ratingsRouter.post('/', authenticate, authorize('NORMAL_USER'), asyncHandler(upsertRating));
ratingsRouter.put('/:id', authenticate, authorize('NORMAL_USER'), asyncHandler(upsertRating));
ratingsRouter.get('/store/:storeId', authenticate, asyncHandler(getStoreRatings));
