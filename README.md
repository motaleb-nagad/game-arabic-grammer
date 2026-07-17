# Nahw Quest

A responsive, Duolingo-style game for learning Arabic grammar (**Nahw**) — the full
53-section workbook, one quest at a time. Bilingual (English / বাংলা), with XP,
levels, hearts, streaks, combos, sorting drills and a lightning round.

This is the production implementation of the design-tool prototype. It runs as a
single codebase on **every device** — phone, tablet, laptop and desktop — and
installs as a native app on **Android & iOS** via Capacitor.

## Why this stack

The game is content- and UI-driven (buttons, cards, RTL Arabic typography, CSS
animations, a countdown timer) — not a GPU-heavy game loop. So the best fit is a
**responsive web app**, not a game engine:

| Target | How it ships |
| --- | --- |
| Laptop / desktop | Browser (also an installable PWA) |
| Tablet | Browser or installed PWA |
| Android | Capacitor native shell → Google Play |
| iOS / iPad | Capacitor native shell → App Store |

One React codebase covers all of them, and the browser's text engine renders
Quranic diacritics and Bengali script reliably.

- **React 18 + TypeScript + Vite** — fast build, code-splitting for lesson data.
- **vite-plugin-pwa** — offline service worker + installable web app manifest.
- **Capacitor** — wraps the same build into native iOS/Android projects.
- **Node + Express + Postgres backend** (`server/`) — phone-OTP login, points
  tracking, admin analytics, reward → BDT redemption, sandbox-ready bKash/Nagad
  payouts.

## Accounts, rewards & admin

The game is gated behind **phone-OTP login** and syncs each completed section's
points to the backend. Students open **Rewards** to convert points into BDT and
request a **bKash / Nagad** payout.

- **Admin dashboard**: build output serves `admin.html` (dev: `/admin.html`).
  Log in with a number listed in the server's `ADMIN_PHONES` to see downloads,
  active users, a points leaderboard, and to approve/reject payouts.
- **Frontend ↔ backend**: set `VITE_API_URL` (see `.env.example`) to the API URL.
- **Payouts today**: the backend ships with a **sandbox** payout provider so the
  whole redeem → approve → pay flow works before you have MFS credentials. Real
  disbursement to bKash/Nagad needs a **Merchant + Disbursement (B2C)** agreement
  — see `server/README.md`.

Run the backend from `server/` (`npm install && npm run db:up && npm run
prisma:migrate && npm run seed && npm run dev`); full details in
[`server/README.md`](server/README.md).

## Responsive & native details

- Fluid typography with `clamp()` so large Arabic never overflows a small phone.
- iOS **safe-area insets** (`env(safe-area-inset-*)`) so nothing hides under the
  notch or home indicator; `viewport-fit=cover` in `index.html`.
- Map header collapses secondary chips under 400px.
- `100dvh` units, `touch-action: manipulation`, no tap-delay/highlight.
- Honours `prefers-reduced-motion`.
- Progress persists in `localStorage` (`nahw-quest-v3`).

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
npm run typecheck  # TypeScript check
```

Icons are generated (no image dependency): `node scripts/generate-icons.mjs`.

## Ship to the app stores (Capacitor)

```bash
npm run build
npx cap add android      # and/or:  npx cap add ios
npm run cap:sync         # copy the web build into the native projects
npm run cap:android      # open Android Studio  (cap:ios opens Xcode)
```

App id / name live in `capacitor.config.ts`. The `android/` and `ios/` folders
are generated and git-ignored — regenerate them with `npx cap add`.

## Project layout

```
index.html              app shell + fonts + viewport-fit
capacitor.config.ts     native app config
src/
  main.tsx              React entry
  App.tsx               the whole game (screens, state, step logic)
  game.css              design tokens, keyframes, responsive + safe-area rules
  i18n.ts               English / Bengali UI strings + day labels
  data/
    lessons-1.ts        sections 1–27
    lessons-2.ts        sections 28–53
    lessons.ts          lazy loader
    types.ts            content types
scripts/generate-icons.mjs   PWA icon generator
```

## Content

The 53 sections are derived from the *Nahw 10-Day Workbook*. Each section is a
sequence of steps: `story`, `teach`, `quiz`, `drill`, `tag`, `sort` and a timed
lightning round. **QA mode** (toggle in the header) unlocks every section and adds
a step-jumper for testing.
