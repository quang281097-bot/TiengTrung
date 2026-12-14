'use client';

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';

import { formatSupportDate, supportMessageLimit, type SupportHistory } from '../../data/support';
import Icon from '../ui/Icon';
import styles from './Support.module.css';
import { useSupportSubmit } from './useSupportSubmit';

export default function SupportChat({ userId, contactName = 'Đội ngũ DoDo' }: { userId?: string; contactName?: string }) {
  const url = userId ? `/api/support/chat?user=${encodeURIComponent(userId)}` : '/api/support/chat';
  const { send, pending, error } = useSupportSubmit(url, 'Chưa gửi được tin nhắn. Vui lòng thử lại.');
  const [history, setHistory] = useState<SupportHistory | null>(null);
  const [loadError, setLoadError] = useState('');
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [draft, setDraft] = useState('');
  const [refresh, setRefresh] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const followLatest = useRef(true);

  useEffect(() => {
    const controller = new AbortController();
    let activeRequest = false;
    async function load() {
      if (activeRequest || document.hidden) return;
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
      }
    }
    void load();
    const timer = window.setInterval(load, 8000);
    document.addEventListener('visibilitychange', load);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', load);
    };
  }, [url, refresh]);

  useLayoutEffect(() => {
    if (followLatest.current && list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [history]);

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
      <header className={styles.panelHeader}>
        <span className={styles.panelIcon}><Icon name="chat" size={21} /></span>
        <div>
          <h2 id="support-chat-title">{userId ? contactName : 'Chat với DoDo'}</h2>
          {!userId && <p>Cuộc trò chuyện riêng với đội ngũ hỗ trợ.</p>}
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
