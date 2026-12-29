import { seeds, products, produce, type Seed, type Product } from './farmProduce';
import { recordFarmWork } from './farmWork';
import { addTime, pick, wakeTime, type Game } from '../life/model';
import { debit, receive } from '../life/wallet';
import { spending } from '../life/payment';
import { farmProgress, harvestStep } from './quests';
import { location, reached } from './cityLife';
import { nearStop, plots, stops, type WorkSpot } from './farmLayout';
import type { Point } from '../life/walkMap';
import { festivalJob } from './lakeFestival';
import { professions } from './professions';

export const farmGate = professions.farm.site;
export { plots };
export { seeds, products, produce, type Seed, type Product };
export const pens = ['coop', 'pond', 'dairy', 'sty'] as const;
export const livestock = {
  coop: { item:'eggs', word:'喂鸡|Cho gà ăn', adopt:'Đưa 2 gà con vào chuồng', young:'Gà con', adult:'Gà mái', harvest:'Nhặt 2 quả trứng', feed:'Cho gà ăn', result:'Gà đã đẻ trứng trong ổ.' },
  pond: { item:'fish', word:'喂鱼|Cho cá ăn', adopt:'Thả cá giống', young:'Cá giống', adult:'Cá', harvest:'Thu 2 con cá', feed:'Cho cá ăn', result:'Cá đã lớn. Sau khi thu, hãy mua cá giống cho lứa mới.' },
  dairy: { item:'milk', word:'喂牛|Cho bò ăn', adopt:'Đưa bê vào chuồng', young:'Bê con', adult:'Bò sữa', harvest:'Vắt 2 chai sữa', feed:'Cho bò ăn', result:'Bò đã sẵn sàng cho sữa.' },
  sty: { item:'mushroom', word:'喂猪|Cho heo ăn', adopt:'Đưa heo vào chuồng', young:'Heo con', adult:'Heo săn nấm', harvest:'Nhặt 2 cây nấm', feed:'Cho heo ăn', result:'Heo đã tìm được nấm sau vườn.' },
} as const;
export type Pen = typeof pens[number];
export type Plot = typeof plots[number];
export const squares = [1,2,3,4,5,6,7,8,9] as const;
export type Cell = `${Plot}${typeof squares[number]}`;
export function cellsOf(plot: Plot): Cell[] {
  return squares.map(n => `${plot}${n}` as Cell);
}
export const cells = plots.flatMap(cellsOf);
export type Supply = Seed | Pen;
export const supplies = [...seeds, ...pens] as const;
export const shop = {
  carrot: { name:'胡萝卜种子|Hạt cà rốt', price:2, sprite:2 },
  corn: { name:'玉米种子|Hạt ngô', price:3, sprite:5 },
  tomato: { name:'西红柿种子|Hạt cà chua', price:5, sprite:8 },
  rice: { name:'稻种|Hạt lúa', price:4, sprite:11 },
  strawberry: { name:'草莓种子|Hạt dâu tây', price:5, sprite:26 },
  pumpkin: { name:'南瓜种子|Hạt bí đỏ', price:7, sprite:29 },
  eggplant: { name:'茄子种子|Hạt cà tím', price:4, sprite:32 },
  watermelon: { name:'西瓜种子|Hạt dưa hấu', price:9, sprite:35 },
  coop: { name:'两只小鸡|2 gà con', price:14, sprite:13 },
  pond: { name:'两条鱼苗|2 cá giống', price:8, sprite:14 },
  dairy: { name:'一头小牛|1 bê con', price:28, sprite:16 },
  sty: { name:'一只小猪|1 heo con', price:22, sprite:17 },
} as const;
// Credit completed days separately. Today's growth is derived from the game
// clock, so opening the map or restoring a save never advances the timer.
type Field = { seed: Seed; planted: number; grownMinutes: number; wateredAt: number | null; missed: number };
type LegacyField = { seed: Seed; planted: number; watered: boolean; growth?: number; missed: number };
const actionMinutes = 5;
const growTime = (seed: Seed) => produce[seed].hours * 60;
function growthAt(field: Field, time: number) {
  const today = field.wateredAt === null ? 0 : Math.max(0, time - field.wateredAt);
  return Math.min(growTime(field.seed), field.grownMinutes + today);
}
type Livestock = { adult: boolean; feeds: number; last: number; ready: boolean; missed: number };
// The first footprint is always at the counter. Only reveal the next
// destination once the player has examined the current one.
const trails = [
  ['barn','orchard','pond'], ['barn','coop','orchard'],
  ['barn','pond','sty'], ['barn','sty','coop'],
] as const;
export type Theft = {
  day: number;
  route: number;
  step: 0 | 1 | 2;
  goods?: { item: Product; count: number };
  animal?: { pen: Pen; herd: Livestock };
};
export const trailStop = (theft: Theft) => trails[theft.route][theft.step];
export function missingStock({goods,animal}: Theft) {
  const entries: string[] = [];
  if (goods) entries.push(produce[goods.item].name.split('|')[1]+' × '+goods.count);
  if (animal) {
    const { pen, herd } = animal;
    entries.push((herd.ready || herd.adult ? livestock[pen].adult : livestock[pen].young)
      +' × '+(pen==='coop' || pen==='pond' ? 2 : 1));
  }
  return entries.join(' · ');
}
export const neglectLimit = 3;
const careDays = (missed:number) => Number.isInteger(missed) && missed >= 0 && missed <= neglectLimit ? missed : 0;
export type Farm = {
  fields: Partial<Record<Cell, Field>>;
  bag?: Partial<Record<Supply, number>>;
  barn: Partial<Record<Product, number>>;
  coop?: Livestock;
  pond?: Livestock;
  dairy?: Livestock;
  sty?: Livestock;
  gathered?: number;
  delivered?: number;
  basket?: { completed:number; day:number };
  theft?: Theft;
  recovered?: number;
};
const validDay = (value: number, day: number) => Number.isSafeInteger(value) && value > 0 && value <= day;
function restoreHerd(p: Livestock | undefined, day: number): Livestock | undefined {
  if (p && typeof p.adult === 'boolean' && Number.isInteger(p.feeds) && p.feeds >= 0 &&
    p.feeds <= feedCount(p) && (p.feeds ? validDay(p.last, day) && p.last >= p.feeds : p.last === 0))
    return { adult:p.adult, feeds:p.feeds, last:p.last,
      ready:p.feeds === feedCount(p) && (p.ready === true || p.last < day),
      missed:p.last === day ? 0 : careDays(p.missed) };
}
export function restoreFarm(raw: Farm, day: number, time = 1439): Farm {
  const farm: Farm = { fields: {}, barn: {} };
  // One legacy plot was planted with one click. Preserve the single planting
  // in the middle cell, including its original day and watering status.
  const rawFields = raw.fields as Partial<Record<Plot | Cell, Field | LegacyField>>;
  for (const key of cells) {
    const field = rawFields?.[key] ?? (key[1] === '5' ? rawFields?.[key[0] as Plot] : undefined);
    if (!field || !seeds.includes(field.seed) || !validDay(field.planted, day)) continue;
    const {seed, planted} = field;
    const age = day - planted;
    const missed = careDays(field.missed);
    let grownMinutes: number, wateredAt: number | null;
    if ('watered' in field && typeof field.watered === 'boolean') {
      // Each completed growth step on the old schedule is now six hours.
      const steps = field.growth !== undefined && Number.isSafeInteger(field.growth) ? field.growth : age - Number(!field.watered);
      grownMinutes = Math.min(age, Math.max(0, steps)) * 360;
      wateredAt = field.watered ? Math.min(wakeTime, time) : null;
    } else if ('grownMinutes' in field) {
      grownMinutes = Number.isSafeInteger(field.grownMinutes) ? Math.max(0,field.grownMinutes) : 0;
      wateredAt = field.wateredAt !== null && Number.isInteger(field.wateredAt) &&
        field.wateredAt >= 0 && field.wateredAt <= time ? field.wateredAt : null;
    } else continue;
    farm.fields[key] = {seed, planted, grownMinutes: Math.min(growTime(seed), age * 1440, grownMinutes),
      wateredAt: missed ? null : wateredAt, missed};
  }
  for (const key of products) {
    const n = raw.barn?.[key];
    if (n && Number.isSafeInteger(n) && n > 0 && n <= day * cells.length) farm.barn[key] = n;
  }
  for (const key of pens) {
    const p = restoreHerd(raw[key],day);
    if (p) farm[key] = p;
  }
  if (raw.recovered && validDay(raw.recovered,day)) farm.recovered = raw.recovered;
  const t = raw.theft;
  if (t && t.day > 1 && validDay(t.day,day) && t.day > (farm.recovered ?? 0) &&
      Number.isInteger(t.route) && trails[t.route] && [0,1,2].includes(t.step)) {
    const theft: Theft = { day:t.day, route:t.route, step:t.step };
    const goods = t.goods;
    if (goods && products.includes(goods.item) && [1,2].includes(goods.count))
      theft.goods = { item:goods.item, count:goods.count };
    const pen = t.animal?.pen;
    const herd = restoreHerd(t.animal?.herd,t.day);
    if (pen && pens.includes(pen) && !farm[pen] && herd && herd.last < t.day && herd.missed < neglectLimit)
      theft.animal = { pen, herd };
    if (theft.goods || theft.animal) farm.theft = theft;
  }
  for (const key of supplies) {
    const n = raw.bag?.[key];
    if (!n || !Number.isSafeInteger(n) || n < 1) continue;
    const pen = pens.find(p => p === key);
    if (pen ? n !== 1 || farm[pen] || farm.theft?.animal?.pen === pen : n > 99) continue;
    (farm.bag ??= {})[key] = n;
  }
  if (raw.gathered && validDay(raw.gathered,day)) farm.gathered = raw.gathered;
  if (raw.delivered && validDay(raw.delivered, day)) farm.delivered = raw.delivered;
  if (raw.basket && validDay(raw.basket.day,day) && validDay(raw.basket.completed,raw.basket.day))
    farm.basket = { completed:raw.basket.completed, day:raw.basket.day };
  return farm;
}
export function fieldView(g: Game, key: Cell) {
  const field = g.dodoWorld?.farm?.fields[key];
  if (!field) return;
  const dead = field.missed >= neglectLimit;
  const duration = growTime(field.seed);
  const grown = growthAt(field,g.time);
  const minutes = dead ? undefined : duration - grown;
  const hours = minutes === undefined ? undefined : Math.ceil(minutes/60);
  const ready = minutes === 0;
  const timer = minutes === undefined ? '' : ready ? '✓' : minutes < 60 ? minutes+'p' : hours+'h';
  return { ...field, watered:field.wateredAt !== null, minutes, hours, timer, dead, ready,
    stage: ready ? 2 : grown >= duration / 2 ? 1 : 0 };
}
export function plotView(g: Game, plot: Plot) {
  const keys = cellsOf(plot);
  const views = keys.map(k => fieldView(g,k));
  const ripe = views.findIndex(f => f?.ready);
  const empty = views.findIndex(f => !f);
  const dry = views.findIndex(f => f && !f.dead && !f.watered);
  const dead = views.findIndex(f => f?.dead);
  const urgent = views.findIndex(f => f && f.missed === neglectLimit-1);
  const next = [urgent, ripe, dry, dead, empty].find(i => i>=0) ?? 0;
  return {
    count:views.filter(Boolean).length, ready:ripe >= 0, watered:dry === -1 && views.some(f=>f && !f.dead),
    dry:dry >= 0, urgent:urgent >= 0, dead:dead >= 0, next:keys[next],
  };
}
function feedCount(p: Livestock) { return p.adult ? 1 : 2; }

