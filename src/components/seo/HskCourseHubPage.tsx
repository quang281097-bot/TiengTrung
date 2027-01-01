import Link from 'next/link';

import { COURSE_OVERVIEW_CARDS, type SeoCourseHubData } from '../../data/seoCourseCatalog';
import {
  breadcrumbJsonLd,
  courseJsonLd,
  faqJsonLd,
  serializeJsonLd,
  SITE_NAME,
  SITE_URL,
} from '../../lib/seo';
import Icon from '../ui/Icon';
import '../../styles/seo-hub.css';

export default function HskCourseHubPage({ data }: { data: SeoCourseHubData }) {
  const breadcrumbs = breadcrumbJsonLd([
    { name: SITE_NAME, path: '/' },
    { name: 'Giáo trình HSK 3.0', path: '/lessons' },
    { name: `Giáo trình HSK ${data.level}`, path: data.slug },
  ]);

  const courseSchema = courseJsonLd({
    name: data.title,
    description: data.description,
    path: data.slug,
    level: data.levelLabel,
    lessonCount: data.lessons.length,
  });

  const lessonListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Danh sách ${data.lessons.length} bài học Giáo trình HSK ${data.level}`,
    numberOfItems: data.lessons.length,
    itemListElement: data.lessons.map((lesson, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `HSK ${data.level} Bài ${lesson.lessonNumber}: ${lesson.titleZh} — ${lesson.titleVi}`,
      url: new URL(lesson.href, SITE_URL).href,
    })),
  };

  const faqSchema = faqJsonLd(data.faqs);

  const volumes = data.level === 4 ? ['4A', '4B'] : [null];

  return (
    <div className="seo-hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(courseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(lessonListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <nav className="seo-breadcrumbs" aria-label="Đường dẫn">
        <Link href="/">Trang chủ</Link>
        <span aria-hidden="true">/</span>
        <Link href="/lessons">Giáo trình HSK 3.0</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Giáo trình HSK {data.level}</span>
      </nav>

      <header className="seo-hero">
        <p className="seo-eyebrow">{data.eyebrow}</p>
        <h1>{data.title}</h1>
        <p className="seo-subtitle">{data.subtitle}</p>
        <p className="seo-lead">{data.description}</p>
        <div className="seo-actions">
          <Link href={`/learn?level=${data.level}&lesson=1`} className="lx-button">
            Bắt đầu học HSK {data.level} Bài 1
            <Icon name="arrow-right" size={16} />
          </Link>
          <Link href={`/review?deck=${data.reviewDeckSlug}`} className="lx-button lx-button-ghost">
            Ôn Flashcard HSK {data.level}
          </Link>
          <Link href="/writing" className="lx-button lx-button-ghost">
            Tạo phiếu tập viết A4
          </Link>
        </div>
      </header>

      <section className="seo-metrics" aria-label="Thông tin khóa học">
        <article className="seo-metric-card">
          <small>Số bài giảng</small>
          <strong>{data.lessons.length} bài tương tác</strong>
        </article>
        <article className="seo-metric-card">
          <small>Mục tiêu từ vựng</small>
          <strong>{data.vocabTarget}</strong>
        </article>
        <article className="seo-metric-card">
          <small>Âm thanh luyện nghe</small>
          <strong>{data.audioInfo}</strong>
        </article>
        <article className="seo-metric-card">
          <small>Học phí</small>
          <strong>Miễn phí 100% online</strong>
        </article>
      </section>

      <section className="seo-card" aria-labelledby="course-highlights-title">
        <h2 id="course-highlights-title">Điểm nổi bật khi học HSK {data.level} tại {SITE_NAME}</h2>
        <ul className="seo-checklist">
          {data.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {volumes.map((volume) => {
        const subset = volume
          ? data.lessons.filter((lesson) => lesson.volume === volume)
          : data.lessons;
        return (
          <section
            key={volume ?? 'all'}
            className="seo-card"
            aria-labelledby={`lessons-heading-${volume ?? 'all'}`}
          >
            <div className="seo-card-head">
              <h2 id={`lessons-heading-${volume ?? 'all'}`}>
                {volume
                  ? `Mục lục Giáo trình HSK 4 · Tập ${volume} (${subset.length} bài)`
                  : `Mục lục trọn bộ ${subset.length} bài Giáo trình HSK ${data.level}`}
              </h2>
              <Link href={`/learn?level=${data.level}&lesson=${subset[0]?.lessonNumber ?? 1}`} className="seo-course-cta">
                Vào bài đầu tiên →
              </Link>
            </div>

            <div className="seo-lesson-grid">
              {subset.map((lesson) => (
                <Link key={lesson.lessonNumber} href={lesson.href} className="seo-lesson-item" prefetch={false}>
                  <div className="seo-lesson-meta">
                    <span>HSK {data.level} · Bài {String(lesson.lessonNumber).padStart(2, '0')}</span>
                    <span>Trang {lesson.pageRange}</span>
                  </div>
                  <div className="seo-lesson-zh" lang="zh-CN">{lesson.titleZh}</div>
                  {lesson.titlePinyin && <div className="seo-lesson-pinyin">{lesson.titlePinyin}</div>}
                  <div className="seo-lesson-vi">{lesson.titleVi}</div>
                  {lesson.grammarSummaryVi && (
                    <p className="seo-lesson-grammar">Trọng tâm: {lesson.grammarSummaryVi}</p>
                  )}
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="seo-card" aria-labelledby="other-levels-title">
        <h2 id="other-levels-title">Lộ trình học tiếp theo trong Giáo trình HSK 3.0</h2>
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
              <span className="seo-course-cta">
                {card.level === data.level ? 'Đang xem khóa này' : `Xem giáo trình HSK ${card.level} →`}
              </span>
            </Link>
          ))}
        </div>

        <nav className="seo-link-pills" aria-label="Công cụ luyện tập liên quan">
          <Link href="/bang-pinyin-tieng-trung" className="seo-link-pill">Bảng Pinyin tiếng Trung</Link>
          <Link href="/hoc-tieng-trung" className="seo-link-pill">Lộ trình 7 ngày cho người mới</Link>
          <Link href="/hsk" className="seo-link-pill">35 Đề thi thử HSK 5 online</Link>
          <Link href="/vocabulary" className="seo-link-pill">Từ điển Trung – Việt 100.000+ từ</Link>
          <Link href="/listening" className="seo-link-pill">Luyện nghe qua video</Link>
          <Link href="/game/thanh-pho-dodo" className="seo-link-pill">Game học tiếng Trung Thành phố DoDo</Link>
        </nav>
      </section>

      <section className="seo-card" aria-labelledby="course-faq-title">
        <h2 id="course-faq-title">Câu hỏi thường gặp về Giáo trình HSK {data.level}</h2>
        <div className="seo-faq-list">
          {data.faqs.map((faq) => (
            <details key={faq.question} className="seo-faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
