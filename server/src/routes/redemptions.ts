import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { env } from '../env';
import { asyncHandler } from '../util/http';
import { requireAuth } from '../auth/middleware';
import { normalizeBdPhone } from '../util/phone';
import { pointsToBdt } from '../util/points';

export const redemptionsRouter = Router();
redemptionsRouter.use(requireAuth);

const createSchema = z.object({
  points: z.number().int().positive(),
  provider: z.enum(['BKASH', 'NAGAD']),
  accountNumber: z.string().min(6).max(20),
});

// POST /redemptions  { points, provider, accountNumber }
// Reserves (deducts) the points immediately and opens a PENDING request for an
// admin to approve. Rejecting refunds the points.
redemptionsRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid request' });
    const { points, provider } = parsed.data;
    const account = normalizeBdPhone(parsed.data.accountNumber);
    if (!account) return res.status(400).json({ error: 'Enter a valid bKash/Nagad number' });

    if (points < env.minRedeemPoints) {
      return res.status(400).json({ error: `Minimum redemption is ${env.minRedeemPoints} points.` });
    }
    if (points % env.rewardPointsPerBdt !== 0) {
      return res.status(400).json({ error: `Points must be a multiple of ${env.rewardPointsPerBdt}.` });
    }
    const amountBdt = pointsToBdt(points);
    if (amountBdt < 1) return res.status(400).json({ error: 'Amount too small.' });

    const userId = req.auth!.sub;
    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user || user.points < points) return { error: 'Not enough points.' as const };
      await tx.user.update({ where: { id: userId }, data: { points: { decrement: points } } });
      const redemption = await tx.redemption.create({
        data: { userId, points, amountBdt, provider, accountNumber: account, status: 'PENDING' },
      });
      return { redemption };
    });

    if ('error' in result) return res.status(400).json({ error: result.error });
    res.status(201).json({ ok: true, redemption: result.redemption });
  }),
);

// GET /redemptions  — the current user's requests, newest first.
redemptionsRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const list = await prisma.redemption.findMany({
      where: { userId: req.auth!.sub },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ redemptions: list });
  }),
);
