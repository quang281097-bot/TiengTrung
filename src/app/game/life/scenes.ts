import { exam, operate, required, startup } from './business';
import { prepareDrink, shift } from './career';
import { complain, counterOrder } from './counter';
import { start } from './home';
import { cook, plan, shop } from './kitchen';
import { levels, profile, word, type Game } from './model';
import { invite, order } from './social';
import { depart } from './travel';
import { change } from './wallet';

// Start on the street with shopping, meals and transit available from the first day.
export function startCity() {
  const g = profile(21);
  g.time = 500;
  g.xp = levels[4];
  return g;
}

// Isolated exercises. None of these profiles can replace the saved campaign.
export function cityPractice() {
  const g = profile(21);
  g.day = 2;
  g.time = 500;
  g.xp = 30000;
  return g;
}

export function rehearsal(n: number, seed = 21, task?: Game['marketTask']) {
  if (n === 1) return start(seed);
  const g = profile(seed);
  g.day = n;
  g.xp = 45000;
  g.cooking = 15;
  g.work = 15500;
  g.shifts = 15;
  g.accurate = 110;
  g.served = 115;
  g.rep = 85;
  g.time = 500;
  g.managed = true;
  g.fund = 100000;
  g.wallet = change(15555);
  g.career = 5;
  const terms = [...required, '起床', '刷牙', '出门', '扫地', '煎鸡蛋'];
  const meanings = [
    'Lau bàn',
    'Rửa cốc',
    'Latte',
    'Lấy cốc',
    'Nhập hàng',
    'Thức dậy',
    'Đánh răng',
    'Ra ngoài',
    'Quét nhà',
    'Trứng ốp la',
  ];
  for (const [i, text] of terms.entries())
    g.words[text] = {
      term: word(text + '|' + meanings[i]),
      example: word('请准备好。|Chuẩn bị nhé.'),
      room: 'cafe',
      art: 'work',
      stage: 3,
      seen: 3,
      right: 3,
      wrong: 0,
      hints: 0,
      first: 3,
      confused: {},
      last: 1,
      due: 25,
      elapsed: 7,
    };
  if (n === 2 || n === 6 || n === 8) depart(g, 'cafe', n === 2 ? 'walk' : n === 6 ? 'bike' : 'bus');
  if (n === 4) {
    g.today.priceRound = 1 + (seed % 7);
    if (task) plan(g, task === 'fruit' ? -1 : -2);
    else g.list = { 西红柿: 2, 鸡蛋: 6, 青菜: 1, 豆腐: 1, 牛奶: 1 };
    g.at = 'market';
    shop(g);
  }
  if (n === 5) {
    g.fridge = { 鸡蛋: 3, 西红柿: 2, 葱: 1, 油: 2, 盐: 1 };
    plan(g, 2);
    cook(g);
  }
  if (n === 7) {
    g.today.paid = true;
    invite(g);
  }
  if (n === 12) {
    g.at = 'restaurant';
    order(g, 1);
  }
  if ([3, 9, 10, 11, 13, 14, 15, 16].includes(n)) {
    g.at = 'cafe';
    g.career = n === 3 ? 1 : n === 9 ? 2 : n < 13 ? 3 : n < 15 ? 4 : 5;
    if (n === 14) exam(g);
    else {
      g.shifts = n === 3 ? 0 : n === 9 ? 3 : 4;
      if (n === 3) g.day = 1;
      shift(g);
      if ((n >= 9 && n <= 11) || n === 13) {
        g.queue = g.queue.filter((s) => s.id === 'finish');
        const stats = g.today.service;
        stats.completed = stats.guests - 1;
        g.queue.unshift(...counterOrder(g));
        if (n === 13) {
          complain(g, g.queue[0]);
        } else if (n > 9) {
          const last = g.queue.find((s) => s.drink)!;
          g.queue = g.queue.filter((s) => !s.ticket);
          stats.completed++;
          if (n === 10) prepareDrink(g, last);
        }
      }
      const first: Record<number, string> = {
        15: 'stock',
        16: 'manage',
      };
      if (first[n]) g.queue = g.queue.slice(g.queue.findIndex((s) => s.id.startsWith(first[n])));
    }
  }
  if (n === 17) g.fund = 0;
  if (n >= 18) {
    g.at = 'store';
    if (n >= 19) Object.assign(g.business, { stage: 5, menu: '拿铁', design: '暖色', stock: 10 });
    if (n === 20) {
      g.career = 6;
      g.business.stage = 7;
      g.business.staff = '小李';
      operate(g);
    } else startup(g);
  }
  return g;
}

export function sceneNumber(g: Game) {
  const s = g.queue[0],
    r = g.route;
  if (g.at === 'store' && !r) return g.business.stage === 7 ? 20 : g.business.stage >= 5 ? 19 : 18;
  if (r) return r.mode === 'bus' ? 8 : r.mode === 'bike' ? 6 : 2;
  if (s?.room === 'market' || g.at === 'market') return 4;
  if (s?.room === 'tea' || g.at === 'tea') return 7;
  if (s?.room === 'restaurant' || g.at === 'restaurant') return 12;
  if (s?.room === 'kitchen' && s.id !== 'breakfast') return 5;
  if (s?.room === 'cafe') {
    if (s.effect === 'counter') return 9;
    if (s.effect === 'complaint') return 13;
    if (s.id.startsWith('brew')) return 10;
    return (
      (
        { order: 9, total: 11, till: 11, refund: 11, incident: 13, stock: 15, manage: 16 } as Record<
          string,
          number
        >
      )[s.id] || (s.id.startsWith('exam-') ? 14 : 3)
    );
  }
  return 1;
}