export function penView(g: Game, key: Pen) {
  const p = g.dodoWorld?.farm?.[key];
  if (!p) return;
  const need = feedCount(p);
  const dead = p.missed >= neglectLimit;
  return { ...p, need, fed:p.last===g.day, ready:p.ready && !dead, dead };
}
export function farmReady(g: Game) {
  return cells.some(k => fieldView(g,k)?.ready) || pens.some(k => penView(g,k)?.ready);
}

// Run after overnight care, before the day counter advances. Use a local
// draw so a break-in never changes the next forecast or work shift.
function overnightTheft(g: Game, farm: Farm) {
  const day = g.day + 1;
  if (farm.theft || (farm.recovered && day - farm.recovered < 7)) return;
  const herds = pens.filter(k => farm[k] && farm[k]!.missed < neglectLimit);
  const stock = products.filter(k => farm.barn[k]);
  const size = Object.values(farm.fields).filter(f => f && f.missed < neglectLimit).length
    + seeds.reduce((n,k) => n + (farm.barn[k] ?? 0), 0);
  const large = size >= 18 || herds.length === pens.length || (size >= 9 && herds.length >= 2);
  if (!large) return;
  const rng = { seed:g.seed ^ day };
  const theft: Theft = { day, route:pick(rng,trails.length), step:0 };
  if (stock.length) {
    const item = stock[pick(rng,stock.length)];
    const count = Math.min(2,farm.barn[item]!);
    theft.goods = { item, count };
    takeStock(farm.barn,item,count);
  } else {
    // With an empty barn the thief can pick a ripe crop. The plot is
    // immediately reusable, so recovered produce always goes to storage.
    const ripe = cells.filter(k => fieldView(g,k)?.ready);
    if (ripe.length) {
      const cell = ripe[pick(rng,ripe.length)];
      theft.goods = { item:farm.fields[cell]!.seed, count:1 };
      delete farm.fields[cell];
    }
  }
  if (herds.length) {
    const pen = herds[pick(rng,herds.length)];
    theft.animal = { pen, herd:farm[pen]! };
    delete farm[pen];
  }
  if (theft.goods || theft.animal) farm.theft = theft;
}

