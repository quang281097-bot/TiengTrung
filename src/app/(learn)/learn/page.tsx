import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import Hsk1Lesson1Slides from '../../../components/practice/Hsk1Lesson1Slides';
import Hsk2LessonSlides from '../../../components/practice/Hsk2LessonSlides';
import Hsk3LessonSlides from '../../../components/practice/Hsk3LessonSlides';
import Hsk4LessonSlides from '../../../components/practice/Hsk4LessonSlides';
import { loadHsk4Lesson } from '../../../data/hsk4Catalog';
import PracticeHeader from '../../../components/practice/PracticeHeader';
import CourseAccessGate from '../../../components/practice/CourseAccessGate';
import LessonPlayer from '../../../components/practice/LessonPlayer';
import Icon from '../../../components/ui/Icon';
import { HSK1_L1_META, HSK1_L1_VOCABULARY } from '../../../data/hsk1Lesson1Data';
import { HSK1_L2_META, HSK1_L2_VOCABULARY } from '../../../data/hsk1Lesson2Data';
import { HSK1_L3_META, HSK1_L3_VOCABULARY } from '../../../data/hsk1Lesson3Data';
import { HSK1_L4_META, HSK1_L4_VOCABULARY } from '../../../data/hsk1Lesson4Data';
import { HSK1_L5_META, HSK1_L5_VOCABULARY } from '../../../data/hsk1Lesson5Data';
import { HSK1_L6_META, HSK1_L6_VOCABULARY } from '../../../data/hsk1Lesson6Data';
import { HSK1_L7_META, HSK1_L7_VOCABULARY } from '../../../data/hsk1Lesson7Data';
import { HSK1_L8_META, HSK1_L8_VOCABULARY } from '../../../data/hsk1Lesson8Data';
import { HSK1_L9_META, HSK1_L9_VOCABULARY } from '../../../data/hsk1Lesson9Data';
import { HSK1_L10_META, HSK1_L10_VOCABULARY } from '../../../data/hsk1Lesson10Data';
import { HSK1_L11_META, HSK1_L11_VOCABULARY } from '../../../data/hsk1Lesson11Data';
import { HSK1_L12_META, HSK1_L12_VOCABULARY } from '../../../data/hsk1Lesson12Data';
import { HSK1_L13_META, HSK1_L13_VOCABULARY } from '../../../data/hsk1Lesson13Data';
import { HSK1_L14_META, HSK1_L14_VOCABULARY } from '../../../data/hsk1Lesson14Data';
import { HSK1_L15_META, HSK1_L15_VOCABULARY } from '../../../data/hsk1Lesson15Data';
import { HSK2_CATALOG, loadHsk2Lesson } from '../../../data/hsk2Catalog';
import type { SupportedHsk2LessonNumber } from '../../../data/hsk2Types';
import { hsk2Comprehensive } from '../../../data/hsk2Comprehensive';
import { hsk2Warmups } from '../../../data/hsk2Warmups';
import { HSK3_CATALOG, loadHsk3Lesson } from '../../../data/hsk3Catalog';
import type { SupportedHsk3LessonNumber } from '../../../data/hsk3Types';
import { hsk3Comprehensive } from '../../../data/hsk3Comprehensive';
import { hsk3Warmups } from '../../../data/hsk3Warmups';
import { activeCourseLevels, courseLevels } from '../../../data/homeData';
import { hsk1Lesson } from '../../../data/practiceData';

import {
  breadcrumbJsonLd,
  OG_IMAGES,
  pageMetadata,
  serializeJsonLd,
  SITE_NAME,
  SITE_URL,
} from '../../../lib/seo';
import { getCourseAccess } from '../../../lib/courseAccess';
import '../../../styles/seo-hub.css';

export const dynamic = 'force-dynamic';

const HSK1_LESSONS_MAP = {
  1: { meta: HSK1_L1_META, vocabCount: HSK1_L1_VOCABULARY.length },
  2: { meta: HSK1_L2_META, vocabCount: HSK1_L2_VOCABULARY.length },
  3: { meta: HSK1_L3_META, vocabCount: HSK1_L3_VOCABULARY.length },
  4: { meta: HSK1_L4_META, vocabCount: HSK1_L4_VOCABULARY.length },
  5: { meta: HSK1_L5_META, vocabCount: HSK1_L5_VOCABULARY.length },
  6: { meta: HSK1_L6_META, vocabCount: HSK1_L6_VOCABULARY.length },
  7: { meta: HSK1_L7_META, vocabCount: HSK1_L7_VOCABULARY.length },
  8: { meta: HSK1_L8_META, vocabCount: HSK1_L8_VOCABULARY.length },
  9: { meta: HSK1_L9_META, vocabCount: HSK1_L9_VOCABULARY.length },
  10: { meta: HSK1_L10_META, vocabCount: HSK1_L10_VOCABULARY.length },
  11: { meta: HSK1_L11_META, vocabCount: HSK1_L11_VOCABULARY.length },
  12: { meta: HSK1_L12_META, vocabCount: HSK1_L12_VOCABULARY.length },
  13: { meta: HSK1_L13_META, vocabCount: HSK1_L13_VOCABULARY.length },
  14: { meta: HSK1_L14_META, vocabCount: HSK1_L14_VOCABULARY.length },
  15: { meta: HSK1_L15_META, vocabCount: HSK1_L15_VOCABULARY.length },
} as const;

