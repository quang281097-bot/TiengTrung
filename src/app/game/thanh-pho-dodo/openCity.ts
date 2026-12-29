import { addTime, clamp, level, pick, type Game } from '../life/model';
import { receive } from '../life/wallet';
import { farmAction, marketSale, neglectLimit, restoreFarm, type Farm } from './farm';
import { harvestStep } from './quests';
import { location, reached } from './cityLife';
import { venues } from './districts';
import { residentByKey } from './residents';

export const trails = ['kitchen', 'detective', 'festival'] as const;
export type Trail = typeof trails[number];
export const projects = {
  kitchen: { title: 'Bếp sẻ chia', at: 'plaza', skill: 'Nghe đơn',
    stages: ['Khoảnh sân trống', 'Xe đồ ăn', 'Quầy bánh', 'Chợ đêm'] },
  detective: { title: 'Bưu cục bí mật', at: 'books', skill: 'Suy luận',
    stages: ['Góc hiệu sách', 'Hòm thư', 'Bốt tìm đồ', 'Bưu điện cổ'] },
  festival: { title: 'Vườn ánh sáng', at: 'park', skill: 'Tổ chức',
    stages: ['Bãi cỏ', 'Giàn hoa', 'Vườn đèn', 'Sân khấu'] },
};
export const thresholds = [0, 2, 6, 12];
export type Trip = {
  day: number; seed: number; rank: number; route: number; step: number;
  errors: number; misses: number; weather: 'rain' | 'night' | 'fair';
};
type Track = { count: number; stars: number; skill: number; journal?: number[]; trip?: Trip };
export type OpenCity = {
  tracks: Partial<Record<Trail, Track>>;
  stampDay?: number;
  stamps?: number[];
  garden?: Garden;
  farm?: Farm;
};
export const trackOf = (g: Game, key: Trail): Track => g.dodoWorld?.tracks[key] ?? { count: 0, stars: 0, skill: 0 };
export const stageOf = (track: Track) => thresholds.filter(n => track.stars >= n).length - 1;
export const ranks = ['Làm quen', 'Tự tin', 'Thử thách', 'Cao thủ'];

export const beds = ['home','bakery','cafe','market','station','florist'] as const;
export type Bed = typeof beds[number];
export const crops = [
  { name:'薄荷|Bạc hà', days: 2, price: 9, color:'#8ae58a', effect:'Hồi 15 năng lượng' },
  { name:'草莓|Dâu tây', days: 3, price: 18, color:'#f34d48', effect:'Tăng 25 điểm no' },
  { name:'向日葵|Hướng dương', days: 4, price: 30, color:'#ffbf27', effect:'Tăng 30 điểm vui vẻ' },
];
type Plant = { crop: number; day: number; watered: boolean };
export type Garden = Partial<Record<Bed,Plant>>;

export function growing(g: Game, bed: Bed) {
  const plant = g.dodoWorld?.garden?.[bed];
  if (!plant) return;
  const crop = crops[plant.crop];
  const left = Math.max(0, plant.day + crop.days - Number(plant.watered) - g.day);
  return { plant, crop, left, xp: 10 * crop.days, stage: left === 0 ? 2 : plant.day === g.day ? 0 : 1 };
}

export function waterAfterRain(g: Game) {
  if (g.weather !== 1) return;
  for (const field of Object.values(g.dodoWorld?.farm?.fields ?? {})) {
    if (field && field.missed < neglectLimit) {
      field.watered = true;
      field.missed = 0;
      harvestStep(g,field.seed,'water');
    }
  }
  for (const p of Object.values(g.dodoWorld?.garden ?? {})) {
    if (p) p.watered = true;
  }
}

function tendGarden(g: Game, world: OpenCity, action: string, site: string, value: string, x: string, y: string) {
  const bed = beds.find(k => k === site);
  if (!bed || !x || !y || !reached(bed,{x:Number(x),y:Number(y)})) return false;
  const garden = world.garden ??= {};
  const plot = growing(g,bed);
  if (action === 'plant') {
    if (plot || !crops.some((_,i) => String(i) === value)) return false;
    garden[bed] = { crop:Number(value), day:g.day, watered:g.weather===1 };
  } else {
    if (!plot || String(plot.plant.day) !== value) return false;
    if (action === 'water') {
      if (plot.plant.watered || !plot.left) return false;
      plot.plant.watered = true;
    } else {
      if (action !== 'harvest' || plot.left) return false;
      const { plant, crop, xp } = plot;
      receive(g, 'Vườn phố · ' + crop.name.split('|')[1], crop.price*10);
      g.xp += xp;
      g.today.xp += xp;
      if (!plant.crop) g.energy = clamp(g.energy + 15);
      else if (plant.crop === 1) g.fullness = clamp(g.fullness + 25);
      else g.mood = clamp(g.mood + 30);
      delete garden[bed];
    }
  }
  addTime(g,5);
  return true;
}

