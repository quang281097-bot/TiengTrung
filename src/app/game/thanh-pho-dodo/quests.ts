import { word, type Game, type QuestId } from '../life/model';
import { place } from '../life/travel';
import { receive } from '../life/wallet';
import { furniture } from '../life/homeMotion';
import { distance, type Point } from '../life/walkMap';
import { cityArea } from '../life/cityMotion';

export const dodo = { x: 224, y: 299 };
export const meetingPoint = { x: 263, y: 310 };
export const nearDodo = (p: Point) => distance(p, dodo) <= 51;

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
export const people = locals.map(([x, y, tile, text]) => ({ x, y, tile, phrase: word(text) }));
const objects = new Map(furniture.flatMap(f => f.items.map(i => [i.phrase.text, i.phrase] as const)));
const objectSets = [
  ['闹钟', '牙刷', '冰箱'], ['枕头', '手机', '碗'], ['台灯', '毛巾', '电视'],
  ['拖鞋', '牙膏', '菜刀'], ['窗帘', '书', '筷子'], ['衣柜', '浴缸', '锅'],
];
const placeSets = [
  ['market', 'station', 'cafe'], ['tea', 'road', 'restaurant'], ['street', 'cafe', 'market'],
];
const places = new Map(placeSets.flat().map(key => [key, place(key)]));
export const questIds: QuestId[] = ['items', 'neighbors', 'places'];
const quests = {
  items: {
    name: 'Trong nhà', title: 'Tìm đồ cho Dodo', xp: 80, coins: 50,
    line: word('请帮我找三样东西。|Chạm vào ba món đồ này trong nhà để mở thẻ từ.'),
    targets: (day: number) => objectSets[(day - 1) % objectSets.length].map(key => ({ key, phrase: objects.get(key)! })),
  },
  neighbors: {
    name: 'Hàng xóm', title: 'Lời chào đầu phố', xp: 100, coins: 60,
    line: word('跟邻居打个招呼吧！|Chạm vào ba người có dấu sao để nghe họ nói.'),
    targets: (day: number) => [0, 1, 3].map(offset => {
      const person = people[(day - 1 + offset) % people.length];
      return { key: String(person.x), phrase: person.phrase };
    }),
  },
  places: {
    name: 'Dạo phố', title: 'Khám phá thành phố', xp: 120, coins: 80,
    line: word('去这三个地方看看吧！|Đến trước cửa ba địa điểm này trên bản đồ.'),
    targets: (day: number) => placeSets[(day - 1) % placeSets.length].map(key => ({ key, phrase: places.get(key)! })),
  },
};

export function quest(g: Game, id: QuestId) {
  const config = quests[id];
  const saved = g.dodoQuests?.[id];
  const progress = saved?.claimed && saved.claimed < g.day ? undefined : saved;
  const targets = config.targets(progress?.day ?? g.day).map(item => ({
    ...item, done: !!progress?.found.includes(item.key),
  }));
  const found = targets.filter(item => item.done).length;
  const status = !progress ? 'available' : progress.claimed ? 'claimed' : found === targets.length ? 'ready' : 'active';
  return { id, name: config.name, title: config.title, xp: config.xp, coins: config.coins,
    line: config.line, targets, status, found };
}
export type Quest = ReturnType<typeof quest>;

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
        (entry.claimed === undefined ||
          (Number.isSafeInteger(entry.claimed) && entry.claimed >= entry.day && entry.claimed <= game.day))) continue;
    if (cleaned === saved) cleaned = { ...saved };
    delete cleaned[id];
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

// A quest is an optional map objective, never a step in the campaign queue.
export function questAction(g: Game, key: string) {
  if (g.report || g.route || g.queue.length || g.bill) return false;
  const [, action, id, x, y] = key.split(':');
  const kind = questIds.find(k => k === id);
  if (!kind) return false;
  if (action === 'find') {
    if (kind === 'items' && g.at !== 'home') return false;
    return markTarget(g, kind, x);
  }
  const point = { x: Number(x), y: Number(y) };
  if (!nearDodo(point) || !cityArea.onPath(point)) return false;
  const q = quest(g, kind);
  if (action === 'accept' && q.status === 'available') {
    g.dodoQuests ??= {};
    g.dodoQuests[kind] = { day: g.day, found: [] };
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
