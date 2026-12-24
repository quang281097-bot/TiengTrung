'use client';

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';

import { formatSupportDate, supportMessageLimit, type SupportHistory } from '../../data/support';
import Icon from '../ui/Icon';
import styles from './Support.module.css';
import { useSupportSubmit } from './useSupportSubmit';
import { refreshSupport, supportChange, useSupportStatus } from './SupportProvider';

export default function SupportChat({ userId, contactName = 'Đội ngũ DoDo', active = true, compact }: {
  userId?: string; contactName?: string; active?: boolean; compact?: boolean;
}) {
  const { online } = useSupportStatus();
  const url = userId ? `/api/support/chat?user=${encodeURIComponent(userId)}` : '/api/support/chat';
  const { send, pending, error } = useSupportSubmit(url, 'Chưa gửi được tin nhắn. Vui lòng thử lại.');
  const [history, setHistory] = useState<SupportHistory | null>(null);
  const [loadError, setLoadError] = useState('');
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [draft, setDraft] = useState('');
  const [refresh, setRefresh] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const followLatest = useRef(true);
  const lastSeen = useRef<string>();
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    let activeRequest = false;
    let queued = false;
    async function load() {
      if (document.hidden || controller.signal.aborted) return;
      if (activeRequest) { queued = true; return; }
      activeRequest = true;
      try {
        const latest = await readHistory(url, controller.signal);
        if (controller.signal.aborted) return;
        setHistory(current => {
          if (!current?.messages.length || !latest.messages.length) return latest;
          const firstLatest = BigInt(latest.messages[0].id);
          const overlap = latest.hasOlder ? current.messages.findIndex(message => BigInt(message.id) >= firstLatest) : 0;
          if (overlap < 0) return latest;
          const hasOlder = latest.hasOlder && current.hasOlder;
          const previous = current.messages.slice(overlap);
          if (hasOlder === current.hasOlder && previous.length === latest.messages.length
            && previous.every((message, index) => message.id === latest.messages[index].id)) {
            return current;
          }
          return { messages: [...current.messages.slice(0, overlap), ...latest.messages], hasOlder };
        });
        setLoadError('');
      } catch (failure) {
        if (!controller.signal.aborted) setLoadError((failure as Error).message);
      } finally {
        activeRequest = false;
        if (queued) {
          queued = false;
          void load();
        }
      }
    }
    function update(event: Event) {
      if (['chat', 'ready'].includes((event as CustomEvent).detail)) void load();
    }
    void load();
    window.addEventListener(supportChange, update);
    return () => {
      controller.abort();
      window.removeEventListener(supportChange, update);
    };
  }, [url, refresh, active]);

  useLayoutEffect(() => {
    if (active && followLatest.current && list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [history, active]);

  useEffect(() => {
    const box = list.current;
    if (!active || !box) return;
    const resize = new ResizeObserver(() => {
      if (followLatest.current) box.scrollTop = box.scrollHeight;
    });
    resize.observe(box);
    return () => resize.disconnect();
  }, [active]);

  const latest = history?.messages.at(-1)?.id;
  useEffect(() => {
    if (!active || !latest || !end.current || latest === lastSeen.current) return;
    let visible = false;
    let saving = false;
    async function markRead() {
      if (!visible || document.hidden || saving || lastSeen.current === latest) return;
      saving = true;
      try {
        const response = await fetch(url, {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ through: latest }),
        });
        if (response.ok) {
          lastSeen.current = latest;
          refreshSupport('read');
        }
      } catch {
        // Keep unread until the next visible read succeeds.
      } finally {
        saving = false;
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      void markRead();
    });
    observer.observe(end.current);
    document.addEventListener('visibilitychange', markRead);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', markRead);
    };
  }, [active, latest, url]);

  async function loadOlder() {
    const first = history?.messages[0]?.id;
    if (!first || loadingOlder) return;
    setLoadingOlder(true);
    try {
      const older = await readHistory(`${url}${userId ? '&' : '?'}before=${first}`);
      followLatest.current = false;
      setHistory(current => current?.messages[0]?.id === first
        ? { messages: [...older.messages, ...current.messages], hasOlder: older.hasOlder }
        : current);
      setLoadError('');
    } catch (failure) {
      setLoadError((failure as Error).message);
    } finally {
      setLoadingOlder(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.trim()) return;
    if (await send({ message: draft.trim() })) {
      setDraft('');
      followLatest.current = true;
      setRefresh(value => value + 1);
    }
  }

  return (
    <section className={`lx-card ${styles.panel}`} aria-labelledby="support-chat-title">
      <header className={compact ? styles.compactHeader : styles.panelHeader}>
        <span className={styles.panelIcon}><Icon name="chat" size={21} /></span>
        <div>
          <h2 id="support-chat-title">{userId ? contactName : 'Chat với DoDo'}</h2>
          {!userId && (
            <p className={online ? styles.online : undefined}>
              {online === null ? 'Cuộc trò chuyện riêng với đội ngũ hỗ trợ.' : online
                ? 'Đội ngũ DoDo đang trực tuyến' : 'Hiện đang ngoại tuyến. Bạn vẫn có thể để lại tin nhắn.'}
            </p>
          )}
        </div>
      </header>
      <div
        className={styles.chatHistory} ref={list} tabIndex={0} aria-label="Lịch sử tin nhắn"
        onScroll={event => {
          const box = event.currentTarget;
          followLatest.current = box.scrollHeight - box.scrollTop - box.clientHeight < 32;
        }}
      >
        {history?.hasOlder && (
          <button type="button" className={styles.historyButton} onClick={loadOlder} disabled={loadingOlder}>
            {loadingOlder ? 'Đang tải…' : 'Xem tin nhắn cũ'}
          </button>
        )}
        {!history && !loadError && <p className={styles.chatEmpty} role="status">Đang tải cuộc trò chuyện…</p>}
        {history?.messages.length === 0 && <p className={styles.chatEmpty}>Bạn cần hỗ trợ gì khi học cùng DoDo?</p>}
        <ol className={styles.messages} role="log" aria-label="Tin nhắn">
          {history?.messages.map(message => {
            const own = message.role === (userId ? 'admin' : 'learner');
            return (
              <li key={message.id} className={own ? styles.ownMessage : undefined}>
                <div className={styles.messageMeta}>
                  <strong>{own ? 'Bạn' : contactName}</strong>
                  <time dateTime={message.createdAt}>{formatSupportDate(message.createdAt)}</time>
                </div>
                <p>{message.message}</p>
              </li>
            );
          })}
        </ol>
        <div ref={end} aria-hidden="true" style={{ height: 1 }} />
      </div>
      {loadError && (
        <div className={styles.chatError}>
          <p className={styles.error} role="alert">{loadError}</p>
          <button type="button" className={styles.historyButton} onClick={() => setRefresh(value => value + 1)}>Tải lại</button>
        </div>
      )}
      <form onSubmit={submit} className={styles.composer}>
        <label className="lx-sr-only" htmlFor="support-message">Tin nhắn</label>
        <textarea
          id="support-message" rows={2} placeholder="Nhập tin nhắn…" maxLength={supportMessageLimit}
          onKeyDown={event => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && !window.matchMedia('(pointer: coarse)').matches) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          value={draft} onChange={event => setDraft(event.target.value)} disabled={pending}
        />
        <button type="submit" className="lx-button" disabled={pending || !draft.trim()}>
          {pending ? 'Đang gửi…' : 'Gửi'} <Icon name="arrow-right" size={16} />
        </button>
      </form>
      {error && <p className={styles.error} role="alert">{error}</p>}
    </section>
  );
}

async function readHistory(url: string, signal?: AbortSignal): Promise<SupportHistory> {
  const response = await fetch(url, { cache: 'no-store', signal });
  const history = await response.json().catch(() => null);
  if (!response.ok || !Array.isArray(history?.messages)) {
    throw new Error(history?.error ?? 'Chưa tải được tin nhắn. Vui lòng thử lại.');
  }
  return history;
}