// Only advancing the in-game calendar ages a farm. Reloading or being offline
// never counts as a missed day. Rain belongs to the following morning.
export function endFarmDay(g:Game) {
  const farm = g.dodoWorld?.farm;
  if (!farm) return;
  for (const f of Object.values(farm.fields)) {
    if (!f || f.missed >= neglectLimit) continue;
    if (f.wateredAt !== null) f.grownMinutes = growthAt(f,1440 + wakeTime);
    else f.missed++;
    f.wateredAt=null;
  }
  for (const k of pens) {
    const p=farm[k];
    if (!p || p.missed >= neglectLimit) continue;
    if (p.last!==g.day) p.missed++;
    if (p.feeds===feedCount(p)) p.ready=true;
  }
  overnightTheft(g,farm);
}

export function farmCare(g:Game) {
  const farm=g.dodoWorld?.farm;
  const plants=Object.values(farm?.fields ?? {}).filter(f=>f && f.wateredAt===null && f.missed<neglectLimit);
  const hungry=pens.map(k=>farm?.[k]).filter(p=>p && p.last!==g.day && p.missed<neglectLimit);
  const urgent=[...plants,...hungry].filter(v=>v?.missed===neglectLimit-1).length;
  const lost=[...Object.values(farm?.fields ?? {}), ...pens.map(k=>farm?.[k])]
    .filter(v=>v?.missed===neglectLimit).length;
  return { dry:plants.length, hungry:hungry.length, urgent, lost };
}

