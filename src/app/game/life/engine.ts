import {
  exam,
  gate,
  invest,
  launchStep,
  nextProject,
  operate,
  promote,
  promotion,
  sale,
  startup,
} from './business';
import { finishShift, jobs, prepareDrink, shift, wages } from './career';
import { changeDue, complain, fillTicket, guestCount } from './counter';
import { morning, sleep } from './home';
import { changeCart, cook, cost, dishes, eat, missing, plan, recipe, selectGrocery, shop, storageCommands } from './kitchen';
import { miss, reward, vocabularyQuiz } from './learning';
import {
  addTime,
  attempt,
  clamp,
  elapsedTime,
  level,
  money,
  pick,
  skill,
  teaTables,
  word,
  type Command,
  type Game,
  type Mode,
  type Step,
} from './model';
import { charge, deposit, settle, spending, tender, ticketBudget, validTray } from './payment';
import { consumed, invite, meals, order, respond, teas } from './social';
import { busChoice, crossing, depart, enterOnFoot, lineFor, locations, move, onUnsafeChoice, recover } from './travel';
import { notes, total } from './wallet';
import { sceneNumber } from './scenes';

export function rollDay(p: Game) {
  p.day++;
  p.energy = 100;
  p.fullness = clamp(p.fullness - 20);
  p.mood = clamp(p.mood + 5);
  const essentials = p.transactions
    .filter((t) => t.day >= p.day - 3 && ['购物', '车票'].includes(t.label))
    .reduce((sum, t) => sum - t.sum, 0);
  p.reserve = level(p) >= 7 ? Math.max(1000, essentials) : 1000;
}

