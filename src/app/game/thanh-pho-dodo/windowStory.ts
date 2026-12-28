import { atCounter, schedule } from '../life/career';
import { level, levelsFor, money, type Counts, type Game } from '../life/model';
import { receive, total } from '../life/wallet';
import { fruitCount, fruitNames, fruitTask } from './fruitOrder';
import { cityArea } from './districts';
import { nearDodo } from './quests';
import { townVisitors } from './residents';
import { chapterMissions } from './missionField';
import { pages, questions, type QuestionId } from './storyPages';
import { visitXp } from './visits';
import { recallKey } from '../life/recall';

type Progress = NonNullable<Game['dodoStory']>;
const flowers = questions.flower.choices.map(c => c.text);
const storyVenues: Partial<Record<number, string>> = { 4: 'florist', 7: 'bank' };
// Keep the original progress marks when the meeting place changes.
const conversations = {
  1: { key: '389', name: 'lam', question: 'greet' },
  4: { key: 'flowerCart', name: 'lan', question: 'gift' },
} as const;
const events = ['lam', 'fridge', 'cafe', 'bike', 'lan', 'florist', 'date', 'tea', 'teashop', 'bank',
  ...Object.keys(questions), ...fruitNames];

function validReceipt(receipt: Counts) {
  // Older saves can be mid-delivery with a three-fruit receipt.
  return !!receipt && typeof receipt === 'object' && [3, fruitCount].includes(Object.keys(receipt).length) &&
    Object.entries(receipt).every(([key, n]) => fruitNames.includes(key) && Number.isInteger(n) && n > 0 && n <= 4);
}

export function restoreStory(g: Game): Game {
  const s = g.dodoStory;
  if (s === undefined) return g;
  if (!s || !Number.isInteger(s.claimed) || s.claimed < 0 || s.claimed > pages.length)
    return { ...g, dodoStory: undefined };
  if (typeof s.active === 'boolean' && !(s.claimed === pages.length && s.active) &&
    Array.isArray(s.marks) && s.marks.every(m => events.includes(m)) && new Set(s.marks).size === s.marks.length &&
    Number.isSafeInteger(s.mistakes) && s.mistakes >= 0 &&
    (s.flower === undefined || flowers.includes(s.flower)) &&
    (s.receipt === undefined || validReceipt(s.receipt)) &&
    (s.openingDay === undefined || (Number.isSafeInteger(s.openingDay) && s.openingDay > 0 && s.openingDay <= g.day))) return g;
  // A damaged current page must never reopen the rewards for earlier pages.
  return { ...g, dodoStory: { claimed: s.claimed, active: false, marks: [], mistakes: 0,
    flower: flowers.includes(s.flower ?? '') ? s.flower : undefined } };
}

function step(label: string, done: boolean, target = '') {
  return { label, done, target };
}

