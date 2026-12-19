import { clamp, money, type Bill, type Game } from './model';
import { cost } from './kitchen';
import { available, change, notes, record, total } from './wallet';
import { lunchTime, schedule } from './career';

export const spending = (g: Game) => available(g, cost(g.list, g));
export function ticketBudget(g: Game, dest: string) {
  const shift = schedule(g);
  return dest === 'cafe' && !shift.off && !shift.missed && !g.today.paid && g.career < 6 ? total(g.wallet) : spending(g);
}
export const canPay = (g: Game, purpose: Bill['purpose'], price: number) =>
  Number.isSafeInteger(price) &&
  price > 0 &&
  price <= (purpose === 'groceries' ? total(g.wallet) : spending(g));

export function deposit(g: Game, n: number) {
  const b = g.bill;
  if (b && notes.includes(n) && (b.tray[n] || 0) < g.wallet[n]) b.tray[n] = (b.tray[n] || 0) + 1;
}
export const validTray = (g: Game) =>
  !!g.bill &&
  notes.every((n) => {
    const m = g.bill!.tray[n] || 0;
    return Number.isSafeInteger(m) && m >= 0 && m <= (g.wallet[n] || 0);
  }) &&
  total(g.bill.tray) >= g.bill.price;

export function settle(g: Game) {
  const b = g.bill;
  if (!b || !validTray(g) || !canPay(g, b.purpose, b.price)) return;
  if (
    b.purpose === 'groceries' &&
    (cost(g.cart, g) !== b.price ||
      cost(g.list, g) !== b.price ||
      Object.keys(g.list).some((k) => g.cart[k] !== g.list[k]))
  )
    return;
  const due = total(b.tray) - b.price,
    refund = change(due);
  for (const n of notes) g.wallet[n] = (g.wallet[n] || 0) - (b.tray[n] || 0) + refund[n];
  if (b.offered > due) g.rep = clamp(g.rep + 2);
  record(g, b.item, -b.price);
  g.feedback =
    (b.offered !== due ? '对不起！ Đã sửa tiền thối. ' : '谢谢！ ') +
    b.item +
    ' −' +
    money(b.price) +
    (due ? ' · Thối ' + money(due) : '');
  g.bill = null;
  if (b.purpose === 'groceries') {
    for (const [k, n] of Object.entries(g.cart)) {
      g.bag[k] = (g.bag[k] || 0) + n;
      if (k === '牙膏') delete g.bag.needPaste;
    }
    g.list = {};
    g.cart = {};
    delete g.marketTask;
    g.today.shopping = true;
  }
  if (b.purpose === 'food' || b.purpose === 'tea' || b.purpose === 'cafe') {
    const d = g.today;
    // Include the last purchase from saves made before per-item tracking.
    d.consumed = [
      ...new Set([
        ...d.consumed,
        ...[d.meal, d.tea, b.item].filter(Boolean).map((item) => item.split(' · ')[0]),
      ]),
    ];
    if (b.purpose === 'cafe') {
      d.coffee = b.item;
      g.mood = clamp(g.mood + 5);
    } else if (b.purpose === 'food') {
      g.today.meal = b.item;
      if (g.time >= lunchTime) g.today.lunch = true;
      g.fullness = 100;
      g.energy = clamp(g.energy + 25);
    } else {
      g.today.tea = b.item;
      g.mood = clamp(g.mood + 15);
    }
    if (b.purpose === 'tea' && g.today.meeting) {
      g.friends['小美'] = (g.friends['小美'] || 0) + 5;
      g.today.meeting = false;
      g.metDay = g.day;
      g.favorite = b.item.split(' · ')[0];
    }
  }
}
