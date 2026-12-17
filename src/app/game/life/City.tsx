import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../story';
import { cityArea, districtAt, districts, doors, inDistrict, links, nearby, signals, sites, venues } from '../thanh-pho-dodo/districts';
import { VenueVisit } from '../thanh-pho-dodo/VenueVisit';
import { lesson, visitXp } from '../thanh-pho-dodo/visits';
import { cityCommands } from '../thanh-pho-dodo/cityGame';
import { QuestBoard, QuestGiver, QuestTracker } from '../thanh-pho-dodo/DodoBoard';
import { meetingPoint, nearDodo, people, quest, questIds } from '../thanh-pho-dodo/quests';
import { spritePosition, type Resident } from '../thanh-pho-dodo/residents';
import { clock, level, levels, money, word, type Game } from './model';
import { locations, place } from './travel';
import { useMapWalk } from './useMapWalk';
import { WalkView, perc } from './WalkView';
import { total } from './wallet';
import c from './City.module.css';

const labels = Object.fromEntries(sites.map(k => [k, venues[k] ? word(venues[k].name) : place(k)]));
const minimum = (id: string) => locations[id]?.[3] ?? 1;
const districtSites = districts.map((_, i) => sites.filter(key => districtAt(doors[key]) === i));
const ownShop = word('我的店|Quán của tôi');
const name = (key: string, owner: boolean) => (key === 'store' && owner ? ownShop : labels[key]);

const CrossingSignals = memo(function CrossingSignals() {
  const [signal, setSignal] = useState(0);
  const traffic = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tick = () => setSignal(Math.floor(Date.now() / 1000) % 12);
    tick();
    // Buses clear both crossings while the pedestrian lights are red.
    for (const bus of traffic.current!.getAnimations({ subtree: true })) {
      bus.currentTime = Date.now() % 24000;
    }
    const timer = setInterval(tick, 200);
    return () => clearInterval(timer);
  }, []);
  const green = signal >= 5;
  return <>
    <div ref={traffic} className={c.traffic} aria-hidden><i /><i /></div>
    {signals.map(({ x, y }) => (
      <div className={c.signal} key={x + '-' + y} data-green={green} style={{ left: x + 43, top: y }}>
        <i />
        <i />
        <span>{green ? 12 - signal : 5 - signal}</span>
      </div>
    ))}
  </>;
});

