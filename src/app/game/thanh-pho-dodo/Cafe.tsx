import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { atCounter, schedule } from '../life/career';
import { customerName, menuGroups } from '../life/counter';
import { money, word } from '../life/model';
import type { useGameSession } from '../life/useGameSession';
import { HeroSprite } from '../life/Sprites';
import { WalkPad } from '../life/WalkView';
import { useMapWalk } from '../life/useMapWalk';
import { distance, type Point } from '../life/walkMap';
import shared from '../life/Campaign.module.css';
import { CafeItem, CafeSprite } from './CafeArt';
import { cafeDoor, cafeFloor, cafeSize, counter, destinations, seats, tableStops } from './cafeMotion';
import { pressedKey } from '../pressedKey';
import { cafeMenu, cityCommands } from './cityGame';
import { Interaction } from './Interaction';
import c from './Cafe.module.css';
import s from './Pixel.module.css';

type Props = {
  session: ReturnType<typeof useGameSession>;
  speak: (p: Phrase) => void;
};
type Destination = (typeof destinations)[number];
const position = ({ x, y }: Point) => ({
  left: (x / cafeSize.width) * 100 + '%',
  top: (y / cafeSize.height) * 100 + '%',
});

const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g, '').replace(/đ/g, 'd');
const catalog = cafeMenu.map(([phrase, price, tile, group], index) => {
  const item = word(phrase);
  return { item, price, tile, group, key: 'order:' + index, terms: normalize(phrase + '|' + item.pinyin) };
});

import { useReading } from './Reading';

