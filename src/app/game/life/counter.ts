import { attempt, money, pick, step, word, type Game, type OrderField, type Step } from './model';
import { change, notes, receive } from './wallet';

export const customers = ['林先生', '张阿姨', '陈女士', '李先生'];
export const menuItems = [
  '草莓蛋糕|Bánh dâu',
  '拿铁|Latte',
  '巧克力蛋糕|Bánh sô cô la',
  '橙汁|Nước cam',
  '奶茶|Trà sữa',
  '柠檬茶|Trà chanh',
];
const toppings = ['加珍珠|Thêm trân châu', '加椰果|Thêm thạch dừa', '不加料|Không topping'];
const sugar = [
  '零分糖|0% đường',
  '三分糖|30% đường',
  '五分糖|50% đường',
  '七分糖|70% đường',
  '全糖|100% đường',
];
const ice = ['去冰|0% đá', '三分冰|30% đá', '五分冰|50% đá', '正常冰|100% đá'];
const cups = ['一杯|1 ly', '两杯|2 ly', '三杯|3 ly'];
export const fieldNames: Record<OrderField, string> = {
  item: 'Chọn món',
  topping: 'Topping',
  sugar: 'Mức đường',
  ice: 'Lượng đá',
  cups: 'Số ly',
};
export const tipSeconds = 10;
export const guestCount = (g: Game) => g.day + 1;
export const customerName = (guest: number) => customers[(guest - 1) % customers.length];

// Materialize one ticket at a time, even on very long campaigns.
export function counterOrder(g: Game) {
  const service = g.today.service;
  const guest = service.completed + 1;
  const last = guest === service.guests;
  const tier = Math.max(g.shifts, g.career - 1);
  const special = tier > 0 && (last || guest % 3 === 0);
  const item = special
    ? menuItems[4 + pick(g, 2)]
    : guest === 2 || last
      ? menuItems[1]
      : guest === 1
        ? menuItems[pick(g, 2) * 2]
        : menuItems[pick(g, 4)];
  const cake = item.includes('蛋糕');
  const count = special && tier >= 3 ? 1 + pick(g, 3) : 1;
  const fields: [OrderField, string, string[]][] = [
    ['item', item, special ? menuItems : menuItems.slice(0, 4)],
  ];
  if (special) {
    if (tier >= 3) fields.push(['cups', cups[count - 1], cups]);
    fields.push(['topping', toppings[pick(g, toppings.length)], toppings]);
    if (tier >= 2) {
      fields.push(['sugar', sugar[pick(g, sugar.length)], sugar]);
      fields.push(['ice', ice[pick(g, ice.length)], ice]);
    }
  }
  const extras = fields
    .slice(1)
    .filter(([f]) => f !== 'cups')
    .map(([, a]) => word(a));
  const drink = word(item);
  const order =
    '我要' +
    (cake ? '一块' : word(cups[count - 1]).text) +
    drink.text +
    extras.map((p) => '，' + p.text).join('') +
    '。|Cho tôi ' +
    count +
    (cake ? ' phần ' : ' ly ') +
    drink.vi.toLowerCase() +
    extras.map((p) => ', ' + p.vi.toLowerCase()).join('') +
    '.';
  const opts: Partial<Step> = {
    room: 'cafe',
    art: 'work',
    type: 'order',
    speaker: customerName(guest),
    customer: guest,
  };
  const steps = fields.map(([field, a, options], i) =>
    step('order-' + guest + '-' + field, order, a, options, {
      ...opts,
      effect: 'counter',
      ticket: { field, last: i === fields.length - 1 },
    }),
  );
  service.mistaken = service.slow = false;
  if (last) {
    const topping = fields.find(([field]) => field === 'topping')?.[1];
    const extra = topping && topping !== toppings[2] ? 20 : 0;
    const unit = 120 + 10 * pick(g, 9) + extra;
    const cakePrice = 75 + 5 * pick(g, 14);
    steps[steps.length - 1].drink = {
      name: drink.text,
      count,
      extras: fields
        .slice(1)
        .filter(([f, a]) => f !== 'cups' && a !== toppings[2] && a !== sugar[0] && a !== ice[0])
        .map(([f, a]) =>
          f === 'topping'
            ? a
            : (f === 'ice' ? '加冰' : '加糖') + '（' + word(a).text + '）|Thêm ' + word(a).vi,
        ),
    };
    steps.push(...registerSteps(g, guest, drink.text, count, unit, cakePrice));
  }
  return steps;
}