type ReadyHsk1LessonNumber = keyof typeof HSK1_LESSONS_MAP;
const READY_HSK1_LESSONS: ReadyHsk1LessonNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
const lessonCount = (level: number) => courseLevels.find((course) => course.id === `hsk${level}`)?.lessons?.length ?? 0;
const formatLessonNumber = (num: number) => String(num).padStart(2, '0');

type LearnProps = { searchParams: { level?: string; lesson?: string } };

export async function generateMetadata({ searchParams }: LearnProps) {
  const level = Number(searchParams.level ?? '1');
  const number = Number(searchParams.lesson ?? '1');
  const course = courseLevels.find((item) => item.id === `hsk${level}`);
  const lesson = course?.lessons?.[number - 1];
  if (!lesson || course?.locked || !Number.isInteger(number)) {
    return { title: 'Học tiếng Trung theo giáo trình HSK', robots: { index: false } };
  }
  const access = await getCourseAccess();
  if (access.status(`hsk-${level}`) === 'locked') {
    return { title: `Khóa học HSK ${level}`, robots: { index: false } };
  }

  const meta = level === 4 ? await loadHsk4Lesson(number)
    : level === 3 ? HSK3_CATALOG[number as SupportedHsk3LessonNumber]
    : level === 2 ? HSK2_CATALOG[number as SupportedHsk2LessonNumber]
    : HSK1_LESSONS_MAP[number as ReadyHsk1LessonNumber].meta;
  const grammarNote = 'grammarSummaryVi' in meta && meta.grammarSummaryVi
    ? ` Trọng tâm: ${meta.grammarSummaryVi}.`
    : '';
  const pinyinNote = meta.titlePinyin ? ` (${meta.titlePinyin})` : '';
  return pageMetadata(
    lesson.href,
    `HSK ${level} Bài ${number}: ${meta.titleZh} – ${meta.titleVi}`,
    `Học bài ${number} Giáo trình HSK ${level} chuẩn HSK 3.0: “${meta.titleZh}”${pinyinNote} — ${meta.titleVi}.${grammarNote} Có audio phòng thu, từ vựng và bài tập tương tác miễn phí.`,
    [
      `hsk ${level} bài ${number}`,
      `giáo trình hsk ${level} bài ${number}`,
      `từ vựng hsk ${level} bài ${number}`,
      meta.titleZh,
    ],
    { image: OG_IMAGES.courses },
  );
}

