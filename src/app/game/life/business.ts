import { clamp, level, money, type Game } from './model';
import { spending } from './payment';
import { change, receive, record, total } from './wallet';

export function invest(g: Game, amount: number) {
  if (amount <= 0 || !Number.isSafeInteger(amount) || spending(g) < amount || level(g) < 7) return;
  g.wallet = change(total(g.wallet) - amount);
  g.fund += amount;
  record(g, 'Chuyển vào quỹ', -amount);
  g.feedback = '存款 · Đã gửi ' + money(amount);
}
export function gate(g: Game) {
  const state = g.dodoMissions50;
  if (state?.version === 2 && !state.floor && g.business.stage < 7) {
    const required = [32, 33, 33, 34, 34, 34, 35][g.business.stage];
    if (!state.completed.includes(required) && state.active?.id !== required) return 'Nhận nhiệm vụ ' + required + ' trước';
  }
  if (level(g) < 9) return 'Cần cấp 9';
  if (g.career < 5) return 'Cần chức quản lý C5';
  if (!g.managed) return 'Hoàn thành ca quản lý';
  if (g.rep < 60) return 'Cần 60 uy tín';
  if (total(g.wallet) < g.reserve) return 'Cần đủ tiền dự phòng';
  if (!g.business.stage && g.fund < 100000) return 'Cần quỹ ¥10.000';
  return '';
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
  ['Chọn đồ uống chủ đạo', 0, '主打饮品是什么？|Món chủ đạo là gì?', '拿铁|Latte',
    ['美式咖啡|Americano', '卡布奇诺|Cappuccino', '摩卡|Mocha']],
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
export function launchStep(g: Game, a: string) {
  const b = g.business,
    i = b.stage;
  if (g.at !== 'store' || gate(g) || !launch[i] || g.fund < launch[i][1]) return;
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
