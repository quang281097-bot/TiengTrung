'use client';

import { useRef, useState, type FormEvent } from 'react';
import Icon from '../ui/Icon';
import { useSessionNotes } from './useSessionNotes';
import styles from './FloatingNotes.module.css';

type Props = { sessionId?: string; isOpen: boolean; onToggle: () => void };

export default function FloatingNotes({ sessionId, isOpen, onToggle }: Props) {
  const { notes, count, error, saving, change, reload } = useSessionNotes(sessionId, isOpen);
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState<{ id: string; content: string }>();
  const [deleting, setDeleting] = useState<string>();
  const input = useRef<HTMLTextAreaElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const text = editing?.content ?? draft;

  async function save(event: FormEvent) {
    event.preventDefault();
    const content = text.trim();
    if (!content) return;
    if (await change({ method: editing ? 'PATCH' : 'POST', id: editing?.id, content })) {
      if (editing) setEditing(undefined);
      else setDraft('');
      list.current?.scrollTo(0, 0);
      input.current?.focus();
    }
  }

  const label = count === null ? 'Ghi chú' : `Ghi chú (${count})`;

  return (
    <>
      {isOpen && (
        <section className="lx-dictionary-chat-panel" aria-label="Sổ ghi chú">
          <header className="lx-dictionary-chat-header">
            <span className="lx-dictionary-chat-avatar" aria-hidden="true"><Icon name="pen" size={18} /></span>
            <div>
              <h2>Sổ ghi chú{count !== null && ` (${count})`}</h2>
              <p>{sessionId ? 'Ghi chú được lưu theo tài khoản, kể cả khi đăng xuất.' : 'Chỉ lưu trong tab này đến khi đóng tab.'}</p>
            </div>
            <button type="button" className="lx-dictionary-chat-close" onClick={onToggle} aria-label="Đóng sổ ghi chú">
              <Icon name="x" size={18} />
            </button>
          </header>

          <div className="lx-dictionary-chat-messages" ref={list}>
            {error && (
              <p className="lx-dictionary-chat-error" role="alert">
                {error} <button type="button" className={styles.action} onClick={reload}>Thử lại</button>
              </p>
            )}
            {!error && !notes && <p role="status" className="lx-dictionary-chat-status">Đang tải ghi chú…</p>}
            {notes?.length === 0 && (
              <div className={styles.empty}>
                <Icon name="read" size={32} />
                <strong>Chưa có ghi chú</strong>
                <p>Ghi lại từ mới hoặc câu bạn muốn ôn ở ô bên dưới.</p>
              </div>
            )}
            {notes?.map(note => (
              <article className={`lx-dictionary-chat-word ${styles.note}`} key={note.id}>
                <p>{note.content}</p>
                <footer>
                  {deleting === note.id ? (
                    <>
                      <strong>Xóa ghi chú này?</strong>
                      <button className={styles.action} type="button" disabled={saving} onClick={() => setDeleting(undefined)}>Hủy</button>
                      <button className={styles.primary} type="button" disabled={saving} onClick={async () => {
                        if (await change({ method: 'DELETE', id: note.id })) setDeleting(undefined);
                      }}>Xóa</button>
                    </>
                  ) : (
                    <>
                      <time dateTime={note.updatedAt}>
                        {new Date(note.updatedAt).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}
                      </time>
                      {editing?.id === note.id ? <strong>Đang sửa</strong> : (
                        <>
                          <button type="button" className={styles.action} disabled={saving || !!editing} onClick={() => {
                            setDeleting(undefined);
                            setEditing(note);
                            input.current?.focus();
                          }}>Sửa</button>
                          <button type="button" className={styles.action} disabled={saving} onClick={() => setDeleting(note.id)}>Xóa</button>
                        </>
                      )}
                    </>
                  )}
                </footer>
              </article>
            ))}
          </div>

          <form className={styles.form} onSubmit={save}>
            <textarea
              ref={input}
              aria-label="Nội dung ghi chú"
              placeholder="Viết ghi chú…"
              rows={3}
              value={text}
              maxLength={2000}
              readOnly={saving}
              onChange={event => editing
                ? setEditing({ ...editing, content: event.target.value })
                : setDraft(event.target.value)}
            />
            <footer>
              <span>{text.length.toLocaleString('vi-VN')} / 2.000</span>
              {editing && <button type="button" className={styles.action} disabled={saving} onClick={() => setEditing(undefined)}>Hủy sửa</button>}
              <button className={styles.primary} type="submit" disabled={saving || !notes || !text.trim()}>
                <Icon name="check" size={15} /> {editing ? 'Cập nhật' : 'Lưu ghi chú'}
              </button>
            </footer>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`lx-dictionary-chat-launcher ${styles.launcher}${isOpen ? ' is-open' : ''}`}
        aria-label={`${isOpen ? 'Đóng' : 'Mở'} ${label}`}
        aria-expanded={isOpen}
        title={label}
        onClick={onToggle}
      >
        <Icon name={isOpen ? 'x' : 'pen'} size={22} />
        {!isOpen && <span>Ghi chú</span>}
        {!isOpen && count !== null && count > 0 && <b className={styles.count}>{count > 99 ? '99+' : count}</b>}
      </button>
    </>
  );
}
