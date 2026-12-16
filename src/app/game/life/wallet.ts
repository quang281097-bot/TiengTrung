import { type Counts, type Game } from './model';

export const notes = [1000, 500, 200, 100, 50, 10, 5, 1];
export const total = (wallet: Counts) => notes.reduce((sum, n) => sum + n * (wallet[n] || 0), 0);
export const available = (g: Game, committed = 0) => Math.max(0, total(g.wallet) - g.reserve - committed);
export function change(sum: number) {
  const result: Counts = {};
  for (const n of notes) {
    result[n] = Math.floor(sum / n);
    sum %= n;
  }
  return result;
}
export function record(g: Game, label: string, sum: number) {
  g.transactions.push({ day: g.day, label, sum });
  if (sum > 0) g.today.plus += sum;
  else g.today.minus -= sum;
}
export function receive(g: Game, label: string, sum: number, committed = 0) {
  const bills = change(sum);
  for (const k of notes) g.wallet[k] = (g.wallet[k] || 0) + bills[k];
  record(g, label, sum);
  if (g.unpaidFines) {
    const paid = Math.min(g.unpaidFines, sum - committed);
    g.unpaidFines -= paid;
    debit(g, 'Thanh toán biên bản còn nợ', paid);
  }
}

export function debit(g: Game, label: string, amount: number) {
  const paid = Math.min(total(g.wallet), amount);
  if (paid > 0) {
    g.wallet = change(total(g.wallet) - paid);
    record(g, label, -paid);
  }
  return paid;
}
