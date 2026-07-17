import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { asyncHandler } from '../util/http';
import { requireAuth } from '../auth/middleware';

export const pointsRouter = Router();
pointsRouter.use(requireAuth);

// Server-side clamp so a tampered client can't award huge amounts per event.
const MAX_AWARD_PER_SECTION = 300;

const earnSchema = z.object({
  sectionIndex: z.number().int().min(0).max(52),
  amount: z.number().int().min(0).max(10000),
});

// POST /points/earn  { sectionIndex, amount }
// Idempotent per section: replaying the same section does not pay twice, which
// blocks the most obvious farming. (A future hardening is fully
// server-authoritative scoring rather than trusting the client amount.)
pointsRouter.post(
  '/earn',
  asyncHandler(async (req, res) => {
    const parsed = earnSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid request' });
    const { sectionIndex } = parsed.data;
    const amount = Math.min(parsed.data.amount, MAX_AWARD_PER_SECTION);
    const reason = `section_complete:${sectionIndex}`;
    const userId = req.auth!.sub;

    const result = await prisma.$transaction(async (tx) => {
      const already = await tx.pointEvent.findFirst({ where: { userId, reason } });
      if (already) {
        const u = await tx.user.findUnique({ where: { id: userId } });
        return { awarded: 0, points: u?.points ?? 0 };
      }
      await tx.pointEvent.create({ data: { userId, amount, reason } });
      const u = await tx.user.update({
        where: { id: userId },
        data: { points: { increment: amount }, totalEarned: { increment: amount }, lastSeenAt: new Date() },
      });
      return { awarded: amount, points: u.points };
    });

    res.json({ ok: true, ...result });
  }),
);
