import { actions, type Phrase } from '../gameWords';
import {
  addTime,
  attempt,
  clamp,
  daily,
  limit,
  rank,
  seconds,
  teaTables,
  word,
  type Game,
  type Step,
} from './model';
import { locations } from './travel';
import { restoreReading } from './pronunciation';
import { sections } from './kitchen';
import { atCounter, lunchTime } from './career';
import { validAvatar } from '../thanh-pho-dodo/avatar';

function entry(g: Game, s: Step, answer: string) {
  const key = s.word || (s.free ? answer : s.answer);
  if (!g.words[key]) {
    g.today.fresh++;
    const term = key === '起床' ? actions.wake : s.choices.find((c) => c.text === key) || word(key);
    g.words[key] = {
      term,
      example: s.prompt,
      room: s.room,
      art: s.art,
      stage: 1,
      seen: 0,
      right: 0,
      first: 0,
      wrong: 0,
      hints: 0,
      elapsed: 0,
      last: 0,
      due: g.day + 1,
      confused: {},
    };
  }
  return g.words[key];
}

// UI sends cumulative active seconds. Only charge the interval since the last attempt.
function interval(g: Game, s: Step, elapsed: number, wrong: boolean) {
  const a = g.attempt;
  const delta = Math.max(0, elapsed - a.elapsed);
  if (s.room === 'market') g.today.shoppingSeconds += delta;
  if (wrong || a.misses || a.late) {
    const minutes = (wrong ? 5 : 0) + Math.floor(2 * elapsed) - Math.floor(2 * a.elapsed);
    g.today.delay += minutes;
    if (!atCounter(g)) addTime(g, minutes);
  }
  a.elapsed = elapsed;
  return delta;
}
export function miss(g: Game, s: Step, answer: string, elapsed: number) {
  const late = answer === '@timeout';
  const a = g.attempt;
  a.budget ||= limit(g, s);
  const delta = interval(g, s, Math.max(a.elapsed, elapsed), true);
  a.late ||= late;
  if (late) g.today.late++;
  const penalty = g.today.penalty;
  if (s.room === 'market' && (s.type === 'object' || s.type === 'hunt')) penalty.goods = 20;
  if (s.room === 'market' && s.type === 'quantity') penalty.quantity = 10;
  if (s.room === 'kitchen' && s.art === 'cook') {
    if (s.type === 'object' || s.value) penalty.prep = 20;
    else penalty.order = 30;
    if (late) penalty.late = 10;
  }
  if (!s.free) {
    a.misses++;
    g.today.combo = 0;
    g.today.wrong++;
    const e = entry(g, s, answer);
    e.seen++;
    e.elapsed += delta;
    e.wrong++;
    e.due = g.day + 1;
    e.confused[answer] = (e.confused[answer] || 0) + 1;
    if (a.misses === 2 || e.confused[answer] % 3 === 0) e.stage = Math.max(1, e.stage - 1);
    g.today.errors[e.term.text] = (g.today.errors[e.term.text] || 0) + 1;
  }
  g.feedback = late ? '时间到了！ Hết giờ rồi. Thử lại nhé!' : '再试一次！ Thử lại nhé!';
}

