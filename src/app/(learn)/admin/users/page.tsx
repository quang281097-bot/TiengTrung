import { redirect } from 'next/navigation';
import UserManager from '../../../../components/admin/UserManager';
import { getSessionUser } from '../../../../lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Quản lý người dùng', robots: { index: false, follow: false } };

export default async function AdminUsersPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/');
  return <UserManager />;
}
