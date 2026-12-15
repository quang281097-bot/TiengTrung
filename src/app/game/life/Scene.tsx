import { type CSSProperties } from 'react';
import { actions, type Action, type Moment, type Phrase, type Place } from '../story';
import World from '../World';
import ride from '../BusRide.module.css';
import { fruits } from '../shopping';
import { rooms } from './home';
import { dishes, goods } from './kitchen';
import { artFor, clock, level, word, type Game, type Step } from './model';
import { locations, place } from './travel';
import css from './Campaign.module.css';

const spot: Record<string, number[][]> = {
  bedroom: [
    [37, 62],
    [16, 50],
    [31, 55],
    [9, 42],
    [69, 23],
    [81, 26],
    [92, 39],
    [49, 85],
    [5, 47],
  ],
  bathroom: [
    [61, 39],
    [69, 36],
    [43, 53],
    [63, 21],
    [66, 54],
    [76, 46],
    [35, 40],
    [83, 58],
  ],
  kitchen: [
    [95, 46],
    [71, 41],
    [22, 47],
    [30, 56],
    [17, 51],
    [38, 45],
    [66, 25],
    [57, 42],
    [74, 62],
    [45, 48],
  ],
  living: [
    [27, 53],
    [88, 40],
    [33, 70],
    [65, 52],
    [38, 63],
    [52, 65],
    [94, 70],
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
  店员: 2,
  服务员: 2,
};
const tile = (i: number, cols: number, rows: number) => ({
  backgroundPosition:
    ((i % cols) * 100) / (cols - 1) + '% ' + (Math.floor(i / cols) * 100) / (rows - 1) + '%',
});
function Character({ index }: { index: number }) {
  return <i className={css.neighbor} style={tile(index, 4, 2)} />;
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
  return art ? <i className={css.goodItem} style={tile(actions[art].tile, 4, 4)} /> : null;
}
function activityPose(s: Step, success: boolean) {
  const { id, answer } = s;
  if (id === 'stretch' && success) return 0;
  if (id === 'comb' && success) return 1;
  if (id === 'hands' && success) return 2;
  if (id === 'chore' && success && ['扫地', '拖地', '收拾房间'].includes(answer)) return 3;
  if (s.room !== 'cafe' && s.room !== 'store') return;
  if (id.startsWith('brew')) {
    if (!success) return 8;
    if (answer.includes('递给')) return 11;
    if (answer.includes('浓缩') || answer.includes('糖浆')) return 10;
    return answer === '拿杯子' ? 8 : 9;
  }
  if (success && answer === '擦桌子') return 5;
  if (success && answer === '洗杯子') return 6;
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
        <rect x="189" y="149" width="22" height="48" rx="5" fill="#45372e" />
        <circle cx="200" cy="161" r="7" fill="#ff7956" />
        <circle cx="200" cy="183" r="7" fill="#72c88c" />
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
  const mode = g.route?.mode || 'walk';
  return (
    <div className={css.street} data-moving={moving} data-mode={mode}>
      <div
        className={css.city}
        style={{
          backgroundImage: 'url(/game/' + (g.route?.dest === 'market' ? 'market-street' : 'city') + '.webp)',
        }}
      />
      <div className={css.vehicle}>
        {mode === 'bus' ? (
          <div className={css.bus}>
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
      {mode === 'bus' && !g.route?.boarded && (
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
};
export function Scene({ g, intro, success, moving, explore, onTap }: Props) {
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
  const npc = npcs[speaker];
  const objects = explore
    ? rooms[explore]
    : s?.type === 'object' && (s.id === 'find' || s.id.startsWith('tool-'))
      ? rooms[room]
      : undefined;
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
        moving || g.route?.mode === 'bus' ? (
          <Street g={g} moving={!!moving} />
        ) : (
          <MapView g={g} dest={g.route?.dest} />
        )
      ) : (
        <World
          moment={moment}
          campaign
          activity={s?.id}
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
                  <div className={css.npc}>
                    <Character index={npc} />
                  </div>
                )}
                {room === 'kitchen' && g.recipe && s?.art === 'eat' && (
                  <div className={css.plated}>
                    <Product name={g.recipe} />
                  </div>
                )}
                {room === 'kitchen' && s?.art === 'cook' && g.prepared.length > 0 && (
                  <div className={css.prepared} lang="zh-CN">
                    {g.prepared.slice(-3).join(' · ')}
                  </div>
                )}
                {objects?.map((x, i) => {
                  const p = word(x);
                  if (!explore && !s.choices.some((c) => c.text === p.text)) return null;
                  const [left, top] = spot[room][i];
                  return (
                    <button
                      type="button"
                      className={css.spot}
                      key={p.text}
                      style={pos(left, top)}
                      onClick={() => onTap?.(p)}
                      title={p.vi}
                      lang="zh-CN"
                    >
                      {p.text}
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
