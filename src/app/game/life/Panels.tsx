import { useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase, Place } from '../story';
import { jobs } from './career';
import { gate, promotion } from './business';
import { commands } from './engine';
import { rooms } from './home';
import { cost, goods, orderLine, recipe } from './kitchen';
import { level, levels, money, skill, titles, word, type Counts, type Game } from './model';
import { spending } from './payment';
import { place } from './travel';
import { notes, total } from './wallet';
import { Product, roomNames, Scene } from './Scene';
import { TeaMenu, TeaWelcome } from './TeaShop';
import css from './Campaign.module.css';

export type Panel = 'Sổ từ' | 'Hành trang' | 'Hồ sơ' | 'Khám phá' | 'Tạm dừng';
type Props = { g: Game; send: (key: string) => void; say: (p: Phrase) => void };
function objective(g: Game) {
  const d = g.today,
    lv = level(g);
  if (d.meeting) return 'Tiểu Mỹ đang đợi ở quán nước.';
  if (!d.shopping && Object.keys(g.list).length && lv >= 3)
    return g.at === 'market'
      ? 'Chọn đúng mặt hàng và số lượng đã ghi.'
      : 'Đến siêu thị mua những thứ còn thiếu.';
  if (g.recipe && lv >= 4 && !d.cooking)
    return g.at === 'home' ? 'Xem công thức, sau đó vào bếp.' : 'Mang nguyên liệu về nhà nấu ăn.';
  if (g.career === 6)
    return d.sale
      ? 'Đã bán hàng. Về nhà nghỉ nhé!'
      : lv < 10
        ? 'Tích lũy 45.000 XP để vận hành quán.'
        : 'Đến quán của bạn phục vụ khách.';
  if (g.career === 5 && !gate(g)) return 'Đến mặt bằng để mở quán riêng.';
  if (!promotion(g) && !d.exam) return 'Thi thăng chức tại quán cà phê.';
  if (!d.paid && lv >= 2)
    return g.at === 'cafe' ? 'Chào quản lý và bắt đầu ca làm.' : 'Mở bản đồ và đi đến quán cà phê làm việc.';
  if (g.at !== 'home') return 'Về nhà nghỉ ngơi hoặc chọn một điểm đến khác.';
  if (!d.shopping && !d.cooking && lv >= 3)
    return 'Lập danh sách để đi siêu thị hoặc chọn đi ngủ để sang ngày mới.';
  return 'Đi ngủ để xem tổng kết và bắt đầu ngày mới.';
}
export function Xp({ g }: { g: Game }) {
  const lv = level(g),
    floor = levels[lv - 1],
    cap = levels[lv] || levels[9];
  return (
    <div className={css.progress}>
      <p>
        <b>
          Cấp {lv} · {word(titles[lv - 1]).vi}
        </b>
        <span>
          {g.xp.toLocaleString('vi-VN')} / {cap.toLocaleString('vi-VN')} XP
        </span>
      </p>
      <div>
        <i style={{ width: (lv === 10 ? 100 : (100 * (g.xp - floor)) / (cap - floor)) + '%' }} />
      </div>
    </div>
  );
}
function Row({ children }: { children: ReactNode }) {
  return <div className={css.row}>{children}</div>;
}
export function ShoppingList({ g, say }: { g: Game; say: Props['say'] }) {
  if (!g.marketTask) return <Inventory items={g.list} say={say} />;
  return (
    <div className={css.inventory}>
      {Object.entries(g.list).map(([key, n]) => {
        const line = word(orderLine(key, n));
        return (
          <button type="button" key={key} onClick={() => say(line)}>
            <span>
              <strong lang="zh-CN">{line.text}</strong>
              <small>{line.pinyin}</small>
            </span>
            <Icon name="volume" size={15} />
          </button>
        );
      })}
    </div>
  );
}
export function Inventory({ items, say }: { items: Counts; say: Props['say'] }) {
  const keys = Object.keys(items).filter((k) => items[k] > 0 && k !== 'needPaste');
  return (
    <div className={css.inventory}>
      {!keys.length
        ? 'Trống'
        : keys.map((k) => {
            const p = word(goods[k]?.name || k);
            return (
              <button type="button" key={k} onClick={() => say(p)}>
                <Product name={k} />
                <span>
                  <strong lang="zh-CN">{k}</strong> × {items[k]}
                  <small>
                    {p.pinyin} · {p.vi}
                  </small>
                </span>
                <Icon name="volume" size={15} />
              </button>
            );
          })}
    </div>
  );
}
export function Transfer({ g, send }: Pick<Props, 'g' | 'send'>) {
  const [input, setInput] = useState('');
  const max = spending(g);
  const amount = /^\d+(?:[.,]\d)?$/.test(input) ? Math.round(Number(input.replace(',', '.')) * 10) : 0;
  const valid = amount > 0 && amount <= max;
  return (
    <form
      className={css.quantity}
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) send('save:' + amount);
      }}
    >
      <p>
        Đã gửi {money(g.fund)} / ¥10.000. Có thể gửi thêm <b>{money(max)}</b> sau khi giữ tiền dự phòng và mua
        sắm.
      </p>
      <label htmlFor="save-amount">Số tiền muốn gửi (¥)</label>
      <div className={css.amount}>
        <input
          id="save-amount"
          inputMode="decimal"
          placeholder="Ví dụ 235,5"
          value={input}
          aria-invalid={!!input && !valid}
          onChange={(e) => setInput(e.target.value.trim())}
        />
        <button type="button" disabled={!max} onClick={() => setInput(String(max / 10))}>
          Tất cả
        </button>
      </div>
      {input && !valid && (
        <small role="alert">
          {amount > max ? 'Vượt số dư có thể gửi.' : 'Nhập số dương, tối đa một chữ số sau dấu phẩy.'}
        </small>
      )}
      <button type="submit" className={css.primary} disabled={!valid}>
        {valid ? 'Gửi ' + money(amount) : 'Gửi vào quỹ'}
      </button>
    </form>
  );
}
export function ShiftReport({ g }: { g: Game }) {
  const d = g.today,
    stat = d.service;
  if (!d.paid || !stat.guests) return null;
  const wage = g.transactions.find((t) => t.day === g.day && t.label === 'Ca ' + g.shifts)?.sum || 0;
  return (
    <section className={css.shiftReport} aria-label="Tổng kết ca">
      <h3>
        Tổng kết ca {g.shifts} · {stat.completed} khách
      </h3>
      <Row>
        <span>
          Đúng ngay {stat.first}/{stat.completed}
        </span>
        <span>Phàn nàn {stat.complaints}</span>
      </Row>
      <p>
        Lương {money(wage)} · {stat.tipped} khách tip {money(stat.tips)}
      </p>
      <b>
        Thu nhập {money(wage + stat.tips)}
        {d.lostXp > 0 && ' · Đi trễ −' + d.lostXp + ' XP'}
      </b>
    </section>
  );
}
function Incidents({ g }: { g: Game }) {
  return (
    <>
      {g.today.incidents.map((note, index) => (
        <p className={css.error} key={index}>
          {note}
        </p>
      ))}
      {!!g.unpaidFines && <p>Tiền phạt chờ khấu trừ vào thu nhập · {money(g.unpaidFines)}</p>}
    </>
  );
}
export function Hub({
  g,
  send,
  say,
  view,
  setView,
  show,
}: { view: string; setView: (v: string) => void; show: (p: Panel) => void } & Props) {
  const menu = commands(g);
  const dest = view.split(':')[1];
  const home = g.at === 'home',
    shop = g.at === 'market',
    tea = g.at === 'tea',
    list = Object.keys(g.list).length > 0;
  if (tea && g.teaTable && view === 'drinks') {
    return (
      <TeaMenu
        g={g}
        menu={menu}
        send={send}
        say={say}
        close={() => {
          setView('');
          document.getElementById('tea-table-' + g.teaTable)?.focus();
        }}
      />
    );
  }
  const items = menu.filter((c) =>
    view === 'shopping' || view === 'map'
      ? false
      : dest
        ? c.key.startsWith(dest + ':')
      : view === 'recipes'
        ? c.key.startsWith('plan:')
        : view === 'fund'
          ? c.key.startsWith('save:')
          : !c.key.includes(':') || (!tea && c.key.startsWith('order:')),
  );
  const dish = recipe(g),
    at = place(g.at),
    lv = level(g);
  const info = dest ? 'Đến ' + place(dest).vi : view === 'map' ? 'Chọn điểm đến' : view === 'shopping'
    ? dish
      ? word(dish[1]).vi
      : g.marketTask === 'mixed'
        ? 'Mua 4 món ở 4 quầy'
        : 'Tìm 3 loại quả'
    : view === 'recipes'
      ? 'Chọn thử thách hoặc món ăn'
      : view === 'fund'
        ? 'Quỹ khởi nghiệp'
        : at.vi;
  return (
    <section className={css.panel}>
      <div className={css.heading}>
        <h2>{info}</h2>
        {view ? (
          <button
            type="button"
            onClick={() => setView(view === 'shopping' ? 'recipes' : view === 'shopping:market' ? 'shopping' : dest ? 'map' : '')}
          >
            <Icon name="arrow-left" /> Trở lại
          </button>
        ) : (
          <span lang="zh-CN">{at.text}</span>
        )}
      </div>
      {g.feedback && !(tea && g.feedback.startsWith('我到了')) && !(g.today.paid && g.feedback.startsWith('辛苦了')) && (
        <p className={css.notice} role="status">
          {g.feedback}
        </p>
      )}
      {view === 'map' && <p>Chạm vào biển tên trên bản đồ. Nhất Tuyết đang ở {at.vi.toLowerCase()}.</p>}
      {dest && <p>Chọn phương tiện để xuất phát từ {at.vi.toLowerCase()}.</p>}
      {view === 'shopping' && (
        <>
          {list ? (
            <>
              <b>Cần mua · {money(cost(g.list, g))}</b>
              {g.marketTask && (
                <p>Chạm để nghe từng món. Tìm đúng hình và số lượng ở siêu thị theo thứ tự bạn muốn.</p>
              )}
              <ShoppingList g={g} say={say} />
              <button type="button" className={css.primary} onClick={() => setView('shopping:market')}>
                去超市 · Đi siêu thị <Icon name="arrow-right" />
              </button>
            </>
          ) : (
            <p>Đã có đủ nguyên liệu trong tủ lạnh.</p>
          )}
          <button type="button" onClick={() => setView('')}>
            Về nhà
          </button>
        </>
      )}
      {view === 'recipes' && (
        <>
          <p>Tủ lạnh · Bếp K{skill(g.cooking)}</p>
          <Inventory items={g.fridge} say={say} />
          <p>Giá bên dưới chỉ tính những thứ còn thiếu.</p>
        </>
      )}
      {!view && (
        <>
          {g.at === 'cafe' && <ShiftReport g={g} />}
          {tea ? (
            <TeaWelcome g={g} say={say} open={() => setView('drinks')} />
          ) : (
            <p className={css.objective}>
              <Icon name="target" size={18} />
              {objective(g)}
            </p>
          )}
          {dish && (
            <details>
              <summary>
                <b lang="zh-CN">{dish[1].split('|')[0]}</b> · {word(dish[1]).vi} · Xem công thức
              </summary>
              <Inventory items={dish[2]} say={say} />
              <p>{dish[3].map((t) => word(t).vi).join(' → ')} → Tắt bếp → Dọn món</p>
            </details>
          )}
          {list && (
            <>
              <b>Cần mua · {money(cost(g.list, g))}</b>
              <ShoppingList g={g} say={say} />
              {home && (
                <button type="button" onClick={() => setView('go:market')}>
                  去超市 · Đi siêu thị
                </button>
              )}
            </>
          )}
          {shop && !list && !g.today.shopping && <p>Về nhà để kiểm tra tủ lạnh và lập danh sách mua.</p>}
          {home && lv < 2 && <p>Hoàn thành ngày và luyện thêm để mở bản đồ ở 500 XP.</p>}
          {g.at === 'store' && (
            <p>
              Tồn kho {g.business.stock} · Vốn {money(g.fund)} · Thu {money(g.business.revenue)} · Chi{' '}
              {money(g.business.costs)}
            </p>
          )}
          {(g.at === 'restaurant' || g.at === 'tea') && (
            <p>
              <span lang="zh-CN">可用金额</span> · Có thể chi {money(spending(g))} sau khi trừ dự phòng và
              danh sách mua.
            </p>
          )}
          {lv >= 2 && (
            <button type="button" className={css.primary} onClick={() => setView('map')}>
              <Icon name="target" /> Bản đồ thành phố <Icon name="arrow-right" />
            </button>
          )}
        </>
      )}
      {view === 'fund' && <Transfer g={g} send={send} />}
      <div className={css.options}>
        {!view && home && (
          <>
            <button type="button" onClick={() => show('Khám phá')}>
              Khám phá nhà<small>Chạm đồ vật để nghe</small>
            </button>
            {!g.today.shopping && (
              <button type="button" disabled={lv < 3} onClick={() => setView('recipes')}>
                Lập danh sách<small>{lv < 3 ? 'Mở ở cấp 3' : 'Tủ lạnh và công thức'}</small>
              </button>
            )}
          </>
        )}
        {items.map((c) => (
          <button
            type="button"
            key={c.key}
            disabled={!!c.disabled}
            onClick={() => send(c.key)}
          >
            {c.note && <Product name={c.note.split(' · ')[0]} />}
            {c.label}
            <small>{c.disabled || c.note}</small>
          </button>
        ))}
        {!view && lv >= 7 && (
          <button type="button" onClick={() => setView('fund')}>
            Gửi tiết kiệm<small>Quỹ {money(g.fund)}</small>
          </button>
        )}
      </div>
    </section>
  );
}
export function Summary({ g, send, show }: { g: Game; send: Props['send']; show: (p: Panel) => void }) {
  const d = g.today;
  return (
    <section className={css.panel}>
      <h2>
        Ngày {g.day} · <span lang="zh-CN">晚安！</span>
      </h2>
      <Xp g={g} />
      <Row>
        <b>
          {d.xp >= 0 ? '+' : ''}
          {d.xp} XP
        </b>
        <span>+{d.work} XP nghề</span>
        <span>Chuỗi {d.best}</span>
      </Row>
      <Row>
        <span>
          Đúng ngay {d.first}/{d.correct}
        </span>
        <span>Sai {d.wrong}</span>
        <span>Hết giờ {d.late}</span>
        <span>Lạc {d.turns}</span>
      </Row>
      <ShiftReport g={g} />
      {d.delay > 0 && <small>Thời gian mất do thử lại · {d.delay} phút</small>}
      <Incidents g={g} />
      <p>
        Từ mới {d.fresh} · Thành thạo {d.mastered} · Bếp {d.rating || '–'}/5
      </p>
      <p>
        Thu {money(d.plus)} · Chi {money(d.minus)} · Còn {money(total(g.wallet))}
      </p>
      <p>
        Quỹ {money(g.fund)} · C{g.career} {word(jobs[g.career - 1]).vi} · {g.shifts} ca
      </p>
      {g.career < 5 && <p>Thăng chức · {promotion(g) || 'Đủ điều kiện thi tại quán'}</p>}
      {Object.keys(d.errors).length > 0 && (
        <button type="button" className={css.secondary} onClick={() => show('Sổ từ')}>
          Ôn lại {Object.keys(d.errors).length} từ đã nhầm
        </button>
      )}
      <button type="button" className={css.primary} onClick={() => send('tomorrow')}>
        Ngày tiếp theo · Ôn 3 từ <Icon name="arrow-right" />
      </button>
    </section>
  );
}
export function Drawer({ g, panel, close, say, playerName = 'Nhất Tuyết' }: { panel: Panel; close: () => void; playerName?: string } & Omit<Props, 'send'>) {
  const [room, setRoom] = useState<Place>('living');
  const [spot, setSpot] = useState<Phrase>();
  const [filter, setFilter] = useState(g.report ? 'Cần ôn' : 'Tất cả');
  const b = g.business;
  const terms = Object.values(g.words)
    .reverse()
    .filter((e) =>
      filter === 'Mới'
        ? e.seen === 1
        : filter === 'Đang học'
          ? e.stage < 7 && e.seen > 1
          : filter === 'Đã nhớ'
            ? e.stage >= 7
            : filter === 'Cần ôn'
              ? e.due <= g.day || g.today.errors[e.term.text]
              : true,
    );
  return (
    <div className={css.scrim} onClick={close}>
      <section
        className={css.drawer}
        role="dialog"
        aria-modal="true"
        aria-label={panel}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={css.heading}>
          <h2>{panel}</h2>
          <button type="button" aria-label="Đóng" onClick={close} autoFocus>
            <Icon name="x" />
          </button>
        </div>
        {panel === 'Khám phá' && (
          <>
            <Row>
              {Object.keys(rooms).map((key) => (
                <button
                  type="button"
                  key={key}
                  aria-pressed={room === key}
                  onClick={() => {
                    setRoom(key as Place);
                    setSpot(undefined);
                  }}
                >
                  {roomNames[key]}
                </button>
              ))}
            </Row>
            <Scene
              g={g}
              explore={room}
              onTap={(p) => {
                setSpot(p);
                say(p);
              }}
            />
            <b>
              {spot ? (
                <>
                  <span lang="zh-CN">{spot.text}</span> · {spot.pinyin} · {spot.vi}
                </>
              ) : (
                'Chạm vào tên một đồ vật trong phòng.'
              )}
            </b>
            <Row>
              {rooms[room]?.map((k) => (
                <button
                  type="button"
                  key={k}
                  onClick={() => {
                    setSpot(word(k));
                    say(word(k));
                  }}
                >
                  {word(k).vi}
                </button>
              ))}
            </Row>
          </>
        )}
        {panel === 'Sổ từ' && (
          <>
            <Row>
              {['Tất cả', 'Mới', 'Đang học', 'Đã nhớ', 'Cần ôn'].map((k) => (
                <button type="button" key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>
                  {k}
                </button>
              ))}
            </Row>
            {!terms.length && <p>Chưa có từ trong nhóm này.</p>}
            {terms.map((e) => (
              <article key={e.term.text} className={css.entry}>
                <button type="button" onClick={() => say(e.term)}>
                  <Product name={e.term.text} />
                  <strong lang="zh-CN">{e.term.text}</strong> · D{e.stage}
                  <Icon name="volume" />
                </button>
                <b>
                  {e.term.pinyin} · {e.term.vi}
                </b>
                <button type="button" onClick={() => say(e.example)}>
                  <span lang="zh-CN">{e.example.text}</span> {e.example.vi}
                </button>
                <small>
                  {roomNames[e.room]} · {e.seen} lượt · {e.right} đúng · {e.wrong} sai · {e.hints} gợi ý ·{' '}
                  {(e.elapsed / e.seen).toFixed(1)}s · Ôn ngày {e.due}
                </small>
                {e.wrong > 0 && (
                  <small>
                    Đã nhầm ·{' '}
                    {Object.entries(e.confused)
                      .map(([t, n]) => (t === '@timeout' ? 'Hết giờ' : t) + ' × ' + n)
                      .join(', ')}
                  </small>
                )}
              </article>
            ))}
          </>
        )}
        {panel === 'Hành trang' && (
          <>
            <h3>
              Ví {money(total(g.wallet))} · Có thể chi {money(spending(g))}
            </h3>
            <p>
              Dự phòng {money(g.reserve)} · Quỹ {money(g.fund)}
            </p>
            <Row>
              {notes.map((n) => (
                <span key={n}>
                  {money(n)} × {g.wallet[n] || 0}
                </span>
              ))}
            </Row>
            <Incidents g={g} />
            <b>Danh sách · {money(cost(g.list, g))}</b>
            <ShoppingList g={g} say={say} />
            <b>Giỏ hàng · {money(cost(g.cart, g))}</b>
            <Inventory items={g.cart} say={say} />
            <b>Tủ lạnh</b>
            <Inventory items={g.fridge} say={say} />
            <b>Túi đồ</b>
            <Inventory items={g.bag} say={say} />
            {g.transactions
              .slice()
              .reverse()
              .map((t, i) => (
                <p key={i}>
                  Ngày {t.day} · {t.label} · {money(t.sum)}
                </p>
              ))}
          </>
        )}
        {panel === 'Hồ sơ' && (
          <>
            <Xp g={g} />
            <h3>
              {playerName} · C{g.career} {word(jobs[g.career - 1]).vi}
            </h3>
            <p>
              XP tiếng Trung {g.chinese} · Nghề {g.work} · Sinh hoạt {g.life}
            </p>
            <p>
              Nấu ăn K{skill(g.cooking)} · Giao tiếp {skill(g.social)} · Nghe {skill(g.hearing)}
            </p>
            <p>
              Thể lực {g.energy} · Độ no {g.fullness} · Tâm trạng {g.mood} · Uy tín {g.rep}
            </p>
            <p>
              {g.shifts} ca · Đúng ngay {g.served ? Math.round((100 * g.accurate) / g.served) : 0}%
            </p>
            {g.metDay && (
              <p>
                Gặp Tiểu Mỹ lần gần nhất ngày {g.metDay} · {g.favorite}
              </p>
            )}
            <Row>
              {Object.entries(g.friends).map(([k, n]) => (
                <span key={k}>
                  {k} +{n}
                </span>
              ))}
            </Row>
            {b.stage > 0 && (
              <p>
                Quán {b.design} · {b.menu} · {b.staff} · Tồn kho {b.stock} · Lợi nhuận lũy kế{' '}
                {money(b.revenue - b.costs)}
              </p>
            )}
            {g.history
              .slice()
              .reverse()
              .map((line, i) => (
                <small key={i}>{line}</small>
              ))}
          </>
        )}
        <button type="button" className={css.primary} onClick={close}>
          Tiếp tục <Icon name="play" />
        </button>
      </section>
    </div>
  );
}
