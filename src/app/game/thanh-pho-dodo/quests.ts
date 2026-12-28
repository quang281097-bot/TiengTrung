import { word, type Game, type QuestId } from '../life/model';
import { place } from '../life/travel';
import { receive } from '../life/wallet';
import { furniture } from '../life/homeMotion';
import { distance, type Point } from '../life/walkMap';
import { cityArea, venues } from './districts';
import { people, residentByKey } from './residents';
import { practiceCards } from './practiceCards';
import { visitXp } from './visits';
export { people } from './residents';

export const dodo = { x: 456, y: 564 };
export const meetingPoint = { x: 500, y: 570 };
export const nearDodo = (p: Point) => distance(p, dodo) <= 51;

// New tours cover the entire roster before repeating anyone. Preserve the
// original 8- and 26-person rotations for previously accepted missions.
const tour = [people[0], people[1], people[3], people[2], ...people.slice(4)];
function neighbors(day: number, legacy: boolean, saved?: string[]) {
  const keys = saved ?? [0, 1, 3].map(offset => people[(day - 1 + offset) % (legacy ? 8 : 26)].key);
  return keys.map(key => ({ key, phrase: residentByKey.get(key)!.lines[0] }));
}
const dailyNeighbors = (day: number) =>
  [0, 1, 2].map(offset => tour[((day - 1) * 3 + offset) % tour.length].key);
const objects = new Map(furniture.flatMap(f => f.items.map(i => [i.phrase.text, i.phrase] as const)));
const objectSets = [
  ['闹钟', '牙刷', '冰箱'], ['枕头', '手机', '碗'], ['台灯', '毛巾', '电视'],
  ['拖鞋', '牙膏', '菜刀'], ['窗帘', '书', '筷子'], ['衣柜', '浴缸', '锅'],
];
const placeSets = [
  ['market', 'station', 'cafe'], ['tea', 'road', 'restaurant'], ['street', 'cafe', 'market'],
];
const visitSets = [
  ['bakery', 'books', 'florist'], ['school', 'library', 'stationery'], ['buns', 'hotel', 'teashop'],
  ['fashion', 'cinema', 'ice'], ['post', 'bank', 'clinic'], ['gifts', 'museum', 'pottery'],
  ['bikes', 'pets', 'tech'], ['music', 'park', 'sports'], ['fruit', 'opera', 'candy'],
];
const places = new Map([...placeSets, ...visitSets].flat().map(key => [key, venues[key] ? word(venues[key].name) : place(key)]));
export const questIds: QuestId[] = ['items', 'neighbors', 'places', 'dialogue', 'basket', 'shops'];
const quests = {
  items: {
    name: 'Trong nhà', title: 'Tìm đồ cho Dodo', xp: 80, coins: 50,
    line: word('请帮我找三样东西。|Chạm vào ba món đồ này trong nhà để mở thẻ từ.'),
    targets: (day: number) => objectSets[(day - 1) % objectSets.length].map(key => ({ key, phrase: objects.get(key)! })),
  },
  neighbors: {
    name: 'Hàng xóm', title: 'Lời chào đầu phố', xp: 100, coins: 60,
    line: word('跟邻居打个招呼吧！|Chạm vào ba người có dấu sao để nghe họ nói.'),
    targets: neighbors,
  },
  places: {
    name: 'Dạo phố', title: 'Khám phá thành phố', xp: 120, coins: 80,
    line: word('去这三个地方看看吧！|Đi ngang cửa ba địa điểm có dấu sao. Không cần dừng lại hay làm bài luyện từ.'),
    targets: (day: number, legacy: boolean) => (day === 1 || legacy ? placeSets[(day - 1) % placeSets.length]
      : visitSets[(day - 2) % visitSets.length]).map(key => ({ key, phrase: places.get(key)! })),
  },
  dialogue: {
    name: 'Hội thoại', title: 'Ba lời đáp', xp: 120, coins: 60,
    line: word('请回答三个问题。|Trả lời đúng một câu ở mỗi chủ đề dưới đây. Bạn có thể thử lại.'),
    targets: (day: number) => [0, 1, 2].map(offset => {
      const index = ((day - 1) * 3 + offset) % practiceCards.length;
      return { key: String(index + 1), phrase: practiceCards[index][0].prompt };
    }),
  },
  basket: {
    name: 'Giỏ quả', title: 'Đơn hàng trái cây', xp: 140, coins: 70,
    line: word('请帮我买六种水果。|Chọn đúng loại và số lượng trong một giỏ luyện tập. Bạn không mất tiền.'),
    targets: () => [{ key: 'full', phrase: word('六种水果|Hoàn thành một giỏ gồm 6 loại quả') }],
  },
  shops: {
    name: 'Ghé tiệm', title: 'Nghe lời người bán', xp: 160, coins: 80,
    line: word('听一听，选一选。|Đến từng địa điểm có dấu sao, nghe và chọn đúng từ ở cửa.'),
    targets: (day: number) => visitSets[(day - 1) % visitSets.length].map(key => ({ key, phrase: places.get(key)! })),
  },
};

