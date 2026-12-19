import { money, type Game } from '../life/model';
import { spending } from '../life/payment';
import { debit } from '../life/wallet';
import type { Point } from '../life/walkMap';
import { signals } from './districts';

// Currency is stored in tenths of a yuan. Keep purchases and reserves intact.
export const crossingFine = 50;
export const lightPhase = (second: number, delay: number) => (second + 12 - delay) % 12;

export function crossingAhead(p: Point) {
  return signals.find(s => p.x >= s.left - 40 && p.x <= s.right + 40 &&
    ((p.y <= s.top && p.y >= s.top - 200) || (p.y >= s.bottom && p.y <= s.bottom + 200)));
}

// Test the curb transition, never the colour changing under a stationary pedestrian.
export function redEntry(from: Point, to: Point, second: number) {
  return signals.some(s => lightPhase(second, s.delay) < 5 && to.x >= s.left && to.x <= s.right &&
    to.y > s.top && to.y < s.bottom && (from.y <= s.top || from.y >= s.bottom));
}

export function recordCrossing(g: Game, key: string) {
  const [, , ...values] = key.split(':');
  if (g.queue.length || g.report || g.bill || values.length !== 5 || values.some(v => !v || !Number.isFinite(+v))) return false;
  const [x, y, nextX, nextY, second] = values.map(Number);
  if (!Number.isInteger(second) || second < 0 || second >= 12 ||
    Math.hypot(nextX - x, nextY - y) > 50 || !redEntry({ x, y }, { x: nextX, y: nextY }, second)) return false;
  const paid = debit(g, 'Qua đường khi đèn đỏ', Math.min(crossingFine, spending(g)));
  const debt = crossingFine - paid;
  if (debt) g.unpaidFines = (g.unpaidFines ?? 0) + debt;
  g.feedback = 'Vượt đèn đỏ · Phạt ' + money(crossingFine) + (debt ? ' · Trừ sau ' + money(debt) : '');
  g.today.incidents.push(g.feedback);
  return true;
}
