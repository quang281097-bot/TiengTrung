import Link from 'next/link';

import { COURSE_OVERVIEW_CARDS } from '../../data/seoCourseCatalog';
import { getSessionUser } from '../../lib/auth';
import { getHomeData } from '../../lib/homeRepo';
import { SITE_NAME, type FaqItem } from '../../lib/seo';
import Icon from '../ui/Icon';
import { FeedbackInvitation } from '../support/FloatingSupport';
import HomeEffectsPreferenceSync from './HomeEffectsPreferenceSync';
import RecentLessonCard from './RecentLessonCard';
import StatsCard from './StatsCard';
import StreakCard from './StreakCard';
import StudyTimeCard from './StudyTimeCard';
import '../../styles/home-dashboard.css';
import '../../styles/seo-hub.css';

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Học tiếng Trung trên DoDo Tiếng Trung có miễn phí không?',
    answer:
      'Có. Toàn bộ 68 bài học giáo trình HSK 1 đến HSK 4, 79 đề thi thử HSK 1–5 online, từ điển Trung – Việt 100.000+ mục từ, sổ tay 11.462 từ vựng HSK 1–9, công cụ tạo phiếu tập viết chữ Hán A4 và game Thành phố DoDo đều mở miễn phí trên trình duyệt.',
  },
  {
    question: 'Người mới học tiếng Trung từ con số 0 nên bắt đầu từ đâu?',
    answer:
      'Bạn nên bắt đầu với trang Bảng Pinyin tiếng Trung để nghe quen 21 âm đầu, 36 vần và 4 thanh điệu, kết hợp Lộ trình tự học 7 ngày rồi học lần lượt 15 bài Giáo trình HSK 1.',
  },
  {
    question: 'DoDo Tiếng Trung học theo giáo trình HSK phiên bản nào?',
    answer:
      'Các khóa học HSK 1, HSK 2, HSK 3 và HSK 4 được biên soạn bài bản theo chuẩn giáo trình HSK 3.0 mới nhất, gồm đầy đủ hội thoại, bài đọc, audio phòng thu, phân tích nét viết chữ Hán, ngữ pháp và bài tập tương tác.',
  },
  {
    question: 'Phòng thi thử HSK 5 trên web có file nghe và chấm điểm tự động không?',
    answer:
      'Có. Phòng thi hiện có 35 đề thi thử HSK 5 hoàn chỉnh với đủ 100 câu Nghe – Đọc – Viết, audio phòng thu, đồng hồ đếm ngược 115 phút và bảng chấm điểm chi tiết ngay khi nộp bài.',
  },
];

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
    subtitle: 'Tập viết & tạo phiếu A4',
    hanzi: '写',
    href: '/writing',
  },
  {
    id: 'review',
    title: 'Ôn tập & Sổ tay',
    subtitle: '11.462 từ HSK 1–9 flashcard',
    hanzi: '词',
    href: '/review',
  },
  {
    id: 'dictionary',
    title: 'Từ điển Trung – Việt',
    subtitle: 'Tra nhanh 100.000+ mục từ',
    hanzi: '典',
    href: '/vocabulary',
  },
];

