import { Router } from 'express';
import { z } from 'zod';
import { prisma } from './db';
import { env } from './env';
import { asyncHandler, pointsToBdt } from './util';
import { requireAuth, requireAdmin } from './auth';
import { normalizeBdPhone } from './phone';
import { payouts } from './payments';

/* ------------------------------------------------------------------ /me */
export const meRouter = Router();
meRouter.use(requireAuth);

meRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const p = await prisma.profile.findUnique({ where: { userId: req.auth!.sub } });
    if (!p) return res.status(404).json({ error: 'Profile not found' });
    res.json({
      id: p.userId,
      phone: p.phone,
      name: p.name,
      role: p.role,
      points: p.points,
      totalEarned: p.totalEarned,
      bdtValue: pointsToBdt(p.points),
      pointsPerBdt: env.rewardPointsPerBdt,
      minRedeemPoints: env.minRedeemPoints,
    });
  }),
);

/* -------------------------------------------------------------- /points */
export const pointsRouter = Router();
pointsRouter.use(requireAuth);

// Server-side clamp so a tampered client can't award huge amounts per event.
const MAX_AWARD_PER_SECTION = 300;

const earnSchema = z.object({
  sectionIndex: z.number().int().min(0).max(52),
  amount: z.number().int().min(0).max(10000),
});

// Idempotent per section: replaying the same section does not pay twice.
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
        const p = await tx.profile.findUnique({ where: { userId } });
        return { awarded: 0, points: p?.points ?? 0 };
      }
      await tx.pointEvent.create({ data: { userId, amount, reason } });
      const p = await tx.profile.update({
        where: { userId },
        data: { points: { increment: amount }, totalEarned: { increment: amount } },
      });
      return { awarded: amount, points: p.points };
    });

    res.json({ ok: true, ...result });
  }),
);

/* -------------------------------------------------------------- /events */
export const eventsRouter = Router();

const installSchema = z.object({
  deviceId: z.string().min(6).max(120),
  platform: z.enum(['web', 'android', 'ios']).optional(),
});
// Anonymous, once per device — the "downloads" proxy.
eventsRouter.post(
  '/install',
  asyncHandler(async (req, res) => {
    const parsed = installSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid request' });
    await prisma.install.upsert({
      where: { deviceId: parsed.data.deviceId },
      update: {},
      create: { deviceId: parsed.data.deviceId, platform: parsed.data.platform ?? 'web' },
    });
    res.json({ ok: true });
  }),
);

// requireAuth already refreshes lastSeenAt on every call — a heartbeat is just
// an authenticated no-op.
eventsRouter.post(
  '/heartbeat',
  requireAuth,
  asyncHandler(async (_req, res) => {
    res.json({ ok: true });
  }),
);

/* --------------------------------------------------------- /redemptions */
export const redemptionsRouter = Router();
redemptionsRouter.use(requireAuth);

const createSchema = z.object({
  points: z.number().int().positive(),
  provider: z.enum(['BKASH', 'NAGAD']),
  accountNumber: z.string().min(6).max(20),
});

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
      const p = await tx.profile.findUnique({ where: { userId } });
      if (!p || p.points < points) return { error: 'Not enough points.' as const };
      await tx.profile.update({ where: { userId }, data: { points: { decrement: points } } });
      const redemption = await tx.redemption.create({
        data: { userId, points, amountBdt, provider, accountNumber: account, status: 'PENDING' },
      });
      return { redemption };
    });

    if ('error' in result) return res.status(400).json({ error: result.error });
    res.status(201).json({ ok: true, redemption: result.redemption });
  }),
);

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

/* --------------------------------------------------------------- /admin */
export const adminRouter = Router();
adminRouter.use(requireAuth, requireAdmin);

adminRouter.get(
  '/stats',
  asyncHandler(async (_req, res) => {
    const now = Date.now();
    const activeSince = new Date(now - 5 * 60 * 1000);
    const dauSince = new Date(now - 24 * 60 * 60 * 1000);

    const [registeredUsers, totalInstalls, activeNow, dau, pendingRedemptions, pointAgg, paidAgg] =
      await Promise.all([
        prisma.profile.count(),
        prisma.install.count(),
        prisma.profile.count({ where: { lastSeenAt: { gte: activeSince } } }),
        prisma.profile.count({ where: { lastSeenAt: { gte: dauSince } } }),
        prisma.redemption.count({ where: { status: 'PENDING' } }),
        prisma.profile.aggregate({ _sum: { points: true, totalEarned: true } }),
        prisma.redemption.aggregate({ _sum: { amountBdt: true }, where: { status: 'PAID' } }),
      ]);

    res.json({
      downloads: totalInstalls,
      registeredUsers,
      activeNow,
      activeToday: dau,
      pointsOutstanding: pointAgg._sum.points ?? 0,
      pointsEarnedAllTime: pointAgg._sum.totalEarned ?? 0,
      pendingRedemptions,
      totalPaidBdt: paidAgg._sum.amountBdt ?? 0,
    });
  }),
);

adminRouter.get(
  '/users',
  asyncHandler(async (req, res) => {
    const sort = req.query.sort === 'points' ? 'points' : 'recent';
    const limit = Math.min(Number(req.query.limit) || 100, 500);
    const users = await prisma.profile.findMany({
      orderBy: sort === 'points' ? { points: 'desc' } : { lastSeenAt: 'desc' },
      take: limit,
    });
    res.json({
      users: users.map((u) => ({
        id: u.userId,
        phone: u.phone,
        name: u.name,
        role: u.role,
        points: u.points,
        totalEarned: u.totalEarned,
        createdAt: u.createdAt,
        lastSeenAt: u.lastSeenAt,
      })),
    });
  }),
);

adminRouter.get(
  '/redemptions',
  asyncHandler(async (req, res) => {
    const status = req.query.status as string | undefined;
    const valid = ['PENDING', 'APPROVED', 'REJECTED', 'PAID', 'FAILED'];
    const list = await prisma.redemption.findMany({
      where: status && valid.includes(status) ? { status: status as any } : undefined,
      orderBy: { createdAt: 'desc' },
      take: 200,
      include: { profile: { select: { phone: true, name: true } } },
    });
    // Keep the wire shape the admin portal expects (`user.phone/name`).
    res.json({
      redemptions: list.map(({ profile, ...r }) => ({ ...r, user: profile })),
    });
  }),
);

const decisionSchema = z.object({ note: z.string().max(400).optional() });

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
      await prisma.$transaction([
        prisma.profile.update({
          where: { userId: redemption.userId },
          data: { points: { increment: redemption.points } },
        }),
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

adminRouter.post(
  '/redemptions/:id/reject',
  asyncHandler(async (req, res) => {
    const note = decisionSchema.safeParse(req.body).data?.note;
    const redemption = await prisma.redemption.findUnique({ where: { id: req.params.id } });
    if (!redemption) return res.status(404).json({ error: 'Not found' });
    if (redemption.status !== 'PENDING') return res.status(409).json({ error: 'Already processed' });

    const [, updated] = await prisma.$transaction([
      prisma.profile.update({
        where: { userId: redemption.userId },
        data: { points: { increment: redemption.points } },
      }),
      prisma.redemption.update({
        where: { id: redemption.id },
        data: { status: 'REJECTED', reviewedById: req.auth!.sub, reviewedAt: new Date(), note: note ?? null },
      }),
    ]);
    res.json({ ok: true, redemption: updated });
  }),
);
