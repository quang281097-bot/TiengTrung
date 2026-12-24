import Link from 'next/link';

import { getSessionUser } from '../../lib/auth';
import { getHomeData } from '../../lib/homeRepo';
import { SITE_NAME } from '../../lib/seo';
import Icon from '../ui/Icon';
import { FeedbackInvitation } from '../support/FloatingSupport';
import HomeEffectsPreferenceSync from './HomeEffectsPreferenceSync';
import RecentLessonCard from './RecentLessonCard';
import StatsCard from './StatsCard';
import StreakCard from './StreakCard';
import StudyTimeCard from './StudyTimeCard';
import '../../styles/home-dashboard.css';

const QUICK_MODULES = [
  {
    id: 'listening',
    title: 'Luyện nghe',
    subtitle: 'Nghe theo video và phụ đề',
    hanzi: '听',
    href: '/listening',
  },
  {
    id: 'speaking',
    title: 'Luyện nói',
    subtitle: 'Thu âm và luyện phát âm',
    hanzi: '说',
    href: '/speaking',
  },
  {
    id: 'reading',
    title: 'Luyện đọc',
    subtitle: 'Đọc hiểu theo cấp độ HSK',
    hanzi: '读',
    href: '/practice',
  },
  {
    id: 'writing',
    title: 'Luyện chữ',
    subtitle: 'Tập viết theo thứ tự nét',
    hanzi: '写',
    href: '/writing',
  },
  {
    id: 'review',
    title: 'Ôn tập & Sổ tay',
    subtitle: 'Ôn từ vựng cùng flashcard',
    hanzi: '词',
    href: '/review',
  },
  {
    id: 'dictionary',
    title: 'Từ điển Hán Việt',
    subtitle: 'Tra nghĩa, ví dụ và phát âm',
    hanzi: '典',
    href: '/vocabulary',
  },
];

/** Nội dung trang chủ — khung sidebar/header nằm ở app/(learn)/layout.tsx. */
export default async function HomeDashboard() {
  const sessionUser = await getSessionUser();
  const { streak, stats, studyWeek, dailyGoalMinutes, recentLesson, fromDatabase, homeEffectsEnabled } =
    await getHomeData(sessionUser?.id);

  return (
    <div className={`dodo-home${homeEffectsEnabled ? '' : ' is-effects-disabled'}`}>
      <HomeEffectsPreferenceSync isSignedIn={Boolean(sessionUser)} />
      <FeedbackInvitation />
      {!sessionUser && (
        <header className="home-intro">
          <div>
            <h1>Học tiếng Trung online</h1>
            <p className="home-intro-description">
              Cùng {SITE_NAME} luyện nghe, nói, đọc, viết theo <Link href="/lessons">giáo trình HSK 1 đến HSK 4</Link>.
            </p>
          </div>
          <Link href="/hoc-tieng-trung" className="home-catalog">
            Lộ trình 7 ngày cho người mới <Icon name="arrow-right" size={16} />
          </Link>
        </header>
      )}
      <section className="home-learning" aria-label="Bài học gần nhất của bạn">
        <RecentLessonCard lesson={recentLesson} streak={streak} />
      </section>

      <section className="home-section" aria-labelledby="home-practice-heading">
        <h2 id="home-practice-heading">Luyện tập mỗi ngày</h2>
        <div className="home-skills">
          {QUICK_MODULES.map((mod) => (
            <Link key={mod.id} href={mod.href} className="home-skill">
              <span className="home-skill-character" lang="zh" aria-hidden="true">{mod.hanzi}</span>
              <div className="home-skill-info">
                <strong>{mod.title}</strong>
                <span>{mod.subtitle}</span>
              </div>
              <span className="home-skill-arrow" aria-hidden="true"><Icon name="arrow-right" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-activity-heading">
        <h2 id="home-activity-heading">Tiến độ học tập</h2>
        <div className="lx-stats" aria-label="Thống kê học tập">
          {stats.map((stat) => <StatsCard key={stat.id} stat={stat} />)}
        </div>
        <div className="lx-row lx-row-chart">
          <StudyTimeCard days={studyWeek} />
          <StreakCard days={studyWeek} goalMinutes={dailyGoalMinutes} streak={streak} />
        </div>
      </section>

      {!fromDatabase && <p className="lx-footnote">Số liệu học tập minh họa.</p>}
    </div>
  );
}