export function reward(g: Game, s: Step, answer: string, elapsed: number) {
  const a = g.attempt,
    d = g.today;
  const fresh = !a.misses && !a.hint && !a.late;
  const slow = elapsed >= (a.budget || limit(g, s)) * 0.75;
  const key = s.id + '/' + (s.word || s.answer);
  const e = entry(g, s, answer);
  e.seen++;
  e.elapsed += interval(g, s, Math.max(a.elapsed, elapsed), false);
  e.right++;
  if (a.hint) {
    e.hints++;
    if (s.art === 'cook' && s.room === 'kitchen') d.penalty.help = 10;
  }
  if (fresh) e.first++;
  if (e.last && e.last < g.day && fresh && !slow && e.first / e.seen >= 0.6 && e.stage < 8) {
    e.stage++;
    if (e.stage === 7) d.mastered++;
  }
  e.last = g.day;
  e.due = g.day + (fresh ? Math.min(14, 2 ** (e.stage - 1)) : 1);
  g.feedback = '完成了！ Hoàn thành rồi!';
  if (!d.earned[key] && s.xp !== 0) {
    const factor = Math.min(
      slow ? 0.9 : 1,
      a.misses >= 3 ? 0.1 : a.misses === 2 ? 0.5 : a.misses ? 0.7 : 1,
      a.hint ? 0.4 : 1,
      a.late ? 0.3 : 1,
    );
    if (fresh) {
      d.first++;
      d.combo++;
    } else d.combo = 0;
    d.best = Math.max(d.best, d.combo);
    const bonus = d.combo >= 15 ? 1.5 : d.combo >= 10 ? 1.3 : d.combo >= 5 ? 1.2 : d.combo >= 3 ? 1.1 : 1;
    const xp = Math.round((s.xp ?? 75) * factor * bonus);
    d.earned[key] = xp;
    d.correct++;
    d.xp += xp;
    g.xp += xp;
    g.chinese += xp;
    if (s.room === 'cafe' || s.room === 'store') {
      g.work += xp;
      d.work += xp;
    } else g.life += xp;
    if (s.type === 'talk') g.social++;
    if (s.cue === 'listen' || rank(g, s) === 4) g.hearing++;
    if (fresh && d.combo % 5 === 0) g.mood = clamp(g.mood + 3);
    g.feedback =
      d.combo && d.combo % 5 === 0
        ? '太棒了！ Tuyệt vời!'
        : fresh && elapsed < 3
          ? '真快！ Nhanh thật!'
          : '答对了！ Đúng rồi!';
  }
  g.attempt = attempt();
  if (!atCounter(g) && s.id !== 'dodo-menu') addTime(g, 2);
}

const record = (value: unknown) => value !== null && typeof value === 'object' && !Array.isArray(value);
const phrase = (p: Phrase) =>
  typeof p?.text === 'string' && typeof p.vi === 'string' && typeof p.pinyin === 'string';

