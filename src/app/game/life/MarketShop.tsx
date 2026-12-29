import { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { arrivals, cost, dishes, goods, missing, quantities, sections, stock, unitPrice } from './kitchen';
import { level, money, skill, word, type Counts, type Game } from './model';
import { Product } from './Product';
import { total } from './wallet';
import m from './Market.module.css';

type Props = {
  g: Game;
  shelf?: number;
  browse: (index?: number) => void;
  dish: string;
  select: (name: string) => void;
  needs: Counts;
  say: (p: Phrase) => void;
  send: (action: string) => void;
};

const recipes = dishes.map(([k, name, ingredients]) => ({ ...word(name), k, ingredients }));
const catalog = Object.fromEntries(Object.values(goods).map(({ name }) => [word(name).text, word(name)]));
const newShelf = -2;
const aisles = [word('新品|Hàng mới'), ...sections.map(word)];
const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g, '').replace(/đ/g, 'd');
const searchIndex = Object.values(catalog).map(item => ({
  key: item.text, terms: normalize([item.text, item.pinyin, item.vi].join('|')),
}));

export function shoppingNeeds(g: Game, dish: string) {
  const d = recipes.find((r) => r.text === dish);
  const needs = d ? missing(g, d.ingredients, g.cart) : {};
  if (g.bag.needPaste && !g.cart.牙膏) needs.牙膏 = 1;
  return needs;
}

function Stepper({ g, item, send }: Pick<Props, 'g' | 'send'> & { item: string }) {
  const n = g.cart[item] || 0;
  return (
    <div className={m.stepper}>
      <button
        type="button"
        disabled={!n}
        aria-label={'Bớt ' + catalog[item].vi}
        onClick={() => send('cart:-' + item)}
      >
        −
      </button>
      <strong>{n}</strong>
      <button
        type="button"
        disabled={n >= quantities.length}
        aria-label={'Thêm ' + catalog[item].vi}
        onClick={() => send('cart:+' + item)}
      >
        +
      </button>
    </div>
  );
}

