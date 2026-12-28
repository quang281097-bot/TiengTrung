import {
  addTime, attempt, money, pick, step, word, type Game, type Step,
} from '../life/model';
import { miss, reward } from '../life/learning';
import { notes, receive, total } from '../life/wallet';
import { canPay, deposit, settle, validTray } from '../life/payment';
import { checkoutSign, cost, eat, goods, orderLine, quantities, recipe, sections } from '../life/kitchen';
import { morningQuests } from './quests';
import { finishShift, lateCost, schedule, weekend } from '../life/career';
import { customerName, menuGroupsByName, tipSeconds } from '../life/counter';
import { guestPlan, lessonItems, lessonSize, menuReady, requestLine } from './cafeLesson';
import { itemDescription, shoppingRequest } from './fruitOrder';
import { finishRecall, needsRecall, requireRecall, shuffled } from '../life/recall';

type Interaction = 'breakfast' | 'cook' | 'basket' | 'quantity' | 'checkout' | 'cash' | 'refund'
  | 'menu' | 'customer' | 'situation' | 'apology' | 'register' | 'review' | 'exam';

const rooms: Record<Interaction, string[]> = {
  breakfast: ['home'], cook: ['home'], basket: ['market'], quantity: ['market'],
  checkout: ['market'], cash: ['market', 'tea', 'restaurant', 'cafe'], refund: ['market', 'tea', 'restaurant', 'cafe'],
  menu: ['home', 'cafe'], customer: ['cafe'], situation: ['cafe'], apology: ['cafe'],
  register: ['cafe'], review: ['home'], exam: ['cafe'],
};

// Only a single, player-initiated interaction may be active. A saved lesson from
// the old campaign is never executable, even if the player left it mid-answer.
export function currentInteraction(g: Game): Interaction | undefined {
  const item = g.queue[0];
  if (!item || g.queue.length !== 1 || !item.id.startsWith('dodo-')) return;
  const kind = item.id.slice(5) as Interaction;
  if (!Object.hasOwn(rooms, kind) || !rooms[kind].includes(g.at)) return;
  if ((kind === 'cash' || kind === 'refund') !== !!g.bill) return;
  if (g.bill && g.bill.purpose !== purchasePurpose(g.at)) return;
  if (g.bill?.purpose === 'cafe' && !g.cafeTable) return;
  if ((kind === 'basket' || kind === 'quantity') && (!item.value || !goods[item.value] || !g.list[item.value])) return;
  if (kind === 'register' && !item.register) return;
  if (kind === 'menu' && (schedule(g).waiting || menuReady(g) || g.today.service.guests || g.today.paid)) return;
  if ((kind === 'apology' || kind === 'situation') && (!item.resume || item.retryOrder?.id !== 'dodo-customer' ||
      !Array.isArray(item.retryOrder.choices) || !item.retryOrder.prompt?.text)) return;
  if ((kind === 'review' || kind === 'exam') && !Array.isArray(item.reviewed)) return;
  return kind;
}

function select(g: Game, kind: Interaction, label: string, choices: string[], config: Partial<Step> = {}) {
  const [correct, ...rest] = choices;
  const item = step('dodo-' + kind, label, correct, rest, { speaker: 'Tiểu Tuyết', ...config });
  for (let i = item.choices.length - 1; i > 0; i--) {
    const j = pick(g, i + 1);
    [item.choices[i], item.choices[j]] = [item.choices[j], item.choices[i]];
  }
  g.queue = [item];
}

const breakfasts = [
  '煎鸡蛋|Trứng ốp la', '鸡蛋面|Mì trứng', '饺子|Sủi cảo', '蛋炒饭|Cơm rang trứng',
  '小笼包|Tiểu long bao', '豆浆|Sữa đậu nành', '油条|Quẩy', '牛肉面|Mì bò',
  '肉包子|Bánh bao thịt', '馄饨|Hoành thánh', '白粥|Cháo trắng', '三明治|Bánh mì kẹp',
  '牛角包|Bánh sừng bò', '煎饼|Bánh kếp', '鸡肉粥|Cháo gà', '糯米饭|Xôi',
];

function draw(g: Game, pool: string[], count: number) {
  const remaining = [...pool];
  return Array.from({ length: Math.min(count, remaining.length) }, () => remaining.splice(pick(g, remaining.length), 1)[0]);
}

