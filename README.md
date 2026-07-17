# Nahw Quest

A responsive, Duolingo-style game for learning Arabic grammar (**Nahw**) — the full
53-section workbook, one quest at a time. Bilingual (English / বাংলা), with XP,
levels, hearts, streaks, combos — plus server-side reward points that students
convert to **BDT via bKash/Nagad**, and an **admin portal** to monitor and control
it all.

## Architecture (microservices)

```
                        ┌─────────────┐   ┌──────────────┐
   students ──────────► │  apps/web   │   │ apps/admin   │ ◄────────── you
   (phone/tablet/PC)    │  the game   │   │ admin portal │
                        └──────┬──────┘   └──────┬───────┘
                               └───────┬─────────┘
                                       ▼
                            ┌────────────────────┐
                            │  services/gateway  │  single public API entry
                            └───────┬──────┬─────┘
                        /auth/*     │      │  /me /points /events
                                    ▼      ▼  /redemptions /admin
                        ┌───────────────┐ ┌───────────────┐
                        │ services/auth │ │ services/core │
                        │ OTP + JWT     │ │ points·rewards│
                        │ DB: authdb    │ │ payouts·admin │
                        └───────┬───────┘ │ DB: coredb    │
                                │         └───────────────┘
                                ▼ internal only
                        ┌──────────────────────┐
                        │ services/notification│  SMS (mock | bdgateway)
                        └──────────────────────┘
```

| Component | Path | Container |
| --- | --- | --- |
| Game (React PWA + Capacitor) | `apps/web` | nginx |
| Admin portal (React) | `apps/admin` | nginx |
| API gateway | `services/gateway` | node |
| Auth (phone-OTP, JWT) | `services/auth` | node + Prisma |
| Core (points, redemptions, payouts, admin API) | `services/core` | node + Prisma |
| Notification (SMS) | `services/notification` | node |
| Postgres (db-per-service: `authdb`, `coredb`) | — | postgres:16 |

Service boundaries: each service owns its database; identity flows between
services only via JWT claims (auth signs, core verifies — same `JWT_SECRET`).
The notification service is internal-only (not routed by the gateway).

## Run everything with Docker

```bash
docker compose up --build
# Game:   http://localhost:3000
# Admin:  http://localhost:3001
# API:    http://localhost:8080
```

Set real values first (or export env vars): `JWT_SECRET`, `ADMIN_PHONES`.

## Run natively (no Docker)

```bash
# 1. Postgres with two databases: authdb, coredb (see deploy/postgres-init/)
# 2. Each service: copy .env.example → .env, then
cd services/auth         && npm i && npx prisma migrate deploy && npm run dev   # :8081
cd services/core         && npm i && npx prisma migrate deploy && npm run dev   # :8082
cd services/notification && npm i && npm run dev                               # :8083
cd services/gateway      && npm i && npm run dev                               # :8080
# 3. Frontends
cd apps/web   && npm i && npm run dev    # :5173 (game)
cd apps/admin && npm i && npm run dev    # :5174 (admin portal)
```

Both frontends read `VITE_API_URL` (default `http://localhost:8080` → gateway).

## Deploy to Kubernetes

Manifests in `deploy/k8s/` (namespace, Postgres + PVC, ConfigMap/Secret, one
Deployment+Service per component, Ingress with `app.` / `admin.` / `api.` hosts):

```bash
# 1. Build & push images (replace your-registry):
for s in auth core notification gateway; do
  docker build -t your-registry/nahw-$s:latest services/$s && docker push your-registry/nahw-$s:latest
done
docker build -t your-registry/nahw-web:latest   --build-arg VITE_API_URL=https://api.example.com apps/web
docker build -t your-registry/nahw-admin:latest --build-arg VITE_API_URL=https://api.example.com apps/admin
docker push your-registry/nahw-web:latest && docker push your-registry/nahw-admin:latest

# 2. Edit deploy/k8s/10-config.yaml (secrets, hosts, CORS) and the image names.
# 3. Apply:
kubectl apply -f deploy/k8s/
```

Auth and core run `prisma migrate deploy` on startup, so first boot creates the
schema automatically.

## Integrating a local Bangladeshi SMS gateway

All SMS goes through **notification-service**, controlled entirely by env
(`services/notification/.env.example`):

```env
SMS_PROVIDER=bdgateway
# bulksmsbd-style GET:
SMS_GATEWAY_URL=http://bulksmsbd.net/api/smsapi?api_key=KEY&type=text&senderid=ID&number={to}&message={message}
SMS_GATEWAY_METHOD=GET
# …or a JSON-POST gateway:
# SMS_GATEWAY_URL=https://api.example.com/v1/sms
# SMS_GATEWAY_BODY={"msisdn":"{to}","text":"{message}","sender":"NahwQuest"}
# SMS_GATEWAY_HEADERS={"authorization":"Bearer XYZ"}
```

With `SMS_PROVIDER=mock` (default) codes are logged to the service console and
returned as `devCode` in non-production, so login is fully testable offline.

## Reward economy & MFS payouts

- Points sync server-side on each completed section (clamped + idempotent per
  section). `REWARD_POINTS_PER_BDT` (default 100) and `MIN_REDEEM_POINTS`
  (default 1000) set the economy.
- Students request redemptions; points are **reserved** immediately; admins
  approve (pays out, marks `PAID`) or reject (refunds).
- `PAYOUT_PROVIDER=mock` (default) simulates disbursement so the whole flow
  works today. **Real payouts require a bKash/Nagad Merchant account with the
  Disbursement/B2C product** — then fill the `BKASH_*`/`NAGAD_*` env vars and
  implement the marked stubs in `services/core/src/payments/`.

## The game itself

React 18 + TypeScript + Vite PWA; installable offline; packaged for Android/iOS
via Capacitor (`apps/web`, see its `capacitor.config.ts`). All 53 workbook
sections, seven step types, EN/বাংলা, QA mode with a step jumper.