export function commands(g: Game): Command[] {
  if (g.queue.length) return [];
  if (g.report)
    return [
      {
        key: 'tomorrow',
        label: 'Ngày tiếp theo',
        run: (p) => {
          rollDay(p);
          morning(p);
          const quiz = vocabularyQuiz(p, false);
          p.queue = [
            ...quiz,
            ...p.queue.filter((s) => !s.id.startsWith('review-') || !quiz.some((q) => q.answer === s.answer)),
          ];
        },
      },
    ];
  const result: Command[] = [];
  function add(key: string, label: string, run: Command['run'], note?: string, disabled?: string) {
    result.push({ key, label, run, note, disabled });
  }
  const lv = level(g),
    d = g.today,
    funds = spending(g);
  const lock = (min: number) => (lv < min ? 'Mở ở cấp ' + min : '');
  if (g.energy < 35)
    add(
      'rest',
      'Nghỉ ngơi',
      (p) => {
        addTime(p, 30);
        p.energy = clamp(p.energy + 40);
        p.feedback = '休息好了！ Đã nghỉ 30 phút.';
      },
      '休息 · 30 phút',
    );
  if (g.at === 'home') {
    result.push(...storageCommands(g));
    if (!d.shopping) {
      add('plan:-1', 'Tìm 3 loại quả', (p) => plan(p, -1), '水果 · Nghe và tìm', lock(3));
      add('plan:-2', 'Mua 4 món ở 4 quầy', (p) => plan(p, -2), '购物 · Tự tìm quầy', lock(3));
      dishes.forEach(([k, name, needs], i) =>
        add(
          'plan:' + i,
          word(name).vi,
          (p) => plan(p, i),
          word(name).text + ' · ' + money(cost(missing(g, needs), g)),
          lock(3) || (skill(g.cooking) < k ? 'Cần bếp K' + k : ''),
        ),
      );
    }
    const dish = recipe(g);
    if (dish && !d.cooking)
      add(
        'cook',
        'Nấu ' + word(dish[1]).vi,
        cook,
        '做饭',
        lock(4) || (Object.keys(missing(g, dish[2])).length ? 'Cần mua nguyên liệu' : ''),
      );
    if (!d.meal && g.fullness < 70)
      add(
        'simple',
        'Bữa cơm gia đình',
        (p) => {
          p.fullness = 85;
          p.energy = clamp(p.energy + 20);
          p.today.meal = '家常饭';
          p.feedback = '吃饱了！ No rồi!';
        },
        '家常饭 · Miễn phí',
      );
    add(
      'sleep',
      'Đi ngủ',
      (p) => {
        p.time = Math.max(p.time, 1320);
        p.queue.push(sleep());
      },
      '睡觉 · Tổng kết ngày',
    );
  }
  if (g.at === 'cafe' && g.career < 6) {
    add(
      'shift',
      'Vào ca',
      shift,
      '09:30 · ' +
        word(jobs[g.career - 1]).vi +
        ' · ' +
        money(wages[g.career - 1]) +
        ' · ' +
        guestCount(g) +
        ' khách',
      d.paid ? 'Đã nhận lương' : g.energy < 25 ? 'Nghỉ ngơi trước ca' : '',
    );
    if (g.career < 5)
      add(
        'exam',
        'Thi thăng chức',
        exam,
        'Lên C' + (g.career + 1) + ' · ' + 2 * g.career + ' từ và 1 tình huống',
        d.exam ? 'Đã thi hôm nay' : promotion(g),
      );
  }
  if (g.at === 'market' && !g.recipe && !d.shopping && !Object.keys(g.list).length && lv >= 3) {
    add('hunt:fruit', 'Tìm 3 loại quả', (p) => plan(p, -1));
    add('hunt:mixed', 'Mua 4 món ở 4 quầy', (p) => plan(p, -2));
  }
  if (g.at === 'market')
    add(
      'shop',
      'Đi mua sắm',
      shop,
      '购物 · ' + money(cost(g.list, g)),
      d.shopping
        ? 'Đã mua hôm nay'
        : !Object.keys(g.list).length
          ? 'Về nhà lập danh sách'
          : total(g.wallet) < cost(g.list, g)
            ? 'Không đủ tiền'
            : '',
    );
  if (g.at === 'tea' || g.at === 'restaurant') {
    const tea = g.at === 'tea';
    if (tea && lv >= locations.tea[3]) {
      for (const table of teaTables) {
        add('sit:' + table, 'Bàn ' + table, (p) => {
          p.teaTable = table;
        });
      }
      if (g.teaTable) add('stand', 'Đứng dậy', (p) => {
        delete p.teaTable;
      }, '离座');
    }
    (tea ? teas : meals).forEach(([name, price], i) =>
      add(
        'order:' + i,
        word(name).vi,
        (p) => order(p, i),
        word(name).text + ' · ' + money(price),
        consumed(g, word(name).text) ? 'Đã dùng hôm nay' : price > funds ? 'Vượt ngân sách' : '',
      ),
    );
  }
  if (!d.invited && !d.tea && lv >= 5) add('invite', 'Tin nhắn Tiểu Mỹ', invite, '小美 · Lời mời');
  if (g.at === 'store') {
    const project = nextProject(g);
    if (project) add('startup', project[0], startup, 'Quỹ · ' + money(project[1]), gate(g));
    else
      add(
        'operate',
        g.business.stock ? 'Mở bán' : 'Nhập 10 phần',
        operate,
        g.business.stock ? '营业' : '¥100',
        lock(10) ||
          (d.sale ? 'Đã bán hôm nay' : !g.business.stock && g.fund < 1000 ? 'Cần ¥100 trong quỹ' : ''),
      );
  }
  if (lv >= 7)
    for (const n of [1000, 5000, 10000])
      add(
        'save:' + n,
        'Gửi ' + money(n),
        (p) => invest(p, n),
        'Quỹ khởi nghiệp',
        funds < n ? 'Giữ dự phòng' : '',
      );
  for (const [to, [, , , min]] of Object.entries(locations)) {
    if (to === g.at) continue;
    function trip(mode: Mode, name: string, required: number, note: string, disabled = '') {
      add(to + ':' + mode, name, (p) => depart(p, to, mode), note, lock(Math.max(min, required)) || disabled);
    }
    trip('walk', 'Đi bộ', 2, '走路 · Miễn phí');
    trip('bike', 'Xe đạp', 4, '骑自行车 · Miễn phí');
    trip(
      'bus',
      'Xe buýt',
      5,
      '坐公交车 · ¥2',
      lineFor(g.at, to) < 0 ? 'Không có tuyến thẳng' : ticketBudget(g, to) < 20 ? 'Giữ dự phòng' : '',
    );
  }
  return result;
}

