import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { prisma } from '../db';
import { env, devConveniences } from '../env';
import { asyncHandler } from '../util/http';
import { normalizeBdPhone } from '../util/phone';
import { issueOtp, verifyOtp } from '../auth/otp';
import { signToken } from '../auth/jwt';
import { sms } from '../sms';

export const authRouter = Router();

// Rate-limit OTP endpoints to blunt SMS-bombing / brute force.
const otpLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
});
authRouter.use(otpLimiter);

const phoneSchema = z.object({ phone: z.string().min(6).max(20) });
const verifySchema = phoneSchema.extend({ code: z.string().regex(/^\d{6}$/), name: z.string().max(80).optional() });

// POST /auth/request-otp  { phone }
authRouter.post(
  '/request-otp',
  asyncHandler(async (req, res) => {
    const parsed = phoneSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid request' });
    const phone = normalizeBdPhone(parsed.data.phone);
    if (!phone) return res.status(400).json({ error: 'Enter a valid Bangladeshi mobile number' });

    const code = await issueOtp(phone);
    await sms.send(phone, `Your Nahw Quest code is ${code}. It expires in ${Math.floor(env.otpTtlSeconds / 60)} minutes.`);

    // In non-production the mock provider can't deliver a real SMS, so return
    // the code to make the login flow testable. Never do this in production.
    res.json({ ok: true, ...(devConveniences && sms.name === 'mock' ? { devCode: code } : {}) });
  }),
);

// POST /auth/verify-otp  { phone, code, name? }  -> { token, user }
authRouter.post(
  '/verify-otp',
  asyncHandler(async (req, res) => {
    const parsed = verifySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid request' });
    const phone = normalizeBdPhone(parsed.data.phone);
    if (!phone) return res.status(400).json({ error: 'Enter a valid Bangladeshi mobile number' });

    const check = await verifyOtp(phone, parsed.data.code);
    if (!check.ok) {
      const messages: Record<string, string> = {
        expired: 'Code expired — request a new one.',
        invalid: 'Incorrect code.',
        too_many_attempts: 'Too many attempts — request a new code.',
        not_found: 'Request a code first.',
      };
      return res.status(400).json({ error: messages[check.reason] });
    }

    const isAdmin = env.adminPhones.includes(phone);
    const user = await prisma.user.upsert({
      where: { phone },
      update: {
        lastSeenAt: new Date(),
        ...(parsed.data.name ? { name: parsed.data.name } : {}),
        ...(isAdmin ? { role: 'ADMIN' as const } : {}),
      },
      create: {
        phone,
        name: parsed.data.name ?? null,
        role: isAdmin ? 'ADMIN' : 'STUDENT',
      },
    });

    const token = signToken({ sub: user.id, role: user.role });
    res.json({
      token,
      user: { id: user.id, phone: user.phone, name: user.name, role: user.role, points: user.points },
    });
  }),
);
