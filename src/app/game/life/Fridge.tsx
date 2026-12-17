import Icon from '../../../components/ui/Icon';
import { bagFood, goods } from './kitchen';
import { word, type Command } from './model';
import { Inventory, type Props } from './Panels';
import { Product } from './Product';
import f from './Fridge.module.css';

export function Fridge({ g, menu, say, send }: Props & { menu: Command[] }) {
  const food = bagFood(g);
  const stored = Object.keys(g.fridge).filter((k) => g.fridge[k] > 0);
  const supplies = Object.fromEntries(
    Object.entries(g.bag).filter(([k, n]) => n > 0 && goods[k]?.section === goods.牙膏.section),
  );
  const cook = menu.find((cmd) => cmd.key === 'cook');
  const putAll = menu.find((cmd) => cmd.key === 'stow:all');

  function item(k: string, n: number) {
    const p = word(goods[k]?.name || k);
    return (
      <button type="button" className={f.item} key={k} onClick={() => say(p)}>
        <Product name={k} />
        <span>
          <b>
            {p.vi} × {n}
          </b>
          <small lang="zh-CN">
            {p.text} <Icon name="volume" size={13} />
          </small>
        </span>
      </button>
    );
  }

  return (
    <div className={f.fridge}>
      {g.feedback.startsWith('Đã cất ') && (
        <p className={f.done} role="status">
          ✓ {g.feedback}
        </p>
      )}
      <section aria-label="Túi đi chợ" className={f.bag}>
        <h3>
          <Icon name="layers" size={18} /> Túi đi chợ <small>{food.length} loại</small>
        </h3>
        {putAll ? (
          <>
            <button type="button" className={f.primary} onClick={() => send(putAll.key)}>
              Cất tất cả vào tủ lạnh
            </button>
            {food.map((k) => (
              <div className={f.line} key={k}>
                {item(k, g.bag[k])}
                <button
                  type="button"
                  aria-label={'Cất ' + word(goods[k].name).vi}
                  onClick={() => send('stow:' + k)}
                >
                  Cất
                </button>
              </div>
            ))}
          </>
        ) : (
          <p>Không còn thực phẩm nào cần cất.</p>
        )}
      </section>
      <section aria-label="Trong tủ lạnh" className={f.shelves}>
        <h3>
          <span lang="zh-CN">冰箱</span> Trong tủ lạnh <small>{stored.length} loại</small>
        </h3>
        {stored.length ? (
          <div className={f.slots}>{stored.map((k) => item(k, g.fridge[k]))}</div>
        ) : (
          <p>Tủ lạnh đang trống.</p>
        )}
      </section>
      {cook && !cook.disabled && (
        <button type="button" className={f.primary} onClick={() => send(cook.key)}>
          <Product name={g.recipe} /> {cook.label}
        </button>
      )}
      {Object.keys(supplies).length > 0 && (
        <details>
          <summary>Đồ gia dụng trong túi · {Object.keys(supplies).length} loại</summary>
          <Inventory items={supplies} say={say} />
        </details>
      )}
    </div>
  );
}
