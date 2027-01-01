import Link from 'next/link';
import PracticeHeader from '../../../components/practice/PracticeHeader';
import SpeakingPractice from '../../../components/practice/SpeakingPractice';
import SeoInfoSection from '../../../components/seo/SeoInfoSection';
import { speakingSentences, speakingTopic, tones } from '../../../data/practiceData';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  webAppJsonLd,
  type FaqItem,
} from '../../../lib/seo';

export const metadata = publicMetadata('/speaking');

const SPEAKING_FAQS: FaqItem[] = [
  {
    question: 'Làm sao để luyện phát âm tiếng Trung chuẩn thanh điệu tại nhà?',
    answer:
      'Hãy nghe kỹ phát âm chuẩn của từng câu ngắn, thu âm lại giọng đọc của bạn ngay trên trình duyệt rồi nghe so sánh từng thanh điệu (thanh 1 ngang cao, thanh 2 đi lên, thanh 3 trầm, thanh 4 dứt khoát).',
  },
  {
    question: 'Chưa thuộc Pinyin có luyện nói tiếng Trung ngay được không?',
    answer:
      'Bạn nên xem qua trang Bảng Pinyin tiếng Trung trước khoảng 15 phút để nắm quy tắc bật hơi và 4 thanh điệu, sau đó quay lại thu âm câu giao tiếp sẽ đạt độ chính xác cao hơn nhiều.',
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Luyện nói tiếng Trung', path: '/speaking' },
]);

const appSchema = webAppJsonLd({
  name: `Luyện nói tiếng Trung & Chấm phát âm online — ${SITE_NAME}`,
  description:
    'Nghe phát âm tiếng Trung chuẩn, thu âm giọng đọc và luyện phản xạ thanh điệu trực tiếp trên trình duyệt miễn phí.',
  path: '/speaking',
});

const faqSchema = faqJsonLd(SPEAKING_FAQS);

export default function SpeakingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <PracticeHeader
        eyebrow="Luyện nói"
        title="Luyện nói tiếng Trung và nhận phản hồi phát âm ngay"
        description="Nghe câu giao tiếp chuẩn, thu giọng đọc của bạn rồi nghe lại để chỉnh từng thanh điệu và âm tiết."
        aside={<Link className="lx-button lx-button-soft" href="/listening?mode=passages">Luyện nói theo đoạn văn</Link>}
      />

      <SpeakingPractice topic={speakingTopic} sentences={speakingSentences} tones={tones} />

      <SeoInfoSection
        heading="Mẹo luyện phát âm và phản xạ nói tiếng Trung tự nhiên"
        lead="Phát âm đúng thanh điệu ngay từ đầu là chìa khóa để người bản xứ hiểu chính xác ý bạn muốn diễn đạt. Hãy luyện đều 10 phút mỗi ngày với các câu giao tiếp ngắn."
        faqs={SPEAKING_FAQS}
        links={[
          { label: 'Bảng Pinyin tiếng Trung đầy đủ', href: '/bang-pinyin-tieng-trung' },
          { label: 'Luyện nghe tiếng Trung', href: '/listening' },
          { label: 'Hội thoại giao tiếp theo tình huống', href: '/dialogues' },
          { label: 'Game giao tiếp Thành phố DoDo', href: '/game/thanh-pho-dodo' },
        ]}
      />
    </>
  );
}
