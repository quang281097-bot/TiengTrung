import Link from 'next/link';
import { getSessionUser } from '../../../lib/auth';
import { StandaloneWebSession } from '../../../components/dashboard/useWebSession';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  OG_IMAGES,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  SITE_URL,
  type FaqItem,
} from '../../../lib/seo';
import { MusicProvider } from '../MusicControl';
import DoDoGame from './DoDoGame';
import { CityMapProvider } from './CityMapProvider';
import { adminCityFor } from './adminCity';
import '../../../styles/seo-hub.css';

export const dynamic = 'force-dynamic';
export const metadata = publicMetadata('/game/thanh-pho-dodo');

const GAME_FAQS: FaqItem[] = [
  {
    question: 'Game học tiếng Trung Thành phố DoDo chơi như thế nào và có miễn phí không?',
    answer:
      'Thành phố DoDo (多多城) hoàn toàn miễn phí và chơi trực tiếp trên trình duyệt máy tính hoặc điện thoại không cần tải về. Bạn nhập vai Tiểu Tuyết đi dạo qua 4 khu phố, ghé siêu thị, quán trà, tiệm cà phê và trò chuyện tiếng Trung cùng 43 cư dân.',
  },
  {
    question: 'Chơi game Thành phố DoDo giúp luyện những kỹ năng tiếng Trung nào?',
    answer:
      'Thông qua 50 nhiệm vụ đời sống hàng ngày như mua trái cây, gọi đồ uống, hỏi thăm hàng xóm và chăm thú cưng, người chơi luyện nghe hiểu, nhận mặt chữ Hán, Pinyin và phản xạ giao tiếp tiếng Trung tự nhiên.',
  },
  {
    question: 'Tiến độ chơi Thành phố DoDo có được lưu lại không?',
    answer:
      'Có. Người chơi khách được tự động lưu tiến độ trên thiết bị hiện tại; khi đăng nhập tài khoản DoDo Tiếng Trung, tiến độ, cấp độ và vật phẩm được đồng bộ xuyên suốt giữa điện thoại và máy tính.',
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Game học tiếng Trung Thành phố DoDo', path: '/game/thanh-pho-dodo' },
]);

const gameJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: `Thành phố DoDo (多多城) — ${SITE_NAME}`,
  alternateName: 'Game học tiếng Trung Thành phố DoDo',
  description:
    'Game nhập vai học tiếng Trung online miễn phí trên trình duyệt: khám phá 4 khu phố, gặp 43 cư dân, đi siêu thị, quán trà và hoàn thành 50 nhiệm vụ giao tiếp tiếng Trung cùng Tiểu Tuyết.',
  url: `${SITE_URL}/game/thanh-pho-dodo`,
  image: `${SITE_URL}${OG_IMAGES.game}`,
  inLanguage: ['vi', 'zh-CN'],
  genre: ['Educational', 'Role-playing'],
  gamePlatform: 'Web Browser',
  operatingSystem: 'Any (Web Browser)',
  applicationCategory: 'Game',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
  publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
};

const faqSchema = faqJsonLd(GAME_FAQS);

export default async function CityPage() {
  const user = await getSessionUser();
  const player = user?.id || 'guest';
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(gameJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
      <StandaloneWebSession />
      <MusicProvider>
        <CityMapProvider>
          <DoDoGame key={player} player={player} adminGame={adminCityFor(user?.role)} />
        </CityMapProvider>
      </MusicProvider>
      <section
        style={{
          background: '#faf7ef',
          borderTop: '1px solid #e5d7b8',
          padding: '36px 20px 56px',
        }}
        aria-labelledby="dodo-city-intro-title"
      >
        <div className="seo-hub" style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div className="seo-card">
            <h2 id="dodo-city-intro-title">Thành phố DoDo (多多城) — Game nhập vai học tiếng Trung online miễn phí</h2>
            <p className="seo-card-lead">
              Thành phố DoDo là trò chơi nhập vai học tiếng Trung miễn phí ngay trên trình duyệt của {SITE_NAME}. Bạn
              đồng hành cùng Tiểu Tuyết sống và giao tiếp bằng tiếng Trung qua 4 khu phố sinh động, trò chuyện với 43
              cư dân, đi siêu thị mua sắm, gọi món ở quán trà, tiệm cà phê và chinh phục 50 nhiệm vụ thực tế.
            </p>
            <div className="seo-feature-grid">
              <article className="seo-feature-item">
                <h3>4 khu phố &amp; 43 cư dân</h3>
                <p>Tự do đi dạo khám phá phố cổ, quảng trường, vườn cây và các cửa tiệm quen thuộc với hội thoại tiếng Trung sống động.</p>
              </article>
              <article className="seo-feature-item">
                <h3>50 nhiệm vụ giao tiếp đời sống</h3>
                <p>Đi siêu thị chọn hàng theo tiếng Trung, gọi nước tại quán cà phê, trả tiền, chăm thú cưng và mở khóa cốt truyện mới.</p>
              </article>
              <article className="seo-feature-item">
                <h3>Chơi miễn phí trên mọi thiết bị</h3>
                <p>Không cần cài đặt. Hỗ trợ âm thanh phát âm từng câu hội thoại, Pinyin và nghĩa tiếng Việt rõ ràng cho người học HSK.</p>
              </article>
            </div>
            <h3>Câu hỏi thường gặp về Thành phố DoDo</h3>
            <div className="seo-faq-list">
              {GAME_FAQS.map((faq) => (
                <details key={faq.question} className="seo-faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
            <nav className="seo-link-pills" aria-label="Khám phá thêm trên DoDo Tiếng Trung">
              <Link href="/" className="seo-link-pill">Trang chủ {SITE_NAME}</Link>
              <Link href="/giao-trinh-hsk-1" className="seo-link-pill">Giáo trình HSK 1</Link>
              <Link href="/giao-trinh-hsk-2" className="seo-link-pill">Giáo trình HSK 2</Link>
              <Link href="/bang-pinyin-tieng-trung" className="seo-link-pill">Bảng Pinyin tiếng Trung</Link>
              <Link href="/vocabulary" className="seo-link-pill">Từ điển Trung – Việt</Link>
              <Link href="/hsk" className="seo-link-pill">35 Đề thi thử HSK 5 online</Link>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}
