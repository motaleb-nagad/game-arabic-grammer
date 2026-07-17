import { useEffect, useState, type CSSProperties } from 'react';
import { api, clearAuth, getStoredUser, getToken, setAuth } from '../api';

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

function isAdmin() {
  return !!getToken() && getStoredUser()?.role === 'ADMIN';
}

export default function Admin() {
  const [ok, setOk] = useState(isAdmin());
  return ok ? <Dashboard onLogout={() => { clearAuth(); setOk(false); }} /> : <AdminLogin onAuthed={() => setOk(true)} />;
}

function AdminLogin({ onAuthed }: { onAuthed: () => void }) {
  const [phase, setPhase] = useState<'phone' | 'code'>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [devCode, setDevCode] = useState<string | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function send() {
    setErr(''); setBusy(true);
    try { const r = await api.requestOtp(phone); setDevCode(r.devCode ?? null); setPhase('code'); }
    catch (e) { setErr(e instanceof Error ? e.message : 'Error'); }
    finally { setBusy(false); }
  }
  async function verify() {
    setErr(''); setBusy(true);
    try {
      const r = await api.verifyOtp(phone, code);
      if (r.user.role !== 'ADMIN') { setErr('This number is not an admin.'); clearAuth(); return; }
      setAuth(r.token, r.user);
      onAuthed();
    } catch (e) { setErr(e instanceof Error ? e.message : 'Error'); }
    finally { setBusy(false); }
  }

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'var(--color-bg)', color: 'var(--color-text)', fontFamily: 'var(--font-body)' }}>
      <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 24 }}>Nahw Quest · Admin</div>
        {phase === 'phone' ? (
          <>
            <input style={box} inputMode="tel" placeholder="Admin mobile (01XXXXXXXXX)" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <button className="btn btn-primary" style={{ padding: 13, fontFamily: 'var(--font-heading)' }} disabled={busy || !phone} onClick={send}>Send code</button>
          </>
        ) : (
          <>
            {devCode && <div style={{ fontSize: 13, padding: '10px 12px', border: '2px dashed var(--color-accent)', color: 'var(--color-accent-700)' }}>Dev code: <strong>{devCode}</strong></div>}
            <input style={{ ...box, letterSpacing: '6px', fontSize: 22, textAlign: 'center' }} inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} placeholder="______" />
            <button className="btn btn-primary" style={{ padding: 13, fontFamily: 'var(--font-heading)' }} disabled={busy || code.length !== 6} onClick={verify}>Verify</button>
          </>
        )}
        {err && <div style={{ color: 'var(--color-accent-700)', fontWeight: 600, fontSize: 14 }}>{err}</div>}
      </div>
    </div>
  );
}