export function breakfast(g: Game) {
  select(g, 'breakfast', '早饭吃什么？|Chọn món cho bữa sáng', draw(g, breakfasts, 4),
    { room: 'kitchen', type: 'order', free: true, effect: 'breakfast' });
}

export function kitchen(g: Game) {
  const dish = recipe(g)!;
  const tools = ['菜刀|Dao bếp', '水槽|Bồn rửa', '炉灶|Bếp', '碗|Bát'];
  const tool = dish[3].some(k => k.includes('切')) ? tools[0] : tools[2];
  select(g, 'cook', tool === tools[0] ? '切菜用什么？|Chạm dụng cụ để cắt nguyên liệu.' :
    '在哪里做饭？|Chạm vào bếp để nấu món đã chọn.', [tool, ...tools.filter(t => t !== tool)],
    { room: 'kitchen', spots: true, type: 'object', art: 'cook', xp: 120 });
}

export function market(g: Game) {
  const pending = Object.keys(g.list).filter(k => g.cart[k] !== g.list[k]);
  if (!pending.length) {
    select(g, 'checkout', '请去收银区。|Đến quầy thu ngân.', [checkoutSign, ...sections],
      { room: 'market', type: 'object' });
    return;
  }
  const first = pending[0];
  const request = shoppingRequest(g.list, pending);
  select(g, 'basket', request.text + '|' + request.vi,
    [goods[first].name, ...Object.keys(goods).filter(k => k !== first).map(k => goods[k].name)],
    { room: 'market', type: 'hunt', value: first, xp: 120 });
}

function quantity(g: Game, k: string) {
  const { unit, section } = goods[k];
  select(g, 'quantity', '请拿' + orderLine(k, g.list[k]) + '。|Lấy ' + itemDescription(k, g.list[k]) + '.',
    [orderLine(k, g.list[k]).slice(0, -k.length) + '|' + g.list[k],
     ...quantities.map((v, i) => v + unit + '|' + (i + 1))],
    { room: 'market', shelf: section, value: k, type: 'quantity', effect: 'cart' });
}

function purchasePurpose(at: string) {
  return at === 'market' ? 'groceries' : at === 'tea' ? 'tea' : at === 'cafe' ? 'cafe' : 'food';
}

export function purchase(g: Game, price: number, item: string) {
  const purpose = purchasePurpose(g.at);
  if (g.bill || !canPay(g, purpose, price)) return;
  g.bill = { purpose, price, item, tray: {}, offered: 0 };
  select(g, 'cash', '一共' + price / 10 + '元。|Chọn tiền trong ví để trả ' + money(price) + '.',
    ['付款|Trả tiền'], { room: g.at as Step['room'], type: 'pay', effect: 'pay', speaker: 'Thu ngân' });
}

function pay(g: Game) {
  const bill = g.bill!;
  const due = total(bill.tray) - bill.price;
  if (!due) return settle(g);
  bill.offered = Math.max(0, due + (pick(g, 3) - 1) * 10);
  const replies = ['少了|Thiếu tiền', '正好|Vừa đủ', '多了|Thừa tiền'];
  const correct = replies[1 + Math.sign(bill.offered - due)];
  select(g, 'refund', '找的钱对吗？|Kiểm tra tiền thối trên khay.',
    [correct, ...replies.filter(r => r !== correct)],
    { room: g.at as Step['room'], type: 'pay', speaker: 'Thu ngân', clue: 'Bạn cần nhận ' + money(due) });
}

export function menuLesson(g: Game) {
  const learned = g.today.service.learned;
  const items = shuffled(lessonItems(g), g.day + g.shifts);
  const target = items[learned];
  select(g, 'menu', target, [target, ...items.filter(item => item !== target)], {
    room: g.at === 'cafe' ? 'cafe' : 'living', free: true, xp: 0,
    speaker: 'Từ vựng trước ca · ' + (learned + 1) + '/' + lessonSize,
  });
}

