import { drawFruitOrder, goods, quantities } from '../life/kitchen';
import { type Counts, type Game } from '../life/model';
import { fruitCount, fruitNames, shoppingRequest } from './fruitOrder';
import { recallKey } from '../life/recall';
import { practiceCards } from './practiceCards';
import { markTarget } from './quests';

export const modes = { read: 'Làm quen', listen: 'Luyện nghe', speak: 'Tự giao tiếp' };
export const mistakes = { word: 'Từ vựng', number: 'Số lượng', unit: 'Lượng từ', order: 'Trật tự câu' };
type Mistake = keyof typeof mistakes;
type Progress = { next: number; due: number; learned: number; retry: boolean; recall?: boolean };
type Attempt = { wrong: boolean; help: boolean; heard: boolean };
type Card = Attempt & { id: number; variant: number; done: boolean };
type Basket = Attempt & { list: Counts; picked: string[]; first: number; selected: string; feedback: string; recall?: boolean };
export type Study = {
  mode: keyof typeof modes;
  pages: Record<number, Progress>;
  errors: Record<Mistake, number>;
  read: number;
  listen: number;
  assisted: number;
  seed: number;
  card?: Card;
  basket?: Basket;
};

const clean = (): Attempt => ({ wrong: false, help: false, heard: false });
function study(g: Game): Study {
  return g.dodoStudy ??= {
    mode: 'read', pages: {}, errors: { word: 0, number: 0, unit: 0, order: 0 },
    read: 0, listen: 0, assisted: 0, seed: g.seed,
  };
}
function page(s: Study, id: number) {
  return s.pages[id] ??= { next: 0, due: 0, learned: 0, retry: false };
}
function problem(g: Game, id: number, type: Mistake) {
  const s = study(g);
  s.errors[type]++;
  const p = page(s, id);
  p.due = g.day;
  p.retry = true;
}

export function duePages(g: Game) {
  return Object.entries(g.dodoStudy?.pages ?? {}).filter(([, p]) => p.due <= g.day)
    .sort(([, a], [, b]) => Number(b.retry) - Number(a.retry) || a.due - b.due)
    .slice(0, 3).map(([id]) => Number(id));
}

export function observeMistake(before: Game, g: Game, key: string) {
  if (key.startsWith('dodo:story:answer:') && g.dodoStory?.recall) {
    problem(g, g.dodoStory.claimed + 1, 'word');
    return;
  }
  if (key.startsWith('@') || g.today.wrong <= before.today.wrong) return;
  switch (before.queue[0]?.id) {
    case 'dodo-quantity': problem(g, 2, 'number'); break;
    case 'dodo-basket': problem(g, 3, 'word'); break;
    case 'dodo-customer': problem(g, 2, 'word'); break;
    case 'dodo-situation':
    case 'dodo-apology': problem(g, 8, 'word'); break;
  }
}

export function restoreStudy(g: Game): Game {
  const s = g.dodoStudy;
  if (s === undefined) return g;
  const n = (v: number) => Number.isSafeInteger(v) && v >= 0;
  const validAttempt = (a: Attempt) => a && [a.wrong, a.help, a.heard].every(v => typeof v === 'boolean');
  const id = (k: string) => /^[1-9]$|^10$/.test(k);
  const b = s?.basket, c = s?.card;
  if (s && Object.hasOwn(modes, s.mode) && [s.seed, s.read, s.listen, s.assisted].every(n) &&
      s.errors && (Object.keys(mistakes) as Mistake[]).every(k => n(s.errors[k])) &&
      s.pages && typeof s.pages === 'object' && !Array.isArray(s.pages) &&
      Object.entries(s.pages).every(([k, p]) => id(k) && p && [0, 1].includes(p.next) &&
        n(p.due) && n(p.learned) && p.learned <= 3 && typeof p.retry === 'boolean' &&
        (p.recall === undefined || typeof p.recall === 'boolean')) &&
      !(b && c) && (c === undefined || (validAttempt(c) && n(c.id) && id(String(c.id)) &&
        [0, 1].includes(c.variant) && typeof c.done === 'boolean')) &&
      (b === undefined || (validAttempt(b) && b.list && Object.keys(b.list).length === fruitCount &&
        Object.entries(b.list).every(([k, v]) => fruitNames.includes(k) && n(v) && v >= 1 && v <= 4) &&
        Array.isArray(b.picked) && new Set(b.picked).size === b.picked.length &&
        b.picked.every(k => Object.hasOwn(b.list, k)) && n(b.first) && b.first <= b.picked.length &&
        typeof b.feedback === 'string' && (b.recall === undefined || typeof b.recall === 'boolean') && (b.selected === '' ||
          (Object.hasOwn(b.list, b.selected) && !b.picked.includes(b.selected)))))) return g;
  return { ...g, dodoStudy: undefined };
}