function complete(g: Game, s: Step, a: string) {
  switch (s.effect) {
    case 'breakfast':
      g.today.breakfast = a;
      g.fullness = 100;
      g.energy = 100;
      g.feedback = '早餐 · ' + a + ' · No 100';
      break;
    case 'sleep':
      g.report = true;
      break;
    case 'toothpaste':
      g.bag.needPaste = 1;
      g.list.牙膏 = 1;
      break;
    case 'item':
      if (a !== '赶快出门') g.bag[a] = 1;
      break;
    case 'move':
      move(g, a, true);
      crossing(g);
      break;
    case 'lost':
      recover(g, a);
      break;
    case 'board':
      charge(g, 'ticket', 20, '车票');
      break;
    case 'stop':
      busChoice(g, a);
      break;
    case 'shift':
      finishShift(g);
      break;
    case 'counter':
      if (s.ticket?.last) prepareDrink(g, s);
      break;
    case 'complaint':
      g.attempt = s.resume || attempt();
      g.feedback = 'Đã xin lỗi khách. Hãy sửa đơn vừa rồi.';
      break;
    case 'exam':
      promote(g);
      break;
    case 'manage':
      g.managed = true;
      break;
    case 'prep':
      if (s.value) g.prepared.push(s.value);
      break;
    case 'till':
      g.today.till = {};
      break;
    case 'cart':
      g.cart[s.value!] = g.list[s.value!];
      break;
    case 'checkout':
      charge(g, 'groceries', cost(g.cart, g), '购物');
      break;
    case 'pay':
      tender(g);
      break;
    case 'confirm':
      settle(g);
      break;
    case 'cook':
      eat(g);
      break;
    case 'startup':
      launchStep(g, s, a);
      break;
    case 'restock':
      if (g.fund >= 1000 && !g.business.stock) {
        g.fund -= 1000;
        g.business.stock = 10;
        g.business.costs += 1000;
      }
      break;
    case 'sale':
      sale(g);
      break;
    default:
      respond(g, s, a);
  }
}
export function playActivity(state: Game, rev: number, input: string, elapsed = 0, timed = true): Game {
  if (!Number.isFinite(elapsed) || elapsed < 0 || (!timed && input === '@timeout')) return state;
  const g = advance(state, rev, input, elapsed, timed);
  if (g !== state) {
    const next = g.queue[0];
    const sameShelves = next?.type === 'hunt' && state.queue[0]?.effect === 'cart';
    if (next && next.id !== state.queue[0]?.id && next.id !== 'wake' && !sameShelves) {
      for (let i = next.choices.length - 1; i > 0; i--) {
        const j = pick(g, i + 1);
        [next.choices[i], next.choices[j]] = [next.choices[j], next.choices[i]];
      }
    }
  }
  return g;
}

