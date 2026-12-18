import {
  attempt, money, pick, step, word, type Game, type Step,
} from '../life/model';
import { miss, reward } from '../life/learning';
import { notes, receive, total } from '../life/wallet';
import { canPay, deposit, settle, validTray } from '../life/payment';
import { checkoutSign, cost, eat, goods, orderLine, quantities, recipe, sections } from '../life/kitchen';
import { finishShift, shiftTime } from '../life/career';
import { customerName, menuItems, tipSeconds } from '../life/counter';
import { itemDescription, shoppingRequest } from './fruitOrder';
import { finishRecall, needsRecall, requireRecall } from '../life/recall';

type Interaction = 'breakfast' | 'cook' | 'basket' | 'quantity' | 'checkout' | 'cash' | 'refund'
  | 'customer' | 'apology' | 'register' | 'review' | 'exam';

const rooms: Record<Interaction, string[]> = {
  breakfast: ['home'], cook: ['home'], basket: ['market'], quantity: ['market'],
  checkout: ['market'], cash: ['market', 'tea', 'restaurant', 'cafe'], refund: ['market', 'tea', 'restaurant', 'cafe'],
  customer: ['cafe'], apology: ['cafe'], register: ['cafe'], review: ['home'], exam: ['cafe'],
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
  if (kind === 'apology' && (!item.resume || item.retryOrder?.id !== 'dodo-customer' ||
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

export function breakfast(g: Game) {
  select(g, 'breakfast', '早饭吃什么？|Chọn món cho bữa sáng', [
    '煎鸡蛋|Trứng ốp la', '鸡蛋面|Mì trứng', '饺子|Sủi cảo', '蛋炒饭|Cơm rang trứng',
  ], { room: 'kitchen', type: 'order', free: true, effect: 'breakfast' });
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

function customer(g: Game) {
  const service = g.today.service;
  const number = service.completed + 1;
  const tier = Math.max(g.shifts, g.career - 1);
  const items = tier ? menuItems.slice(3) : menuItems.slice(0, 4);
  const order = items[pick(g, items.length)];
  const variants = ['加珍珠|Thêm trân châu', '不加料|Không topping', '加椰果|Thêm thạch dừa'];
  const amount = ['三分糖|30% đường', '五分糖|50% đường', '全糖|100% đường'];
  const ice = ['少冰|Ít đá', '去冰|Không đá', '正常冰|Đá thường'];
  const options = tier === 1 ? variants : tier === 2 ? amount : ice;
  const choices = tier ? options.map((extra, i) => {
    const parts = [order];
    if (tier >= 2) parts.push(variants[number % 3]);
    if (tier >= 3) parts.push(amount[(number + i) % 3]);
    parts.push(extra);
    return parts.map(k => word(k).text).join('，') + '|' + parts.map(k => word(k).vi).join(' · ');
  }) : items;
  const correct = tier ? choices[pick(g, choices.length)] : order;
  const wanted = word(correct);
  select(g, 'customer', '我要' + wanted.text + '。|Cho tôi ' + wanted.vi + '.',
    [correct, ...choices.filter(k => k !== correct)], {
      room: 'cafe', type: 'order', speaker: customerName(number), customer: number,
      value: order, xp: 120,
    });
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
    d.service.guests = g.day + 1;
    d.shiftStart = d.correct;
    d.shiftFirst = d.first;
    g.time = Math.max(shiftTime, g.time);
    d.lostXp = Math.min(g.xp, 150, 25 * Math.ceil((g.time - shiftTime) / 15));
    g.xp -= d.lostXp;
    d.xp -= d.lostXp;
    if (d.lostXp) d.incidents.push('Vào ca trễ · −' + d.lostXp + ' XP');
  }
  if (d.service.completed < d.service.guests) customer(g);
  else register(g);
}

function serve(g: Game, elapsed: number, a: Game['attempt']) {
  const stat = g.today.service;
  stat.completed++;
  if (!stat.mistaken && !a.misses && !a.late) {
    stat.first++;
    if (!a.hint && elapsed <= tipSeconds && !stat.slow) {
      const tip = (2 + pick(g, 4)) * 10;
      stat.tips += tip;
      stat.tipped++;
      receive(g, 'Tip khách ' + stat.completed, tip);
      g.feedback = '谢谢！ Khách tip ' + money(tip);
    }
  }
  stat.mistaken = stat.slow = false;
  if (stat.completed === stat.guests) register(g);
}

export function review(g: Game, exam = false, previous: string[] = []) {
  const known = Object.values(g.words).filter(e => e.term.vi && e.term.text.length < 25);
  const pool = known.filter(e => (exam || e.due <= g.day) && !previous.includes(e.term.text));
  const target = exam ? 2 * g.career : 3;
  if (pool.length && previous.length < target && known.length >= 2) {
    const term = exam ? pool[pick(g, pool.length)].term
      : pool.sort((a, b) => b.wrong - a.wrong || a.due - b.due)[0].term;
    const others = known.filter(e => e.term.vi !== term.vi).map(e => e.term);
    if (others.length) {
      select(g, exam ? 'exam' : 'review', '怎么说？|“' + term.vi + '” trong tiếng Trung là gì?',
        [term, ...others.slice(-3)].map(p => p.text + '|' + p.vi), {
          room: exam ? 'cafe' : 'bedroom', reviewed: previous,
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
  else g.feedback = 'Đã ôn xong từ vựng.';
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
    if (kind === 'customer' || kind === 'apology') g.today.service.slow = true;
    g.bill = null;
    g.queue = [];
    g.today.till = {};
    g.attempt = attempt();
    g.feedback = '';
    return true;
  }
  if (needsRecall(g, s)) return finishRecall(g, s, key);
  if (key === '@checkpoint' || key === '@hint' || key === '@clear' || key.startsWith('@bill')) {
    if (key === '@checkpoint' && elapsed <= Math.max(a.elapsed, a.checkpoint)) return false;
    if (key === '@hint') a.hint = true;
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
    // An exam already fails on the first error. Cash trays have no answer list.
    if (!timeout && kind !== 'exam' && s.choices.length > 1) requireRecall(g, s);
    if (kind === 'basket' && choice) g.feedback = choice.text + ' · ' + choice.vi + ' · Thử tìm ' + s.value + ' nhé!';
    if (kind === 'quantity' && choice) g.feedback = s.answer + '，不是' + key + '。 ' + s.prompt.vi;
    if (kind === 'cash') g.feedback = 'Chưa đủ tiền.';
    if (kind === 'register') g.feedback = 'Hãy đếm lại tiền thối.';
    if (kind === 'customer') {
      g.today.service.mistaken = true;
      if (!timeout) {
        g.today.service.complaints++;
        select(g, 'apology', '这不是我点的。|Món này không đúng.', [
          '对不起，我换一下。|Xin lỗi, tôi đổi ngay.', '没错。|Đúng rồi mà.',
        ], { room: 'cafe', customer: s.customer, speaker: s.speaker, retryOrder: s, resume: a, xp: 0 });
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
      g.fullness = g.energy = 100;
      break;
    case 'cook': eat(g); break;
    case 'basket': quantity(g, key); break;
    case 'quantity': g.cart[s.value!] = g.list[s.value!]; market(g); break;
    case 'checkout': purchase(g, cost(g.cart, g), '购物'); break;
    case 'cash': pay(g); break;
    case 'refund': settle(g); break;
    case 'customer': serve(g, elapsed, a); break;
    case 'apology':
      g.queue = [s.retryOrder!];
      g.attempt = s.resume!;
      break;
    case 'register':
      g.today.till = {};
      finishShift(g);
      if (g.career === 5) g.managed = true;
      break;
    case 'review':
    case 'exam': review(g, kind === 'exam', [...s.reviewed!, key]); break;
  }
  return true;
}
