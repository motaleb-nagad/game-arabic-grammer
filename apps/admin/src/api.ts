// Tiny typed client for the Nahw Quest backend.
// Base URL comes from VITE_API_URL (defaults to the local dev server).
const BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || 'http://localhost:8080';

const TOKEN_KEY = 'nahw-token';
const USER_KEY = 'nahw-user';

export interface User {
  id: string;
  phone: string;
  name: string | null;
  role: 'STUDENT' | 'ADMIN';
  points: number;
}

export interface Profile extends User {
  totalEarned: number;
  bdtValue: number;
  pointsPerBdt: number;
  minRedeemPoints: number;
}

export interface Redemption {
  id: string;
  points: number;
  amountBdt: number;
  provider: 'BKASH' | 'NAGAD';
  accountNumber: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'PAID' | 'FAILED';
  createdAt: string;
  note?: string | null;
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
export function getStoredUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  } catch {
    return null;
  }
}
export function setAuth(token: string, user: User) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}
export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

async function req<T>(path: string, opts: { method?: string; body?: unknown; auth?: boolean } = {}): Promise<T> {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (opts.auth !== false) {
    const tok = getToken();
    if (tok) headers.authorization = `Bearer ${tok}`;
  }
  const res = await fetch(`${BASE}${path}`, {
    method: opts.method || 'GET',
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as any)?.error || `Request failed (${res.status})`);
  return data as T;
}

export const api = {
  base: BASE,
  requestOtp: (phone: string) => req<{ ok: boolean; devCode?: string }>('/auth/request-otp', { method: 'POST', body: { phone }, auth: false }),
  verifyOtp: (phone: string, code: string, name?: string) =>
    req<{ token: string; user: User }>('/auth/verify-otp', { method: 'POST', body: { phone, code, name }, auth: false }),
  me: () => req<Profile>('/me'),
  earn: (sectionIndex: number, amount: number) =>
    req<{ ok: boolean; awarded: number; points: number }>('/points/earn', { method: 'POST', body: { sectionIndex, amount } }),
  install: (deviceId: string, platform = 'web') =>
    req<{ ok: boolean }>('/events/install', { method: 'POST', body: { deviceId, platform }, auth: false }),
  heartbeat: () => req<{ ok: boolean }>('/events/heartbeat', { method: 'POST' }),
  createRedemption: (points: number, provider: 'BKASH' | 'NAGAD', accountNumber: string) =>
    req<{ ok: boolean; redemption: Redemption }>('/redemptions', { method: 'POST', body: { points, provider, accountNumber } }),
  myRedemptions: () => req<{ redemptions: Redemption[] }>('/redemptions'),
  // admin
  adminStats: () => req<Record<string, number>>('/admin/stats'),
  adminUsers: (sort: 'points' | 'recent' = 'points') => req<{ users: any[] }>(`/admin/users?sort=${sort}`),
  adminRedemptions: (status?: string) => req<{ redemptions: any[] }>(`/admin/redemptions${status ? `?status=${status}` : ''}`),
  adminApprove: (id: string, note?: string) => req<{ ok: boolean }>(`/admin/redemptions/${id}/approve`, { method: 'POST', body: { note } }),
  adminReject: (id: string, note?: string) => req<{ ok: boolean }>(`/admin/redemptions/${id}/reject`, { method: 'POST', body: { note } }),
};

// Stable per-device id for install tracking.
export function deviceId(): string {
  let id = localStorage.getItem('nahw-device-id');
  if (!id) {
    id = 'dev-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('nahw-device-id', id);
  }
  return id;
}
