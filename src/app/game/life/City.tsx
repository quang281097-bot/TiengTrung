import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { MusicControl } from '../MusicControl';
import type { Phrase } from '../gameWords';
import { DayPlan, shortShift } from '../thanh-pho-dodo/DayPlan';
import { foodLeft, hasCat } from '../thanh-pho-dodo/petCare';
import { DistrictArt, lots } from '../thanh-pho-dodo/DistrictArt';
import { PlazaArt } from '../thanh-pho-dodo/PlazaArt';
import { Snowfall } from '../thanh-pho-dodo/Snowfall';
import { catalog, currentScene, location, reached } from '../thanh-pho-dodo/cityLife';
import { crossingAhead, crossingFine, lightPhase, redEntry } from '../thanh-pho-dodo/crossings';
import { Phone, PhoneButton } from '../thanh-pho-dodo/Phone';
import { clamp, distance, mapPreview, type Point } from './walkMap';
import { block, cityArea, districtAt, districts, districtSites, doors, inDistrict, nearby, plaza, roads, signals, sites, venues } from '../thanh-pho-dodo/districts';
import { VenueVisit } from '../thanh-pho-dodo/VenueVisit';
import { lesson, visitXp } from '../thanh-pho-dodo/visits';
import { cityCommands } from '../thanh-pho-dodo/cityGame';
import { QuestBoard, QuestGiver, QuestTracker, type BoardTab } from '../thanh-pho-dodo/DodoBoard';
import { storyView } from '../thanh-pho-dodo/windowStory';
import { questions } from '../thanh-pho-dodo/storyPages';
import { meetingPoint, nearDodo, people, quest, questIds } from '../thanh-pho-dodo/quests';
import { personAt, spritePosition, townVisitors, type Resident } from '../thanh-pho-dodo/residents';
import { clock, level, levels, money, word, type Game, type QuestId } from './model';
import { locations, place, walkingMinutes } from './travel';
import { useMapWalk } from './useMapWalk';
import { MapMarkers, WalkView, perc } from './WalkView';
import { total } from './wallet';
import c from './City.module.css';

const labels = Object.fromEntries(sites.map(k => [k, venues[k] ? word(venues[k].name) : place(k)]));
const minimum = (id: string) => locations[id]?.[3] ?? 1;
const ownShop = word('我的店|Quán của tôi');
const name = (key: string, owner: boolean) => (key === 'store' && owner ? ownShop : labels[key]);

const tree = word('圣诞树|Cây thông Noel');
const fountain = word('喷泉|Đài phun nước');
const greeting = word('圣诞快乐！|Chúc mừng Giáng sinh!');
const square = word('广场|Quảng trường');
const wholeCity = -1;
const signalNow = () => Math.floor(Date.now() / 1000) % 12;
const stopAtRed = (from: Point, to: Point) => redEntry(from, to, signalNow());
type Waypoint = { at: string; phone?: string };

const Terrain = memo(function Terrain({ winter, belt = false }: { winter: boolean; belt?: boolean }) {
  const bounds = cityArea.bounds;
  return (
    <em className={c.terrain} aria-hidden>
      {!belt && [0, 2].map(zone => (
        <em key={zone} style={{ ...perc(districts[zone], bounds), width: '100%', height: '33.33334%' }}>
          <DistrictArt zone={zone} winter={winter} paired />
        </em>
      ))}
      <em style={{ left: 0, top: belt ? 0 : '33.33333%', width: '100%', height: belt ? '100%' : '33.33334%' }}>
        <PlazaArt winter={winter} atlas={belt} />
      </em>
    </em>
  );
});

