import Link from 'next/link';

import PinyinInteractiveGuide from '../../../components/seo/PinyinInteractiveGuide';
import Icon from '../../../components/ui/Icon';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  SITE_URL,
  type FaqItem,
} from '../../../lib/seo';
import '../../../styles/seo-hub.css';

export const metadata = publicMetadata('/bang-pinyin-tieng-trung');

const PINYIN_FAQS: FaqItem[] = [
  {
    question: 'Học bảng Pinyin tiếng Trung mất bao lâu để đọc trôi chảy?',
    answer:
      'Người mới bắt đầu thường chỉ cần từ 5 đến 10 ngày (mỗi ngày 15–20 phút) để nắm chắc 21 âm đầu, 36 vần và 4 thanh điệu cơ bản. Quan trọng nhất là nghe kỹ các cặp âm bật hơi và âm uốn lưỡi zh, ch, sh, r.',
  },
  {
    question: 'Vì sao chữ ü đôi khi lại viết thành u (như ju, qu, xu, yu)?',
    answer:
      'Trong quy tắc viết Pinyin, bốn âm đầu j, q, x và phụ âm y không bao giờ đi cùng vần u bình thường, nên hai dấu chấm trên đầu ü được lược bớt cho gọn (viết là ju, qu, xu, yu) nhưng khẩu hình vẫn đọc tròn môi như ü.',
  },
  {
    question: 'Học xong bảng Pinyin nên học tiếp bài nào?',
    answer:
      'Ngay khi đọc được các âm tiết cơ bản, bạn nên vào thẳng Giáo trình HSK 1 Bài 1 hoặc Lộ trình tự học 7 ngày để ghép Pinyin vào hội thoại chào hỏi, giới thiệu tên và bắt đầu nhận diện chữ Hán.',
  },
  {
    question: 'Cách đánh dấu thanh điệu trên chữ cái nào trong Pinyin?',
    answer:
      'Dấu thanh luôn đặt theo thứ tự ưu tiên nguyên âm a → o → e → i → u → ü. Riêng cặp iu và ui thì đánh dấu thanh lên chữ cái đứng sau (ví dụ: liù, shuǐ).',
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Học tiếng Trung cho người mới', path: '/hoc-tieng-trung' },
  { name: 'Bảng Pinyin tiếng Trung', path: '/bang-pinyin-tieng-trung' },
]);

const learningResourceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LearningResource',
  name: 'Bảng Pinyin tiếng Trung đầy đủ kèm âm thanh phát âm',
  description:
    'Hướng dẫn học phát âm Pinyin tiếng Trung gồm 21 âm đầu, 36 vần, 4 thanh điệu, thanh nhẹ và quy tắc biến điệu cho người mới bắt đầu.',
  url: `${SITE_URL}/bang-pinyin-tieng-trung`,
  inLanguage: ['vi', 'zh-CN'],
  educationalLevel: 'HSK 1 · Nhập môn',
  isAccessibleForFree: true,
  provider: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
};

const faqSchema = faqJsonLd(PINYIN_FAQS);

export default function PinyinGuidePage() {
  return (
    <div className="seo-hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(learningResourceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <nav className="seo-breadcrumbs" aria-label="Đường dẫn">
        <Link href="/">Trang chủ</Link>
        <span aria-hidden="true">/</span>
        <Link href="/hoc-tieng-trung">Người mới bắt đầu</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Bảng Pinyin tiếng Trung</span>
      </nav>

      <header className="seo-hero">
        <p className="seo-eyebrow">Phát âm nhập môn · HSK 1</p>
        <h1>Bảng Pinyin tiếng Trung đầy đủ &amp; Cách phát âm chuẩn</h1>
        <p className="seo-subtitle">21 âm đầu · 36 vần · 4 thanh điệu, thanh nhẹ và quy tắc biến điệu có âm thanh trực tiếp</p>
        <p className="seo-lead">
          Pinyin (汉语拼音) là hệ thống phiên âm bằng chữ cái Latinh giúp người học đọc đúng mọi chữ Hán và gõ tiếng Trung
          trên điện thoại, máy tính. Chạm vào bất kỳ ô nào bên dưới để nghe phát âm ngay trên trình duyệt.
        </p>
        <div className="seo-actions">
          <Link href="/learn?level=1&lesson=1" className="lx-button">
            Vào học HSK 1 Bài 1
            <Icon name="arrow-right" size={16} />
          </Link>
          <Link href="/speaking" className="lx-button lx-button-ghost">
            Thu âm luyện phát âm
          </Link>
          <Link href="/hoc-tieng-trung" className="lx-button lx-button-ghost">
            Lộ trình tự học 7 ngày
          </Link>
        </div>
      </header>

      <PinyinInteractiveGuide />

      <section className="seo-card" aria-labelledby="pinyin-faq-title">
        <h2 id="pinyin-faq-title">Câu hỏi thường gặp khi học bảng Pinyin tiếng Trung</h2>
        <div className="seo-faq-list">
          {PINYIN_FAQS.map((faq) => (
            <details key={faq.question} className="seo-faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>

        <nav className="seo-link-pills" aria-label="Học tiếp sau bảng Pinyin">
          <Link href="/giao-trinh-hsk-1" className="seo-link-pill">Giáo trình HSK 1 (15 bài)</Link>
          <Link href="/giao-trinh-hsk-2" className="seo-link-pill">Giáo trình HSK 2 (15 bài)</Link>
          <Link href="/writing" className="seo-link-pill">Tập viết chữ Hán &amp; Phiếu A4</Link>
          <Link href="/vocabulary" className="seo-link-pill">Từ điển Trung – Việt</Link>
          <Link href="/game/thanh-pho-dodo" className="seo-link-pill">Game Thành phố DoDo</Link>
        </nav>
      </section>
    </div>
  );
}
