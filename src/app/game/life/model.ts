import { gamePinyin } from './pronunciation';
import { professions, tradeOf } from '../thanh-pho-dodo/professions';
import { actions, type Action, type Phrase, type Place } from '../gameWords';

// Cumulative character XP. The first story reward alone opens the café.
export const levels = [0, 200, 600, 1200, 2200, 3700, 6000, 9500, 15000, 22500];
export const teaTables = [1, 2, 3, 4] as const;
export const titles = [
  '新手|Người mới',
  '生活新人|Làm quen cuộc sống',
  '初级店员|Nhân viên mới',
  '生活达人|Làm chủ sinh hoạt',
  '熟练店员|Nhân viên thành thạo',
  '咖啡师|Barista',
  '高级咖啡师|Barista cao cấp',
  '店长|Quản lý',
  '创业者|Khởi nghiệp',
  '老板|Chủ cửa hàng',
];
export const seconds = {
  action: [15, 10, 5],
  object: [15, 10, 6],
  hunt: [45, 35, 25],
  turn: [12, 8, 5],
  stop: [12, 8, 5],
  talk: [25, 18, 12],
  quantity: [15, 10, 8],
  order: [30, 20, 12],
  pay: [30, 20, 12],
  sequence: [40, 30, 20],
};
export type Room = Place | 'living' | 'tea' | 'restaurant' | 'store' | 'street';
export type Mode = 'walk' | 'bike' | 'bus';
export type Counts = Record<string, number>;
export type Effect =
  | 'breakfast'
  | 'sleep'
  | 'shift'
  | 'exam'
  | 'move'
  | 'board'
  | 'stop'
  | 'lost'
  | 'park'
  | 'cart'
  | 'checkout'
  | 'pay'
  | 'change'
  | 'confirm'
  | 'cook'
  | 'invite'
  | 'meet'
  | 'dine'
  | 'drink'
  | 'size'
  | 'spice'
  | 'sale'
  | 'manage'
  | 'startup'
  | 'restock'
  | 'toothpaste'
  | 'item'
  | 'prep'
  | 'counter'
  | 'complaint'
  | 'till';
