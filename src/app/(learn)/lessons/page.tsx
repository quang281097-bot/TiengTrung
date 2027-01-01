import Link from 'next/link';

import Hsk4Course from '../../../components/practice/Hsk4Course';
import CourseAccessGate from '../../../components/practice/CourseAccessGate';
import FeaturePageLayout from '../../../components/dashboard/FeaturePageLayout';
import Icon from '../../../components/ui/Icon';
import { lessonPageData } from '../../../data/featureMenuData';
import { courseLevels } from '../../../data/homeData';
import { COURSE_OVERVIEW_CARDS } from '../../../data/seoCourseCatalog';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  OG_IMAGES,
  pageMetadata,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  SITE_URL,
  type FaqItem,
} from '../../../lib/seo';
import { getCourseAccess } from '../../../lib/courseAccess';
import '../../../styles/seo-hub.css';

export const dynamic = 'force-dynamic';

const LESSONS_FAQS: FaqItem[] = [
  {
    question: 'DoDo Tiếng Trung hiện có những cấp độ giáo trình HSK 3.0 nào?',
    answer:
      'Hiện đã mở đầy đủ 68 bài học gồm Giáo trình HSK 1 (15 bài), HSK 2 (15 bài), HSK 3 (18 bài) và HSK 4 Tập 4A & 4B (20 bài). Ngoài ra bạn còn có phòng thi thử 35 đề HSK 5 online miễn phí.',
  },
  {
    question: 'Học các khóa HSK 1 đến HSK 4 trên DoDo có cần mua sách riêng không?',
    answer:
      'Mỗi bài học trên web đều đã tích hợp sẵn bài khóa kèm Pinyin và dịch tiếng Việt, audio phòng thu, bảng từ vựng phân tích từng nét viết, điểm ngữ pháp và bài tập tương tác chấm điểm ngay.',
  },
  {
    question: 'Nên học bao nhiêu bài mỗi tuần để tiến bộ đều?',
    answer:
      'Với lịch tự học 30–45 phút mỗi ngày, bạn có thể hoàn thành 2–3 bài mỗi tuần kết hợp ôn flashcard 10 phút và luyện viết chữ Hán trên phiếu A4.',
  },
];

export async function generateMetadata({ searchParams }: { searchParams: { level?: string } }) {
  const level = Number(searchParams.level);
  if (courseLevels.some((course) => course.id === `hsk${level}` && course.locked)) {
    return { title: 'Khóa học đang được biên soạn', robots: { index: false } };
  }
  if (level > 0 && (await getCourseAccess()).status(`hsk-${level}`) === 'locked') {
    return { title: `Khóa học HSK ${level}`, robots: { index: false } };
  }
  if (level === 4) {
    return pageMetadata(
      '/lessons?level=4',
      'Khóa học HSK 4 · Giáo trình HSK 3.0 (20 bài Tập 4A & 4B)',
      'Học 20 bài giáo trình HSK 4 (HSK 3.0) với từ vựng, 160 bản nghe phòng thu, giải thích ngữ pháp và luyện đọc hiểu.',
      ['học hsk 4 online', 'giáo trình chuẩn hsk 4', 'từ vựng hsk 4'],
      { image: OG_IMAGES.courses, canonicalPath: '/giao-trinh-hsk-4' },
    );
  }
  return publicMetadata('/lessons');
}

