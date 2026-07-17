import type { NextFunction, Request, Response } from 'express';
import { env } from './env';

// Wraps an async route so thrown errors reach the Express error handler.
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>,
) {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
}

export function pointsToBdt(points: number): number {
  return Math.floor(points / env.rewardPointsPerBdt);
}
