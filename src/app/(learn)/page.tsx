import HomeDashboard from '../../components/dashboard/HomeDashboard';
import { publicMetadata, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_URL } from '../../lib/seo';

export const metadata = publicMetadata('/');
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: 'DoDo',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: 'DoDo',
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      keywords: SITE_KEYWORDS.join(', '),
      inLanguage: 'vi',
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/vocabulary?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};
// Số liệu đọc từ database nên không prerender lúc build.
export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <HomeDashboard />
    </>
  );
}
