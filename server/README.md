# Nahw Quest — Backend

Node + TypeScript + Express + Postgres (Prisma). Provides phone-OTP login,
server-side reward-points tracking, admin analytics, reward → BDT redemption,
and a **sandbox-ready** bKash/Nagad payout layer.

## Quick start

```bash
cd server
cp .env.example .env            # edit JWT_SECRET and ADMIN_PHONES
npm install
npm run db:up                   # start Postgres in Docker (or use your own)
npm run prisma:migrate          # create the schema
npm run seed                    # grant ADMIN to ADMIN_PHONES
npm run dev                     # http://localhost:8080
```

Health check: `GET /health` → `{ ok, sms, payout, env }`.

## How login works (phone OTP)

1. `POST /auth/request-otp { phone }` — issues a 6-digit code.
   The `mock` SMS provider logs it to the console; in non-production the code is
   also returned as `devCode` so you can test without a gateway.
2. `POST /auth/verify-otp { phone, code, name? }` — returns `{ token, user }`.
   Send `Authorization: Bearer <token>` on every authed request.

Numbers in `ADMIN_PHONES` are granted the `ADMIN` role automatically.

## API

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/request-otp` | — | Send login code |
| POST | `/auth/verify-otp` | — | Verify code, get JWT |
| GET | `/me` | user | Profile, points, BDT value |
| POST | `/points/earn` | user | Award points for a completed section (idempotent per section) |
| POST | `/events/install` | — | Record a unique install (downloads proxy) |
| POST | `/events/heartbeat` | user | Mark the user active now |
| POST | `/redemptions` | user | Request points → BDT payout |
| GET | `/redemptions` | user | My redemption requests |
| GET | `/admin/stats` | admin | Downloads, active users, points, payouts |
| GET | `/admin/users` | admin | Users (`?sort=points\|recent`) |
| GET | `/admin/redemptions` | admin | Requests (`?status=PENDING`) |
| POST | `/admin/redemptions/:id/approve` | admin | Pay out & mark PAID |
| POST | `/admin/redemptions/:id/reject` | admin | Refund points & mark REJECTED |

## Reward economy

- `REWARD_POINTS_PER_BDT` — points equal to ৳1 (default 100).
- `MIN_REDEEM_POINTS` — minimum balance to redeem (default 1000 → ৳10).
- Requesting a redemption **reserves** (deducts) the points immediately. Reject
  or a failed payout **refunds** them. Approve runs the payout and marks `PAID`.

## Going live with bKash / Nagad payouts

`PAYOUT_PROVIDER=mock` (default) simulates a successful disbursement so the whole
approve → pay flow works today. **Real payouts to a student's wallet require a
Merchant account with the Disbursement / B2C product enabled** (the normal
checkout API only collects money). When you have credentials:

1. Fill the `BKASH_*` or `NAGAD_*` env vars.
2. Implement `disburse()` in `src/payments/bkash.ts` / `nagad.ts` (guidance is
   in the file comments).
3. Set `PAYOUT_PROVIDER=bkash` (or `nagad`).

Keep admin approval on every payout — converting game points to cash is a fraud
magnet; approval + the idempotent per-section awards are your first guardrails.

## Notes / next hardening

- Scoring currently trusts the client `amount` (clamped + idempotent per
  section). Move to fully server-authoritative scoring before real money is at
  stake.
- Add KYC / identity checks and per-user daily payout caps as volume grows.
