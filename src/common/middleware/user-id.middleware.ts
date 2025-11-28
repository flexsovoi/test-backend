import { NextFunction, Response } from 'express';
import { RequestWithUserId } from '../types/middleware.types';
export function userIdMiddleware(
  req: RequestWithUserId,
  res: Response,
  next: NextFunction,
) {
  const userId = req.headers['x-user-id'];

  if (userId) {
    req.userId = parseInt(userId as string, 10);
  }

  next();
}
