import express, { type NextFunction, type Request, type Response } from 'express';
import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

/*
 * notification-service — delivers SMS (and later email/push).
 *
 * Provider is selected with SMS_PROVIDER:
 *   mock      — logs the message to stdout (default; no gateway needed)
 *   bdgateway — generic HTTP adapter that fits most Bangladeshi SMS gateways
 *               (bulksmsbd, SSL Wireless, MimSMS, etc.). Configure with:
 *
 *     SMS_GATEWAY_URL     endpoint, may embed {to} and {message} placeholders
 *     SMS_GATEWAY_METHOD  GET | POST (default POST)
 *     SMS_GATEWAY_BODY    optional JSON template with {to}/{message}
 *                         placeholders (POST only). If unset and method is
 *                         POST, {"to":"...","message":"..."} is sent.
 *     SMS_GATEWAY_HEADERS optional JSON of extra headers, e.g. API keys
 *
 *   Examples:
 *     bulksmsbd (GET):
 *       SMS_GATEWAY_URL=http://bulksmsbd.net/api/smsapi?api_key=KEY&type=text&senderid=ID&number={to}&message={message}
 *       SMS_GATEWAY_METHOD=GET
 *     JSON POST gateway:
 *       SMS_GATEWAY_URL=https://api.example.com/v1/sms
 *       SMS_GATEWAY_BODY={"msisdn":"{to}","text":"{message}","sender":"NahwQuest"}
 *       SMS_GATEWAY_HEADERS={"authorization":"Bearer XYZ"}
 */

const PORT = Number(process.env.PORT || 8083);
const PROVIDER = process.env.SMS_PROVIDER || 'mock';

interface SendResult {
  ok: boolean;
  provider: string;
  detail?: string;
}

async function sendMock(to: string, message: string): Promise<SendResult> {
  // eslint-disable-next-line no-console
  console.log(`\n[SMS:mock] → ${to}\n           ${message}\n`);
  return { ok: true, provider: 'mock' };
}

function fill(template: string, to: string, message: string): string {
  return template
    .replaceAll('{to}', encodeURIComponent(to))
    .replaceAll('{message}', encodeURIComponent(message));
}

async function sendBdGateway(to: string, message: string): Promise<SendResult> {
  const urlTemplate = process.env.SMS_GATEWAY_URL;
  if (!urlTemplate) return { ok: false, provider: 'bdgateway', detail: 'SMS_GATEWAY_URL not set' };
  const method = (process.env.SMS_GATEWAY_METHOD || 'POST').toUpperCase();
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (process.env.SMS_GATEWAY_HEADERS) {
    try {
      Object.assign(headers, JSON.parse(process.env.SMS_GATEWAY_HEADERS));
    } catch {
      return { ok: false, provider: 'bdgateway', detail: 'SMS_GATEWAY_HEADERS is not valid JSON' };
    }
  }

  const url = fill(urlTemplate, to, message);
  let body: string | undefined;
  if (method === 'POST') {
    body = process.env.SMS_GATEWAY_BODY
      ? // body placeholders are raw (not URL-encoded)
        process.env.SMS_GATEWAY_BODY.replaceAll('{to}', to).replaceAll('{message}', message)
      : JSON.stringify({ to, message });
  }

  try {
    const res = await fetch(url, { method, headers, body });
    const text = await res.text();
    if (!res.ok) return { ok: false, provider: 'bdgateway', detail: `HTTP ${res.status}: ${text.slice(0, 300)}` };
    return { ok: true, provider: 'bdgateway', detail: text.slice(0, 300) };
  } catch (e) {
    return { ok: false, provider: 'bdgateway', detail: e instanceof Error ? e.message : 'network error' };
  }
}

async function deliver(to: string, message: string): Promise<SendResult> {
  switch (PROVIDER) {
    case 'bdgateway':
      return sendBdGateway(to, message);
    case 'mock':
    default:
      return sendMock(to, message);
  }
}

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true, service: 'notification', provider: PROVIDER }));

const sendSchema = z.object({ to: z.string().min(6).max(20), message: z.string().min(1).max(500) });

// POST /send { to, message } — internal-only endpoint (not exposed by the gateway).
app.post('/send', async (req, res, next) => {
  try {
    const parsed = sendSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid request' });
    const result = await deliver(parsed.data.to, parsed.data.message);
    res.status(result.ok ? 200 : 502).json(result);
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

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`notification-service on :${PORT} [provider=${PROVIDER}]`);
});