export function storyView(g: Game) {
  const s = g.dodoStory;
  const claimed = s?.claimed ?? 0;
  const id = Math.min(claimed + 1, pages.length);
  const has = (mark: string) => !!s?.marks.includes(mark);
  const tasks: ReturnType<typeof step>[] = [];
  let quiz: QuestionId | undefined;
  let note = '';
  const b = g.business;
  const d = g.today;
  switch (id) {
    case 1:
      tasks.push(step('Chào bà Lâm gần cửa nhà', has('greet'), conversations[1].key),
        step('Chọn chỗ cất rau trong bếp', has('fridge'), 'home'),
        step('Đến trước cửa quán cà phê', has('cafe'), 'cafe'));
      if (has('lam') && !has('greet')) quiz = 'greet';
      if (has('greet') && !has('fridge')) note = 'Bà Lâm hỏi “Rau tươi nên cất ở đâu nhỉ?”';
      break;
    case 2: {
      const paid = g.shifts > 0 || g.career === 6;
      const service = d.service;
      if (!paid) note = schedule(g).label;
      tasks.push(step('Học 5 món và vào ca tại quầy', paid || !!service.guests, 'cafe'),
        step('Phục vụ khách' + (service.guests && !paid ? ' · ' + service.completed + '/' + service.guests : ''),
          paid || (!!service.guests && service.completed === service.guests), 'cafe'),
        step('Trả tiền thối và nhận lương', paid, 'cafe'));
      break;
    }
    case 3: {
      const bought = !!s?.receipt;
      const list = Object.keys(s?.receipt ?? (g.marketTask === 'fruit' ? g.list : {})).filter(k => fruitNames.includes(k));
      const count = list.length === 3 ? 3 : fruitCount;
      const full = list.length === count && list.every(k => g.cart[k] === g.list[k]);
      tasks.push(step('Lấy đủ ' + count + ' loại quả theo danh sách', bought || full, 'market'),
        step('Thanh toán ở quầy thu ngân', bought, 'market'),
        step('Cất ' + count + ' loại quả vào tủ lạnh', bought && list.every(has), 'home'));
      if (bought) note = 'Đã cất ' + list.filter(has).length + '/' + count + ' loại · Có thể dùng “Cất tất cả”.';
      else if (d.shopping || (g.marketTask !== 'fruit' && (g.recipe || Object.keys(g.list).length))) {
        tasks[0].target = 'home';
        note = d.shopping ? 'Hôm nay đã đi chợ. Ngủ một đêm rồi lập danh sách mới nhé.'
          : 'Về nhà chọn lại “' + fruitTask + '”.';
      }
      break;
    }
    case 4:
      tasks.push(step('Đạp xe đến quán cà phê', has('bike'), 'bike'),
        step('Gặp Tiểu Lan gần siêu thị ở Khu nhà', has('gift'), conversations[4].key),
        step(has('florist') ? 'Chọn hoa cho bà Lâm' : 'Luyện từ với Tiểu Lan rồi chọn hoa', !!s?.flower, conversations[4].key));
      if (has('lan') && !has('gift')) quiz = 'gift';
      else if (has('gift') && has('florist') && !s?.flower) quiz = 'flower';
      if (!has('bike') && g.at === 'cafe') note = 'Đạp xe về nhà trước rồi chọn xe đạp đến quán.';
      break;
    case 5: {
      const met = has('date');
      const invited = d.meeting || met;
      tasks.push(step('Hẹn Tiểu Mỹ và xác nhận địa điểm', invited && has('meet'), 'home'),
        step('Chọn bàn tại quán nước', met || !!(d.meeting && g.at === 'tea' && g.teaTable), 'tea'),
        step('Thanh toán trong buổi hẹn', met, 'tea'));
      if (invited && !has('meet')) quiz = 'meet';
      if (d.tea && !invited) note = 'Hôm nay đã uống ở quán. Hẹn Tiểu Mỹ vào ngày mai nhé.';
      break;
    }
    case 6:
      tasks.push(step('Nghe khách gọi món trong ca cà phê', has('error') || has('tea') || atCounter(g), 'cafe'),
        step('Tìm lỗi trên phiếu của Thanh Nguyệt', has('error'), 'cafe'),
        step('Sửa và xác nhận phiếu', has('confirm'), 'cafe'));
      if (!has('confirm')) {
        if (atCounter(g)) quiz = !has('error') ? 'error' : !has('ice') ? 'ice' : 'confirm';
        else note = schedule(g).label + ' · Gặp Thanh Nguyệt tại quầy trong ca.';
      }
      break;
    case 7:
      tasks.push(step('Gặp An Na ở quầy tiết kiệm gần nhà', has('bank'), 'bankDesk'),
        step('Chọn giao dịch gửi tiền', has('deposit')),
        step('Tích đủ ¥500 trong quỹ', g.fund >= 5000 || b.stage > 0, 'home'));
      if (has('bank') && !has('deposit')) quiz = 'deposit';
      note = b.stage ? 'Đã dùng vốn để mở quán.' : 'Quỹ ' + money(g.fund) + ' · Giữ dự phòng ' + money(g.reserve) + '.';
      break;
    case 8:
      tasks.push(step('Thi lên Barista cao cấp C4', g.career >= 4, 'cafe'),
        step('Thi lên quản lý C5', g.career >= 5, 'cafe'),
        step('Hoàn thành một ca quản lý', g.managed || g.career === 6, 'cafe'));
      break;
    case 9:
      tasks.push(step('Ký hợp đồng thuê mặt bằng', b.stage >= 1, 'store'),
        step('Trang trí, sắm thiết bị và nhập hàng', b.stage >= 4, 'store'),
        step('Chọn món chủ đạo và tuyển người', b.stage >= 6, 'store'));
      note = b.stage ? 'Đã chuẩn bị ' + Math.min(b.stage, 6) + '/6 bước · Quỹ ' + money(g.fund)
        : g.rep < 60 ? 'Còn thiếu ' + (60 - g.rep) + ' uy tín. Tiếp tục nhận ca tại quán cà phê.'
        : total(g.wallet) < g.reserve ? 'Cần đủ ' + money(g.reserve) + ' dự phòng trong ví.'
        : g.fund < 100000 ? 'Còn thiếu ' + money(100000 - g.fund) + ' trong quỹ. Về nhà gửi tiết kiệm.'
        : 'Đã đủ vốn, có thể thuê mặt bằng.';
      if (!b.stage && (g.rep < 60 || g.fund < 100000)) tasks[0].target = g.rep < 60 ? 'cafe' : 'home';
      break;
    case 10:
      tasks.push(step('Khai trương và mời bà ngồi', has('welcome'), 'store'),
        step('Mở bán món chủ đạo', b.revenue > 0, 'store'),
        step('Tính lãi của đơn đầu tiên', has('profit')));
      if (b.stage >= 7 && !has('welcome')) quiz = 'welcome';
      else if (has('welcome') && b.revenue > 0 && !has('profit')) quiz = 'profit';
      if (b.revenue) note = 'Hóa đơn đầu tiên · ' + b.menu + ' · ' + b.staff;
      break;
  }
  const next = tasks.find(t => !t.done);
  // Preparation can start at 32 so rent and furnishing count for chapter 9.
  const requiredLevel = g.dodoMissions50?.version === 2 && !g.dodoMissions50.floor
    ? (id === 9 ? 32 : chapterMissions[id - 1]) : id;
  const status = claimed === pages.length ? 'complete' : s?.active ? next ? 'active' : 'ready'
    : level(g) >= requiredLevel ? 'available' : 'locked';
  const remaining = Math.max(0, levelsFor(g)[requiredLevel - 1] - g.xp);
  const person = id === 1 || id === 4 ? conversations[id] : undefined;
  const venue = storyVenues[id];
  const conversation = person && person.key === next?.target && !has(person.question) ? person : undefined;
  const lessonAt = status === 'active' && !quiz && !conversation && venue && !has(venue) && next?.target
    ? townVisitors.get(next.target) : undefined;
  return { id, requiredLevel, page: pages[id - 1], claimed, status, tasks, next, remaining, note, venue, conversation, lessonAt,
    quiz: status === 'active' ? quiz : undefined, found: tasks.filter(t => t.done).length };
}
export type StoryView = ReturnType<typeof storyView>;

