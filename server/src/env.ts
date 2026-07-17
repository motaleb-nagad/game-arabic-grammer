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
  port: int('PORT', 8080),
  nodeEnv: str('NODE_ENV', 'development'),
  isProd: str('NODE_ENV', 'development') === 'production',
  corsOrigins: list('CORS_ORIGINS', 'http://localhost:5173,http://localhost:4173'),

  jwtSecret: str('JWT_SECRET', 'dev-only-change-me'),
  jwtExpiresIn: str('JWT_EXPIRES_IN', '30d'),
  adminPhones: list('ADMIN_PHONES', ''),

  otpTtlSeconds: int('OTP_TTL_SECONDS', 300),
  otpMaxAttempts: int('OTP_MAX_ATTEMPTS', 5),
  otpResendCooldownSeconds: int('OTP_RESEND_COOLDOWN_SECONDS', 60),
  smsProvider: str('SMS_PROVIDER', 'mock'),

  rewardPointsPerBdt: int('REWARD_POINTS_PER_BDT', 100),
  minRedeemPoints: int('MIN_REDEEM_POINTS', 1000),
  payoutProvider: str('PAYOUT_PROVIDER', 'mock'),

  bkash: {
    baseUrl: process.env.BKASH_BASE_URL ?? '',
    appKey: process.env.BKASH_APP_KEY ?? '',
    appSecret: process.env.BKASH_APP_SECRET ?? '',
    username: process.env.BKASH_USERNAME ?? '',
    password: process.env.BKASH_PASSWORD ?? '',
  },
  nagad: {
    baseUrl: process.env.NAGAD_BASE_URL ?? '',
    merchantId: process.env.NAGAD_MERCHANT_ID ?? '',
    pgPublicKey: process.env.NAGAD_PG_PUBLIC_KEY ?? '',
    merchantPrivateKey: process.env.NAGAD_MERCHANT_PRIVATE_KEY ?? '',
  },
};

// If true, dev-only conveniences (like returning the OTP in the API response).
export const devConveniences = !env.isProd;
