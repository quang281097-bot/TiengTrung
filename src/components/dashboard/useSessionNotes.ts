import { useEffect, useRef, useState } from 'react';

type Note = { id: string; content: string; updatedAt: string };
type Change = { method: 'POST' | 'PATCH' | 'DELETE'; id?: string; content?: string };
const guestKey = 'dodo:guest-notes';

function readGuestNotes(): Note[] {
  const notes = JSON.parse(sessionStorage.getItem(guestKey) ?? '[]');
  if (!Array.isArray(notes) || !notes.every(note =>
    typeof note?.id === 'string' && typeof note.content === 'string' && typeof note.updatedAt === 'string'
  )) throw new Error('Không thể đọc ghi chú trong tab này.');
  return notes;
}

async function requestNotes<T>(sessionId: string, options: RequestInit, countOnly = false): Promise<T> {
  const response = await fetch(countOnly ? '/api/notes?count' : '/api/notes', {
    ...options,
    cache: 'no-store',
    headers: { 'X-Session-Id': sessionId, 'Content-Type': 'application/json' },
  }).catch(() => { throw new Error('Mất kết nối. Vui lòng thử lại.'); });
  const data = await response.json().catch(() => null);
  if (!data) throw new Error('Không thể truy cập sổ ghi chú.');
  if (!response.ok) throw new Error(data.error ?? 'Không thể truy cập sổ ghi chú.');
  return data;
}

export function useSessionNotes(sessionId: string | undefined, isOpen: boolean) {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [retry, setRetry] = useState(0);
  const reading = useRef<AbortController>();
  const updates = useRef<BroadcastChannel>();

  useEffect(() => {
    async function load() {
      reading.current?.abort();
      reading.current = new AbortController();
      const { signal } = reading.current;
      try {
        const data = !sessionId ? { notes: readGuestNotes() }
          : isOpen ? await requestNotes<{ notes: Note[] }>(sessionId, { signal })
          : await requestNotes<{ count: number }>(sessionId, { signal }, true);
        if (signal.aborted) return;
        setNotes('notes' in data ? data.notes : null);
        setCount('notes' in data ? data.notes.length : data.count);
        setError('');
      } catch (err) {
        if (signal.aborted) return;
        setNotes(null);
        setCount(null);
        setError(err instanceof Error && sessionId ? err.message : 'Không thể đọc ghi chú. Hãy kiểm tra bộ nhớ của trình duyệt.');
      }
    }
    void load();
    if (sessionId && typeof BroadcastChannel !== 'undefined') {
      updates.current = new BroadcastChannel('dodo:notes:' + sessionId);
      updates.current.onmessage = load;
    }
    window.addEventListener('focus', load);
    return () => {
      reading.current?.abort();
      updates.current?.close();
      updates.current = undefined;
      window.removeEventListener('focus', load);
    };
  }, [sessionId, isOpen, retry]);

  async function change({ method, id, content }: Change) {
    if (saving || !notes) return false;
    reading.current?.abort();
    setSaving(true);
    setError('');
    try {
      const next = notes.filter(note => note.id !== id);
      if (sessionId) {
        const { note } = await requestNotes<{ note?: Note }>(sessionId, { method, body: JSON.stringify({ id, content }) });
        if (note) next.unshift(note);
      } else {
        if (content) next.unshift({ id: id ?? String(Date.now()), content, updatedAt: new Date().toISOString() });
        sessionStorage.setItem(guestKey, JSON.stringify(next));
      }
      reading.current?.abort();
      setNotes(next);
      setCount(next.length);
      updates.current?.postMessage('changed');
      return true;
    } catch (err) {
      setError(err instanceof Error && sessionId ? err.message : 'Không thể lưu thay đổi. Hãy kiểm tra bộ nhớ của trình duyệt.');
      return false;
    } finally {
      setSaving(false);
    }
  }

  return { notes, count, error, saving, change, reload: () => setRetry(n => n + 1) };
}