export const postcards = [
  ['florist', 'Mùa hướng dương', '这里有花，没有花瓶也能买一束。|Có thể mua một bó hoa dù chưa có bình.'],
  ['station', 'Chuyến xe đầu', '大家在这里等公共汽车。|Mọi người chờ xe buýt ở đây.'],
  ['bakery', 'Bánh mới ra lò', '早上能闻到刚出炉的面包香。|Buổi sáng thơm mùi bánh mì mới ra lò.'],
  ['park', 'Mặt nước xanh', '这里有喷泉，大家喜欢来散步。|Có đài phun nước, người ta hay đến tản bộ.'],
  ['tea', 'Ấm trà xanh', '去茶馆坐一坐，喝杯热茶吧。|Ngồi trong quán trà, uống một chén trà nóng nhé.'],
  ['market', 'Giỏ đầy', '推着购物车，去买鸡蛋和青菜。|Đẩy xe mua trứng và rau xanh.'],
  ['books', 'Trang sách cũ', '我想买一本中文词典。|Mình muốn mua một cuốn từ điển tiếng Trung.'],
  ['cafe', 'Mùi cà phê', '可可在这里给客人做拿铁。|Khả Khả pha latte cho khách ở đây.'],
  ['restaurant', 'Bát mì nóng', '我想去饭店吃一碗热面。|Mình muốn đến nhà hàng ăn mì nóng.'],
  ['home', 'Cửa nhà số 18', '小雪每天晚上回这里睡觉。|Tối nào Tiểu Tuyết cũng về đây ngủ.'],
] as const;

export function postcard(g: Game) {
  const index = ((g.day - 1) * 7) % postcards.length;
  const [at, title, hint] = postcards[index];
  return { at, title, hint, index, found: g.dodoWorld?.stampDay === g.day };
}

type Base = { at: string; task: string; line: string; tip: string };
export type Encounter = Base & (
  | { mode: 'basket'; items: string[]; amounts: number[] }
  | { mode: 'number'; result: string; unit: string }
  | { mode: 'choose'; options: string[] }
  | { mode: 'tiles'; parts: string[]; extra: string[] }
);
const zh = ['零','一','两','三','四','五','六','七','八','九'];
const foods = [
  ['bakery','Tiệc bánh đầu ngõ','个','1906'],
  ['buns','Bữa sáng nóng hổi','个','1677'],
  ['teashop','Trà cho khách đường xa','杯','2933'],
  ['ice','Xe kem sắc màu','份','1155'],
  ['fruit','Giỏ quả cho cả phố','份','633'],
  ['candy','Gói kẹo tuổi thơ','份','389'],
] as const;
const lost = [
  ['station','chiếc ô','雨伞','雨衣','182'],
  ['cinema','chiếc ví','钱包','背包','2431'],
  ['library','cuốn sổ','笔记本','词典','625'],
  ['sports','bình nước','水杯','水壶','1389'],
  ['school','chiếc cặp','书包','文具盒','379'],
  ['post','bưu kiện','包裹','信封','171'],
] as const;
const events = [
  ['music','Đêm nhạc ngoài trời','音乐会','1388'],
  ['museum','Phòng tranh nhỏ','画展','606'],
  ['opera','Sân khấu rối','木偶戏','797'],
  ['school','Ngày hội đọc sách','读书会','379'],
  ['pottery','Ngày hội làm gốm','陶艺节','1155'],
  ['cinema','Buổi chiếu phim','电影放映会','2431'],
] as const;
const colors = ['红','蓝','黄','绿','白','黑'];
const directions = ['左边','右边','中间'];

const chapters = {
  kitchen: foods.map(f => f[1]),
  detective: lost.map(l => 'Dấu vết ' + l[1]),
  festival: events.map(e => e[1]),
};

