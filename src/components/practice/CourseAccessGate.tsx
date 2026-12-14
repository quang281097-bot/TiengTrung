'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { courseAccessChanged } from '../../data/homeData';
import type { CourseStatus } from '../../lib/courseAccess';
import { useSidebar } from '../dashboard/SidebarContext';
import Icon from '../ui/Icon';
import PracticeHeader from './PracticeHeader';

export default function CourseAccessGate({ slug, label, status, adminPreview, children }: {
  slug: string;
  label: string;
  status: CourseStatus;
  adminPreview: boolean;
  children?: ReactNode;
}) {
  const router = useRouter();
  const { lockedSlugs } = useSidebar();
  const lockedNow = lockedSlugs?.includes(slug);
  const changed = !adminPreview && lockedNow !== undefined
    && (status === 'unavailable' || lockedNow !== (status === 'locked'));

  useEffect(() => {
    if (!adminPreview) window.dispatchEvent(new Event(courseAccessChanged));
  }, [slug, status, adminPreview]);

  useEffect(() => {
    if (changed) router.refresh();
  }, [changed, router]);

  const showLocked = !adminPreview && (status === 'locked' || lockedNow);
  if (!showLocked && status === 'open') return children;

  return <>
    <PracticeHeader eyebrow="Khóa học"
      title={showLocked ? `${label} đang tạm khóa` : `Chưa thể mở ${label}`}
      description={showLocked
        ? 'Bạn có thể tiếp tục học khi quản trị viên mở lại khóa.'
        : 'Hệ thống chưa kiểm tra được trạng thái khóa học. Vui lòng thử lại sau.'} />
    <section className="lx-card lx-stage" aria-label="Trạng thái khóa học">
      <div className="lx-course-lock-icon" aria-hidden="true"><Icon name="lock" size={22} /></div>
      <Link href="/lessons" className="lx-button lx-button-ghost">Xem danh sách khóa học</Link>
    </section>
  </>;
}
