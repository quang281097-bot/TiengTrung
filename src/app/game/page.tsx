import { getSessionUser } from '../../lib/auth';
import LifeGame from './LifeGame';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: '我的中文生活 – Cuộc sống tiếng Trung của tôi',
  description: 'Cùng Nhất Tuyết học tiếng Trung qua những hoạt động từ sáng đến tối.',
};

export default async function GamePage() {
  const user = await getSessionUser();
  return <LifeGame isAdmin={user?.role === 'admin'} />;
}
