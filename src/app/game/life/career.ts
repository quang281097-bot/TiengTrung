import { addTime, clamp, level, money, pick, step, word, type Game, type Step } from './model';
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
export function shift(g: Game) {
  if (g.at !== 'cafe' || g.today.paid || g.career === 6 || level(g) < 2 || g.queue.length) return;
  const d = g.today,
    c = g.career;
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
  if (g.time > 570)
    g.queue.push(
      step(
        'late',
        '你怎么迟到了？|Sao bạn đến trễ?',
        '对不起，我来晚了。|Xin lỗi, tôi tới muộn.',
        ['请坐。|Mời ngồi.', '我不饿。|Tôi không đói.'],
        manager,
      ),
    );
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
  if (c >= 2) {
    const i = c === 2 ? 0 : pick(g, drinks.length),
      cold = i !== 7 && i !== 2,
      sweet = i !== 6 && i !== 7;
    const count = c >= 4 ? 2 : 1;
    const drink = word(drinks[i]);
    g.today.servedDrink = drink.text;
    const order =
      '我要' +
      (count === 1 ? '一' : '两') +
      '杯' +
      (cold ? '冰' : '热') +
      drink.text +
      (sweet ? '，少糖' : '，不加糖') +
      '。|Tôi muốn ' +
      count +
      ' cốc ' +
      drink.vi +
      ' ' +
      (cold ? 'lạnh' : 'nóng') +
      (sweet ? ', ít đường.' : ', không đường.');
    const opts: Partial<Step> = { ...manager, speaker: '林先生', type: 'order', clue: word(order).vi };
    g.queue.push(
      step(
        'welcome',
        '你好！|Chào bạn!',
        '欢迎光临！|Chào mừng quý khách!',
        ['再见！|Tạm biệt!', '我下班了。|Tôi tan ca rồi.'],
        { ...opts, type: 'talk' },
      ),
      step('order', order, drinks[i], drinks.filter((t) => t !== drinks[i]).slice(0, 3), opts),
      step('ice', order, cold ? '冰的|Lạnh' : '热的|Nóng', [cold ? '热的|Nóng' : '冰的|Lạnh'], opts),
      step(
        'sugar',
        order,
        sweet ? '少糖|Ít đường' : '无糖|Không đường',
        [sweet ? '无糖|Không đường' : '少糖|Ít đường', '全糖|Đủ đường'],
        opts,
      ),
      step(
        'cups',
        order,
        count === 1 ? '一杯|Một cốc' : '两杯|Hai cốc',
        [count === 1 ? '两杯|Hai cốc' : '一杯|Một cốc', '三杯|Ba cốc'],
        { ...opts, type: 'quantity' },
      ),
    );
    if (c >= 3) {
      for (let cup = 1; cup <= count; cup++)
        g.queue.push(
          ...brew(i, cold, sweet).map((s) => ({
            ...s,
            id: s.id + '-' + cup,
            speaker: '小李 · ' + drink.text + ' ' + cup + '/' + count,
          })),
        );
      g.queue.push(
        step(
          'serve',
          '这是我的吗？|Đồ của tôi phải không?',
          '这是您的' + drink.text + '。|Đây là ' + drink.vi + ' của anh.',
          ['请明天来。|Mai hãy đến.', '我不喝。|Tôi không uống.'],
          opts,
        ),
        step(
          'total',
          '一份二十八元，一份十六元，一份十八元。一共多少钱？|Đơn tiếp theo gồm ¥28 + ¥16 + ¥18. Tổng bao nhiêu?',
          '六十二元|¥62',
          ['六十元|¥60', '五十二元|¥52', '七十二元|¥72'],
          { ...opts, type: 'pay' },
        ),
        step(
          'till',
          '一共六十二元，给你一百元。|Tổng ¥62. Khách đưa ¥100. Lấy tiền thối từ két của quán.',
          '找钱|Trả lại tiền',
          [],
          { ...opts, type: 'pay', effect: 'till', clue: 'Chọn ¥20 + ¥10 + ¥5 và 3 tờ ¥1.' },
        ),
        step(
          'refund',
          '给你一百元。|Khách đưa ¥100. Cần trả lại bao nhiêu cho đơn ¥62?',
          '找您三十八元。|Trả lại anh ¥38.',
          ['找您三十元。|Trả ¥30.', '找您四十八元。|Trả ¥48.'],
          { ...opts, type: 'pay' },
        ),
      );
    }
  }
  if (c >= 4) {
    const incident = [
      ['我点的不是这个。|Tôi không gọi món này.', '对不起，我给您重做。|Xin lỗi, tôi sẽ làm lại.'],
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
  const rate = accurate / served,
    tip = rate >= 0.9 ? 200 : rate >= 0.7 ? 100 : 0;
  const pay = wages[g.career - 1] + tip;
  receive(g, 'Ca ' + g.shifts, pay);
  g.rep = clamp(g.rep + (rate >= 0.7 ? 6 : 2));
  g.energy = clamp(g.energy - 30);
  g.fullness = clamp(g.fullness - 40);
  addTime(g, 420);
  g.friends['王店长'] = (g.friends['王店长'] || 0) + 2;
  g.feedback =
    '辛苦了！ Lương ' +
    money(pay - tip) +
    ' · thưởng ' +
    money(tip) +
    ' · đúng ngay ' +
    accurate +
    '/' +
    served;
  g.history.push('Ngày ' + g.day + ' · ' + g.feedback);
}
