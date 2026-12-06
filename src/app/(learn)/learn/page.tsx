import Link from 'next/link';

import Hsk1Lesson1Slides from '../../../components/practice/Hsk1Lesson1Slides';
import Hsk2LessonSlides from '../../../components/practice/Hsk2LessonSlides';
import PracticeHeader from '../../../components/practice/PracticeHeader';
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
import { loadHsk2Lesson } from '../../../data/hsk2Catalog';
import type { SupportedHsk2LessonNumber } from '../../../data/hsk2Types';
import { courseLevels } from '../../../data/homeData';
import { hsk1Lesson } from '../../../data/practiceData';

export const metadata = { title: 'Học ngay · Giáo trình HSK 1 & HSK 2 (3.0) 《新HSK教程》' };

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
const formatLessonNumber = (num: number) => String(num).padStart(2, '0');

export default async function LearnPage({ searchParams }: { searchParams: { level?: string; lesson?: string } }) {
  const requestedLesson = Number(searchParams.lesson ?? '1');
  const lessonNumber = Number.isInteger(requestedLesson) && requestedLesson >= 1 && requestedLesson <= 15 ? requestedLesson : 1;
  const requestedLevel = Number(searchParams.level ?? '1');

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
          description="Khóa học này chưa mở. Hiện tại bạn có thể học trọn bộ HSK 1 và HSK 2."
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
          </div>
        </section>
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
          title={`Bài ${lessonLabel}: ${activeMeta.titleVi}`}
          titleHanzi={activeMeta.titleZh}
          description="Bài giảng Slide tương tác chuẩn giáo trình 《新HSK教程 2》 (HSK 3.0): 4 bài khóa (3 hội thoại + 1 bài tự sự) kèm 8 track Audio gốc phòng thu, 3 điểm ngữ pháp 小语讲堂, bảng từ vựng phân tích bộ thủ & Ô Mễ viết từng nét, sách bài tập & tập viết đi kèm."
          aside={<span className="lx-date">7 Slide · {hsk2Bundle.vocabulary.length} từ mới</span>}
        />
        <Hsk2LessonSlides bundle={hsk2Bundle} />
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
          title={`Bài ${lessonLabel}: ${activeMeta.titleVi}`}
          titleHanzi={activeMeta.titleZh}
          description="Bài giảng Slide tương tác chuẩn thiết kế giáo trình 《新HSK教程 1》 (HSK 3.0): Bài khóa 1–3 kèm hình minh họa gốc, bật/tắt Pinyin & nghĩa tiếng Việt ngay trong bài khóa, loa nghe từng câu, bảng từ vựng và slide phân tích chi tiết bộ thủ, thứ tự nét viết, mẹo nhớ."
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
