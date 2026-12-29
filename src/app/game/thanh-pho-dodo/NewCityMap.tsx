'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { MusicControl } from '../MusicControl';
import type { Phrase } from '../gameWords';
import { clock, level, money, word, type Game, type QuestId } from '../life/model';
import { PixelCat } from '../life/PixelCat';
import { locations, place, walkingMinutes } from '../life/travel';
import { total } from '../life/wallet';
import { DayPlan, shortShift } from './DayPlan';
import { Dodo } from './Dodo';
import { QuestBoard, QuestTracker, type BoardTab } from './DodoBoard';
import { Phone, PhoneButton } from './Phone';
import { Snowfall } from './Snowfall';
import { TetFestive } from './TetFestive';
import { VenueVisit } from './VenueVisit';
import { cityCommands } from './cityGame';
import { catFollows } from './petCare';
import { catalog, currentScene, location } from './cityLife';
import { doors, plaza, venues } from './districts';
import { HERO_RADIUS, NEW_MAP_H, NEW_MAP_W, PRIMARY_SITE_IDS, canMeetDodo, dodoApproach, tourStop } from './newCityLayout';
import { MapImport, useCityLayout } from './CityMapProvider';
import { foodLeft, hasCat } from './petCare';
import { mission50Status, nextMission50, target50, retailShift } from './missions50';
import { needsCareer, professions, tradeOf } from './professions';
import { RetailCounter } from './WorkTicket';
import { meetingPoint, quest, dailyQuestIds } from './quests';
import { ResidentChat } from './ResidentChat';
import { personAt, residentByKey, spritePosition, townVisitors, type Resident } from './residents';
import { questions } from './storyPages';
import { lesson, visitXp } from './visits';
import { storyView } from './windowStory';
import { OpenCityPanel, Landmark, Pot, type WorldTab } from './OpenCityPanel';
import { FarmMap } from './FarmMap';
import { FarmBuyer } from './FarmBuyer';
import { farmGate, farmReady, farmCare } from './farm';
import { beds, growing, postcard, stageOf, trails, tripView } from './openCity';
import { CityBackdrop, useCityCamera } from './CityCamera';
import SeasonBoard, {type SeasonPage} from './SeasonBoard';
import { calendar, jobIds, locals, places, seasonKey } from './seasons';
import { useResidentWalk } from './useResidentWalk';
import s from './NewCityMap.module.css';

const SPEED = 184;
const ownShop = word('我的店|Quán của tôi');

const TET_WISHES: Phrase[] = [
  { text: '新年快乐！', pinyin: 'Xīnnián kuàilè!', vi: 'Chúc mừng năm mới!' },
  { text: '恭喜发财！', pinyin: 'Gōngxǐ fācái!', vi: 'Chúc phát tài phát lộc!' },
  { text: '万事如意！', pinyin: 'Wànshì rúyì!', vi: 'Vạn sự như ý!' },
  { text: '身体健康！', pinyin: 'Shēntǐ jiànkāng!', vi: 'Sức khỏe dồi dào!' },
  { text: '学习进步！', pinyin: 'Xuéxí jìnbù!', vi: 'Học tập tiến bộ!' },
];

type Point = { x: number; y: number };
type Waypoint = { at: string; point: Point; label: string; phone?: string; world?: WorldTab; season?:SeasonPage };
type PlacedResident = { person: Resident; x: number; y: number };

const minimum = (id: string) => locations[id]?.[3] ?? 1;
const nameFor = (id: string, owner: boolean) =>
  id === 'store' && owner ? ownShop : venues[id] ? word(venues[id].name) : id === 'plaza' ? word('广场|Quảng trường') : place(id);

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