function journalFor(track: Track, id: Trail) {
  const recent = track.journal;
  const size = chapters[id].length;
  if (!Array.isArray(recent) || !recent.length || recent.length > size || recent.length > track.count
    || new Set(recent).size !== recent.length || recent.some(v => !valid(v, size - 1))) return [];
  return recent;
}

function invitation(g: Game, id: Trail, track: Track, route: number): Trip {
  const weather = g.time >= 1080 ? 'night' : g.weather === 1 ? 'rain' : 'fair';
  const seed = (Math.imul(g.day, 113) + Math.imul(track.count, 7879) + trails.indexOf(id) * 5503
    + (weather === 'night' ? 157 : weather === 'rain' ? 283 : 0)) >>> 0;
  const lv = level(g);
  const base = lv >= 36 ? 3 : lv >= 20 ? 2 : lv >= 10 ? 1 : 0;
  const rank = Math.max(0, Math.min(3, base + Math.floor(track.skill / 3)));
  return { day: g.day, seed, rank, route, weather, step: 0, errors: 0, misses: 0 };
}

// An accepted invitation keeps its facts even across midnight, promotions and
// layout changes. Reading the board never consumes the game's random stream.
export function tripView(g: Game, id: Trail, route = 0) {
  const track = trackOf(g, id);
  const run = track.trip ?? invitation(g, id, track, route);
  const { seed, rank, weather } = run;
  const paid = !!run.route;
  const rng = { seed };
  const roll = (n: number) => pick(rng, n);
  // A city day changes the order of offers. Completing one per day must
  // still reveal the whole collection before the next volume starts.
  const titles = chapters[id];
  const journal = journalFor(track, id);
  const remaining = titles.map((_, i) => i).filter(i => journal.length === titles.length
    ? i !== journal[journal.length - 1] : !journal.includes(i));
  const index = remaining[(run.day + track.count + trails.indexOf(id) * 2) % remaining.length];
  const project = projects[id];
  const finale = paid ? ({ kitchen: 'hotel', detective: 'station', festival: 'cafe' })[id] : project.at;
  const steps: Encounter[] = [];
  let title: string, story: string, host: string;
  const amount = 2 + roll(3), other = 1 + roll(3);
  const price = 4 + roll(7);
  const bonus = weather === 'night' ? 3 : weather === 'rain' ? 2 : 0;
  if (id === 'kitchen') {
    const [shop, name, unit, person] = foods[index];
    title = name;
    host = person;
    story = paid ? 'Nhà trọ đặt một phần ăn cho đoàn khách vừa đến.' : 'Bà Lâm đang chuẩn bị một bữa ăn miễn phí ở quảng trường.';
    const items = venues[shop].terms.map(t => t.split('|')[0]);
    const a = roll(3), b = (a + 1 + roll(2)) % 3;
    const amounts = [0,0,0];
    amounts[a] = amount;
    amounts[b] = other;
    const one = items[a], two = items[b];
    const request = rank > 0
      ? '先订' + zh[amount + 1] + unit + one + '和' + zh[other] + unit + two + '。等等，' + one + '少要一' + unit + '。'
      : '我要' + zh[amount] + unit + one + '和' + zh[other] + unit + two + '。';
    steps.push({ mode: 'basket', at: shop, task: 'Soạn đúng phần khách cần', items, amounts,
      line: request + '|Cần ' + amount + ' phần ' + one + ' và ' + other + ' phần ' + two + '.',
      tip: rank ? '少要 nghĩa là bớt đi. Chỉ đổi món khách nhắc lại.' : 'Nghe số đứng trước từng món.' });
    if (rank >= 2) {
      const discount = 2 + roll(4);
      steps.push({ mode: 'number', at: shop, task: 'Đối chiếu hóa đơn', unit: 'tệ',
        line: '一共' + (amount + other) + '份，每份' + price + '元，优惠' + discount + '元。|Mỗi phần ' + price + ' tệ, giảm ' + discount + ' tệ trên cả đơn.',
        result: String((amount + other) * price - discount), tip: 'Nhân đơn giá với tổng số phần rồi trừ khoản giảm một lần.' });
    }
    const wrap = weather === 'rain' ? '防水袋' : weather === 'night' ? '保温袋' : '纸袋';
    steps.push({ mode: 'choose', at: shop, task: 'Chọn cách đóng gói',
      line: (weather === 'rain' ? '外面下雨了，别让东西淋湿。|Bên ngoài đang mưa, giữ đồ khô nhé.'
        : weather === 'night' ? '路很远，别让温度变了。|Đường xa, nhớ giữ nhiệt độ.'
        : '不要塑料袋，用纸袋吧。|Dùng túi giấy thay túi nhựa nhé.'),
      options: [wrap, ...['纸袋','保温袋','防水袋','塑料袋'].filter(s => s !== wrap)],
      tip: '防水 là chống nước, 保温 là giữ nhiệt, 纸 là giấy.' });
    steps.push({ mode: 'tiles', at: finale, task: 'Báo đã giao đủ phần ăn',
      line: '东西送到了吗？|Đồ được giao đến chưa?', parts: ['您订的', (amount + other) + '份', '都', '送到了'],
      extra: ['还没', String(amount + other + 1) + '份'], tip: 'Bắt đầu bằng “những phần quý khách đặt”, kết thúc bằng “đã giao đến”.' });
  } else if (id === 'detective') {
    const [scene, thing, item, decoy, person] = lost[index];
    title = 'Dấu vết ' + thing;
    host = person;
    story = paid ? 'Một hành khách sắp rời phố. Hãy tìm đồ và trả tận tay ở bến xe.' : 'Tìm món đồ bị thất lạc và mang về hòm thư cạnh hiệu sách.';
    const k = roll(colors.length), color = colors[k], wrong = colors[(k + 1) % colors.length];
    const pos = roll(3), side = directions[pos], otherSide = directions[(pos + 1) % 3];
    const mark = (color: string, name: string, dir: string) => dir + '的' + color + '色' + name;
    steps.push({ mode: 'choose', at: scene, task: 'Đối chiếu lời nhân chứng',
      line: (rank ? '不是' + wrong + '色的，是' : '我看到的就是') + color + '色的' + item + '，在' + side + '。|Tìm ' + thing + ' màu ' + color + ' ở ' + side + '.',
      options: [mark(color,item,side),mark(wrong,item,side),mark(color,decoy,side),mark(color,item,otherSide)],
      tip: 'Nhớ cả màu, đồ vật và vị trí. 左 là trái, 右 là phải, 中间 là ở giữa.' });
    const d1 = 1 + roll(8), d2 = d1 + 1, d3 = 1 + roll(8);
    const desk = weather === 'rain' ? 'library' : 'post';
    steps.push({ mode: 'number', at: desk, task: 'Giải mã tủ giữ đồ', unit: 'mã 3 số',
      line: '第一位是' + d1 + '，第二位比第一位大一，最后一位是' + d3 + '。|Chữ số giữa lớn hơn chữ số đầu một đơn vị.',
      result: '' + d1 + d2 + d3, tip: '第一位 là số đầu, 最后一位 là số cuối. Ghép ba chữ số.' });
    if (rank >= 2) steps.push({ mode: 'tiles', at: desk, task: 'Yêu cầu mô tả đồ để xác minh',
      line: '这是我的！|Đây là đồ của tôi!', parts: ['请','您','描述一下','丢失的','物品'], extra: ['买','价格'],
      tip: '礼貌地请对方描述物品。 Hãy nhờ người đối diện mô tả món đồ.' });
    steps.push({ mode: 'tiles', at: finale, task: 'Nhắn cho chủ món đồ',
      line: '有消息了吗？|Có tin gì chưa?', parts: ['我','已经','找到', '您的', item + '了'], extra: ['没有', decoy + '了'],
      tip: 'Dùng 已经…了 để báo đã tìm thấy.' });
  } else {
    const [place, name, show, person] = events[index];
    title = name; host = person;
    story = paid ? 'Quán cà phê muốn đặt một buổi diễn riêng. Tính lại giờ và chuẩn bị vé.' : 'Cùng cư dân tổ chức sự kiện ở công viên. Hãy chốt giờ và giúp đón khách.';
    const hour = 2 + roll(5), delay = (roll(3) + 1) * 10;
    const time = (h: number, m: number) => '下午' + h + '点' + (m ? m + '分' : '整');
    steps.push({ mode: 'choose', at: place, task: 'Chọn giờ mở cửa đón khách',
      line: show + '下午' + hour + '点开始，提前' + delay + '分钟入场。|Bắt đầu lúc ' + hour + ' giờ chiều. Vào sớm ' + delay + ' phút.',
      options: [time(hour-1,60-delay),time(hour,0),time(hour,delay),time(hour-1,0)],
      tip: '提前 nghĩa là sớm hơn. Tính ngược từ giờ bắt đầu.' });
    const seats = 4 + roll(5), spare = rank ? other : 0;
    steps.push({ mode: 'number', at: 'stationery', task: 'Đặt in số vé có thể bán', unit: 'vé',
      line: '一共' + amount + '排，每排' + seats + '个座位。' + (spare ? '给嘉宾留' + spare + '个座位。' : '') +
        '|Có ' + amount + ' hàng, mỗi hàng ' + seats + ' ghế. Giữ lại ' + spare + ' ghế khách mời.',
      result: String(seats * amount - spare), tip: '排 là hàng ghế, 留 là chừa lại.' });
    if (rank >= 2) steps.push({ mode: 'number', at: 'stationery', task: 'Dự tính số tiền bán vé', unit: 'tệ',
      line: '每张票' + price + '元，有' + other + '张没卖出去。|Mỗi vé ' + price + ' tệ, còn ' + other + ' vé chưa bán.',
      result: String((seats * amount - spare - other) * price), tip: 'Dùng số vé vừa in, trừ vé còn lại rồi nhân đơn giá.' });
    steps.push({ mode: 'tiles', at: finale, task: 'Mời khán giả vào đúng giờ',
      line: '什么时候可以进场？|Khi nào được vào?', parts: ['请','大家','提前',delay + '分钟','入场'],
      extra: ['推迟', (delay+10) + '分钟'], tip: 'Nhắc lại số phút vào sớm ở bước đầu.' });
  }
  if (rank >= 3) {
    const follow = [
      ['今天人太多了，下次能分两批吗？|Lần tới có thể chia thành hai đợt không?', ['当然可以','我会','提前','安排好'], ['已经','推迟了']],
      ['如果下雨怎么办？|Nếu trời mưa thì sao?', ['如果','下雨','我们','就','改到室内'], ['还是','所以']],
      ['临时有事，能换个时间吗？|Tôi bận đột xuất, đổi giờ được không?', ['可以','您','什么时候','方便'], ['不能','哪里']],
    ] as const;
    const [line, parts, extra] = follow[roll(follow.length)];
    steps.push({ at: finale, mode: 'tiles', task: 'Đồng ý và đề xuất phương án phù hợp', line,
      parts: [...parts], extra: [...extra], tip: 'Trả lời đúng tình huống. Nếu có giả thiết, dùng 如果…就…' });
  }
  const xp = 65 + rank * 25 + (run.errors === 0 ? 25 : 0);
  const yuan = (paid ? 26 : 10) + bonus + 2 * stageOf(track);
  const hearts = paid ? 2 : 5;
  const stars = paid ? 1 : 2;
  return { id, project, track, run, title, index, journal, titles, story, steps, host: residentByKey.get(host)!, finale, xp, yuan, hearts, stars };
}
export type TripView = ReturnType<typeof tripView>;

