import { Router } from 'express';
import { register, login, logout, refresh } from '../services/auth.service.js';
import { authenticate, asyncHandler } from '../middleware.js';
import { me, changePassword } from '../services/auth.service.js';

export const authRouter = Router();

authRouter.post('/register', asyncHandler(register));
authRouter.post('/login', asyncHandler(login));
authRouter.post('/logout', asyncHandler(logout));
authRouter.post('/refresh', asyncHandler(refresh));
authRouter.get('/me', authenticate, asyncHandler(me));
authRouter.post('/change-password', authenticate, asyncHandler(changePassword));
