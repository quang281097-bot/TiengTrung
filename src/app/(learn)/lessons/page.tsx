import Link from 'next/link';

import Hsk4Course from '../../../components/practice/Hsk4Course';
import CourseAccessGate from '../../../components/practice/CourseAccessGate';
import FeaturePageLayout from '../../../components/dashboard/FeaturePageLayout';
import Icon from '../../../components/ui/Icon';
import { lessonPageData } from '../../../data/featureMenuData';
import { courseLevels } from '../../../data/homeData';
import { publicMetadata } from '../../../lib/seo';
import { getCourseAccess } from '../../../lib/courseAccess';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ searchParams }: { searchParams: { level?: string } }) {
  const level = Number(searchParams.level);
  if (courseLevels.some((course) => course.id === `hsk${level}` && course.locked)) {
    return { title: 'Khóa học đang được biên soạn', robots: { index: false } };
  }
  if (level > 0 && (await getCourseAccess()).status(`hsk-${level}`) !== 'open') {
    return { title: `Khóa học HSK ${level}`, robots: { index: false } };
  }
  return publicMetadata(level === 4 ? '/lessons?level=4' : '/lessons');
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
          <p className="lx-stage-intro">Hiện tại, bạn có thể học các bài giảng đã hoàn thiện trong khóa HSK 1.</p>
          <Link href="/learn?level=1&lesson=1" className="lx-button">
            Học HSK 1
            <Icon name="arrow-right" size={15} />
          </Link>
        </section>
      </>
    );
  }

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
  const catalog = <FeaturePageLayout data={{
    ...lessonPageData,
    sections: [coursesSection, ...lessonPageData.sections],
  }} />;
  if (!selectedCourse) return catalog;

  const slug = `hsk-${level}`;
  const status = access.isAdmin ? 'open' : access.status(slug);
  return (
    <CourseAccessGate slug={slug} label={selectedCourse.label} status={status} adminPreview={access.isAdmin}>
      {status === 'open' && (level === 4 ? <Hsk4Course /> : catalog)}
    </CourseAccessGate>
  );
}