const CrossingSignals = memo(function CrossingSignals({ signal }: { signal: number }) {
  const traffic = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Buses clear both crossings while the pedestrian lights are red.
    for (const bus of traffic.current!.getAnimations({ subtree: true })) {
      bus.currentTime = Date.now() % 24000;
    }
  }, []);
  return <>
    <div ref={traffic} className={c.traffic} aria-hidden>
      {roads.map(({ top, bottom }) => <i key={top} style={{ top: (top + bottom) / 2 - 72 }} />)}
    </div>
    {signals.map(({ x, y, delay }) => {
      const phase = lightPhase(signal, delay);
      return (
        <div className={c.signal} key={x + '-' + y} data-green={phase >= 5} style={{ left: x, top: y }}>
          <i />
          <i />
          <span>{phase >= 5 ? 12 - phase : 5 - phase}</span>
        </div>
      );
    })}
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
  const visitors = [...townVisitors.values()].filter(person => goals.includes(person.key));
  const present = visitors.length ? [
    ...people.filter(person => goals.includes(person.key) || !visitors.some(v => v.resident === person.key)),
    ...visitors,
  ] : people;
  return (
    <>
      {[530, 1876, 4630, 5952].map((top, i) => (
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
            style={{ left: d.x, top: lots[k].label }}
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
      {present.map(person => (
        <button
          key={person.key}
          className={c.npc}
          type="button"
          aria-label={'Trò chuyện · ' + person.name.vi + ' · ' + person.lines[0].text}
          title={person.name.text + ' · ' + person.name.vi}
          style={{ left: person.x, top: person.y }}
          onClick={() => talk(person)}
        >
          <i style={{ backgroundPosition: spritePosition(person.tile), animationDelay: -(person.tile % 9) * 0.32 + 's' }} />
          <span data-goal={goals.includes(person.key)}>{goals.includes(person.key) ? '★' : '•••'}</span>
        </button>
      ))}
    </>
  );
});

type Props = {
  winter: boolean;
  toggleWinter: () => void;
  g: Game;
  pin: 'story' | QuestId;
  setPin: (id: 'story' | QuestId) => void;
  initial?: string;
  paused: boolean;
  muted: boolean;
  toggle: () => void;
  say: (p: Phrase) => void;
  stopSpeech: () => void;
  send: (key: string) => void;
  close: (entering: boolean) => void;
  menu: () => void;
  warnings: ReactNode;
};
export function City({ winter, toggleWinter, g, pin, setPin, initial, paused, muted, toggle, say, stopSpeech, send, close, menu, warnings }: Props) {
  const map = useRef<HTMLDialogElement>(null);
  const agenda = useRef<HTMLDialogElement>(null);
  const [agendaOpen, setAgendaOpen] = useState(false);
  const [selected, setSelected] = useState(initial || '');
  const [zone, setZone] = useState(initial ? districtAt(doors[initial]) : wholeCity);
  const [mapOpen, setMapOpen] = useState(!!initial);
  const [venue, setVenue] = useState('');
  const [phrase, setPhrase] = useState<{ line: Phrase; speaker?: Resident }>();
  const speaker = phrase?.speaker;
  const nextLine = useRef(new Map<string, number>());
  const [guided, setGuided] = useState(false);
  const [visited, setVisited] = useState(false);
  const [board, setBoard] = useState<'talk' | 'log'>();
  const [phone, setPhone] = useState<string>();
  const [waypoint, setWaypoint] = useState<Waypoint>();
  const scene = useMemo(() => currentScene(g), [g]);
  const scenePerson = scene && personAt(scene.at);
  const [tab, selectTab] = useState<BoardTab>('story');
  const story = useMemo(() => storyView(g), [g]);
  const storyTarget = story.status === 'active' && !story.quiz ? story.next?.target : undefined;
  const storyVenue = story.status === 'active' && story.venue === venue;
  const quests = useMemo(() => questIds.map(id => quest(g, id)), [g]);
  const dailyGoals = useMemo(() => quests.filter(q =>
    (q.id === 'neighbors' || q.id === 'places' || q.id === 'shops') && q.status === 'active')
    .flatMap(q => q.targets.filter(t => !t.done).map(t => t.key)), [quests]);
  const goals = useMemo(() => [...dailyGoals, storyTarget ?? '', scenePerson?.key ?? scene?.at ?? ''],
    [storyTarget, dailyGoals, scenePerson, scene]);
  const completed = useMemo(() => Object.keys(venues).filter(id => visitXp(g, id)), [g]);
  const blocked = paused || agendaOpen || !!venue || !!board || phone !== undefined || mapOpen;
  const walk = useMapWalk(doors[g.at], blocked, cityArea, stopAtRed);
  const { p, walking, stop, go } = walk;
  const [walkTo, setWalkTo] = useState<Point>();
  // Only the explicit walk button starts a route, after the modal releases movement.
  useEffect(() => {
    if (walkTo && !blocked) {
      go(walkTo);
      setWalkTo(undefined);
    }
  }, [blocked, walkTo, go]);
  const [signal, setSignal] = useState(signalNow);
  const [ticketIndex, setTicketIndex] = useState<number>();
  const ticket = ticketIndex === undefined ? undefined : g.today.incidents[ticketIndex];
  const lastPoint = useRef(p);
  const crossing = crossingAhead(p);
  const wait = crossing ? Math.max(0, 5 - lightPhase(signal, crossing.delay)) : 0;
  useEffect(() => {
    const tick = () => setSignal(signalNow());
    const handle = window.setInterval(tick, 150);
    return () => window.clearInterval(handle);
  }, []);
  useEffect(() => {
    const from = lastPoint.current;
    lastPoint.current = p;
    // Read the phase at the crossing, including the first frame after a red light.
    const phase = signalNow();
    if (blocked || from === p || !redEntry(from, p, phase)) return;
    send(['dodo', 'cross', from.x, from.y, p.x, p.y, phase].join(':'));
    setTicketIndex(g.today.incidents.length);
  }, [p, blocked, send, g.today.incidents.length]);
  useEffect(() => {
    if (ticketIndex === undefined) return;
    const handle = window.setTimeout(() => setTicketIndex(undefined), 3600);
    return () => window.clearTimeout(handle);
  }, [ticketIndex]);
  const currentZone = districtAt(p);
  const lv = level(g);
  const owner = g.career === 6;
  const byDodo = nearDodo(p);
  const here = byDodo ? undefined : nearby(p);
  const landmark = winter ? tree : fountain;
  const destination = useMemo(() => {
    if (!waypoint) return;
    const { at } = waypoint;
    if (at === 'dodo') return { point: meetingPoint, label: 'Dodo · Trước cửa nhà' };
    const dest = location(at);
    return { point: dest.point, label: at === 'store' && owner ? ownShop.vi : dest.name.vi };
  }, [waypoint, owner]);
  const goalZone = destination && districtAt(destination.point);
  const preview = useMemo(() => mapOpen && destination ? mapPreview(cityArea, p, destination.point) : undefined,
    [mapOpen, p, destination]);
  const atDestination = waypoint && (waypoint.at === 'dodo' ? byDodo : reached(waypoint.at, p));
  const distanceToPlaza = distance(p, plaza);
  const idle = !walking && !walk.route.length;
  const shiftScene = catalog.get(g.dodoLife?.pin ?? '')?.shift;
  const atScene = !!scene && !shiftScene && reached(scene.at, p);
  const questShop = atScene && scene ? scenePerson?.shop ?? (doors[scene.at] ? scene.at : undefined) : undefined;
  const storyGuest = storyTarget && reached(storyTarget, p) ? townVisitors.get(storyTarget) : undefined;
  const guest = storyGuest ?? (atScene && !questShop ? scenePerson : undefined);
  const openPhone = useCallback((id = '') => {
    stop();
    setPhrase(undefined);
    setPhone(id);
  }, [stop]);
  useEffect(() => {
    if (!waypoint || blocked || !idle) return;
    const { at, phone: id } = waypoint;
    if (id && !id.startsWith('@') && (id !== g.dodoLife?.pin || scene?.at !== at)) {
      setWaypoint(undefined);
      return;
    }
    if (!atDestination) return;
    setWaypoint(undefined);
    if (id) setPhone(id);
  }, [idle, waypoint, blocked, atDestination, g.dodoLife?.pin, scene]);
  const talking = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(talking.current), []);
  useEffect(() => {
    if (!mapOpen) return;
    if (!map.current?.open) map.current?.showModal();
    map.current?.scrollTo(0, 0);
  }, [mapOpen, zone]);
  useEffect(() => {
    if (walking) setVisited(true);
  }, [walking]);
  useEffect(() => {
    if (!idle || !here || blocked) return;
    const promise = story.id === 1 && storyTarget === 'cafe' && here === 'cafe';
    const arrive = quests.some(q => q.id === 'places' && q.status === 'active' && q.targets.some(t => !t.done && t.key === here));
    if (promise || arrive) send('dodo:find:places:' + here);
    if (promise && !atScene) {
      setPin('story');
      selectTab('story');
      setBoard('log');
    }
  }, [idle, here, quests, storyTarget, story.id, blocked, atScene, send, setPin]);
  const overview = useCallback(() => {
    stop();
    setPhrase(undefined);
    setBoard(undefined);
    setPhone(undefined);
    setGuided(false);
    setZone(wholeCity);
    setSelected('');
    setMapOpen(true);
  }, [stop]);
  const guide = useCallback((at: string, phone?: string) => {
    setWaypoint({ at, phone });
    overview();
  }, [overview]);
  const selectBuilding = useCallback((key: string) => {
    if (key === questShop) openPhone(g.dodoLife?.pin);
    else if (!shiftScene && scene && (key === scene.at || key === scenePerson?.shop)) guide(scene.at, g.dodoLife?.pin);
    else guide(key);
  }, [questShop, openPhone, g.dodoLife?.pin, guide, scene, scenePerson, shiftScene]);
  function meet() {
    if (!board) selectTab(story.status === 'ready' || story.quiz ? 'story'
      : quests.some(q => q.status === 'ready') || pin !== 'story' || story.status === 'locked' ? 'daily' : 'story');
    if (!byDodo) return guide('dodo');
    map.current?.close();
    stop();
    setPhrase(undefined);
    setBoard('talk');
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
  function visitPlaza() {
    if (distanceToPlaza <= 90) {
      map.current?.close();
      stop();
      speak(landmark);
    } else guide('plaza');
  }
  const talk = useCallback((person: Resident) => {
    const { key, lines } = person;
    if (scene && scenePerson === person && storyTarget !== key) {
      if (atScene) openPhone(g.dodoLife?.pin);
      else guide(scene.at, g.dodoLife?.pin);
      return;
    }
    const mission = dailyGoals.includes(key) || storyTarget === key;
    if (mission && !reached(key, p)) return guide(key);
    if (person === story.lessonAt && story.venue) {
      stop();
      setPhrase(undefined);
      if (!muted) say(lesson(story.venue, g.day).prompt);
      setVenue(story.venue);
      return;
    }
    if (mission) send('dodo:find:neighbors:' + key);
    if (storyTarget === key && story.conversation) {
      stop();
      if (!muted) say(questions[story.conversation.question].prompt);
      setPin('story');
      selectTab('story');
      setBoard('log');
      setPhrase(undefined);
      return;
    }
    const index = mission ? 0 : nextLine.current.get(key) ?? (g.day - 1) % lines.length;
    nextLine.current.set(key, (index + 1) % lines.length);
    speak(lines[index], person);
  }, [g.day, g.dodoLife?.pin, scene, scenePerson, atScene, openPhone, guide, dailyGoals, p, send, speak,
    storyTarget, story.conversation, story.lessonAt, story.venue, stop, muted, say, setPin]);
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
      if (blocked || event.ctrlKey || event.altKey || event.metaKey || event.repeat)
        return;
      const key = event.key.toLowerCase();
      if (key === 'p') openPhone(g.dodoLife?.pin);
      if (key === 'e' && atScene) openPhone(g.dodoLife?.pin);
      else if (key === 'e' && guest) talk(guest);
      else if (key === 'e' && idle) byDodo ? meet() : enter();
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
  const active = idle ? here : undefined;
  const locked = active && lv < minimum(active);
  const arrival = active === 'cafe' && !locked && g.at !== active
    ? ' · ' + clock(Math.min(1439, g.time + walkingMinutes(g.at, active))) : '';
  return (
    <WalkView
      walk={walk}
      waypoint={destination?.point}
      coat={g.dodoLife?.worn.includes('coat')}
      cat={g.dodoLife?.worn.includes('cat')}
      night={g.time >= 1140}
      weather={winter ? undefined : g.weather}
      panorama={winter ? clamp((1100 - distanceToPlaza) / 850, 0, 1) : 0}
      backdrop={<Terrain winter={winter} />}
      shortcut={<button type="button" className={c.landmark} onClick={visitPlaza}>
        {winter ? '🎄 Cây thông' : 'Quảng trường'}
      </button>}
      district={districts[currentZone].name}
      overview={overview}
      scenery={
        <>
          {winter && <i aria-hidden className={c.star} style={{ left: plaza.x, top: block.height + 354 }} />}
          <Blocks day={g.day} lv={lv} owner={owner} target={waypoint?.at} visit={selectBuilding} talk={talk} goals={goals} completed={completed} />
          <QuestGiver winter={winter} quests={quests} story={story} meet={meet} />
          <CrossingSignals signal={signal} />
        </>
      }
    >
      {winter && <Snowfall paused={blocked} />}
      {!blocked && (ticket || wait > 0) && (
        <div className={c.trafficAlert} role="alert">
          <i aria-hidden />{ticket || <>Đèn đỏ · Qua đường sẽ bị phạt {money(crossingFine)}
            <b aria-hidden>{wait}s</b></>}
        </div>
      )}
      <PhoneButton g={g} winter={winter} atScene={atScene} open={() => openPhone(g.dodoLife?.pin)} />
      {phone !== undefined && <Phone initial={phone} g={g} winter={winter} send={send} say={say} p={p}
        muted={muted} stopSpeech={stopSpeech}
        close={() => setPhone(undefined)}
        guide={(at, contact) => guide(at, contact ? '@' + contact : !shiftScene && scene?.at === at ? g.dodoLife?.pin : undefined)} />}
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
        <button type="button" className={c.time} aria-label="Lịch hôm nay" onClick={() => {
          stop();
          setAgendaOpen(true);
          agenda.current?.showModal();
        }}>
          <b>{clock(g.time)}</b>
          <small>Ngày {g.day} · {shortShift(g)}</small>
        </button>
        <MusicControl />
        <button aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'} type="button" onClick={toggle}>
          <Icon name={muted ? 'muted' : 'volume'} />
        </button>
        <button aria-label="Về menu" type="button" onClick={menu}>
          <Icon name="menu" />
        </button>
      </header>
      {warnings && <div className={c.warnings}>{warnings}</div>}
      {venue && (
        <VenueVisit winter={winter} g={g} id={venue} name={labels[venue]} say={say} close={() => setVenue('')}
          story={storyVenue} point={storyVenue && currentZone === 0 ? p : undefined}
          buyFood={() => send(['dodo', 'life', 'food', 'pets', p.x, p.y].join(':'))}
          answer={answer => send(['dodo', 'visit', venue, p.x, p.y, answer].join(':'))}
          next={() => {
            if (storyVenue) {
              setVenue('');
              setPin('story');
              selectTab('story');
              setBoard('log');
              return;
            }
            const shops = quests.find(q => q.id === 'shops' && (q.status === 'active' || q.status === 'ready'));
            if (shops?.targets.some(t => t.key === venue)) {
              const nextShop = shops.targets.find(t => !t.done);
              setVenue('');
              setPin('shops');
              if (nextShop) guide(nextShop.key);
              else meet();
              return;
            }
            const local = districtSites[currentZone];
            const order = [...local.slice(local.indexOf(venue) + 1), ...local, ...Object.keys(venues)];
            const dest = order.find(key => !completed.includes(key));
            setVenue('');
            if (dest) guide(dest);
            else meet();
          }}
        />
      )}
      <QuestTracker quests={quests} story={story} pin={pin} open={section => {
        selectTab(section);
        stop();
        setBoard(byDodo ? 'talk' : 'log');
      }} />
      {board && (
        <QuestBoard winter={winter} g={g} story={story} send={send} quests={quests} talking={board === 'talk'} say={say} meet={meet} muted={muted}
          phone={() => { setBoard(undefined); openPhone(); }}
          tab={tab} select={selectTab} pin={pin} setPin={setPin}
          close={() => setBoard(undefined)}
          act={(action, id) => send(id === 'story' ? ['dodo', 'story', action, story.id, p.x, p.y].join(':')
            : ['dodo', action, id, p.x, p.y].join(':'))}
          storyGuide={key => {
            if (key !== 'bike') return guide(key);
            overview();
            setZone(0);
            setSelected(g.at === 'cafe' ? 'home' : 'cafe');
            setGuided(true);
          }}
          guide={(id, key) => guide(id === 'items' ? 'home' : key)}
        />
      )}
      <div className={c.info} role="status">
        {walk.route.length > 0 ? (
          <button type="button" onClick={stop}>Dừng đi · {destination?.label}</button>
        ) : g.time >= 1200 ? (
          <button type="button" onClick={() => guide('home')}>Đã qua 20:00 · Về nhà nghỉ nhé!</button>
        ) : phrase ? (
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
        ) : questShop && here === questShop && idle && !locked && !guest ? (
          <button type="button" onClick={enter}>
            {venues[questShop] ? 'Luyện từ · ' : 'Vào '}{name(questShop, owner).vi}
          </button>
        ) : atScene ? (
          <button type="button" onClick={() => openPhone(g.dodoLife?.pin)}>
            <Icon name="chat" size={17}/> {scene!.task} · P
          </button>
        ) : destination ? (
          <button type="button" onClick={overview}>
            <Icon name="target" size={16} /> {destination.label} · Bản đồ
          </button>
        ) : idle && distanceToPlaza < 180 ? (
          <button type="button" onClick={() => speak(winter ? greeting : square)}>
            <strong lang="zh-CN">{winter ? greeting.text : square.text}</strong>
            <Icon name="volume" size={16} /> {winter ? greeting.vi : square.vi}
          </button>
        ) : !visited && !walking && here === 'home' && g.at === 'home' && !g.dodoQuests ? (
          <span>Đi sang trái gặp Dodo · Dùng cần, WASD hoặc phím mũi tên</span>
        ) : !visited && !walking && here === g.at ? (
          <span>
            Dùng cần để di chuyển <em>· WASD / ↑ ↓ ← →</em>
          </span>
        ) : null}
      </div>
      <nav className={c.actions} aria-label="Di chuyển trong thành phố">
        {byDodo && idle && (
          <button className={c.enter} type="button" onClick={meet}>
            <span lang="zh-CN">多多</span><b>Gặp Dodo</b><kbd>E</kbd>
          </button>
        )}
        {guest ? (
          <button className={c.enter} type="button" onClick={() => talk(guest)}>
            <span lang="zh-CN">{guest.name.text}</span>
            <b>Gặp {guest.name.vi}</b>
            <kbd>E</kbd>
          </button>
        ) : questShop ? (
          <button className={c.enter} type="button" onClick={() => openPhone(g.dodoLife?.pin)}>
            <span lang="zh-CN">{scenePerson?.name.text ?? name(questShop, owner).text}</span>
            <b>Nhiệm vụ · {name(questShop, owner).vi}</b>
            <kbd>E</kbd>
          </button>
        ) : active && (
          <button className={c.enter} type="button" onClick={enter}>
            <span lang="zh-CN">{name(active, owner).text}</span>
            <b>{locked ? 'Cấp ' + minimum(active) : 'Vào ' + name(active, owner).vi + arrival}</b>
            <kbd>E</kbd>
          </button>
        )}
        <button type="button" onClick={overview}>
          <Icon name="target" />
          Địa điểm
        </button>
      </nav>
      <dialog ref={agenda} className={c.atlas + ' ' + c.agenda} aria-label="Lịch hôm nay" onClose={() => setAgendaOpen(false)}>
        <header>
          <h2>Lịch hôm nay</h2>
          <button type="button" aria-label="Đóng lịch" onClick={() => agenda.current?.close()}><Icon name="x" /></button>
        </header>
        {agendaOpen && <DayPlan g={g} />}
        <div className={c.choices}>
          {['home', 'dodo', 'cafe', 'market', ...(hasCat(g) && !foodLeft(g) ? ['pets'] : [])].map(at =>
            <button type="button" key={at} onClick={() => {
              agenda.current?.close();
              guide(at);
            }}>{at === 'dodo' ? 'Dodo' : name(at, owner).vi}</button>)}
        </div>
      </dialog>
      <dialog ref={map} className={c.atlas} aria-label="Bản đồ thành phố" onClose={() => setMapOpen(false)}>
        <header>
          <h2>Thành phố DoDo</h2>
          <button type="button" role="switch" aria-checked={winter} className={c.season} aria-label="Giáng sinh" onClick={toggleWinter}>
            ❄ Giáng sinh · {winter ? 'Bật' : 'Tắt'}
          </button>
          <button type="button" aria-label="Đóng bản đồ" onClick={() => map.current?.close()}>
            <Icon name="x" />
          </button>
        </header>
        <div className={c.districts} role="group" aria-label="Chọn khu phố">
          <button type="button" aria-pressed={zone === wholeCity} onClick={overview}>
            <Icon name="target" size={14} />Tổng quan
          </button>
          {districts.map((d, i) => (
            <button type="button" key={d.name} aria-pressed={zone === i} data-destination={goalZone === i}
              onClick={() => { setZone(i); setSelected(''); setGuided(false); }}>
              <span aria-hidden>{['↖', '↗', '↙', '↘', '✦'][i]}</span>{d.name}
            </button>
          ))}
        </div>
        {zone === wholeCity ? (
          <div className={c.guide}>
            <div className={c.cityMap} role="group" aria-label="Bản đồ tổng">
              {mapOpen && <>
                <Terrain winter={winter} />
                <MapMarkers area={cityArea} player={p} destination={destination?.point} points={preview?.points} />
              </>}
            </div>
            <section>
              <div className={c.legend}>
                <div><small>Vị trí của bạn</small><b>{districts[currentZone].name}</b></div>
                {destination && goalZone !== undefined && <div>
                  <small>Điểm cần đến · {districts[goalZone].name}</small>
                  <b>{destination.label}</b>
                </div>}
              </div>
              <p>{!destination ? 'Chọn một khu phố phía trên để tìm địa điểm và xem đường đi.'
                : atDestination ? 'Bạn đã đến nơi. Đóng bản đồ để tiếp tục.'
                : preview?.direction ? <>Đi <b>{preview.direction}</b> trước, rồi theo đường vàng. Dùng cần, WASD hoặc phím mũi tên.</>
                : 'Dùng cần, WASD hoặc phím mũi tên để đi đến ghim vàng.'}</p>
              <div className={c.choices}>
                {destination && !atDestination && <button type="button" onClick={() => {
                  setWalkTo(destination.point);
                  map.current?.close();
                }}>Đi tới ghim</button>}
                <button type="button" onClick={() => map.current?.close()}>Trở lại phố</button>
                {waypoint && <button type="button" onClick={() => setWaypoint(undefined)}>Bỏ ghim</button>}
              </div>
            </section>
          </div>
        ) : <>
          <div className={c.overview} data-plaza={zone === 4}>
            {zone !== 4 && <DistrictArt zone={zone} winter={winter} />}
            {zone === 4 && <>
              <Terrain winter={winter} belt />
              <button type="button" onClick={visitPlaza} style={{ top: '71%', left: '50%' }}>
                <strong lang="zh-CN">{landmark.text}</strong>{landmark.vi}
              </button>
            </>}
            {districtSites[zone].map((k) => (
              <button
                type="button"
                key={k}
                style={perc(inDistrict({ x: doors[k].x, y: (lots[k].label + doors[k].y) / 2 }, zone))}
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
            {currentZone === zone && <i style={zone === 4 ? perc({ x: p.x, y: p.y - block.height },
              { width: cityArea.bounds.width, height: block.height }) : perc(inDistrict(p, zone))} />}
            {destination && zone === goalZone && <span className={c.pin} aria-label="Điểm cần đến" role="img"
              style={zone === 4 ? perc({ x: destination.point.x, y: destination.point.y - block.height },
                { width: cityArea.bounds.width, height: block.height }) : perc(inDistrict(destination.point, zone))} />}
          </div>
          {zone === 4 ? (
            <>
              <button type="button" className={c.word} onClick={() => say(landmark)}>
                <strong lang="zh-CN">{landmark.text}</strong> {landmark.pinyin} · {landmark.vi}
                <Icon name="volume" size={16} />
              </button>
              <div className={c.choices}>
                <button type="button" onClick={() => guide('plaza')}>Xem đường đến quảng trường</button>
                <button type="button" onClick={() => guide('dodo')}>Tìm Dodo</button>
              </div>
            </>
          ) : !selected ? (
            <>
              <p>{zone === 0 ? 'Chọn địa điểm để xem đường đi hoặc phương tiện.'
                : 'Hôm nay đã khám phá ' + districtSites[zone].filter(k => completed.includes(k)).length + '/9 · Chọn một điểm để xem đường đi.'}</p>
              <div className={c.choices}>
                <button type="button" onClick={() => guide('dodo')}>Tìm Dodo · Trước cửa nhà</button>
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
                <button type="button" onClick={() => guide(selected)}>
                  Xem trên bản đồ tổng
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
        </>}
      </dialog>
    </WalkView>
  );
}
