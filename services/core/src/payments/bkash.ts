import { env } from '../env';
import type { PayoutProvider, PayoutRequest, PayoutResult } from './index';

/*
 * bKash disbursement (B2C) adapter — STUB.
 *
 * Sending money TO a user's bKash wallet requires a bKash Merchant account with
 * the Disbursement / B2C product enabled under a signed agreement (the ordinary
 * "Tokenized Checkout / Payment" API only COLLECTS money — it cannot pay out).
 *
 * Once you have credentials, implement disburse() roughly as:
 *   1. POST {baseUrl}/tokenized/checkout/token/grant  with app key/secret +
 *      username/password headers  →  id_token.
 *   2. POST the B2C disbursement endpoint with { amount, receiverMSISDN,
 *      merchantInvoiceNumber: req.reference } and the id_token.
 *   3. Map the response to PayoutResult { ok, ref: trxID, raw }.
 *
 * Always pass req.reference as the invoice/idempotency key so retries don't
 * double-pay. Verify final status via the query/search API before marking PAID.
 */
export class BkashPayoutProvider implements PayoutProvider {
  readonly name = 'bkash';

  async disburse(_req: PayoutRequest): Promise<PayoutResult> {
    if (!env.bkash.baseUrl || !env.bkash.appKey) {
      return {
        ok: false,
        ref: '',
        error:
          'bKash disbursement is not configured. Set BKASH_* env vars and implement BkashPayoutProvider.disburse(), or keep PAYOUT_PROVIDER=mock.',
      };
    }
    // TODO: implement the live bKash B2C disbursement calls (see notes above).
    throw new Error('BkashPayoutProvider.disburse() not implemented yet.');
  }
}
