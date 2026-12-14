'use client';

import { useRef, useState } from 'react';

export function useSupportSubmit(url: string, fallback: string) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const attempt = useRef<{ payload: string; requestId: string } | null>(null);
  const sending = useRef(false);

  async function send(data: Record<string, unknown>) {
    if (sending.current) return false;
    sending.current = true;
    setPending(true);
    setError('');
    try {
      const payload = JSON.stringify(data);
      if (attempt.current?.payload !== payload) {
        const bytes = window.crypto.getRandomValues(new Uint8Array(16));
        const requestId = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
        attempt.current = { payload, requestId };
      }
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, requestId: attempt.current.requestId }),
      });
      const result = await response.json();
      if (!response.ok || result?.ok !== true) {
        setError(result?.error ?? fallback);
        return false;
      }
      attempt.current = null;
      return true;
    } catch {
      setError(fallback);
      return false;
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return { send, pending, error };
}