function registerSteps(g: Game, guest: number, product: string, count: number, unit: number, cake: number) {
  const total = unit * count + cake;
  const payable = [200, 300, 400, 500, 600, 800, 1000].filter((n) => n > total);
  const paid = payable[pick(g, payable.length)];
  const due = paid - total;
  const opts: Partial<Step> = {
    room: 'cafe',
    art: 'work',
    speaker: customerName(guest),
    customer: guest,
    type: 'pay',
    register: { total, paid },
  };
  const tag = (n: number) => n / 10 + '元|' + money(n);
  const refund = (n: number) => '找您' + n / 10 + '元。|Trả khách ' + money(n);
  const bills = change(due);
  return [
    step(
      'total',
      product +
        '每杯' +
        unit / 10 +
        '元，要' +
        count +
        '杯，再加一块' +
        cake / 10 +
        '元的蛋糕。一共多少钱？|' +
        count +
        ' ly × ' +
        money(unit) +
        ' (đã tính topping nếu có) và thêm bánh ' +
        money(cake) +
        '. Tổng bao nhiêu?',
      tag(total),
      [tag(total - 10), tag(total + 20), tag(total + 5)],
      opts,
    ),
    step(
      'till',
      '一共' +
        total / 10 +
        '元，给你' +
        paid / 10 +
        '元。|Hóa đơn ' +
        money(total) +
        '. Khách đưa ' +
        money(paid) +
        '. Lấy tiền thối từ két.',
      '找钱|Trả lại tiền',
      [],
      {
        ...opts,
        effect: 'till',
        clue: notes
          .filter((n) => bills[n])
          .map((n) => money(n) + ' × ' + bills[n])
          .join(' + '),
      },
    ),
    step(
      'refund',
      '找我多少钱？|Đơn ' + money(total) + ', khách đưa ' + money(paid) + '. Báo số tiền trả lại.',
      refund(due),
      [refund(due + 5), refund(due + 20)],
      opts,
    ),
  ];
}
export function changeDue(s: Step) {
  // Legacy in-progress shifts have a fixed bill and no register metadata.
  return s.register ? s.register.paid - s.register.total : 380;
}

export function complain(g: Game, s: Step) {
  const { field } = s.ticket!;
  const service = g.today.service;
  service.mistaken = true;
  service.complaints++;
  const issues: Record<OrderField, [string, string]> = {
    item: [
      '我没点这个。|Tôi không gọi món này.',
      '对不起，我马上给您换。|Xin lỗi, tôi đổi ngay cho anh chị.',
    ],
    topping: ['配料错了。|Bạn ghi nhầm topping rồi.', '对不起，我重新记一下。|Xin lỗi, tôi ghi lại ạ.'],
    sugar: ['甜度不对。|Mức đường chưa đúng.', '抱歉，我改一下甜度。|Xin lỗi, tôi sửa mức đường ngay.'],
    ice: ['冰量不对。|Lượng đá chưa đúng.', '对不起，我改一下冰量。|Xin lỗi, tôi chỉnh lại lượng đá.'],
    cups: ['杯数不对。|Số ly không đúng.', '抱歉，我再核对一下。|Xin lỗi, tôi kiểm tra lại số ly.'],
  };
  const [prompt, reply] = issues[field];
  g.queue.unshift(
    step(
      'complaint-' + s.id,
      prompt,
      reply,
      ['您记错了。|Anh chị nhớ nhầm rồi.', '我不管。|Tôi không quan tâm.'],
      {
        room: 'cafe',
        type: 'talk',
        speaker: s.speaker,
        customer: s.customer,
        effect: 'complaint',
        resume: g.attempt,
        xp: 0,
      },
    ),
  );
  g.attempt = attempt();
  g.feedback = 'Khách phàn nàn · Hãy trả lời trước khi sửa đơn.';
}

export function fillTicket(g: Game, s: Step, elapsed: number, a: Game['attempt']) {
  const t = s.ticket!;
  const service = g.today.service;
  service.mistaken ||= a.misses > 0 || a.late;
  service.slow ||= a.hint || elapsed > tipSeconds;
  if (!t.last || s.customer !== service.completed + 1) return;
  service.completed++;
  if (!service.mistaken) {
    service.first++;
    if (!service.slow) {
      const tip = (2 + pick(g, 4)) * 10;
      service.tips += tip;
      service.tipped++;
      receive(g, 'Tip khách ' + s.customer, tip);
      g.feedback = '谢谢！ Khách ' + s.customer + ' đã tip ' + money(tip) + '!';
    } else g.feedback = 'Đúng đơn! Lần sau thử nhanh hơn để nhận tip.';
  } else g.feedback = 'Đã sửa đúng đơn · Cảm ơn bạn!';
  if (service.completed < service.guests) g.queue.unshift(...counterOrder(g));
}
