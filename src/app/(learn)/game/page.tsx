import Image from 'next/image';
import Link from 'next/link';

import Icon, { type IconName } from '../../../components/ui/Icon';
import {
  breadcrumbJsonLd,
  OG_IMAGES,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
} from '../../../lib/seo';
import '../../../styles/seo-hub.css';
import s from './gameHub.module.css';

export const metadata = publicMetadata('/game');

const DODO_GAME_V2_URL = 'https://dodo-game-v2.vercel.app/game/thanh-pho-dodo';

type GameEntry = {
  id: string;
  title: string;
  zhTitle: string;
  description: string;
  tags: string[];
  href?: string;
  external?: boolean;
  cta: string;
  badge: string;
  image?: string;
  icon: IconName;
  featured?: boolean;
  comingSoon?: boolean;
};

const GAMES: GameEntry[] = [
  {
    id: 'thanh-pho-dodo',
    title: 'Thành phố DoDo',
    zhTitle: '多多城 · Kênh Hoa',
    description:
      'Nhập vai Tiểu Tuyết dạo quanh phố Kênh Hoa, trò chuyện tiếng Trung cùng cư dân, đi siêu thị chọn trái cây, gọi nước ở quán trà, thử trang phục, chăm sóc nông trại và chinh phục 50 nhiệm vụ giao tiếp đời sống.',
    tags: ['Nhập vai 2.5D', '50 nhiệm vụ', 'Giao tiếp HSK 1–6', 'Chơi ngay trên trình duyệt'],
    href: DODO_GAME_V2_URL,
    external: true,
    cta: 'Chơi Thành phố DoDo',
    badge: 'Đang mở · Miễn phí',
    image: OG_IMAGES.game,
    icon: 'gamepad',
    featured: true,
  },
  {
    id: 'dodo-coop-basket',
    title: 'Đi chợ cùng bạn bè · Giỏ quả',
    zhTitle: '水果篮 · Nhóm 2–4 người',
    description:
      'Lập phòng chơi cùng bạn bè, chia vai nghe câu tiếng Trung, ghép số lượng – lượng từ, chọn trái cây tại quầy ngoài phố và lưu bưu thiếp kỷ niệm sau mỗi lượt.',
    tags: ['Chơi cùng bạn', 'Nghe & Lượng từ', '5–8 phút / lượt'],
    cta: 'Sắp ra mắt',
    badge: 'Đang phát triển',
    icon: 'users',
    comingSoon: true,
  },
  {
    id: 'hsk-vocab-sprint',
    title: 'Thử thách Phản xạ Từ vựng HSK',
    zhTitle: '词汇挑战 · Luyện tốc độ',
    description:
      'Ghép nhanh chữ Hán, Pinyin và nghĩa tiếng Việt theo từng chủ đề HSK 1–4 trong các màn chơi ngắn 3 phút giúp ôn từ vựng tự nhiên mỗi ngày.',
    tags: ['HSK 1–4', 'Phản xạ nhanh', '3 phút mỗi màn'],
    cta: 'Sắp ra mắt',
    badge: 'Đang phát triển',
    icon: 'star',
    comingSoon: true,
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Game học tiếng Trung', path: '/game' },
]);

export default function GameHubPage() {
  const featured = GAMES.filter((game) => game.featured);
  const upcoming = GAMES.filter((game) => !game.featured);

  return (
    <div className={s.hub}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />

      <section className={s.hero} aria-labelledby="game-hub-title">
        <span className={s.eyebrow}>
          <Icon name="gamepad" size={15} />
          Trung tâm Game · <span lang="zh-CN">游戏中心</span>
        </span>
        <h1 id="game-hub-title">Chọn game học tiếng Trung</h1>
        <p>
          Học tiếng Trung tự nhiên qua các trò chơi tương tác trực tiếp trên trình duyệt. Chọn trò chơi bên dưới để
          bắt đầu luyện nghe, từ vựng và phản xạ giao tiếp ngay hôm nay.
        </p>
      </section>

      <section aria-labelledby="featured-games-title">
        <div className={s.sectionHead}>
          <h2 id="featured-games-title">Game đang mở</h2>
          <span>{featured.length} trò chơi sẵn sàng</span>
        </div>

        {featured.map((game) => (
          <article key={game.id} className={s.featuredCard}>
            <div className={s.thumbWrap}>
              {game.image && (
                <Image
                  src={game.image}
                  alt={game.title}
                  width={1200}
                  height={630}
                  className={s.thumb}
                  priority
                />
              )}
              <span className={s.badgeLive}>{game.badge}</span>
            </div>

            <div className={s.featuredBody}>
              <div>
                <div className={s.titleRow}>
                  <h3>{game.title}</h3>
                  <span className={s.zhName} lang="zh-CN">
                    {game.zhTitle}
                  </span>
                </div>
                <p className={s.desc}>{game.description}</p>
                <div className={s.tags}>
                  {game.tags.map((tag) => (
                    <span key={tag} className={s.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className={s.actions}>
                {game.href && (
                  <a
                    href={game.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={s.playBtn}
                  >
                    <Icon name="play" size={18} />
                    <span>{game.cta}</span>
                    <Icon name="external" size={16} />
                  </a>
                )}
                <span className={s.hint}>Mở trực tiếp trên máy chủ game riêng (DoDo Game V2)</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="upcoming-games-title">
        <div className={s.sectionHead}>
          <h2 id="upcoming-games-title">Trò chơi sắp bổ sung</h2>
          <span>{upcoming.length} chế độ đang chuẩn bị</span>
        </div>

        <div className={s.grid}>
          {upcoming.map((game) => (
            <article key={game.id} className={s.soonCard}>
              <div>
                <div className={s.soonHead}>
                  <span className={s.soonIcon} aria-hidden="true">
                    <Icon name={game.icon} size={20} />
                  </span>
                  <span className={s.badgeSoon}>
                    <Icon name="lock" size={12} />
                    {game.badge}
                  </span>
                </div>
                <h3>{game.title}</h3>
                <div className={s.soonZh} lang="zh-CN">
                  {game.zhTitle}
                </div>
                <p>{game.description}</p>
              </div>

              <div>
                <div className={s.tags} style={{ marginBottom: 12 }}>
                  {game.tags.map((tag) => (
                    <span key={tag} className={s.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <button type="button" className={s.soonBtn} disabled>
                  <Icon name="clock" size={14} />
                  {game.cta}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.relatedCard} aria-labelledby="game-related-title">
        <h2 id="game-related-title">Kết hợp học bài bản cùng DoDo Tiếng Trung</h2>
        <nav className="seo-link-pills" aria-label="Khám phá các mục học tập">
          <Link href="/giao-trinh-hsk-1" className="seo-link-pill">
            Giáo trình HSK 1 (15 bài)
          </Link>
          <Link href="/bang-pinyin-tieng-trung" className="seo-link-pill">
            Bảng Pinyin tiếng Trung
          </Link>
          <Link href="/vocabulary" className="seo-link-pill">
            Từ điển Trung – Việt
          </Link>
          <Link href="/hsk" className="seo-link-pill">
            Phòng thi thử HSK 1–5
          </Link>
          <Link href="/listening" className="seo-link-pill">
            Luyện nghe qua video
          </Link>
        </nav>
      </section>
    </div>
  );
}
