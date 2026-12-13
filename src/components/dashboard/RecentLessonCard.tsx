import Link from 'next/link';

import { recentLesson } from '../../data/homeData';
import Icon from '../ui/Icon';

export default function RecentLessonCard({
  lesson,
  streak = 0,
}: {
  lesson: typeof recentLesson;
  streak?: number;
}) {
  const percent = lesson.partsTotal > 0 ? Math.round((lesson.partsDone / lesson.partsTotal) * 100) : 0;

  return (
    <article className="home-lesson" aria-labelledby="home-lesson-title">
      <div className="home-lesson-art" aria-hidden="true">
        <span className="home-cloud home-cloud-one" />
        <span className="home-cloud home-cloud-two" />
        <span className="home-petal home-petal-one" />
        <span className="home-petal home-petal-two" />
        <span className="home-petal home-petal-three" />
        <span className="home-petal home-petal-four" />
        <span className="home-petal home-petal-five" />
        <span className="home-petal home-petal-six" />
      </div>
      <div className="home-lesson-content">
        <p className="home-lesson-meta">
          <span>{lesson.course}</span>
          {lesson.topic && <span>{lesson.topic}</span>}
          <span className="home-streak-chip">
            <Icon name="flame" size={14} />
            Chuỗi {streak} ngày
          </span>
        </p>
        <h2 id="home-lesson-title"><Link href={lesson.href}>{lesson.title}</Link></h2>
        {lesson.description && <p className="home-lesson-description">{lesson.description}</p>}
        <div className="home-lesson-actions">
          <div className="home-lesson-progress">
            <div className="lx-progress-row">
              <span>{lesson.partsDone} / {lesson.partsTotal} phần đã hoàn thành</span>
              <strong>{percent}%</strong>
            </div>
            <div
              className="lx-progress"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Tiến độ bài học"
            >
              <span style={{ width: `${percent}%` }} />
            </div>
          </div>
          <Link href={lesson.href} className="home-primary-action">
            {lesson.partsDone > 0 ? 'Học tiếp' : 'Bắt đầu bài học'} <Icon name="arrow-right" size={16} />
          </Link>
        </div>
        <div className="home-lesson-footer">
          <span className="home-lesson-seal" lang="zh">学</span>
          <span>
            <strong>Hành trình hôm nay</strong>
            <small>Tiếp tục từng bài học</small>
          </span>
        </div>
      </div>
    </article>
  );
}
