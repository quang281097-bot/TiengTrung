import type { CSSProperties } from 'react';
import Icon from '../../components/ui/Icon';
import type { Fruit, Shopping } from './shopping';
import shared from './LifeGame.module.css';
import styles from './ShoppingPanel.module.css';

export function FruitIcon({ fruit }: { fruit: Fruit }) {
  return <span className={styles.fruit} aria-hidden="true" style={{
    backgroundPosition: `${fruit.tile % 3 * 50}% ${Math.floor(fruit.tile / 3) * 100}%`,
  }} />;
}

export function FruitStand({ shop, onPick }: { shop: Shopping; onPick: (fruit: Fruit) => void }) {
  const basket = shop.list.slice(0, shop.collected);
  return (
    <div className={styles.stand} role="group" aria-label="Quầy trái cây">
      {shop.shelf.map((fruit, i) => {
        const picked = basket.includes(fruit);
        const last = basket[basket.length - 1] === fruit;
        return (
          <button key={fruit.text} type="button" className={styles.crate}
            aria-keyshortcuts={String(i + 1)} aria-label={fruit.vi} data-picked={picked}
            data-wrong={shop.wrong === fruit} disabled={picked || shop.collected === shop.list.length}
            onClick={() => onPick(fruit)}>
            <FruitIcon fruit={fruit} />
            <kbd aria-hidden="true">{picked ? <Icon name="check" size={15} strokeWidth={3} /> : i + 1}</kbd>
            {last && (
              <span className={styles.toBasket} style={{
                '--dx': `${-93 - (i % 3) * 100}%`, '--dy': `${150 - Math.floor(i / 3) * 100}%`,
              } as CSSProperties}><FruitIcon fruit={fruit} /></span>
            )}
          </button>
        );
      })}
    </div>
  );
}

type Props = {
  shop: Shopping;
  studying: boolean;
  route?: string;
  guided: boolean;
  activeKey: string | null;
  onReplay: (fruit: Fruit) => void;
  onDepart: () => void;
  onToggleList: () => void;
};

export default function ShoppingPanel({
  shop, studying, route, guided, activeKey, onReplay, onDepart, onToggleList,
}: Props) {
  const { list, collected, firstTry, wrong, showList } = shop;
  const complete = collected === list.length;
  const beforeArrival = studying || !!route;
  const showWords = beforeArrival || showList || complete;
  return (
    <section className={`${shared.panel} ${styles.shop}`} aria-label="Mua trái cây">
      <header className={styles.heading}>
        <h2>{beforeArrival ? 'Danh sách cần mua' : 'Giỏ của Nhất Tuyết'}</h2>
        {beforeArrival ? <span lang="zh-CN">购物清单</span> : <span aria-live="polite">{collected}/{list.length}</span>}
      </header>
      <p className={styles.instructions}>
        {beforeArrival ? 'Chạm vào từng quả để nghe và nhớ tên tiếng Trung.'
          : complete ? `Đúng ngay lần đầu ${firstTry}/${list.length} quả.`
          : 'Nhất Tuyết muốn mua quả gì? Chọn hình trên quầy.'}
      </p>
      <ol className={styles.list}>
        {list.map((fruit, index) => {
          const picked = index < collected;
          const current = !beforeArrival && index === collected;
          const reveal = showWords || picked;
          return (
            <li key={fruit.text}>
              <button type="button" onClick={() => onReplay(fruit)} aria-pressed={activeKey === fruit.text}
                data-picked={picked} aria-current={current ? 'step' : undefined}>
                <span className={styles.thumbnail}>
                  {reveal ? <FruitIcon fruit={fruit} /> : current ? '?' : index + 1}
                </span>
                <span className={styles.word}>
                  <strong lang="zh-CN">{fruit.text}</strong>
                  {(reveal || guided) && <small>{fruit.pinyin}</small>}
                </span>
                <span>{reveal ? fruit.vi : current ? 'Đang tìm' : ''}</span>
                {picked ? <Icon name="check" strokeWidth={3} /> : <Icon name="volume" size={19} />}
              </button>
            </li>
          );
        })}
      </ol>
      {!beforeArrival && (
        <div className={styles.message} role="status" data-wrong={!!wrong}>
          {wrong ? <>Bạn chọn <b lang="zh-CN">{wrong.text}</b> ({wrong.pinyin}) · {wrong.vi}. Thử lại nhé!</>
            : complete ? 'Đã mua đủ trái cây trong danh sách!'
            : collected > 0 ? `Đúng rồi! Đã thêm ${list[collected - 1].vi.toLowerCase()} vào giỏ.`
            : 'Chạm vào quả hoặc nhấn phím 1–6.'}
        </div>
      )}
      {studying && (
        <button className={shared.primary} type="button" onClick={onDepart}>
          Lên xe đi siêu thị <Icon name="arrow-right" size={20} />
        </button>
      )}
      {route && <p className={styles.route}>{route}</p>}
      {!complete && !beforeArrival && (
        <button type="button" className={shared.hint} aria-pressed={showList} onClick={onToggleList}>
          <Icon name="book" size={18} /> {showList ? 'Ẩn gợi ý' : 'Xem lại danh sách'}
        </button>
      )}
    </section>
  );
}