function score(s: Study, a: Attempt) {
  if (a.help || a.wrong) { s.assisted++; return false; }
  if (s.mode !== 'read' && a.heard) s.listen++;
  else s.read++;
  return true;
}

// Compare the amount wherever it occurs, including after 存, 月租 or 赚了.
function choiceError(id: number, expected: string, actual: string): Mistake {
  if ([2, 3, 5, 7, 9, 10].includes(id)) {
    const amount = /[一二两三四五六七八九十百千万]+/;
    if (expected.match(amount)?.[0] !== actual.match(amount)?.[0]) return 'number';
  }
  return id === 3 ? 'unit' : 'word';
}

export function basketRecall(b: Basket) {
  const item = b.selected || Object.keys(b.list).find(k => !b.picked.includes(k))!;
  return shoppingRequest(b.list, [item]);
}

// Training can tick off accepted objectives. Only claiming them at Dodo pays XP.
export function studyAction(g: Game, key: string) {
  if (g.queue.length || g.bill || g.report || g.route) return false;
  const s = study(g);
  const [, , action, param, ...extra] = key.split(':');
  if (extra.length || !action) return false;
  const b = s.basket, c = s.card;
  if (action === 'mode' && Object.hasOwn(modes, param) && param !== s.mode) {
    s.mode = param as Study['mode'];
    if (c && !c.done) c.help = true;
    if (b) b.help = true;
    return true;
  }
  if (action === 'back' && !param && (b || c)) {
    delete s.basket;
    delete s.card;
    return true;
  }
  const finished = (!c || c.done) && (!b || b.picked.length === fruitCount);
  if (action === 'basket' && !param && finished) {
    delete s.card;
    s.basket = { ...clean(), list: drawFruitOrder(s, fruitCount), picked: [], first: 0, selected: '', feedback: '' };
    return true;
  }
  if (action === 'open' && finished && /^([1-9]|10)$/.test(param)) {
    delete s.basket;
    const id = Number(param);
    s.card = { ...clean(), id, variant: s.pages[id]?.next ?? 0, done: false, wrong: !!s.pages[id]?.recall };
    return true;
  }
  if (c?.done || b?.picked.length === fruitCount) return false;
  if (b?.recall) {
    if (action !== 'answer' || param !== recallKey(basketRecall(b))) return false;
    delete b.recall;
    return true;
  }
  if (c && s.pages[c.id]?.recall) {
    if (action !== 'answer' || param !== recallKey(practiceCards[c.id - 1][c.variant].reply)) return false;
    delete s.pages[c.id].recall;
    return true;
  }
  const a = c ?? b;
  if (a && (action === 'help' || action === 'heard') && !param && !a[action]) {
    a[action] = true;
    return true;
  }
  if (b && action === 'pick' && !b.selected && fruitNames.includes(param) && !b.picked.includes(param)) {
    if (!b.list[param]) {
      if (!b.wrong) problem(g, 3, 'word');
      b.wrong = b.recall = true;
      b.feedback = param + ' không có trong đơn. Nghe lại nhé!';
    } else {
      b.selected = param;
      b.feedback = '';
    }
    return true;
  }
  if (b && action === 'count' && b.selected && /^[1-6]$/.test(param)) {
    const n = b.list[b.selected];
    if (n !== Number(param)) {
      if (!b.feedback) problem(g, 2, 'number');
      b.wrong = b.recall = true;
      const unit = goods[b.selected].unit;
      b.feedback = quantities[n - 1] + unit + '，不是' + quantities[Number(param) - 1] + unit + '。 Thử đếm lại nhé!';
    } else {
      if (score(s, b)) b.first++;
      b.picked.push(b.selected);
      if (b.picked.length === fruitCount) markTarget(g, 'basket', 'full');
      Object.assign(b, clean(), { selected: '', feedback: '' });
    }
    return true;
  }
  if (c && action === 'answer' && param) {
    const q = practiceCards[c.id - 1][c.variant];
    const speaking = s.mode === 'speak';
    if (speaking ? param.split('/').sort().join('/') !== [...q.parts].sort().join('/')
      : !q.choices.some(option => option.text === param)) return false;
    if (param !== (speaking ? q.parts.join('/') : q.reply.text)) {
      if (!c.wrong) problem(g, c.id, speaking ? 'order' : choiceError(c.id, q.reply.text, param));
      c.wrong = true;
      if (!speaking) page(s, c.id).recall = true;
    } else {
      const p = page(s, c.id);
      const first = score(s, c);
      if (first) p.learned |= 1 << c.variant;
      p.retry = !first;
      p.due = g.day + (first ? p.learned === 3 ? 4 : 1 : 0);
      p.next = 1 - c.variant;
      c.done = true;
      markTarget(g, 'dialogue', String(c.id));
    }
    return true;
  }
  return false;
}