export function quest(g: Game, id: QuestId) {
  const config = quests[id];
  const saved = g.dodoQuests?.[id];
  const progress = saved?.claimed && saved.claimed < g.day ? undefined : saved;
  const keys = id === 'neighbors' && !progress ? dailyNeighbors(g.day) : progress?.residents;
  const targets = config.targets(progress?.day ?? g.day, !!progress && !progress.expanded, keys).map(item => {
    const done = !!progress?.found.includes(item.key);
    if (id !== 'dialogue') return { ...item, done };
    const topic = Number(item.key);
    const next = g.dodoStudy?.pages[topic]?.next ?? 0;
    const prompt = practiceCards[topic - 1][done ? 1 - next : next].prompt;
    return { ...item, phrase: prompt, done };
  });
  const found = targets.filter(item => item.done).length;
  const status = !progress ? 'available' : progress.claimed ? 'claimed' : found === targets.length ? 'ready' : 'active';
  return { id, name: config.name, title: config.title, xp: config.xp, coins: config.coins,
    line: config.line, targets, status, found };
}
export type Quest = ReturnType<typeof quest>;

function completedVisits(g: Game, targets: Quest['targets']) {
  return targets.filter(t => !t.done && Object.hasOwn(venues, t.key) && visitXp(g, t.key)).map(t => t.key);
}

// Old saves have no objectives. Ignore a damaged entry without losing the rest of the city.
export function restoreQuests(game: Game) {
  const saved = game.dodoQuests;
  if (saved === undefined) return game;
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return { ...game, dodoQuests: undefined };
  let cleaned = saved;
  for (const id of questIds) {
    const entry = saved[id];
    if (entry === undefined) continue;
    if (entry && Number.isSafeInteger(entry.day) && entry.day > 0 && entry.day <= game.day &&
        Array.isArray(entry.found) && entry.found.every(key => typeof key === 'string') &&
        (entry.residents === undefined || (Array.isArray(entry.residents) && entry.residents.length === 3 &&
          new Set(entry.residents).size === 3 && entry.residents.every(key => residentByKey.has(key)))) &&
        (entry.claimed === undefined ||
          (Number.isSafeInteger(entry.claimed) && entry.claimed >= entry.day && entry.claimed <= game.day))) continue;
    if (cleaned === saved) cleaned = { ...saved };
    delete cleaned[id];
  }
  // Earlier maps could miss a stop even after the door lesson was completed.
  const route = cleaned.places;
  if (route && !route.claimed) {
    const missing = completedVisits(game, quest({ ...game, dodoQuests: cleaned }, 'places').targets);
    if (missing.length) cleaned = { ...cleaned, places: { ...route, found: [...route.found, ...missing] } };
  }
  return cleaned === saved ? game : { ...game, dodoQuests: cleaned };
}

export function markTarget(g: Game, id: QuestId, key: string) {
  const progress = g.dodoQuests?.[id];
  if (!progress || progress.claimed || progress.found.includes(key)) return false;
  if (!quest(g, id).targets.some(item => item.key === key)) return false;
  progress.found.push(key);
  return true;
}

// Keep unclaimed targets and earned rewards intact when starting a new morning.
export function morningQuests(g: Game) {
  for (const id of ['items', 'neighbors'] as const) {
    const q = quest(g, id);
    if (q.status !== 'available') continue;
    g.dodoQuests ??= {};
    g.dodoQuests[id] = { day: g.day, found: [],
      ...(id === 'neighbors' ? { residents: q.targets.map(t => t.key) } : {}),
    };
  }
}
export function questAction(g: Game, key: string) {
  if (g.report || g.route || g.queue.length || g.bill) return false;
  const [, action, id, x, y] = key.split(':');
  const kind = questIds.find(k => k === id);
  if (!kind) return false;
  if (action === 'find') {
    // Study and listening results are recorded only by their answer handlers.
    if (kind !== 'items' && kind !== 'neighbors' && kind !== 'places') return false;
    if (kind === 'items' && g.at !== 'home') return false;
    return markTarget(g, kind, x);
  }
  const point = { x: Number(x), y: Number(y) };
  if (!nearDodo(point) || !cityArea.onPath(point)) return false;
  const q = quest(g, kind);
  if (action === 'accept' && q.status === 'available') {
    g.dodoQuests ??= {};
    // A door lesson already passed today cannot be played a second time.
    const found = kind === 'shops' || kind === 'places' ? completedVisits(g, q.targets) : [];
    g.dodoQuests[kind] = { day: g.day, found,
      ...(kind === 'places' ? { expanded: true } : {}),
      ...(kind === 'neighbors' ? { residents: q.targets.map(t => t.key) } : {}),
    };
    return true;
  }
  const progress = g.dodoQuests?.[kind];
  if (action !== 'claim' || !progress || q.status !== 'ready') return false;
  progress.claimed = g.day;
  g.xp += q.xp;
  g.today.xp += q.xp;
  receive(g, 'Dodo · ' + q.title, q.coins);
  return true;
}
