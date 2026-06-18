import { Router } from 'express';
import { authenticate, authorize, asyncHandler } from '../middleware.js';
import { listStores, createStore, getStore, updateStore, deleteStore } from '../services/stores.service.js';
import { getOwnerDashboard } from '../services/dashboard.service.js';

export const storesRouter = Router();

storesRouter.get('/', authenticate, asyncHandler(listStores));
storesRouter.get('/dashboard/owner', authenticate, authorize('STORE_OWNER'), asyncHandler(getOwnerDashboard));
storesRouter.get('/:id', authenticate, asyncHandler(getStore));
storesRouter.post('/', authenticate, authorize('SYSTEM_ADMIN'), asyncHandler(createStore));
storesRouter.put('/:id', authenticate, authorize('SYSTEM_ADMIN'), asyncHandler(updateStore));
storesRouter.delete('/:id', authenticate, authorize('SYSTEM_ADMIN'), asyncHandler(deleteStore));