export type OrderField = 'item' | 'cups' | 'topping' | 'sugar' | 'ice';
export type Ticket = {
  field: OrderField;
  last: boolean;
};
export type Drink = { name: string; count: number; extras: string[] };
export type Step = {
  id: string;
  prompt: Phrase;
  choices: Phrase[];
  answer: string;
  type: keyof typeof seconds;
  speaker: string;
  room: Room;
  art: Action;
  effect?: Effect;
  value?: string;
  clue?: string;
  free?: boolean;
  xp?: number;
  word?: string;
  cue?: 'listen' | 'image' | 'memory';
  ticket?: Ticket;
  drink?: Drink;
  customer?: number;
  resume?: ReturnType<typeof attempt>;
  retryOrder?: Step;
  reviewed?: string[];
  reviewList?: string[];
  register?: { total: number; paid: number };
  shelf?: number;
  spots?: boolean;
  showMap?: boolean;
};
export type Entry = {
  term: Phrase;
  example: Phrase;
  room: Room;
  art: Action;
  stage: number;
  seen: number;
  right: number;
  first: number;
  wrong: number;
  hints: number;
  elapsed: number;
  last: number;
  due: number;
  confused: Counts;
};
export type Route = {
  dest: string;
  mode: Mode;
  heading: number;
  lost: boolean;
  line: number;
  boarded: boolean;
};
export type Bill = {
  purpose: 'groceries' | 'food' | 'tea' | 'cafe';
  price: number;
  tray: Counts;
  offered: number;
  item: string;
};
export type QuestId = 'items' | 'neighbors' | 'places' | 'dialogue' | 'basket' | 'shops' | 'crops' | 'harvest' | 'animals';
export type Game = {
  version: 1;
  rev: number;
  day: number;
  time: number;
  at: string;
  teaTable?: (typeof teaTables)[number];
  cafeTable?: (typeof teaTables)[number];
  weather: number;
  seed: number;
  xp: number;
  chinese: number;
  work: number;
  life: number;
  cooking: number;
  social: number;
  hearing: number;
  energy: number;
  fullness: number;
  mood: number;
  rep: number;
  friends: Counts;
  career: number;
  shifts: number;
  served: number;
  accurate: number;
  managed: boolean;
  history: string[];
  wallet: Counts;
  reserve: number;
  fund: number;
  unpaidFines?: number;
  catFood?: number;
  transactions: { day: number; label: string; sum: number }[];
  bag: Counts;
  fridge: Counts;
  recipe: string;
  marketTask?: 'fruit' | 'mixed';
  list: Counts;
  cart: Counts;
  prepared: string[];
  bill: Bill | null;
  route: Route | null;
  words: Record<string, Entry>;
  queue: Step[];
  business: {
    stage: number;
    design: string;
    menu: string;
    staff: string;
    stock: number;
    revenue: number;
    costs: number;
  };
  today: ReturnType<typeof daily> & { recalls?: string[] };
  attempt: ReturnType<typeof attempt>;
  report: boolean;
  feedback: string;
  unlocked: number[];
  favorite?: string;
  metDay?: number;
  dodoAvatar?: import('../thanh-pho-dodo/avatar').Avatar;
  dodoWorld?: import('../thanh-pho-dodo/openCity').OpenCity;
  dodoLife?: import('../thanh-pho-dodo/cityLife').CityLife;
  dodoStudy?: import('../thanh-pho-dodo/cityStudy').Study;
  dodoStory?: {
    claimed: number;
    active: boolean;
    marks: string[];
    mistakes: number;
    recall?: boolean;
    flower?: string;
    receipt?: Counts;
    openingDay?: number;
  };
  dodoQuests?: Partial<Record<QuestId, {
    day: number; found: string[]; claimed?: number; expanded?: boolean; residents?: string[];
  }>>;
  dodoMissions50?: import('../thanh-pho-dodo/missions50').Missions50State;
  dodoSeasons?: import('../thanh-pho-dodo/seasons').Seasons;
};
export type Command = {
  key: string;
  label: string;
  note?: string;
  disabled?: string;
  run: (g: Game) => void;
};
export function daily() {
  return {
    xp: 0,
    work: 0,
    combo: 0,
    best: 0,
    correct: 0,
    wrong: 0,
    first: 0,
    late: 0,
    turns: 0,
    fresh: 0,
    mastered: 0,
    plus: 0,
    minus: 0,
    paid: false,
    cooking: false,
    rating: 0,
    shopping: false,
    shoppingSeconds: 0,
    priceRound: 0,
    penalty: {} as Counts,
    till: {} as Counts,
    shift: 0,
    clockIn: 0,
    catFed: false,
    litterClean: false,
    lunch: false,
    shiftStart: 0,
    shiftFirst: 0,
    delay: 0,
    lostXp: 0,
    breakfast: '',
    incidents: [] as string[],
    service: {
      orders: [] as string[],
      learned: 0,
      seed: 0,
      replied: false,
      guests: 0,
      completed: 0,
      first: 0,
      complaints: 0,
      tipped: 0,
      tips: 0,
      mistaken: false,
      departed: 0,
      slow: false,
    },
    startErrors: 0,
    exam: false,
    meeting: false,
    invited: false,
    tea: '',
    coffee: '',
    consumed: [] as string[],
    meal: '',
    preference: '',
    sale: false,
    errors: {} as Counts,
    earned: {} as Counts,
  };
}
// elapsed has already been counted in the word statistics. A checkpoint can be
// more recent, for example when leaving the game halfway through a retry.
export const attempt = () => ({ misses: 0, hint: false, late: false, elapsed: 0, checkpoint: 0, budget: 0 });
export const elapsedTime = (g: Game) => Math.max(g.attempt.elapsed, g.attempt.checkpoint ?? 0);
// The original ten XP thresholds remain available to games and saves outside the journey.
export const journeyLevels = Array.from({ length: 50 }, (_, index) =>
  100 * index + 5 * index * (index - 1) + 100 * Math.floor(index / 5));
