import { word } from '../life/model';

function page(title: string, xp: number, yuan: number, scene: string | { site: string }, speaker: string,
  line: string, intro: string, memory: string) {
  return { title, xp, coins: yuan * 10, image: typeof scene === 'string' ? '/game/' + scene + '.webp' : undefined,
    site: typeof scene === 'string' ? undefined : scene.site,
    speaker, line: word(line), intro, memory };
}

export const pages = [
  page('Lời hứa trước cửa quán', 200, 10, { site: 'home' }, 'Bà Lâm',
    '我刚买了新鲜的菜。|Bà vừa mua rau tươi.',
    'Bà Lâm đang xách một túi rau về nhà. Chào bà và giúp bà tìm chỗ cất rau nhé!',
    '“Bà thích ngồi cạnh cửa sổ lắm.” Tiểu Tuyết hứa sẽ dành cho bà một bàn khi mở quán.'),
  page('Chiếc tạp dề đầu tiên', 350, 15, 'cafe-hall', 'Khách gọi món',
    '我要拿铁。|Cho tôi một ly latte.',
    'Quán cà phê đang tuyển người. Học 5 món mới ở nhà hoặc tại quầy trước khi nhận ca. Nghe kỹ từng đơn nhé!',
    'Đồng lương đầu tiên! Tiểu Tuyết gấp chiếc tạp dề, bỏ vào túi cùng tờ ghi chú cách xin lỗi khách.'),
  page('Giỏ quả cho hai bà cháu', 500, 20, 'market-fresh', 'Bà Lâm',
    '请帮我买水果。|Cháu mua trái cây giúp bà nhé.',
    'Bà muốn làm đĩa trái cây. Lập danh sách ở nhà hoặc siêu thị, rồi nghe bà dặn từng món.',
    'Giỏ đã trống, tủ lạnh đã đầy. Bà Lâm giữ lại phần quả ngọt nhất cho Tiểu Tuyết.'),
  page('Bông hoa bên cửa sổ', 700, 25, { site: 'florist' }, 'Tiểu Lan',
    '这束花送给谁？|Bạn tặng bó hoa này cho ai?',
    'Đạp xe tới quán cà phê rồi gặp Tiểu Lan ở tiệm hoa trên phố DoDo. Cô ấy có ba loại hoa cho chiếc bàn của bà.',
    'Tiểu Lan ép một bông hoa vào sổ. Ngày khai trương, bình hoa này sẽ ở trên bàn số một.'),
  page('Cuộc hẹn với Tiểu Mỹ', 1000, 30, 'tea-shop', 'Tiểu Mỹ',
    '我们在哪儿见？|Chúng mình gặp nhau ở đâu?',
    'Dùng điện thoại ở nhà để hẹn Tiểu Mỹ. Hai bạn sẽ cùng thiết kế thiệp mời bà Lâm.',
    'Tiểu Mỹ vẽ một khung cửa sổ lên thiệp mời. Chỉ còn ngày khai trương là đang để trống.'),
  page('Ít đá hay không đá?', 1500, 40, 'cafe-hall', 'Thanh Nguyệt',
    '我要一杯奶茶，五分糖，少冰。|Cho tôi một ly trà sữa, 50% đường, ít đá.',
    'Trong ca ở quán cà phê, hãy nghe khách gọi món rồi giúp Thanh Nguyệt sửa phiếu tại quầy.',
    'Thanh Nguyệt đóng dấu vào trang công thức. Ít đá là 少冰, còn bỏ hết đá là 去冰.'),
  page('Khoản vốn đầu tiên', 2000, 50, { site: 'bank' }, 'Tiểu Tuyết',
    '我想存钱。|Tôi muốn gửi tiền.',
    'An Na mở quầy tiết kiệm lưu động gần nhà. Học cách gửi tiền rồi về nhà dùng “Gửi tiết kiệm” để tích vốn.',
    'Đã dành dụm được ¥500 đầu tiên. Tiểu Tuyết viết mục tiêu ¥10.000 lên trang kế tiếp.'),
  page('Ca trực của quản lý', 3000, 100, 'cafe-hall', 'Quản lý Vương',
    '今天你来当店长。|Hôm nay em làm quản lý nhé.',
    'Thi thăng chức tại quầy cà phê. Hoàn thành một ca quản lý để chứng minh bạn đã sẵn sàng tự mở quán.',
    'Quản lý Vương trao chiếc bảng tên 店长. Từ nay Tiểu Tuyết có thể tự điều hành một ca.'),
  page('Chìa khóa quán nhỏ', 4500, 150, { site: 'store' }, 'Tiểu Tuyết',
    '我要租这家店。|Tôi muốn thuê cửa hàng này.',
    'Đi xem mặt bằng, sắm đồ rồi chọn món và nhân viên. Có thể đợi tới cấp 10 mới khai trương để tiếp tục nhận ca.',
    'Cầm chiếc chìa khóa trong tay, Tiểu Tuyết kê chiếc bàn đầu tiên sát cửa sổ.'),
  page('Bàn số một', 0, 200, 'cafe-hall', 'Tiểu Tuyết',
    '林奶奶，我给您留了靠窗的座位。|Bà Lâm ơi, cháu đã giữ cho bà chỗ ngồi cạnh cửa sổ.',
    'Tiểu Mỹ đã điền ngày lên thiệp. Mở cửa đón bà Lâm, phục vụ món chủ đạo rồi tính lãi của đơn hàng đầu tiên.',
    '“Cháu vẫn nhớ à!” Bên cạnh lời hứa hôm ấy giờ là bức ảnh hai bà cháu ngồi bên cửa sổ.'),
];

