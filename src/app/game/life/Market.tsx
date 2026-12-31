import { useEffect, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { MusicControl } from '../MusicControl';
import type { Phrase } from '../gameWords';
import { CashTray } from './CashTray';
import { bagFood, canBrowse, cost, goods, recipe, orderLine, sections } from './kitchen';
import { HuntShelf } from './HuntShelf';
import { firstMeal } from './kitchen';
import { useReading } from '../thanh-pho-dodo/Reading';
import { MarketShop, shoppingNeeds } from './MarketShop';
import { FarmBuyer } from '../thanh-pho-dodo/FarmBuyer';
import { MarketFloor } from './MarketFloor';
import { clock, level, levelXP, limit, money, levelTitle, word, type Game } from './model';
import type { Panel } from './Panels';
import { Product } from './Product';
import { total } from './wallet';
import m from './Market.module.css';

type Props = {
  commands: (game: Game) => import('./model').Command[];
  leave: () => void;
  g: Game;
  after?: Game;
  elapsed: number;
  correct: boolean;
  paused: boolean;
  muted: boolean;
  playing: boolean;
  say: (p: Phrase) => void;
  send: (a: string) => void;
  show: (p: Panel) => void;
  toggleSound: () => void;
  back: () => void;
  city: () => void;
  warnings: ReactNode;
};

const shoppingWords = Object.fromEntries(
  [
    ...Object.values(goods).map((item) => item.name),
    '超市|Siêu thị',
    '区域|Khu vực',
    '收银台|Quầy thu ngân',
    '购物车|Xe đẩy',
    '结账|Tính tiền',
  ]
    .map(word)
    .map((p) => [p.text, p]),
);


function timeLeft(seconds: number) {
  const n = Math.max(0, Math.ceil(seconds));
  return [Math.floor(n / 60), n % 60].map((t) => String(t).padStart(2, '0')).join(':');
}

export function Market({
  commands,
  leave,
  g,
  after,
  elapsed,
  correct,
  paused,
  muted,
  playing,
  say,
  send,
  show,
  toggleSound,
  back,
  city,
  warnings,
}: Props) {
  const {t,short,pinyin,meaning}=useReading();
  const [selling, setSelling] = useState(false);
  const [listOpen, setListOpen] = useState(true);
  const [dish, select] = useState(g.recipe);
  const free = canBrowse(g);
  const needs = free ? shoppingNeeds(g, dish) : {};
  const [browsing, setBrowsing] = useState<number>();
  const s = g.queue.at(0),
    a = g.attempt;
  const busy = !!after;
  const paid = g.today.shopping;
  const food = paid ? bagFood(g) : [];
  const actions = s ? [] : commands(g);
  const foodForCat = actions.find(c => c.key === 'cat-food');
  const shopping = actions.find((c) => c.key === 'shop');
  const tasks = actions.filter((c) => c.key.startsWith('hunt:'));
  const aisle = s?.id === 'dodo-checkout';
  const qty = s?.effect === 'cart';
  const hunting = s?.type === 'hunt';
  const shelf = hunting ? browsing : qty ? s.shelf : undefined;
  const checkout = !!g.bill || s?.effect === 'checkout';
  const keys = Object.keys(g.list);
  const done = keys.filter((k) => g.cart[k] === g.list[k]).length;
  const help = a.hint || a.misses >= 2;
  const listen = !!g.marketTask && !!g.dodoStudy && g.dodoStudy.mode !== 'read' && !muted && !help;
  const target = s?.value || keys.find((k) => !g.cart[k]);
  const learned = paid
    ? Object.keys(g.words).filter(
        (k) => goods[k] && g.words[k].last === g.day && g.words[k].room === 'market',
      )
    : g.marketTask
      ? Object.keys(g.cart)
      : [target, ...keys];
  const vocab = [
    ...new Set([...learned, '超市', '区域', '收银台', '购物车', '结账'].filter((k): k is string => !!k)),
  ].slice(0, 5);
  const lv = level(g),
    base = levelXP(g, lv),
    cap = levelXP(g, lv + 1);
  const seconds = g.today.shoppingSeconds + (s ? Math.max(0, elapsed - a.elapsed) : 0);
  const remaining = s ? limit(g, s) - elapsed : 0;
  useEffect(() => {
    if (!hunting && !qty) setBrowsing(undefined);
    if (aisle || hunting) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [s?.id, aisle, hunting, qty]);
  useEffect(() => {
    // Keep the rack open after adding an item only while there is more to find here.
    if (qty && s.shelf !== undefined) {
      const section = s.shelf;
      setBrowsing(
        Object.keys(g.list).some((k) => k !== s.value && !g.cart[k] && goods[k].section === section)
          ? section
          : undefined,
      );
    }
  }, [qty, s, g.cart, g.list]);
  const talk = () => {
    if (busy) return;
    if ((hunting || qty) && target) say(word(orderLine(target, g.list[target])));
    else if (s) say(s.prompt);
    else say(word(paid ? '欢迎下次光临！|Hẹn gặp lại!' : '欢迎光临！|Xin chào quý khách!'));
  };
  function interact() {
    if (!s && shopping && !shopping.disabled) send('shop');
    else if (paid) city();
    else talk();
  }
  function answer(text: string) {
    if (!busy && !paused) send(text);
  }
  return (
    <main className={m.market} aria-label="Siêu thị">
      <div className={m.stage}>
        <header className={m.top}>
          <strong className={m.brand}>
            <i />
            <span lang="zh-CN">多多超市</span>
            <span>Siêu thị DoDo</span>
          </strong>
          <button type="button" className={m.profile} onClick={() => show('Hồ sơ')} aria-label="Hồ sơ">
            <i />
            <span>
              Lv.{lv} {short(word(levelTitle(g, lv)).text,word(levelTitle(g, lv)).vi)}
              <small>
                <b style={{ width: (cap ? Math.max(0, Math.min(100, ((g.xp - base) * 100) / (cap - base))) : 100) + '%' }} />
                EXP　{g.xp}
                {cap ? ' / ' + cap : ''}
              </small>
            </span>
          </button>
          <button
            type="button"
            className={m.wallet}
            onClick={() => show('Hành trang')}
            aria-label="Hành trang"
          >
            <b>¥</b>
            {money(total(g.wallet))}
          </button>
          <div className={m.tools}>
            <span>{short('第'+g.day+'天','Ngày '+g.day)}</span>
            <button type="button" aria-label="Tạm dừng" onClick={() => show('Tạm dừng')}>
              <Icon name="clock" size={17} />
              {clock(g.time)}
            </button>
            <MusicControl />
            <button type="button" aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'} onClick={toggleSound}>
              <Icon name={muted ? 'muted' : 'volume'} />
            </button>
            <button type="button" aria-label="Về menu" onClick={back}>
              <Icon name="menu" />
            </button>
          </div>
          {s && (
            <div className={m.mode}>
              <button type="button" disabled={busy} onClick={leave}>
                Tạm ngừng
              </button>
            </div>
          )}
        </header>
        <MarketFloor
          step={s}
          busy={busy}
          help={help}
          paused={selling || paused || shelf !== undefined || (free && browsing !== undefined)}
          choose={answer}
          browse={setBrowsing}
          say={say}
          talk={talk}
          interact={interact}
          free={free}
          needs={needs}
          paid={paid}
        />
        <aside className={m.sidebar} key={s?.id || 'entrance'}>
          {g.time >= 1200 && <p role="status">{short("已经过了晚上八点，回家休息吧！","Đã qua 20:00 · Về nhà nghỉ nhé!")}</p>}
          {g.at==='market' && g.dodoWorld?.farm && !s && !g.bill && !busy && browsing===undefined && <>
            <button type="button" className={m.return} onClick={()=>setSelling(true)}>{short("出售农产品","收购 · Bán nông sản")}</button>
            {selling && <FarmBuyer g={g} say={say} send={send} close={()=>setSelling(false)}/>}
          </>}
          {foodForCat && browsing === undefined && <button type="button" className={m.return}
            disabled={!!foodForCat.disabled || busy} onClick={() => send(foodForCat.key)}>
            {short('购买猫粮',foodForCat.label+' · '+(foodForCat.disabled || foodForCat.note))}
          </button>}
          {free ? (
            <MarketShop
              g={g}
              dish={dish}
              select={select}
              needs={needs}
              shelf={browsing}
              browse={setBrowsing}
              say={say}
              send={answer}
            />
          ) : (
            <div className={m.dialog}>
              <div className={m.speaker}>
                {checkout
                  ? short('收银员','Thu ngân')
                  : hunting
                    ? '购物清单 · ' + done + '/' + keys.length
                    : qty
                      ? sections[s?.shelf ?? 0].split('|')[meaning?1:0]
                      : short('超市员工','Nhân viên siêu thị')}
              </div>
              {!s ? (
                <>
                  <h2 lang="zh-CN">{paid ? '欢迎下次光临！' : '欢迎光临！'}</h2>
                  <p>
                    {!meaning ? paid ? food.length?'已结账。回家打开购物袋，把食物放进冰箱。':'已结账。可以在背包里查看商品。' : firstMeal(g) && !shopping?'回家打开冰箱，按任务三列好鸡蛋面购物清单再来。':'欢迎来到超市。' : paid
                      ? food.length
                        ? 'Đã thanh toán. Về nhà, mở Túi đi chợ để cất thực phẩm vào tủ lạnh.'
                        : 'Đã thanh toán. Bạn có thể xem hàng trong Hành trang.'
                      : firstMeal(g) && !shopping ? 'Về nhà mở tủ lạnh, lập danh sách mì trứng theo nhiệm vụ 03 rồi quay lại.' : 'Chào mừng bạn đến siêu thị!'}
                  </p>
                  {paid && meaning && g.feedback && <p>{g.feedback}</p>}
                  {paid && (
                    <button type="button" className={m.return} onClick={() => show('Hành trang')}>
                      <Icon name="layers" size={17} />
                      {food.length ? short('查看购物袋 · '+food.length+'种','Xem túi đi chợ · ' + food.length + ' loại') : short('查看背包','Xem hành trang')}
                    </button>
                  )}
                  {paid && recipe(g) && !g.today.cooking && !firstMeal(g) && (
                    <p>
                      {t('回家点炉灶做'+word(recipe(g)![1]).text,'Về nhà, chạm bếp để nấu '+word(recipe(g)![1]).vi)}
                    </p>
                  )}
                  {shopping && !paid && !tasks.length && (
                    <button
                      type="button"
                      data-choice
                      className={m.start}
                      disabled={!!shopping.disabled}
                      onClick={() => send('shop')}
                    >
                      {shopping.disabled ? short('暂时无法购物',shopping.disabled) : short('去购物','Đi mua sắm')+' · '+money(cost(g.list,g))}
                    </button>
                  )}
                </>
              ) : (
                <>
                  <div className={m.message}>
                    <button
                      type="button"
                      aria-label={hunting || qty ? 'Nghe lại một món' : 'Nghe lại'}
                      data-game-repeat
                      title={hunting || qty ? 'Nghe lại một món' : 'Nghe lại'}
                      className={m.face}
                      disabled={busy}
                      data-playing={playing}
                      onClick={talk}
                    />
                    {listen && (hunting || qty) ? <div>
                      <h2 lang="zh-CN">请再说一遍。</h2>
                      <p>Chọn từng món để nghe lại · Còn {keys.length - done} món</p>
                    </div> : <div>
                      <h2 lang="zh-CN">{s.prompt.text}</h2>
                      {pinyin && <span>{s.prompt.pinyin}</span>}
                      {meaning && !hunting && !(g.marketTask && qty) && <p>{s.prompt.vi}</p>}
                    </div>}
                    <div className={m.toolsMini}>
                      <b>
                        <Icon name="clock" size={15} />
                        {timeLeft(remaining)}
                      </b>
                      <button
                        type="button"
                        disabled={busy || help}
                        onClick={() => answer('@hint')}
                        aria-label="Gợi ý"
                      >
                        <Icon name="bulb" size={17} />
                      </button>
                    </div>
                  </div>
                  {hunting && <p className={m.tip}>{short("在柜台按 E 打开货架。点清单上的商品再听一次。","Nhấn E ở quầy để mở kệ. Chọn từng món trong danh sách để nghe lại.")}</p>}
                  {aisle && (
                    <p className={m.tip}>
                      {short('用摇杆、方向键或 WASD 移动。走近后点招牌或按 E。','Dùng cần, phím mũi tên hoặc WASD để đi. Đến gần rồi chạm biển quầy hoặc nhấn E.')}
                    </p>
                  )}
                  {help && (
                    <p className={m.tip}>
                      {s.clue} Gợi ý · <b lang="zh-CN">{s.answer}</b>
                      {hunting &&
                        ' · ' +
                          shoppingWords[s.answer].vi +
                          ' · ' +
                          word(sections[goods[s.answer].section]).vi}
                    </p>
                  )}
                  {!busy && (a.misses > 0 || a.late) && (
                    <p className={m.error} role="alert">
                      {g.feedback}
                    </p>
                  )}
                  {g.bill && (
                    <div className={m.controls}>
                      <CashTray g={g} busy={busy} send={answer} />
                    </div>
                  )}
                  {!aisle && !hunting && s.shelf === undefined && (
                    <div className={m.answers} data-game-round data-many={s.choices.length > 3}>
                      {s.choices.map((c, i) => (
                        <button
                          key={c.text}
                          type="button"
                          data-choice={s.effect !== 'pay' || undefined}
                          data-game-submit={s.effect === 'pay' || undefined}
                          disabled={busy}
                          onClick={() => answer(c.text)}
                          data-guide={help && s.answer === c.text}
                        >
                          <b>{s.effect === 'pay' ? '↵' : i + 1}</b>
                          <span>
                            <strong lang="zh-CN">{c.text}</strong>
                            {pinyin && <small>{c.pinyin}</small>}{meaning && <small>{c.vi}</small>}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
          {s && (
            <div className={m.clock} data-over={seconds >= 600}>
              <Icon name="clock" />
              <span>Thời gian mua sắm</span>
              {seconds >= 600 ? '+' + timeLeft(seconds - 600) : timeLeft(600 - seconds)}
            </div>
          )}
          {keys.length > 0 && (
            <section>
              <button
                type="button"
                className={m.title}
                aria-expanded={listOpen}
                onClick={() => setListOpen(!listOpen)}
              >
                <Icon name="layers" /> {short("购物清单","Danh sách cần mua")} <Icon name="chevron-right" />
              </button>
              {listOpen && (
                <div className={m.list}>
                  {keys.map((k, index) => {
                    const item = shoppingWords[k];
                    const n = g.cart[k] || 0;
                    const hidden = !!g.marketTask && !n;
                    const line = word(orderLine(k, g.list[k]));
                    return (
                      <button
                        type="button"
                        key={k}
                        data-ok={n === g.list[k]}
                        data-current={target === k && !n && (!hidden || help)}
                        onClick={() => say(line)}
                        disabled={busy}
                      >
                        <i>{n === g.list[k] ? '✓' : ''}</i>
                        {hidden ? <Icon name="volume" /> : <Product name={k} />}
                        {hidden && listen ? <span>{short('听商品','Nghe món')} {index + 1}</span> : <span>
                          <b lang="zh-CN">{hidden ? line.text : item.text}</b>{' '}
                          {pinyin && <small>{hidden?line.pinyin:item.pinyin}</small>}{meaning && <small>{hidden?line.vi:item.vi}</small>}
                        </span>}
                        {!hidden && (
                          <strong>
                            {n}/{g.list[k]}
                          </strong>
                        )}
                      </button>
                    );
                  })}
                  {!keys.length && <p>{paid ? short('已买齐。','Đã mua đủ hàng.') : short('暂无清单。','Chưa có danh sách.')}</p>}
                  <button type="button" className={m.sum} onClick={() => show('Hành trang')}>
                    {short('购物车','Giỏ hàng')} <b>{money(cost(g.cart, g))}</b>
                  </button>
                </div>
              )}
            </section>
          )}
          {free && tasks.length > 0 && !Object.keys(g.cart).length && (
            <section className={m.missions}>
              <h2>
                <Icon name="exam" size={18} /> {short('听力挑战','Thử thách nghe')}
              </h2>
              {tasks.map((c) => (
                <button
                  type="button"
                  key={c.key}
                  data-choice
                  onClick={() => {
                    select('');
                    send(c.key);
                  }}
                >
                  {c.label}
                  <Icon name="chevron-right" size={16} />
                </button>
              ))}
            </section>
          )}
          {!s && (
            <button type="button" className={m.return} onClick={city}>
              {short('城市地图','Bản đồ thành phố')} <Icon name="arrow-right" size={17} />
            </button>
          )}
          <details className={m.vocab}>
            <summary>{short("超市词汇","Từ vựng siêu thị")}</summary>
            <button className={m.title} type="button" onClick={() => show('Sổ từ')}>
              <Icon name="book" /> {paid ? short('复习刚买的商品','Ôn từ vừa mua') : short('推荐词汇','Từ vựng gợi ý')}
            </button>
            {vocab.map((k) => {
              const item = shoppingWords[k];
              return (
                <button key={k} type="button" onClick={() => say(item)} disabled={busy}>
                  <strong lang="zh-CN">{k}</strong>
                  {pinyin && <span>{item.pinyin}</span>}
                  {meaning && <span>{item.vi}</span>}
                </button>
              );
            })}
          </details>
        </aside>
        {shelf !== undefined && (
          <HuntShelf
            g={g}
            listen={listen}
            shelf={shelf}
            busy={busy}
            help={help}
            say={say}
            timer={timeLeft(remaining)}
            choose={answer}
            close={() => setBrowsing(undefined)}
            cancelItem={() => {
              setBrowsing(undefined);
              send('@shelf');
            }}
            feedback={after?.feedback}
            error={busy ? !correct : !!a.misses}
          />
        )}
        {busy && shelf === undefined && (
          <div role="status" className={m.feedback} data-error={!correct}>
            {after.feedback} {after.xp > g.xp && <b>+{after.xp - g.xp} XP</b>}
          </div>
        )}
        <div className={m.warnings}>{warnings}</div>
      </div>
    </main>
  );
}
