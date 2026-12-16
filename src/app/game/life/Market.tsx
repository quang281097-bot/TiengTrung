import { useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../story';
import { CashTray, Quantity } from './Challenge';
import { commands } from './engine';
import { cost, goods, sections, unitPrice } from './kitchen';
import { MarketFloor } from './MarketFloor';
import { clock, level, levels, limit, money, titles, word, type Game } from './model';
import type { Panel } from './Panels';
import { Product } from './Scene';
import { total } from './wallet';
import m from './Market.module.css';

type Props = {
  g: Game;
  after?: Game;
  elapsed: number;
  correct: boolean;
  practice: boolean;
  trial: boolean;
  paused: boolean;
  muted: boolean;
  playing: boolean;
  say: (p: Phrase) => void;
  send: (a: string) => void;
  show: (p: Panel) => void;
  toggleSound: () => void;
  back: () => void;
  city: () => void;
  admin: ReactNode;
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
const ranks = titles.map((title) => word(title).vi);

function timeLeft(seconds: number) {
  const n = Math.max(0, Math.ceil(seconds));
  return [Math.floor(n / 60), n % 60].map((t) => String(t).padStart(2, '0')).join(':');
}

export function Market({
  g,
  after,
  elapsed,
  correct,
  practice,
  trial,
  paused,
  muted,
  playing,
  say,
  send,
  show,
  toggleSound,
  back,
  city,
  admin,
  warnings,
}: Props) {
  const [tasksOpen, setTasksOpen] = useState(true);
  const [listOpen, setListOpen] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const s = g.queue.at(0),
    a = g.attempt;
  const busy = !!after;
  const paid = g.today.shopping;
  const shopping = s ? undefined : commands(g).find((c) => c.key === 'shop');
  const aisle = !!s?.id.startsWith('aisle-');
  const picking = !!s?.id.startsWith('pick-');
  const qty = s?.effect === 'cart';
  const checkout = !!g.bill || s?.effect === 'checkout';
  const asking = !!s?.id.startsWith('ask-');
  const keys = Object.keys(g.list);
  const done = keys.filter((k) => g.cart[k] === g.list[k]).length;
  const count = Object.values(g.cart).reduce((sum, n) => sum + n, 0);
  const asked = paid || (!!s && !g.queue.some((q) => q.id.startsWith('ask-')));
  const help = a.hint || a.misses >= 2;
  const target = s?.value || keys.find((k) => !g.cart[k]);
  const vocab = [
    ...new Set([target, ...keys, '超市', '区域', '收银台', '购物车', '结账'].filter((k): k is string => !!k)),
  ].slice(0, 5);
  const lv = level(g),
    base = levels[lv - 1],
    cap = levels[lv];
  const seconds = g.today.shoppingSeconds + (s ? Math.max(0, elapsed - a.elapsed) : 0);
  const remaining = s ? limit(g, s) - elapsed : 0;
  useEffect(() => {
    setExpanded(false);
    if (aisle || asking) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [s?.id, aisle, asking]);
  useEffect(() => {
    if (!expanded) return;
    dialog.current?.scrollIntoView({ block: 'nearest' });
    dialog.current
      ?.querySelector<HTMLButtonElement>('[data-choice]:not(:disabled)')
      ?.focus({ preventScroll: true });
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [expanded]);
  const talk = () => {
    if (busy) return;
    if (s) say(s.prompt);
    else say(word(paid ? '欢迎下次光临！|Hẹn gặp lại!' : '欢迎光临！|Xin chào quý khách!'));
  };
  function interact() {
    if (busy) return;
    if (!s) {
      if (shopping && !shopping.disabled) send('shop');
      else city();
      return;
    }
    setExpanded((open) => !open);
  }
  function answer(text: string) {
    if (!busy && !paused) send(text);
  }
  return (
    <main className={m.market} aria-label="Siêu thị">
      <div className={m.stage} data-aisle={aisle} data-pick={picking} data-checkout={checkout}>
        <div className={m.store} aria-hidden />
        <MarketFloor
          step={s}
          busy={busy}
          help={help}
          paused={paused || expanded}
          choose={answer}
          say={say}
          talk={talk}
          interact={interact}
          bag={() => show('Hành trang')}
          count={count}
          paid={paid}
        />
        <header className={m.top}>
          <button type="button" className={m.profile} onClick={() => show('Hồ sơ')} aria-label="Hồ sơ">
            <i />
            <span>
              Lv.{lv} {ranks[lv - 1]}
              <small>
                <b style={{ width: (cap ? ((g.xp - base) * 100) / (cap - base) : 100) + '%' }} />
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
            <span>
              <i className={m.calendar} />
              {'Ngày ' + g.day}
            </span>
            <button type="button" aria-label="Tạm dừng" onClick={() => show('Tạm dừng')}>
              <i className={m.sun} />
              {clock(g.time)}
            </button>
            <button type="button" aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'} onClick={toggleSound}>
              <Icon name={muted ? 'muted' : 'volume'} />
            </button>
            <button type="button" aria-label="Về menu" onClick={back}>
              <Icon name="menu" />
            </button>
          </div>
          <div className={m.clock} data-over={seconds >= 600}>
            <Icon name="clock" />
            {practice ? (
              'Không tính giờ'
            ) : (
              <>
                <span>Thời gian mua sắm</span>
                {seconds >= 600 ? '+' + timeLeft(seconds - 600) : timeLeft(600 - seconds)}
              </>
            )}
          </div>
          <div className={m.mode}>
            {trial && (
              <button type="button" onClick={back}>
                Chơi thử · Thoát
              </button>
            )}
            {admin && (
              <button type="button" onClick={() => setAdminOpen(!adminOpen)} aria-expanded={adminOpen}>
                Admin
              </button>
            )}
            {adminOpen && admin}
          </div>
        </header>
        <aside className={m.left}>
          <section>
            <button
              type="button"
              className={m.title}
              aria-expanded={tasksOpen}
              onClick={() => setTasksOpen(!tasksOpen)}
            >
              <Icon name="exam" /> Nhiệm vụ hôm nay <Icon name="chevron-right" />
            </button>
            {tasksOpen && (
              <div className={m.tasks}>
                <p data-ok={paid || (!!keys.length && done === keys.length)}>
                  Mua nguyên liệu <b>{paid ? '✓' : done + '/' + keys.length}</b>
                </p>
                <p data-ok={asked}>
                  Hỏi nhân viên <b>{asked ? 1 : 0}/1</b>
                </p>
                <p data-ok={paid}>
                  Thanh toán tại quầy <b>{paid ? 1 : 0}/1</b>
                </p>
              </div>
            )}
          </section>
          <section>
            <button
              type="button"
              className={m.title}
              aria-expanded={listOpen}
              onClick={() => setListOpen(!listOpen)}
            >
              <Icon name="layers" /> Danh sách cần mua <Icon name="chevron-right" />
            </button>
            {listOpen && (
              <div className={m.list}>
                {keys.map((k) => {
                  const item = shoppingWords[k];
                  const n = g.cart[k] || 0;
                  return (
                    <button
                      type="button"
                      key={k}
                      data-ok={n === g.list[k]}
                      data-current={target === k && !n}
                      onClick={() => say(item)}
                      disabled={busy}
                    >
                      <i>{n === g.list[k] ? '✓' : ''}</i>
                      <Product name={k} />
                      <span>
                        <b lang="zh-CN">{k}</b> <small>({item.vi})</small>
                      </span>
                      <strong>
                        {n}/{g.list[k]}
                      </strong>
                    </button>
                  );
                })}
                {!keys.length && <p>{paid ? 'Đã mua đủ hàng.' : 'Chưa có danh sách.'}</p>}
                <button type="button" className={m.sum} onClick={() => show('Hành trang')}>
                  Giỏ hàng <b>{money(cost(g.cart, g))}</b>
                </button>
              </div>
            )}
          </section>
        </aside>
        <aside className={m.vocab}>
          <button className={m.title} type="button" onClick={() => show('Sổ từ')}>
            <Icon name="book" /> Từ vựng gợi ý
          </button>
          {vocab.map((k) => {
            const item = shoppingWords[k];
            return (
              <button key={k} type="button" onClick={() => say(item)} disabled={busy}>
                <strong lang="zh-CN">{k}</strong>
                <span>{item.pinyin}</span>
                <span>{item.vi}</span>
              </button>
            );
          })}
        </aside>
        <div
          className={m.dialog}
          data-expanded={expanded}
          ref={dialog}
          key={s?.id || 'entrance'}
          data-bill={!!g.bill}
          data-compact={aisle || picking || qty}
        >
          {expanded && (
            <button type="button" className={m.close} onClick={() => setExpanded(false)} aria-label="Thu gọn">
              <Icon name="x" />
            </button>
          )}
          <div className={m.speaker}>
            {checkout
              ? 'Thu ngân'
              : picking || qty
                ? sections[s?.shelf ?? 0].replace('|', ' · ')
                : 'Nhân viên siêu thị'}
          </div>
          {!s ? (
            <>
              <h2 lang="zh-CN">{paid ? '欢迎下次光临！' : '欢迎光临！'}</h2>
              <p>
                {paid
                  ? 'Đã thanh toán. Hàng đã được cất vào túi đồ và tủ lạnh.'
                  : 'Chào mừng bạn đến siêu thị!'}
              </p>
              {paid && g.feedback && <p>{g.feedback}</p>}
              {shopping && !paid && (
                <button
                  type="button"
                  data-choice
                  className={m.start}
                  disabled={!!shopping.disabled}
                  onClick={() => send('shop')}
                >
                  {shopping.disabled || 'Đi mua sắm · ' + money(cost(g.list, g))}
                </button>
              )}
              <button type="button" data-choice className={m.return} onClick={city}>
                Bản đồ thành phố <Icon name="arrow-right" />
              </button>
            </>
          ) : (
            <>
              <div className={m.message}>
                <button
                  type="button"
                  aria-label="Nghe lại"
                  title="Nghe lại"
                  className={m.face}
                  disabled={busy}
                  data-playing={playing}
                  onClick={talk}
                />
                <div>
                  <h2 lang="zh-CN">{s.prompt.text}</h2>
                  <span>{s.prompt.pinyin}</span>
                  <p>{s.prompt.vi}</p>
                </div>
                <div className={m.toolsMini}>
                  {!practice && (
                    <b>
                      <Icon name="clock" size={15} />
                      {timeLeft(remaining)}
                    </b>
                  )}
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
              {asking && <p className={m.tip}>{s.clue || 'Hỏi nhân viên về món cần mua.'}</p>}
              {aisle && (
                <p className={m.tip}>
                  Chạm biển quầy hoặc giữ cần để đi. Dùng phím mũi tên hoặc WASD và nhấn E để tương tác.
                </p>
              )}
              {picking && <p className={m.tip}>Chạm vào mặt hàng trên kệ.</p>}
              {help && (
                <p className={m.tip}>
                  {!asking && s.clue} Gợi ý · <b lang="zh-CN">{s.answer}</b>
                </p>
              )}
              {!busy && (a.misses > 0 || a.late) && (
                <p className={m.error} role="alert">
                  {g.feedback}
                </p>
              )}
              {picking && (
                <div className={m.shelves} data-dense={s.choices.length > 8}>
                  {s.choices.map((c) => (
                    <button
                      type="button"
                      key={c.text}
                      data-choice
                      disabled={busy}
                      onClick={() => answer(c.text)}
                      data-guide={help && s.answer === c.text}
                    >
                      <Product name={c.text} />
                      <b lang="zh-CN">{c.text}</b>
                      <small>{money(unitPrice(c.text, g))}</small>
                    </button>
                  ))}
                </div>
              )}
              {qty && (
                <div className={m.controls}>
                  <Quantity
                    item={s.value!}
                    price={unitPrice(s.value!, g)}
                    max={s.choices.length}
                    disabled={busy}
                    send={answer}
                  />
                </div>
              )}
              {g.bill && (
                <div className={m.controls}>
                  <CashTray g={g} busy={busy} send={answer} />
                </div>
              )}
              {!aisle && s.shelf === undefined && (
                <div className={m.answers} data-many={s.choices.length > 3}>
                  {s.choices.map((c, i) => (
                    <button
                      key={c.text}
                      type="button"
                      data-choice
                      disabled={busy}
                      onClick={() => answer(c.text)}
                      data-guide={help && s.answer === c.text}
                    >
                      <b>{String.fromCharCode(65 + i)}</b>
                      <span>
                        <strong lang="zh-CN">{c.text}</strong>
                        <small>{c.pinyin}</small>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
        {busy && (
          <div role="status" className={m.feedback} data-error={!correct}>
            {after.feedback} {after.xp > g.xp && <b>+{after.xp - g.xp} XP</b>}
          </div>
        )}
        <div className={m.warnings}>{warnings}</div>
      </div>
    </main>
  );
}
