import express, { type NextFunction, type Request, type Response } from 'express';
import { env } from './env';
import { meRouter, pointsRouter, eventsRouter, redemptionsRouter, adminRouter } from './routes';
import { payouts } from './payments';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) =>
  res.json({ ok: true, service: 'core', payout: payouts.name, env: env.nodeEnv }),
);

app.use('/me', meRouter);
app.use('/points', pointsRouter);
app.use('/events', eventsRouter);
app.use('/redemptions', redemptionsRouter);
app.use('/admin', adminRouter);

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ error: err?.message ?? 'Internal error' });
});

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`core-service on :${env.port} [payout=${payouts.name} env=${env.nodeEnv}]`);
});
