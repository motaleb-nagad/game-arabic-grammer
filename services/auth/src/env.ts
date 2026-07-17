import dotenv from 'dotenv';

dotenv.config();

function str(key: string, def?: string): string {
  const v = process.env[key] ?? def;
  if (v === undefined) throw new Error(`Missing required env var: ${key}`);
  return v;
}
function int(key: string, def: number): number {
  const v = process.env[key];
  if (v === undefined || v === '') return def;
  const n = Number(v);
  if (Number.isNaN(n)) throw new Error(`Env var ${key} must be a number`);
  return n;
}
function list(key: string, def = ''): string[] {
  return str(key, def)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export const env = {
  port: int('PORT', 8081),
  nodeEnv: str('NODE_ENV', 'development'),
  isProd: str('NODE_ENV', 'development') === 'production',

  jwtSecret: str('JWT_SECRET', 'dev-only-change-me'),
  jwtExpiresIn: str('JWT_EXPIRES_IN', '30d'),
  adminPhones: list('ADMIN_PHONES', ''),

  otpTtlSeconds: int('OTP_TTL_SECONDS', 300),
  otpMaxAttempts: int('OTP_MAX_ATTEMPTS', 5),
  otpResendCooldownSeconds: int('OTP_RESEND_COOLDOWN_SECONDS', 60),

  // notification-service base URL (internal). Auth never talks to an SMS
  // gateway directly — delivery is the notification service's job.
  notificationUrl: str('NOTIFICATION_URL', 'http://localhost:8083'),
};

export const devConveniences = !env.isProd;