export default async function LessonsPage({ searchParams }: { searchParams: { level?: string } }) {
  const level = Number(searchParams.level);
  const selectedCourse = courseLevels.find((course) => course.id === `hsk${level}`);
  if (selectedCourse?.locked) {
    return (
      <>
        <section className="lx-greeting">
          <div>
            <p className="lx-eyebrow">HSK {level} · Khóa học</p>
            <h1>Khóa học đang được biên soạn</h1>
            <p>HSK {level} chưa mở vì nội dung bài học đang được hoàn thiện.</p>
          </div>
        </section>
        <section className="lx-card lx-stage" aria-live="polite">
          <div className="lx-course-lock-icon" aria-hidden="true"><Icon name="lock" size={22} /></div>
          <p className="lx-stage-intro">Hiện tại, bạn có thể học trọn bộ HSK 1 đến HSK 4 hoặc luyện 35 đề thi thử HSK 5.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link href="/giao-trinh-hsk-1" className="lx-button">
              Giáo trình HSK 1
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href="/hsk" className="lx-button lx-button-ghost">
              35 Đề thi thử HSK 5
            </Link>
          </div>
        </section>
      </>
    );
  }

  const breadcrumbs = breadcrumbJsonLd([
    { name: SITE_NAME, path: '/' },
    { name: 'Giáo trình HSK 3.0', path: '/lessons' },
  ]);
  const courseListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Hệ thống giáo trình HSK 3.0 từ HSK 1 đến HSK 4',
    itemListElement: COURSE_OVERVIEW_CARDS.map((card, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${card.label} (${card.lessons} bài)`,
      url: `${SITE_URL}${card.slug}`,
    })),
  };
  const faqSchema = faqJsonLd(LESSONS_FAQS);

  const access = await getCourseAccess();
  const coursesSection = {
    title: 'Khóa học HSK',
    cards: courseLevels.map((course, index) => {
      const status = access.status(`hsk-${index + 1}`);
      const disabled = course.locked || (!access.isAdmin && status !== 'open');
      return {
        id: course.id,
        title: course.label,
        meta: course.lessons ? `${course.lessons.length} bài học` : undefined,
        tag: course.locked ? 'Sắp ra mắt' : status === 'locked' ? 'Tạm khóa' : undefined,
        cta: course.locked ? 'Đang biên soạn' : disabled
          ? status === 'locked' ? 'Tạm khóa' : 'Chưa thể mở'
          : 'Vào khóa học',
        locked: disabled,
        href: course.href,
      };
    }),
  };

  const catalog = (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(courseListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <FeaturePageLayout data={{
        ...lessonPageData,
        sections: [coursesSection, ...lessonPageData.sections],
      }} />

      <section className="seo-section" aria-labelledby="lessons-hubs-title">
        <div className="seo-card">
          <div className="seo-card-head">
            <h2 id="lessons-hubs-title">Mục lục chi tiết Giáo trình HSK 3.0 (68 bài học)</h2>
          </div>
          <p className="seo-card-lead">
            Chọn cấp độ HSK bên dưới để xem danh sách đầy đủ toàn bộ bài học, điểm ngữ pháp trọng tâm và bắt đầu học miễn phí:
          </p>
          <div className="seo-course-grid">
            {COURSE_OVERVIEW_CARDS.map((card) => (
              <Link key={card.slug} href={card.slug} className="seo-course-card">
                <div className="seo-course-head">
                  <span className="seo-course-seal" lang="zh-CN" aria-hidden="true">{card.hanzi}</span>
                  <div>
                    <h3>{card.label}</h3>
                    <span className="seo-course-count">{card.lessons} bài học</span>
                  </div>
                </div>
                <p>{card.summary}</p>
                <span className="seo-course-cta">Xem mục lục HSK {card.level} →</span>
              </Link>
            ))}
          </div>

          <h3>Câu hỏi thường gặp về khóa học HSK</h3>
          <div className="seo-faq-list">
            {LESSONS_FAQS.map((faq) => (
              <details key={faq.question} className="seo-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
  if (!selectedCourse) return catalog;

  const slug = `hsk-${level}`;
  const status = access.isAdmin ? 'open' : access.status(slug);
  return (
    <CourseAccessGate slug={slug} label={selectedCourse.label} status={status} adminPreview={access.isAdmin}>
      {status === 'open' && (level === 4 ? <Hsk4Course /> : catalog)}
    </CourseAccessGate>
  );
}
