import bcrypt from 'bcryptjs';
import { prisma } from '../db';
import { env } from '../env';

export function generateCode(): string {
  // 6-digit numeric code, zero-padded.
  return String(Math.floor(100000 + Math.random() * 900000));
}

// Returns the plaintext code (to hand to the SMS provider) after persisting a
// hashed copy. Enforces a resend cooldown per phone.
export async function issueOtp(phone: string): Promise<string> {
  const recent = await prisma.otpCode.findFirst({
    where: { phone, consumedAt: null },
    orderBy: { createdAt: 'desc' },
  });
  if (recent) {
    const ageMs = Date.now() - recent.createdAt.getTime();
    if (ageMs < env.otpResendCooldownSeconds * 1000) {
      const wait = Math.ceil((env.otpResendCooldownSeconds * 1000 - ageMs) / 1000);
      const err = new Error(`Please wait ${wait}s before requesting another code.`);
      (err as any).status = 429;
      throw err;
    }
  }

  const code = generateCode();
  const codeHash = await bcrypt.hash(code, 10);
  await prisma.otpCode.create({
    data: {
      phone,
      codeHash,
      expiresAt: new Date(Date.now() + env.otpTtlSeconds * 1000),
    },
  });
  return code;
}

export type OtpCheck =
  | { ok: true }
  | { ok: false; reason: 'expired' | 'invalid' | 'too_many_attempts' | 'not_found' };

// Verifies and consumes the latest active OTP for a phone.
export async function verifyOtp(phone: string, code: string): Promise<OtpCheck> {
  const otp = await prisma.otpCode.findFirst({
    where: { phone, consumedAt: null },
    orderBy: { createdAt: 'desc' },
  });
  if (!otp) return { ok: false, reason: 'not_found' };
  if (otp.expiresAt.getTime() < Date.now()) return { ok: false, reason: 'expired' };
  if (otp.attempts >= env.otpMaxAttempts) return { ok: false, reason: 'too_many_attempts' };

  const match = await bcrypt.compare(code, otp.codeHash);
  if (!match) {
    await prisma.otpCode.update({ where: { id: otp.id }, data: { attempts: { increment: 1 } } });
    return { ok: false, reason: 'invalid' };
  }
  await prisma.otpCode.update({ where: { id: otp.id }, data: { consumedAt: new Date() } });
  return { ok: true };
}