export function MarketShop({ g, shelf, browse, dish, select, needs, say, send }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const cart = Object.keys(g.cart);
  const count = Object.values(g.cart).reduce((sum, n) => sum + n, 0);
  const price = cost(g.cart, g);
  const balance = total(g.wallet);
  const review = shelf === -1;
  const [query, setQuery] = useState('');
  const term = normalize(query);
  const section = shelf === newShelf ? aisles[0] : shelf !== undefined && !review ? aisles[shelf + 1] : null;
  const products = term ? searchIndex.filter(item => item.terms.includes(term)).map(item => item.key)
    : shelf === newShelf ? arrivals : shelf !== undefined && !review ? stock[shelf] : [];
  const available = recipes.filter((r) => r.k <= skill(g.cooking) && !g.today.cooking && level(g) >= 4);
  const ready = available.filter((r) => !Object.keys(missing(g, r.ingredients, g.cart)).length);
  const suggested = ready.find((r) => Object.keys(r.ingredients).some((k) => g.cart[k]));
  const choice = dish || suggested?.text || '';
  const shortage = Object.keys(needs);
  const message = !count
    ? 'Giỏ hàng còn trống'
    : price > balance
      ? 'Còn thiếu ' + money(price - balance)
      : shortage.length
        ? 'Chưa đủ nguyên liệu hoặc đồ cần mua'
        : '';
  useEffect(() => {
    setQuery('');
    if (shelf === undefined) return;
    const dialog = ref.current!;
    dialog.showModal();
    dialog.scrollTop = 0;
    return () => dialog.close();
  }, [shelf]);

  const picker = available.length > 0 && (
    <div className={m.recipe}>
      <label>
        <span>{choice && choice !== '-' && <Product name={choice} />} Món sẽ nấu</span>
        <select value={choice} onChange={(e) => select(e.target.value)} aria-label="Món sẽ nấu">
          <option value="">Gợi ý theo giỏ</option>
          {available.map((r) => (
            <option key={r.text} value={r.text}>
              {r.vi}
              {ready.includes(r) ? ' ✓' : ''}
            </option>
          ))}
          <option value="-">Chỉ mua hàng</option>
        </select>
      </label>
      {choice && choice !== '-' && !shortage.length && <p>✓ Đã đủ nguyên liệu để nấu.</p>}
    </div>
  );
  const shoppingList = shortage.length > 0 && (
    <div className={m.need}>
      <b>Còn thiếu</b>
      {shortage.map((k) => (
        <button key={k} type="button" onClick={() => browse(goods[k].section)}>
          <Product name={k} />
          {catalog[k].vi} × {needs[k]} <small>{word(sections[goods[k].section]).vi} ›</small>
        </button>
      ))}
    </div>
  );
  function lines(edit: boolean) {
    return cart.map((k) => (
      <div className={m.cartLine} key={k}>
        <button type="button" onClick={() => (edit ? say(catalog[k]) : browse(goods[k].section))}>
          <Product name={k} />
          <span>
            {catalog[k].vi}
            {!edit && ' × ' + g.cart[k]}
            <small lang="zh-CN">{k}</small>
          </span>
        </button>
        {edit && <Stepper g={g} item={k} send={send} />}
        <b>{money(unitPrice(k, g) * g.cart[k])}</b>
      </div>
    ));
  }
  return (
    <>
      <div className={m.speaker}>
        <span lang="zh-CN">购物车</span> Giỏ hàng <b>{count} món</b>
      </div>
      <div className={m.basket}>
        <button type="button" className={m.arrivals} onClick={() => browse(newShelf)}>
          <Product name="樱桃" /> {arrivals.length} món mới · {searchIndex.length} mặt hàng <Icon name="arrow-right" size={16} />
        </button>
        {count ? (
          <div className={m.preview}>{lines(false)}</div>
        ) : (
          <p>Đi đến gần kệ rồi chạm biển quầy hoặc nhấn E. Chọn món muốn nấu để tìm nguyên liệu còn thiếu.</p>
        )}
        <button className={m.start} type="button" onClick={() => browse(-1)}>
          Xem giỏ · {money(price)} <Icon name="arrow-right" size={17} />
        </button>
        {picker}
        {shoppingList}
      </div>
      {shelf !== undefined && (
        <dialog
          ref={ref}
          className={m.shop}
          aria-label={section?.vi || 'Giỏ hàng'}
          onCancel={(e) => {
            e.preventDefault();
            browse();
          }}
        >
          <header className={m.shopTitle}>
            {section ? (
              <button type="button" onClick={() => say(section)}>
                <Icon name="volume" size={18} />
                <b lang="zh-CN">{section.text}</b>
                {section.vi}
              </button>
            ) : (
              <b>购物车 · Giỏ hàng</b>
            )}
            <span>Ví {money(balance)}</span>
            <button type="button" onClick={() => browse()} aria-label="Trở lại siêu thị">
              <Icon name="x" size={22} />
            </button>
          </header>
          {review ? (
            <div className={m.review}>
              {count ? lines(true) : <p>Đến gần một trong tám quầy rồi chạm biển để thêm hàng.</p>}
              {picker}
              {shoppingList}
              <p>Mỗi ngày thanh toán một lần. Về nhà, mở Túi đi chợ để cất thực phẩm vào tủ lạnh.</p>
            </div>
          ) : (
            <>
            <div className={m.aisles}>
              <div role="group" aria-label="Đổi quầy">
                {aisles.map((item, i) => {
                  const index = i ? i - 1 : newShelf;
                  return <button type="button" key={item.text} aria-pressed={!term && shelf === index}
                    onClick={() => { setQuery(''); browse(index); }}>
                    {item.vi} <small>{(i ? stock[index] : arrivals).length}</small>
                  </button>;
                })}
              </div>
              <label>
                <input type="search" value={query} onChange={e => setQuery(e.target.value)}
                  aria-label="Tìm hàng ở tất cả quầy" placeholder="Tìm ở mọi quầy · Táo, pingguo, 苹果…" />
                <span role="status">{products.length} món</span>
              </label>
            </div>
            {!products.length && <p className={m.empty}>Chưa tìm thấy món này. Thử tên tiếng Việt hoặc pinyin nhé.</p>}
            <div className={m.products}>
              {products.map((k) => {
                const item = catalog[k];
                return (
                  <article key={k} data-chosen={!!g.cart[k]} data-needed={!!needs[k]}>
                    <button type="button" aria-label={'Nghe ' + item.vi} onClick={() => say(item)}>
                      <Product name={k} />
                      <strong lang="zh-CN">
                        {k} <Icon name="volume" size={13} />
                      </strong>
                      <small>{item.pinyin}</small>
                      <span>{item.vi}</span>
                      {(term || shelf === newShelf) && <small>{aisles[goods[k].section + 1].vi}</small>}
                      <b>
                        {money(unitPrice(k, g))} / {goods[k].unit}
                      </b>
                    </button>
                    <Stepper g={g} item={k} send={send} />
                    {needs[k] && <em>Cần {needs[k]}</em>}
                  </article>
                );
              })}
            </div>
            </>
          )}
          <footer className={m.shopFoot}>
            <strong aria-live="polite">
              {count} món · {money(price)}
            </strong>
            <button type="button" className={m.return} onClick={() => browse()}>
              Mua tiếp
            </button>
            {review ? (
              <button
                type="button"
                className={m.start}
                disabled={!!message}
                onClick={() => send('cart:pay:' + (choice === '-' ? '' : choice))}
              >
                Thanh toán
              </button>
            ) : (
              <button type="button" className={m.start} onClick={() => browse(-1)}>
                Xem giỏ
              </button>
            )}
            {(review || price > balance) && message && <small role="status">{message}</small>}
          </footer>
        </dialog>
      )}
    </>
  );
}
