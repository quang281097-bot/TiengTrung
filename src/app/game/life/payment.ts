import { clamp, level, money, pick, step, type Bill, type Game, type Step } from './model';
import { cost } from './kitchen';
import { available, change, notes, record, total } from './wallet';
import { board } from './travel';

export const spending = (g: Game) => available(g, cost(g.list, g));
export function ticketBudget(g: Game, dest: string) {
  return dest === 'cafe' && !g.today.paid && g.career < 6 ? total(g.wallet) : spending(g);
}
export const canPay = (g: Game, purpose: Bill['purpose'], price: number) =>
  Number.isSafeInteger(price) &&
  price > 0 &&
  price <=
    (purpose === 'groceries'
      ? total(g.wallet)
      : purpose === 'ticket'
        ? ticketBudget(g, g.route?.dest || '')
        : spending(g));
const atCounter: Record<Bill['purpose'], Partial<Step>> = {
  groceries: { room: 'market', speaker: '张阿姨', art: 'shop' },
  ticket: { room: 'street', speaker: '陈师傅' },
  tea: { room: 'tea', speaker: '店员', art: 'coffee' },
  cafe: { room: 'cafe', speaker: '咖啡师', art: 'coffee' },
  food: { room: 'restaurant', speaker: '服务员', art: 'eat' },
};
export function charge(g: Game, purpose: Bill['purpose'], price: number, item: string) {
  if (g.bill || !canPay(g, purpose, price)) return;
  g.bill = { purpose, price, item, tray: {}, offered: 0 };
  g.queue.push(
    step(
      'pay-' + purpose,
      purpose === 'ticket'
        ? '车票两块钱。|Vé xe hai tệ.'
        : '一共' + price / 10 + '元。|Tổng cộng ' + money(price) + '.',
      '付款|Thanh toán',
      [],
      {
        ...atCounter[purpose],
        type: 'pay',
        effect: 'pay',
        clue: 'Chọn tiền trong ví. Bạn có thể đưa dư rồi đếm tiền thối.',
      },
    ),
  );
}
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

export function tender(g: Game) {
  if (!g.bill || !validTray(g)) return;
  const b = g.bill,
    due = total(b.tray) - b.price;
  if (!due) {
    settle(g);
    return;
  }
  const delta = level(g) >= 5 ? pick(g, 3) - 1 : 0;
  b.offered = due + (delta === -1 ? -Math.min(due, 20) : delta * 30);
  const tag = (n: number) => n / 10 + '元|' + money(n);
  g.queue.push(
    step(
      'count-' + b.purpose,
      '请数一数。|Đếm số tiền được trả trên khay.',
      tag(b.offered),
      [tag(b.offered + 10), tag(b.offered + 50), tag(Math.abs(b.offered - 30))],
      { ...atCounter[b.purpose], effect: 'change', type: 'pay' },
    ),
    step(
      'check-' + b.purpose,
      '找您的钱对吗？|Tiền trả lại có đúng không?',
      b.offered < due
        ? '还差' + (due - b.offered) / 10 + '元。|Còn thiếu ' + money(due - b.offered)
        : b.offered > due
          ? '您多找了我' + (b.offered - due) / 10 + '元。|Thừa ' + money(b.offered - due)
          : '正好，谢谢！|Vừa đủ, cảm ơn!',
      [
        b.offered === due ? '还差一元。|Thiếu một tệ.' : '正好，谢谢！|Vừa đủ, cảm ơn!',
        b.offered > due ? '还差两元。|Thiếu hai tệ.' : '您多找了一元。|Thừa một tệ.',
      ],
      { ...atCounter[b.purpose], effect: 'confirm', type: 'pay', clue: 'Đúng ra bạn cần nhận ' + money(due) },
    ),
  );
}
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
  if (b.purpose === 'ticket') board(g);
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
