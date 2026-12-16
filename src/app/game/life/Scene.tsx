import { type CSSProperties } from 'react';
import { actions, type Action, type Moment, type Phrase, type Place } from '../story';
import World from '../World';
import ride from '../BusRide.module.css';
import { fruits } from '../shopping';
import { rooms } from './home';
import { dishes, goods, sections, cost, unitPrice } from './kitchen';
import { artFor, clock, level, money, word, type Game, type Step } from './model';
import { customerName } from './counter';
import { Bathroom } from './Bathroom';
import { Station, stationFor } from './Station';
import { Pack } from './Pack';
import { locations, place } from './travel';
import css from './Campaign.module.css';

const spot: Record<string, number[][]> = {
  bedroom: [
    [31, 67],
    [20, 52],
    [41, 54],
    [7, 57],
    [68, 24],
    [82, 23],
    [92, 45],
    [49, 84],
    [7, 38],
  ],
  kitchen: [
    [94, 44],
    [77, 41],
    [20, 42],
    [16, 62],
    [6, 51],
    [31, 49],
    [63, 27],
    [54, 42],
    [72, 60],
    [44, 52],
  ],
  living: [
    [25, 54],
    [87, 39],
    [49, 69],
    [67, 54],
    [36, 62],
    [41, 32],
    [92, 75],
  ],
};
export const roomNames: Record<string, string> = {
  bedroom: 'Phòng ngủ',
  bathroom: 'Phòng tắm',
  kitchen: 'Nhà bếp',
  living: 'Phòng khách',
  tea: 'Quán nước',
  restaurant: 'Nhà hàng',
  store: 'Cửa hàng',
  cafe: 'Quán cà phê',
  market: 'Siêu thị',
  street: 'Đường phố',
};
const npcs: Record<string, number> = {
  王店长: 1,
  小李: 2,
  张阿姨: 3,
  陈师傅: 4,
  刘老板: 5,
  林先生: 6,
  陈女士: 5,
  李先生: 2,
  店员: 2,
  服务员: 2,
};
const tile = (i: number, cols: number, rows: number) => ({
  backgroundPosition:
    ((i % cols) * 100) / (cols - 1) + '% ' + (Math.floor(i / cols) * 100) / (rows - 1) + '%',
});
function Character({ index }: { index: number }) {
  return <i className={css.neighbor} data-actor={index} style={tile(index, 4, 2)} />;
}
export function Product({ name }: { name: string }) {
  const dish =
    name === '珍珠奶茶'
      ? 14
      : name === '拿铁'
        ? 15
        : name === '小美的牛肉面'
          ? 11
          : name === '煎鸡蛋和炒青菜'
            ? 4
            : dishes.slice(0, 14).findIndex((d) => d[1].split('|')[0] === name);
  if (dish >= 0) return <i className={css.dish} style={tile(dish, 4, 4)} />;
  const fruit = fruits.find((f) => f.text === name);
  if (fruit) return <i className={css.fruit} style={tile(fruit.tile, 3, 2)} />;
  const index = goods[name]?.tile;
  if (index < 16) return <i className={css.goods} style={tile(index, 4, 4)} />;
  const art = artFor(name);
  return art ? <i className={css.goodItem} style={tile(actions[art].tile, 4, 4)} /> : <Pack name={name} />;
}
function activityPose(s: Step, success: boolean) {
  const { id, answer } = s;
  if (id === 'stretch' && success) return 0;
  if (id === 'comb' && success) return 1;
  if (id === 'hands' && success) return 2;
  if (s.room !== 'cafe' && s.room !== 'store') return;
  if (id.startsWith('brew')) {
    if (!success) return 8;
    if (answer.includes('递给')) return 11;
    if (answer.includes('浓缩') || answer.includes('糖浆')) return 10;
    return answer === '拿杯子' ? 8 : 9;
  }
  if (s.customer) return success && s.ticket?.last ? 11 : 7;
  if (id === 'serve') return 11;
  if (
    ['order', 'ice', 'sugar', 'cups', 'manage', 'total', 'till', 'refund', 'assign', 'customer'].includes(id)
  )
    return 7;
  if (s.room === 'cafe' && id !== 'greet' && id !== 'finish') return 4;
}
const pos = (x: number, y: number) => ({ left: x + '%', top: y + '%' });
export function MapView({ g, dest, go }: { g: Game; dest?: string; go?: (key: string) => void }) {
  return (
    <div className={css.map}>
      <svg viewBox="0 0 600 400" aria-hidden="true" className={css.roads}>
        <defs>
          <pattern id="grove" width="74" height="56" patternUnits="userSpaceOnUse">
            <path d="M36 4h8v6h6v7h5v9h-4v7h-7v8h-7v-8H26v-6h-4V16h6V9h8z" fill="#77ac6b" />
            <path d="M29 14h5V9h9v6h5v8H29z" fill="#a0cb71" />
            <path d="M4 43h4v-4h4v4h4v4H4z" fill="#fff1aa" />
          </pattern>
        </defs>
        <rect width="600" height="400" fill="url(#grove)" />
        {[
          ['#eec98b', 55],
          ['#f8e5b5', 49],
          ['#548f81', 41],
          ['#817c73', 33],
          ['#fff8c8', 2],
        ].map(([color, width]) => (
          <path
            key={color}
            d="M0 92H600M0 220H600M0 348H600M84 92V400M300 0V400M516 0V348"
            fill="none"
            stroke={String(color)}
            strokeWidth={width}
            strokeDasharray={width === 2 ? '11 9' : undefined}
          />
        ))}
        <circle cx="300" cy="220" r="31" fill="#99bc65" stroke="#817c73" strokeWidth="19" />
        <path
          d="M232 206v28m7-28v28m7-28v28m7-28v28M450 78v28m7-28v28m7-28v28m7-28v28"
          stroke="#fff3dc"
          strokeWidth="4"
        />
      </svg>
      <span className={css.pedestrian}>
        <Character index={3} />
      </span>
      {Object.entries(locations).map(([id, [x, y, , min]]) => {
        const here = id === g.at,
          locked = level(g) < Math.max(min, 2) && !here;
        return (
          <button
            type="button"
            className={css.sign}
            key={id}
            style={pos(x, y)}
            data-active={dest === id}
            data-here={here}
            data-locked={locked}
            disabled={!go || here || locked}
            onClick={() => go?.(id)}
          >
            <strong lang="zh-CN">{id === 'store' && g.career === 6 ? '我的店' : place(id).text}</strong>
            <small>
              {locked
                ? 'Cấp ' + min
                : here
                  ? 'Bạn ở đây'
                  : id === 'store' && g.career === 6
                    ? 'Quán của tôi'
                    : place(id).vi}
            </small>
          </button>
        );
      })}
      <div className={css.marker} style={pos(locations[g.at][0], locations[g.at][1])}>
        {g.route?.mode === 'bike' ? <Character index={0} /> : <div className={ride.walkCycle} />}
      </div>
    </div>
  );
}