export default async function LearnPage({ searchParams }: LearnProps) {
  if (!searchParams.level && !searchParams.lesson) {
    const recentLesson = cookies().get('dodo_recent_lesson')?.value;
    const match = recentLesson?.match(/^([1234])-(\d{1,2})$/);
    const parsedLevel = match ? Number(match[1]) : 1;
    const maxRecentLesson = lessonCount(parsedLevel);
    const parsedLesson = match ? Number(match[2]) : 1;
    const access = await getCourseAccess();
    const canOpen = (slug: string) => access.isAdmin || access.status(slug) === 'open';
    const isValidRecent = Boolean(match && parsedLesson >= 1 && parsedLesson <= maxRecentLesson
      && canOpen(`hsk-${parsedLevel}`));
    const level = isValidRecent ? parsedLevel : activeCourseLevels.find(course => canOpen(course.slug))?.level ?? 1;
    const lesson = isValidRecent ? parsedLesson : 1;
    redirect(`/learn?level=${level}&lesson=${lesson}`);
  }

  const requestedLevel = Number(searchParams.level ?? '1');
  const maxLessonForLevel = lessonCount(requestedLevel);
  const requestedLesson = Number(searchParams.lesson ?? '1');
  const lessonNumber =
    Number.isInteger(requestedLesson) && requestedLesson >= 1 && requestedLesson <= maxLessonForLevel
      ? requestedLesson
      : 1;

  if (!Number.isInteger(requestedLevel) || requestedLevel < 1 || requestedLevel > 6) {
    return (
      <>
        <PracticeHeader eyebrow="Khóa học" title="Không tìm thấy khóa học" description="Vui lòng chọn một khóa HSK từ 1 đến 6." />
      </>
    );
  }

  const selectedCourse = courseLevels.find((course) => course.id === `hsk${requestedLevel}`);
  if (selectedCourse?.locked) {
    return (
      <>
        <PracticeHeader
          eyebrow={`HSK ${requestedLevel} · Khóa học`}
          title={`HSK ${requestedLevel} đang được biên soạn`}
          description="Khóa học này chưa mở. Hiện tại bạn có thể học trọn bộ từ HSK 1 đến HSK 4."
        />
        <section className="lx-card lx-stage" aria-live="polite">
          <div className="lx-course-lock-icon" aria-hidden="true"><Icon name="lock" size={22} /></div>
          <p className="lx-stage-intro">Nội dung HSK {requestedLevel} sẽ được mở khi hoàn thiện giáo trình và bài tập.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link href="/learn?level=1&lesson=1" className="lx-button">
              Học HSK 1
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href="/learn?level=2&lesson=1" className="lx-button lx-button-ghost">
              Học HSK 2
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href="/learn?level=3&lesson=1" className="lx-button lx-button-ghost">
              Học HSK 3
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href="/learn?level=4&lesson=1" className="lx-button lx-button-ghost">
              Học HSK 4
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>
        </section>
      </>
    );
  }

  const access = await getCourseAccess();
  const slug = `hsk-${requestedLevel}`;
  const status = access.isAdmin ? 'open' : access.status(slug);
  const lessonHref = `/learn?level=${requestedLevel}&lesson=${lessonNumber}`;
  const hubPath = `/giao-trinh-hsk-${requestedLevel}`;
  const isIndexedLevel = status === 'open' && requestedLevel >= 1 && requestedLevel <= 4;
  const breadcrumbs = isIndexedLevel
    ? breadcrumbJsonLd([
        { name: SITE_NAME, path: '/' },
        { name: `Giáo trình HSK ${requestedLevel}`, path: hubPath },
        { name: `Bài ${lessonNumber}`, path: lessonHref },
      ])
    : null;
  const lessonSchema = isIndexedLevel
    ? {
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        name: `Giáo trình HSK ${requestedLevel} · Bài ${lessonNumber}`,
        url: new URL(lessonHref, SITE_URL).href,
        inLanguage: ['vi', 'zh-CN'],
        educationalLevel: `HSK ${requestedLevel}`,
        isAccessibleForFree: true,
        isPartOf: {
          '@type': 'Course',
          name: `Giáo trình HSK ${requestedLevel} (Chuẩn HSK 3.0)`,
          url: `${SITE_URL}${hubPath}`,
        },
        provider: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
      }
    : null;

  return (
    <CourseAccessGate slug={slug} label={`HSK ${requestedLevel}`} status={status} adminPreview={access.isAdmin}>
      {status === 'open' && (
        <>
          {breadcrumbs && (
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
          )}
          {lessonSchema && (
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(lessonSchema) }} />
          )}
          <LessonContent requestedLevel={requestedLevel} lessonNumber={lessonNumber} />
          {requestedLevel >= 1 && requestedLevel <= 4 && (
            <nav className="seo-link-pills" style={{ marginTop: 22 }} aria-label="Điều hướng bài học HSK">
              <Link href={hubPath} className="seo-link-pill">Mục lục Giáo trình HSK {requestedLevel}</Link>
              {lessonNumber > 1 && (
                <Link href={`/learn?level=${requestedLevel}&lesson=${lessonNumber - 1}`} className="seo-link-pill" prefetch={false}>
                  ← Bài {lessonNumber - 1}
                </Link>
              )}
              {lessonNumber < maxLessonForLevel && (
                <Link href={`/learn?level=${requestedLevel}&lesson=${lessonNumber + 1}`} className="seo-link-pill" prefetch={false}>
                  Bài {lessonNumber + 1} →
                </Link>
              )}
              <Link href={`/review?deck=hsk-${requestedLevel}`} className="seo-link-pill">Ôn Flashcard HSK {requestedLevel}</Link>
            </nav>
          )}
        </>
      )}
    </CourseAccessGate>
  );
}