const ECOSYSTEM_HIGHLIGHTS = [
  {
    title: '79 đề thi thử HSK 1–5 online miễn phí',
    body: 'Chọn HSK 2.0 hoặc HSK 3.0, thi đủ đề hoặc luyện từng kỹ năng với audio và đáp án. HSK 3 và 4 phiên bản 3.0 có thêm bài luyện nói.',
    href: '/hsk',
    cta: 'Vào phòng thi HSK',
  },
  {
    title: 'Thành phố DoDo · Game nhập vai học tiếng Trung',
    body: 'Khám phá 4 khu phố, gặp gỡ 43 cư dân, đi siêu thị, quán trà và hoàn thành 50 nhiệm vụ giao tiếp tiếng Trung trực tiếp trên trình duyệt.',
    href: '/game/thanh-pho-dodo',
    cta: 'Chơi Thành phố DoDo',
  },
  {
    title: 'Bảng Pinyin tiếng Trung có âm thanh trực tiếp',
    body: 'Tra cứu 21 âm đầu, 36 vần, 4 thanh điệu, thanh nhẹ và quy tắc biến điệu thanh 3, 不, 一 bằng một chạm nghe chuẩn Bắc Kinh.',
    href: '/bang-pinyin-tieng-trung',
    cta: 'Mở bảng Pinyin',
  },
  {
    title: 'Tạo phiếu tập viết chữ Hán khổ A4',
    body: 'Xem mô phỏng thứ tự từng nét trên ô Mễ, ô Điền và xuất phiếu tập viết A4 để in theo từ vựng HSK 1–9 hoặc bộ chữ tự chọn.',
    href: '/writing',
    cta: 'Tạo phiếu tập viết A4',
  },
  {
    title: 'Sổ tay Flashcard 11.462 từ vựng HSK 1–9',
    body: 'Ôn từ vựng theo từng bài học với 5 chế độ linh hoạt: Flashcard lật thẻ, Trắc nghiệm, Luyện phát âm, Luyện viết và Danh sách từ.',
    href: '/review',
    cta: 'Ôn tập ngay',
  },
  {
    title: 'Lộ trình 7 ngày cho người mới bắt đầu',
    body: 'Mỗi ngày 15 phút làm quen lời chào, thanh điệu, giới thiệu tên và hội thoại đời sống để xây dựng thói quen tự học bền vững tại nhà.',
    href: '/hoc-tieng-trung',
    cta: 'Xem lộ trình 7 ngày',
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
            <h1>Học tiếng Trung online miễn phí chuẩn HSK 3.0</h1>
            <p className="home-intro-description">
              Cùng {SITE_NAME} học trọn bộ <Link href="/lessons">68 bài giáo trình HSK 1 đến HSK 4</Link>, luyện{' '}
              <Link href="/hsk">79 đề thi thử HSK 1–5</Link>, tra <Link href="/vocabulary">từ điển 100.000+ từ</Link> và chơi{' '}
              <Link href="/game/thanh-pho-dodo">game Thành phố DoDo</Link>.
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
            <Link key={mod.id} href={mod.href} prefetch={false} className="home-skill">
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

      {!sessionUser && (
        <>
          <section className="home-section" aria-labelledby="home-courses-heading">
            <h2 id="home-courses-heading">Giáo trình HSK 3.0 từ HSK 1 đến HSK 4</h2>
            <div className="seo-course-grid">
              {COURSE_OVERVIEW_CARDS.map((course) => (
                <Link key={course.slug} href={course.slug} className="seo-course-card">
                  <div className="seo-course-head">
                    <span className="seo-course-seal" lang="zh-CN" aria-hidden="true">{course.hanzi}</span>
                    <div>
                      <h3>{course.label}</h3>
                      <span className="seo-course-count">{course.lessons} bài học tương tác</span>
                    </div>
                  </div>
                  <p>{course.summary}</p>
                  <span className="seo-course-cta">Xem mục lục HSK {course.level} →</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="home-section" aria-labelledby="home-ecosystem-heading">
            <h2 id="home-ecosystem-heading">Công cụ tự học nổi bật tại {SITE_NAME}</h2>
            <div className="seo-feature-grid">
              {ECOSYSTEM_HIGHLIGHTS.map((item) => (
                <article key={item.title} className="seo-feature-item">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <Link href={item.href} className="seo-course-cta">
                    {item.cta} →
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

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

      {!sessionUser && (
        <section className="home-section" aria-labelledby="home-faq-heading">
          <h2 id="home-faq-heading">Câu hỏi thường gặp</h2>
          <div className="seo-faq-list">
            {HOME_FAQS.map((faq) => (
              <details key={faq.question} className="seo-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {!fromDatabase && <p className="lx-footnote">Số liệu học tập minh họa.</p>}
    </div>
  );
}
