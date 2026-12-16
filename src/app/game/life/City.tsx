import { memo, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../story';
import { cityArea, crossings, doors, nearby } from './cityMotion';
import { cityCommands } from '../thanh-pho-dodo/cityGame';
import { clock, level, money, word, type Game } from './model';
import { locations, place } from './travel';
import { useMapWalk } from './useMapWalk';
import { WalkView, perc } from './WalkView';
import { total } from './wallet';
import c from './City.module.css';

const sites = Object.keys(doors);
const locals: [number, number, number, string][] = [
  [389, 307, 3, '早上好！|Chào buổi sáng!'],
  [633, 288, 2, '超市在这儿。|Siêu thị ở đây.'],
  [1155, 308, 5, '你想喝什么？|Bạn muốn uống gì?'],
  [182, 574, 6, '我在等公交车。|Tôi đang đợi xe buýt.'],
  [797, 555, 4, '这是喷泉。|Đây là đài phun nước.'],
  [1388, 595, 7, '欢迎来喝咖啡！|Mời bạn ghé uống cà phê!'],
  [606, 956, 5, '我们去公园吧！|Mình ra công viên nhé!'],
  [1180, 947, 1, '来吃碗面吧！|Ghé ăn một bát mì nhé!'],
];
const labels = Object.fromEntries(sites.map((k) => [k, place(k)]));
const ownShop = word('我的店|Quán của tôi');
const name = (key: string, owner: boolean) => (key === 'store' && owner ? ownShop : labels[key]);
const people = locals.map(([x, y, tile, text]) => ({ x, y, tile, phrase: word(text) }));

const CrossingSignals = memo(function CrossingSignals() {
  const [signal, setSignal] = useState(0);
  useEffect(() => {
    const tick = () => setSignal(Math.floor(Date.now() / 1000) % 12);
    tick();
    const timer = setInterval(tick, 200);
    return () => clearInterval(timer);
  }, []);
  const green = signal >= 5;
  return crossings.map((x) => (
    <div className={c.signal} key={x} data-green={green} style={{ left: x + 43 }}>
      <i />
      <i />
      <span>{green ? 12 - signal : 5 - signal}</span>
    </div>
  ));
});

const Blocks = memo(function Blocks({
  lv,
  owner,
  target,
  visit,
  talk,
}: {
  lv: number;
  owner: boolean;
  target?: string;
  visit: (id: string) => void;
  talk: (p: Phrase) => void;
}) {
  return (
    <>
      <i className={c.rider} aria-hidden />
      <i className={c.rider} aria-hidden />
      <i className={c.water} aria-hidden />
      {sites.map((k) => {
        const d = doors[k],
          label = name(k, owner),
          min = locations[k][3];
        return (
          <button
            type="button"
            key={k}
            className={c.building}
            aria-label={label.text + ' · ' + label.vi}
            data-selected={k === target}
            data-locked={min > lv}
            style={{ left: d.x, top: d.label }}
            onClick={() => visit(k)}
          >
            <span>
              <b lang="zh-CN">{label.text}</b>
              {label.vi}
              {min > lv && (
                <small>
                  <Icon name="lock" size={11} /> Lv.{min}
                </small>
              )}
            </span>
          </button>
        );
      })}
      {people.map(({ x, y, tile, phrase }) => (
        <button
          key={x}
          className={c.npc}
          type="button"
          aria-label={'Trò chuyện · ' + phrase.text}
          style={{ left: x, top: y }}
          onClick={() => talk(phrase)}
        >
          <i
            style={{ backgroundPosition: ((tile % 4) * 100) / 3 + '% ' + Math.floor(tile / 4) * 100 + '%' }}
          />
          <span>•••</span>
        </button>
      ))}
    </>
  );
});

type Props = {
  g: Game;
  initial?: string;
  paused: boolean;
  muted: boolean;
  toggle: () => void;
  say: (p: Phrase) => void;
  send: (key: string) => void;
  close: (entering: boolean) => void;
  menu: () => void;
  warnings: ReactNode;
};
export function City({ g, initial, paused, muted, toggle, say, send, close, menu, warnings }: Props) {
  const map = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(initial || '');
  const [phrase, setPhrase] = useState<Phrase>();
  const [guided, setGuided] = useState(false);
  const [visited, setVisited] = useState(false);
  const walk = useMapWalk(doors[g.at], paused, cityArea);
  const { p, walking, route, go, stop } = walk;
  const lv = level(g);
  const owner = g.career === 6;
  const here = nearby(p);
  const goal = route.at(-1);
  const target = goal && nearby(goal);
  const talking = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(talking.current), []);
  useEffect(() => {
    if (initial && !map.current?.open) map.current?.showModal();
  }, [initial]);
  useEffect(() => {
    if (walking) setVisited(true);
  }, [walking]);
  function overview() {
    stop();
    setGuided(false);
    setSelected(target || '');
    map.current?.showModal();
  }
  const speak = useCallback(
    (line: Phrase) => {
      setPhrase(line);
      clearTimeout(talking.current);
      talking.current = setTimeout(() => setPhrase(undefined), 3800);
      if (!muted) say(line);
    },
    [muted, say],
  );
  const travel = useCallback(
    (key: string) => {
      map.current?.close();
      setPhrase(undefined);
      go(doors[key]);
    },
    [go],
  );
  function enter() {
    if (!here || walking || paused) return;
    if (here === g.at) {
      close(true);
      return;
    }
    if (lv < locations[here][3]) {
      speak(word('还没开放。|Mở ở cấp ' + locations[here][3] + '.'));
      return;
    }
    send(['enter', here, p.x, p.y].join(':'));
  }
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (paused || map.current?.open || event.ctrlKey || event.altKey || event.metaKey || event.repeat)
        return;
      const key = event.key.toLowerCase();
      if (key === 'e') enter();
      if (key === 'm') overview();
      if (key === 'escape') {
        stop();
        setPhrase(undefined);
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  });
  const options = selected && guided ? cityCommands(g).filter((cmd) => cmd.key.startsWith(selected + ':')) : [];
  const active = here && !walking && !goal ? here : undefined;
  const locked = active && lv < locations[active][3];
  return (
    <WalkView
      walk={walk}
      night={g.time >= 1140}
      weather={g.weather}
      paused={paused}
      overview={overview}
      walkTo={(point) => {
        setPhrase(undefined);
        go(point);
      }}
      scenery={
        <>
          <Blocks lv={lv} owner={owner} target={target} visit={travel} talk={speak} />
          <CrossingSignals />
        </>
      }
    >
      <header className={c.hud}>
        <button type="button" aria-label="Trở lại" onClick={() => close(false)}>
          <Icon name="arrow-left" />
        </button>
        <div className={c.profile}>
          <i />
          <div>
            <b>
              Tiểu Tuyết <small>Lv.{lv}</small>
            </b>
            <span>
              {money(total(g.wallet))} <strong>✦</strong> {g.energy}/100
            </span>
          </div>
        </div>
        <div className={c.time}>
          <b>{clock(g.time)}</b>
          <small>Ngày {g.day}</small>
        </div>
        <button aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'} type="button" onClick={toggle}>
          <Icon name={muted ? 'muted' : 'volume'} />
        </button>
        <button aria-label="Về menu" type="button" onClick={menu}>
          <Icon name="menu" />
        </button>
      </header>
      {warnings && <div className={c.warnings}>{warnings}</div>}
      <div className={c.info} role="status">
        {phrase ? (
          <button type="button" onClick={() => say(phrase)}>
            <strong lang="zh-CN">{phrase.text}</strong> {phrase.pinyin}
            <br />
            {phrase.vi}
          </button>
        ) : target ? (
          <button type="button" onClick={stop}>
            Đang đến {name(target, owner).vi} <Icon name="x" size={15} />
          </button>
        ) : !visited && !walking && here === g.at ? (
          <span>
            Chạm đường hoặc dùng cần để đi <em>· WASD / ↑ ↓ ← →</em>
          </span>
        ) : null}
      </div>
      <nav className={c.actions} aria-label="Di chuyển trong thành phố">
        {active && (
          <button className={c.enter} type="button" onClick={enter}>
            <span lang="zh-CN">{name(active, owner).text}</span>
            <b>{locked ? 'Cấp ' + locations[active][3] : 'Vào ' + name(active, owner).vi}</b>
            <kbd>E</kbd>
          </button>
        )}
        <button type="button" onClick={overview}>
          <Icon name="target" />
          Địa điểm
        </button>
      </nav>
      <dialog ref={map} className={c.atlas} aria-label="Bản đồ thành phố">
        <header>
          <h2>Thành phố DoDo</h2>
          <button type="button" aria-label="Đóng bản đồ" onClick={() => map.current?.close()}>
            <Icon name="x" />
          </button>
        </header>
        <div className={c.overview}>
          {sites.map((k) => (
            <button
              type="button"
              key={k}
              style={perc({ x: doors[k].x, y: doors[k].label })}
              data-selected={selected === k}
              data-locked={lv < locations[k][3]}
              onClick={() => {
                setSelected(k);
                setGuided(false);
              }}
            >
              <strong lang="zh-CN">{name(k, owner).text}</strong>
              {name(k, owner).vi}
              {lv < locations[k][3] ? ' · ' + locations[k][3] : ''}
            </button>
          ))}
          <i style={perc(p)} />
        </div>
        {!selected ? (
          <p>Chọn địa điểm để đi bộ hoặc xem phương tiện.</p>
        ) : (
          <>
            <button type="button" className={c.word} onClick={() => say(name(selected, owner))}>
              <Icon name="volume" size={17} />
              <strong lang="zh-CN">{name(selected, owner).text}</strong>
              {name(selected, owner).pinyin} · {name(selected, owner).vi}
            </button>
            {lv < locations[selected][3] && (
              <p>Bạn có thể đi tới đây. Mở cửa ở cấp {locations[selected][3]}.</p>
            )}
            <div className={c.choices}>
              <button type="button" onClick={() => travel(selected)}>
                Đi tới đây
              </button>
              {selected !== g.at && lv >= Math.max(4, locations[selected][3]) && (
                <button type="button" onClick={() => setGuided(!guided)} aria-expanded={guided}>
                  Đi xe
                </button>
              )}
            </div>
            {guided && (
              <>
                <p>Từ {name(g.at, owner).vi} đến {name(selected, owner).vi}</p>
                <div className={c.choices}>
                  {options.map((opt) => (
                    <button
                      type="button"
                      disabled={!!opt.disabled}
                      key={opt.key}
                      onClick={() => send(opt.key)}
                    >
                      {opt.label}
                      <small>{opt.disabled || opt.note}</small>
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </dialog>
    </WalkView>
  );
}
