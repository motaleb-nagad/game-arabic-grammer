import { useCallback, useEffect, useRef, useState } from 'react';
import App from './App';
import Login from './screens/Login';
import Rewards from './screens/Rewards';
import { api, clearAuth, deviceId, getStoredUser, getToken, type User } from './api';

export default function Root() {
  const [user, setUser] = useState<User | null>(getStoredUser());
  const [authed, setAuthed] = useState<boolean>(!!getToken());
  const [showRewards, setShowRewards] = useState(false);
  const beat = useRef<number | undefined>(undefined);

  // Record a unique install once (anonymous, best-effort).
  useEffect(() => {
    api.install(deviceId()).catch(() => {});
  }, []);

  // Heartbeat while signed in so the admin can see "active now".
  useEffect(() => {
    if (!authed) return;
    const ping = () => api.heartbeat().catch(() => {});
    ping();
    beat.current = window.setInterval(ping, 60_000);
    return () => clearInterval(beat.current);
  }, [authed]);

  const onSectionComplete = useCallback((sectionIndex: number, earnedXP: number) => {
    // Best-effort: the game keeps working even if the sync fails (offline PWA).
    api.earn(sectionIndex, earnedXP).catch(() => {});
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
    setAuthed(false);
    setShowRewards(false);
  }, []);

  if (!authed || !user) {
    return (
      <Login
        onAuthed={(u) => {
          setUser(u);
          setAuthed(true);
        }}
      />
    );
  }

  if (showRewards) return <Rewards onClose={() => setShowRewards(false)} />;

  return <App onSectionComplete={onSectionComplete} onOpenRewards={() => setShowRewards(true)} onLogout={logout} />;
}