function question(prompt: string, task: string, options: string[], correct: number | null, hint: string) {
  return { prompt: word(prompt), task, choices: options.map(word), correct, hint };
}
export const questions = {
  greet: question('早上好！|Chào buổi sáng!', 'Đáp lời bà Lâm vào buổi sáng.',
    ['晚安！|Chúc ngủ ngon!', '早上好！|Chào buổi sáng!', '再见！|Tạm biệt!'], 1, 'Buổi sáng là 早上.'),
  gift: question('这束花送给谁？|Bạn tặng bó hoa này cho ai?', 'Nói với Tiểu Lan bạn dành hoa cho ai.',
    ['送给林奶奶。|Tặng bà Lâm.', '送给小美。|Tặng Tiểu Mỹ.'], 0, 'Bà Lâm là 林奶奶.'),
  flower: question('你喜欢哪种花？|Bạn thích loài hoa nào?', 'Chọn hoa cho bàn số một. Loài nào cũng được.',
    ['向日葵|Hướng dương', '玫瑰花|Hoa hồng', '百合花|Hoa ly'], null, ''),
  meet: question('我们在哪儿见？|Chúng mình gặp nhau ở đâu?', 'Xác nhận điểm hẹn với Tiểu Mỹ.',
    ['图书馆见！|Hẹn ở thư viện!', '饮品店见！|Hẹn ở quán nước!', '银行见！|Hẹn ở ngân hàng!'], 1, 'Quán nước là 饮品店.'),
  error: question('我要一杯奶茶，五分糖，少冰。|Một ly trà sữa, 50% đường, ít đá.',
    'Đâu là phần ghi sai trên phiếu?', ['奶茶|Trà sữa', '五分糖|50% đường', '去冰|Không đá'], 2,
    '去冰 là bỏ hết đá. Khách vẫn muốn một ít đá.'),
  ice: question('我要一杯奶茶，五分糖，少冰。|Một ly trà sữa, 50% đường, ít đá.',
    'Thay 去冰 bằng yêu cầu đúng.', ['少冰|Ít đá', '正常冰|Đá thường', '多冰|Nhiều đá'], 0,
    'Nghe lại hai chữ cuối. 少 nghĩa là ít.'),
  confirm: question('奶茶，五分糖，少冰。|Trà sữa, 50% đường, ít đá.', 'Đọc lại phiếu đã sửa.',
    ['确认订单|Xác nhận đơn'], 0, ''),
  deposit: question('您要办什么业务？|Bạn muốn thực hiện giao dịch gì?', 'Chọn giao dịch để dành tiền mở quán.',
    ['取钱|Rút tiền', '换钱|Đổi tiền', '存钱|Gửi tiền'], 2, '存钱 là gửi tiền, 取钱 là rút tiền.'),
  welcome: question('我可以坐这儿吗？|Bà có thể ngồi đây chứ?', 'Mời bà Lâm ngồi vào bàn bên cửa sổ.',
    ['请结账。|Mời thanh toán.', '林奶奶，请坐！|Bà Lâm ơi, mời bà ngồi!'], 1, '请坐 nghĩa là mời ngồi.'),
  profit: question('赚了多少钱？|Lãi bao nhiêu?', 'Thu ¥35 · Lương ¥10 · Nguyên liệu ¥10',
    ['三十五元|¥35', '二十五元|¥25', '十五元|¥15'], 2, 'Lấy doanh thu trừ cả tiền lương lẫn giá vốn nguyên liệu.'),
};
export type QuestionId = keyof typeof questions;

export const memories: Partial<Record<number, QuestionId[]>> = {
  1: ['greet'], 4: ['gift', 'flower'], 5: ['meet'], 6: ['confirm'], 7: ['deposit'], 10: ['welcome', 'profit'],
};
export const promise = word('林奶奶，我给您留个靠窗的座位！|Bà Lâm ơi, cháu sẽ dành cho bà một chỗ cạnh cửa sổ!');
export const thanks = word('你还记得！|Cháu vẫn nhớ à!');
