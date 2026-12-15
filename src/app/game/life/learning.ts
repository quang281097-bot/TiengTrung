import { actions, type Phrase } from '../story';
import { addTime, attempt, clamp, days, limit, rank, seconds, word, type Game, type Step } from './model';
import { locations } from './travel';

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

export function miss(g: Game, s: Step, answer: string, elapsed: number) {
  const late = answer === '@timeout';
  const a = g.attempt;
  a.late ||= late;
  if (late) g.today.late++;
  const penalty = g.today.penalty;
  if (s.room === 'market' && s.type === 'object') penalty.goods = 20;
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
    e.elapsed += elapsed;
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
  const slow = elapsed >= limit(g, s) * 0.75;
  const key = s.id + '/' + (s.word || s.answer);
  const e = entry(g, s, answer);
  e.seen++;
  e.elapsed += elapsed;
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
  addTime(g, 2);
}

const record = (value: unknown) => value !== null && typeof value === 'object' && !Array.isArray(value);
const phrase = (p: Phrase) =>
  typeof p?.text === 'string' && typeof p.vi === 'string' && typeof p.pinyin === 'string';

export function restore(raw: string): Game {
  const g = JSON.parse(raw) as Game;
  if (
    g?.version !== 1 ||
    !Number.isSafeInteger(g.rev) || g.rev < 0 ||
    !Number.isSafeInteger(g.day) || g.day < 1 ||
    !Number.isSafeInteger(g.time) || g.time < 0 || g.time >= 1440 ||
    !Number.isSafeInteger(g.career) || g.career < 1 || g.career > 6 ||
    !Number.isSafeInteger(g.xp) || g.xp < 0 ||
    !Object.hasOwn(locations, g.at) ||
    (g.route && !Object.hasOwn(locations, g.route.dest)) ||
    ![g.words, g.today?.earned, g.business, g.attempt, g.wallet, g.friends, g.fridge, g.bag, g.list, g.cart].every(record) ||
    !Object.values(g.words).every(e => phrase(e?.term) && phrase(e.example) && record(e.confused)) ||
    !Array.isArray(g.history) || !g.history.every(line => typeof line === 'string') ||
    !Array.isArray(g.transactions) || !g.transactions.every(t => typeof t?.label === 'string' && Number.isFinite(t.sum)) ||
    !Array.isArray(g.unlocked) ||
    !g.unlocked.every(n => Number.isInteger(n) && n >= 1 && n <= days.length) ||
    !Array.isArray(g.queue) ||
    !g.queue.every(s => typeof s?.id === 'string' && phrase(s.prompt) && typeof s.answer === 'string'
      && Object.hasOwn(seconds, s.type) && Array.isArray(s.choices) && s.choices.every(phrase)) ||
    !Object.values(g.wallet).every((n) => Number.isSafeInteger(n) && n >= 0)
  )
    throw Error('Bản lưu không hợp lệ');
  g.today.penalty ||= {};
  g.today.till ||= {};
  g.prepared ||= [];
  return g;
}
