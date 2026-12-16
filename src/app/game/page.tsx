import Link from 'next/link';
import Icon from '../../components/ui/Icon';
import styles from './Games.module.css';

export const metadata = {
  title: 'Chọn trò chơi',
  description: 'Học tiếng Trung khi khám phá Thành phố DoDo hoặc theo hành trình của Nhất Tuyết.',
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
      <Link href="/" className={styles.back}>
        <Icon name="arrow-left" size={18} /> Trang chủ
      </Link>
      <h1>Chọn trò chơi</h1>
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
    </main>
  );
}
