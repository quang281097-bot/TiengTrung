'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { feedbackInvitation, feedbackPage } from '../../data/support';
import { useSidebar } from '../dashboard/SidebarContext';
import Icon from '../ui/Icon';
import FeedbackForm from './FeedbackForm';
import SupportChat from './SupportChat';
import { useSupportStatus } from './SupportProvider';
import styles from './Support.module.css';

const openFeedback = 'dodo:open-feedback';

export function FeedbackInvitation() {
  return (
    <aside className={styles.invitation}>
      <i aria-hidden="true"><Icon name="chat" size={20} /></i>
      <p>{feedbackInvitation}</p>
      <a href="/support?from=/#gop-y" onClick={event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        window.dispatchEvent(new Event(openFeedback));
      }}>
        Góp ý ngay <Icon name="arrow-right" size={15} />
      </a>
    </aside>
  );
}

export default function FloatingSupport({ open, setActive }: {
  open: boolean; setActive: (tool: 'support' | null) => void;
}) {
  const { user, userReady } = useSidebar();
  const { unread } = useSupportStatus();
  const pathname = usePathname();
  const [tab, setTab] = useState<'chat' | 'feedback'>(user ? 'chat' : 'feedback');
  const [started, setStarted] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function showFeedback() {
      setTab('feedback');
      setActive('support');
    }
    window.addEventListener(openFeedback, showFeedback);
    return () => window.removeEventListener(openFeedback, showFeedback);
  }, [setActive]);

  useEffect(() => {
    if (!open) return;
    setStarted(true);
    closeButton.current?.focus({ preventScroll: true });
  }, [open]);

  function close() {
    setActive(null);
    launcher.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button
        type="button" ref={launcher}
        className={`lx-dictionary-chat-launcher ${styles.launcher}${open ? ' is-open' : ''}`}
        aria-label={open ? 'Thu gọn hỗ trợ' : 'Mở hỗ trợ và góp ý'} aria-expanded={open}
        title={open ? 'Thu gọn hỗ trợ' : 'Chat với DoDo và gửi góp ý'}
        onClick={() => {
          if (open) return close();
          if (unread) setTab('chat');
          setActive('support');
        }}
      >
        <Icon name={open ? 'x' : 'chat'} size={22} />
        {!open && unread > 0 && <b className={styles.badge}>{unread > 99 ? '99+' : unread}</b>}
      </button>
      {(started || open) && (
        <section hidden={!open} className={styles.widget} role="dialog" aria-label="Hỗ trợ DoDo"
          onKeyDown={event => { if (event.key === 'Escape' && !event.nativeEvent.isComposing) close(); }}>
          <header className={styles.widgetHeader}>
            <Image src="/logo.png" width={36} height={36} alt="" unoptimized />
            <strong>Hỗ trợ DoDo</strong>
            <Link href={`/support?from=${encodeURIComponent(pathname)}`} aria-label="Mở trang hỗ trợ" title="Mở trang hỗ trợ">
              <Icon name="external" size={17} />
            </Link>
            <button type="button" ref={closeButton} onClick={close} aria-label="Thu gọn cửa sổ" title="Thu gọn cửa sổ">
              <Icon name="x" size={19} />
            </button>
          </header>
          <p className={styles.widgetNote}>{feedbackInvitation}</p>
          <div className={styles.switcher}>
            <button type="button" aria-pressed={tab === 'chat'} onClick={() => setTab('chat')}>
              <Icon name="chat" size={16} /> Trò chuyện {unread > 0 && `(${unread})`}
            </button>
            <button type="button" aria-pressed={tab === 'feedback'} onClick={() => setTab('feedback')}>
              <Icon name="pen" size={16} /> Góp ý
            </button>
          </div>
          {!userReady ? <p role="status">Đang tải…</p> : (
            <>
              <div hidden={tab !== 'chat'} className={styles.widgetBody}>
                {user ? <SupportChat active={open && tab === 'chat'} compact /> : (
                  <div className={styles.signIn}>
                    <h2>Chat riêng với DoDo</h2>
                    <p>Đăng nhập để nhắn tin và xem lại câu trả lời của đội ngũ hỗ trợ.</p>
                    <Link href="/login" className="lx-button">Đăng nhập <Icon name="arrow-right" size={16} /></Link>
                  </div>
                )}
              </div>
              <div hidden={tab !== 'feedback'} className={styles.widgetBody}>
                <FeedbackForm compact page={feedbackPage(pathname)} guest={!user} />
              </div>
            </>
          )}
        </section>
      )}
    </>
  );
}