type Props = {
  adminActive?: boolean;
  toggleAdmin?: () => void;
  winter: boolean;
  toggleWinter: () => void;
  tet?: boolean;
  toggleTet?: () => void;
  g: Game;
  pin: 'story' | QuestId;
  setPin: (id: 'story' | QuestId) => void;
  initial?: string;
  seasonsOpen?:boolean;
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

export function NewCityMap({
  adminActive = false,
  toggleAdmin,
  winter,
  toggleWinter,
  tet = false,
  toggleTet,
  g,
  pin,
  setPin,
  initial,
  seasonsOpen=false,
  paused,
  muted,
  toggle,
  say,
  stopSpeech,
  send,
  close,
  menu,
  warnings,
}: Props) {
  const agendaRef = useRef<HTMLDialogElement>(null);
  const mapDialogRef = useRef<HTMLDialogElement>(null);

  const layout = useCityLayout();
  const { sites, residents, slots, dodo, isWalkable, siteAnchor, pavement, routeTo } = layout;
  const initialPos = useMemo(() => layout.spawnFor(g.at), [layout, g.at]);
  const posRef = useRef<Point>(initialPos);
  const targetRef = useRef<Point[] | null>(null);
  const keysRef = useRef(new Set<string>());
  const stickRef = useRef({ x: 0, y: 0 });
  const facingRef = useRef<{ row: 0 | 1 | 2; left: boolean }>({ row: 2, left: false });
  const walkingRef = useRef(false);
  const [chat, setChat] = useState<Resident>();

  const [pos, setPos] = useState<Point>(initialPos);
  const [facing, setFacing] = useState<{ row: 0 | 1 | 2; left: boolean }>({ row: 2, left: false });
  const [walking, setWalking] = useState(false);
  const [tapPing, setTapPing] = useState<(Point & { id: number }) | null>(null);
  const [stickUi, setStickUi] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1.1);

  const [agendaOpen, setAgendaOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState(initial || '');
  const [venue, setVenue] = useState('');
  const [board, setBoard] = useState<'talk' | 'log'>();
  const [tab, selectTab] = useState<BoardTab>('m50');
  const [m50OpenId, setM50OpenId] = useState<number>();
  const [phone, setPhone] = useState<string>();
  const [waypoint, setWaypoint] = useState<Waypoint>();
  const [selling,setSelling] = useState(false);
  const [working,setWorking]=useState(false);
  const shiftOffer=useMemo(()=>retailShift(g),[g]);
  const trade=tradeOf(g);
  const workSite=trade && professions[trade].site;
  const [worldTab, setWorldTab] = useState<WorldTab>();
  const [seasonPage, setSeasonPage]=useState<SeasonPage|undefined>(seasonsOpen?'today':undefined);
  const season=calendar(g.day);
  const speed=g.dodoSeasons?.bike ? SPEED*1.45 : SPEED;
  const [speech, setSpeech] = useState<{ line: Phrase; speaker?: Resident }>();
  const speechTimer = useRef<ReturnType<typeof setTimeout>>();
  const wishIndex = useRef(0);

  const lv = level(g);
  const owner = g.career === 6;
  const scene = useMemo(() => currentScene(g), [g]);
  const shiftScene = catalog.get(g.dodoLife?.pin ?? '')?.shift;
  const scenePerson = scene && personAt(scene.at);
  const story = useMemo(() => storyView(g), [g]);
  const quests = useMemo(() => dailyQuestIds.map((id) => quest(g, id)), [g]);

  const activeM50 = useMemo(
    () => needsCareer(g) ? undefined : nextMission50(g),
    [g],
  );
  const missionTarget = activeM50 && target50(g, activeM50);
  const escort = g.dodoMissions50?.active?.id === 1 && missionTarget === 'home';
  const m50Count = g.dodoMissions50?.completed.length ?? 0;

  const trips = useMemo(() => trails.map(id => tripView(g, id)), [g]);
  const destinations = useMemo(() => trips.flatMap(t => t.track.trip ? [t.steps[t.run.step].at] : []), [trips]);
  const card = postcard(g);
  const dailyGoals = useMemo(
    () =>
      quests
        .filter((q) => (q.id === 'neighbors' || q.id === 'places' || q.id === 'shops') && q.status === 'active')
        .flatMap((q) => q.targets.filter((t) => !t.done).map((t) => t.key)),
    [quests],
  );
  const hideCafeStory=!!trade && story.id>1;
  const storyTarget = !hideCafeStory && story.status === 'active' && !story.quiz ? story.next?.target : undefined;
  const goals = useMemo(
    () => new Set([...destinations, ...dailyGoals, storyTarget ?? '', scenePerson?.key ?? scene?.at ?? '', missionTarget ?? '']),
    [destinations, dailyGoals, storyTarget, scenePerson, scene, missionTarget],
  );
  const completed = useMemo(() => new Set(Object.keys(venues).filter((id) => visitXp(g, id))), [g]);

  // All visible sites on the new map: 11 primary landmarks + pets (if player has a cat) + any active mission/quest target site.
  const visibleSites = useMemo(() => {
    const ids = new Set<string>(PRIMARY_SITE_IDS);
    if (workSite) ids.add(workSite);
    if (hasCat(g)) ids.add('pets');
    if (g.at && sites[g.at]) ids.add(g.at);
    if (selectedSite && sites[selectedSite]) ids.add(selectedSite);
    if (waypoint && sites[waypoint.at]) ids.add(waypoint.at);
    for (const goal of goals) {
      if (sites[goal]) ids.add(goal);
      const p = personAt(goal);
      if (p?.shop && sites[p.shop]) ids.add(p.shop);
    }
    if (scene && !shiftScene && sites[scene.at]) ids.add(scene.at);
    return [...ids].map((id) => siteAnchor(id));
  }, [g, goals, scene, shiftScene, selectedSite, waypoint, sites, siteAnchor,workSite]);

  // Draw a single sign per storefront, favoring the destination.
  // All interactions remain available in the site list and at the door.
  const mapPins = useMemo(() => {
    const pins = new Map<string, (typeof visibleSites)[number]>();
    const priority = (id:string) => waypoint?.at === id ? 3 : selectedSite === id ? 2 : goals.has(id) ? 1 : 0;
    for (const site of visibleSites) {
      const key = site.x + ':' + site.y;
      const before = pins.get(key);
      if (!before || priority(site.id) > priority(before.id)) pins.set(key, site);
    }
    return [...pins.values()];
  }, [visibleSites, waypoint, selectedSite, goals]);

  // Some venues share a storefront. List every one without
  // stacking all their markers over the same few pixels on the map.
  const listedSites = useMemo(() => {
    const ids = new Set<string>([...PRIMARY_SITE_IDS, ...Object.keys(doors), ...Object.keys(venues)]);
    return [...ids].filter(id => sites[id]).map(siteAnchor);
  }, [sites, siteAnchor]);

  // All visible residents on the new map: 8 core residents + any dynamically required quest/story/phone resident or visitor.
  const walkers=useResidentWalk(g,layout,goals,paused || !!chat || !!seasonPage || !!worldTab || !!board || !!venue || phone!==undefined || mapOpen || agendaOpen);
  const placedResidents = useMemo<PlacedResident[]>(() => {
    const result: PlacedResident[] = [];
    const seen = new Set<string>();

    for (const [key, pt] of Object.entries(residents)) {
      const person = residentByKey.get(key);
      if (person) {
        result.push({ person, x: pt.x, y: pt.y });
        seen.add(key);
      }
    }

    const neededKeys: string[] = [];
    for (const goal of goals) {
      if (townVisitors.has(goal) || residentByKey.has(goal)) neededKeys.push(goal);
    }
    if (scene && !shiftScene) {
      if (townVisitors.has(scene.at) || residentByKey.has(scene.at)) neededKeys.push(scene.at);
      else if (scenePerson) neededKeys.push(scenePerson.key);
    }
    if (story.lessonAt) neededKeys.push(story.lessonAt.key);
    if (waypoint && (townVisitors.has(waypoint.at) || residentByKey.has(waypoint.at))) {
      neededKeys.push(waypoint.at);
    }

    let slotIdx = 0;
    for (const key of neededKeys) {
      if (seen.has(key)) continue;
      const person = townVisitors.get(key) ?? residentByKey.get(key);
      if (!person) continue;
      // If a townVisitor represents a core resident who is already placed, place the visitor at the core spot instead
      const coreMatch = 'resident' in person && typeof person.resident === 'string' ? residents[person.resident] : undefined;
      if (coreMatch) {
        const idx = result.findIndex((r) => r.person.key === (person as { resident?: string }).resident);
        if (idx >= 0) result.splice(idx, 1);
        result.push({ person, x: coreMatch.x, y: coreMatch.y });
        seen.add(key);
        continue;
      }
      const shopPt = person.shop ? sites[person.shop] : undefined;
      const pt = shopPt
        ? pavement({ x: shopPt.doorX - 28, y: shopPt.doorY + 6 })
        : slots[slotIdx++ % slots.length];
      result.push({ person, x: pt.x, y: pt.y });
      seen.add(key);
    }

    for(const {id} of locals){
      const person=residentByKey.get(id);
      const point=walkers[id];
      if(!person || !point || goals.has(id) || waypoint?.at===id)continue;
      const item=result.find(r=>r.person.key===id);
      if(item)Object.assign(item,point);
      else if(!result.some(r=>r.person.tile===person.tile))result.push({person,...point});
    }
    return result;
  }, [goals, scene, shiftScene, scenePerson, story.lessonAt, waypoint, residents, sites, slots, pavement,walkers]);

  const residentPosByKey = useMemo(
    () => new Map(placedResidents.map((item) => [item.person.key, { x: item.x, y: item.y, person: item.person }])),
    [placedResidents],
  );

  // Resolve ANY target key (dodo, site, resident, visitor, plaza) to a walkable point on the new city map.
  const resolveTarget = useCallback(
    (at: string): { point: Point; label: string } => {
      if (at === 'dodo') return { point: { x: dodo.x, y: dodo.y }, label: 'Dodo · Trước cửa nhà' };
      const res = residentPosByKey.get(at);
      if (res) return { point: { x: res.x, y: res.y }, label: res.person.name.vi };
      const p = personAt(at);
      if (p) {
        if (p.shop && sites[p.shop]) {
          const sa = sites[p.shop];
          return { point: { x: sa.doorX, y: sa.doorY }, label: p.name.vi };
        }
        return { point: slots[0], label: p.name.vi };
      }
      const sa = siteAnchor(at);
      return { point: { x: sa.doorX, y: sa.doorY }, label: nameFor(at, owner).vi };
    },
    [residentPosByKey, owner, dodo, sites, slots, siteAnchor],
  );

  const blocked = !!seasonPage || (working && !!shiftOffer) || selling || !!worldTab || paused || agendaOpen || mapOpen || !!venue || !!board || !!chat || phone !== undefined;
  const blockedRef = useRef(blocked);
  blockedRef.current = blocked;

  const byDodo = canMeetDodo(pos, dodo, visibleSites);

  const nearbyResident = useMemo(() => {
    let best: PlacedResident | undefined;
    let bestDist = Infinity;
    for (const item of placedResidents) {
      const d = Math.hypot(pos.x - item.x, pos.y - item.y);
      if (d <= 56 && d < bestDist) {
        best = item;
        bestDist = d;
      }
    }
    return best;
  }, [pos.x, pos.y, placedResidents]);

  const shopQuest = quests.find(q => q.id === 'shops' && q.status === 'active');
  const nearbySite = useMemo(() => {
    if (byDodo) return undefined;
    let best = undefined as (typeof visibleSites)[number] | undefined;
    let bestDist = Infinity;
    for (const sp of visibleSites) {
      // The home label is above the doorway. Keep the whole doorstep usable.
      const labelDistance = Math.hypot(pos.x - sp.x, pos.y - sp.y);
      const d = sp.id==='home' ? Math.min(labelDistance,Math.hypot(pos.x-sp.doorX,pos.y-sp.doorY)) : labelDistance;
      // A lesson at a shared door must stay accessible after the tour passes it.
      const pendingLesson = d === bestDist && shopQuest?.targets.some(t => !t.done && t.key === sp.id);
      const selected = d === bestDist && sp.id === selectedSite;
      if (d <= sp.radius && (d < bestDist || selected || (pendingLesson && best?.id !== selectedSite))) {
        best = sp;
        bestDist = d;
      }
    }
    return best;
  }, [pos.x, pos.y, byDodo, visibleSites, shopQuest, selectedSite]);

  const here = nearbySite?.id;
  const residentFirst = nearbyResident && (!here || goals.has(nearbyResident.person.key) || !goals.has(here));
  const idle = !walking && !targetRef.current;
  const nearWorld = (at: string) => {
    const site = sites[at];
    return !!site && Math.hypot(pos.x - site.doorX, pos.y - site.doorY) <= site.radius;
  };
  // Secondary venues can share one door. Reveal every nearby option without
  // hiding it behind the one permanent label or moving the player.
  const stalls = listedSites.filter(sp => venues[sp.id] && sp.id !== here && nearWorld(sp.id)
    && (hasCat(g) || sp.id !== 'pets') && !completed.has(sp.id));
  const readyFarm = farmReady(g);
  const theft = g.dodoWorld?.farm?.theft;
  const care = farmCare(g);
  const farmEntrance = sites[farmGate];
  const discovered = !card.found && nearWorld(card.at);
  const nearbyTrips = trips.filter(t => t.track.trip && nearWorld(t.steps[t.run.step].at));

  // Check if player is standing at the active Phone mission scene on the new map
  const sceneAnchor = useMemo(
    () => (scene && !shiftScene ? resolveTarget(scene.at) : undefined),
    [scene, shiftScene, resolveTarget],
  );
  const atScene =
    !!scene &&
    !shiftScene &&
    !!sceneAnchor &&
    (Math.hypot(pos.x - sceneAnchor.point.x, pos.y - sceneAnchor.point.y) <= 70 ||
      here === scene.at ||
      nearbyResident?.person.key === scene.at ||
      (!!scenePerson && nearbyResident?.person.key === scenePerson.key));

  // Check if player is standing at the active 50-mission target on the new map
  const m50Anchor = useMemo(
    () => (missionTarget ? resolveTarget(missionTarget) : undefined),
    [missionTarget, resolveTarget],
  );
  const atM50 =
    !!missionTarget &&
    !!m50Anchor &&
    (Math.hypot(pos.x - m50Anchor.point.x, pos.y - m50Anchor.point.y) <= 42 ||
      here === missionTarget ||
      nearbyResident?.person.key === missionTarget);

  const openM50 = useCallback((missionId?: number) => {
    targetRef.current = null;
    setSpeech(undefined);
    setM50OpenId(missionId);
    selectTab('m50');
    setBoard('log');
  }, []);

  // Check if player arrived at a waypoint
  const atWaypoint = !!waypoint && Math.hypot(pos.x - waypoint.point.x, pos.y - waypoint.point.y) <= 58;

  // Canonical 6144x6144 position passed to Phone / lifeAction so every mission check `reached(at, p)` passes!
  const canonicalPos = useMemo(() => {
    if (atScene && scene) return location(scene.at).point;
    if (waypoint && atWaypoint) {
      if (waypoint.at === 'dodo') return meetingPoint;
      if (waypoint.at === 'plaza') return plaza;
      return location(waypoint.at).point;
    }
    if (nearbyResident) return location(nearbyResident.person.key).point;
    if (here && doors[here]) return doors[here];
    if (here === 'plaza') return plaza;
    return meetingPoint;
  }, [atScene, scene, waypoint, atWaypoint, nearbyResident, here]);

  const speakLine = useCallback(
    (line: Phrase, speaker?: Resident) => {
      setSpeech({ line, speaker });
      clearTimeout(speechTimer.current);
      speechTimer.current = setTimeout(() => setSpeech(undefined), speaker ? 9000 : 4000);
      if (!muted) say(line);
    },
    [muted, say],
  );

  useEffect(() => () => clearTimeout(speechTimer.current), []);

  // A map change invalidates every world-space point from the previous layout.
  useEffect(() => {
    targetRef.current = null;
    posRef.current = initialPos;
    setPos(initialPos);
    setWaypoint(undefined);
    setTapPing(null);
    setSpeech(undefined);
  }, [initialPos]);

  const walkToPoint = useCallback((pt: Point) => {
    const route = routeTo(posRef.current, pt);
    targetRef.current = route.length ? route : null;
    setTapPing({ x: pt.x, y: pt.y, id: Date.now() });
  }, [routeTo]);

  const openPhone = useCallback((id = '') => {
    targetRef.current = null;
    setSpeech(undefined);
    setPhone(id);
  }, []);

  const guideTo = useCallback(
    (at: string, phoneId?: string, world?: WorldTab) => {
      const target = resolveTarget(at);
      setWaypoint({ at, point: target.point, label: target.label, phone: phoneId, world });
      setMapOpen(false);
      mapDialogRef.current?.close();
      const destination = at === 'dodo' ? dodoApproach(dodo, visibleSites,
        p => isWalkable(p.x, p.y) && routeTo(posRef.current, p).length > 0) : target.point;
      walkToPoint(destination);
    },
    [resolveTarget, walkToPoint, dodo, visibleSites, isWalkable, routeTo],
  );

  const openWorld = useCallback((tab: WorldTab = 'square') => {
    targetRef.current = null;
    setWaypoint(undefined);
    setSpeech(undefined);
    setWorldTab(tab);
  }, []);
  function openSeasons(page:SeasonPage='today'){
    targetRef.current=null;
    setSpeech(undefined);setWaypoint(undefined);setSeasonPage(page);
  }
  function seasonTrip(at:string,page:SeasonPage){
    const door=sites[at];
    if(!door)return;
    stopSpeech();
    setSeasonPage(undefined);
    const point={x:door.doorX,y:door.doorY};
    setWaypoint({at,point,label:places[at],season:page});
    walkToPoint(point);
  }
  const welcomed = useRef(seasonsOpen);
  useEffect(() => {
    if (!welcomed.current && !initial && !blocked && g.day === 1 && !g.dodoWorld && g.dodoMissions50?.completed.length === 0 && !g.dodoMissions50.active) {
      welcomed.current = true;
      openWorld();
    }
  }, [initial, blocked, g.day, g.dodoMissions50, g.dodoWorld, openWorld]);

  // If opened directly from shopping list (`shopping:market`), guide straight to Market on the new map
  const initialHandled = useRef(false);
  useEffect(() => {
    if (!initial || initialHandled.current) return;
    initialHandled.current = true;
    guideTo(initial);
  }, [initial, guideTo]);

  // Complete waypoint & auto-open Phone if this waypoint was for a Phone mission / invite
  useEffect(() => {
    if (!waypoint || blocked || !idle) return;
    if (!atWaypoint) return;
    const pendingPhone = waypoint.phone;
    if (waypoint.at === 'dodo' && byDodo) {
      facingRef.current = { row: 1, left: pos.x > dodo.x };
      setFacing(facingRef.current);
    }
    setWaypoint(undefined);
    if (waypoint.season) setSeasonPage(waypoint.season);
    else if (waypoint.world) setWorldTab(waypoint.world);
    else if (pendingPhone) setPhone(pendingPhone);
  }, [waypoint, blocked, idle, atWaypoint, byDodo, pos.x, dodo.x]);

  // Passing a door counts even while following a longer route. Only open
  // the café story when the player has stopped.
  const stop = tourStop(pos, sites, quests.find(q => q.id === 'places'));
  useEffect(() => {
    if (blocked) return;
    const promise = idle && story.id === 1 && storyTarget === 'cafe' && here === 'cafe';
    const arrival = promise ? 'cafe' : stop;
    if (arrival) send('dodo:find:places:' + arrival);
    if (promise && !atScene) {
      setPin('story');
      selectTab('story');
      setBoard('log');
    }
  }, [idle, here, blocked, story.id, storyTarget, stop, send, atScene, setPin]);

  const meetDodo = useCallback(() => {
    if (!board) {
      selectTab(
        hideCafeStory ? 'daily' : story.status === 'ready' || story.quiz
          ? 'story'
          : quests.some((q) => q.status === 'ready') || pin !== 'story' || story.status === 'locked'
            ? 'daily'
            : 'story',
      );
    }
    if (!byDodo) {
      setBoard(undefined);
      guideTo('dodo');
      return;
    }
    targetRef.current = null;
    setSpeech(undefined);
    setBoard('talk');
  }, [board, hideCafeStory, story.status, story.quiz, quests, pin, byDodo, guideTo]);

  const talkTo = useCallback(
    (person: Resident) => {
      const { key, lines } = person;
      if (scene && !shiftScene && (scene.at === key || scenePerson?.key === key) && storyTarget !== key) {
        if (atScene) openPhone(g.dodoLife?.pin);
        else guideTo(scene.at, g.dodoLife?.pin);
        return;
      }
      const posRes = residentPosByKey.get(key);
      const mission = dailyGoals.includes(key) || storyTarget === key;
      if (mission && posRes && Math.hypot(pos.x - posRes.x, pos.y - posRes.y) > 74) {
        guideTo(key);
        return;
      }
      if (person === story.lessonAt && story.venue) {
        targetRef.current = null;
        setSpeech(undefined);
        if (!muted) say(lesson(story.venue, g.day).prompt);
        setVenue(story.venue);
        return;
      }
      if (mission) send('dodo:find:neighbors:' + key);
      if (storyTarget === key && story.conversation) {
        targetRef.current = null;
        if (!muted) say(questions[story.conversation.question].prompt);
        setPin('story');
        selectTab('story');
        setBoard('log');
        setSpeech(undefined);
        return;
      }
      if (mission) {
        speakLine(lines[0], person);
        return;
      }
      setSpeech(undefined);
      setChat(person);
      if (!muted) say(lines[0]);
    },
    [
      scene,
      shiftScene,
      scenePerson,
      storyTarget,
      atScene,
      openPhone,
      g.dodoLife?.pin,
      g.day,
      guideTo,
      residentPosByKey,
      dailyGoals,
      pos.x,
      pos.y,
      story.lessonAt,
      story.venue,
      story.conversation,
      muted,
      say,
      send,
      setPin,
      speakLine,
    ],
  );

  const visitStall = useCallback((id: string) => {
    targetRef.current = null;
    setWaypoint(undefined);
    setSpeech(undefined);
    if (!muted) say(lesson(id, g.day).prompt);
    setVenue(id);
  }, [g.day, muted, say]);

  const enterHere = useCallback(() => {
    if (!here || walking || blocked) return;
    if (venues[here]) return visitStall(here);
    if (here === 'plaza') {
      speakLine(tet ? TET_WISHES[0] : word('广场|Quảng trường'));
      return;
    }
    if (here === g.at) {
      close(true);
      return;
    }
    const reqLv = minimum(here);
    if (lv < reqLv) {
      speakLine(word('还没开放。|Mở ở cấp ' + reqLv + '.'));
      return;
    }
    const door = doors[here];
    if (door) send(['enter', here, door.x, door.y].join(':'));
  }, [here, walking, blocked, visitStall, g.at, tet, close, lv, speakLine, send]);

  // Keyboard movement + shortcuts
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (blockedRef.current || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        e.preventDefault();
        keysRef.current.add(k);
        targetRef.current = null;
      } else if (k === 'e' && !e.repeat) {
        e.preventDefault();
        if (atScene) openPhone(g.dodoLife?.pin);
        else if (byDodo) meetDodo();
        else if (nearbyResident && residentFirst) talkTo(nearbyResident.person);
        else if (here) enterHere();
      } else if (k === 'j' && !e.repeat) {
        e.preventDefault();
        openWorld();
      } else if (k === 'p' && !e.repeat) {
        e.preventDefault();
        openPhone(g.dodoLife?.pin);
      } else if (k === 'm' && !e.repeat) {
        e.preventDefault();
        targetRef.current = null;
        setMapOpen(true);
        mapDialogRef.current?.showModal();
      } else if (k === 'escape') {
        stopSpeech();
        setSpeech(undefined);
      }
    };
    const up = (e: KeyboardEvent) => keysRef.current.delete(e.key.toLowerCase());
    const blur = () => {
      keysRef.current.clear();
      stickRef.current = { x: 0, y: 0 };
      setStickUi({ x: 0, y: 0 });
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', blur);
    };
  }, [atScene, openPhone, openWorld, g.dodoLife?.pin, byDodo, meetDodo, nearbyResident, residentFirst, here, talkTo, enterHere, stopSpeech]);

  // 60fps walk & collision loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (blockedRef.current) {
        if (walkingRef.current) {
          walkingRef.current = false;
          setWalking(false);
        }
        raf = requestAnimationFrame(tick);
        return;
      }

      const keys = keysRef.current;
      let vx = stickRef.current.x;
      let vy = stickRef.current.y;
      if (keys.has('arrowleft') || keys.has('a')) vx -= 1;
      if (keys.has('arrowright') || keys.has('d')) vx += 1;
      if (keys.has('arrowup') || keys.has('w')) vy -= 1;
      if (keys.has('arrowdown') || keys.has('s')) vy += 1;

      const mag = Math.hypot(vx, vy);
      if (mag > 0.08) {
        const sc = Math.min(1, mag);
        vx = (vx / mag) * sc;
        vy = (vy / mag) * sc;
        targetRef.current = null;
      } else if (targetRef.current) {
        const target = targetRef.current[0];
        const dx = target.x - posRef.current.x;
        const dy = target.y - posRef.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= Math.max(0.15, speed * dt)) {
          if (isWalkable(target.x, target.y)) {
            posRef.current = target;
            setPos(target);
          }
          targetRef.current.shift();
          if (!targetRef.current.length) targetRef.current = null;
          vx = 0;
          vy = 0;
        } else {
          vx = dx / dist;
          vy = dy / dist;
        }
      } else {
        vx = 0;
        vy = 0;
      }

      const moving = Math.hypot(vx, vy) > 0.05;
      if (moving) {
        const cur = posRef.current;
        const nextX = clamp(cur.x + vx * speed * dt, HERO_RADIUS, NEW_MAP_W - HERO_RADIUS);
        const nextY = clamp(cur.y + vy * speed * dt, HERO_RADIUS, NEW_MAP_H - HERO_RADIUS);

        let movedX = cur.x;
        let movedY = cur.y;
        if (isWalkable(nextX, nextY)) {
          movedX = nextX;
          movedY = nextY;
        } else {
          if (isWalkable(nextX, cur.y)) movedX = nextX;
          if (isWalkable(movedX, nextY)) movedY = nextY;
        }

        if (targetRef.current && Math.hypot(movedX - cur.x, movedY - cur.y) < 0.15) {
          targetRef.current = null;
        }

        const nextRow: 0 | 1 | 2 = Math.abs(vx) > Math.abs(vy) * 0.9 ? 1 : vy < 0 ? 0 : 2;
        const nextLeft = nextRow === 1 ? vx < 0 : facingRef.current.left;

        if (movedX !== cur.x || movedY !== cur.y) {
          posRef.current = { x: movedX, y: movedY };
          setPos({ x: movedX, y: movedY });
        }
        if (nextRow !== facingRef.current.row || nextLeft !== facingRef.current.left) {
          facingRef.current = { row: nextRow, left: nextLeft };
          setFacing({ row: nextRow, left: nextLeft });
        }
      }

      const actuallyMoving =
        moving &&
        (keysRef.current.size > 0 || Math.hypot(stickRef.current.x, stickRef.current.y) > 0.08 || !!targetRef.current);
      if (actuallyMoving !== walkingRef.current) {
        walkingRef.current = actuallyMoving;
        setWalking(actuallyMoving);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isWalkable,speed]);

  const { viewportRef, scale, transform } = useCityCamera(pos, zoom, 2.5);

  const handleMapClick = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || blocked) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = clamp((e.clientX - rect.left) / scale, HERO_RADIUS, NEW_MAP_W - HERO_RADIUS);
    const my = clamp((e.clientY - rect.top) / scale, HERO_RADIUS, NEW_MAP_H - HERO_RADIUS);
    setWaypoint(undefined);
    walkToPoint({ x: mx, y: my });
  };

  const joyActive = useRef<number | null>(null);
  const updateJoystick = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const clamped = dist > maxR ? maxR / dist : 1;
    const nx = (dx * clamped) / maxR;
    const ny = (dy * clamped) / maxR;
    stickRef.current = { x: nx, y: ny };
    setStickUi({ x: nx, y: ny });
  };

  const locked = here ? lv < minimum(here) : false;
  const arrival =
    here === 'cafe' && !locked && g.at !== 'cafe'
      ? ' · ' + clock(Math.min(1439, g.time + walkingMinutes(g.at, 'cafe')))
      : '';
  const transitOptions = selectedSite
    ? cityCommands(g).filter((cmd) => cmd.key.startsWith(selectedSite + ':'))
    : [];
  const storyVenue = story.status === 'active' && story.venue === venue;

  function visitNow(id: string) {
    if (!adminActive) return;
    targetRef.current = null;
    setWaypoint(undefined);
    setMapOpen(false);
    mapDialogRef.current?.close();
    if (venues[id]) setVenue(id);
    else if (id === g.at) close(true);
    else if (doors[id]) send(['enter', id, doors[id].x, doors[id].y].join(':'));
  }

  return (
    <main
      ref={viewportRef}
      className={s.stage}
      data-night={g.time >= 1140}
      data-season={season.index}
      data-tet={tet || undefined}
      aria-label="Thành phố DoDo"
    >
      <div
        className={s.world}
        style={{
          width: NEW_MAP_W,
          height: NEW_MAP_H,
          transform,
        }}
        onPointerDown={handleMapClick}
      >
        <CityBackdrop src={layout.image} className={s.mapImg} />
        {['home','cafe','market','plaza','park'].map(id=>{
          const site=sites[id];
          return site && [-1,1].map(side=><i aria-hidden key={id+side} className={s.fairDecor}
            style={{left:site.doorX+side*66-12,top:site.doorY-52,
              backgroundPosition:season.index*100/3+'% '+(side===1 && season.festival?'0%':'50%')}}/>);
        })}

        <button type="button" className={s.farmSign} aria-label="Nông trại ven hồ"
          style={{left:clamp(farmEntrance.x - 56,70,NEW_MAP_W-70),top:clamp(farmEntrance.y - 123,35,NEW_MAP_H-35)}}
          onPointerDown={e => e.stopPropagation()}
          onClick={()=>nearWorld(farmGate) ? openWorld('farm') : guideTo(farmGate,undefined,'farm')}>
          <span lang="zh-CN">农场</span> {care.urgent ? 'Cứu ngay!' : theft ? 'Có trộm!' : care.lost ? 'Cần dọn trại' : readyFarm ? 'Có thu hoạch!' : care.hungry || care.dry ? 'Chăm trại' : 'Nông trại'}
        </button>
        {trips.map(({ id, project, track }) => {
          const site = sites[project.at];
          const stage = stageOf(track);
          return <button type="button" key={id} className={s.landmark}
            style={{ left: site.x + 64, top: site.y - 16 }} data-stage={stage}
            onPointerDown={e => e.stopPropagation()} onClick={() => openWorld(id)}
            aria-label={project.title + ' · ' + project.stages[stage]}>
            <span>{track.trip ? '● ' : '+ '}{stage ? project.stages[stage] : project.title}</span>
            <Landmark id={id} stage={stage}/>
          </button>;
        })}
        {beds.map(bed => {
          const plot = growing(g,bed);
          if (!plot) return null;
          const site = sites[bed];
          return <button key={bed} type="button" className={s.pot} data-ripe={!plot.left}
            style={{left:site.x + (site.x>580 ? -49 : 49),top:site.y-18}}
            aria-label={'Vườn nhỏ · '+nameFor(bed,owner).vi}
            onPointerDown={e=>e.stopPropagation()} onClick={()=>openWorld('garden')}>
            <Pot crop={plot.plant.crop} stage={plot.stage}/>
          </button>;
        })}
        {discovered && <button className={s.foundStamp} type="button" aria-label="Nhặt bưu thiếp"
          style={{left:sites[card.at].doorX,top:sites[card.at].doorY + 18}}
          onPointerDown={e=>e.stopPropagation()} onClick={()=>openWorld('album')}>✉</button>}

        {stalls.length > 0 && !blocked && !waypoint && (
          <div className={s.stalls} style={{
            left:clamp(stalls[0].doorX,70,NEW_MAP_W-70),
            top:Math.min(NEW_MAP_H-35*stalls.length,stalls[0].doorY + 36)
          }}>
            {stalls.map(({id}) => <button type="button" key={id}
              onPointerDown={e=>e.stopPropagation()} onClick={()=>visitStall(id)}
              aria-label={'Ghé ' + nameFor(id,owner).vi}>
              <b lang="zh-CN">✦ {nameFor(id,owner).text}</b> {nameFor(id,owner).vi}
            </button>)}
          </div>
        )}

        {/* Dodo Quest Giver beside Home gate */}
        <button
          type="button"
          className={s.dodo}
          style={{ left: dodo.x, top: dodo.y }}
          aria-label="Gặp Dodo"
          data-ready={story.status === 'ready' || quests.some((q) => q.status === 'ready')}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={meetDodo}
        >
          <span className={s.dodoTag}>
            {story.status === 'ready' || quests.some((q) => q.status === 'ready') ? '★ Dodo' : '多多'}
          </span>
          <span className={s.dodoAvatar}>
            <Dodo winter={winter} />
          </span>
        </button>

        {/* Interactive building & quest pins */}
        {mapPins.map((sp) => {
          const info = nameFor(sp.id, owner);
          const req = minimum(sp.id);
          const isNear = here === sp.id;
          const isGoal = goals.has(sp.id) || (!!scene && !shiftScene && scene.at === sp.id);
          const isDone = completed.has(sp.id);
          return (
            <button
              key={sp.id}
              type="button"
              className={s.doorPin}
              data-near={isNear}
              data-goal={isGoal}
              data-done={isDone}
              data-locked={req > lv}
              style={{ left: sp.x, top: sp.y }}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => {
                if (atScene && scene?.at === sp.id) openPhone(g.dodoLife?.pin);
                else if (isNear) enterHere();
                else guideTo(sp.id, scene && !shiftScene && scene.at === sp.id ? g.dodoLife?.pin : undefined);
              }}
              aria-label={`${info.text} · ${info.vi}`}
            >
              <b lang="zh-CN">
                {isGoal ? '★ ' : isDone ? '✓ ' : ''}
                {info.text}
              </b>
              <span>{info.vi}</span>
              {req > lv && <small>Lv.{req}</small>}
            </button>
          );
        })}

        {/* Neighborhood & active mission residents on the sidewalks */}
        {placedResidents.map(({ person, x, y }) => {
          if (escort && person.key === '389') return null;
          const isGoal =
            goals.has(person.key) ||
            (!!scene && !shiftScene && (scene.at === person.key || scenePerson?.key === person.key));
          return (
            <button
              key={person.key}
              type="button"
              className={s.npc}
              data-goal={isGoal}
              style={{ left: x, top: y }}
              aria-label={`Trò chuyện · ${person.name.vi} · ${person.lines[0].text}`}
              title={`${person.name.text} · ${person.name.vi}`}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => talkTo(person)}
            >
              <i
                style={{
                  backgroundPosition: spritePosition(person.tile),
                  animationDelay: `-${(person.tile % 9) * 0.32}s`,
                }}
              />
              <span data-goal={isGoal}>{isGoal ? '★' : '•••'}</span>
            </button>
          );
        })}

        {/* Active waypoint marker */}
        {waypoint && (
          <span className={s.waypointPin} style={{ left: waypoint.point.x, top: waypoint.point.y }} aria-hidden />
        )}

        {tapPing && (
          <span key={tapPing.id} className={s.ping} style={{ left: tapPing.x, top: tapPing.y }} aria-hidden />
        )}

        {catFollows(g) && <PixelCat target={pos} />}

        {escort && <div className={s.npc} style={{ left: pos.x + (facing.left ? -34 : 34), top: pos.y - 6, pointerEvents: 'none' }}
          role="img" aria-label="Bà Lâm dẫn Tiểu Tuyết về nhà">
          <i style={{ backgroundPosition: spritePosition(residentByKey.get('389')!.tile) }} />
          <span data-goal="true">林奶奶</span>
        </div>}
        {/* Animated Tiểu Tuyết */}
        <div
          role="img"
          aria-label="Tiểu Tuyết"
          className={s.hero}
          data-walking={walking}
          data-left={facing.row === 1 && facing.left}
          data-coat={g.dodoLife?.worn.includes('coat')}
          style={{ left: pos.x, top: pos.y }}
        >
          <i style={{ backgroundPositionY: `${[0, 48, 98.5][facing.row]}%` }} />
          {g.dodoSeasons?.bike && <span className={s.bike} aria-hidden/>}
        </div>
      </div>

      {(winter || season.index===3) && <Snowfall paused={blocked} />}
      {tet && <TetFestive paused={blocked} />}

      {/* Top HUD */}
      <header className={s.hud}>
        <button type="button" className={s.iconBtn} aria-label="Trở lại" onClick={() => close(false)}>
          <Icon name="arrow-left" size={18} />
        </button>

        <div className={s.profile}>
          <i aria-hidden />
          <div>
            <b>
              <span className={s.playerName}>{adminActive ? 'Admin · Thử' : 'Tiểu Tuyết'} </span><small>Lv.{lv}</small>
            </b>
            <span>
              {money(total(g.wallet))} <strong>✦</strong> {g.energy}/100
            </span>
          </div>
        </div>

        <button
          type="button"
          className={s.timeBtn}
          aria-label="Lịch hôm nay"
          onClick={() => {
            targetRef.current = null;
            setAgendaOpen(true);
            agendaRef.current?.showModal();
          }}
        >
          <b>{clock(g.time)}</b>
          <small>
            Ngày {g.day} · {shortShift(g)}
          </small>
        </button>

        <button type="button" className={s.exploreBtn} title="Bốn mùa · Làm thêm, gặp bạn và câu cá" onClick={()=>openSeasons()}>
          {season.festival?'Ngày hội':'Bốn mùa'} <b>{season.name} {season.date}</b>
        </button>
        <button type="button" className={s.exploreBtn+' '+s.freeRoam} title="Phố tự do (J)" onClick={() => openWorld()}>
          <Icon name="star" size={16}/> Phố tự do <b>{destinations.length || '∞'}</b>
        </button>
        {toggleTet && (
          <button
            type="button"
            className={s.tetBtn} aria-label="Tết"
            aria-pressed={tet}
            onClick={toggleTet}
            title="Bật hoặc tắt hiệu ứng Tết Nguyên Đán"
          >
            🏮<span className={s.seasonLabel}>Tết</span>
          </button>
        )}

        {tet && (
          <button
            type="button"
            className={s.wishBtn} aria-label="Chúc Tết"
            onClick={() => {
              const line = TET_WISHES[wishIndex.current % TET_WISHES.length];
              wishIndex.current += 1;
              speakLine(line);
            }}
            title="Nghe câu chúc Tết tiếng Trung"
          >
            🧨<span className={s.seasonLabel}>Chúc Tết</span>
          </button>
        )}

        <button
          type="button"
          className={s.switchBtn}
          onClick={() => openM50(activeM50?.id)}
          aria-label={'Hành trình thành phố ' + m50Count + '/50'}
          title="Mở lộ trình 50 nhiệm vụ (HSK 1 → HSK 6)"
        >
          {needsCareer(g) ? 'Chọn nghề' : <span className={s.longLabel}>🏆 Hành trình</span>} {m50Count}/50{activeM50 && mission50Status(g, activeM50.id) !== 'locked' && ' •'}
        </button>

        <button
          type="button"
          className={s.switchBtn + ' ' + s.mapTool}
          onClick={() => {
            targetRef.current = null;
            setMapOpen(true);
            mapDialogRef.current?.showModal();
          }}
          title="Xem sơ đồ phố và tìm nhanh địa điểm (M)" aria-label="Bản đồ"
        >
          <Icon name="target" size={15} /> <span className={s.longLabel}>Bản đồ</span>
        </button>

        <div className={s.tools}>
        <MusicControl className={s.iconBtn} />

        <button
          type="button"
          className={s.iconBtn}
          aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
          onClick={toggle}
        >
          <Icon name={muted ? 'muted' : 'volume'} size={18} />
        </button>

        <button type="button" className={s.iconBtn} aria-label="Về menu" onClick={menu}>
          <Icon name="menu" size={18} />
        </button>
        </div>
      </header>

      {warnings && <div className={s.warnings}>{warnings}</div>}

      {/* Quest Tracker + Phone */}
      <QuestTracker
        quests={quests}
        story={story}
        pin={pin}
        open={(section) => {
          selectTab(section);
          targetRef.current = null;
          setBoard(byDodo ? 'talk' : 'log');
        }}
      />

      <PhoneButton
        g={g}
        winter={winter}
        atScene={atScene}
        room={() => openPhone('#room')}
        open={() => openPhone(g.dodoLife?.pin)}
      />

      {phone !== undefined && (
        <Phone
          initial={phone}
          g={g}
          winter={winter}
          send={send}
          say={say}
          p={phone === '#room' && Math.hypot(pos.x - sites.tech.doorX, pos.y - sites.tech.doorY) <= 58 ? location('tech').point : canonicalPos}
          muted={muted}
          stopSpeech={stopSpeech}
          close={() => setPhone(undefined)}
          guide={(at, contact) => {
            setPhone(undefined);
            guideTo(at, contact === '#room' ? '#room' : contact ? '@' + contact : !shiftScene && scene?.at === at ? g.dodoLife?.pin : undefined);
          }}
        />
      )}

      {seasonPage && <SeasonBoard g={g} page={seasonPage} change={setSeasonPage} near={nearWorld}
        travel={seasonTrip} send={send} say={say} muted={muted}
        close={()=>{stopSpeech();setSeasonPage(undefined)}}
        farm={()=>{stopSpeech();setSeasonPage(undefined);if(nearWorld(farmGate))openWorld('farm');else guideTo(farmGate,undefined,'farm')}}
        sleep={()=>{
          stopSpeech();
          if(nearWorld('home'))send(seasonKey(g,'sleep','home','confirm'));
          setSeasonPage(undefined);
        }}/>}
      {selling && <FarmBuyer outside g={g} say={say} send={send} close={()=>{stopSpeech();setSelling(false)}}/>}
      {working && shiftOffer && <RetailCounter g={g} offer={shiftOffer} say={say} send={send} close={()=>{stopSpeech();setWorking(false)}}/>}
      {worldTab === 'farm' && nearWorld(farmGate) ? (
        <FarmMap g={g} send={send} say={say} stopSpeech={stopSpeech}
          exit={() => setWorldTab(undefined)}
          market={() => { setPin('harvest'); setWorldTab(undefined); guideTo('market'); }}
          meet={id => { setPin(id); setWorldTab(undefined); guideTo('dodo'); }}
          home={() => { setWorldTab(undefined); guideTo('home'); }}/>
      ) : worldTab && <OpenCityPanel g={g} tab={worldTab} select={setWorldTab}
        close={() => setWorldTab(undefined)} muted={muted} say={say} stopSpeech={stopSpeech}
        send={send} near={nearWorld}
        journey={() => { setWorldTab(undefined); openM50(activeM50?.id); }}
        guide={(at, tab) => { setWorldTab(undefined); guideTo(at, undefined, tab); }}
      />}

      {board && (
        <QuestBoard
          winter={winter}
          g={g}
          story={story}
          send={send}
          quests={quests}
          talking={board === 'talk'}
          say={say}
          meet={meetDodo}
          muted={muted}
          initialM50Id={m50OpenId}
          missionPoint={atM50 && missionTarget ? location(missionTarget).point : undefined}
          phone={() => {
            setBoard(undefined);
            openPhone('');
          }}
          tab={tab}
          select={selectTab}
          pin={pin}
          setPin={setPin}
          close={() => {
            setM50OpenId(undefined);
            setBoard(undefined);
          }}
          act={(action, id) =>
            send(
              id === 'story'
                ? ['dodo', 'story', action, story.id, meetingPoint.x, meetingPoint.y].join(':')
                : ['dodo', action, id, meetingPoint.x, meetingPoint.y].join(':'),
            )
          }
          storyGuide={(key) => {
            setBoard(undefined);
            if (key === 'bike') {
              setSelectedSite(g.at === 'cafe' ? 'home' : 'cafe');
              setMapOpen(true);
              mapDialogRef.current?.showModal();
            } else {
              guideTo(key);
            }
          }}
          guide={(id, key) => {
            setBoard(undefined);
            if (id==='harvest' && key==='market') guideTo('market');
            else if (id === 'crops' || id === 'animals' || id==='harvest') guideTo(farmGate, undefined, 'farm');
            else guideTo(id === 'items' ? 'home' : key);
          }}
        />
      )}

      {venue && (
        <VenueVisit
          winter={winter}
          g={g}
          id={venue}
          name={nameFor(venue, owner)}
          say={say}
          close={() => setVenue('')}
          story={storyVenue}
          buyFood={() => send(['dodo', 'life', 'food', 'pets', doors.pets.x, doors.pets.y].join(':'))}
          answer={(answer) => send(['dodo', 'visit', venue, doors[venue].x, doors[venue].y, answer].join(':'))}
          next={() => {
            if (storyVenue) {
              setVenue('');
              setPin('story');
              selectTab('story');
              setBoard('log');
              return;
            }
            const routes = quests.filter(q => (q.id === 'shops' || q.id === 'places') &&
              (q.status === 'active' || q.status === 'ready'));
            const route = routes.find(q => q.id === pin) ?? routes.find(q => q.targets.some(t => t.key === venue));
            if (route) {
              const nextShop = route.targets.find(t => !t.done);
              setVenue('');
              setPin(route.id);
              if (nextShop) guideTo(nextShop.key);
              else meetDodo();
              return;
            }
            const nextSpot = listedSites.find((sp) => venues[sp.id] && !completed.has(sp.id) && sp.id !== venue);
            setVenue('');
            if (nextSpot) guideTo(nextSpot.id);
            else meetDodo();
          }}
        />
      )}

      {chat && (
        <ResidentChat person={chat} muted={muted} say={say} onClose={() => {
          stopSpeech();
          setChat(undefined);
        }} />
      )}

      {/* Speech / Info status pill */}
      {(speech || waypoint || g.time >= 1200) && (
        <div className={s.toast} role="status">
          {speech ? (
            <div className={s.speechRow}>
              <button type="button" onClick={() => say(speech.line)}>
                {speech.speaker && (
                  <small>
                    {speech.speaker.name.text} · {speech.speaker.name.vi}
                  </small>
                )}
                <strong lang="zh-CN">{speech.line.text}</strong> {speech.line.pinyin} · {speech.line.vi}
              </button>
              {speech.speaker && (
                <button
                  type="button"
                  className={s.nextLineBtn}
                  aria-label="Trò chuyện tiếp"
                  onClick={() => talkTo(speech.speaker!)}
                >
                  <Icon name="chevron-right" size={18} />
                </button>
              )}
            </div>
          ) : waypoint ? (
            <button type="button" onClick={() => { targetRef.current = null; setWaypoint(undefined); }}>
              <Icon name="target" size={15} /> {escort && waypoint.at === 'home' ? 'Theo bà Lâm đến số 18' : 'Đang đi tới ' + (waypoint.world === 'farm' ? 'Nông trại ven hồ' : waypoint.label)} · Chạm để dừng
            </button>
          ) : (
            <button type="button" onClick={() => guideTo('home')}>
              Đã qua 20:00 · Về nhà nghỉ nhé!
            </button>
          )}
        </div>
      )}

      {/* Bottom Action Button */}
      <nav className={s.actions} aria-label="Tương tác địa điểm">
        {idle && nearWorld('park') && <button type="button" className={s.enterBtn} onClick={()=>openSeasons('lake')}><span>钓鱼</span><b>Câu cá</b></button>}
        {idle && jobIds.filter(nearWorld).map(job=><button type="button" key={job} className={s.enterBtn} onClick={()=>openSeasons(job)}>
          <span>兼职</span><b>Làm thêm · {places[job]}</b>
        </button>)}
        {idle && shiftOffer && nearWorld(shiftOffer.trade) && <button type="button" className={s.enterBtn} onClick={()=>setWorking(true)}>
          <span>1 giờ</span><b>Nhận ca · ¥{shiftOffer.yuan}</b>
        </button>}
        {idle && nearWorld('market') && g.dodoWorld?.farm && <button type="button" className={s.enterBtn} onClick={()=>setSelling(true)}>
          <span lang="zh-CN">收购</span><b>Bán nông sản</b>
        </button>}
        {idle && nearWorld(farmGate) && <button type="button" className={s.enterBtn} onClick={()=>openWorld('farm')}>
          <span lang="zh-CN">农场</span><b>Vào nông trại</b>
        </button>}
        {idle && nearbyTrips.map(t => <button type="button" className={s.enterBtn} key={t.id}
          onClick={() => openWorld(t.id)}><span>★</span><b>{t.title}</b></button>)}
        {atM50 && activeM50 && mission50Status(g, activeM50.id) !== 'locked' && idle && (
          <button
            type="button"
            className={s.enterBtn}
            onClick={() => {
              if (!g.dodoMissions50?.active) send(`dodo:m50:start:${activeM50.id}`);
              openM50(activeM50.id);
            }}
          >
            <span>#{activeM50.id}</span>
            <b>{activeM50.title}</b>
          </button>
        )}
        {atScene && scene && (
          <button type="button" className={s.enterBtn} onClick={() => openPhone(g.dodoLife?.pin)}>
            <span lang="zh-CN">{scenePerson?.name.text ?? nameFor(scene.at, owner).text}</span>
            <b>Nhiệm vụ · {scene.task}</b>
            <kbd>E</kbd>
          </button>
        )}
        {!atScene && byDodo && idle && (
          <button type="button" className={s.enterBtn} onClick={meetDodo}>
            <span lang="zh-CN">多多</span>
            <b>Gặp Dodo</b>
            <kbd>E</kbd>
          </button>
        )}
        {!atScene && !byDodo && nearbyResident && idle && (
          <button type="button" className={s.enterBtn} onClick={() => talkTo(nearbyResident.person)}>
            <span lang="zh-CN">{nearbyResident.person.name.text}</span>
            <b>{goals.has(nearbyResident.person.key) ? 'Gặp' : 'Trò chuyện với'} {nearbyResident.person.name.vi}</b>
            {residentFirst && <kbd>E</kbd>}
          </button>
        )}
        {!atScene && !byDodo && here && idle && (
          <button type="button" className={s.enterBtn} onClick={enterHere}>
            <span lang="zh-CN">{nameFor(here, owner).text}</span>
            <b>
              {locked
                ? 'Cấp ' + minimum(here)
                : (venues[here] ? 'Luyện từ · ' : 'Vào ') + nameFor(here, owner).vi + arrival}
            </b>
            {!residentFirst && <kbd>E</kbd>}
          </button>
        )}
      </nav>

      {/* Zoom controls */}
      <div className={s.zoomBox}>
        <button
          type="button"
          aria-label="Phóng to"
          onClick={() => setZoom((z) => clamp(Number((z + 0.2).toFixed(2)), 0.75, 1.9))}
        >
          +
        </button>
        <button
          type="button"
          aria-label="Thu nhỏ"
          onClick={() => setZoom((z) => clamp(Number((z - 0.2).toFixed(2)), 0.75, 1.9))}
        >
          −
        </button>
      </div>

      {/* Virtual Joystick */}
      <div
        className={s.pad}
        aria-label="Cần di chuyển"
        onPointerDown={(e) => {
          joyActive.current = e.pointerId;
          e.currentTarget.setPointerCapture(e.pointerId);
          targetRef.current = null;
          updateJoystick(e);
        }}
        onPointerMove={(e) => {
          if (joyActive.current === e.pointerId) updateJoystick(e);
        }}
        onPointerUp={(e) => {
          if (joyActive.current === e.pointerId) {
            joyActive.current = null;
            stickRef.current = { x: 0, y: 0 };
            setStickUi({ x: 0, y: 0 });
          }
        }}
        onPointerCancel={() => {
          joyActive.current = null;
          stickRef.current = { x: 0, y: 0 };
          setStickUi({ x: 0, y: 0 });
        }}
      >
        <span>▲</span>
        <span>▼</span>
        <span>◀</span>
        <span>▶</span>
        <i style={{ transform: `translate(${stickUi.x * 78}%, ${stickUi.y * 78}%)` }} />
      </div>

      {/* New City Overview Map & Transit Dialog */}
      <dialog ref={mapDialogRef} className={s.mapDialog} aria-label="Bản đồ khu phố DoDo" onClose={() => setMapOpen(false)}>
        <header>
          <h2>Khu phố DoDo</h2>
          <div className={s.seasonRow}>
            {toggleTet && (
              <button type="button" role="switch" aria-checked={tet} onClick={toggleTet}>
                🏮 Tết · {tet ? 'Bật' : 'Tắt'}
              </button>
            )}
            <button type="button" role="switch" aria-checked={winter} onClick={toggleWinter}>
              ❄ Noel · {winter ? 'Bật' : 'Tắt'}
            </button>
            <button type="button" aria-label="Đóng bản đồ" onClick={() => mapDialogRef.current?.close()}>
              <Icon name="x" />
            </button>
          </div>
        </header>
        {toggleAdmin && <div className={s.importPanel}>
          <div>
            <strong>Admin · Hoàn thành mọi nhiệm vụ</strong>
            <small>{adminActive ? 'Đang thử tất cả địa điểm. Tiến độ thử không được lưu.' : 'Mở mọi địa điểm trong phiên thử riêng.'}</small>
          </div>
          <Link href="/game/map-editor/pixel" className={s.adminMapLink}>
            Sửa bản đồ
          </Link>
          <button type="button" role="switch" aria-checked={adminActive}
            aria-label="Hoàn thành mọi nhiệm vụ" onClick={toggleAdmin}>
            {adminActive ? 'Tắt chế độ thử' : 'Bật chế độ thử'}
          </button>
        </div>}
        <MapImport />
        <div className={s.mapBody}>
          <div className={s.miniMap}>
            <img src={layout.image} alt="Sơ đồ khu phố DoDo" draggable={false} />
            <span
              className={s.miniYou}
              style={{ left: `${(pos.x / NEW_MAP_W) * 100}%`, top: `${(pos.y / NEW_MAP_H) * 100}%` }}
              title="Vị trí Tiểu Tuyết"
            />
            {mapPins.map((sp) => (
              <button
                key={sp.id}
                type="button"
                className={s.miniPin}
                data-selected={selectedSite === sp.id}
                data-goal={goals.has(sp.id)}
                style={{ left: `${(sp.x / NEW_MAP_W) * 100}%`, top: `${(sp.y / NEW_MAP_H) * 100}%` }}
                onClick={() => setSelectedSite(sp.id)}
                title={nameFor(sp.id, owner).vi}
              >
                {goals.has(sp.id) ? '★' : ''}
                {nameFor(sp.id, owner).text}
              </button>
            ))}
          </div>
          <div className={s.mapSide}>
            <div className={s.siteList}>
              <button type="button" onClick={() => guideTo('dodo')}>
                <b>多多</b> Dodo · Nhiệm vụ
              </button>
              <button type="button" onClick={()=>guideTo(farmGate,undefined,'farm')}>
                <b>农场</b> Nông trại ven hồ{theft && ' · Tìm trộm'}
              </button>
              {g.dodoWorld?.farm && <button type="button" onClick={()=>guideTo('market')}>
                <b>收购</b> Siêu thị · Bán nông sản
              </button>}
              {listedSites.map((sp) => {
                const info = nameFor(sp.id, owner);
                return (
                  <button
                    key={sp.id}
                    type="button"
                    data-selected={selectedSite === sp.id}
                    data-goal={goals.has(sp.id)}
                    onClick={() => setSelectedSite(sp.id)}
                  >
                    <b lang="zh-CN">{goals.has(sp.id) ? '★ ' : completed.has(sp.id) ? '✓ ' : ''}{info.text}</b>
                    <span>{info.vi}</span>
                  </button>
                );
              })}
            </div>
            {selectedSite && (
              <div className={s.selectedCard}>
                <button type="button" className={s.speakSite} onClick={() => say(nameFor(selectedSite, owner))}>
                  <Icon name="volume" size={16} />
                  <strong lang="zh-CN">{nameFor(selectedSite, owner).text}</strong>
                  <span>{nameFor(selectedSite, owner).pinyin} · {nameFor(selectedSite, owner).vi}</span>
                </button>
                {lv < minimum(selectedSite) && (
                  <p>
                    Tích lũy XP để mở ở cấp{' '}
                    {locations[selectedSite][3]}.
                  </p>
                )}
                <div className={s.selectedBtns}>
                  {adminActive && (venues[selectedSite] || doors[selectedSite]) && (
                    <button type="button" className={s.goBtn} onClick={() => visitNow(selectedSite)}>
                      Vào ngay
                    </button>
                  )}
                  <button type="button" className={s.goBtn} onClick={() => guideTo(selectedSite)}>
                    Dẫn đường đi bộ
                  </button>
                  {transitOptions.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={!!opt.disabled}
                      onClick={() => {
                        mapDialogRef.current?.close();
                        send(opt.key);
                      }}
                    >
                      {opt.label} <small>{opt.disabled || opt.note}</small>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </dialog>

      {/* Day Plan Dialog */}
      <dialog ref={agendaRef} className={s.agenda} aria-label="Lịch hôm nay" onClose={() => setAgendaOpen(false)}>
        <header>
          <h2>Lịch hôm nay</h2>
          <button type="button" aria-label="Đóng lịch" onClick={() => agendaRef.current?.close()}>
            <Icon name="x" />
          </button>
        </header>
        {agendaOpen && <DayPlan g={g} />}
        <div className={s.agendaBtns}>
          {(['home', 'dodo', workSite ?? 'cafe', ...(workSite==='market'?[]:['market']), 'tea', ...(hasCat(g) && !foodLeft(g) ? ['pets'] : [])] as const).map(
            (at) => (
              <button
                key={at}
                type="button"
                onClick={() => {
                  agendaRef.current?.close();
                  guideTo(at,undefined,trade==='farm' && at===workSite ? 'farm' : undefined);
                }}
              >
                {at === 'dodo' ? 'Dodo' : trade && at===workSite ? professions[trade].name : nameFor(at, owner).vi}
              </button>
            ),
          )}
        </div>
      </dialog>
    </main>
  );
}
