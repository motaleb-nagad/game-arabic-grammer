import { env } from '../env';
import type { PayoutProvider, PayoutRequest, PayoutResult } from './index';

/*
 * Nagad disbursement adapter — STUB.
 *
 * Paying out to Nagad wallets requires a Nagad Merchant / Disbursement
 * agreement and the merchant PGP/RSA key pair used to sign requests. Like
 * bKash, the checkout API only collects money — disbursement is a separate,
 * approved product.
 *
 * Once you have credentials, implement disburse():
 *   1. Build the signed payload with NAGAD_MERCHANT_PRIVATE_KEY, encrypt with
 *      NAGAD_PG_PUBLIC_KEY.
 *   2. Call the disbursement init + complete endpoints under {baseUrl}.
 *   3. Map to PayoutResult { ok, ref, raw }; use req.reference for idempotency.
 */
export class NagadPayoutProvider implements PayoutProvider {
  readonly name = 'nagad';

  async disburse(_req: PayoutRequest): Promise<PayoutResult> {
    if (!env.nagad.baseUrl || !env.nagad.merchantId) {
      return {
        ok: false,
        ref: '',
        error:
          'Nagad disbursement is not configured. Set NAGAD_* env vars and implement NagadPayoutProvider.disburse(), or keep PAYOUT_PROVIDER=mock.',
      };
    }
    // TODO: implement the live Nagad disbursement calls (see notes above).
    throw new Error('NagadPayoutProvider.disburse() not implemented yet.');
  }
}
