import { getSessionUser } from '../../../lib/auth';
import DoDoGame from './DoDoGame';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Thành phố DoDo',
  description: 'Đi dạo cùng Tiểu Tuyết, trò chuyện với người dân và học tiếng Trung trong Thành phố DoDo.',
};

export default async function CityPage() {
  const user = await getSessionUser();
  const player = user?.id || 'guest';
  return <DoDoGame key={player} player={player} />;
}
