import { redirect } from 'next/navigation';
import CourseManager from '../../../../components/admin/CourseManager';
import { getSessionUser } from '../../../../lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Quản lý khóa học',
  robots: { index: false, follow: false },
};

export default async function AdminCoursesPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/');
  return <CourseManager />;
}
