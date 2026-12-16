import lane from './Street.module.css';
import { actions, type Action, type Moment, type Phrase, type Place } from '../story';
import World from '../World';
import ride from '../BusRide.module.css';
import { fruits } from '../shopping';
import { rooms } from './home';
import { dishes, goods } from './kitchen';
import { artFor, clock, level, money, word, type Game, type Step } from './model';
import { customerName } from './counter';
import { Bathroom } from './Bathroom';
import { Station, stationFor } from './Station';
import { Pack } from './Pack';
import { locations, place } from './travel';
import { doors, town } from './cityMotion';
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
  if (goods[name]?.extra >= 0) return <i className={css.extraGoods} style={tile(goods[name].extra, 4, 4)} />;
  if (goods[name]?.pantry >= 0) return <i className={css.pantry} style={tile(goods[name].pantry, 5, 4)} />;
  const art = artFor(name);
  return art ? <i className={css.goodItem} style={tile(actions[art].tile, 4, 4)} /> : <Pack name={name} />;
}
function activityPose(s: Step, success: boolean, career: number) {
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
  if (s.customer) {
    const needsBrewing = career >= 3 && s.drink;
    return success && s.ticket?.last && !needsBrewing ? 11 : 7;
  }
  if (id === 'serve') return 11;
  if (
    ['order', 'ice', 'sugar', 'cups', 'manage', 'total', 'till', 'refund', 'assign', 'customer'].includes(id)
  )
    return 7;
  if (s.room === 'cafe' && id !== 'greet' && id !== 'finish') return 4;
}
const pos = (x: number, y: number) => ({ left: x + '%', top: y + '%' });
export function MapView({ g, dest, go }: { g: Game; dest?: string; go?: (key: string) => void }) {
  const point = doors[g.at];
  return (
    <div className={css.map}>
      {Object.entries(doors).map(([id, door]) => {
        const here = id === g.at;
        const min = locations[id][3];
        const locked = level(g) < min && !here;
        const owned = id === 'store' && g.career === 6;
        const label = place(id);
        return (
          <button
            type="button"
            disabled={!go || here || locked}
            onClick={() => go?.(id)}
            className={css.sign}
            key={id}
            style={pos(100 * door.x / town.width, 100 * door.label / town.height)}
            data-active={dest === id}
            data-here={here}
            data-locked={locked}
          >
            <strong lang="zh-CN">{owned ? '我的店' : label.text}</strong>
            <small>{locked ? 'Cấp ' + min : here ? 'Bạn ở đây' : owned ? 'Quán của tôi' : label.vi}</small>
          </button>
        );
      })}
      <div className={css.marker} style={pos(100 * point.x / town.width, 100 * point.y / town.height)}>
        {g.route?.mode === 'bike' ? <Character index={0} /> : <div className={ride.walkCycle} />}
      </div>
    </div>
  );
}

const streets = {
  lane: { label: 'Phố đi bộ giữa tiệm bánh và cửa hàng trái cây', people: [2, 3, 6, 5] },
  crossing: { label: 'Vạch qua đường trước tiệm hoa và hiệu sách', people: [3, 5, 6] },
  shops: { label: 'Vỉa hè giữa tiệm hoa và hiệu sách', people: [3, 5, 6] },
  corner: { label: 'Góc phố có quán nước và quán cà phê', people: [5, 7, 2] },
};

function Street({ g, moving, chosen }: { g: Game; moving: boolean; chosen?: string }) {
  if (g.route?.mode === 'bus') return <BusStreet g={g} moving={moving} />;
  const id = g.queue[0]?.id;
  const bike = g.route?.mode === 'bike' || id === 'park' || id === 'lock-bike';
  const signal = id === 'red' || id === 'crossing' || id === 'green';
  const green = id === 'green';
  const going = moving && (!signal || green);
  const place = signal
    ? 'crossing'
    : g.at === 'market'
      ? 'shops'
      : ['cafe', 'tea', 'road'].includes(g.at)
        ? 'corner'
        : 'lane';
  const direction = green
    ? 'cross'
    : chosen === '向右转'
      ? 'right'
      : chosen === '向左转'
        ? 'left'
        : chosen === '掉头'
          ? 'back'
          : 'ahead';
  return (
    <div className={lane.scene} data-place={place}>
      <div className={lane.backdrop} role="img" aria-label={streets[place].label} />
      <div className={lane.crowd} aria-hidden>
        {streets[place].people.map((index) => (
          <div key={index} className={lane.local}>
            <Character index={index} />
          </div>
        ))}
      </div>
      {signal && (
        <div className={lane.signal} data-green={green} role="img" aria-label={green ? 'Đèn xanh' : 'Đèn đỏ'}>
          <div className={lane.light}>
            <svg viewBox="0 0 32 32" aria-hidden>
              <circle cx="16" cy="6" r="3.2" />
              <path d="M10 18v-5q0-2 2-2h8q2 0 2 2v5m-6-6v7m-2 0v9m4-9v9" />
            </svg>
            <svg viewBox="0 0 32 32" aria-hidden>
              <circle cx="19" cy="5" r="3.1" />
              <path d="M7 16l4-5 7-1 4 5h4m-8-5-4 9-7 8m7-8 6 2 2 7" />
            </svg>
          </div>
          <b lang="zh-CN">{green ? '绿灯' : '红灯'}</b>
        </div>
      )}
      <div
        className={lane.traveler}
        data-bike={bike}
        data-moving={going}
        data-direction={direction}
        role="img"
        aria-label={bike ? 'Tiểu Tuyết đi xe đạp' : 'Tiểu Tuyết đi bộ'}
      >
        {bike ? <Character index={0} /> : <div className={lane.hero} />}
      </div>
      {g.weather !== 1 && (
        <div className={lane.petals} aria-hidden>
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
    </div>
  );
}

function BusStreet({ g, moving }: { g: Game; moving: boolean }) {
  return (
    <div className={css.street} data-moving={moving}>
      <div className={css.city} />
      <div className={css.people}>
        {[3, 5, 2, 6].map((index, i) => (
          <div key={index} className={css.passer} style={{ animationDelay: -i * 5 + 's' }}>
            <Character index={index} />
          </div>
        ))}
      </div>
      <div className={css.vehicle}>
        <div className={css.bus}>
          {[3, 6, 5, 2].map((index, i) => (
            <div className={css.passenger} key={index} style={{ left: 6.3 + 16 * i + '%' }}>
              {i === 3 && g.route?.boarded ? <div className={css.seatedHero} /> : <Character index={index} />}
            </div>
          ))}
          <span lang="zh-CN">{101 + (g.route?.line || 0)} 路</span>
        </div>
      </div>
      {!g.route?.boarded && (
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
      {!intro && room === 'street' ? (
        s?.showMap && !moving ? (
          <MapView g={g} dest={g.route?.dest} />
        ) : g.route || s?.room === 'street' ? (
          <Street g={g} moving={!!moving} chosen={chosen} />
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
          taskPose={!intro && !explore && s ? activityPose(s, !!success, g.career) : undefined}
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
