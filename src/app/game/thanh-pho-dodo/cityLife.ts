import { atCounter, workUnlocked } from '../life/career';
import { appliances, vocabularyRound } from './household';
import { buyCatFood, missingCat } from './petCare';
import { addTime, level, word, type Game } from '../life/model';
import { spending } from '../life/payment';
import { debit, receive } from '../life/wallet';
import { place } from '../life/travel';
import { distance, type Point } from '../life/walkMap';
import { cityArea, doors, entranceAt, plaza, venues } from './districts';
import { meetingSpot, nearResident, personAt, residentByKey, shopkeeper, townVisitors } from './residents';
import { streetStories } from './streetStories';
import { deliveries, favors, incidents, secrets } from './neighborhood';
import { itinerary, type Adventure, type Condition } from './adventures';
import { recallKey } from '../life/recall';
import { sentenceMatches } from './wordOrder';

export const directory = { story: streetStories, favor: favors, daily: deliveries, event: incidents, secret: secrets };
export const catalog = new Map(Object.values(directory).flat().map(job => [job.id, job]));

export type Run = {
  day: number;
  step: number;
  branch?: number;
  wrong: number;
  retry?: boolean;
  claimed?: number;
};

export type CityLife = {
  pin?: string;
  runs: Record<string, Run>;
  points: Record<string, number>;
  chats: Record<string, number>;
  owned: string[];
  worn: string[];
  houseWords?: Record<string, number>;
};

export const goods = [
  { key: 'cat', icon: '🐈', name: 'Nhận nuôi Mướp', price: 0, after: 'story-1' },
  { key: 'plant', icon: '🪴', name: 'Cây bên cửa', price: 12 },
  { key: 'lamp', icon: '🏮', name: 'Đèn lồng đỏ', price: 22 },
  { key: 'chair', icon: '🪑', name: 'Ghế gỗ', price: 35 },
  { key: 'coat', icon: '🧥', name: 'Áo xanh ngọc', price: 28 },
  { key: 'photo', icon: '🖼️', name: 'Ảnh lễ hội', price: 0, after: 'story-30' },
];

export const friendTitles = ['Mới quen', 'Thân thiện', 'Bạn bè', 'Bạn thân', 'Tri kỷ'];
export const bonds = [0, 10, 20, 35, 50];
export function friendship(g: Game, person: string) {
  const points = g.dodoLife?.points[person] ?? 0;
  const rank = bonds.filter(n => n <= points).length;
  return { points, rank, title: friendTitles[rank - 1], next: bonds[rank] };
}

// A closer friend suggests a different outing. One social interaction per contact per city day.
export function invitation(g: Game, person: string) {
  const rank = friendship(g, person).rank;
  if (rank < 3 || g.dodoLife?.chats[person] === g.day) return;
  if (rank === 3) return { at: 'park', line: word('去公园散散步吧！|Cùng đi dạo trong công viên nhé!') };
  if (rank === 4) return { at: 'teashop', line: word('来茶叶店喝杯茶吧！|Ghé tiệm trà uống một chén nhé!') };
  return { at: 'opera', line: word('我留了两张戏票。一起去吧！|Mình để dành hai vé xem hát. Cùng đi nhé!') };
}

// Mission commands use the 6144 × 6144 city grid. The south crossing gives
// the stairs their own checkpoint, independent of the park and its residents.
const farmSteps = { x: 3072, y: 6028 };

export function location(at: string) {
  const resident = townVisitors.get(at) ?? residentByKey.get(at);
  if (resident) return { point: meetingSpot(resident), name: resident.name };
  if (at === 'plaza') return { point: plaza, name: word('广场|Quảng trường') };
  if (at === 'farm') return { point: farmSteps, name: word('农场|Nông trại') };
  const seller = shopkeeper.get(at);
  if (seller) return { point: meetingSpot(seller), name: word(venues[at].name + ' · ' + seller.name.vi) };
  return { point: doors[at], name: venues[at] ? word(venues[at].name) : place(at) };
}
export function reached(at: string, p: Point) {
  if (at === 'farm') return cityArea.onPath(p) && distance(farmSteps, p) <= 60;
  // A player can approach the person from either side. Keep the full doorway
  // usable too, including the sidewalk reached by walking east from home.
  const person = personAt(at);
  if (person && nearResident(person, p)) return cityArea.onPath(p);
  if (person?.shop) return entranceAt(p) === person.shop;
  if (Object.hasOwn(doors, at)) return entranceAt(p) === at;
  return at === 'plaza' && cityArea.onPath(p) && distance(plaza, p) <= 60;
}

