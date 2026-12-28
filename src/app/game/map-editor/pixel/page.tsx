import { redirect } from 'next/navigation';
import { getSessionUser } from '../../../../lib/auth';
import PixelEditor from './PixelEditor';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Sửa bản đồ game · Thành phố DoDo',
  robots: { index: false, follow: false },
};

export default async function PixelPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/');
  return <PixelEditor />;
}
