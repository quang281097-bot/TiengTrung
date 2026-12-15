import { exam, operate, required, startup } from './business';
import { shift } from './career';
import { start } from './home';
import { cook, plan } from './kitchen';
import { profile, word, type Game } from './model';
import { invite, order } from './social';
import { depart } from './travel';
import { change } from './wallet';

// Isolated exercises. None of these profiles can replace the saved campaign.
export function rehearsal(n: number) {
  if (n === 1) return start(1);
  const g = profile(21);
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
  for (const text of required)
    g.words[text] = {
      term: word(text + '|Từ nghề nghiệp'),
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
  if (n === 4) plan(g, -1);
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
      shift(g);
      const first: Record<number, string> = {
        9: 'order',
        10: 'brew',
        11: 'total',
        13: 'incident',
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
    if (s.id.startsWith('brew')) return 10;
    return (
      ({ order: 9, total: 11, refund: 11, incident: 13, stock: 15, manage: 16 } as Record<string, number>)[
        s.id
      ] || (s.effect === 'exam' ? 14 : 3)
    );
  }
  return 1;
}
