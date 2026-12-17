import { useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase, Place } from '../story';
import { jobs } from './career';
import { gate, promotion } from './business';
import { commands } from './engine';
import { rooms } from './home';
import { bagFood, cost, recipe } from './kitchen';
import { Fridge } from './Fridge';
import { level, money, skill, word, type Game } from './model';
import { spending } from './payment';
import { place } from './travel';
import { total } from './wallet';
import { Product } from './Product';
import { roomNames, Scene } from './Scene';
import { Xp, Row, Inventory, Transfer, ShiftReport, ShoppingList, Incidents, type Panel, type Props } from './Panels';
import { TeaMenu, TeaWelcome } from './TeaShop';
import css from './Campaign.module.css';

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
  const pending = bagFood(g).length;
  if (home && view === 'fridge') {
    return (
      <section className={css.panel}>
        <div className={css.heading}>
          <h2>Tủ lạnh</h2>
          <button type="button" onClick={() => setView('')}>
            <Icon name="arrow-left" /> Về nhà
          </button>
        </div>
        <Fridge g={g} menu={menu} say={say} send={send} />
      </section>
    );
  }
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
            <p>Đã có đủ nguyên liệu để nấu.</p>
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
          {pending > 0 && <button type="button" onClick={() => setView('fridge')}>Cất đồ trong túi đi chợ · {pending} loại</button>}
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
            <button type="button" onClick={() => setView('fridge')}>
              Tủ lạnh<small>{pending ? 'Cất đồ · ' + pending + ' loại' : 'Xem nguyên liệu'}</small>
            </button>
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
export function Explore({ g, say }: Omit<Props, 'send'>) {
  const [room, setRoom] = useState<Place>('living');
  const [spot, setSpot] = useState<Phrase>();
  return (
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
  );
}
