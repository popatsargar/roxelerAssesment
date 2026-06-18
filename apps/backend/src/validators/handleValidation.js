import { validationResult } from 'express-validator';
import { AppError } from '../utils/appError.js';

export function handleValidation(request, _response, next) {
  const result = validationResult(request);
  if (!result.isEmpty()) {
    return next(new AppError(result.array().map((item) => item.msg).join(', '), 400));
  }
  return next();
}
