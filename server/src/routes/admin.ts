import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { asyncHandler } from '../util/http';
import { requireAuth, requireAdmin } from '../auth/middleware';
import { payouts } from '../payments';

export const adminRouter = Router();
adminRouter.use(requireAuth, requireAdmin);

// GET /admin/stats — headline numbers for the dashboard.
adminRouter.get(
  '/stats',
  asyncHandler(async (_req, res) => {
    const now = Date.now();
    const activeSince = new Date(now - 5 * 60 * 1000); // 5 min
    const dauSince = new Date(now - 24 * 60 * 60 * 1000); // 24 h

    const [totalUsers, totalInstalls, activeNow, dau, pendingRedemptions, pointAgg, paidAgg] =
      await Promise.all([
        prisma.user.count(),
        prisma.install.count(),
        prisma.user.count({ where: { lastSeenAt: { gte: activeSince } } }),
        prisma.user.count({ where: { lastSeenAt: { gte: dauSince } } }),
        prisma.redemption.count({ where: { status: 'PENDING' } }),
        prisma.user.aggregate({ _sum: { points: true, totalEarned: true } }),
        prisma.redemption.aggregate({ _sum: { amountBdt: true }, where: { status: 'PAID' } }),
      ]);

    res.json({
      downloads: totalInstalls,
      registeredUsers: totalUsers,
      activeNow,
      activeToday: dau,
      pointsOutstanding: pointAgg._sum.points ?? 0,
      pointsEarnedAllTime: pointAgg._sum.totalEarned ?? 0,
      pendingRedemptions,
      totalPaidBdt: paidAgg._sum.amountBdt ?? 0,
    });
  }),
);

// GET /admin/users?sort=points|recent&limit=
adminRouter.get(
  '/users',
  asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'points' ? 'points' : 'recent';
    const limit = Math.min(Number(req.query.limit) || 100, 500);
    const users = await prisma.user.findMany({
      orderBy: sort === 'points' ? { points: 'desc' } : { lastSeenAt: 'desc' },
      take: limit,
      select: {
        id: true,
        phone: true,
        name: true,
        role: true,
        points: true,
        totalEarned: true,
        createdAt: true,
        lastSeenAt: true,
      },
    });
    res.json({ users });
  }),
);

// GET /admin/redemptions?status=PENDING
adminRouter.get(
  '/redemptions',
  asyncHandler(async (req, res) => {
    const status = req.query.status as string | undefined;
    const valid = ['PENDING', 'APPROVED', 'REJECTED', 'PAID', 'FAILED'];
    const list = await prisma.redemption.findMany({
      where: status && valid.includes(status) ? { status: status as any } : undefined,
      orderBy: { createdAt: 'desc' },
      take: 200,
      include: { user: { select: { phone: true, name: true } } },
    });
    res.json({ redemptions: list });
  }),
);

const decisionSchema = z.object({ note: z.string().max(400).optional() });

// POST /admin/redemptions/:id/approve — runs the payout, marks PAID (or FAILED).
adminRouter.post(
  '/redemptions/:id/approve',
  asyncHandler(async (req, res) => {
    const note = decisionSchema.safeParse(req.body).data?.note;
    const redemption = await prisma.redemption.findUnique({ where: { id: req.params.id } });
    if (!redemption) return res.status(404).json({ error: 'Not found' });
    if (redemption.status !== 'PENDING') return res.status(409).json({ error: 'Already processed' });

    let result;
    try {
      result = await payouts.disburse({
        amountBdt: redemption.amountBdt,
        provider: redemption.provider,
        accountNumber: redemption.accountNumber,
        reference: redemption.id,
      });
    } catch (e) {
      result = { ok: false, ref: '', error: e instanceof Error ? e.message : 'payout error' };
    }

    if (!result.ok) {
      // Refund the reserved points and mark the request FAILED.
      await prisma.$transaction([
        prisma.user.update({ where: { id: redemption.userId }, data: { points: { increment: redemption.points } } }),
        prisma.redemption.update({
          where: { id: redemption.id },
          data: {
            status: 'FAILED',
            reviewedById: req.auth!.sub,
            reviewedAt: new Date(),
            note: note ?? result.error ?? 'Payout failed',
          },
        }),
      ]);
      return res.status(502).json({ error: 'Payout failed', detail: result.error });
    }

    const updated = await prisma.redemption.update({
      where: { id: redemption.id },
      data: {
        status: 'PAID',
        payoutRef: result.ref,
        reviewedById: req.auth!.sub,
        reviewedAt: new Date(),
        note: note ?? null,
      },
    });
    res.json({ ok: true, redemption: updated });
  }),
);

// POST /admin/redemptions/:id/reject — refunds points, marks REJECTED.
adminRouter.post(
  '/redemptions/:id/reject',
  asyncHandler(async (req, res) => {
    const note = decisionSchema.safeParse(req.body).data?.note;
    const redemption = await prisma.redemption.findUnique({ where: { id: req.params.id } });
    if (!redemption) return res.status(404).json({ error: 'Not found' });
    if (redemption.status !== 'PENDING') return res.status(409).json({ error: 'Already processed' });

    const [, updated] = await prisma.$transaction([
      prisma.user.update({ where: { id: redemption.userId }, data: { points: { increment: redemption.points } } }),
      prisma.redemption.update({
        where: { id: redemption.id },
        data: { status: 'REJECTED', reviewedById: req.auth!.sub, reviewedAt: new Date(), note: note ?? null },
      }),
    ]);
    res.json({ ok: true, redemption: updated });
  }),
);
