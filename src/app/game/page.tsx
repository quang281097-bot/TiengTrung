import Link from 'next/link';
import Icon from '../../components/ui/Icon';
import { publicMetadata, SITE_NAME, SITE_URL } from '../../lib/seo';
import styles from './Games.module.css';

export const metadata = publicMetadata('/game');

const gameJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: `Game học tiếng Trung — ${SITE_NAME}`,
  url: `${SITE_URL}/game`,
  inLanguage: ['vi', 'zh-CN'],
  genre: ['Educational', 'Role-playing'],
  gamePlatform: 'Web Browser',
  applicationCategory: 'Game',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
};

const games = [
  {
    href: '/game/thanh-pho-dodo',
    title: 'Thành phố DoDo',
    zh: '多多城',
    detail: 'Tự đi khắp phố cùng Tiểu Tuyết, ghé siêu thị và trò chuyện với người dân.',
    button: 'Khám phá thành phố',
    theme: styles.town,
  },
  {
    href: '/game/cuoc-doi-tieng-trung',
    title: 'Cuộc đời tiếng Trung của tôi',
    zh: '我的中文人生',
    detail: 'Học qua 20 màn cùng Nhất Tuyết, từ buổi sáng ở nhà đến ca làm tại quán cà phê.',
    button: 'Mở hành trình',
    theme: styles.story,
  },
];

export default function GamesPage() {
  return (
    <main className={styles.lobby}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gameJsonLd) }} />
      <Link href="/" className={styles.back}>
        <Icon name="arrow-left" size={18} /> Trang chủ
      </Link>
      <h1>Game học tiếng Trung</h1>
      <nav className={styles.choices} aria-label="Trò chơi tiếng Trung">
        {games.map(({ href, theme, title, zh, detail, button }) => (
          <Link href={href} className={theme} key={href} aria-label={title} prefetch={false}>
            <div className={styles.art} aria-hidden>
              <i />
            </div>
            <div className={styles.description}>
              <span lang="zh-CN">{zh}</span>
              <h2>{title}</h2>
              <p>{detail}</p>
              <b>
                <Icon name="play" size={17} /> {button}
              </b>
            </div>
          </Link>
        ))}
      </nav>
      <p className={styles.hint}>Mỗi trò chơi lưu tiến độ riêng.</p>
      <section className={styles.seoSection} aria-labelledby="game-seo-heading">
        <h2 id="game-seo-heading">Vừa chơi game học tiếng Trung, vừa ghi nhớ từ vựng và giao tiếp HSK</h2>
        <p>
          Thay vì học thuộc lòng khô khan, các trò chơi học tiếng Trung online miễn phí tại DoDo Tiếng Trung đưa bạn
          vào bối cảnh đời sống thực tế: đi siêu thị mua đồ, gọi nước ở quán trà, trò chuyện cùng hàng xóm trong{' '}
          <strong>Thành phố DoDo (多多城)</strong> hoặc đồng hành cùng Nhất Tuyết qua 20 màn chơi của{' '}
          <strong>Cuộc đời tiếng Trung của tôi (我的中文人生)</strong>.
        </p>
        <p>
          Mỗi câu thoại đều có chữ Hán, phiên âm Pinyin, nghĩa tiếng Việt và giọng đọc phát âm giúp bạn luyện phản xạ
          nghe – nói tự nhiên ngay trên trình duyệt mà không cần cài ứng dụng.
        </p>
        <div className={styles.seoLinks}>
          <Link href="/learn?level=1&lesson=1">Giáo trình HSK 3.0 (HSK 1–4)</Link>
          <Link href="/listening">Luyện nghe tiếng Trung</Link>
          <Link href="/practice">Luyện đọc tiếng Trung</Link>
          <Link href="/writing">Tập viết chữ Hán &amp; Phiếu A4</Link>
          <Link href="/hsk">Luyện thi HSK 5 online</Link>
        </div>
      </section>
    </main>
  );
}
