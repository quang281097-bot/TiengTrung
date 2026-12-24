import Link from 'next/link';

import FeedbackForm from '../../../components/support/FeedbackForm';
import SupportChat from '../../../components/support/SupportChat';
import styles from '../../../components/support/Support.module.css';
import Icon from '../../../components/ui/Icon';
import { feedbackInvitation, feedbackPage } from '../../../data/support';
import { getSessionUser } from '../../../lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Chat và góp ý', robots: { index: false, follow: false } };

export default async function SupportPage({ searchParams }: { searchParams: { from?: string | string[] } }) {
  const user = await getSessionUser();

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <h1>Chat và góp ý</h1>
        <p>{feedbackInvitation}</p>
      </header>
      <div className={styles.supportGrid}>
        {user ? <SupportChat key={user.sessionId} /> : (
          <section className={`lx-card ${styles.panel} ${styles.signIn}`}>
            <h2>Chat riêng với DoDo</h2>
            <p>Đăng nhập để nhắn tin và xem lại câu trả lời. Bạn có thể gửi góp ý ngay khi chưa đăng nhập.</p>
            <Link href="/login" className="lx-button">Đăng nhập <Icon name="arrow-right" size={16} /></Link>
          </section>
        )}
        <FeedbackForm page={feedbackPage(searchParams.from)} guest={!user} />
      </div>
    </div>
  );
}
