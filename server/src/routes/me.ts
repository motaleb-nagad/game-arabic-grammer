import { Router } from 'express';
import { prisma } from '../db';
import { asyncHandler } from '../util/http';
import { requireAuth } from '../auth/middleware';
import { pointsToBdt } from '../util/points';
import { env } from '../env';

export const meRouter = Router();
meRouter.use(requireAuth);

// GET /me  -> profile + points + BDT value
meRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.auth!.sub } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({
      id: user.id,
      phone: user.phone,
      name: user.name,
      role: user.role,
      points: user.points,
      totalEarned: user.totalEarned,
      bdtValue: pointsToBdt(user.points),
      pointsPerBdt: env.rewardPointsPerBdt,
      minRedeemPoints: env.minRedeemPoints,
    });
  }),
);