const orders: readonly Product[] = [
  'carrot','eggs','fish','corn','tomato','rice','orange','milk','mushroom','apple',
  'strawberry','pumpkin','eggplant','watermelon',
];
export function orderFor(day: number): Product {
  return day<=1 ? 'apple' : orders[(day-2) % orders.length];
}

// The list stays fixed until delivery. The first two baskets teach the
// counter, then larger requests rotate without resetting to the tutorial.
type Basket = { title:string; goods: [Product,number][] };
const baskets: Basket[] = [
  { title:'Quà cho bà Lâm', goods:[['apple',1],['carrot',2]] },
  { title:'Bữa sáng ở quán', goods:[['corn',2],['eggs',2],['orange',1]] },
  { title:'Cơm cá cho ca trưa', goods:[['rice',2],['fish',2],['tomato',2],['carrot',1]] },
  { title:'Tiệc bánh ở trường', goods:[['pumpkin',1],['eggs',2],['milk',2],['strawberry',3]] },
  { title:'Bếp chay cuối tuần', goods:[['mushroom',2],['eggplant',2],['corn',2],['rice',2],['tomato',1]] },
  { title:'Dã ngoại bên hồ', goods:[['watermelon',1],['apple',2],['orange',2],['strawberry',2],['milk',2]] },
  { title:'Chợ phiên ven hồ', goods:[['fish',2],['mushroom',2],['pumpkin',2],['eggs',2],['carrot',3]] },
  { title:'Rau quả cho bếp sẻ chia', goods:[['tomato',3],['eggplant',2],['carrot',2],['corn',3],['watermelon',1]] },
];
export function farmBasket(g:Game) {
  const farm = g.dodoWorld?.farm;
  const completed = farm?.basket?.completed ?? 0;
  const index = completed<2 ? completed : 2+(completed-2)%(baskets.length-2);
  const {title,goods} = baskets[index];
  const lines = goods.map(([item,count])=>({item,count,have:farm?.barn[item] ?? 0}));
  const delivered = farm?.basket?.day===g.day;
  const ready = !delivered && lines.every(line=>line.have>=line.count);
  const payout = goods.reduce((sum,[item,count])=>sum+produce[item].price*count,0)+10*lines.length;
  return {title,lines,delivered,ready,payout,xp:25*lines.length};
}
// The initial allowance has no income entry. Spend actual earnings first,
// without carrying initial outlays forward as debt against future wages.
export function livestockBudget(g:Game) {
  const earned=g.transactions.reduce((balance,t)=>Math.max(0,balance+t.sum),0);
  return Math.min(earned,spending(g));
}
export function buyProblem(g: Game, key: Supply, quantity: number) {
  const farm = g.dodoWorld?.farm;
  const pen = pens.find(p => p === key);
  const stock = farm?.bag?.[key] ?? 0;
  if (pen && farm?.theft?.animal?.pen === pen) return 'Bị trộm';
  if (pen && farm?.[pen]) return 'Đang nuôi';
  if (pen && stock) return 'Đã mua';
  if (quantity !== 1 && (pen || quantity !== 9)) return 'Sai số lượng';
  if (stock + quantity > 99) return 'Túi đầy';
  if (pen && livestockBudget(g)<shop[key].price*10) return 'Chưa đủ';
  if (spending(g) < shop[key].price * quantity * 10) return 'Thiếu tiền';
  return '';
}
function consume(farm: Farm, key: Supply) {
  const n = farm.bag?.[key];
  if (!n || !farm.bag) return false;
  if (n > 1) farm.bag[key] = n - 1;
  else delete farm.bag[key];
  if (!Object.keys(farm.bag).length) delete farm.bag;
  return true;
}

