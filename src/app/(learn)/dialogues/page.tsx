import FeaturePageLayout from '../../../components/dashboard/FeaturePageLayout';
import SeoInfoSection from '../../../components/seo/SeoInfoSection';
import { dialoguesPageData } from '../../../data/featureMenuData';
import {
  breadcrumbJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
} from '../../../lib/seo';

export const metadata = publicMetadata('/dialogues');

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Hội thoại tiếng Trung giao tiếp', path: '/dialogues' },
]);

export default function DialoguesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <FeaturePageLayout data={dialoguesPageData} />
      <SeoInfoSection
        heading="Luyện giao tiếp tiếng Trung qua hội thoại tình huống thực tế"
        lead="Các tình huống chào hỏi, gọi món, mua sắm, hỏi đường được gắn trực tiếp vào Giáo trình HSK 1–4 và trò chơi nhập vai Thành phố DoDo để bạn vừa đọc, vừa nghe, vừa phản xạ nói."
        links={[
          { label: 'Chơi game giao tiếp Thành phố DoDo', href: '/game/thanh-pho-dodo' },
          { label: 'Giáo trình HSK 1 (15 bài)', href: '/giao-trinh-hsk-1' },
          { label: 'Giáo trình HSK 2 (15 bài)', href: '/giao-trinh-hsk-2' },
          { label: 'Luyện nói & phát âm', href: '/speaking' },
        ]}
      />
    </>
  );
}
