import PracticeHeader from '../../../components/practice/PracticeHeader';
import YoutubeListeningStudio from '../../../components/practice/YoutubeListeningStudio';
import SeoInfoSection from '../../../components/seo/SeoInfoSection';
import { listeningTips, listeningTracks } from '../../../data/practiceData';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  webAppJsonLd,
  type FaqItem,
} from '../../../lib/seo';
import { getSessionUser } from '../../../lib/auth';
import { publishedVideos } from '../../../lib/listeningLibraryDb';
import '../../../styles/listening.css';

export const metadata = publicMetadata('/listening');

const LISTENING_FAQS: FaqItem[] = [
  {
    question: 'Luyện nghe tiếng Trung qua video trên DoDo hoạt động như thế nào?',
    answer:
      'Bạn có thể chọn bài nghe sẵn trong thư viện hoặc dán liên kết YouTube để xem video kèm phụ đề đồng bộ chữ Hán, Pinyin và dịch tiếng Việt. Bấm trực tiếp vào từng câu để tua lại hoặc bấm vào chữ Hán để tra nghĩa ngay tại chỗ.',
  },
  {
    question: 'Làm thế nào để luyện nghe tiếng Trung tiến bộ nhanh cho người mới?',
    answer:
      'Hãy nghe lần 1 không nhìn tiếng Việt để đoán ý chính, lần 2 bật Pinyin và dịch để tra từ mới, sau đó lặp lại từng câu ngắn theo tốc độ chậm rồi nhại theo giọng đọc tự nhiên.',
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Luyện nghe tiếng Trung', path: '/listening' },
]);

const appSchema = webAppJsonLd({
  name: `Phòng luyện nghe tiếng Trung qua video có phụ đề song ngữ — ${SITE_NAME}`,
  description:
    'Luyện nghe tiếng Trung online qua video có phụ đề chữ Hán, Pinyin, dịch tiếng Việt từng câu và bài tập nghe hiểu HSK.',
  path: '/listening',
});

const faqSchema = faqJsonLd(LISTENING_FAQS);

export default async function ListeningPage({
  searchParams,
}: {
  searchParams?: { v?: string; url?: string; mode?: string };
}) {
  const initialVideo = searchParams?.v || searchParams?.url || undefined;
  const [user, library] = await Promise.all([getSessionUser(), publishedVideos().catch(() => [])]);
  const cacheScope = user?.id ?? 'guest';
  const canRecognize = process.env.NODE_ENV === 'development'
    || Boolean(user && process.env.LISTENING_WORKER_URL && process.env.LISTENING_WORKER_TOKEN);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <PracticeHeader
        eyebrow="Luyện nghe tương tác"
        title="Luyện nghe tiếng Trung qua video có phụ đề song ngữ"
        description="Dán liên kết YouTube hoặc chọn video có sẵn để luyện nghe với phụ đề chữ Hán – Pinyin – dịch Việt, làm bài tập HSK hoặc nghe và thu âm theo từng đoạn."
      />

      <YoutubeListeningStudio
        key={cacheScope}
        library={library}
        canRecognize={canRecognize}
        cacheScope={cacheScope}
        initialVideoParam={initialVideo}
        openPassages={!initialVideo && searchParams?.mode === 'passages'}
        classicTracks={listeningTracks}
        classicTips={listeningTips}
      />

      <SeoInfoSection
        heading="Phương pháp luyện nghe tiếng Trung hiệu quả mỗi ngày"
        lead="Kết hợp nghe video thực tế có phụ đề từng câu với audio giáo trình HSK 3.0 giúp bạn làm quen tốc độ nói tự nhiên của người bản xứ và ghi nhớ từ vựng theo ngữ cảnh."
        faqs={LISTENING_FAQS}
        links={[
          { label: '35 Đề thi thử HSK 5 (có file nghe)', href: '/hsk' },
          { label: 'Giáo trình HSK 1 (15 bài)', href: '/giao-trinh-hsk-1' },
          { label: 'Giáo trình HSK 2 (120 bản nghe)', href: '/giao-trinh-hsk-2' },
          { label: 'Luyện nói & chấm phát âm', href: '/speaking' },
          { label: 'Luyện đọc hiểu HSK', href: '/practice' },
        ]}
      />
    </>
  );
}
