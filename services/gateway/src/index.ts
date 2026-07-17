import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createProxyMiddleware } from 'http-proxy-middleware';
import dotenv from 'dotenv';

dotenv.config();

/*
 * api-gateway — the single public entry point for all backend services.
 *
 *   /auth/*                                 → auth-service
 *   /me /points /events /redemptions /admin → core-service
 *
 * CORS and security headers live here so individual services stay plain.
 * notification-service is intentionally NOT routed — it is internal-only.
 */

const PORT = Number(process.env.PORT || 8080);
const AUTH_URL = process.env.AUTH_URL || 'http://localhost:8081';
const CORE_URL = process.env.CORE_URL || 'http://localhost:8082';
const CORS_ORIGINS = (process.env.CORS_ORIGINS || 'http://localhost:5173,http://localhost:5174,http://localhost:4173,http://localhost:4174')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const app = express();
app.use(helmet());
app.use(
  cors({
    origin(origin, cb) {
      // Allow same-origin / curl (no Origin header) and configured origins.
      if (!origin || CORS_ORIGINS.includes(origin)) return cb(null, true);
      cb(new Error(`Origin not allowed: ${origin}`));
    },
    credentials: true,
  }),
);

app.get('/health', (_req, res) =>
  res.json({ ok: true, service: 'gateway', routes: { auth: AUTH_URL, core: CORE_URL } }),
);

// Mounted at the app root with pathFilter so the full original path is
// forwarded (Express `app.use('/auth', …)` would strip the mount prefix).
// Bodies are not parsed at the gateway — they stream through untouched.
const proxyTo = (target: string, paths: string[]) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    pathFilter: paths,
    proxyTimeout: 30_000,
  });

app.use(proxyTo(AUTH_URL, ['/auth']));
app.use(proxyTo(CORE_URL, ['/me', '/points', '/events', '/redemptions', '/admin']));

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`api-gateway on :${PORT} → auth=${AUTH_URL} core=${CORE_URL}`);
});
