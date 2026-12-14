import Link from 'next/link';

import FeedbackForm from '../../../components/support/FeedbackForm';
import SupportChat from '../../../components/support/SupportChat';
import styles from '../../../components/support/Support.module.css';
import Icon from '../../../components/ui/Icon';
import { feedbackPage } from '../../../data/support';
import { getSessionUser } from '../../../lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Chat và góp ý', robots: { index: false, follow: false } };

export default async function SupportPage({ searchParams }: { searchParams: { from?: string | string[] } }) {
  const user = await getSessionUser();

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <h1>Chat và góp ý</h1>
        <p>Liên hệ đội ngũ hỗ trợ hoặc chia sẻ ý kiến về trải nghiệm học cùng DoDo.</p>
      </header>
      {user ? (
        <div className={styles.supportGrid}>
          <SupportChat />
          <FeedbackForm page={feedbackPage(searchParams.from)} />
        </div>
      ) : (
        <section className={`lx-card ${styles.panel} ${styles.signIn}`}>
          <h2>Đăng nhập để liên hệ với DoDo</h2>
          <p>Tin nhắn và góp ý sẽ được gửi từ tài khoản của bạn.</p>
          <Link href="/login" className="lx-button">Đăng nhập <Icon name="arrow-right" size={16} /></Link>
        </section>
      )}
    </div>
  );
}
