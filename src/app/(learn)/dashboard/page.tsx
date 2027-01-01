import HomeDashboard from '../../../components/dashboard/HomeDashboard';
import { SITE_URL } from '../../../lib/seo';

export const metadata = {
  title: 'Trang chủ',
  alternates: { canonical: `${SITE_URL}/` },
  robots: { index: false, follow: true },
};
// Số liệu đọc từ database nên không prerender lúc build.
export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  return <HomeDashboard />;
}
