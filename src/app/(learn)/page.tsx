import HomeDashboard from '../../components/dashboard/HomeDashboard';
import { publicMetadata, SITE_NAME, SITE_URL } from '../../lib/seo';

export const metadata = publicMetadata('/');
const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: 'DoDo',
  url: `${SITE_URL}/`,
  inLanguage: 'vi',
};
// Số liệu đọc từ database nên không prerender lúc build.
export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <HomeDashboard />
    </>
  );
}