export function restore(raw: string): Game {
  const g = JSON.parse(raw) as Game;
  if (
    g?.version !== 1 ||
    !Number.isSafeInteger(g.rev) ||
    g.rev < 0 ||
    !Number.isSafeInteger(g.day) ||
    g.day < 1 ||
    !Number.isSafeInteger(g.time) ||
    g.time < 0 ||
    g.time >= 1440 ||
    !Number.isSafeInteger(g.career) ||
    g.career < 1 ||
    g.career > 6 ||
    !Number.isSafeInteger(g.xp) ||
    g.xp < 0 ||
    !Object.hasOwn(locations, g.at) ||
    (g.route && !Object.hasOwn(locations, g.route.dest)) ||
    ![
      g.words,
      g.today?.earned,
      g.business,
      g.attempt,
      g.wallet,
      g.friends,
      g.fridge,
      g.bag,
      g.list,
      g.cart,
    ].every(record) ||
    !Object.values(g.words).every((e) => phrase(e?.term) && phrase(e.example) && record(e.confused)) ||
    !Array.isArray(g.history) ||
    !g.history.every((line) => typeof line === 'string') ||
    !Array.isArray(g.transactions) ||
    !g.transactions.every((t) => typeof t?.label === 'string' && Number.isFinite(t.sum)) ||
    !Array.isArray(g.unlocked) ||
    !g.unlocked.every((n) => Number.isInteger(n) && n >= 1 && n <= 20) ||
    !Array.isArray(g.queue) ||
    !g.queue.every(
      (s) =>
        typeof s?.id === 'string' &&
        phrase(s.prompt) &&
        typeof s.answer === 'string' &&
        Object.hasOwn(seconds, s.type) &&
        Array.isArray(s.choices) &&
        s.choices.every(phrase),
    ) ||
    !Object.values(g.wallet).every((n) => Number.isSafeInteger(n) && n >= 0)
  )
    throw Error('Bản lưu không hợp lệ');
  if (!validAvatar(g.dodoAvatar)) delete g.dodoAvatar;
  const previous = g.today;
  g.today = { ...daily(), ...previous };
  if (typeof previous.lunch !== 'boolean') g.today.lunch = g.time >= lunchTime && !!(previous.cooking || previous.meal);
  if (typeof previous.catFed !== 'boolean') g.today.catFed = false;
  if (typeof previous.litterClean !== 'boolean') g.today.litterClean = false;
  if (!Number.isSafeInteger(g.catFood) || g.catFood! < 0) delete g.catFood;
  if (!Array.isArray(g.today.recalls) || !g.today.recalls.every(id => typeof id === 'string')) delete g.today.recalls;
  if (g.at !== 'tea' || !g.teaTable || !teaTables.includes(g.teaTable)) delete g.teaTable;
  if (g.at !== 'cafe' || !g.cafeTable || !teaTables.includes(g.cafeTable)) delete g.cafeTable;
  // Older saves may already be halfway through a drink order.
  if (g.at === 'tea' && (g.bill?.purpose === 'tea' || g.queue.some((s) => s.effect === 'drink')))
    g.teaTable ??= teaTables[0];
  for (const { term, example } of Object.values(g.words)) {
    restoreReading(term);
    restoreReading(example);
  }
  for (const s of g.queue) {
    restoreReading(s.prompt);
    s.choices.forEach(restoreReading);
  }
  g.attempt = { ...attempt(), ...g.attempt };
  const d = g.today;
  const count = (n: number) => Number.isSafeInteger(n) && n >= 0;
  if (
    !record(d.service) ||
    !count(d.priceRound) ||
    !Number.isFinite(d.shoppingSeconds) ||
    d.shoppingSeconds < 0 ||
    !count(g.unpaidFines ?? 0) ||
    ![
      d.service.guests,
      d.service.completed,
      d.service.first,
      d.service.complaints,
      d.service.tipped,
      d.service.tips,
      d.lostXp,
      d.delay,
    ].every(count) ||
    d.service.completed > d.service.guests ||
    !Array.isArray(d.incidents) ||
    !Array.isArray(d.consumed) ||
    !d.consumed.every((item) => typeof item === 'string') ||
    !d.incidents.every((line) => typeof line === 'string') ||
    !g.queue.every(
      (s) =>
        (s.effect !== 'counter' ||
          (s.ticket && ['item', 'cups', 'ice', 'sugar', 'topping'].includes(s.ticket.field))) &&
        (!s.register ||
          (count(s.register.total) &&
            count(s.register.paid) &&
            s.register.total < s.register.paid &&
            s.register.paid <= 1000)) &&
        (s.shelf === undefined || (count(s.shelf) && s.shelf < sections.length)),
    )
  )
    throw Error('Dữ liệu ca làm hoặc mua sắm không hợp lệ');
  if (!Array.isArray(d.service.orders) || !d.service.orders.every(order => typeof order === 'string')) d.service.orders = [];
  if (!count(d.service.learned) || d.service.learned > 5) d.service.learned = 0;
  if (!count(d.service.seed)) d.service.seed = g.seed;
  if (!count(d.service.departed) || d.service.departed > d.service.completed) d.service.departed = 0;
  d.service.mistaken = d.service.mistaken === true;
  d.service.replied = d.service.replied === true;
  if (!count(d.clockIn) || d.clockIn > g.time) d.clockIn = 0;
  for (const s of g.queue) {
    if (s.reviewList && (!Array.isArray(s.reviewList) || s.reviewList.length > 20 ||
        !s.reviewList.every(k => typeof k === 'string' && Object.hasOwn(g.words, k)))) delete s.reviewList;
  }
  if (![g.attempt.elapsed, g.attempt.checkpoint, g.attempt.budget].every((n) => Number.isFinite(n) && n >= 0))
    throw Error('Thời gian không hợp lệ');
  g.prepared ||= [];
  return g;
}
