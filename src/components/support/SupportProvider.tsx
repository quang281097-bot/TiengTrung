'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { useSidebar } from '../dashboard/SidebarContext';

const initial = { unread: 0, inbox: 0, pending: 0, online: null as boolean | null };
const SupportContext = createContext(initial);
export const useSupportStatus = () => useContext(SupportContext);
export const supportChange = 'dodo:support-change';

export function refreshSupport(kind: 'read' | 'chat' | 'feedback' | 'ready') {
  window.dispatchEvent(new CustomEvent(supportChange, { detail: kind }));
}

export default function SupportProvider({ children }: { children: ReactNode }) {
  const { user } = useSidebar();
  const [status, setStatus] = useState(initial);
  const sessionId = user?.sessionId;
  const admin = user?.role === 'admin';

  useEffect(() => {
    setStatus(initial);
    if (!sessionId) return;
    let source: EventSource | undefined;
    let request: AbortController | undefined;
    let lastCheck = 0;
    let lastPresence = 0;

    async function checkStatus() {
      if (document.hidden) return;
      request?.abort();
      request = new AbortController();
      const { signal } = request;
      try {
        const response = await fetch('/api/support/status', { cache: 'no-store', signal });
        if (response.status === 401) {
          source?.close();
          setStatus(initial);
        }
        if (!response.ok) return;
        const result = await response.json();
        if (!signal.aborted) {
          setStatus(result);
          lastCheck = Date.now();
        }
      } catch {
        if (!signal.aborted) setStatus(current => ({ ...current, online: null }));
      }
    }

    function tick() {
      if (document.hidden) return;
      if (admin && Date.now() - lastPresence > 30000) {
        lastPresence = Date.now();
        void fetch('/api/support/status', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
        }).catch(() => {});
      }
      if (source?.readyState !== 1) refreshSupport('ready');
      else if (Date.now() - lastCheck > 30000) void checkStatus();
    }

    function connect() {
      source?.close();
      source = undefined;
      if (document.hidden) return;
      tick();
      if (typeof EventSource !== 'undefined') {
        source = new EventSource('/api/support/events');
        source.onmessage = event => refreshSupport(event.data);
      }
    }
    window.addEventListener(supportChange, checkStatus);
    document.addEventListener('visibilitychange', connect);
    const timer = window.setInterval(tick, 8000);
    connect();
    return () => {
      request?.abort();
      source?.close();
      window.clearInterval(timer);
      window.removeEventListener(supportChange, checkStatus);
      document.removeEventListener('visibilitychange', connect);
    };
  }, [sessionId, admin]);

  return <SupportContext.Provider value={status}>{children}</SupportContext.Provider>;
}