function CafeMenu({ session, speak }: Props) {
  const {pinyin,meaning}=useReading();
  const { visible: g, send, setView } = session;
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('');
  const orders = useMemo(() => new Map(cityCommands(g).map(cmd => [cmd.key, cmd])), [g]);
  const term = normalize(query);
  const results = catalog.filter(row => (!group || group === row.group) && row.terms.includes(term));
  return (
    <>
      <div className={c.menuHeader}>
        <div className={s.heading}>
          <h2>Thực đơn · Bàn {g.cafeTable}</h2>
          <small role="status">{results.length} món</small>
          <button type="button" onClick={() => setView('')}>Đóng</button>
        </div>
        <div className={c.filters}>
          <input type="search" aria-label="Tìm món" placeholder="Tên món, 汉字, pinyin" value={query}
            onChange={e => setQuery(e.target.value)} />
          <select aria-label="Nhóm món" value={group} onChange={e => setGroup(e.target.value)}>
            <option value="">Tất cả ({catalog.length})</option>
            {Object.entries(menuGroups).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </div>
      </div>
      {!results.length && <div className={s.heading}>
        <p>Không tìm thấy món phù hợp.</p>
        <button type="button" onClick={() => { setQuery(''); setGroup(''); }}>Xóa lọc</button>
      </div>}
      <div className={c.menu}>
        {results.map(({ item, price, tile, key }) => {
          const order = orders.get(key);
          if (!order) return null;
          return (
            <div className={c.card} key={item.text}>
              <button
                type="button"
                className={c.order}
                disabled={!!order.disabled}
                onClick={() => send(order.key)}
              >
                <CafeSprite index={tile + 8} />
                <b lang="zh-CN">{item.text}</b>
                {pinyin && <span lang="zh-Latn">{item.pinyin}</span>}
                {meaning && <span lang="vi">{item.vi}</span>}
                <small>{order.disabled || money(price)}</small>
              </button>
              <button
                type="button"
                className={c.listen}
                aria-label={'Nghe ' + item.vi}
                onClick={() => speak(item)}
              >
                <Icon name="volume" size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function Cafe({
  session,
  speak,
  hud,
  activities,
}: Props & {
  hud: ReactNode;
  activities: (close: () => void) => ReactNode;
}) {
  const { visible: g, view, setView, send, step, hidden, panel, animation } = session;
  const table = g.cafeTable;
  const working = atCounter(g);
  const [desk, setDesk] = useState(working || (!!step && !g.bill));
  const [target, setTarget] = useState<Destination>();
  const open = desk || !!step || (view === 'drinks' && !!table);
  const paused = !!(open || animation || panel || hidden || table);
  const start = table ? tableStops[table - 1] : desk ? counter : cafeDoor;
  const focus = table ? seats[table - 1] : counter;
  const walk = useMapWalk(start, paused, cafeFloor);
  const { p, row, flip, walking } = walk;
  const near = destinations.find(d => distance(p, d) <= 34);
  useEffect(() => {
    if (walking) setTarget(undefined);
  }, [walking]);
  // Keep both rows in view on phones. Pan only when walking into a side aisle.
  const pan = p.x - Math.min(390, Math.max(90, p.x));
  const guest = step?.customer;
  const serving = animation?.correct && step?.id === 'dodo-customer';

  function visit(place: Destination) {
    if (open || panel || hidden || animation) return;
    if (table) {
      if (place.table === table) setView('drinks');
      return;
    }
    if (distance(p, place) > 34) return setTarget(place);
    setTarget(undefined);
    if (place.table) send('sit:' + place.table);
    else if (place === cafeDoor) setView('map');
    else setDesk(true);
  }

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || panel || hidden || animation || step ||
          e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (working) return;
      if (e.key === 'Escape') {
        if (open) {
          setView('');
          setDesk(false);
        } else if (table) send('stand');
      } else if (!paused && pressedKey(e) === 'e' && near) visit(near);
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  return (
    <main className={s.room + ' ' + c.scene} data-open={open} aria-label="Quán cà phê DoDo">
      <div className={c.viewport} data-desk={desk}>
        <div
          className={c.world}
          style={
            {
              '--focus': 0.5 + pan / cafeSize.width,
              '--table-x': position(focus).left,
              '--table-y': position(focus).top,
            } as CSSProperties
          }
        >
          <i className={c.steam} aria-hidden />
          <button
            type="button"
            className={c.bar}
            disabled={open}
            aria-label="Quầy phục vụ"
            onClick={() => visit(counter)}
          >
            {!desk && <span data-near={distance(p, counter) < 42}>Quầy phục vụ</span>}
          </button>
          {desk && (
            <div className={c.barista} role="img" aria-label="Tiểu Tuyết đứng quầy">
              <CafeSprite index={0} />
            </div>
          )}
          {guest && (
            <div className={c.guest} key={guest}>
              <CafeSprite index={4 + ((guest - 1) % 4)} />
              <span>
                {customerName(guest)} · {guest}/{g.today.service.guests}
              </span>
            </div>
          )}
          {serving && (
            <div className={c.served}>
              <CafeItem name={step.answer.split('，')[0]} />
            </div>
          )}
          {seats.map((seat) => {
            const selected = table === seat.number;
            const visitor = seat.number === 1 || seat.number === 4;
            const dest = tableStops[seat.number - 1];
            return (
              <div className={c.table} key={seat.number} style={position(seat)}>
                {visitor && (
                  <div className={c.visitor}>
                    <CafeSprite index={seat.number === 1 ? 2 : 3} />
                  </div>
                )}
                {selected && (
                  <>
                    <div className={c.seated} role="img" aria-label={'Tiểu Tuyết ngồi bàn ' + seat.number}>
                      <CafeSprite index={1} />
                    </div>
                    {g.today.coffee && (
                      <div className={c.dish} role="img" aria-label={g.today.coffee}>
                        <CafeItem name={g.today.coffee} />
                      </div>
                    )}
                  </>
                )}
                <button
                  type="button"
                  className={c.seat}
                  disabled={open}
                  aria-label={dest.label + ' · Gọi món'}
                  aria-pressed={selected}
                  onClick={() => visit(dest)}
                >
                  <span>
                    <Icon name="book" size={14} />
                    {dest.label}
                  </span>
                </button>
              </div>
            );
          })}
          {!table && !desk && (
            <div
              className={c.player}
              role="img"
              aria-label="Tiểu Tuyết"
              style={position(p)}
            >
              <HeroSprite game={g} row={row} walking={walking} left={flip} />
            </div>
          )}
          <button
            type="button"
            className={c.door}
            disabled={open}
            aria-label="Ra phố"
            onClick={() => visit(cafeDoor)}
          >
            <span>
              Ra phố <Icon name="arrow-right" size={15} />
            </span>
          </button>
        </div>
      </div>
      {hud}
      {!paused && <WalkPad walk={walk} />}
      {!open && (
        <div className={c.sign}>
          <b lang="zh-CN">咖啡店</b> {g.today.paid ? 'Đã tan ca' : schedule(g).label}
        </div>
      )}
      {!open && (
        <div className={c.guide} data-walking={!table}>
          {table ? (
            <>
              <button type="button" onClick={() => setView('drinks')}>
                <Icon name="book" size={16} />
                Thực đơn · Bàn {table}
              </button>
              <button type="button" onClick={() => send('stand')}>
                Đứng dậy
              </button>
            </>
          ) : (
            target && target !== near ? <span>Đến gần {target.label.toLowerCase()} để tương tác</span> :
            near ? <button type="button" onClick={() => visit(near)}>{near.label} · E</button> :
            <span>Dùng cần hoặc WASD để đến gần bàn và quầy.</span>
          )}
        </div>
      )}
      {animation && (
        <strong className={s.reward} data-wrong={!animation.correct} role="status">
          {session.g.feedback}
          {session.g.xp > g.xp && ' +' + (session.g.xp - g.xp) + ' XP'}
        </strong>
      )}
      {open && (
        <div
          className={s.sheet + ' ' + c.sheet}
          key={step ? step.id + (step.value || step.answer) : view || 'desk'}
        >
          <section
            className={shared.game + ' ' + s.dialog}
            aria-label={desk ? 'Quầy phục vụ' : 'Gọi món tại bàn'}
          >
            {step ? (
              <Interaction session={session} speak={speak} />
            ) : desk ? (
              activities(() => {
                setView('');
                setDesk(false);
              })
            ) : (
              <CafeMenu session={session} speak={speak} />
            )}
          </section>
        </div>
      )}
    </main>
  );
}
