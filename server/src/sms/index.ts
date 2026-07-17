import { env } from '../env';

export interface SmsProvider {
  readonly name: string;
  send(to: string, message: string): Promise<void>;
}

// Mock provider: logs the message to the server console instead of sending an
// SMS. The OTP route also returns the code in the API response in non-prod so
// you can test the full login flow without a gateway.
class MockSmsProvider implements SmsProvider {
  readonly name = 'mock';
  async send(to: string, message: string): Promise<void> {
    // eslint-disable-next-line no-console
    console.log(`\n[SMS:mock] → ${to}\n           ${message}\n`);
  }
}

/*
 * To go live, add a real adapter here and select it with SMS_PROVIDER.
 * Bangladesh options: Twilio, or local gateways (SSL Wireless, bulksmsbd,
 * Mimsms, etc.). Example shape:
 *
 *   class SslWirelessSmsProvider implements SmsProvider {
 *     readonly name = 'sslwireless';
 *     async send(to: string, message: string) {
 *       await fetch(env.smsBaseUrl, { method: 'POST', body: ... });
 *     }
 *   }
 */

export function makeSmsProvider(): SmsProvider {
  switch (env.smsProvider) {
    case 'mock':
      return new MockSmsProvider();
    default:
      // eslint-disable-next-line no-console
      console.warn(`Unknown SMS_PROVIDER "${env.smsProvider}", falling back to mock.`);
      return new MockSmsProvider();
  }
}

export const sms = makeSmsProvider();