const Blocks = memo(function Blocks({
  day,
  lv,
  owner,
  target,
  visit,
  talk,
  goals,
  completed,
}: {
  day: number;
  lv: number;
  owner: boolean;
  target?: string;
  visit: (id: string) => void;
  talk: (person: Resident) => void;
  goals: string[];
  completed: string[];
}) {
  return (
    <>
      {links.map(([left, top, right, bottom]) => (
        <i className={c.lane} key={top} aria-hidden
          style={{ left, top: top - 10, width: right - left, height: bottom - top + 17 }} />
      ))}
      {[254, 896, 1278, 1920].map((top, i) => (
        <i key={top} className={c.rider} aria-hidden style={{
          top, animationDelay: -(i * 6) + 's',
          backgroundPosition: spritePosition([0, 44, 45, 46, 47][(i + day) % 5]),
        }} />
      ))}
      <i className={c.water} aria-hidden />
      {sites.map((k) => {
        const d = doors[k],
          label = name(k, owner),
          min = minimum(k);
        return (
          <button
            type="button"
            key={k}
            className={c.building}
            aria-label={label.text + ' · ' + label.vi}
            data-selected={k === target}
            data-locked={min > lv}
            data-done={completed.includes(k)}
            style={{ left: d.x, top: d.label }}
            onClick={() => visit(k)}
          >
            <span>
              <b lang="zh-CN">{goals.includes(k) ? '★ ' : completed.includes(k) ? '✓ ' : ''}{label.text}</b>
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
      {people.map(person => (
        <button
          key={person.x}
          className={c.npc}
          type="button"
          aria-label={'Trò chuyện · ' + person.name.vi + ' · ' + person.lines[0].text}
          title={person.name.text + ' · ' + person.name.vi}
          style={{ left: person.x, top: person.y }}
          onClick={() => talk(person)}
        >
          <i style={{ backgroundPosition: spritePosition(person.tile), animationDelay: -(person.tile % 9) * 0.32 + 's' }} />
          <span data-goal={goals.includes(String(person.x))}>{goals.includes(String(person.x)) ? '★' : '•••'}</span>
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
  const [zone, setZone] = useState(0);
  const [venue, setVenue] = useState('');
  const [phrase, setPhrase] = useState<{ line: Phrase; speaker?: Resident }>();
  const speaker = phrase?.speaker;
  const nextLine = useRef(new Map<number, number>());
  const [guided, setGuided] = useState(false);
  const [visited, setVisited] = useState(false);
  const [board, setBoard] = useState<'talk' | 'log'>();
  const [meeting, setMeeting] = useState(false);
  const quests = useMemo(() => questIds.map(id => quest(g, id)), [g]);
  const goals = useMemo(() => quests.filter(q => q.id !== 'items' && q.status === 'active')
    .flatMap(q => q.targets.filter(t => !t.done).map(t => t.key)), [quests]);
  const completed = useMemo(() => Object.keys(venues).filter(id => visitXp(g, id)), [g]);
  const walk = useMapWalk(doors[g.at], paused || !!venue, cityArea);
  const { p, walking, route, go, stop } = walk;
  const currentZone = districtAt(p);
  const lv = level(g);
  const owner = g.career === 6;
  const byDodo = nearDodo(p);
  const here = byDodo ? undefined : nearby(p);
  const goal = route.at(-1);
  const target = goal && !meeting ? nearby(goal) : undefined;
  const idle = !walking && !goal;
  const talking = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(talking.current), []);
  useEffect(() => {
    if (initial && !map.current?.open) map.current?.showModal();
  }, [initial]);
  useEffect(() => {
    if (walking) setVisited(true);
  }, [walking]);
  useEffect(() => {
    if (!meeting || !idle || paused) return;
    setMeeting(false);
    if (byDodo) setBoard('talk');
  }, [meeting, idle, paused, byDodo]);
  useEffect(() => {
    if (idle && here && goals.includes(here) && !paused) send('dodo:find:places:' + here);
  }, [idle, here, goals, paused, send]);
  function meet() {
    map.current?.close();
    setBoard(undefined);
    setPhrase(undefined);
    if (byDodo) {
      stop();
      setBoard('talk');
    } else {
      setMeeting(true);
      go(meetingPoint);
    }
  }
  function overview() {
    setMeeting(false);
    stop();
    setGuided(false);
    setZone(target ? districtAt(doors[target]) : currentZone);
    setSelected(target || '');
    map.current?.showModal();
  }
  const speak = useCallback(
    (line: Phrase, speaker?: Resident) => {
      setPhrase({ line, speaker });
      clearTimeout(talking.current);
      talking.current = setTimeout(() => setPhrase(undefined), speaker ? 9000 : 3800);
      if (!muted) say(line);
    },
    [muted, say],
  );
  const travel = useCallback(
    (key: string) => {
      map.current?.close();
      setMeeting(false);
      setPhrase(undefined);
      go(doors[key]);
    },
    [go],
  );
  const talk = useCallback((person: Resident) => {
    const { x, lines } = person;
    const mission = goals.includes(String(x));
    if (mission) send('dodo:find:neighbors:' + x);
    const index = mission ? 0 : nextLine.current.get(x) ?? (g.day - 1) % lines.length;
    nextLine.current.set(x, (index + 1) % lines.length);
    speak(lines[index], person);
  }, [g.day, goals, send, speak]);
  function enter() {
    if (!here || walking || paused) return;
    if (venues[here]) {
      stop();
      setPhrase(undefined);
      if (!muted) say(lesson(here, g.day).prompt);
      setVenue(here);
      return;
    }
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
      if (paused || board || venue || map.current?.open || event.ctrlKey || event.altKey || event.metaKey || event.repeat)
        return;
      const key = event.key.toLowerCase();
      if (key === 'e' && idle) byDodo ? meet() : enter();
      if (key === 'm') overview();
      if (key === 'escape') {
        setMeeting(false);
        stop();
        setPhrase(undefined);
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  });
  const options = selected && guided ? cityCommands(g).filter((cmd) => cmd.key.startsWith(selected + ':')) : [];
  const active = here && !walking && !goal ? here : undefined;
  const locked = active && lv < minimum(active);
  return (
    <WalkView
      walk={walk}
      night={g.time >= 1140}
      weather={g.weather}
      paused={paused || !!board || !!venue}
      district={districts[currentZone].name}
      overview={overview}
      walkTo={(point) => {
        setMeeting(false);
        setPhrase(undefined);
        go(point);
      }}
      scenery={
        <>
          <Blocks day={g.day} lv={lv} owner={owner} target={target} visit={travel} talk={talk} goals={goals} completed={completed} />
          <QuestGiver quests={quests} meet={meet} />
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
      {venue && (
        <VenueVisit g={g} id={venue} name={labels[venue]} say={say} close={() => setVenue('')}
          answer={answer => send(['dodo', 'visit', venue, p.x, p.y, answer].join(':'))}
          next={() => {
            const local = districtSites[currentZone];
            const order = [...local.slice(local.indexOf(venue) + 1), ...local, ...Object.keys(venues)];
            const dest = order.find(key => !completed.includes(key));
            setVenue('');
            if (dest) travel(dest);
            else meet();
          }}
        />
      )}
      <QuestTracker quests={quests} open={() => {
        stop();
        setMeeting(false);
        setBoard(byDodo ? 'talk' : 'log');
      }} />
      {board && (
        <QuestBoard quests={quests} talking={board === 'talk'} say={say} meet={meet}
          close={() => setBoard(undefined)}
          act={(action, id) => send(['dodo', action, id, p.x, p.y].join(':'))}
          guide={(id, key) => {
            setBoard(undefined);
            if (id !== 'neighbors') travel(id === 'items' ? 'home' : key);
            else {
              const person = people.find(n => String(n.x) === key)!;
              go({ x: person.x - 34, y: person.y });
            }
          }}
        />
      )}
      <div className={c.info} role="status">
        {phrase ? (
          <div className={phrase.speaker ? c.conversation : undefined}>
            <button type="button" onClick={() => say(phrase.line)}>
              {speaker && <small>{speaker.name.text} · {speaker.name.vi} <Icon name="volume" size={15} /></small>}
              <strong lang="zh-CN">{phrase.line.text}</strong> {phrase.line.pinyin}
              <br />
              {phrase.line.vi}
            </button>
            {speaker && (
              <button type="button" aria-label="Câu tiếp theo" onClick={() => talk(speaker)}>
                <Icon name="chevron-right" size={20} />
              </button>
            )}
          </div>
        ) : meeting ? (
          <button type="button" onClick={() => { setMeeting(false); stop(); }}>
            Đang đến gặp Dodo <Icon name="x" size={15} />
          </button>
        ) : target ? (
          <button type="button" onClick={stop}>
            Đang đến {name(target, owner).vi} <Icon name="x" size={15} />
          </button>
        ) : !visited && !walking && here === 'home' && g.at === 'home' && !g.dodoQuests ? (
          <span>Chạm Dodo để nhận nhiệm vụ · Mở Địa điểm để khám phá 4 khu phố</span>
        ) : !visited && !walking && here === g.at ? (
          <span>
            Chạm đường hoặc dùng cần để đi <em>· WASD / ↑ ↓ ← →</em>
          </span>
        ) : null}
      </div>
      <nav className={c.actions} aria-label="Di chuyển trong thành phố">
        {byDodo && idle && (
          <button className={c.enter} type="button" onClick={meet}>
            <span lang="zh-CN">多多</span><b>Gặp Dodo</b><kbd>E</kbd>
          </button>
        )}
        {active && (
          <button className={c.enter} type="button" onClick={enter}>
            <span lang="zh-CN">{name(active, owner).text}</span>
            <b>{locked ? 'Cấp ' + minimum(active) : 'Vào ' + name(active, owner).vi}</b>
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
        <div className={c.districts} role="group" aria-label="Chọn khu phố">
          {districts.map((d, i) => (
            <button type="button" key={d.name} aria-pressed={zone === i}
              onClick={() => { setZone(i); setSelected(''); setGuided(false); }}>
              <span aria-hidden>{['↖', '↗', '↙', '↘'][i]}</span>{d.name}
            </button>
          ))}
        </div>
        <div className={c.overview} style={{ backgroundImage: 'url(' + districts[zone].image + ')' }}>
          {districtSites[zone].map((k) => (
            <button
              type="button"
              key={k}
              style={perc(inDistrict({ x: doors[k].x, y: doors[k].y - 140 }, zone))}
              data-selected={selected === k}
              data-locked={lv < minimum(k)}
              data-done={completed.includes(k)}
              onClick={() => {
                setSelected(k);
                setGuided(false);
              }}
            >
              <strong lang="zh-CN">{completed.includes(k) ? '✓ ' : goals.includes(k) ? '★ ' : ''}{name(k, owner).text}</strong>
              {name(k, owner).vi}
              {lv < minimum(k) ? ' · ' + minimum(k) : ''}
            </button>
          ))}
          {currentZone === zone && <i style={perc(inDistrict(p, zone))} />}
        </div>
        {!selected ? (
          <>
            <p>{zone === 0 ? 'Chọn địa điểm để đi bộ hoặc xem phương tiện.'
              : 'Hôm nay đã khám phá ' + districtSites[zone].filter(k => completed.includes(k)).length + '/9 · Chọn một điểm để đến.'}</p>
            <div className={c.choices}>
              <button type="button" onClick={meet}>Gặp Dodo · Trước cửa nhà</button>
            </div>
          </>
        ) : (
          <>
            <button type="button" className={c.word} onClick={() => say(name(selected, owner))}>
              <Icon name="volume" size={17} />
              <strong lang="zh-CN">{name(selected, owner).text}</strong>
              {name(selected, owner).pinyin} · {name(selected, owner).vi}
            </button>
            {venues[selected] && <p>{completed.includes(selected) ? '✓ Đã hoàn thành hôm nay' : 'Ghé thăm và luyện nghe để nhận XP.'}</p>}
            {lv < minimum(selected) && (
              <p>
                Bạn có thể đi tới đây. Cần thêm {(levels[locations[selected][3] - 1] - g.xp).toLocaleString('vi-VN')} XP
                {' '}để vào ở cấp {locations[selected][3]}.
              </p>
            )}
            <div className={c.choices}>
              <button type="button" onClick={() => travel(selected)}>
                Đi tới đây
              </button>
              {!venues[selected] && selected !== g.at && lv >= Math.max(4, minimum(selected)) && (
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
