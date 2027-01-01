import HomeDashboard, { HOME_FAQS } from '../../components/dashboard/HomeDashboard';
import { COURSE_OVERVIEW_CARDS } from '../../data/seoCourseCatalog';
import {
  faqJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_URL,
} from '../../lib/seo';

export const metadata = publicMetadata('/');

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ['DoDo', 'DoDo Chinese Learning'],
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon-192x192.png`,
        width: 192,
        height: 192,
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
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#courses`,
      name: 'Hệ thống khóa học Giáo trình HSK 3.0 & Luyện thi HSK',
      itemListElement: [
        ...COURSE_OVERVIEW_CARDS.map((course, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Course',
            name: `Giáo trình HSK ${course.level} (Chuẩn HSK 3.0)`,
            description: course.summary,
            url: `${SITE_URL}${course.slug}`,
            provider: { '@id': `${SITE_URL}/#organization` },
            isAccessibleForFree: true,
          },
        })),
        {
          '@type': 'ListItem',
          position: 5,
          item: {
            '@type': 'Course',
            name: 'Phòng thi thử HSK 1–5 online miễn phí',
            description: '79 đề thi thử HSK 2.0 và 3.0 có audio MP3 và đáp án theo từng phần.',
            url: `${SITE_URL}/hsk`,
            provider: { '@id': `${SITE_URL}/#organization` },
            isAccessibleForFree: true,
          },
        },
      ],
    },
  ],
};

const homeFaqSchema = faqJsonLd(HOME_FAQS);

// Số liệu đọc từ database nên không prerender lúc build.
export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeFaqSchema) }} />
      <HomeDashboard />
    </>
  );
}