function workSpot(verb: string, key: string): WorkSpot | undefined {
  if (verb==='festival' && (key==='barn' || key==='orchard' || key==='pond')) return key;
  if (verb==='trace' || verb==='catch') return trails.flat().find(id=>id===key);
  if (verb==='buy' || verb==='sell' || verb==='deliver' || verb==='basket') return 'barn';
  if (verb==='gather') return 'orchard';
  const cell = cells.find(v => v === key);
  return cell ? cell[0] as Plot : pens.find(v => v === key);
}
export function farmKey(g: Game, verb: string, key: string, seed = '-', player?: Point) {
  const { x,y } = location(farmGate).point;
  const p = player ?? stops[workSpot(verb,key) ?? 'barn'].point;
  return ['dodo','world','farm',g.day,g.rev,verb,key,seed,p.x,p.y,x,y].join(':');
}

// Both counters draw from the same barn. The supermarket pays for the trip.
export const marketPrice = (item: Product) => produce[item].price + 1;
function takeStock(barn:Farm['barn'], item:Product, count:number) {
  const remaining=barn[item]!-count;
  if (remaining) barn[item]=remaining;
  else delete barn[item];
}
function sellStock(g: Game, farm: Farm, item: Product, count: number, unitPrice: number, counter: string) {
  takeStock(farm.barn,item,count);
  const label = counter+' · '+produce[item].name.split('|')[1]+(count>1 ? ' × '+count : '');
  receive(g,label,unitPrice*count*10);
}

