import { redirect } from 'next/navigation';
import { getSessionUser } from '../../../../lib/auth';
import SubtitleManager from '../../../../components/admin/SubtitleManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Phụ đề luyện nghe', robots: { index: false, follow: false } };

export default async function AdminListeningPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/');
  return <SubtitleManager />;
}
