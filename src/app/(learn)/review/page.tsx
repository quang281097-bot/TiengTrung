import ReviewNotebookHub from '../../../components/practice/ReviewNotebookHub';
import SeoInfoSection from '../../../components/seo/SeoInfoSection';
import { getSessionUser } from '../../../lib/auth';
import { getReviewPageData } from '../../../lib/reviewRepo';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  webAppJsonLd,
  type FaqItem,
} from '../../../lib/seo';

export const metadata = publicMetadata('/review');

export const dynamic = 'force-dynamic';

const REVIEW_FAQS: FaqItem[] = [
  {
    question: 'Sổ tay ôn từ vựng trên DoDo Tiếng Trung có bao nhiêu từ?',
    answer:
      'Sổ tay tổng hợp 11.462 từ vựng chia rõ theo từng cấp từ HSK 1 đến HSK 9 chuẩn HSK 3.0, gắn liền với các bài học HSK 1–4 để bạn ôn đúng từ mới theo tiến độ của mình.',
  },
  {
    question: 'Có những chế độ ôn từ vựng nào trên DoDo?',
    answer:
      'Bạn có thể chuyển linh hoạt giữa 5 chế độ: Flashcard lật thẻ có âm thanh, Trắc nghiệm 4 đáp án, Luyện phát âm, Tập viết chữ Hán và Danh sách từ để lọc từ chưa thuộc.',
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Ôn từ vựng HSK bằng Flashcard', path: '/review' },
]);

const appSchema = webAppJsonLd({
  name: `Sổ tay Flashcard 11.462 từ vựng HSK 1–9 — ${SITE_NAME}`,
  description:
    'Ôn tập 11.462 từ vựng tiếng Trung HSK 1 đến HSK 9 miễn phí với Flashcard, trắc nghiệm, luyện phát âm và luyện viết chữ Hán.',
  path: '/review',
});

const faqSchema = faqJsonLd(REVIEW_FAQS);

export default async function ReviewPage({
  searchParams,
}: {
  searchParams?: { deck?: string; mode?: string };
}) {
  const user = await getSessionUser();
  const data = await getReviewPageData(user?.id);
  const validModes = new Set(['list', 'quiz', 'pronunciation', 'writing', 'flashcard']);
  const initialMode = validModes.has(searchParams?.mode ?? '')
    ? (searchParams!.mode as 'list' | 'quiz' | 'pronunciation' | 'writing' | 'flashcard')
    : undefined;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <ReviewNotebookHub
        initialData={data}
        initialDeckSlug={searchParams?.deck}
        initialMode={initialMode}
      />

      <SeoInfoSection
        heading="Ôn 11.462 từ vựng HSK 1–9 hiệu quả bằng Flashcard"
        lead="Hệ thống sổ tay chia gọn từng cấp độ HSK 1, HSK 2, HSK 3, HSK 4, HSK 5, HSK 6 và HSK 7–9 giúp bạn ghi nhớ đồng thời mặt chữ Hán, Pinyin, thanh điệu và nghĩa tiếng Việt."
        faqs={REVIEW_FAQS}
        links={[
          { label: 'Flashcard HSK 1', href: '/review?deck=hsk-1' },
          { label: 'Flashcard HSK 2', href: '/review?deck=hsk-2' },
          { label: 'Flashcard HSK 3', href: '/review?deck=hsk-3' },
          { label: 'Flashcard HSK 4', href: '/review?deck=hsk-4' },
          { label: 'Flashcard HSK 5', href: '/review?deck=hsk-5' },
          { label: 'Giáo trình HSK 1–4', href: '/lessons' },
          { label: 'Tạo phiếu tập viết A4', href: '/writing' },
        ]}
      />
    </>
  );
}