export function marketSaleKey(g: Game, item: Product, count: number, outside = false) {
  const {x,y} = location('market').point;
  return ['dodo','world','farmSale',g.day,g.rev,item,count,outside ? x : 'inside',outside ? y : '-'].join(':');
}
export function marketSale(g: Game, command: string) {
  const [, , , day, rev, key, amount, x, y, ...extra] = command.split(':');
  const farm = g.dodoWorld?.farm;
  const item = products.find(k=>k===key);
  const count = Number(amount);
  if (!farm || !item || day !== String(g.day) || rev !== String(g.rev-1) || extra.length ||
      !Number.isSafeInteger(count) || count<1 || count>(farm.barn[item] ?? 0)) return false;
  if (x==='inside' ? g.at!=='market' || y!=='-' : !x || !y || !reached('market',{x:Number(x),y:Number(y)})) return false;
  sellStock(g,farm,item,count,marketPrice(item),'Siêu thị');
  recordFarmWork(g,'market',item,count);
  const seed = seeds.find(k=>k===item);
  if (seed) harvestStep(g,seed,'market');
  addTime(g,5);
  return true;
}

// Called only on playCity's working copy, after its revision has advanced.
// Replaying a button cannot sell or collect twice, even from a large stock.
export function farmAction(g: Game, command: string) {
  const world = g.dodoWorld!;
  const [, , , day, rev, verb, key, seed, sx, sy, x, y, ...extra] = command.split(':');
  const at = workSpot(verb,key);
  if (!at || !sx || !sy || !nearStop({x:Number(sx),y:Number(sy)},at)) return false;
  if (day !== String(g.day) || rev !== String(g.rev-1) || extra.length || !x || !y ||
      !reached(farmGate, {x:Number(x),y:Number(y)}) || (verb !== 'sow' && verb !== 'buy' && seed !== '-')) return false;
  const farm: Farm = world.farm ??= { fields: {}, barn: {} };
  let xp = 0;
  const collect = (item: Product, count = 2) => {
    farm.barn[item] = (farm.barn[item] ?? 0) + count;
    xp = count === 1 ? 5 : 15;
  };
  const cell = cells.find(v => v === key);
  const pen = pens.find(v => v === key);
  const item = products.find(v => v === key);
  if (verb==='festival') {
    const job=festivalJob(g);
    if (!job?.ready || job.spot!==key) return false;
    for (const line of job.goods) takeStock(farm.barn,line.item,line.count);
    g.dodoMissions50!.active!.collected=true;
    g.today.incidents.push(job.receipt);
  } else if (verb==='basket') {
    const basket = farmBasket(g);
    if (key!=='barn' || !basket.ready) return false;
    for (const line of basket.lines) takeStock(farm.barn,line.item,line.count);
    receive(g,'Giỏ hàng · '+basket.title,basket.payout*10);
    xp = basket.xp;
    farm.basket = { completed:(farm.basket?.completed ?? 0)+1, day:g.day };
  } else if (verb === 'trace' || verb === 'catch') {
    const t = farm.theft;
    if (!t || trailStop(t) !== key) return false;
    if (t.step < 2) {
      if (verb !== 'trace') return false;
      t.step++;
      g.feedback = 'Tìm trộm · Đã tìm được '+t.step+'/2 manh mối.';
    } else {
      if (verb !== 'catch') return false;
      if (t.animal) {
        if (farm[t.animal.pen] || farm.bag?.[t.animal.pen]) return false;
        farm[t.animal.pen] = t.animal.herd;
      }
      if (t.goods) {
        const {item,count} = t.goods;
        farm.barn[item] = (farm.barn[item] ?? 0) + count;
      }
      g.feedback = 'Đã bắt được trộm và lấy lại '+missingStock(t);
      g.today.incidents.push(g.feedback);
      farm.recovered = g.day;
      delete farm.theft;
    }
  } else if (verb === 'buy') {
    const supply = supplies.find(v => v === key);
    const quantity = seed === '-' ? 1 : seed === '9' ? 9 : 0;
    if (!supply || buyProblem(g,supply,quantity)) return false;
    const article = shop[supply];
    debit(g,'Quầy giống · '+article.name.split('|')[1]+' × '+quantity,article.price*quantity*10);
    const bag = farm.bag ??= {};
    bag[supply] = (bag[supply] ?? 0) + quantity;
    if (pen) farmProgress(g,'animals');
    else {
      farmProgress(g,'crops','seed');
      const seed = seeds.find(k=>k===supply);
      if (seed) harvestStep(g,seed,'seed');
    }
  } else if (verb === 'gather') {
    if ((item !== 'apple' && item !== 'orange') || farm.gathered === g.day) return false;
    farm.gathered = g.day;
    collect(item);
  } else if (cell) {
    const field = fieldView(g,cell);
    const crop = seeds.find(v => v === seed);
    const finishedAt = Math.min(1439, g.time + actionMinutes);
    if (verb === 'sow' && !field && crop && consume(farm,crop)) {
      farm.fields[cell] = { seed:crop, planted:g.day, wateredAt:g.weather === 1 ? finishedAt : null, grownMinutes:0, missed:0 };
      farmProgress(g,'crops','seed','sow');
      harvestStep(g,crop,'sow');
      if (g.weather===1) harvestStep(g,crop,'water');
    } else if (verb==='clear' && field?.dead) {
      delete farm.fields[cell];
    } else if (verb === 'water' && field && !field.dead && !field.watered) {
      farm.fields[cell]!.wateredAt = finishedAt;
      farm.fields[cell]!.missed = 0;
      harvestStep(g,field.seed,'water');
    } else if (verb === 'pick' && field?.ready) {
      collect(field.seed,1);
      delete farm.fields[cell];
      farmProgress(g,'crops','pick');
      harvestStep(g,field.seed,'pick');
      recordFarmWork(g,'pick',field.seed);
    } else return false;
  } else if (pen) {
    const herd = penView(g,pen);
    if (verb === 'raise' && !herd && farm.theft?.animal?.pen !== pen && consume(farm,pen)) {
      farm[pen] = { adult:false, feeds:0, last:0, ready:false, missed:0 };
      farmProgress(g,'animals','raise');
    } else if (verb==='clear' && herd?.dead) {
      delete farm[pen];
    } else if (verb === 'feed' && herd && !herd.dead && !herd.fed) {
      if (!herd.ready) farm[pen]!.feeds++;
      farm[pen]!.missed=0;
      farm[pen]!.last = g.day;
      farmProgress(g,'animals','raise','feed');
    } else if (verb === 'collect' && herd?.ready) {
      collect(livestock[pen].item);
      if (pen === 'pond') delete farm.pond;
      else farm[pen] = { adult:true, feeds:Number(herd.fed), last:herd.fed ? g.day : 0, ready:false, missed:herd.missed };
      farmProgress(g,'animals','raise','collect');
    } else return false;
  } else if (item && farm.barn[item]) {
    const order = verb === 'deliver';
    if (order ? farm.delivered === g.day || orderFor(g.day) !== item : verb !== 'sell') return false;
    if (order) {
      farm.delivered = g.day;
      xp = 30;
    }
    sellStock(g,farm,item,1,produce[item].price+(order ? 15 : 0),'Nông trại');
  } else return false;
  if (verb!=='pick') recordFarmWork(g,verb,verb==='sow'?seed:key);
  g.xp += xp;
  g.today.xp += xp;
  addTime(g,actionMinutes);
  return true;
}