function Street({ g, moving }: { g: Game; moving: boolean }) {
  const id = g.queue[0]?.id;
  const mode = g.route?.mode || (id === 'park' || id === 'lock-bike' ? 'bike' : 'walk');
  const signal = id === 'red' || id === 'crossing' || id === 'green';
  const green = id === 'green';
  const bus = mode === 'bus';
  return (
    <div className={css.street} data-moving={moving} data-mode={mode}>
      {bus ? (
        <div className={css.city} />
      ) : (
        <>
          <div className={css.skyline} />
          <svg viewBox="0 0 600 400" className={css.roads} aria-hidden="true">
            <path d="M0 153h600v247H0Z" fill="#e6bf92" />
            <path
              d="M0 257h600M0 209h600M0 331h600M224 153 21 400M244 153 76 400M376 153l203 247M356 153l168 247"
              stroke="#c39778"
              strokeWidth="2"
            />
            <path d="M262 153h76l129 247H133Z" fill="#7a7679" stroke="#fff2d2" strokeWidth="6" />
            <path d="M273 155 167 400M327 155 433 400" stroke="#f9d891" strokeWidth="3" />
            <path
              className={css.lane}
              d="M300 157V400"
              stroke="#f6e7cd"
              strokeWidth="4"
              strokeDasharray="18 16"
            />
            {signal && (
              <g stroke="#fff9dd" strokeWidth="10">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <path key={i} d={'M' + (242 + i * 19) + ' 204l' + (i - 3) * 3 + ' 26'} />
                ))}
              </g>
            )}
          </svg>
          <div className={css.fronts}>
            {['面包店', '水果店'].map((name, i) => (
              <div className={css.shopfront} key={name}>
                <b lang="zh-CN">{name}</b>
              </div>
            ))}
          </div>
        </>
      )}
      <div className={css.people}>
        {[3, 5, 2, 6].map((index, i) => (
          <div key={index} className={css.passer} style={{ animationDelay: -(bus ? i * 5 : i * 2.6) + 's' }}>
            <Character index={index} />
          </div>
        ))}
      </div>
      {signal && (
        <div className={css.traffic} data-green={green} role="img" aria-label={green ? 'Đèn xanh' : 'Đèn đỏ'}>
          <i />
          <i />
          <b lang="zh-CN">{green ? '绿灯' : '红灯'}</b>
        </div>
      )}
      <div className={css.vehicle}>
        {bus ? (
          <div className={css.bus}>
            {[3, 6, 5, 2].map((index, i) => (
              <div className={css.passenger} key={index} style={{ left: 6.3 + 16 * i + '%' }}>
                {i === 3 && g.route?.boarded ? (
                  <div className={css.seatedHero} />
                ) : (
                  <Character index={index} />
                )}
              </div>
            ))}
            <span lang="zh-CN">{101 + (g.route?.line || 0)} 路</span>
          </div>
        ) : mode === 'bike' ? (
          <Character index={0} />
        ) : (
          <div
            className={ride.walkCycle}
            style={{ '--play': moving ? 'running' : 'paused' } as CSSProperties}
          />
        )}
      </div>
      {bus && !g.route?.boarded && (
        <div className={css.boarding}>
          <div className={ride.walkCycle} />
        </div>
      )}
    </div>
  );
}
type Props = {
  g: Game;
  intro?: boolean;
  success?: boolean;
  moving?: boolean;
  explore?: Place;
  onTap?: (p: Phrase) => void;
  busy?: boolean;
  chosen?: string;
};
const displays = ['西红柿', '鸡蛋', '油', '鸡翅', '可乐', '苹果', '牙膏'];
function Supermarket({ g, onTap, busy }: Props) {
  const s = g.queue[0];
  const entrance = s?.shelf === undefined || s.id.startsWith('aisle-');
  const choosingQty = s?.effect === 'cart';
  const section = s?.shelf ?? 0;
  const products = entrance
    ? sections
    : Object.values(goods)
        .filter((item) => item.section === section)
        .map((item) => item.name);
  const count = Object.values(g.cart).reduce((sum, n) => sum + n, 0);
  return (
    <div className={css.supermarket}>
      <div className={css.storeSign}>
        <strong>{entrance ? '生活超市 · Siêu thị' : sections[section].replace('|', ' · ')}</strong>
        <span>
          Giỏ {count} · {money(cost(g.cart, g))}
        </span>
      </div>
      <div className={css.shelves} data-small={products.length <= 4} data-dense={products.length > 8}>
        {products.map((product, i) => {
          const [key, vi] = product.split('|');
          const p = s?.shelf !== undefined && s.choices.find((c) => c.text === key);
          return (
            <button
              type="button"
              key={key}
              disabled={busy || choosingQty || !p}
              data-focused={choosingQty && s.value === key}
              data-hint={!!p && !choosingQty && (g.attempt.hint || g.attempt.misses >= 2) && s.answer === key}
              title={vi}
              onClick={() => p && onTap?.(p)}
            >
              <Product name={entrance ? displays[i] : key} />
              <strong lang="zh-CN">{key}</strong>
              <small>{entrance ? vi : money(unitPrice(key, g))}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Scene({ g, intro, success, moving, explore, onTap, busy, chosen }: Props) {
  const s = g.queue[0];
  const phone = s?.effect === 'invite';
  const room =
    explore ||
    (!phone && s?.room) ||
    (
      {
        home: 'living',
        tea: 'tea',
        market: 'market',
        restaurant: 'restaurant',
        cafe: 'cafe',
        store: 'store',
      } as Record<string, Place>
    )[g.at] ||
    'street';
  const art: Action = intro ? 'wake' : explore || phone ? 'work' : s?.art || 'work';
  const speaker = s?.speaker.split(' ')[0] || '';
  const npc = npcs[s?.customer ? customerName(s.customer) : speaker];
  const objects = explore
    ? rooms[explore]
    : s?.type === 'object' && (s.spots || s.id === 'find' || s.id.startsWith('tool-'))
      ? rooms[room]
      : undefined;
  const station = !intro && !explore && s ? stationFor(s) : undefined;
  const prompt = s?.prompt || actions[art];
  const moment: Moment = {
    place: intro ? 'bedroom' : room === 'street' ? 'living' : room,
    action: art,
    time: clock(g.time),
    prompt,
    result: prompt,
    alternatives: ['eat', 'chat', 'wash'],
    clue: '',
  };
  return (
    <div
      className={css.scenery}
      data-night={!intro && g.time >= 1140}
      data-design={room === 'store' ? g.business.design : ''}
    >
      {!intro && !explore && room === 'market' ? (
        <Supermarket g={g} onTap={onTap} busy={busy} />
      ) : !intro && room === 'street' ? (
        g.route || s?.room === 'street' ? (
          <Street g={g} moving={!!moving} />
        ) : (
          <MapView g={g} />
        )
      ) : (
        <World
          moment={moment}
          campaign
          counter={!!s?.customer && !intro && !explore}
          backdrop={
            !intro &&
            room === 'bathroom' && (
              <Bathroom g={g} onTap={onTap} explore={!!explore} success={success} busy={busy} />
            )
          }
          station={
            explore ? (
              <></>
            ) : (
              station && <Station g={g} kind={station} active={!!success} chosen={chosen} Product={Product} />
            )
          }
          activity={explore ? 'explore' : s?.id}
          taskPose={!intro && !explore && s ? activityPose(s, !!success) : undefined}
          preview
          intro={!!intro}
          asleep={!!intro || (art === 'wake' && !success)}
          success={!!success}
          mistakes={g.attempt.misses}
          travelling={false}
          stand={
            !intro && (
              <>
                {npc !== undefined && !explore && (
                  <div className={css.npc} data-guest={!!s?.customer}>
                    <Character index={npc} />
                  </div>
                )}
                {s?.customer && !explore && (
                  <div className={css.guestTag}>
                    <b>
                      Khách {s.customer}/{g.today.service.guests}
                    </b>
                    <span>{s.effect === 'complaint' ? 'Phàn nàn' : customerName(s.customer)}</span>
                  </div>
                )}
                {room === 'kitchen' && s?.art === 'cook' && g.prepared.length > 0 && (
                  <div className={css.prepared} lang="zh-CN">
                    {g.prepared.slice(-3).join(' · ')}
                  </div>
                )}
                {room !== 'bathroom' &&
                  objects?.map((x, i) => {
                    const p = word(x);
                    if (!explore && !s.choices.some((c) => c.text === p.text)) return null;
                    const [left, top] = spot[room][i];
                    return (
                      <button
                        type="button"
                        className={css.spot}
                        key={p.text}
                        style={pos(left, top)}
                        disabled={busy}
                        data-hint={
                          !explore && (g.attempt.hint || g.attempt.misses >= 2) && s.answer === p.text
                        }
                        onClick={() => onTap?.(p)}
                        title={p.vi}
                        aria-label={p.text + ' · ' + p.vi}
                        lang="zh-CN"
                      >
                        {((explore && ['living', 'kitchen'].includes(room)) || (!explore && s.spots)) && (
                          <Pack name={p.text} />
                        )}
                        {(explore || !s.spots) && p.text}
                      </button>
                    );
                  })}
              </>
            )
          }
        />
      )}
      {!intro && g.weather === 1 && room === 'street' && <div className={css.rain} />}
    </div>
  );
}
