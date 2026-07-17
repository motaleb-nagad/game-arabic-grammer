import { useState, type CSSProperties } from 'react';
import { api, setAuth, type User } from '../api';

const box: CSSProperties = {
  border: '2px solid var(--color-text)',
  background: 'transparent',
  padding: '13px 14px',
  fontSize: 16,
  fontFamily: 'var(--font-body)',
  width: '100%',
  boxSizing: 'border-box',
  color: 'var(--color-text)',
};

export default function Login({ onAuthed }: { onAuthed: (u: User) => void }) {
  const [phase, setPhase] = useState<'phone' | 'code'>('phone');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [devCode, setDevCode] = useState<string | null>(null);

  async function requestCode() {
    setErr('');
    setBusy(true);
    try {
      const r = await api.requestOtp(phone);
      setDevCode(r.devCode ?? null);
      setPhase('code');
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not send code');
    } finally {
      setBusy(false);
    }
  }

  async function verify() {
    setErr('');
    setBusy(true);
    try {
      const r = await api.verifyOtp(phone, code, name || undefined);
      setAuth(r.token, r.user);
      onAuthed(r.user);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not verify');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="safe-pad"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        fontFamily: 'var(--font-body)',
        background: 'var(--color-bg)',
        color: 'var(--color-text)',
      }}
    >
      <div style={{ width: '100%', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: 'var(--color-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Scheherazade New',serif",
              fontWeight: 700,
              fontSize: 32,
              color: '#fff',
            }}
          >
            ن
          </div>
          <div>
            <div className="title-lg" style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 28, lineHeight: 1 }}>
              Nahw Quest
            </div>
            <div style={{ fontSize: 14, color: 'var(--color-neutral-600)', marginTop: 4 }}>
              Sign in with your mobile number
            </div>
          </div>
        </div>

        {phase === 'phone' && (
          <>
            <label style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 12, letterSpacing: '1px' }}>
              MOBILE NUMBER
            </label>
            <input
              style={box}
              inputMode="tel"
              placeholder="01XXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && phone && requestCode()}
            />
            <input style={box} placeholder="Your name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
            <button className="btn btn-primary" style={{ padding: 14, fontSize: 16, fontFamily: 'var(--font-heading)' }} disabled={busy || !phone} onClick={requestCode}>
              {busy ? 'Sending…' : 'Send code'}
            </button>
          </>
        )}

        {phase === 'code' && (
          <>
            <div style={{ fontSize: 14, color: 'var(--color-neutral-600)' }}>
              Enter the 6-digit code sent to <strong>{phone}</strong>.
            </div>
            {devCode && (
              <div style={{ fontSize: 13, padding: '10px 12px', border: '2px dashed var(--color-accent)', color: 'var(--color-accent-700)' }}>
                Dev mode — your code is <strong>{devCode}</strong> (SMS gateway not configured).
              </div>
            )}
            <input
              style={{ ...box, letterSpacing: '6px', fontSize: 24, textAlign: 'center', fontWeight: 700 }}
              inputMode="numeric"
              maxLength={6}
              placeholder="______"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              onKeyDown={(e) => e.key === 'Enter' && code.length === 6 && verify()}
            />
            <button className="btn btn-primary" style={{ padding: 14, fontSize: 16, fontFamily: 'var(--font-heading)' }} disabled={busy || code.length !== 6} onClick={verify}>
              {busy ? 'Verifying…' : 'Verify & continue'}
            </button>
            <button className="ghost-btn" style={{ padding: 10, fontSize: 13 }} onClick={() => { setPhase('phone'); setCode(''); setErr(''); }}>
              Change number
            </button>
          </>
        )}

        {err && <div style={{ color: 'var(--color-accent-700)', fontSize: 14, fontWeight: 600 }}>{err}</div>}
      </div>
    </div>
  );
}