function valid(n: number, max = Number.MAX_SAFE_INTEGER) {
  return Number.isSafeInteger(n) && n >= 0 && n <= max;
}
export function restoreWorld(g: Game): Game {
  const raw = g.dodoWorld;
  if (raw === undefined) return g;
  const clean: OpenCity = { tracks: {} };
  for (const id of trails) {
    const t = raw?.tracks?.[id];
    if (!t || !valid(t.count) || !valid(t.stars,t.count*2) || t.stars < t.count ||
      !Number.isInteger(t.skill) || t.skill < -3 || t.skill > 9) continue;
    const saved: Track = { count: t.count, stars: t.stars, skill: t.skill };
    const journal = journalFor(t, id);
    if (journal.length) saved.journal = journal;
    clean.tracks[id] = saved;
    const r = t.trip;
    if (r && valid(r.day,g.day) && r.day > 0 && valid(r.seed,0xffffffff) && valid(r.rank,3) && valid(r.route,1)
        && ['fair','rain','night'].includes(r.weather) && valid(r.errors) && valid(r.misses,r.errors) && valid(r.step,5)
        && r.step < tripView(g,id).steps.length) {
      saved.trip = { day:r.day, seed:r.seed, rank:r.rank, route:r.route, weather:r.weather, step:r.step, errors:r.errors, misses:r.misses };
    }
  }
  if (raw?.stampDay && valid(raw.stampDay,g.day)) clean.stampDay = raw.stampDay;
  if (Array.isArray(raw?.stamps)) clean.stamps = [...new Set(raw.stamps.filter(n => valid(n,postcards.length-1)))];
  if (raw?.garden && typeof raw.garden === 'object') {
    clean.garden = {};
    for (const bed of beds) {
      const plant = raw.garden[bed];
      if (plant && valid(plant.crop,crops.length-1) && valid(plant.day,g.day) && plant.day > 0 && typeof plant.watered === 'boolean')
        clean.garden[bed] = { crop:plant.crop, day:plant.day, watered:plant.watered };
    }
  }
  if (raw?.farm && typeof raw.farm === 'object') clean.farm = restoreFarm(raw.farm, g.day);
  return JSON.stringify(raw) === JSON.stringify(clean) ? g : { ...g, dodoWorld: clean };
}

