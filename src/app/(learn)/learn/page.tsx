import Link from 'next/link';

import Hsk1Lesson1Slides from '../../../components/practice/Hsk1Lesson1Slides';
import PracticeHeader from '../../../components/practice/PracticeHeader';
import LessonPlayer from '../../../components/practice/LessonPlayer';
import Icon from '../../../components/ui/Icon';
import { HSK1_L1_META, HSK1_L1_VOCABULARY } from '../../../data/hsk1Lesson1Data';
import { HSK1_L2_META, HSK1_L2_VOCABULARY } from '../../../data/hsk1Lesson2Data';
import { HSK1_L3_META, HSK1_L3_VOCABULARY } from '../../../data/hsk1Lesson3Data';
import { HSK1_L4_META, HSK1_L4_VOCABULARY } from '../../../data/hsk1Lesson4Data';
import { HSK1_L5_META, HSK1_L5_VOCABULARY } from '../../../data/hsk1Lesson5Data';
import { hsk1Lesson, lesson } from '../../../data/practiceData';

export const metadata = { title: 'Học ngay · Giáo trình HSK 1 (3.0) 《新HSK教程 1》' };

const HSK1_LESSONS_MAP = {
  1: { meta: HSK1_L1_META, vocabCount: HSK1_L1_VOCABULARY.length },
  2: { meta: HSK1_L2_META, vocabCount: HSK1_L2_VOCABULARY.length },
  3: { meta: HSK1_L3_META, vocabCount: HSK1_L3_VOCABULARY.length },
  4: { meta: HSK1_L4_META, vocabCount: HSK1_L4_VOCABULARY.length },
  5: { meta: HSK1_L5_META, vocabCount: HSK1_L5_VOCABULARY.length },
} as const;

export default function LearnPage({ searchParams }: { searchParams: { level?: string; lesson?: string } }) {
  const requestedLesson = Number(searchParams.lesson ?? '1');
  const lessonNumber = Number.isInteger(requestedLesson) && requestedLesson >= 1 && requestedLesson <= 15 ? requestedLesson : 1;
  const isHsk2 = searchParams.level === '2';
  const lessonData = isHsk2 ? lesson : hsk1Lesson;

  if (!isHsk2 && lessonNumber >= 1 && lessonNumber <= 5) {
    const typedNum = lessonNumber as 1 | 2 | 3 | 4 | 5;
    const { meta: activeMeta, vocabCount } = HSK1_LESSONS_MAP[typedNum];
    return (
      <>
        <PracticeHeader
          eyebrow={`${activeMeta.course} / Bài 0${activeMeta.lessonNumber} (Trang ${activeMeta.pageRange})`}
          title={`Bài 0${activeMeta.lessonNumber}: ${activeMeta.titleVi}`}
          titleHanzi={activeMeta.titleZh}
          description="Bài giảng Slide tương tác chuẩn thiết kế giáo trình 《新HSK教程 1》 (HSK 3.0): Bài khóa 1–3 kèm hình minh họa gốc, bật/tắt Pinyin & nghĩa tiếng Việt ngay trong bài khóa, loa nghe từng câu, bảng từ vựng và slide phân tích chi tiết bộ thủ, thứ tự nét viết, mẹo nhớ."
          aside={<span className="lx-date">6 Slide · {vocabCount} từ mới</span>}
        />
        <Hsk1Lesson1Slides lessonNumber={typedNum} />
      </>
    );
  }

  if (!isHsk2 && lessonNumber > 5) {
    return (
      <>
        <PracticeHeader
          eyebrow="HSK 1 · Khoá học"
          title={`Bài ${lessonNumber}`}
          description="Nội dung bài học này đang được cập nhật."
        />
        <section className="lx-card lx-stage" aria-live="polite">
          <p className="lx-stage-intro">
            Bạn có thể chọn Bài 1 đến Bài 5 đã có đầy đủ Slide bài giảng tương tác chuẩn sách giáo trình 《新HSK教程 1》:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {([1, 2, 3, 4, 5] as const).map((num) => (
              <Link key={num} href={`/learn?level=1&lesson=${num}`} className="lx-button">
                Bài 0{num}: {HSK1_LESSONS_MAP[num].meta.titleZh}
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
