import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './env';
import { authRouter } from './routes/auth';
import { meRouter } from './routes/me';
import { pointsRouter } from './routes/points';
import { eventsRouter } from './routes/events';
import { redemptionsRouter } from './routes/redemptions';
import { adminRouter } from './routes/admin';
import { sms } from './sms';
import { payouts } from './payments';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, cb) {
      // Allow same-origin / curl (no Origin header) and configured origins.
      if (!origin || env.corsOrigins.includes(origin)) return cb(null, true);
      cb(new Error(`Origin not allowed: ${origin}`));
    },
    credentials: true,
  }),
);
app.use(express.json());

app.get('/health', (_req, res) =>
  res.json({ ok: true, sms: sms.name, payout: payouts.name, env: env.nodeEnv }),
);

app.use('/auth', authRouter);
app.use('/me', meRouter);
app.use('/points', pointsRouter);
app.use('/events', eventsRouter);
app.use('/redemptions', redemptionsRouter);
app.use('/admin', adminRouter);

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

// Central error handler.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const status = typeof err?.status === 'number' ? err.status : 500;
  if (status >= 500) {
    // eslint-disable-next-line no-console
    console.error(err);
  }
  res.status(status).json({ error: err?.message ?? 'Internal error' });
});

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(
    `Nahw Quest API on :${env.port}  [sms=${sms.name} payout=${payouts.name} env=${env.nodeEnv}]`,
  );
});
