'use client';

import { useEffect, useRef, useState } from 'react';
import type { SessionUser } from '../../lib/auth';
import { startWebUsage } from './webUsageTracker';

export type HeaderUser = Pick<SessionUser, 'sessionId' | 'displayName' | 'role' | 'avatarUrl'>;

export function useWebSession() {
  const [user, setUser] = useState<HeaderUser | null>(null);
  const [userReady, setUserReady] = useState(false);
  const tracker = useRef<ReturnType<typeof startWebUsage>>();

  useEffect(() => {
    let controller: AbortController | undefined;
    async function refreshUser() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const response = await fetch('/api/auth/me', { cache: 'no-store', signal });
        const data = response.ok ? await response.json() : null;
        if (!signal.aborted) setUser(data?.user ?? null);
      } catch {
        if (!signal.aborted) setUser(null);
      } finally {
        if (!signal.aborted) setUserReady(true);
      }
    }
    void refreshUser();
    window.addEventListener('focus', refreshUser);
    window.addEventListener('pageshow', refreshUser);
    return () => {
      controller?.abort();
      window.removeEventListener('focus', refreshUser);
      window.removeEventListener('pageshow', refreshUser);
    };
  }, []);

  const sessionId = user?.sessionId;
  useEffect(() => {
    if (!sessionId) return;
    tracker.current = startWebUsage(sessionId);
    return () => {
      tracker.current?.stop();
      tracker.current = undefined;
    };
  }, [sessionId]);

  async function flushUsage() {
    if (tracker.current) {
      // Không để sự cố ghi thống kê chặn đăng xuất.
      await Promise.race([tracker.current.flush(), new Promise(resolve => setTimeout(resolve, 800))]);
    }
  }

  return { user, setUser, userReady, flushUsage };
}

// Các trang nằm ngoài AppShell.
export function StandaloneWebSession() {
  useWebSession();
  return null;
}