function customer(g: Game) {
  const service = g.today.service;
  const number = service.completed + 1;
  const tier = Math.max(g.shifts, g.career - 1);
  const { order, unlocked, format, situation } = guestPlan(g);
  const random = { seed: service.seed + number * 7919 };
  const group = menuGroupsByName.get(order);
  const pastries = group === 'cake';
  const variants = group === 'milkTea' || group === 'tea'
    ? ['加珍珠|Thêm trân châu', '不加料|Không topping', '加椰果|Thêm thạch dừa']
    : ['小杯|Ly nhỏ', '中杯|Ly vừa', '大杯|Ly lớn'];
  const amount = ['无糖|Không đường', '三分糖|30% đường', '五分糖|50% đường', '全糖|100% đường'];
  const ice = ['少冰|Ít đá', order.startsWith('冰') ? '多冰|Nhiều đá' : '去冰|Không đá', '正常冰|Đá thường'];
  const portions = ['一份|Một phần', '两份|Hai phần', '三份|Ba phần', '四份|Bốn phần'];
  const options = pastries ? portions : tier === 1 ? variants : tier === 2 ? amount : ice;
  const variant = variants[pick(random, variants.length)];
  const sugar = amount[pick(random, amount.length)];
  const choices = tier ? options.map(extra => {
    if (pastries) return word(extra).text + word(order).text + '|' + word(extra).vi + ' ' + word(order).vi.toLowerCase();
    const parts = [order];
    if (tier >= 2) parts.push(variant);
    if (tier >= 3) parts.push(sugar);
    parts.push(extra);
    return parts.map(k => word(k).text).join('，') + '|' + parts.map(k => word(k).vi).join(' · ');
  }) : [order, ...draw(g, unlocked.filter(name => name !== order), 3)];
  const correct = tier ? choices[pick(random, choices.length)] : order;
  // Match the modifiers on a different dish so the name still matters.
  if (tier) {
    const similar = unlocked.filter(name => name !== order && menuGroupsByName.get(name) === group &&
      !(name.startsWith('冰') && correct.includes('去冰')));
    if (similar.length) {
      const other = word(similar[pick(random, similar.length)]);
      const dish = word(order);
      choices.push(correct.replace(dish.text, other.text)
        .replace(pastries ? dish.vi.toLowerCase() : dish.vi, pastries ? other.vi.toLowerCase() : other.vi));
    }
  }
  select(g, 'customer', requestLine(order, correct, format, !!pick(random, 2)),
    [correct, ...choices.filter(k => k !== correct)], {
      room: 'cafe', type: 'order', speaker: customerName(number), customer: number,
      value: order, xp: 120,
    });
  if (situation && !service.replied) {
    const [prompt, ...replies] = situation;
    select(g, 'situation', prompt, replies, {
      room: 'cafe', type: 'talk', customer: number, speaker: customerName(number),
      retryOrder: g.queue[0], resume: attempt(), xp: 0,
    });
  }
}

function register(g: Game) {
  const price = 80 + pick(g, 54) * 5;
  const paid = price < 200 && pick(g, 2) ? 200 : 500;
  select(g, 'register', '请找零。|Hóa đơn ' + money(price) + ' · Khách đưa ' + money(paid) + '.',
    ['找零|Trả tiền thối'], { room: 'cafe', type: 'pay', effect: 'till',
      register: { total: price, paid }, customer: g.today.service.guests,
      clue: 'Lấy ' + money(paid - price) + ' trong két.' });
}

export function openShift(g: Game) {
  const d = g.today;
  if (!d.service.guests) {
    const shift = schedule(g);
    if (g.at !== 'cafe' || d.paid || shift.off || shift.missed || shift.needsLunch || !menuReady(g)) return;
    d.service.seed = (g.seed + g.shifts) >>> 0;
    d.service.guests = shift.guests;
    d.shiftStart = d.correct;
    d.shiftFirst = d.first;
    d.clockIn = g.time = Math.max(shift.start, g.time);
    d.lostXp = lateCost(g);
    g.xp -= d.lostXp;
    d.xp -= d.lostXp;
    if (d.lostXp) d.incidents.push('Vào ca trễ · −' + d.lostXp + ' XP');
  }
  if (d.service.completed < d.service.guests) customer(g);
  else register(g);
}