// Invalid payloads do not consume attempts. A wrong answer costs the
// first-try bonus only; navigation and the other two trails stay available.
function matches(step: Encounter, input: string) {
  if (step.mode === 'number') return /^\d{1,5}$/.test(input) ? input === step.result : undefined;
  if (!/^\d(,\d)*$/.test(input)) return;
  const selected = input.split(',').map(Number);
  if (step.mode === 'basket') return selected.length === step.items.length
    ? selected.every((n,i) => step.amounts[i] === n) : undefined;
  if (step.mode === 'choose') return selected.length === 1 && selected[0] < step.options.length ? selected[0] === 0 : undefined;
  const tiles = [...step.parts,...step.extra];
  if (selected.length !== step.parts.length || new Set(selected).size !== selected.length || selected.some(i => i >= tiles.length)) return;
  return selected.every((n,i) => tiles[n] === step.parts[i]);
}

export function worldAction(g: Game, key: string) {
  if (g.route || g.queue.length || g.bill || g.report) return false;
  const [, , action, name, serial, step, x, y, input, ...extra] = key.split(':');
  const world = g.dodoWorld ??= { tracks: {} };
  if (action === 'farmSale') return marketSale(g, key);
  if (action === 'farm') return farmAction(g, key);
  if (action === 'plant' || action === 'water' || action === 'harvest')
    return y === undefined && tendGarden(g,world,action,name,serial,step,x);
  if (action === 'stamp') {
    const card = postcard(g);
    if (card.found || name !== String(g.day) || x !== undefined ||
        !reached(card.at,{x:Number(serial),y:Number(step)})) return false;
    world.stampDay = g.day;
    const album = world.stamps ??= [];
    if (!album.includes(card.index)) album.push(card.index);
    const xp = album.length === postcards.length ? 90 : 40;
    g.xp += xp;
    g.today.xp += xp;
    addTime(g,3);
    return true;
  }
  const id = trails.find(t => t === name);
  if (!id) return false;
  const track = world.tracks[id] ??= { count: 0, stars: 0, skill: 0 };
  if (serial !== String(track.count)) return false;
  if (action === 'take') {
    if (track.trip || x !== undefined || !['0','1'].includes(step)) return false;
    track.trip = invitation(g,id,track,Number(step));
    return true;
  }
  const run = track.trip;
  if (!run || action !== 'solve' || extra.length || !input || step !== String(run.step)) return false;
  const trip = tripView(g,id);
  const scene = trip.steps[run.step];
  if (!x || !y || !reached(scene.at,{x:Number(x),y:Number(y)})) return false;
  const correct = matches(scene,input);
  if (correct === undefined) return false;
  if (!correct) {
    run.errors++;
    run.misses++;
    return true;
  }
  addTime(g,6);
  run.misses = 0;
  if (++run.step === trip.steps.length) {
    track.journal = trip.journal.length === trip.titles.length ? [trip.index] : [...trip.journal, trip.index];
    track.count++;
    track.stars += trip.stars;
    track.skill = Math.max(-3,Math.min(9,track.skill + (run.errors === 0 ? 1 : run.errors >= 2 ? -1 : 0)));
    delete track.trip;
    g.xp += trip.xp;
    g.today.xp += trip.xp;
    receive(g, 'Phố tự do · ' + trip.title, trip.yuan * 10);
    const life = g.dodoLife ??= { runs:{}, points:{}, chats:{}, owned:[], worn:[] };
    const person = trip.host.key;
    life.points[person] = (life.points[person] ?? 0) + trip.hearts;
  }
  return true;
}

export const stopName = (at: string) => location(at).name.vi.split(' · ')[0];