export const levelsFor = (g: Game) => g.dodoMissions50?.version === 2 ? journeyLevels : levels;
// Character XP and career chapters progress independently. The initial
// thresholds remain stable for existing saves, with no array sized by XP.
const extraLevelXP = 700;
export function levelXP(g: Game, lv: number) {
  const table = levelsFor(g);
  if ((g.dodoMissions50?.version === 2 || g.dodoWorld) && lv > table.length)
    return table[table.length - 1] + (lv - table.length) * extraLevelXP;
  return table[lv - 1];
}
export function level(g: Game) {
  const state = g.dodoMissions50;
  const table = levelsFor(g);
  const earned = table.filter(x => g.xp >= x).length;
  const extra = Math.max(0, Math.floor((g.xp - table[table.length - 1]) / extraLevelXP));
  if (state?.version !== 2) return earned + (g.dodoWorld ? extra : 0);
  return Math.max(state.floor ?? 1, state.completed.length, earned + extra);
}
export function levelTitle(g: Game, lv: number) {
  if (lv > levelsFor(g).length) return '城市之星|Ngôi sao thành phố';
  const trade=tradeOf(g);
  if (trade) return professions[trade].zh+'|'+professions[trade].name;
  return titles[g.dodoMissions50?.version === 2 ? Math.floor((lv - 1) / 5) : lv - 1];
}
export const skill = (n: number) => Math.min(8, 1 + Math.floor(n / 3));
export const limit = (g: Game, s: Step) =>
  (g.queue[0] === s && g.attempt.budget) ||
  seconds[s.type][Math.max(s.cue === 'image' ? 2 : 0, Math.floor((rank(g, s) - 1) / 3))];
export const rank = (g: Game, s: Step) => g.words[s.word || s.answer]?.stage || 1;
export const clamp = (n: number) => Math.min(100, Math.max(0, n));
export const wakeTime = 6 * 60 + 30;
export const clock = (t: number) =>
  [Math.floor(t / 60), t % 60].map((x) => String(x).padStart(2, '0')).join(':');
export const addTime = (g: Game, minutes: number) => {
  g.time = Math.min(1439, g.time + minutes);
};
export const money = (amount: number) => '¥' + (amount / 10).toFixed(amount % 10 ? 1 : 0);
export function pick(g: Pick<Game, 'seed'>, n: number) {
  g.seed = (Math.imul(g.seed, 1664525) + 1013904223) >>> 0;
  return Math.floor((g.seed / 4294967296) * n);
}
export function word(pair: string): Phrase {
  const [text, vi = ''] = pair.split('|');
  return { text, vi, pinyin: gamePinyin(text) };
}
export function step(
  id: string,
  prompt: string,
  answer: string,
  other: string[],
  opts: Partial<Step> = {},
): Step {
  const correct = word(answer);
  const choices = Array.from(new Set(other.filter((x) => x && x !== answer))).map(word);
  let index = 0;
  for (const c of id) index = (index * 31 + c.charCodeAt(0)) >>> 0;
  choices.splice(index % (choices.length + 1), 0, correct);
  return {
    id,
    prompt: word(prompt),
    choices,
    answer: correct.text,
    type: 'action',
    speaker: 'Tiểu Tuyết',
    room: 'living',
    art: 'work',
    ...opts,
  };
}
export const artFor = (text: string) =>
  (Object.keys(actions) as Action[]).find((k) => actions[k].text === text);

export function profile(seed: number): Game {
  return {
    version: 1,
    rev: 0,
    day: 1,
    time: wakeTime,
    at: 'home',
    seed,
    weather: 0,
    xp: 0,
    chinese: 0,
    work: 0,
    life: 0,
    cooking: 0,
    social: 0,
    hearing: 0,
    energy: 95,
    fullness: 45,
    mood: 80,
    rep: 0,
    friends: {},
    career: 1,
    shifts: 0,
    served: 0,
    accurate: 0,
    managed: false,
    history: [],
    wallet: { 1000: 1, 500: 1, 200: 1, 100: 1, 50: 2, 10: 8, 5: 3, 1: 5 },
    reserve: 1000,
    fund: 0,
    transactions: [],
    bag: {},
    fridge: { 鸡蛋: 1, 油: 3, 盐: 4 },
    recipe: '',
    list: {},
    cart: {},
    prepared: [],
    bill: null,
    route: null,
    words: {},
    queue: [],
    business: { stage: 0, design: '', menu: '', staff: '', stock: 0, revenue: 0, costs: 0 },
    today: daily(),
    attempt: attempt(),
    report: false,
    feedback: '',
    unlocked: [],
  };
}
