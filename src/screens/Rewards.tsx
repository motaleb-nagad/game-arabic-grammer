import { useEffect, useState, type CSSProperties } from 'react';
import { api, type Profile, type Redemption } from '../api';

const box: CSSProperties = {
  border: '2px solid var(--color-text)',
  background: 'transparent',
  padding: '12px 14px',
  fontSize: 16,
  fontFamily: 'var(--font-body)',
  width: '100%',
  boxSizing: 'border-box',
  color: 'var(--color-text)',
};

const statusColor: Record<Redemption['status'], string> = {
  PENDING: 'var(--color-neutral-600)',
  APPROVED: 'var(--color-accent-700)',
  PAID: 'var(--color-accent)',
  REJECTED: 'var(--color-neutral-700)',
  FAILED: 'var(--color-neutral-700)',
};

export default function Rewards({ onClose }: { onClose: () => void }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [list, setList] = useState<Redemption[]>([]);
  const [provider, setProvider] = useState<'BKASH' | 'NAGAD'>('BKASH');
  const [account, setAccount] = useState('');
  const [points, setPoints] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const [p, r] = await Promise.all([api.me(), api.myRedemptions()]);
      setProfile(p);
      setList(r.redemptions);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not load');
    }
  }
  useEffect(() => {
    void load();
  }, []);

  async function submit() {
    setErr('');
    setMsg('');
    const pts = Number(points);
    if (!pts || !account) return;
    setBusy(true);
    try {
      await api.createRedemption(pts, provider, account);
      setMsg('Request submitted! An admin will review and pay out.');
      setPoints('');
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not submit');
    } finally {
      setBusy(false);
    }
  }

  const perBdt = profile?.pointsPerBdt ?? 100;
  const bdtPreview = points ? Math.floor(Number(points) / perBdt) : 0;

  return (
    <div className="safe-pad" style={{ minHeight: '100dvh', background: 'var(--color-bg)', color: 'var(--color-text)', fontFamily: 'var(--font-body)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', borderBottom: '2px solid var(--color-divider)' }}>
        <button onClick={onClose} className="ghost-btn" style={{ width: 36, height: 36, fontSize: 16 }}>
          ←
        </button>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 18, letterSpacing: '.5px' }}>Rewards</div>
      </div>

      <div style={{ maxWidth: 560, margin: '0 auto', padding: '24px 20px 60px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        {/* Balance */}
        <div style={{ border: '2px solid var(--color-text)', padding: 20, display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 40, color: 'var(--color-accent-700)', lineHeight: 1 }}>
              {profile?.points ?? '—'}
            </div>
            <div style={{ fontSize: 12, letterSpacing: '1px', color: 'var(--color-neutral-600)', marginTop: 4 }}>REWARD POINTS</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 40, lineHeight: 1 }}>৳{profile?.bdtValue ?? 0}</div>
            <div style={{ fontSize: 12, letterSpacing: '1px', color: 'var(--color-neutral-600)', marginTop: 4 }}>CASH VALUE</div>
          </div>
        </div>
        <div style={{ fontSize: 13, color: 'var(--color-neutral-600)' }}>
          {perBdt} points = ৳1 · Minimum {profile?.minRedeemPoints ?? 1000} points to redeem.
        </div>

        {/* Redeem form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 16 }}>Convert points to bKash / Nagad</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['BKASH', 'NAGAD'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setProvider(p)}
                style={{
                  flex: 1,
                  padding: '12px 8px',
                  cursor: 'pointer',
                  border: `2px solid ${provider === p ? 'var(--color-accent)' : 'var(--color-divider)'}`,
                  background: provider === p ? 'var(--color-accent)' : 'transparent',
                  color: provider === p ? '#fff' : 'var(--color-text)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: 14,
                }}
              >
                {p === 'BKASH' ? 'bKash' : 'Nagad'}
              </button>
            ))}
          </div>
          <input style={box} inputMode="tel" placeholder={`${provider === 'BKASH' ? 'bKash' : 'Nagad'} number (01XXXXXXXXX)`} value={account} onChange={(e) => setAccount(e.target.value)} />
          <input style={box} inputMode="numeric" placeholder={`Points to redeem (multiple of ${perBdt})`} value={points} onChange={(e) => setPoints(e.target.value.replace(/\D/g, ''))} />
          {bdtPreview > 0 && <div style={{ fontSize: 14, fontWeight: 700 }}>You'll receive ৳{bdtPreview}</div>}
          <button className="btn btn-primary" style={{ padding: 14, fontSize: 16, fontFamily: 'var(--font-heading)' }} disabled={busy || !points || !account} onClick={submit}>
            {busy ? 'Submitting…' : 'Request payout'}
          </button>
          {msg && <div style={{ color: 'var(--color-accent-700)', fontSize: 14, fontWeight: 600 }}>{msg}</div>}
          {err && <div style={{ color: 'var(--color-accent-700)', fontSize: 14, fontWeight: 600 }}>{err}</div>}
        </div>

        {/* History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 16 }}>Your requests</div>
          {list.length === 0 && <div style={{ fontSize: 14, color: 'var(--color-neutral-600)' }}>No redemptions yet.</div>}
          {list.map((r) => (
            <div key={r.id} style={{ border: '2px solid var(--color-divider)', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', gap: 10 }}>
              <div>
                <div style={{ fontWeight: 700 }}>
                  ৳{r.amountBdt} · {r.provider === 'BKASH' ? 'bKash' : 'Nagad'} {r.accountNumber}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-neutral-600)' }}>
                  {r.points} pts · {new Date(r.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 12, color: statusColor[r.status], alignSelf: 'center' }}>{r.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