export function progressOf(g: Game, job: Adventure) {
  const run = g.dodoLife?.runs[job.id];
  return job.kind === 'daily' && run?.claimed && run.claimed < g.day ? undefined : run;
}

export function currentScene(g: Game) {
  const job = catalog.get(g.dodoLife?.pin ?? '');
  if (!job) return;
  const run = progressOf(g, job);
  if (run && !run.claimed) return itinerary(job, run.branch)[run.step];
}

// Each block of ten days covers all thirty requests, independent of the city's gameplay RNG.
export function dailyJobs(day: number) {
  const start = ((day - 1) % 10) * 3;
  return deliveries.slice(start, start + 3);
}

export function conditions(g: Game, winter: boolean): Condition[] {
  const result: Condition[] = [];
  if (winter) result.push('snow');
  else if (g.weather === 1) result.push('rain');
  if (g.time >= 1140) result.push('night');
  return result;
}

// One incident per day plus a weather and evening slot. Accepted incidents never expire.
export function todayIncidents(g: Game, winter: boolean) {
  const result: Adventure[] = [];
  for (const condition of [undefined, ...conditions(g, winter)]) {
    const pool = incidents.filter(e => e.condition === condition && !((g.dodoLife?.runs[e.id]?.day ?? g.day) < g.day));
    if (!pool.length) continue;
    const featured = pool.find(e => g.dodoLife?.runs[e.id]);
    const seed = Math.imul(g.day, 2654435761) ^ Math.imul(1 + g.weather, 1597334677);
    result.push(featured ?? pool[(seed >>> 0) % pool.length]);
  }
  return result;
}

export function secretKey(g: Game, job: Adventure): [boolean, string] {
  const i = secrets.indexOf(job);
  const s = g.dodoLife;
  if (i < 10) {
    const last = streetStories[i * 3 + 2];
    return [!!s?.runs[last.id]?.claimed, 'Hoàn thành “' + last.title + '”'];
  }
  const done = (kind: string) => Object.keys(s?.runs ?? {}).filter(k => k.startsWith(kind + '-') && s!.runs[k].claimed).length;
  if (i === 10) return [done('favor') >= 5, 'Giúp 5 người hàng xóm'];
  if (i === 11) return [done('event') >= 3, 'Giải quyết 3 sự kiện bất ngờ'];
  if (i === 12) return [Object.values(s?.points ?? {}).some(n => n >= 35), 'Đạt mức Bạn thân với một cư dân'];
  if (i === 13 && g.dodoMissions50) return [!!s?.runs['story-1']?.claimed, 'Tìm lại Mướp'];
  if (i === 13) return [!!s?.owned.includes('cat'), 'Nhận nuôi Mướp'];
  return [done('secret') >= 10, 'Khám phá 10 bí mật'];
}

export function requiredLevel(g: Game, job: Adventure) {
  if (!g.dodoMissions50) return job.kind === 'favor' ? 1 : job.level ?? 1;
  return job.kind === 'story' ? job.day! - 1 : job.level ?? 1;
}

export function locked(g: Game, job: Adventure, winter: boolean) {
  const run = progressOf(g, job);
  if (run) return run.claimed ? 'Đã hoàn thành' : '';
  if (g.dodoMissions50 && job.day && g.day < job.day) return 'Từ ngày ' + job.day;
  if (job.shift && !workUnlocked(g)) return 'Nhánh cà phê · Hoàn thành phỏng vấn 08';
  const required = requiredLevel(g, job);
  if (level(g) < required) return 'Mở ở cấp ' + required;
  if (job.after && !g.dodoLife?.runs[job.after]?.claimed) return 'Xong “' + catalog.get(job.after)!.title + '”';
  if (job.bond && friendship(g, job.person).points < job.bond) return 'Cần ' + job.bond + ' điểm thân thiết';
  if (job.kind === 'daily' && !dailyJobs(g.day).includes(job)) return 'Chưa đến lượt';
  if (job.kind === 'event' && !todayIncidents(g, winter).includes(job)) return 'Chưa xuất hiện';
  if (job.kind === 'secret') {
    const [open, hint] = secretKey(g, job);
    if (!open) return hint;
  }
  return '';
}

