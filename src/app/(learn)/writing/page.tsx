import SeoInfoSection from '../../../components/seo/SeoInfoSection';
import WritingWorksheet from '../../../components/practice/WritingWorksheet';
import { getWritingPageData } from '../../../lib/writingRepo';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  webAppJsonLd,
  type FaqItem,
} from '../../../lib/seo';

export const metadata = publicMetadata('/writing');

export const dynamic = 'force-dynamic';

const WRITING_FAQS: FaqItem[] = [
  {
    question: 'Làm sao để tạo và tải file luyện viết chữ Hán PDF khổ A4 miễn phí?',
    answer:
      'Bạn chỉ cần chọn danh sách từ vựng theo cấp độ HSK 1–9 hoặc tự gõ các chữ Trung Quốc muốn tập viết, chọn kiểu ô Mễ (米字格) hay ô Điền (田字格), màu kẻ lưới rồi nhấn nút In / Lưu PDF khổ A4 ngay trên trình duyệt mà không cần đăng ký.',
  },
  {
    question: 'Có thể tra cách viết chữ Hán online theo đúng thứ tự từng nét không?',
    answer:
      'Có. Công cụ mô phỏng từng nét bút từ nét 1 đến nét cuối kèm Pinyin và nghĩa tiếng Việt, giúp người mới tập viết chữ Trung Quốc nắm đúng quy tắc bút thuận ngay từ đầu.',
  },
  {
    question: 'Tôi có thể tập viết trực tiếp trên màn hình điện thoại hoặc máy tính bảng không?',
    answer:
      'Được. Bạn có thể bấm xem hoạt họa từng nét và tập viết trực tiếp trên ô Mễ hoặc xuất phiếu A4 để luyện viết tay trên giấy.',
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Tạo phiếu tập viết chữ Hán A4', path: '/writing' },
]);

const appSchema = webAppJsonLd({
  name: `Công cụ tạo phiếu tập viết chữ Hán A4 & Luyện bút thuận — ${SITE_NAME}`,
  description:
    'Tạo phiếu tập viết chữ Hán khổ A4 miễn phí theo thứ tự nét trên ô Mễ, ô Điền với kho từ vựng HSK 1 đến HSK 9 hoặc chữ tự nhập.',
  path: '/writing',
});

const faqSchema = faqJsonLd(WRITING_FAQS);

export default async function WritingPage() {
  const data = await getWritingPageData();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <WritingWorksheet data={data} />

      <SeoInfoSection
        heading="Tạo file luyện viết chữ Hán PDF khổ A4 & Tra cách viết online"
        lead="Viết đúng thứ tự nét giúp chữ Hán cân đối, dễ nhớ bộ thủ và học từ vựng nhanh hơn. Công cụ luyện viết chữ Trung Quốc trên DoDo Tiếng Trung cho phép bạn tra cách viết chữ Hán online theo từng nét và xuất file luyện viết chữ Hán PDF khổ A4 để in hoàn toàn miễn phí."
        blocks={[
          {
            title: 'Chọn nhanh theo từ vựng HSK 1–9',
            body: 'Chọn sẵn bộ chữ theo từng bài Giáo trình HSK hoặc tự nhập bất kỳ đoạn chữ Hán nào bạn muốn luyện viết trong tuần.',
          },
          {
            title: 'Tùy chỉnh ô Mễ, ô Điền & màu lưới',
            body: 'Hỗ trợ ô Mễ (米字格), ô Điền (田字格), ô vuông cùng nhiều gam màu in sắc nét, giữ đúng tỷ lệ giấy A4 khi lưu PDF hoặc in giấy.',
          },
          {
            title: 'Gắn liền Pinyin & nghĩa tiếng Việt',
            body: 'Mỗi dòng luyện chữ đều kèm phiên âm Pinyin chuẩn dấu thanh và nghĩa tiếng Việt để vừa luyện tay vừa thuộc từ vựng.',
            href: '/review',
            cta: 'Ôn thêm bằng Flashcard',
          },
        ]}
        faqs={WRITING_FAQS}
        links={[
          { label: 'Giáo trình HSK 1 (15 bài)', href: '/giao-trinh-hsk-1' },
          { label: 'Giáo trình HSK 2 (15 bài)', href: '/giao-trinh-hsk-2' },
          { label: 'Bảng Pinyin tiếng Trung', href: '/bang-pinyin-tieng-trung' },
          { label: 'Từ điển Trung – Việt', href: '/vocabulary' },
        ]}
      />
    </>
  );
}
