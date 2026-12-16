import { addTime, clamp, level, money, pick, step, word, type Game, type Step } from './model';
import { counterOrder, guestCount } from './counter';
import { receive } from './wallet';

export const jobs = [
  '实习生|Thực tập sinh',
  '店员|Nhân viên',
  '咖啡师|Barista',
  '高级咖啡师|Barista cao cấp',
  '店长|Quản lý',
  '老板|Chủ quán',
];
export const wages = [1000, 1500, 2200, 3000, 4500, 0];
export const drinks = [
  '拿铁|Latte',
  '美式咖啡|Americano',
  '卡布奇诺|Cappuccino',
  '摩卡|Mocha',
  '柠檬茶|Trà chanh',
  '奶茶|Trà sữa',
  '橙汁|Nước cam',
  '热巧克力|Ca cao nóng',
];
const recipes = [
  ['倒牛奶|Rót sữa', '加浓缩咖啡|Thêm espresso'],
  ['加水|Thêm nước', '加浓缩咖啡|Thêm espresso'],
  ['加浓缩咖啡|Thêm espresso', '加奶泡|Thêm bọt sữa'],
  ['加浓缩咖啡|Thêm espresso', '加巧克力|Thêm sô cô la', '倒牛奶|Rót sữa'],
  ['倒茶|Rót trà', '加柠檬|Thêm chanh'],
  ['倒茶|Rót trà', '倒牛奶|Rót sữa'],
  ['切橙子|Cắt cam', '榨汁|Ép nước'],
  ['倒热牛奶|Rót sữa nóng', '加巧克力|Thêm sô cô la'],
];
const manager: Partial<Step> = { room: 'cafe', art: 'work', speaker: '王店长', type: 'talk' };
const chores = [
  '穿围裙|Đeo tạp dề',
  '擦桌子|Lau bàn',
  '洗杯子|Rửa cốc',
  '补纸巾|Bổ sung khăn giấy',
  '检查咖啡机|Kiểm tra máy',
  '开门营业|Mở cửa bán hàng',
];
export function sequence(name: string, steps: string[], opts: Partial<Step>) {
  return steps.map((task, i) => {
    const a = word(task);
    return step(
      name + i,
      '第' + (i + 1) + '步，' + a.text + '。|Bước ' + (i + 1) + ' · ' + a.vi,
      task,
      [...steps.slice(i + 1), ...steps.slice(0, i), '加盐|Thêm muối', '倒水|Rót nước', '关火|Tắt bếp']
        .filter((t) => t !== task)
        .slice(0, 3),
      { ...opts, type: 'sequence', clue: steps.map((t) => word(t).vi).join(' → ') },
    );
  });
}
export function brew(i: number, cold: boolean, sweet: boolean) {
  return sequence(
    'brew' + i + '-',
    [
      '拿杯子|Lấy cốc',
      ...(cold ? ['加冰块|Thêm đá'] : []),
      ...recipes[i],
      ...(sweet ? ['加糖浆|Thêm siro'] : []),
      '递给客人|Đưa cho khách',
    ],
    { ...manager, art: 'cook', speaker: '小李' },
  );
}
export const shiftTime = 570;