function initial(): CityLife {
  return { runs: {}, points: {}, chats: {}, owned: [], worn: [] };
}

export function restoreLife(g: Game) {
  const s = g.dodoLife;
  if (s === undefined && !g.dodoMissions50) return g;
  const ok = (v: number, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(v) && v >= 0 && v <= max;
  const clean = initial();
  for (const [id, r] of Object.entries(s?.runs ?? {})) {
    const job = catalog.get(id);
    if (!job || !r || !ok(r.day, g.day) || r.day < 1 || !ok(r.wrong) || !ok(r.step)) continue;
    const fork = job.scenes.findIndex(a => a.paths);
    if (r.branch !== undefined && (fork < 0 || !ok(r.branch, 1) || r.step <= fork)) continue;
    if (fork >= 0 && r.step > fork && r.branch === undefined) continue;
    const count = itinerary(job, r.branch).length;
    if (r.claimed !== undefined ? !ok(r.claimed, g.day) || r.claimed < r.day || r.step !== count : r.step >= count) continue;
    clean.runs[id] = r;
  }
  for (const [key, value] of Object.entries(s?.points ?? {}))
    if (residentByKey.has(key) && ok(value)) clean.points[key] = value;
  for (const [key, value] of Object.entries(s?.chats ?? {}))
    if (residentByKey.has(key) && ok(value, g.day)) clean.chats[key] = value;
  if (s?.pin && catalog.has(s.pin) && clean.runs[s.pin] && !clean.runs[s.pin].claimed) clean.pin = s.pin;
  for (const { key } of appliances) {
    const stage = s?.houseWords?.[key];
    if (stage && ok(stage, 3)) (clean.houseWords ??= {})[key] = stage;
  }
  for (const { key } of [...goods, ...appliances]) {
    if (!Array.isArray(s?.owned) || !s.owned.includes(key)) continue;
    clean.owned.push(key);
    if (Array.isArray(s.worn) && s.worn.includes(key)) clean.worn.push(key);
  }
  if (g.dodoMissions50 && !clean.owned.includes('cat')) {
    clean.owned.push('cat');
    clean.worn.push('cat');
  }
  return JSON.stringify(clean) === JSON.stringify(s) ? g : { ...g, dodoLife: clean };
}

export const bondReward = (job: Adventure) => job.kind === 'story' || job.kind === 'favor' ? 10 : 5;

export function lifeAction(g: Game, key: string) {
  if (g.queue.length || g.route || g.report || g.bill) return false;
  const [, , action, id, value, x, y, input, ...extra] = key.split(':');
  if (extra.length) return false;
  const s = g.dodoLife ??= initial();
  if (atCounter(g) && (!catalog.get(id)?.shift || !['start', 'solve', 'pause'].includes(action))) return false;
  if (action === 'food') return id === 'pets' && reached('pets', { x: Number(value), y: Number(x) }) && buyCatFood(g);
  if (action === 'house') {
    const item = appliances.find(a => a.key === id);
    if (!item || level(g) < item.level || s.owned.includes(id)) return false;
    const { stage, options } = vocabularyRound(g, item);
    if (value === 'buy') {
      if (stage !== 3 || !x || !y || !reached('tech', { x: +x, y: +y }) || spending(g) < item.price * 10) return false;
      debit(g, word(item.term).vi, item.price * 10);
      s.owned.push(id);
      s.worn.push(id);
      addTime(g, 5);
      return true;
    }
    if (value !== String(stage) || stage >= 3 || (stage === 0 ? x !== 'study' : !options.some(o => o.key === x))) return false;
    if (!stage || x === id) (s.houseWords ??= {})[id] = stage + 1;
    else delete s.houseWords![id];
    return true;
  }
  if (action === 'shop') {
    const item = goods.find(i => i.key === id);
    if (id === 'cat' && (missingCat(g) || (g.dodoMissions50 && value === 'buy'))) return false;
    if (!item || (!s.owned.includes(id) && item.after && !s.runs[item.after]?.claimed)) return false;
    if (value === 'buy' && !s.owned.includes(id)) {
      if (spending(g) < item.price * 10) return false;
      if (item.price) debit(g, item.name, item.price * 10);
      if (id === 'cat') g.catFood = 3;
      s.owned.push(id);
      s.worn.push(id);
    } else if (value === 'toggle' && s.owned.includes(id)) {
      if (s.worn.includes(id)) s.worn = s.worn.filter(k => k !== id);
      else s.worn.push(id);
    } else return false;
    return true;
  }
  if (action === 'chat') {
    if (!residentByKey.has(id) || s.chats[id] === g.day || (value !== 'call' && value !== 'gift')) return false;
    const gift = value === 'gift';
    if (gift && (friendship(g, id).rank < 2 || spending(g) < 50)) return false;
    if (gift) debit(g, 'Quà · ' + residentByKey.get(id)!.name.vi, 50);
    s.chats[id] = g.day;
    s.points[id] = (s.points[id] ?? 0) + (gift ? 10 : 5);
    return true;
  }
  if (action === 'meet' && residentByKey.has(id)) {
    const invite = invitation(g, id);
    if (!invite || value !== invite.at || !reached(invite.at, { x: Number(x), y: Number(y) })) return false;
    s.chats[id] = g.day;
    s.points[id] += 10;
    g.mood = Math.min(100, g.mood + 5);
    return true;
  }
  if (action === 'evening' && g.time < 1140) {
    g.time = 1140;
    return true;
  }
  const job = catalog.get(id);
  if (!job) return false;
  const run = progressOf(g, job);
  if (action === 'start') {
    if (!['snow', 'regular'].includes(value) || locked(g, job, value === 'snow') || s.pin === id) return false;
    if (!run) s.runs[id] = { day: g.day, step: 0, wrong: 0 };
    s.pin = id;
    return true;
  }
  if (action === 'pause' && s.pin === id) {
    delete s.pin;
    return true;
  }
  if (action !== 'solve' || s.pin !== id || !run || run.claimed || value !== String(run.step)) return false;
  if (job.shift && !atCounter(g)) return false;
  const scene = itinerary(job, run.branch)[run.step];
  if (!scene || !reached(scene.at, { x: Number(x), y: Number(y) }) || !input) return false;
  if (run.retry && scene.mode === 'answer') {
    if (input !== recallKey(word(scene.line))) return false;
    delete run.retry;
    return true;
  }
  const parts = input.split(',');
  const picks = parts.map(Number);
  const custom = scene.puzzle === 'lock' || scene.puzzle === 'coffee';
  if (custom) {
    if (!(scene.puzzle === 'lock' ? /^\d{3}$/ : /^[0-3]$/).test(input)) return false;
  } else if (picks.length !== (scene.mode === 'arrange' ? scene.answers.length : 1)
    || new Set(picks).size !== picks.length || picks.some((n, i) => !Number.isInteger(n) || String(n) !== parts[i]
      || n < 0 || n >= scene.answers.length)) return false;
  const solved = custom ? input === scene.answers[0]
    : scene.mode === 'choose' || (scene.mode === 'arrange' ? sentenceMatches(scene.answers, picks) : scene.answers[picks[0]] === scene.answers[0]);
  if (!solved) {
    run.wrong++;
    run.retry = true;
    return true;
  }
  if (scene.mode === 'choose') run.branch = picks[0];
  if (!job.shift) addTime(g, 5);
  run.step++;
  delete run.retry;
  if (run.step === itinerary(job, run.branch).length) {
    run.claimed = g.day;
    delete s.pin;
    g.xp += job.xp;
    g.today.xp += job.xp;
    s.points[job.person] = (s.points[job.person] ?? 0) + bondReward(job);
    receive(g, 'Phố · ' + job.title, job.yuan * 10);
    if (job.id === 'story-1' && g.dodoMissions50) {
      if (!s.owned.includes('cat')) s.owned.push('cat');
      if (!s.worn.includes('cat')) s.worn.push('cat');
    }
    if (job.id === 'story-30') {
      s.owned.push('photo');
      s.worn.push('photo');
    }
  }
  return true;
}
