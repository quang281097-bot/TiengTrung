import { getSessionUser } from '../../../lib/auth';
import Campaign from '../life/Campaign';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: '我的中文人生 – Cuộc đời tiếng Trung của tôi',
  description: 'Cùng Nhất Tuyết học tiếng Trung qua những hoạt động từ sáng đến tối.',
};

export default async function GamePage() {
  const user = await getSessionUser();
  return (
    <Campaign
      key={user?.id || 'guest'}
      player={user?.id || 'guest'}
      isAdmin={user?.role === 'admin'}
    />
  );
}
