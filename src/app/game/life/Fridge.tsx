import { useReading } from '../thanh-pho-dodo/Reading';
import Icon from '../../../components/ui/Icon';
import { bagFood, goods } from './kitchen';
import { word, type Command } from './model';
import { Inventory, type Props } from './Panels';
import { Product } from './Product';
import f from './Fridge.module.css';

export function Fridge({ g, menu, say, send }: Props & { menu: Command[] }) {
  const {t,short}=useReading();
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
            {t(p.text,p.vi,true)} × {n}
          </b>
          <small lang="zh-CN">
            <Icon name="volume" size={13} />
          </small>
        </span>
      </button>
    );
  }

  return (
    <div className={f.fridge}>
      {g.feedback.startsWith('Đã cất ') && (
        <p className={f.done} role="status">
          ✓ {short('已放进冰箱',g.feedback)}
        </p>
      )}
      <section aria-label="Túi đi chợ" className={f.bag}>
        <h3>
          <Icon name="layers" size={18} /> {short('购物袋','Túi đi chợ')} <small>{food.length} {short('种','loại')}</small>
        </h3>
        {putAll ? (
          <>
            <button type="button" className={f.primary} onClick={() => send(putAll.key)}>
              {t('全部放进冰箱','Cất tất cả vào tủ lạnh')}
            </button>
            {food.map((k) => (
              <div className={f.line} key={k}>
                {item(k, g.bag[k])}
                <button
                  type="button"
                  aria-label={'Cất ' + word(goods[k].name).vi}
                  onClick={() => send('stow:' + k)}
                >
                  {short('存放','Cất')}
                </button>
              </div>
            ))}
          </>
        ) : (
          <p>{t("没有要存放的食物了。","Không còn thực phẩm nào cần cất.")}</p>
        )}
      </section>
      <section aria-label="Trong tủ lạnh" className={f.shelves}>
        <h3>
          {short('冰箱里','Trong tủ lạnh')} <small>{stored.length} {short('种','loại')}</small>
        </h3>
        {stored.length ? (
          <div className={f.slots}>{stored.map((k) => item(k, g.fridge[k]))}</div>
        ) : (
          <p>{t("冰箱是空的。","Tủ lạnh đang trống.")}</p>
        )}
      </section>
      {cook && !cook.disabled && (
        <button type="button" className={f.primary} onClick={() => send(cook.key)}>
          <Product name={g.recipe} /> {t('做'+g.recipe,cook.label)}
        </button>
      )}
      {Object.keys(supplies).length > 0 && (
        <details>
          <summary>{short('日用品','Đồ gia dụng trong túi')} · {Object.keys(supplies).length}</summary>
          <Inventory items={supplies} say={say} />
        </details>
      )}
    </div>
  );
}