async function LessonContent({ requestedLevel, lessonNumber }: { requestedLevel: number; lessonNumber: number }) {
  if (requestedLevel === 4) {
    const lesson = await loadHsk4Lesson(lessonNumber);
    return <Hsk4LessonSlides key={lessonNumber} lesson={lesson} />;
  }

  if (requestedLevel === 3) {
    const typedHsk3Num = lessonNumber as SupportedHsk3LessonNumber;
    const hsk3Bundle = await loadHsk3Lesson(typedHsk3Num);
    const activeMeta = hsk3Bundle.meta;
    const lessonLabel = formatLessonNumber(activeMeta.lessonNumber);
    return (
      <>
        <PracticeHeader
          eyebrow={`${activeMeta.course} / Bài ${lessonLabel} (Trang ${activeMeta.pageRange})`}
          title={`Bài ${lessonLabel}: ${activeMeta.titleZh} · ${activeMeta.titleVi}`}
          aside={<span className="lx-date">7 Slide · {hsk3Bundle.vocabulary.length} từ mới</span>}
        />
        <Hsk3LessonSlides key={hsk3Bundle.lessonNumber} bundle={hsk3Bundle} warmup={hsk3Warmups[typedHsk3Num]}
          comprehensive={hsk3Comprehensive[typedHsk3Num]} />
      </>
    );
  }

  if (requestedLevel === 2) {
    const typedHsk2Num = lessonNumber as SupportedHsk2LessonNumber;
    const hsk2Bundle = await loadHsk2Lesson(typedHsk2Num);
    const activeMeta = hsk2Bundle.meta;
    const lessonLabel = formatLessonNumber(activeMeta.lessonNumber);
    return (
      <>
        <PracticeHeader
          eyebrow={`${activeMeta.course} / Bài ${lessonLabel} (Trang ${activeMeta.pageRange})`}
          title={`Bài ${lessonLabel}: ${activeMeta.titleZh} · ${activeMeta.titleVi}`}
          aside={<span className="lx-date">7 Slide · {hsk2Bundle.vocabulary.length} từ mới</span>}
        />
        <Hsk2LessonSlides key={hsk2Bundle.lessonNumber} bundle={hsk2Bundle} warmup={hsk2Warmups[typedHsk2Num]}
          comprehensive={hsk2Comprehensive[typedHsk2Num]} />
      </>
    );
  }

  const lessonData = hsk1Lesson;

  if (lessonNumber >= 1 && lessonNumber <= 15) {
    const typedNum = lessonNumber as ReadyHsk1LessonNumber;
    const { meta: activeMeta, vocabCount } = HSK1_LESSONS_MAP[typedNum];
    const lessonLabel = formatLessonNumber(activeMeta.lessonNumber);
    return (
      <>
        <PracticeHeader
          eyebrow={`${activeMeta.course} / Bài ${lessonLabel} (Trang ${activeMeta.pageRange})`}
          title={`Bài ${lessonLabel}: ${activeMeta.titleZh} · ${activeMeta.titleVi}`}
          aside={<span className="lx-date">6 Slide · {vocabCount} từ mới</span>}
        />
        <Hsk1Lesson1Slides lessonNumber={typedNum} />
      </>
    );
  }

  if (lessonNumber > 15) {
    return (
      <>
        <PracticeHeader
          eyebrow="HSK 1 · Khoá học"
          title={`Bài ${lessonNumber}`}
          description="Nội dung bài học này đang được cập nhật."
        />
        <section className="lx-card lx-stage" aria-live="polite">
          <p className="lx-stage-intro">
            Bạn có thể chọn trọn bộ Bài 1 đến Bài 15 đã có đầy đủ Slide bài giảng tương tác chuẩn sách giáo trình 《新HSK教程 1》:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {READY_HSK1_LESSONS.map((num) => (
              <Link key={num} href={`/learn?level=1&lesson=${num}`} className="lx-button">
                Bài {formatLessonNumber(num)}: {HSK1_LESSONS_MAP[num].meta.titleZh}
              </Link>
            ))}
          </div>
        </section>
      </>
    );
  }

  const aside = (
    <>
      <div className="lx-thumb lx-thumb-wide" aria-hidden="true">
        <span className="lx-thumb-tag">{lessonData.thumb.tag}</span>
        <span className="lx-thumb-hanzi" lang="zh-CN">
          {lessonData.thumb.hanzi}
        </span>
        <span className="lx-thumb-caption">{lessonData.thumb.caption}</span>
      </div>

      <section className="lx-card lx-side-card">
        <h2 className="lx-card-title">Mục tiêu bài học</h2>
        <ul className="lx-goals">
          {lessonData.goals.map((goal) => (
            <li key={goal}>
              <Icon name="target" size={15} />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="lx-card lx-side-card">
        <h2 className="lx-card-title">Ghi nhớ nhanh</h2>
        <dl className="lx-notes">
          {lessonData.notes.map((note) => (
            <div key={note.title}>
              <dt>{note.title}</dt>
              <dd lang="vi">{note.body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );

  return (
    <>
      <PracticeHeader
        eyebrow={`${lessonData.course} / ${lessonData.topic}`}
        title={lessonData.title}
        titleHanzi={lessonData.titleHanzi}
        description={lessonData.description}
        aside={<span className="lx-date">{lessonData.remaining}</span>}
      />
      <LessonPlayer lesson={lessonData} aside={aside} />
    </>
  );
}