function closeOrder(g: Game, elapsed: number, a: Game['attempt'], order?: string) {
  const stat = g.today.service;
  stat.completed++;
  if (order) (stat.orders ??= []).push(order);
  else {
    stat.departed++;
    const loss = Math.min(25, g.xp);
    g.xp -= loss;
    g.today.xp -= loss;
    g.feedback = 'Khách ' + stat.completed + ' bỏ đi sau hai lần sai · −' + loss + ' XP';
    g.today.incidents.push(g.feedback);
    g.queue = [];
    g.attempt = attempt();
    g.today.recalls = g.today.recalls?.filter(id => !['dodo-customer', 'dodo-apology', 'dodo-situation'].includes(id));
  }
  // Divide the remaining shift among the guests and the final cash reconciliation.
  const { start, end } = schedule(g);
  const from = g.today.clockIn || start;
  g.time = Math.max(g.time, from + Math.floor((end - from) * stat.completed / (stat.guests + 1)));
  if (order && !stat.mistaken && !a.misses && !a.late) {
    stat.first++;
    if (!a.hint && elapsed <= tipSeconds && !stat.slow) {
      const tip = (2 + pick(g, 4)) * 10;
      stat.tips += tip;
      stat.tipped++;
      receive(g, 'Tip khách ' + stat.completed, tip);
      g.feedback = '谢谢！ Khách tip ' + money(tip);
    }
  }
  stat.replied = stat.mistaken = stat.slow = false;
  if (stat.completed === stat.guests) register(g);
}

const knownWords = (g: Game) => Object.values(g.words).filter(e => e.term.vi && e.term.text.length < 25);

export function reviewList(g: Game) {
  const known = knownWords(g);
  if (new Set(known.map(e => e.term.vi)).size < 2) return [];
  return known.filter(e => !g.today.earned['dodo-review/' + e.term.text])
    .sort((a, b) => Number(b.due <= g.day) - Number(a.due <= g.day) || b.wrong - a.wrong || a.due - b.due)
    .slice(0, 20).map(e => e.term.text);
}

export function review(g: Game, exam = false, previous: string[] = [], batch?: string[]) {
  const known = knownWords(g);
  const list = exam ? undefined : batch ?? reviewList(g);
  const pool = known.filter(e => !previous.includes(e.term.text));
  const target = exam ? 2 * g.career : list!.length;
  if (pool.length && previous.length < target && known.length >= 2) {
    const term = exam ? pool[pick(g, pool.length)].term
      : pool.find(e => e.term.text === list![previous.length])?.term;
    const others = known.filter(e => e.term.vi !== term?.vi).map(e => e.term);
    if (term && others.length) {
      select(g, exam ? 'exam' : 'review', '怎么说？|“' + term.vi + '” trong tiếng Trung là gì?',
        [term, ...others.slice(-3)].map(p => p.text + '|' + p.vi), {
          room: exam ? 'cafe' : 'bedroom', reviewed: previous, reviewList: list,
          speaker: (exam ? 'Thi thăng chức' : 'Ôn từ') + ' · ' + (previous.length + 1) + '/' +
            Math.min(target, previous.length + pool.length), xp: 45,
        });
      return;
    }
  }
  if (exam && previous.length >= target && g.today.wrong === g.today.startErrors) {
    g.career++;
    g.feedback = '恭喜！ Bạn đã lên C' + g.career;
    g.history.push('Ngày ' + g.day + ' · ' + g.feedback);
  } else if (exam) g.feedback = 'Chưa đạt · Ngày mai có thể thi lại.';
  else g.feedback = 'Đã ôn xong ' + previous.length + ' từ.';
}

