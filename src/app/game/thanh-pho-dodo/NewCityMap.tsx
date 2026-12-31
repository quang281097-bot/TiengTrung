'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode, type RefObject } from 'react';
import Icon from '../../../components/ui/Icon';
import { MusicControl } from '../MusicControl';
import type { Phrase } from '../gameWords';
import { pressedKey } from '../pressedKey';
import { clock, level, money, word, type Game, type QuestId } from '../life/model';
import { PixelCat } from '../life/PixelCat';
import { CatLook } from './Doll';
import { currentAvatar } from './avatar';
import { HeroSprite, ResidentSprite } from '../life/Sprites';
import { locations, place, walkingMinutes } from '../life/travel';
import { total } from '../life/wallet';
import { DayPlan, shortShift } from './DayPlan';
import { Dodo } from './Dodo';
import { QuestBoard, QuestTracker, type BoardTab } from './DodoBoard';
import { useReading } from './Reading';
import { MissionTalk, MissionTracker, missionHost, missionNow } from './MissionTalk';
import { Phone, PhoneButton } from './Phone';
import { Snowfall } from './Snowfall';
import { TetFestive } from './TetFestive';
import { VenueVisit } from './VenueVisit';
import { cityCommands } from './cityGame';
import { catalog, currentScene, location } from './cityLife';
import { doors, plaza, venues } from './districts';
import { EAST_SITE_IDS, NEW_MAP_H, NEW_MAP_W, PRIMARY_SITE_IDS, canMeetDodo, dodoApproach, tourStop } from './newCityLayout';
import { MapImport, useCityLayout } from './CityMapProvider';
import { actorBounds, arrangePins, type Pin } from './miniMapPins';
import { catFollows, foodLeft, hasCat, missingCat } from './petCare';
import { journeyMissions, mission50Status, nextMission50, target50, retailShift, type Mission50Step } from './missions50';
import { needsCareer, professions, tradeOf } from './professions';
import { RetailCounter } from './WorkTicket';
import { meetingPoint, quest, dailyQuestIds } from './quests';
import { ResidentChat } from './ResidentChat';
import { memory, sequels, waiting as waitingLetters } from './letters';
import { personAt, residentByKey, townVisitors, type Resident } from './residents';
import { questions } from './storyPages';
import { lesson, visitXp } from './visits';
import { storyView } from './windowStory';
import { OpenCityPanel, Landmark, type WorldTab } from './OpenCityPanel';
import { FarmMap } from './FarmMap';
import { FarmBuyer } from './FarmBuyer';
import { farmGate, farmReady, farmCare } from './farm';
import { postcard, stageOf, trails, tripView } from './openCity';
import { CityBackdrop, useCityCamera } from './CityCamera';
import SeasonBoard, {type SeasonPage} from './SeasonBoard';
import { calendar, jobIds, locals, places, seasonKey } from './seasons';
import { streetResidents, useResidentWalk } from './useResidentWalk';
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
type Waypoint = { at: string; point: Point; label: string; phone?: string; world?: WorldTab; season?:SeasonPage; mission?: boolean };
type PlacedResident = { person: Resident; x: number; y: number };

const minimum = (id: string) => locations[id]?.[3] ?? 1;
const nameFor = (id: string, owner: boolean) =>
  id === 'store' && owner ? ownShop : venues[id] ? word(venues[id].name) :
    id === 'plaza' || id === farmGate ? location(id).name : place(id);

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

// Both map sizes share the same street coordinates. The small one crops to the trip.
function MapRoute({player,route,image}: {player:Point;route:Point[];image?:string}) {
  if(!route.length)return null;
  const points=[player,...route];
  const goal=route[route.length-1];
  let width=NEW_MAP_W,height=NEW_MAP_H,x=0,y=0;
  if(image){
    const xs=points.map(p=>p.x), ys=points.map(p=>p.y);
    const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
    const scale=Math.min(1,Math.max(.24,(right-left)/width*1.28,(bottom-top)/height*1.28));
    width*=scale;
    height*=scale;
    x=clamp((left+right-width)/2,0,NEW_MAP_W-width);
    y=clamp((top+bottom-height)/2,0,NEW_MAP_H-height);
  }
  const path=points.map(p=>p.x+','+p.y).join(' ');
  return <svg className={s.mapRoute} aria-hidden="true" viewBox={[x,y,width,height].join(' ')} preserveAspectRatio="none">
    {image && <image href={image} width={NEW_MAP_W} height={NEW_MAP_H}/>}
    <polyline points={path} stroke="#50342b" strokeWidth={image?5:6}/>
    <polyline points={path} stroke="#ffeb73" strokeWidth={image?2.5:3.5}/>
    <circle cx={goal.x} cy={goal.y} r={width*(image ? .042 : .014)} fill="#ffcb36" stroke="#542f1d" strokeWidth="2"/>
    {image && <circle cx={player.x} cy={player.y} r={width*.033} fill="#ed443d" stroke="white" strokeWidth="2"/>}
  </svg>;
}

// Names of neighboring places share the pavement. Spread them so that every one
// stays readable, on the street and in the diagram alike.
function useSpreadSigns(box: RefObject<HTMLElement>, sites: Point[], shown = true, obstacles?: Pin[]) {
  const obstaclesOnStreet = !!obstacles;
  const [size, setSize] = useState<{ width: number; height: number; pins: Pin[] }>();
  useEffect(() => {
    const map = box.current;
    if (!shown || !map) return;
    const signs = Array.from(map.querySelectorAll<HTMLElement>('[data-sign]'));
    const layout = () => {
      const width = map.clientWidth, height = map.clientHeight;
      if (!width || !height || signs.length !== sites.length) return;
      // Measure only on resize, never on each movement of the player.
      const scale = obstaclesOnStreet ? 1.1 : 1;
      const pins = sites.map((site, i) => ({
        x: site.x / NEW_MAP_W * width, y: site.y / NEW_MAP_H * height,
        width: Math.ceil(signs[i].offsetWidth * scale), height: Math.ceil(signs[i].offsetHeight * scale),
      }));
      setSize({ width, height, pins });
    };
    const observer = new ResizeObserver(layout);
    observer.observe(map);
    signs.forEach(sign => observer.observe(sign));
    return () => observer.disconnect();
  }, [box, sites, shown, obstaclesOnStreet]);
  return useMemo(() => size && shown ? arrangePins(size.pins, size.width, size.height, obstacles) : [],
    [size, shown, obstacles]);
}