const STAT_LABELS: [string, string][] = [
  ['downloads', 'Downloads'],
  ['registeredUsers', 'Registered'],
  ['activeNow', 'Active now'],
  ['activeToday', 'Active (24h)'],
  ['pointsOutstanding', 'Points held'],
  ['pointsEarnedAllTime', 'Points earned'],
  ['pendingRedemptions', 'Pending payouts'],
  ['totalPaidBdt', 'Paid (৳)'],
];

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [stats, setStats] = useState<Record<string, number> | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [reds, setReds] = useState<any[]>([]);
  const [tab, setTab] = useState<'PENDING' | 'PAID' | 'REJECTED' | 'FAILED'>('PENDING');
  const [err, setErr] = useState('');

  async function load() {
    try {
      const [s, u, r] = await Promise.all([api.adminStats(), api.adminUsers('points'), api.adminRedemptions(tab)]);
      setStats(s); setUsers(u.users); setReds(r.redemptions);
    } catch (e) { setErr(e instanceof Error ? e.message : 'Error'); }
  }
  useEffect(() => { void load(); /* eslint-disable-next-line */ }, [tab]);

  async function decide(id: string, action: 'approve' | 'reject') {
    try {
      if (action === 'approve') await api.adminApprove(id);
      else await api.adminReject(id, 'Rejected by admin');
      await load();
    } catch (e) { alert(e instanceof Error ? e.message : 'Error'); }
  }

  const cell: CSSProperties = { padding: '8px 10px', borderBottom: '1px solid var(--color-neutral-300)', fontSize: 14, textAlign: 'left' };
  const th: CSSProperties = { ...cell, fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 12, letterSpacing: '.5px', color: 'var(--color-neutral-700)' };

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--color-bg)', color: 'var(--color-text)', fontFamily: 'var(--font-body)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 24px', borderBottom: '2px solid var(--color-divider)' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 16, letterSpacing: '1px' }}>NAHW QUEST · ADMIN</div>
        <div style={{ flex: 1 }} />
        <button onClick={load} className="ghost-btn" style={{ padding: '6px 12px', fontSize: 12 }}>Refresh</button>
        <button onClick={onLogout} className="ghost-btn" style={{ padding: '6px 12px', fontSize: 12 }}>Logout</button>
      </div>

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '24px 24px 60px', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {err && <div style={{ color: 'var(--color-accent-700)', fontWeight: 600 }}>{err}</div>}

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: 12 }}>
          {STAT_LABELS.map(([key, label]) => (
            <div key={key} style={{ border: '2px solid var(--color-text)', padding: '16px 18px' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 30, color: 'var(--color-accent-700)', lineHeight: 1 }}>
                {stats ? (stats[key] ?? 0) : '—'}
              </div>
              <div style={{ fontSize: 12, letterSpacing: '.5px', color: 'var(--color-neutral-600)', marginTop: 6 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Redemptions */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 18 }}>Redemptions</div>
            <div style={{ flex: 1 }} />
            {(['PENDING', 'PAID', 'REJECTED', 'FAILED'] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} style={{ padding: '6px 12px', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 12, border: `2px solid ${tab === t ? 'var(--color-accent)' : 'var(--color-divider)'}`, background: tab === t ? 'var(--color-accent)' : 'transparent', color: tab === t ? '#fff' : 'var(--color-text)' }}>{t}</button>
            ))}
          </div>
          <div style={{ overflowX: 'auto', border: '2px solid var(--color-neutral-300)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
              <thead><tr><th style={th}>User</th><th style={th}>Amount</th><th style={th}>MFS</th><th style={th}>Account</th><th style={th}>Points</th><th style={th}>When</th><th style={th}>Action</th></tr></thead>
              <tbody>
                {reds.length === 0 && <tr><td style={cell} colSpan={7}>No {tab.toLowerCase()} requests.</td></tr>}
                {reds.map((r) => (
                  <tr key={r.id}>
                    <td style={cell}>{r.user?.name || r.user?.phone}</td>
                    <td style={cell}>৳{r.amountBdt}</td>
                    <td style={cell}>{r.provider === 'BKASH' ? 'bKash' : 'Nagad'}</td>
                    <td style={cell}>{r.accountNumber}</td>
                    <td style={cell}>{r.points}</td>
                    <td style={cell}>{new Date(r.createdAt).toLocaleString()}</td>
                    <td style={cell}>
                      {r.status === 'PENDING' ? (
                        <span style={{ display: 'flex', gap: 6 }}>
                          <button onClick={() => decide(r.id, 'approve')} className="btn btn-primary" style={{ padding: '6px 12px', fontSize: 12, fontFamily: 'var(--font-heading)' }}>Pay</button>
                          <button onClick={() => decide(r.id, 'reject')} className="ghost-btn" style={{ padding: '6px 12px', fontSize: 12 }}>Reject</button>
                        </span>
                      ) : (
                        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 12 }}>{r.status}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 18, marginBottom: 12 }}>Top students by points</div>
          <div style={{ overflowX: 'auto', border: '2px solid var(--color-neutral-300)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 560 }}>
              <thead><tr><th style={th}>#</th><th style={th}>Name</th><th style={th}>Phone</th><th style={th}>Points</th><th style={th}>Earned</th><th style={th}>Last active</th></tr></thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={u.id}>
                    <td style={cell}>{i + 1}</td>
                    <td style={cell}>{u.name || '—'}{u.role === 'ADMIN' ? ' (admin)' : ''}</td>
                    <td style={cell}>{u.phone}</td>
                    <td style={cell}>{u.points}</td>
                    <td style={cell}>{u.totalEarned}</td>
                    <td style={cell}>{new Date(u.lastSeenAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
