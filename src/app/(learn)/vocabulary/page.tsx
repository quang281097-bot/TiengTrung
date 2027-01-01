import SeoInfoSection from '../../../components/seo/SeoInfoSection';
import DictionaryBrowser from '../../../components/vocabulary/DictionaryBrowser';
import { searchLocalDictionary } from '../../../lib/openDictionary';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  webAppJsonLd,
  type FaqItem,
} from '../../../lib/seo';

export const metadata = publicMetadata('/vocabulary');

const DICT_FAQS: FaqItem[] = [
  {
    question: 'Từ điển Trung – Việt trên DoDo Tiếng Trung hỗ trợ những cách tra nào?',
    answer:
      'Bạn có thể nhập trực tiếp chữ Hán giản thể, chữ phồn thể, phiên âm Pinyin có dấu hoặc không dấu (ví dụ: pengyou, ni hao) hoặc nghĩa tiếng Việt để tra nhanh hơn 100.000 mục từ.',
  },
  {
    question: 'Có lọc được từ vựng theo từng cấp độ HSK 1 đến HSK 9 không?',
    answer:
      'Có. Bộ lọc cấp độ cho phép bạn chọn riêng HSK 1 đến HSK 9 để xem từ vựng đúng cấp học, kèm vị trí xuất hiện trong bài khóa giáo trình và đề thi HSK.',
  },
  {
    question: 'Làm sao để lưu và ôn lại các từ mới đã tra bằng flashcard?',
    answer:
      'Bạn có thể mở mục Ôn tập & Sổ tay để luyện hơn 11.462 từ vựng chia sẵn từ HSK 1 đến HSK 9 với 5 chế độ: Flashcard, Trắc nghiệm, Phát âm, Tập viết và Danh sách từ.',
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Từ điển Trung – Việt', path: '/vocabulary' },
]);

const dictAppSchema = webAppJsonLd({
  name: `Từ điển Trung – Việt online 100.000+ từ — ${SITE_NAME}`,
  description:
    'Từ điển Trung Việt online miễn phí tra chữ Hán giản thể, phồn thể, Pinyin và nghĩa tiếng Việt kèm phân loại cấp độ HSK 1 đến HSK 9.',
  path: '/vocabulary',
});

const faqSchema = faqJsonLd(DICT_FAQS);

export default function VocabularyPage({
  searchParams,
}: {
  searchParams?: { q?: string; level?: string };
}) {
  const initialQuery = searchParams?.q?.trim() ?? '';
  const rawLevel = searchParams?.level?.trim() ?? '';
  const parsedLevel = Number(rawLevel);
  const initialLevel =
    rawLevel && Number.isInteger(parsedLevel) && parsedLevel >= 1 && parsedLevel <= 9
      ? parsedLevel
      : null;

  let initialWords = [] as ReturnType<typeof searchLocalDictionary>;
  let initialTotal = 0;
  try {
    const matched = searchLocalDictionary(initialQuery, initialLevel, []);
    initialTotal = matched.length;
    initialWords = matched.slice(0, 24);
  } catch {
    initialWords = [];
    initialTotal = 0;
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(dictAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <DictionaryBrowser
        initialQuery={initialQuery}
        initialLevel={initialLevel ? String(initialLevel) : ''}
        initialWords={initialWords}
        initialTotal={initialTotal}
      />

      <SeoInfoSection
        heading="Từ điển Trung – Việt online & Kho từ vựng HSK 1–9"
        lead="Công cụ tra cứu song ngữ Trung – Việt miễn phí trên DoDo Tiếng Trung hỗ trợ hơn 100.000 mục từ, phân biệt chữ giản thể – phồn thể, hiển thị Pinyin chuẩn và gắn ngữ cảnh bài học HSK 3.0."
        blocks={[
          {
            title: 'Tra cứu đa chiều: Chữ Hán, Pinyin & Tiếng Việt',
            body: 'Nhập không dấu như “pengyou”, nhập tiếng Việt như “bạn bè” hoặc dán trực tiếp chữ Hán đều trả về nghĩa tiếng Việt, loại từ và phát âm ngay lập tức.',
          },
          {
            title: 'Gắn cấp độ HSK 1 đến HSK 9',
            body: 'Biết chính xác từ bạn đang tra thuộc cấp HSK nào và xuất hiện ở bài học nào trong giáo trình HSK 3.0 để ưu tiên ghi nhớ đúng trọng tâm.',
            href: '/review',
            cta: 'Mở sổ tay 11.462 từ HSK',
          },
          {
            title: 'Tập viết ngay chữ vừa tra',
            body: 'Kết hợp tra nghĩa với công cụ tạo phiếu tập viết chữ Hán A4 trên ô Mễ để nhớ sâu mặt chữ và thứ tự nét viết.',
            href: '/writing',
            cta: 'Tập viết chữ Hán A4',
          },
        ]}
        faqs={DICT_FAQS}
        links={[
          { label: 'Từ vựng HSK 1', href: '/vocabulary?level=1' },
          { label: 'Từ vựng HSK 2', href: '/vocabulary?level=2' },
          { label: 'Từ vựng HSK 3', href: '/vocabulary?level=3' },
          { label: 'Từ vựng HSK 4', href: '/vocabulary?level=4' },
          { label: 'Bảng Pinyin tiếng Trung', href: '/bang-pinyin-tieng-trung' },
          { label: 'Giáo trình HSK 1', href: '/giao-trinh-hsk-1' },
          { label: 'Giáo trình HSK 4', href: '/giao-trinh-hsk-4' },
          { label: '35 Đề thi thử HSK 5', href: '/hsk' },
        ]}
      />
    </>
  );
}