function mark(s: Progress, key: string) {
  if (s.marks.includes(key)) return false;
  s.marks.push(key);
  return true;
}

// Only the current map objective can be triggered by a resident, item or door.
export function storyFind(g: Game, key: string) {
  const s = g.dodoStory;
  if (!s?.active || g.report || g.bill || g.queue.length) return false;
  const view = storyView(g);
  if (view.quiz) return false;
  const target = view.next?.target;
  if (view.conversation && target) {
    const original = townVisitors.get(target)?.resident;
    if (key === 'dodo:find:neighbors:' + target || (original && key === 'dodo:find:neighbors:' + original))
      return mark(s, view.conversation.name);
  }
  if (view.id !== 1) return false;
  if (target === 'home' && g.at === 'home' && key === 'dodo:find:items:冰箱') return mark(s, 'fridge');
  return target === 'cafe' && key === 'dodo:find:places:cafe' && mark(s, 'cafe');
}

// Observe committed game actions. Viewing a menu or leaving a cash tray never counts as payment.
export function updateStory(before: Game, g: Game, key: string) {
  const s = g.dodoStory;
  if (s && before.business.stage < 7 && g.business.stage === 7) s.openingDay = g.day;
  if (!s?.active) return;
  const id = s.claimed + 1;
  const venue = storyVenues[id];
  if (venue && !s.marks.includes(venue) && visitXp(g, venue)) mark(s, venue);
  switch (id) {
    case 1:
      if (s.marks.includes('fridge') && before.at !== g.at && g.at === 'cafe') mark(s, 'cafe');
      break;
    case 3:
      if (!s.receipt && before.marketTask === 'fruit' && before.bill?.purpose === 'groceries' &&
          !before.today.shopping && g.today.shopping) {
        const receipt = Object.fromEntries(Object.entries(before.cart).filter(([k]) => fruitNames.includes(k)));
        if (validReceipt(receipt)) s.receipt = receipt;
      }
      if (s.receipt && key.startsWith('stow:')) {
        for (const [name, count] of Object.entries(s.receipt))
          if ((g.fridge[name] ?? 0) - (before.fridge[name] ?? 0) >= count) mark(s, name);
      }
      break;
    case 4:
      if (key === 'cafe:bike') mark(s, 'bike');
      break;
    case 5:
      if (before.today.meeting && before.bill?.purpose === 'tea' && g.metDay === g.day && !g.today.meeting)
        mark(s, 'date');
      if (before.day !== g.day && !s.marks.includes('date')) {
        s.marks = [];
        s.mistakes = 0;
        delete s.recall;
      }
      break;
  }
}

export function storyAction(g: Game, key: string) {
  if (g.report || g.bill || g.route || g.queue.length) return false;
  const parts = key.split(':');
  const [, , action, id, x, y] = parts;
  const view = storyView(g);
  if (parts.length !== 6 || id !== String(view.id)) return false;
  const s = g.dodoStory;
  if (action === 'answer') {
    if (!s || !view.quiz || x !== view.quiz) return false;
    const q = questions[view.quiz];
    if (s.recall) {
      if (y !== recallKey(q.prompt)) return false;
      delete s.recall;
      return true;
    }
    const index = q.choices.findIndex(c => c.text === y);
    if (index < 0) return false;
    if (q.correct !== null && index !== q.correct) {
      s.mistakes++;
      s.recall = true;
      return true;
    }
    if (view.quiz === 'flower') s.flower = y;
    mark(s, view.quiz);
    s.mistakes = 0;
    return true;
  }
  const point = { x: Number(x), y: Number(y) };
  if (!nearDodo(point) || !cityArea.onPath(point)) return false;
  if (action === 'accept' && view.status === 'available') {
    g.dodoStory = { ...s, claimed: view.claimed, active: true, marks: [], mistakes: 0 };
    return true;
  }
  if (action !== 'claim' || view.status !== 'ready' || !s) return false;
  s.claimed++;
  s.active = false;
  s.marks = [];
  delete s.receipt;
  g.xp += view.page.xp;
  g.today.xp += view.page.xp;
  receive(g, 'Dodo · ' + view.page.title, view.page.coins);
  return true;
}
