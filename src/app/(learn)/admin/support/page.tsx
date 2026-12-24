import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';

import SupportChat from '../../../../components/support/SupportChat';
import { LiveInbox, ResolveFeedback } from '../../../../components/support/AdminSupportTools';
import styles from '../../../../components/support/Support.module.css';
import Icon from '../../../../components/ui/Icon';
import { feedbackCategories, formatSupportDate, isFeedbackCategory } from '../../../../data/support';
import type { FeedbackCategory } from '../../../../data/support';
import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';
import {
  findSupportConversation, getFeedbackDashboard, listSupportConversations, supportCursor, userIdPattern,
} from '../../../../lib/support';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Quản lý hỗ trợ', robots: { index: false, follow: false } };

const supportPath = '/admin/support';
const chatPath = `${supportPath}?view=chat`;
const number = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 });

function feedbackHref(category: FeedbackCategory | null, before?: string) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (before) params.set('before', before);
  return params.size ? `${supportPath}?${params}` : supportPath;
}

export default async function AdminSupportPage({ searchParams }: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/');

  const chat = searchParams.view === 'chat';
  const cursor = typeof searchParams.before === 'string' ? supportCursor(searchParams.before) : null;
  const category = isFeedbackCategory(searchParams.category) ? searchParams.category : null;
  let content: ReactNode;
  try {
    const pool = getPool();
    if (!pool) throw new Error('PostgreSQL chưa được cấu hình.');
    if (!chat) {
      content = <FeedbackDashboard data={await getFeedbackDashboard(pool, category, cursor)} category={category} older={!!cursor} />;
    } else {
      const userId = typeof searchParams.user === 'string' ? searchParams.user.toLowerCase() : null;
      const inbox = await listSupportConversations(pool, cursor);
      const contact = inbox.entries.find(item => item.userId === userId)
        ?? (userId && userIdPattern.test(userId) ? await findSupportConversation(pool, userId) : null);
      const inboxPath = cursor ? `${chatPath}&before=${cursor}` : chatPath;
      content = (
        <div className={styles.mailbox} data-selected={userId !== null}>
          <ChatInbox data={inbox} inboxPath={inboxPath} userId={userId} />
          {userId !== null ? (
            <div className={styles.thread}>
              <Link href={inboxPath} className={styles.backLink}><Icon name="arrow-left" size={16} /> Hộp thư hỗ trợ</Link>
              {contact ? <SupportChat key={userId} userId={userId} contactName={contact.name} /> : (
                <p className={styles.error}>Không tìm thấy cuộc trò chuyện.</p>
              )}
            </div>
          ) : (
            <div className={`lx-card ${styles.noSelection}`}>
              <span className={styles.panelIcon}><Icon name="chat" size={24} /></span>
              {inbox.entries.length ? 'Chọn một cuộc trò chuyện để xem và trả lời.' : 'Chưa có tin nhắn.'}
            </div>
          )}
        </div>
      );
    }
  } catch (error) {
    console.error('[support] Không tải được dữ liệu quản trị:', error);
    content = (
      <section className={`lx-card ${styles.panel}`}>
        <p className={styles.error} role="alert">Chưa tải được dữ liệu hỗ trợ. Vui lòng thử lại.</p>
        <a href={chat ? chatPath : feedbackHref(category)} className={styles.backLink}>Tải lại</a>
      </section>
    );
  }

  return (
    <div className={chat ? styles.chatPage : styles.page}>
      <header className={styles.heading}><h1>Quản lý hỗ trợ</h1></header>
      <nav className={styles.tabs} aria-label="Quản lý hỗ trợ">
        <Link href={supportPath} aria-current={chat ? undefined : 'page'}>
          <Icon name="chart" size={18} /> Thống kê góp ý
        </Link>
        <Link href={chatPath} aria-current={chat ? 'page' : undefined}>
          <Icon name="chat" size={18} /> Hộp thư hỗ trợ
        </Link>
      </nav>
      {content}
    </div>
  );
}

