import Link from 'next/link';

import Hsk4Course from '../../../components/practice/Hsk4Course';
import FeaturePageLayout from '../../../components/dashboard/FeaturePageLayout';
import Icon from '../../../components/ui/Icon';
import { lessonPageData } from '../../../data/featureMenuData';
import { courseLevels } from '../../../data/homeData';
import { publicMetadata } from '../../../lib/seo';

export function generateMetadata({ searchParams }: { searchParams: { level?: string } }) {
  const level = Number(searchParams.level);
  if (courseLevels.some((course) => course.id === `hsk${level}` && course.locked)) {
    return { title: 'Khóa học đang được biên soạn', robots: { index: false } };
  }
  return publicMetadata(level === 4 ? '/lessons?level=4' : '/lessons');
}

export default function LessonsPage({ searchParams }: { searchParams: { level?: string } }) {
  const level = Number(searchParams.level);
  if (level === 4) return <Hsk4Course />;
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
          <p className="lx-stage-intro">Hiện tại, bạn có thể học các bài giảng đã hoàn thiện trong khóa HSK 1.</p>
          <Link href="/learn?level=1&lesson=1" className="lx-button">
            Học HSK 1
            <Icon name="arrow-right" size={15} />
          </Link>
        </section>
      </>
    );
  }

  return <FeaturePageLayout data={lessonPageData} />;
}
