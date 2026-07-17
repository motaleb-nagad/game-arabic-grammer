import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { asyncHandler } from '../util/http';
import { requireAuth } from '../auth/middleware';

export const eventsRouter = Router();

// POST /events/install  { deviceId, platform? }  (anonymous, once per device)
// Tracks unique first-opens as a "downloads" proxy. The official download count
// still comes from the Play Store / App Store dashboards.
const installSchema = z.object({
  deviceId: z.string().min(6).max(120),
  platform: z.enum(['web', 'android', 'ios']).optional(),
});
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

// POST /events/heartbeat  (authed) — marks the user active "now".
eventsRouter.post(
  '/heartbeat',
  requireAuth,
  asyncHandler(async (req, res) => {
    await prisma.user.update({ where: { id: req.auth!.sub }, data: { lastSeenAt: new Date() } });
    res.json({ ok: true });
  }),
);