export function shift(g: Game) {
  if (g.at !== 'cafe' || g.today.paid || g.career === 6 || level(g) < 2 || g.queue.length) return;
  const d = g.today,
    c = g.career;
  g.time = Math.max(shiftTime, g.time);
  d.shiftStart = d.correct;
  d.shiftFirst = d.first;
  g.queue.push(
    step(
      'greet',
      g.time < 720 ? '早上好！|Chào buổi sáng!' : '你好！|Xin chào!',
      g.time < 720 ? '店长，早上好！|Chào quản lý buổi sáng!' : '店长，您好！|Xin chào quản lý!',
      ['晚安！|Ngủ ngon!', '明天见！|Hẹn ngày mai!'],
      manager,
    ),
  );
  if (g.time > shiftTime) {
    const minutes = g.time - shiftTime;
    const penalty = Math.min(g.xp, 150, 25 * Math.ceil(minutes / 15));
    g.xp -= penalty;
    d.xp -= penalty;
    d.lostXp = penalty;
    g.feedback = 'Vào ca trễ ' + minutes + ' phút · −' + penalty + ' XP';
    d.incidents.push(g.feedback);
    g.queue.push(
      step(
        'late',
        '你怎么迟到了？|Sao bạn đến trễ?',
        '对不起，我来晚了。|Xin lỗi, tôi tới muộn.',
        ['请坐。|Mời ngồi.', '我不饿。|Tôi không đói.'],
        manager,
      ),
    );
  }
  const tasks = [chores[0], chores[1], chores[2], chores[3 + pick(g, 2)], chores[5]];
  for (const t of tasks)
    g.queue.push(
      step(
        'prep-' + t,
        '请' + word(t).text + '。|Hãy ' + word(t).vi.toLowerCase() + '.',
        t,
        chores.filter((a) => a !== t).slice(0, 3),
        { ...manager, type: 'action' },
      ),
    );
  d.service.guests = guestCount(g);
  g.queue.push(...counterOrder(g));
  if (c >= 4) {
    const incident = [
      ['纸杯用完了。|Hết cốc giấy rồi.', '我去拿纸杯。|Tôi đi lấy cốc giấy.'],
      ['我的手机不见了。|Tôi mất điện thoại.', '我帮您找找。|Tôi tìm giúp anh.'],
      ['牛奶用完了。|Hết sữa rồi.', '请补充牛奶。|Hãy bổ sung sữa.'],
    ][pick(g, 3)];
    g.queue.push(
      step(
        'incident',
        incident[0],
        incident[1],
        ['不关我的事。|Không liên quan tới tôi.', '我先走了。|Tôi đi trước.'],
        { ...manager, speaker: '小李' },
      ),
    );
  }
  if (c >= 5)
    g.queue.push(
      step(
        'stock',
        '咖啡豆不够了。|Sắp hết hạt cà phê.',
        '进货|Nhập hàng',
        ['关门|Đóng cửa', '倒掉|Đổ đi'],
        manager,
      ),
      step(
        'manage',
        '今天谁负责收银？|Hôm nay ai thu ngân?',
        '小李负责收银。|Tiểu Lý thu ngân.',
        ['明天休息。|Mai nghỉ.', '一共五元。|Tổng 5 tệ.'],
        { ...manager, effect: 'manage' },
      ),
    );
  g.queue.push(
    step(
      'finish',
      '辛苦了，可以下班了。|Vất vả rồi, có thể tan ca.',
      '下班|Tan ca',
      ['上班|Vào ca', '迟到|Đến trễ'],
      { ...manager, effect: 'shift' },
    ),
  );
}
export function finishShift(g: Game) {
  const d = g.today;
  if (d.paid || g.career >= 6 || g.at !== 'cafe' || d.correct <= d.shiftStart) return;
  d.paid = true;
  const served = d.correct - d.shiftStart,
    accurate = d.first - d.shiftFirst;
  g.shifts++;
  g.served += served;
  g.accurate += accurate;
  const rate = accurate / served;
  const pay = wages[g.career - 1];
  receive(g, 'Ca ' + g.shifts, pay);
  g.rep = clamp(g.rep + (rate >= 0.7 ? 6 : 2));
  g.energy = clamp(g.energy - 30);
  g.fullness = clamp(g.fullness - 40);
  addTime(g, 420);
  g.friends['王店长'] = (g.friends['王店长'] || 0) + 2;
  const stats = d.service;
  g.feedback =
    '辛苦了！ Lương ' +
    money(pay) +
    ' · Tip ' +
    money(stats.tips) +
    ' · ' +
    stats.completed +
    ' khách · ' +
    stats.first +
    ' đơn đúng ngay · ' +
    stats.complaints +
    ' phàn nàn' +
    (d.lostXp ? ' · Trễ ca −' + d.lostXp + ' XP' : '');
  g.history.push('Ngày ' + g.day + ' · ' + g.feedback);
}

export function prepareDrink(g: Game, s: Step) {
  if (g.career < 3 || !s.drink) return;
  const { name, count, extras } = s.drink;
  const i = drinks.findIndex((t) => word(t).text === name);
  if (i < 0) return;
  const steps = ['拿杯子|Lấy cốc', ...recipes[i], ...extras, '递给客人|Đưa cho khách'];
  const brewSteps = sequence('brew-' + i + '-', steps, {
    ...manager,
    customer: s.customer,
    speaker: name + ' × ' + count,
    art: 'cook',
  });
  g.queue.unshift(...brewSteps);
}
