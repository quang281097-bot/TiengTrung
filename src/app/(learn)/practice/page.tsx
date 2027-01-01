import Link from 'next/link';

import PracticeHeader from '../../../components/practice/PracticeHeader';
import ReadingPracticeView from '../../../components/practice/ReadingPracticeView';
import SeoInfoSection from '../../../components/seo/SeoInfoSection';
import Icon from '../../../components/ui/Icon';
import { getSessionUser } from '../../../lib/auth';
import { getPublishedReadings } from '../../../lib/readingRepository';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  type FaqItem,
} from '../../../lib/seo';

export const metadata = publicMetadata('/practice');

export const dynamic = 'force-dynamic';

const READING_FAQS: FaqItem[] = [
  {
    question: 'Các bài luyện đọc tiếng Trung trên DoDo được phân cấp như thế nào?',
    answer:
      'Kho bài đọc được chia theo từng cấp độ HSK từ cơ bản đến trung cao cấp. Mỗi bài đều có công tắc bật/tắt Pinyin, bản dịch tiếng Việt song song, âm thanh đọc từng đoạn và tra từ trực tiếp một chạm.',
  },
  {
    question: 'Nên đọc có Pinyin hay tắt Pinyin khi luyện đọc hiểu HSK?',
    answer:
      'Khi mới đọc lần đầu bạn có thể bật Pinyin để nắm nhịp câu; từ lần đọc thứ hai hãy tắt Pinyin và chỉ chạm vào từ chưa nhớ để tra nghĩa nhằm tăng tốc độ nhận diện mặt chữ Hán thật sự.',
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Luyện đọc tiếng Trung theo cấp độ HSK', path: '/practice' },
]);

const faqSchema = faqJsonLd(READING_FAQS);

export default async function PracticePage() {
  const user = await getSessionUser();
  const isAdmin = user?.role === 'admin';
  const readings = await getPublishedReadings(user?.id);

  return (
    <div className="lx-reading-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <PracticeHeader
        eyebrow="Luyện đọc tiếng Trung"
        title="Luyện đọc đoạn văn & hội thoại theo chuẩn HSK"
        description="Chọn cấp độ HSK bạn muốn luyện, đọc văn bản kèm Pinyin, nghe giọng đọc chuẩn và đối chiếu bản dịch tiếng Việt."
        aside={
          <div className="lx-page-actions" style={{ alignItems: 'center' }}>
            <span className="lx-date">{readings.length} bài đọc theo cấp độ HSK</span>
            {isAdmin && (
              <Link className="reading-admin-link" href="/practice/manage">
                <Icon name="pen" size={16} />
                Quản lý &amp; đăng bài
              </Link>
            )}
          </div>
        }
      />

      <ReadingPracticeView readings={readings} isSignedIn={Boolean(user)} />

      <SeoInfoSection
        heading="Luyện đọc hiểu tiếng Trung song ngữ theo cấp độ HSK"
        lead="Đọc đoạn văn ngắn đúng trình độ mỗi ngày giúp bạn nhớ từ vựng lâu hơn nhiều lần so với học từng từ rời rạc và tạo đà trực tiếp cho phần Đọc hiểu trong kỳ thi HSK."
        faqs={READING_FAQS}
        links={[
          { label: 'Giáo trình HSK 1–4', href: '/lessons' },
          { label: '79 đề thi thử HSK 1–5 online', href: '/hsk' },
          { label: 'Từ điển Trung – Việt', href: '/vocabulary' },
          { label: 'Ôn từ vựng Flashcard', href: '/review' },
        ]}
      />
    </div>
  );
}
