import { env } from '../env';
import { MockPayoutProvider } from './mock';
import { BkashPayoutProvider } from './bkash';
import { NagadPayoutProvider } from './nagad';

export type Mfs = 'BKASH' | 'NAGAD';

export interface PayoutRequest {
  amountBdt: number;
  provider: Mfs;
  accountNumber: string; // recipient MFS wallet (E.164 or local)
  reference: string; // our redemption id, for idempotency/tracing
}

export interface PayoutResult {
  ok: boolean;
  ref: string; // provider transaction reference
  raw?: unknown; // full provider response for the audit log
  error?: string;
}

export interface PayoutProvider {
  readonly name: string;
  disburse(req: PayoutRequest): Promise<PayoutResult>;
}

// Selected by PAYOUT_PROVIDER. Defaults to the sandbox mock so the whole
// redemption → approval → payout flow works before you have MFS credentials.
export function makePayoutProvider(): PayoutProvider {
  switch (env.payoutProvider) {
    case 'bkash':
      return new BkashPayoutProvider();
    case 'nagad':
      return new NagadPayoutProvider();
    case 'mock':
      return new MockPayoutProvider();
    default:
      // eslint-disable-next-line no-console
      console.warn(`Unknown PAYOUT_PROVIDER "${env.payoutProvider}", falling back to mock.`);
      return new MockPayoutProvider();
  }
}

export const payouts = makePayoutProvider();
