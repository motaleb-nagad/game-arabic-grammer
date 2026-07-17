import express, { type NextFunction, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { env, devConveniences } from './env';
import { normalizeBdPhone } from './phone';

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

// JWT carries phone + name so downstream services (core) can keep a local
// profile without a synchronous call back to auth.
export interface JwtClaims {
  sub: string;
  role: 'STUDENT' | 'ADMIN';
  phone: string;
  name: string | null;
}

function signToken(claims: JwtClaims): string {
  return jwt.sign(claims, env.jwtSecret, { expiresIn: env.jwtExpiresIn } as SignOptions);
}

async function sendSms(to: string, message: string): Promise<{ delivered: boolean }> {
  try {
    const res = await fetch(`${env.notificationUrl}/send`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ to, message }),
    });
    return { delivered: res.ok };
  } catch {
    // Notification service unreachable — in dev the code is still returned in
    // the API response, so login remains testable.
    // eslint-disable-next-line no-console
    console.warn(`[auth] notification-service unreachable; SMS to ${to} not sent`);
    return { delivered: false };
  }
}

const otpLimiter = rateLimit({ windowMs: 10 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false });

app.get('/health', (_req, res) => res.json({ ok: true, service: 'auth', env: env.nodeEnv }));

const phoneSchema = z.object({ phone: z.string().min(6).max(20) });
const verifySchema = phoneSchema.extend({
  code: z.string().regex(/^\d{6}$/),
  name: z.string().max(80).optional(),
});

// POST /auth/request-otp  { phone }
app.post('/auth/request-otp', otpLimiter, async (req, res, next) => {
  try {
    const parsed = phoneSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid request' });
    const phone = normalizeBdPhone(parsed.data.phone);
    if (!phone) return res.status(400).json({ error: 'Enter a valid Bangladeshi mobile number' });

    // Resend cooldown per phone.
    const recent = await prisma.otpCode.findFirst({
      where: { phone, consumedAt: null },
      orderBy: { createdAt: 'desc' },
    });
    if (recent) {
      const ageMs = Date.now() - recent.createdAt.getTime();
      if (ageMs < env.otpResendCooldownSeconds * 1000) {
        const wait = Math.ceil((env.otpResendCooldownSeconds * 1000 - ageMs) / 1000);
        return res.status(429).json({ error: `Please wait ${wait}s before requesting another code.` });
      }
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    const codeHash = await bcrypt.hash(code, 10);
    await prisma.otpCode.create({
      data: { phone, codeHash, expiresAt: new Date(Date.now() + env.otpTtlSeconds * 1000) },
    });

    const { delivered } = await sendSms(
      phone,
      `Your Nahw Quest code is ${code}. It expires in ${Math.floor(env.otpTtlSeconds / 60)} minutes.`,
    );

    // In non-production return the code so the flow is testable without a
    // configured SMS gateway. Never enabled in production builds.
    res.json({ ok: true, ...(devConveniences ? { devCode: code, delivered } : {}) });
  } catch (e) {
    next(e);
  }
});

// POST /auth/verify-otp  { phone, code, name? }  -> { token, user }
app.post('/auth/verify-otp', otpLimiter, async (req, res, next) => {
  try {
    const parsed = verifySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid request' });
    const phone = normalizeBdPhone(parsed.data.phone);
    if (!phone) return res.status(400).json({ error: 'Enter a valid Bangladeshi mobile number' });

    const otp = await prisma.otpCode.findFirst({
      where: { phone, consumedAt: null },
      orderBy: { createdAt: 'desc' },
    });
    if (!otp) return res.status(400).json({ error: 'Request a code first.' });
    if (otp.expiresAt.getTime() < Date.now()) return res.status(400).json({ error: 'Code expired — request a new one.' });
    if (otp.attempts >= env.otpMaxAttempts) return res.status(400).json({ error: 'Too many attempts — request a new code.' });

    const match = await bcrypt.compare(parsed.data.code, otp.codeHash);
    if (!match) {
      await prisma.otpCode.update({ where: { id: otp.id }, data: { attempts: { increment: 1 } } });
      return res.status(400).json({ error: 'Incorrect code.' });
    }
    await prisma.otpCode.update({ where: { id: otp.id }, data: { consumedAt: new Date() } });

    const isAdmin = env.adminPhones.includes(phone);
    const user = await prisma.user.upsert({
      where: { phone },
      update: {
        ...(parsed.data.name ? { name: parsed.data.name } : {}),
        ...(isAdmin ? { role: 'ADMIN' as const } : {}),
      },
      create: { phone, name: parsed.data.name ?? null, role: isAdmin ? 'ADMIN' : 'STUDENT' },
    });

    const token = signToken({ sub: user.id, role: user.role, phone: user.phone, name: user.name });
    res.json({
      token,
      user: { id: user.id, phone: user.phone, name: user.name, role: user.role, points: 0 },
    });
  } catch (e) {
    next(e);
  }
});

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ error: err?.message ?? 'Internal error' });
});

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`auth-service on :${env.port} [env=${env.nodeEnv}]`);
});
