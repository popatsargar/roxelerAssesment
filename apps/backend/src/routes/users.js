import { Router } from 'express';
import { authenticate, authorize, asyncHandler } from '../middleware.js';
import { listUsers, createUser, getUser, updateUser, deleteUser } from '../services/users.service.js';
import { updateMe } from '../services/users.service.js';
import { getAdminDashboard } from '../services/dashboard.service.js';

export const usersRouter = Router();

usersRouter.use(authenticate);
usersRouter.put('/me', asyncHandler(updateMe));
usersRouter.get('/dashboard/admin', authorize('SYSTEM_ADMIN'), asyncHandler(getAdminDashboard));
usersRouter.get('/', authorize('SYSTEM_ADMIN'), asyncHandler(listUsers));
usersRouter.post('/', authorize('SYSTEM_ADMIN'), asyncHandler(createUser));
usersRouter.get('/:id', asyncHandler(getUser));
usersRouter.put('/:id', asyncHandler(updateUser));
usersRouter.delete('/:id', authorize('SYSTEM_ADMIN'), asyncHandler(deleteUser));