type Props = {
  adminActive?: boolean;
  trial?: boolean;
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
  fashionEntry?:boolean;
  // Free play shows the whole city from the first day.
  roam?: boolean;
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
  trial = false,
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
  fashionEntry=false,
  roam=false,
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
  const {t, short, pinyin, meaning} = useReading();
  const agendaRef = useRef<HTMLDialogElement>(null);
  const mapDialogRef = useRef<HTMLDialogElement>(null);
  const miniMapRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);

  const layout = useCityLayout();
  const { sites, residents, slots, dodo, isWalkable, siteAnchor, pavement, routeTo, slide } = layout;
  const [startAtShop]=useState(fashionEntry);
  const initialPos = useMemo(() => layout.spawnFor(startAtShop?'fashion':g.at), [layout, g.at,startAtShop]);
  const posRef = useRef<Point>(initialPos);
  const keysRef = useRef(new Set<string>());
  const stickRef = useRef({ x: 0, y: 0 });
  const facingRef = useRef<{ row: 0 | 1 | 2; left: boolean }>({ row: 2, left: false });
  const walkingRef = useRef(false);
  const [chat, setChat] = useState<Resident>();

  const [pos, setPos] = useState<Point>(initialPos);
  const [facing, setFacing] = useState<{ row: 0 | 1 | 2; left: boolean }>({ row: 2, left: false });
  const [walking, setWalking] = useState(false);
  const [stickUi, setStickUi] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1.1);

  const [agendaOpen, setAgendaOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState(initial || '');
  const [venue, setVenue] = useState('');
  const [board, setBoard] = useState<'talk' | 'log'>();
  const [tab, selectTab] = useState<BoardTab>('m50');
  const [m50OpenId, setM50OpenId] = useState<number>();
  const [talk, setTalk] = useState<number>();
  const [phone, setPhone] = useState<string>();
  const [waypoint, setWaypoint] = useState<(Waypoint & {end:Point})>();
  const [sample,setSample]=useState(initialPos);
  // The player dot moves every frame. Limit street searches while walking.
  useEffect(()=>{
    if(!walking || !waypoint)return;
    setSample(posRef.current);
    const id=window.setInterval(()=>setSample(posRef.current),250);
    return ()=>window.clearInterval(id);
  },[walking,waypoint]);
  const origin=walking && !mapOpen?sample:pos;
  const route=useMemo(()=>waypoint?routeTo(origin,waypoint.end):[],[waypoint,origin,routeTo]);
  const [selling,setSelling] = useState(false);
  const [working,setWorking]=useState(false);
  const shiftOffer=useMemo(()=>retailShift(g),[g]);
  const trade=tradeOf(g);
  const workSite=trade && professions[trade].site;
  const [worldTab, setWorldTab] = useState<WorldTab>();
  const [seasonPage, setSeasonPage]=useState<SeasonPage|undefined>(startAtShop?'fashion':seasonsOpen?'today':undefined);
  const season=calendar(g.day);
  const letters=g.dodoSeasons?.mail?waitingLetters(g.dodoSeasons.mail,g.day):[];
  const invitation=letters.find(id=>sequels[id].person===chat?.key);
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
  const mission = useMemo(() => activeM50 && missionNow(g, activeM50), [g, activeM50]);
  const missionOpen = !!activeM50 && mission50Status(g, activeM50.id) !== 'locked';
  // A chapter is read with Dodo and the neighbors, wherever the mission itself takes place.
  const reading = mission?.step?.condition === 'chapter' && !!mission.reason;
  const missionKey = !activeM50 || !mission ? '' : activeM50.id + ':' + mission.index
    + (reading ? ':' + story.status + ':' + story.next?.target : '');
  const missionPerson = activeM50 && missionHost(activeM50, mission?.step);
  const host = missionOpen ? missionPerson?.key : undefined;
  const escort = g.dodoMissions50?.active?.id === 1 && missionTarget === 'home';
  const m50Count = g.dodoMissions50?.completed.length ?? 0;
  // The first five missions keep one task on screen. Free play opens everything.
  const novice = !!g.dodoMissions50 && m50Count < 5 && !roam && !seasonsOpen && !adminActive
    && !g.dodoSeasons && !g.dodoWorld;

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

  // All visible sites on the new map: 11 primary landmarks + 12 eastern buildings + pets (if player has a cat) + any active mission/quest target site.
  const visibleSites = useMemo(() => {
    const ids = new Set<string>([...PRIMARY_SITE_IDS, ...EAST_SITE_IDS, farmGate]);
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

  const mapPositions = useSpreadSigns(miniMapRef, mapPins, mapOpen);
  // The farm has its own sign. Destinations keep their exact place.
  const signs = useMemo(() => mapPins.filter(pin => pin.id !== farmGate)
    .sort((a, b) => Number(goals.has(b.id)) - Number(goals.has(a.id))), [mapPins, goals]);

  // Some venues share a storefront. List every one without
  // stacking all their markers over the same few pixels on the map.
  const listedSites = useMemo(() => {
    const ids = new Set<string>([...PRIMARY_SITE_IDS, ...Object.keys(doors), ...Object.keys(venues)]);
    return [...ids].filter(id => sites[id]).map(siteAnchor);
  }, [sites, siteAnchor]);

  const street = useMemo(() => streetResidents(g, layout), [g, layout]);
  // Contacts and mission speakers always appear, even on their day off.
  const waiting = useMemo(() => new Set([...goals, host, story.lessonAt?.key, waypoint?.at]
    .filter((key): key is string => !!key)), [goals, host, story.lessonAt, waypoint?.at]);
  const walkers=useResidentWalk(g,layout,waiting,paused || !!chat || talk !== undefined || !!seasonPage || !!worldTab || !!board || !!venue || phone!==undefined || mapOpen || agendaOpen);
  const placedResidents = useMemo<PlacedResident[]>(() => {
    const result: PlacedResident[] = [];
    const seen = new Set<string>();

    for (const [key, pt] of Object.entries(residents)) {
      if (!street.has(key) && !waiting.has(key)) continue;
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

    // Someone without a fixed spot comes along to the place where they ask.
    const door = host && !seen.has(host) ? sites[mission?.step?.at ?? ''] : undefined;
    if (door) result.push({ person: residentByKey.get(host!)!, ...pavement({ x: door.doorX - 28, y: door.doorY + 6 }) });

    for(const {id} of locals){
      const person=residentByKey.get(id);
      const point=walkers[id];
      if(!person || !point || waiting.has(id))continue;
      const item=result.find(r=>r.person.key===id);
      if(item)Object.assign(item,point);
      else if(!result.some(r=>r.person.tile===person.tile))result.push({person,...point});
    }
    // A route to a walker must end where they stopped, even away from home.
    const destination = waypoint && result.find(item => item.person.key === waypoint.at);
    if (destination) Object.assign(destination, waypoint.point);
    return result;
  }, [street, goals, waiting, host, mission?.step?.at, scene, shiftScene, scenePerson, story.lessonAt, waypoint, residents, sites, slots, pavement,walkers]);

  const heroX = Math.round(pos.x / 16) * 16;
  const heroY = Math.round(pos.y / 16) * 16;
  const obstacles = useMemo(() => {
    const bounds = [actorBounds(heroX, heroY, 'hero'), actorBounds(dodo.x, dodo.y, 'dodo')];
    for (const { person, x, y } of placedResidents) {
      if (!escort || person.key !== '389') bounds.push(actorBounds(x, y, 'resident'));
    }
    if (escort) bounds.push(actorBounds(heroX + (facing.left ? -34 : 34), heroY - 6, 'resident'));
    return bounds;
  }, [heroX, heroY, dodo, placedResidents, escort, facing.left]);
  const streetPositions = useSpreadSigns(worldRef, signs, true, obstacles);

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
        const spot = residents[townVisitors.get(at)?.resident ?? at];
        if (spot) return { point: spot, label: p.name.vi };
        if (p.shop && sites[p.shop]) {
          const sa = sites[p.shop];
          return { point: { x: sa.doorX, y: sa.doorY }, label: p.name.vi };
        }
        return { point: slots[0], label: p.name.vi };
      }
      const sa = siteAnchor(at);
      return { point: { x: sa.doorX, y: sa.doorY }, label: nameFor(at, owner).vi };
    },
    [residentPosByKey, residents, owner, dodo, sites, slots, siteAnchor],
  );

  const blocked = talk !== undefined || !!seasonPage || (working && !!shiftOffer) || selling || !!worldTab || paused || agendaOpen || mapOpen || !!venue || !!board || !!chat || phone !== undefined;
  const blockedRef = useRef(blocked);
  blockedRef.current = blocked;

  const byDodo = canMeetDodo(pos, dodo, visibleSites);

  const nearbyResident = useMemo(() => {
    let best: PlacedResident | undefined;
    let bestDist = Infinity;
    for (const item of placedResidents) {
      if (escort && item.person.key === '389') continue; // She walks along instead.
      const d = Math.hypot(pos.x - item.x, pos.y - item.y);
      if (d <= 56 && d < bestDist) {
        best = item;
        bestDist = d;
      }
    }
    return best;
  }, [pos.x, pos.y, placedResidents, escort]);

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
  const idle = !walking;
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
  const farmSignY = farmEntrance.doorY - 64;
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

  // Where a step of the current mission can be done, sent as its city coordinates.
  const missionSpot = (step: Mission50Step) => {
    if (!activeM50) return undefined;
    const at = step.at ?? activeM50.at;
    if (step.condition === 'chapter') return location(at).point;
    const { point } = resolveTarget(at);
    const gap = Math.hypot(pos.x - point.x, pos.y - point.y);
    const beside = nearbyResident?.person.key;
    // Bà Lâm waits beside the gate, so the walk home ends at the door itself.
    const arrived = activeM50.id === 1 && step.condition === 'arrive' ? gap <= 30
      : gap <= 42 || here === at || beside === at
        // The person who gives the mission asks right there when the place is a few steps away.
        || (step.mode !== 'check' && beside === missionHost(activeM50, step)?.key && gap <= 130);
    return arrived ? location(at).point : undefined;
  };
  const m50Point = mission?.step && missionSpot(mission.step);
  const atM50 = missionOpen && !!m50Point;
  // Everything except work inside a building happens in the conversation.
  const askHere = atM50 && !mission?.inside && !reading;

  const openM50 = useCallback((missionId?: number) => {
    setSpeech(undefined);
    setM50OpenId(missionId);
    selectTab('m50');
    setBoard('log');
  }, []);

  // Check if player arrived at a waypoint
  const atWaypoint = !!waypoint && (waypoint.mission && waypoint.at === missionTarget ? atM50 :
    waypoint.at === 'dodo' ? byDodo :
    waypoint.world === 'farm' || waypoint.season ? nearWorld(waypoint.at) :
    Math.hypot(pos.x - waypoint.point.x, pos.y - waypoint.point.y) <= 58);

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
  const initialHandled = useRef(false);
  const led = useRef('');
  useEffect(() => {
    posRef.current = initialPos;
    setPos(initialPos);
    initialHandled.current = false;
    led.current = '';
    setWaypoint(undefined);
    setSpeech(undefined);
  }, [initialPos]);

  // A pin draws a route from the current location. Only the controls can move the hero.
  const markDestination = useCallback((target: Waypoint) => {
    const start = posRef.current;
    const end = target.at === 'dodo' ? dodoApproach(dodo, visibleSites,
      p => isWalkable(p.x, p.y) && routeTo(start, p).length > 0) : target.point;
    setWaypoint({ ...target, end });
  }, [dodo, visibleSites, isWalkable, routeTo]);

  const openPhone = useCallback((id = '') => {
    setSpeech(undefined);
    setPhone(id);
  }, []);

  const underway = !!g.dodoMissions50?.active || novice;
  const guideTo = useCallback(
    (at: string, phoneId?: string, world?: WorldTab) => {
      const target = resolveTarget(at);
      // Reaching the current mission starts its conversation, however the path was chosen.
      markDestination({ at, point: target.point, label: target.label, phone: phoneId, world,
        mission: underway && at === missionTarget && !phoneId && !world });
      setMapOpen(false);
      mapDialogRef.current?.close();
    },
    [resolveTarget, markDestination, underway, missionTarget],
  );
  const guideMission = useCallback(() => {
    if (!missionTarget) return;
    led.current = missionKey;
    const { point, label } = resolveTarget(missionTarget);
    markDestination({ at: missionTarget, point, label, mission: true });
  }, [missionTarget, missionKey, resolveTarget, markDestination]);
  const openTalk = useCallback(() => {
    if (!activeM50) return;
    led.current = missionKey;
    setSpeech(undefined);
    setWaypoint(undefined);
    if (!g.dodoMissions50?.active) send('dodo:m50:start:' + activeM50.id);
    setTalk(activeM50.id);
  }, [activeM50, missionKey, g.dodoMissions50?.active, send]);

  const openWorld = useCallback((tab: WorldTab = 'square') => {
    setWaypoint(undefined);
    setSpeech(undefined);
    setWorldTab(tab);
  }, []);
  const openSeasons = useCallback((page: SeasonPage = 'today') => {
    setSpeech(undefined);
    setWaypoint(undefined);
    setSeasonPage(page);
  }, []);
  function seasonTrip(at:string,page:SeasonPage){
    const door=sites[at];
    if(!door)return;
    stopSpeech();
    setSeasonPage(undefined);
    const point={x:door.doorX,y:door.doorY};
    markDestination({at,point,label:places[at],season:page});
  }
  function openStory() {
    setTalk(undefined);
    setSpeech(undefined);
    setPin('story');
    selectTab('story');
    setBoard(byDodo ? 'talk' : 'log');
  }
  const guideStory = useCallback(() => {
    const next = story.status === 'active' ? storyTarget : story.status === 'locked' ? undefined : 'dodo';
    if (next && next !== 'bike') guideTo(next);
  }, [story.status, storyTarget, guideTo]);
  // The one way forward: choose a career, earn the missing XP, talk, or follow the path.
  function goMission() {
    if (!activeM50) openM50(m50Count === 50 ? 50 : undefined);
    else if (!missionOpen) openSeasons();
    else if (reading) openStory();
    else if (atM50) openTalk();
    else {
      if (!g.dodoMissions50?.active) send('dodo:m50:start:' + activeM50.id);
      guideMission();
    }
  }
  // New players always have the next mission under way and see the path to it.
  // Unpinning the path lasts until the step changes.
  const idleMission = novice && missionOpen && !g.dodoMissions50?.active ? activeM50?.id : undefined;
  useEffect(() => {
    if (idleMission && !blocked) send('dodo:m50:start:' + idleMission);
  }, [idleMission, blocked, send]);
  useEffect(() => {
    if (!novice || idleMission || initial || blocked || waypoint || !missionOpen || led.current === missionKey) return;
    led.current = missionKey;
    if (reading) return guideStory();
    if (askHere) return openTalk();
    if (atM50) return;
    guideMission();
    if (missionKey === '1:0') speakLine(word('你好！请过来一下。|Chào cháu! Lại đây với bà một chút nào.'), residentByKey.get('389'));
  }, [novice, idleMission, initial, blocked, waypoint, missionOpen, missionKey, reading, guideStory, askHere, atM50, openTalk, guideMission, speakLine]);

  // The first grocery trip starts with Tiểu Châu outside the store.
  // A resident is a waypoint, never a storefront in the list.
  useEffect(() => {
    if (!initial || initialHandled.current) return;
    initialHandled.current = true;
    guideTo(initial === 'market' && g.dodoMissions50?.active?.id === 3 && missionTarget
      ? missionTarget : initial);
  }, [initial, initialPos, guideTo, g.dodoMissions50?.active?.id, missionTarget]);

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
    if (waypoint.mission && askHere) openTalk();
    else if (waypoint.season) setSeasonPage(waypoint.season);
    else if (waypoint.world) setWorldTab(waypoint.world);
    else if (pendingPhone) setPhone(pendingPhone);
  }, [waypoint, blocked, idle, atWaypoint, askHere, openTalk, byDodo, pos.x, dodo.x]);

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
      // The mission comes before small talk.
      if (askHere && key === missionPerson?.key) return openTalk();
      if (missionOpen && key === missionTarget) return guideMission();
      const posRes = residentPosByKey.get(key);
      const mission = dailyGoals.includes(key) || storyTarget === key;
      if (mission && posRes && Math.hypot(pos.x - posRes.x, pos.y - posRes.y) > 74) {
        guideTo(key);
        return;
      }
      if (person === story.lessonAt && story.venue) {
        setSpeech(undefined);
        if (!muted) say(lesson(story.venue, g.day).prompt);
        setVenue(story.venue);
        return;
      }
      if (mission) send('dodo:find:neighbors:' + key);
      if (storyTarget === key && story.conversation) {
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
      const remembered=memory(g,key);
      const greeting=remembered?word(remembered):lines[0];
      setChat(person);
      if (!muted) say(greeting);
    },
    [
      scene,
      shiftScene,
      scenePerson,
      storyTarget,
      atScene,
      openPhone,
      g,
      guideTo,
      askHere,
      missionPerson?.key,
      openTalk,
      missionOpen,
      missionTarget,
      guideMission,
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

  const visitStall = useCallback((id: string,lessonOnly=false) => {
    if(id==='fashion'&&!lessonOnly&&story.venue!==id&&!shopQuest?.targets.some(t=>!t.done&&t.key===id)){
      openSeasons('fashion');
      return;
    }
    setWaypoint(undefined);
    setSpeech(undefined);
    if (!muted) say(lesson(id, g.day).prompt);
    setVenue(id);
  }, [g.day, muted, say,story.venue,shopQuest,openSeasons]);

  const enterSite = useCallback((id: string) => {
    if (id === farmGate) return openWorld('farm');
    if (venues[id]) return visitStall(id);
    if (id === 'plaza') {
      speakLine(tet ? TET_WISHES[0] : word('广场|Quảng trường'));
      return;
    }
    if (id === g.at) {
      close(true);
      return;
    }
    const reqLv = minimum(id);
    if (lv < reqLv) {
      speakLine(word('还没开放。|Mở ở cấp ' + reqLv + '.'));
      return;
    }
    const door = doors[id];
    if (door) send(['enter', id, door.x, door.y].join(':'));
  }, [openWorld, visitStall, g.at, tet, close, lv, speakLine, send]);
  const enterHere = useCallback(() => {
    if (here && !walking && !blocked) enterSite(here);
  }, [here, walking, blocked, enterSite]);
  function enterMission() {
    setTalk(undefined);
    if (mission?.step?.condition === 'farmWork' && missionTarget === 'market') setSelling(true);
    else if (missionTarget) enterSite(missionTarget);
  }
  // One thing answers to E. On the reduced screen it is also the only button,
  // and a door the path merely passes stays quiet.
  const passing = novice && !!waypoint && waypoint.at !== here;
  const nearest = atScene ? 'scene' : askHere && idle ? 'mission' : byDodo ? 'dodo'
    : nearbyResident && residentFirst ? 'person' : here && !passing ? 'site' : '';

  // Keyboard movement + shortcuts
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (blockedRef.current || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = pressedKey(e);
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        e.preventDefault();
        keysRef.current.add(k);
      } else if (k === 'e' && !e.repeat) {
        e.preventDefault();
        if (nearest === 'scene') openPhone(g.dodoLife?.pin);
        else if (nearest === 'mission') openTalk();
        else if (nearest === 'dodo') meetDodo();
        else if (nearest === 'person') talkTo(nearbyResident!.person);
        else if (nearest === 'site') enterHere();
      } else if (k === 'j' && !e.repeat && !novice) {
        e.preventDefault();
        openSeasons();
      } else if (k === 'p' && !e.repeat && (!novice || scene)) {
        e.preventDefault();
        openPhone(g.dodoLife?.pin);
      } else if (k === 'm' && !e.repeat) {
        e.preventDefault();
        setMapOpen(true);
        mapDialogRef.current?.showModal();
      } else if (k === 'escape') {
        stopSpeech();
        setSpeech(undefined);
      }
    };
    const up = (e: KeyboardEvent) => keysRef.current.delete(pressedKey(e));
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
  }, [nearest, novice, scene, openPhone, openSeasons, openTalk, g.dodoLife?.pin, meetDodo, nearbyResident, talkTo, enterHere, stopSpeech]);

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
      } else {
        vx = 0;
        vy = 0;
      }

      const moving = Math.hypot(vx, vy) > 0.05;
      if (moving) {
        const cur = posRef.current;
        // The drawn route may hug a wall. Steer a slightly mistimed key press round
        // the corner, as in the house, instead of leaving the hero stuck beside it.
        const moved = slide(cur, vx * speed * dt, vy * speed * dt);

        const nextRow: 0 | 1 | 2 = Math.abs(vx) > Math.abs(vy) * 0.9 ? 1 : vy < 0 ? 0 : 2;
        const nextLeft = nextRow === 1 ? vx < 0 : facingRef.current.left;

        if (moved.x !== cur.x || moved.y !== cur.y) {
          posRef.current = moved;
          setPos(moved);
        }
        if (nextRow !== facingRef.current.row || nextLeft !== facingRef.current.left) {
          facingRef.current = { row: nextRow, left: nextLeft };
          setFacing({ row: nextRow, left: nextLeft });
        }
      }

      if (moving !== walkingRef.current) {
        walkingRef.current = moving;
        setWalking(moving);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [slide,speed]);

  const { viewportRef, transform, scale } = useCityCamera(pos, zoom, 2.5);
  // At the bottom of the stairs the camera stops scrolling. Keep the
  // interaction buttons clear of the hero, even with a second mission button.
  const actionsBottom = here === farmGate && (NEW_MAP_H - pos.y) * scale < 112
    ? Math.ceil((NEW_MAP_H - Math.min(pos.y - 68, farmSignY - 36)) * scale)
    : 0;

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
  // A quest earns a line on screen once it is under way.
  const errand = quests.some(q => q.id === pin && (q.status === 'active' || q.status === 'ready'))
    || (!hideCafeStory && (story.status === 'active' || story.status === 'ready' || !!story.quiz));

  const destination=waypoint && (escort && waypoint.at==='home' ? short('跟林奶奶去十八号','Theo bà Lâm đến số 18') :
    short(waypoint.world==='farm'?'农场':waypoint.at==='dodo'?'多多':residentPosByKey.get(waypoint.at)?.person.name.text ?? personAt(waypoint.at)?.name.text ?? nameFor(waypoint.at,owner).text,waypoint.world==='farm'?'Nông trại ven hồ':waypoint.label));
  function showMap(){
    setMapOpen(true);
    mapDialogRef.current?.showModal();
  }
  function visitNow(id: string) {
    if (!adminActive) return;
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
      data-novice={novice || undefined}
      aria-label="Thành phố DoDo"
    >
      <div
        ref={worldRef}
        className={s.world}
        style={{
          width: NEW_MAP_W,
          height: NEW_MAP_H,
          transform,
        }}
      >
        <CityBackdrop src={layout.image} className={s.mapImg} />
        {['home','cafe','market','plaza','park'].map(id=>{
          const site=sites[id];
          return site && [-1,1].map(side=><i aria-hidden key={id+side} className={s.fairDecor}
            style={{left:site.doorX+side*66-12,top:site.doorY-52,
              backgroundPosition:season.index*100/3+'% '+(side===1 && season.festival?'0%':'50%')}}/>);
        })}

        <button type="button" className={s.farmSign} aria-label="Nông trại ven hồ"
          style={{left:farmEntrance.doorX + 92,top:farmSignY}}
          onClick={()=>nearWorld(farmGate) ? openWorld('farm') : guideTo(farmGate,undefined,'farm')}>
          <span lang="zh-CN">{goals.has(farmGate) ? '★' : '↙'} 农场</span>
          {care.urgent ? short('快来帮忙！','Cứu ngay!') : theft ? short('有小偷！','Có trộm!') : care.lost ? short('需清理','Cần dọn trại') : readyFarm ? short('能收获了','Có thu hoạch!') : care.hungry || care.dry ? short('去照料','Chăm trại') : meaning ? 'Nông trại' : pinyin ? 'nóng chǎng' : ''}
        </button>
        {trips.map(({ id, project, track }) => {
          const site = sites[project.at];
          const stage = stageOf(track);
          return <button type="button" key={id} className={s.landmark}
            style={{ left: site.x + 64, top: site.y - 16 }} data-stage={stage}
            onClick={() => openWorld(id)}
            aria-label={project.title + ' · ' + project.stages[stage]}>
            <span>{track.trip ? '● ' : '+ '}{short({kitchen:['爱心厨房','小吃车','糕点摊','夜市'],detective:['秘密邮局','信箱','失物招领处','老邮局'],festival:['灯光花园','花架','灯园','舞台']}[id][stage],stage ? project.stages[stage] : project.title)}</span>
            <Landmark id={id} stage={stage}/>
          </button>;
        })}
        {discovered && <button className={s.foundStamp} type="button" aria-label="Nhặt bưu thiếp"
          style={{left:sites[card.at].doorX,top:sites[card.at].doorY + 18}}
          onClick={()=>openWorld('album')}>✉</button>}

        {stalls.length > 0 && !blocked && !waypoint && (
          <div className={s.stalls} style={{
            left:clamp(stalls[0].doorX,70,NEW_MAP_W-70),
            top:Math.min(NEW_MAP_H-35*stalls.length,stalls[0].doorY + 36)
          }}>
            {stalls.map(({id}) => <button type="button" key={id}
              onClick={()=>visitStall(id)}
              aria-label={'Ghé ' + nameFor(id,owner).vi}>
              <b lang="zh-CN">✦ {nameFor(id,owner).text}</b> {pinyin && nameFor(id,owner).pinyin} {meaning && nameFor(id,owner).vi}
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
          onClick={meetDodo}
        >
          <span className={s.dodoTag}>
            {story.status === 'ready' || quests.some((q) => q.status === 'ready') ? '★ Dodo' : '多多'}
          </span>
          <span className={s.dodoAvatar}>
            <Dodo winter={winter} mood={story.status === 'ready' || quests.some((q) => q.status === 'ready') ? 'ready' : byDodo ? 'near' : 'calm'} />
          </span>
        </button>

        {/* Interactive building & quest pins */}
        {signs.map((sp, index) => {
          const label = streetPositions[index] ?? sp;
          const info = nameFor(sp.id, owner);
          const req = minimum(sp.id);
          const isNear = here === sp.id;
          const isGoal = goals.has(sp.id) || (!!scene && !shiftScene && scene.at === sp.id);
          const isDone = completed.has(sp.id);
          return (
            <button
              key={sp.id}
              type="button"
              data-sign
              className={s.doorPin}
              data-near={isNear}
              data-goal={isGoal}
              data-done={isDone}
              data-locked={req > lv}
              style={{ left: label.x, top: label.y }}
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
              {(meaning || pinyin) && <span>{pinyin && <span lang="zh-Latn">{info.pinyin}</span>}{pinyin && meaning && <br/>}{meaning && <span lang="vi">{info.vi}</span>}</span>}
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
              title={short(person.name.text,person.name.vi)}
              onClick={() => talkTo(person)}
            >
              <ResidentSprite tile={person.tile} x={x} y={y} />
              {isGoal && <span data-goal="true" aria-hidden>★</span>}
            </button>
          );
        })}

        {catFollows(g) && <PixelCat target={pos}>{g.dodoSeasons?.boutique?.pet ?
          <CatLook item={g.dodoSeasons.boutique.pet} width={24}/>:undefined}</PixelCat>}

        {escort && <div className={s.npc} style={{ left: pos.x + (facing.left ? -34 : 34), top: pos.y - 6, pointerEvents: 'none' }}
          role="img" aria-label="Bà Lâm dẫn Tiểu Tuyết về nhà">
          <ResidentSprite tile={residentByKey.get('389')!.tile} x={pos.x} y={pos.y} />
          <span data-goal="true">林奶奶</span>
        </div>}
        {/* Animated Tiểu Tuyết */}
        <div
          role="img"
          aria-label="Tiểu Tuyết"
          className={s.hero}
          data-coat={g.dodoLife?.worn.includes('coat')}
          style={{ left: pos.x, top: pos.y }}
        >
          <HeroSprite game={g} row={facing.row} walking={walking} left={facing.row === 1 && facing.left}
            coat={g.dodoLife?.worn.includes('coat')} />
          {g.dodoSeasons?.bike && <span className={s.bike} aria-hidden/>}
        </div>
      </div>

      {(winter || season.index===3) && <Snowfall paused={blocked} />}
      {tet && <TetFestive paused={blocked} />}

      {/* Top HUD */}
      <header className={s.hud}>
        {novice ? <MissionTracker g={g} go={goMission} board={() => openM50(activeM50?.id)} /> : <>
        <button type="button" className={s.iconBtn} aria-label="Trở lại" onClick={() => close(false)}>
          <Icon name="arrow-left" size={18} />
        </button>

        <div className={s.profile}>
          {currentAvatar(g) === 'pixel' ? <i aria-hidden /> :
            <span className={s.portrait}><HeroSprite game={g} row={2} still /></span>}
          <div>
            <b>
              <span className={s.playerName}>{adminActive ? 'Admin' : short('小雪','Tiểu Tuyết')} </span><small>Lv.{lv}</small>
            </b>
            <span>{money(total(g.wallet))}</span>
            <span className={s.energy} title={`Năng lượng ${g.energy}/100`}>
              <strong>✦</strong> {g.energy}<span className={s.energyLimit}>/100</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          className={s.timeBtn}
          aria-label="Lịch hôm nay"
          onClick={() => {
            setAgendaOpen(true);
            agendaRef.current?.showModal();
          }}
        >
          <b>{clock(g.time)}</b>
          <small>
            {meaning ? 'Ngày '+g.day+' · '+shortShift(g) : '第'+g.day+'天'+(trade ? ' · '+professions[trade].zh : '')}
          </small>
        </button>

        <button type="button" className={s.exploreBtn} title="Việc gợi ý, làm thêm, câu cá và các chuyến đi (J)" onClick={() => openSeasons()}>
          <Icon name="star" size={16}/> {short('今天','Hôm nay')} <b>{letters.length?short('来信','Thư')+' '+letters.length:season.festival ? short('节日','Ngày hội') : short('春夏秋冬'[season.index],season.name) + ' ' + season.date}</b>
        </button>
        {toggleTet && (
          <button
            type="button"
            className={s.tetBtn} aria-label="Tết"
            aria-pressed={tet}
            onClick={toggleTet}
            title="Bật hoặc tắt hiệu ứng Tết Nguyên Đán"
          >
            🏮<span className={s.seasonLabel}>{short('春节','Tết')}</span>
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
            🧨<span className={s.seasonLabel}>{short('拜年','Chúc Tết')}</span>
          </button>
        )}

        <button
          type="button"
          className={s.switchBtn}
          onClick={() => openM50(activeM50?.id)}
          aria-label={(needsCareer(g) ? 'Chọn nghề · ' : '') + 'Hành trình thành phố ' + m50Count + '/50'}
          title="Mở lộ trình 50 nhiệm vụ (HSK 1 → HSK 6)"
        >
          {needsCareer(g) ? <span>{short('选职业','Chọn nghề')}</span> : <span className={s.longLabel}>🏆 {short('旅程','Hành trình')}</span>}
          <span>{m50Count}/50{missionOpen && ' •'}</span>
        </button>
        </>}

        <button
          type="button"
          className={s.switchBtn + ' ' + s.mapTool}
          onClick={showMap}
          title="Xem sơ đồ phố và tìm nhanh địa điểm (M)" aria-label="Bản đồ"
        >
          <Icon name="target" size={15} /> <span className={s.longLabel}>{short('地图','Bản đồ')}</span>
        </button>

        <div className={s.tools}>
        {!novice && <MusicControl className={s.iconBtn} />}

        <button
          type="button"
          className={s.iconBtn}
          aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
          onClick={toggle}
        >
          <Icon name={muted ? 'muted' : 'volume'} size={18} />
        </button>

        <button type="button" className={trial ? s.switchBtn : s.iconBtn} onClick={menu}
          aria-label={trial ? 'Thoát chơi thử' : 'Về menu'} title={trial ? 'Thoát chơi thử · Không lưu tiến độ' : undefined}>
          <Icon name={trial ? 'x' : 'menu'} size={18} />
          {trial && <span className={s.longLabel}>{short('退出试玩','Thoát thử')}</span>}
        </button>
        </div>
      </header>

      {warnings && <div className={s.warnings}>{warnings}</div>}

      {/* Current mission, the errand under way and the phone */}
      <div className={s.side}>
        {!novice && <MissionTracker g={g} go={goMission} />}
        {errand && <QuestTracker
          quests={quests}
          story={story}
          pin={pin}
          open={(section) => {
            selectTab(section);
            setBoard(byDodo ? 'talk' : 'log');
          }}
        />}
        {(!novice || scene || missingCat(g)) && <PhoneButton
          g={g}
          winter={winter}
          atScene={atScene}
          room={() => openPhone('#room')}
          open={() => openPhone(g.dodoLife?.pin)}
        />}
      </div>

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
        fashionLesson={()=>{setSeasonPage(undefined);visitStall('fashion',true)}}
        travel={seasonTrip} send={send} say={say} muted={muted}
        close={()=>{stopSpeech();setSeasonPage(undefined)}}
        farm={()=>{stopSpeech();setSeasonPage(undefined);if(nearWorld(farmGate))openWorld('farm');else guideTo(farmGate,undefined,'farm')}}
        world={tab=>{stopSpeech();setSeasonPage(undefined);openWorld(tab)}}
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
        journey={() => { setWorldTab(undefined); goMission(); }}
        today={() => { setWorldTab(undefined); openSeasons(); }}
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
          missionPoint={atM50 ? m50Point : undefined}
          missionTalk={() => {
            setBoard(undefined);
            openTalk();
          }}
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
            } else if (tab === 'm50' && key === missionTarget) {
              guideMission();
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

      {talk !== undefined && (
        <MissionTalk
          key={talk}
          g={g}
          mission={journeyMissions(g)[talk - 1]}
          spot={missionSpot}
          muted={muted}
          say={say}
          send={send}
          close={() => {
            stopSpeech();
            setTalk(undefined);
          }}
          travel={() => {
            setTalk(undefined);
            guideMission();
            if (escort) speakLine(word('我带你去，跟我来吧！|Bà biết đường, đi theo bà nhé!'), residentByKey.get('389'));
          }}
          enter={enterMission}
          story={openStory}
          onward={() => {
            setTalk(undefined);
            goMission();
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
        <ResidentChat person={chat} muted={muted} say={say}
          memoryLine={memory(g,chat.key)}
          readLetter={invitation===undefined?undefined:()=>{
            stopSpeech();
            setChat(undefined);
            openSeasons(`letter-${invitation}`);
          }} onClose={() => {
          stopSpeech();
          setChat(undefined);
        }} />
      )}

      {waypoint && !blocked && route.length>0 && (
        <button type="button" className={s.routePreview} aria-label={'Mở bản đồ · '+waypoint.label}
          title={destination} onClick={showMap}>
          <MapRoute player={pos} route={route} image={layout.image}/>
        </button>
      )}
      {(speech || (!waypoint && g.time >= 1200)) && (
        <div className={s.toast} role="status">
          {speech ? (
            <div className={s.speechRow}>
              <button type="button" onClick={() => say(speech.line)}>
                {speech.speaker && (
                  <small>
                    {speech.speaker.name.text}{meaning && ' · '+speech.speaker.name.vi}
                  </small>
                )}
                <strong lang="zh-CN">{speech.line.text}</strong> {pinyin && speech.line.pinyin}{meaning && ' · '+speech.line.vi}
              </button>
              {speech.speaker && !novice && (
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
          ) : (
            <button type="button" onClick={() => guideTo('home')}>
              Đã qua 20:00 · Về nhà nghỉ nhé!
            </button>
          )}
        </div>
      )}

      {/* Bottom Action Button */}
      <nav className={s.actions} aria-label="Tương tác địa điểm"
        style={actionsBottom ? {bottom:`min(52vh, ${actionsBottom}px)`} : undefined}>
        {!novice && idle && <>
          {nearWorld('park') && <button type="button" className={s.enterBtn} onClick={()=>openSeasons('lake')}><span lang="zh-CN">钓鱼</span><b>{short('去钓鱼','Câu cá')}</b></button>}
          {jobIds.filter(nearWorld).map(job=><button type="button" key={job} className={s.enterBtn} onClick={()=>openSeasons(job)}>
            <span lang="zh-CN">兼职</span><b>{short(nameFor(job,owner).text,job==='fashion'?'Vào tiệm thời trang':'Làm thêm · '+places[job])}</b>
          </button>)}
          {shiftOffer && nearWorld(shiftOffer.trade) && <button type="button" className={s.enterBtn} onClick={()=>setWorking(true)}>
            <span>{short('1小时','1 giờ')}</span><b>{short('接班','Nhận ca')} · ¥{shiftOffer.yuan}</b>
          </button>}
          {nearWorld('market') && g.dodoWorld?.farm && <button type="button" className={s.enterBtn} onClick={()=>setSelling(true)}>
            <span lang="zh-CN">收购</span><b>{short('卖农产品','Bán nông sản')}</b>
          </button>}
          {nearbyTrips.map(t => <button type="button" className={s.enterBtn} key={t.id}
            onClick={() => openWorld(t.id)}><span>★</span><b>{t.title}</b></button>)}
        </>}
        {nearest === 'mission' && missionPerson && (
          <button type="button" className={s.enterBtn} onClick={openTalk}>
            <span lang="zh-CN">{missionPerson.name.text}</span>
            <b>{mission?.step?.call ? t('接电话','Nghe điện thoại') : mission?.step?.condition === 'chapter' ? t('继续任务','Tiếp tục nhiệm vụ') : t('对话','Nói chuyện với ' + missionPerson.name.vi)}</b>
            <kbd>E</kbd>
          </button>
        )}
        {atScene && scene && (
          <button type="button" className={s.enterBtn} onClick={() => openPhone(g.dodoLife?.pin)}>
            <span lang="zh-CN">{scenePerson?.name.text ?? nameFor(scene.at, owner).text}</span>
            <b>{short('继续任务','Nhiệm vụ · '+scene.task)}</b>
            <kbd>E</kbd>
          </button>
        )}
        {byDodo && idle && (nearest === 'dodo' || (!novice && !atScene)) && (
          <button type="button" className={s.enterBtn} onClick={meetDodo}>
            <span lang="zh-CN">多多</span>
            <b>{t('找多多','Gặp Dodo')}</b>
            {nearest === 'dodo' && <kbd>E</kbd>}
          </button>
        )}
        {nearbyResident && idle && (nearest === 'person' || (!novice && !atScene && !byDodo
          && !(askHere && nearbyResident.person === missionPerson))) && (
          <button type="button" className={s.enterBtn} onClick={() => talkTo(nearbyResident.person)}>
            <span lang="zh-CN">{nearbyResident.person.name.text}</span>
            <b>{t('对话','Trò chuyện với '+nearbyResident.person.name.vi)}</b>
            {nearest === 'person' && <kbd>E</kbd>}
          </button>
        )}
        {here && idle && (nearest === 'site' || (!novice && !atScene && !byDodo)) && (
          <button type="button" className={s.enterBtn} onClick={enterHere}>
            <span lang="zh-CN">{nameFor(here, owner).text}</span>
            <b>
              {here === farmGate ? t('进入农场','Vào nông trại',true) : locked
                ? short('需要等级 ','Cấp ') + minimum(here)
                : venues[here] ? t('学词语','Luyện từ · '+nameFor(here,owner).vi,true) : t('进入','Vào '+nameFor(here,owner).vi,true)}{arrival}
            </b>
            {nearest === 'site' && <kbd>E</kbd>}
          </button>
        )}
      </nav>

      {/* Zoom controls */}
      {!novice && <div className={s.zoomBox}>
        <button
          type="button"
          aria-label="Phóng to"
          onClick={() => setZoom((z) => clamp(Number((z + 0.2).toFixed(2)), 0.65, 1.9))}
        >
          +
        </button>
        <button
          type="button"
          aria-label="Thu nhỏ"
          onClick={() => setZoom((z) => clamp(Number((z - 0.2).toFixed(2)), 0.65, 1.9))}
        >
          −
        </button>
      </div>}

      {/* Virtual Joystick */}
      <div
        className={s.pad}
        aria-label="Cần di chuyển"
        onPointerDown={(e) => {
          joyActive.current = e.pointerId;
          e.currentTarget.setPointerCapture(e.pointerId);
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
          <h2>{short('多多街','Khu phố DoDo')}</h2>
          <div className={s.seasonRow}>
            {toggleTet && (
              <button type="button" role="switch" aria-checked={tet} onClick={toggleTet}>
                🏮 {short('春节','Tết')} · {tet ? '✓' : '–'}
              </button>
            )}
            <button type="button" role="switch" aria-checked={winter} onClick={toggleWinter}>
              ❄ {short('圣诞节','Noel')} · {winter ? '✓' : '–'}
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
          <div className={s.miniMap} ref={miniMapRef}>
            <Image src={layout.image} alt="Sơ đồ khu phố DoDo" width={NEW_MAP_W} height={NEW_MAP_H} unoptimized draggable={false} />
            {mapOpen && waypoint && <MapRoute player={pos} route={route}/>}
            <span
              className={s.miniYou}
              style={{ left: `${(pos.x / NEW_MAP_W) * 100}%`, top: `${(pos.y / NEW_MAP_H) * 100}%` }}
              title="Vị trí Tiểu Tuyết"
            />
            {mapPins.map((sp, index) => (
              <button
                key={sp.id}
                type="button"
                data-sign
                className={s.miniPin}
                style={{ left: mapPositions[index]?.x, top: mapPositions[index]?.y }}
                data-selected={selectedSite === sp.id}
                data-goal={goals.has(sp.id) || waypoint?.at===sp.id}
                onClick={() => setSelectedSite(sp.id)}
                title={short(nameFor(sp.id,owner).text,nameFor(sp.id,owner).vi)}
              >
                {goals.has(sp.id) ? '★' : ''}
                {nameFor(sp.id, owner).text}
              </button>
            ))}
          </div>
          <div className={s.mapSide}>
            {waypoint && <button type="button" className={s.goBtn} onClick={()=>setWaypoint(undefined)}>
              {destination} · {short('取消标记','Bỏ ghim')}
            </button>}
            <div className={s.siteList}>
              <button type="button" onClick={() => guideTo('dodo')}>
                {t('多多 · 任务','Dodo · Nhiệm vụ')}
              </button>
              <button type="button" onClick={()=>guideTo(farmGate,undefined,'farm')}>
                {t('湖边农场','Nông trại ven hồ')}{theft && short(' · 找小偷',' · Tìm trộm')}
              </button>
              {g.dodoWorld?.farm && <button type="button" onClick={()=>guideTo('market')}>
                {t('超市 · 卖农产品','Siêu thị · Bán nông sản')}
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
                    {pinyin && <span lang="zh-Latn">{info.pinyin}</span>}
                    {meaning && <span lang="vi">{info.vi}</span>}
                  </button>
                );
              })}
            </div>
            {selectedSite && (
              <div className={s.selectedCard}>
                <button type="button" className={s.speakSite} onClick={() => say(nameFor(selectedSite, owner))}>
                  <Icon name="volume" size={16} />
                  <strong lang="zh-CN">{nameFor(selectedSite, owner).text}</strong>
                  {pinyin && <span>{nameFor(selectedSite, owner).pinyin}</span>}{meaning && <span>{nameFor(selectedSite, owner).vi}</span>}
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
                    {t('标记路线','Ghim đường đi')}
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
          <h2>{short('今日安排','Lịch hôm nay')}</h2>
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
                {at === 'dodo' ? '多多' : trade && at===workSite ? short(professions[trade].zh,professions[trade].name) : short(nameFor(at,owner).text,nameFor(at, owner).vi)}
              </button>
            ),
          )}
        </div>
      </dialog>
    </main>
  );
}
