import type { PayoutProvider, PayoutRequest, PayoutResult } from './index';

// Sandbox payout provider. Records a fake successful disbursement so the admin
// approval → payout flow is fully exercisable without real MFS credentials.
// It never moves real money.
export class MockPayoutProvider implements PayoutProvider {
  readonly name = 'mock';

  async disburse(req: PayoutRequest): Promise<PayoutResult> {
    const ref = `MOCK-${req.provider}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
    // eslint-disable-next-line no-console
    console.log(
      `[payout:mock] "disbursed" ৳${req.amountBdt} to ${req.provider} ${req.accountNumber} (ref ${ref}, redemption ${req.reference})`,
    );
    return { ok: true, ref, raw: { simulated: true } };
  }
}