export function play(state: Game, rev: number, input: string, elapsed = 0, timed = true): Game {
  const g = playActivity(state, rev, input, elapsed, timed);
  if (g !== state) {
    const n = sceneNumber(g);
    if (!g.unlocked.includes(n)) g.unlocked.push(n);
    if (level(g) >= 7 && !g.unlocked.includes(17)) g.unlocked.push(17);
  }
  return g;
}
function advance(state: Game, rev: number, input: string, activeTime: number, timed: boolean): Game {
  if (state.rev !== rev) return state;
  const g = structuredClone(state);
  const s = g.queue[0];
  g.rev++;
  g.feedback = '';
  if (!s) {
    if (input.startsWith('cart:'))
      return changeCart(g, input.slice(5), (price) => charge(g, 'groceries', price, '购物')) ? g : state;
    if (input.startsWith('enter:')) {
      const [, dest, x, y] = input.split(':');
      return enterOnFoot(g, dest, { x: Number(x), y: Number(y) }) ? g : state;
    }
    if (!g.report && /^save:[1-9]\d*$/.test(input)) {
      const amount = Number(input.slice(5));
      if (level(g) < 7 || !Number.isSafeInteger(amount) || amount > spending(g)) return state;
      invest(g, amount);
      return g;
    }
    const cmd = commands(g).find((c) => c.key === input);
    if (!cmd || cmd.disabled) return state;
    cmd.run(g);
    return g;
  }
  const elapsed = Math.max(timed ? activeTime : 0, elapsedTime(g));
  if (input === '@checkpoint' || input === '@hint' || input.startsWith('@bill') || input === '@clear') {
    g.attempt.checkpoint = elapsed;
    g.feedback = state.feedback;
    if (input === '@checkpoint') return elapsed > elapsedTime(state) ? g : state;
  }
  if (input === '@timeout' && g.attempt.late) return state;
  if (input === '@hint') {
    g.attempt.hint = true;
    return g;
  }
  if (s.effect === 'till') {
    if (input === '@clear') {
      g.today.till = {};
      return g;
    }
    if (input.startsWith('@bill')) {
      const n = Number(input.slice(5));
      if (notes.includes(n) && (g.today.till[n] || 0) < 10) g.today.till[n] = (g.today.till[n] || 0) + 1;
      return g;
    }
    if (input === s.answer && total(g.today.till) !== changeDue(s)) {
      miss(g, s, input, elapsed);
      g.feedback = '请再数一遍。 Hãy đếm lại tiền thối.';
      return g;
    }
  }
  if (s.effect === 'pay' && g.bill) {
    if (input.startsWith('@bill')) {
      deposit(g, Number(input.slice(5)));
      return g;
    }
    if (input === '@clear') {
      g.bill.tray = {};
      return g;
    }
    if (input === s.answer && !validTray(g)) {
      miss(g, s, input, elapsed);
      g.feedback =
        '还差' +
        (g.bill.price - total(g.bill.tray)) / 10 +
        '元。 Còn thiếu ' +
        money(g.bill.price - total(g.bill.tray)) +
        '.';
      return g;
    }
  }
  if (input !== '@timeout' && !s.choices.some((c) => c.text === input)) return state;
  if (s.type === 'hunt' && input !== '@timeout') {
    if (g.cart[input]) return state;
    selectGrocery(g, s, input);
  }
  if (input === '@timeout' || (!s.free && input !== s.answer)) {
    miss(g, s, input, elapsed);
    if (input !== '@timeout') {
      if (s.type === 'hunt' || s.id.startsWith('pick-')) {
        const item = s.choices.find((c) => c.text === input)!;
        g.feedback = item.text + ' · ' + item.pinyin + ' · ' + item.vi + '. Hãy tìm lại nhé!';
      }
      if (s.effect === 'cart') g.feedback = '数量不对。 Hãy nghe lại số lượng.';
      onUnsafeChoice(g, s);
      if (s.effect === 'counter' && s.ticket) complain(g, s);
    }
    if (
      (s.effect === 'move' && input !== '@timeout') ||
      (s.effect === 'stop' && ['@timeout', '下车', '继续坐车'].includes(input))
    ) {
      g.queue.shift();
      g.attempt = attempt();
      if (s.effect === 'move') move(g, input, false);
      else busChoice(g, input);
    }
    return g;
  }
  const previous = g.attempt;
  g.queue.shift();
  reward(g, s, input, elapsed);
  if (s.type === 'hunt') {
    const item = s.choices.find((c) => c.text === input)!;
    g.feedback = '✓ ' + item.text + ' · ' + item.pinyin + ' · ' + item.vi;
  }
  if (s.effect === 'counter') fillTicket(g, s, Math.max(activeTime, elapsed), previous);
  complete(g, s, input);
  return g;
}