export function interact(g: Game, key: string, elapsed: number) {
  const kind = currentInteraction(g);
  if (!kind) return false;
  const s = g.queue[0], a = g.attempt;
  if (key === '@shelf' && kind === 'quantity') {
    g.attempt = attempt();
    g.feedback = '';
    market(g);
    return true;
  }
  if (key === '@leave') {
    if (kind === 'customer' || kind === 'apology' || kind === 'situation') g.today.service.slow = true;
    g.bill = null;
    g.queue = [];
    g.today.till = {};
    g.attempt = attempt();
    g.feedback = '';
    return true;
  }
  if (kind === 'menu') {
    if (!s.choices.some(c => c.text === key)) return false;
    if (key !== s.answer) {
      a.misses++;
      g.feedback = 'Chưa đúng. Nghe lại hoặc mở danh sách món nhé!';
      return true;
    }
    reward(g, s, key, 0);
    g.today.service.learned++;
    if (menuReady(g)) {
      g.queue = [];
      g.feedback = 'Đã học đủ 5 món. Bạn có thể nhận ca tại quầy.';
    } else menuLesson(g);
    return true;
  }
  if (needsRecall(g, s)) return finishRecall(g, s, key);
  if (key === '@checkpoint' || key === '@hint' || key === '@clear' || key.startsWith('@bill')) {
    if (key === '@checkpoint' && elapsed <= Math.max(a.elapsed, a.checkpoint)) return false;
    if (key === '@hint') {
      if (kind === 'customer' || kind === 'situation' || kind === 'apology') return false;
      a.hint = true;
    }
    if (key === '@clear') {
      if (kind === 'register') g.today.till = {};
      else if (kind === 'cash') g.bill!.tray = {};
      else return false;
    }
    if (key.startsWith('@bill')) {
      const n = Number(key.slice(5));
      if (!notes.includes(n)) return false;
      if (kind === 'register') g.today.till[n] = Math.min(10, (g.today.till[n] || 0) + 1);
      else if (kind === 'cash') deposit(g, n);
      else return false;
    }
    a.checkpoint = elapsed;
    return true;
  }
  const timeout = key === '@timeout';
  const choice = s.choices.find(c => c.text === key);
  if (timeout ? a.late : !choice) return false;
  if (kind === 'basket' && !timeout && g.cart[key]) return false;
  const valid = kind === 'cash' ? validTray(g) : kind === 'register' ?
    total(g.today.till) === s.register!.paid - s.register!.total :
    kind === 'basket' ? !!g.list[key] : s.free || s.answer === key;
  if (!valid || timeout) {
    miss(g, s, key, elapsed);
    if (kind === 'situation' || kind === 'customer' || kind === 'apology') {
      const service = g.today.service;
      if (kind === 'customer' && !timeout) service.complaints++;
      if (service.mistaken) {
        closeOrder(g, elapsed, a);
        return true;
      }
      service.mistaken = true;
      g.feedback = 'Sai lần 1/2 · Sai thêm một lần khách sẽ bỏ đi (−25 XP).';
    }
    // An exam already fails on the first error. Cash trays have no answer list.
    if (!timeout && kind !== 'exam' && s.choices.length > 1) requireRecall(g, s);
    if (kind === 'basket' && choice) g.feedback = choice.text + ' · ' + choice.vi + ' · Thử tìm ' + s.value + ' nhé!';
    if (kind === 'quantity' && choice) g.feedback = s.answer + '，不是' + key + '。 ' + s.prompt.vi;
    if (kind === 'cash') g.feedback = 'Chưa đủ tiền.';
    if (kind === 'register') g.feedback = 'Hãy đếm lại tiền thối.';
    if (kind === 'customer') {
      if (!timeout) {
        select(g, 'apology', '这不是我点的。|Món này không đúng.', [
          '对不起，我换一下。|Xin lỗi, tôi đổi ngay.', '没错。|Đúng rồi mà.',
        ], { room: 'cafe', type: 'talk', customer: s.customer, speaker: s.speaker, retryOrder: s, resume: a, xp: 0 });
        g.attempt = attempt();
      }
    }
    return true;
  }
  if (kind === 'basket' || s.free) s.answer = key;
  if (kind === 'customer') s.id += '-' + s.customer;
  g.queue = [];
  reward(g, s, key, elapsed);
  switch (kind) {
    case 'breakfast':
      g.today.breakfast = key;
      addTime(g, 13);
      if (!weekend(g.day)) morningQuests(g);
      g.fullness = g.energy = 100;
      break;
    case 'cook': eat(g); break;
    case 'basket': quantity(g, key); break;
    case 'quantity': g.cart[s.value!] = g.list[s.value!]; market(g); break;
    case 'checkout': purchase(g, cost(g.cart, g), '购物'); break;
    case 'cash': pay(g); break;
    case 'refund': settle(g); break;
    case 'customer': closeOrder(g, elapsed, a, s.value!); break;
    case 'situation':
    case 'apology':
      if (kind === 'situation') g.today.service.replied = true;
      g.queue = [s.retryOrder!];
      g.attempt = s.resume!;
      break;
    case 'register':
      g.today.till = {};
      finishShift(g);
      if (g.career === 5) g.managed = true;
      break;
    case 'review':
    case 'exam': review(g, kind === 'exam', [...s.reviewed!, key], s.reviewList ?? (kind === 'review'
      ? [...s.reviewed!, key, ...reviewList(g)].slice(0, 20) : undefined)); break;
  }
  return true;
}
