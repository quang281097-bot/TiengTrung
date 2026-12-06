import Link from 'next/link';

import { getSessionUser } from '../../lib/auth';
import { getHomeData } from '../../lib/homeRepo';
import Icon from '../ui/Icon';
import CourseCard from './CourseCard';
import RecentLessonCard from './RecentLessonCard';
import StatsCard from './StatsCard';
import StreakCard from './StreakCard';
import StudyTimeCard from './StudyTimeCard';

const QUICK_MODULES = [
  {
    id: 'review',
    title: 'Sổ tay & Ôn tập',
    subtitle: '11.462 từ HSK 1–9 · Quiz, Flashcard',
    hanzi: '词',
    href: '/review',
    tone: 'coral',
  },
  {
    id: 'writing',
    title: 'Luyện chữ',
    subtitle: 'Thứ tự nét bút & In phiếu A4',
    hanzi: '写',
    href: '/writing',
    tone: 'jade',
  },
  {
    id: 'reading',
    title: 'Luyện đọc HSK',
    subtitle: 'Đoạn văn, Pinyin & dịch nghĩa',
    hanzi: '读',
    href: '/practice',
    tone: 'amber',
  },
  {
    id: 'dictionary',
    title: 'Từ điển Hán Việt',
    subtitle: 'Tra từ, mẫu câu & phát âm chuẩn',
    hanzi: '典',
    href: '/vocabulary',
    tone: 'indigo',
  },
];

/** Nội dung trang chủ — khung sidebar/header nằm ở app/(learn)/layout.tsx. */
export default async function HomeDashboard() {
  const sessionUser = await getSessionUser();
  const { learner, todayLabel, streak, stats, studyWeek, dailyGoalMinutes, recentLesson, currentCourse, fromDatabase } =
    await getHomeData(sessionUser?.id);

  return (
    <>
      <section className="lx-greeting lx-hero-banner">
        <div className="lx-hero-main">
          <div className="lx-hero-badges">
            <span className="lx-hero-pill">
              <span className="lx-hero-pill-dot" />
              DoDo Chinese Learning
            </span>
            <span className="lx-date">{todayLabel}</span>
          </div>
          <h1>Chào {learner.name}, cùng chinh phục tiếng Trung hôm nay nhé!</h1>
          <p>Từng nét chữ, từng từ vựng mỗi ngày sẽ đưa bạn tiến xa hơn trên hành trình HSK.</p>
          <div className="lx-hero-actions">
            <Link href="/learn" className="lx-hero-btn-primary">
              <Icon name="play" size={15} />
              Vào học ngay
            </Link>
            <Link href="/review" className="lx-hero-btn-secondary">
              <Icon name="layers" size={15} />
              Ôn tập sổ tay HSK
            </Link>
            <Link href="/writing" className="lx-hero-btn-secondary">
              <Icon name="pen" size={15} />
              Tập viết chữ Hán
            </Link>
          </div>
        </div>
        <div className="lx-hero-art" aria-hidden="true">
          <div className="lx-hero-seal">
            <span>学</span>
            <small>HSK 1–9</small>
          </div>
        </div>
      </section>

      <section className="lx-stats" aria-label="Thống kê học tập">
        {stats.map((stat) => (
          <StatsCard key={stat.id} stat={stat} />
        ))}
      </section>

      <section className="lx-quick-grid" aria-label="Lối tắt kỹ năng">
        {QUICK_MODULES.map((mod) => (
          <Link key={mod.id} href={mod.href} className={`lx-quick-card is-${mod.tone}`}>
            <span className="lx-quick-hanzi" lang="zh">
              {mod.hanzi}
            </span>
            <div className="lx-quick-info">
              <strong>{mod.title}</strong>
              <span>{mod.subtitle}</span>
            </div>
            <span className="lx-quick-arrow">
              <Icon name="arrow-right" size={15} />
            </span>
          </Link>
        ))}
      </section>

      <section className="lx-row lx-row-chart">
        <StudyTimeCard days={studyWeek} />
        <StreakCard days={studyWeek} goalMinutes={dailyGoalMinutes} streak={streak} />
      </section>

      <section className="lx-row lx-row-lesson">
        <RecentLessonCard lesson={recentLesson} />
        <CourseCard course={currentCourse} />
      </section>

      <p className="lx-footnote">
        {fromDatabase ? 'Số liệu lấy từ database.' : 'Số liệu minh hoạ cho giao diện học tập.'}
      </p>
    </>
  );
}