function FeedbackDashboard({ data, category, older }: {
  data: Awaited<ReturnType<typeof getFeedbackDashboard>>;
  category: FeedbackCategory | null;
  older: boolean;
}) {
  const { summary, categoryCounts, entries, next } = data;
  return (
    <>
      <dl className={styles.stats} aria-label="Tổng quan góp ý">
        <LiveInbox view="feedback" />
        <div><dt>Tổng góp ý</dt><dd>{number.format(summary.total)}</dd></div>
        <div><dt>Trong 7 ngày qua</dt><dd>{number.format(summary.recent)}</dd></div>
        <div>
          <dt>Đánh giá trung bình</dt>
          <dd>{summary.average === null ? '—' : `${number.format(summary.average)}/5`}</dd>
          <dd className={styles.statNote}>{number.format(summary.rated)} lượt đánh giá</dd>
        </div>
      </dl>
      <section className={`lx-card ${styles.panel}`} aria-labelledby="feedback-list">
        <h2 id="feedback-list">Góp ý của người dùng</h2>
        <nav className={styles.filters} aria-label="Nhóm góp ý">
          <Link href={supportPath} aria-current={category === null ? 'true' : undefined}>Tất cả</Link>
          {(Object.entries(feedbackCategories) as [FeedbackCategory, string][]).map(([value, label]) => (
            <Link key={value} href={feedbackHref(value)} aria-current={category === value ? 'true' : undefined}>
              {label} <span>{number.format(categoryCounts[value] ?? 0)}</span>
            </Link>
          ))}
        </nav>
        {entries.length ? (
          <ul className={styles.entries}>
            {entries.map(item => (
              <li key={item.id}>
                <div className={styles.entryHeader}>
                  <strong>{item.name ?? 'Người dùng ẩn danh'}</strong>
                  <time dateTime={item.createdAt.toISOString()}>{formatSupportDate(item.createdAt)}</time>
                </div>
                <p className={styles.entryMeta}>
                  {feedbackCategories[item.category]}{item.rating !== null && ` · ${item.rating}/5`}
                </p>
                <p className={styles.entryBody}>{item.message}</p>
                {item.page && <p className={styles.context}>Trang liên quan <code>{item.page}</code></p>}
                {item.hasScreenshot && (
                  <a href={`/api/support/feedback?image=${item.id}`} target="_blank" rel="noreferrer" className={styles.backLink}>
                    Xem ảnh đính kèm <Icon name="external" size={14} />
                  </a>
                )}
                <ResolveFeedback id={item.id} resolved={item.resolved} />
              </li>
            ))}
          </ul>
        ) : <p className={styles.empty}>Chưa có góp ý trong danh sách này.</p>}
        <ListNavigation newest={older ? feedbackHref(category) : null} older={next ? feedbackHref(category, next) : null} />
      </section>
    </>
  );
}

function ChatInbox({ data, inboxPath, userId }: {
  data: Awaited<ReturnType<typeof listSupportConversations>>;
  inboxPath: string;
  userId: string | null;
}) {
  return (
    <section className={`lx-card ${styles.panel} ${styles.inboxPanel}`} aria-labelledby="conversations">
      <LiveInbox view="chat" />
      <header className={styles.inboxHeader}>
        <h2 id="conversations">Cuộc trò chuyện</h2>
        <a className={styles.backLink} href={userId ? `${inboxPath}&user=${encodeURIComponent(userId)}` : inboxPath}>
          <Icon name="rotate" size={16} /> Làm mới
        </a>
      </header>
      {data.entries.length ? (
        <ul className={styles.inbox}>
          {data.entries.map(item => (
            <li key={item.userId}>
              <Link href={`${inboxPath}&user=${item.userId}`} prefetch={false}
                aria-current={item.userId === userId ? 'page' : undefined}>
                <div className={styles.entryHeader}>
                  <strong>{item.name}</strong>
                  <time dateTime={item.createdAt.toISOString()}>{formatSupportDate(item.createdAt)}</time>
                </div>
                <span className={styles.entryMeta}>{item.email}</span>
                <span className={styles.preview}>
                  {item.role === 'admin' ? 'DoDo: ' : ''}{item.preview}
                </span>
                {item.role === 'learner' && <span className={styles.waiting}>Chờ phản hồi</span>}
                {item.unread > 0 && <span className={styles.waiting}>{item.unread} chưa đọc</span>}
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className={styles.empty}>Chưa có cuộc trò chuyện trong hộp thư.</p>}
      <ListNavigation newest={inboxPath !== chatPath ? chatPath : null} older={data.next ? `${chatPath}&before=${data.next}` : null} />
    </section>
  );
}

function ListNavigation({ newest, older }: { newest: string | null; older: string | null }) {
  if (!newest && !older) return null;
  return (
    <nav className={styles.listNav} aria-label="Phân trang">
      {newest && <Link href={newest}>Về trang mới nhất</Link>}
      {older && <Link href={older}>Xem thêm <Icon name="arrow-right" size={15} /></Link>}
    </nav>
  );
}
