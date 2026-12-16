import { brew, drinks, jobs } from './career';
import { clamp, level, money, step, word, type Game, type Step } from './model';
import { spending } from './payment';
import { vocabularyQuiz } from './learning';
import { change, receive, record, total } from './wallet';

export const required = ['擦桌子', '洗杯子', '拿铁', '拿杯子', '进货'];
const exams = [
  ['客人来了。|Khách đến.', '欢迎光临！|Chào mừng quý khách!', '我下班了。|Tôi tan ca.'],
  ['拿铁里有什么？|Latte có gì?', '牛奶和浓缩咖啡|Sữa và espresso', '水和柠檬|Nước và chanh'],
  [
    '客人说咖啡太甜了。|Khách chê cà phê ngọt quá.',
    '我给您重做。|Tôi làm lại cho anh.',
    '请加糖。|Hãy thêm đường.',
  ],
  ['牛奶快用完了。|Sữa sắp hết.', '安排进货|Sắp xếp nhập hàng', '提前下班|Tan ca sớm'],
];
export function promotion(g: Game) {
  const i = g.career - 1;
  if (i >= 4) return 'Đã đạt cấp quản lý';
  const goals = [3, 5, 7, 8],
    xp = [750, 2200, 5500, 9000],
    shifts = [2, 4, 7, 10];
  const term = required[i];
  return level(g) < goals[i]
    ? 'Cần cấp ' + goals[i]
    : g.shifts < shifts[i]
      ? 'Cần ' + shifts[i] + ' ca'
      : g.work < xp[i]
        ? 'Cần ' + xp[i] + ' XP nghề'
        : g.rep < shifts[i] * 4
          ? 'Cần uy tín ' + shifts[i] * 4
          : !g.served || g.accurate / g.served < 0.65
            ? 'Cần đúng ngay 65%'
            : (g.words[term]?.stage || 0) < 2
              ? 'Cần nhớ ' + term + ' ở D2'
              : '';
}
export function exam(g: Game) {
  if (g.at !== 'cafe' || promotion(g) || g.today.exam || g.queue.length) return;
  const [p, a, b] = exams[g.career - 1];
  g.today.exam = true;
  g.today.startErrors = g.today.wrong;
  g.queue.push(
    ...vocabularyQuiz(g, true),
    step('exam-' + g.career, p, a, [b, '不知道。|Không biết.'], {
      room: 'cafe',
      art: 'work',
      type: 'talk',
      speaker: '王店长',
      effect: 'exam',
      xp: 150,
    }),
  );
}
export function promote(g: Game) {
  if (!g.today.exam || g.at !== 'cafe') return;
  if (g.today.wrong > g.today.startErrors || promotion(g)) {
    g.feedback = '明天再来！ Ngày mai thi lại nhé.';
    return;
  }
  g.career++;
  g.feedback = '恭喜！ Thăng chức · ' + word(jobs[g.career - 1]).vi;
  g.history.push('Ngày ' + g.day + ' · ' + g.feedback);
}
export function invest(g: Game, amount: number) {
  if (amount <= 0 || !Number.isSafeInteger(amount) || spending(g) < amount || level(g) < 7) return;
  g.wallet = change(total(g.wallet) - amount);
  g.fund += amount;
  record(g, 'Chuyển vào quỹ', -amount);
  g.feedback = '存款 · Đã gửi ' + money(amount);
}
export function gate(g: Game, city = false) {
  const term = !city && required.find((t) => (g.words[t]?.stage || 0) < 3);
  return level(g) < 9
    ? 'Cần cấp 9'
    : g.career < 5
      ? 'Cần chức quản lý C5'
      : !g.managed
        ? 'Hoàn thành ca quản lý'
        : g.rep < 60
          ? 'Cần 60 uy tín'
          : term
            ? 'Cần nhớ ' + term + ' ở D3'
            : total(g.wallet) < g.reserve
              ? 'Cần đủ tiền dự phòng'
              : !g.business.stage && g.fund < 100000
                ? 'Cần quỹ ¥10.000'
                : '';
}
const launch: [string, number, string, string, string[]][] = [
  [
    'Thuê mặt bằng',
    40000,
    '店铺租金是四千元。|Tiền thuê là ¥4.000.',
    '我要租这家店。|Tôi muốn thuê cửa hàng.',
    ['我想买菜。|Tôi muốn mua rau.', '请结账。|Tính tiền.'],
  ],
  [
    'Trang trí',
    10000,
    '喜欢什么风格？|Bạn thích phong cách nào?',
    '暖色|Tông ấm',
    ['绿色|Xanh lá', '粉色|Hồng'],
  ],
  [
    'Bàn ghế và thiết bị',
    20000,
    '开咖啡店需要什么？|Mở quán cần gì?',
    '咖啡机和桌椅|Máy pha, bàn ghế',
    ['电视和床|Tivi và giường', '自行车|Xe đạp'],
  ],
  [
    'Nhập 10 phần',
    1000,
    '准备十份原料。|Chuẩn bị nguyên liệu cho mười phần.',
    '进货|Nhập hàng',
    ['关门|Đóng cửa', '打折|Giảm giá'],
  ],
  ['Chọn đồ uống chủ đạo', 0, '主打饮品是什么？|Món chủ đạo là gì?', drinks[0], drinks.slice(1, 4)],
  ['Tuyển nhân viên', 0, '你想招聘谁？|Bạn muốn tuyển ai?', '小李|Tiểu Lý', ['小美|Tiểu Mỹ']],
  [
    'Khai trương',
    0,
    '准备好了吗？|Sẵn sàng chưa?',
    '正式开业|Chính thức mở cửa',
    ['明天关门|Mai đóng cửa', '辞职|Thôi việc'],
  ],
];
export const nextProject = (g: Game) => launch[g.business.stage];
const owner: Partial<Step> = { room: 'store', art: 'work', type: 'talk', speaker: '刘老板' };
export function startup(g: Game) {
  const i = g.business.stage;
  if (g.at !== 'store' || gate(g) || !launch[i] || g.queue.length) return;
  const [, price, p, a, others] = launch[i];
  if (g.fund < price) return;
  g.queue.push(
    step('start' + i, p, a, others, {
      ...owner,
      free: [1, 4, 5].includes(i),
      effect: 'startup',
      value: String(i),
    }),
  );
}
export function launchStep(g: Game, s: Step, a: string, city = false) {
  const b = g.business,
    i = b.stage;
  if (g.at !== 'store' || gate(g, city) || !launch[i] || i !== Number(s.value) || g.fund < launch[i][1]) return;
  g.fund -= launch[i][1];
  b.costs += launch[i][1];
  if (i === 1) b.design = a;
  if (i === 3) b.stock += 10;
  if (i === 4) b.menu = a;
  if (i === 5) b.staff = a;
  b.stage++;
  g.history.push('Ngày ' + g.day + ' · ' + launch[i][0] + ' · ' + money(launch[i][1]));
  if (i === 6) {
    g.career = 6;
    g.feedback = '开业大吉！ Chúc khai trương hồng phát!';
  }
}
export function operate(g: Game) {
  const b = g.business;
  if (g.at !== 'store' || g.career !== 6 || b.stage !== 7 || g.today.sale || g.queue.length || level(g) < 10)
    return;
  if (!b.stock) {
    if (g.fund >= 1000)
      g.queue.push(
        step('restock', '库存不足。|Hết hàng.', '进货|Nhập hàng', ['打折|Giảm giá', '发工资|Trả lương'], {
          ...owner,
          effect: 'restock',
        }),
      );
    return;
  }
  const i = drinks.findIndex((t) => word(t).text === b.menu);
  g.queue.push(
    step(
      'assign',
      '谁负责收银？|Ai phụ trách thu ngân?',
      b.staff + '|Nhân viên đã tuyển',
      ['顾客|Khách hàng', '房东|Chủ nhà'],
      owner,
    ),
    step(
      'customer',
      '我要一杯' + b.menu + '。|Cho tôi một ly ' + word(drinks[i]).vi + '.',
      drinks[i],
      drinks.filter((_, j) => i !== j).slice(0, 3),
      { ...owner, speaker: '林先生' },
    ),
    ...brew(i, false, false).map((s) => ({ ...s, room: 'store' as const, speaker: b.staff })),
    step(
      'salary',
      '营业额三十五元，工资十元。|Thu ¥35, trả ¥10 tiền công.',
      '发工资|Trả lương',
      ['关门|Đóng cửa', '退租|Trả mặt bằng'],
      { ...owner, effect: 'sale' },
    ),
  );
}
export function sale(g: Game) {
  const b = g.business;
  if (g.career !== 6 || g.at !== 'store' || b.stock <= 0 || g.today.sale || level(g) < 10) return;
  b.stock--;
  g.today.sale = true;
  b.revenue += 350;
  b.costs += 100;
  receive(g, 'Bán ' + b.menu, 350, 100);
  g.wallet = change(total(g.wallet) - 100);
  record(g, 'Trả lương ' + b.staff, -100);
  g.rep = clamp(g.rep + 1);
  g.feedback = '谢谢惠顾！ Thu ¥35 · lương ¥10 · giá vốn ¥10 · lãi ¥15';
}
