import { word } from '../life/model';
import { distance, type Point } from '../life/walkMap';
import { doors } from './districts';

// Keep the legacy x as an ID, independent of screen positions and map size.
// Keep the original 8 and the first expansion's 26 in their saved order.
type ResidentRow = [x: number, y: number, tile: number, name: string, ...lines: [string, string, string]];
const residents: ResidentRow[] = [
  [389, 307, 3, '林奶奶|Bà Lâm', '早上好！|Chào buổi sáng!', '我刚买了新鲜的菜。|Bà vừa mua rau tươi.', '有空来我家吃饭吧！|Rảnh thì sang nhà bà ăn cơm nhé!'],
  [633, 302, 2, '小周|Tiểu Châu', '超市在这儿。|Siêu thị ở đây.', '今天苹果打折。|Hôm nay táo được giảm giá.', '需要购物袋吗？|Bạn cần túi đựng hàng không?'],
  [1155, 308, 5, '方姐|Chị Phương', '你想喝什么？|Bạn muốn uống gì?', '我要一杯柠檬茶。|Chị muốn một ly trà chanh.', '少放点糖，谢谢。|Cho ít đường thôi, cảm ơn.'],
  [182, 589, 6, '阿杰|A Kiệt', '我在等公交车。|Tôi đang đợi xe buýt.', '这辆车到学校吗？|Xe này có đến trường không?', '下一站我就下车。|Tôi xuống ở trạm kế tiếp.'],
  [797, 555, 4, '陈师傅|Bác Trần', '这是喷泉。|Đây là đài phun nước.', '车站在喷泉左边。|Bến xe ở bên trái đài phun nước.', '过马路要看红绿灯。|Qua đường nhớ nhìn đèn tín hiệu.'],
  [1388, 595, 7, '可可|Khả Khả', '欢迎来喝咖啡！|Mời bạn ghé uống cà phê!', '要加牛奶吗？|Bạn có muốn thêm sữa không?', '您在这儿喝还是带走？|Bạn dùng ở đây hay mang đi?'],
  [606, 956, 8, '小敏|Tiểu Mẫn', '我们去公园吧！|Mình ra công viên nhé!', '我每天跑三公里。|Mỗi ngày mình chạy ba cây số.', '跑完步记得喝水。|Chạy xong nhớ uống nước nhé.'],
  [1180, 947, 1, '赵叔叔|Chú Triệu', '来吃碗面吧！|Ghé ăn một bát mì nhé!', '能吃辣吗？|Cháu ăn cay được không?', '今天有牛肉面。|Hôm nay có mì bò.'],

  [1906, 313, 9, '老吴|Bác Ngô', '面包刚出炉！|Bánh mì vừa ra lò đấy!', '尝尝这个牛角包吧！|Thử chiếc bánh sừng bò này đi!', '蛋糕要提前一天订。|Bánh kem cần đặt trước một ngày.'],
  [2180, 305, 10, '小文|Tiểu Văn', '你想买什么书？|Bạn muốn mua sách gì?', '词典在第二排。|Từ điển ở dãy thứ hai.', '这本小说很有意思。|Cuốn tiểu thuyết này rất thú vị.'],
  [2703, 307, 11, '小兰|Tiểu Lan', '花店就在前面。|Tiệm hoa ở ngay phía trước.', '这束花送给谁？|Bạn tặng bó hoa này cho ai?', '向日葵喜欢阳光。|Hoa hướng dương ưa nắng.'],
  [1917, 604, 12, '许阿姨|Dì Hứa', '试衣间在里面。|Phòng thử đồ ở bên trong.', '您穿多大码？|Bạn mặc cỡ nào?', '这条裙子很适合你。|Chiếc váy này rất hợp với bạn.'],
  [2431, 603, 13, '浩浩|Hạo Hạo', '电影快开始了。|Phim sắp bắt đầu rồi.', '我的座位在第五排。|Ghế của mình ở hàng thứ năm.', '一起吃爆米花吧！|Cùng ăn bỏng ngô nhé!'],
  [2709, 960, 14, '阿峰|A Phong', '我的手机没电了。|Điện thoại của tôi hết pin rồi.', '你带充电器了吗？|Bạn có mang bộ sạc không?', '这副耳机音质不错。|Tai nghe này có chất âm khá tốt.'],

  [379, 1337, 20, '小明|Tiểu Minh', '上课了！|Vào học thôi!', '我最喜欢体育课。|Tớ thích nhất giờ thể dục.', '放学后见！|Tan học gặp lại nhé!'],
  [625, 1330, 21, '刘爷爷|Ông Lưu', '图书馆里请保持安静。|Xin giữ yên lặng trong thư viện.', '你带借书证了吗？|Cháu có mang thẻ thư viện không?', '请下周来还书。|Tuần sau đến trả sách nhé.'],
  [1367, 1332, 22, '婷婷|Đình Đình', '你有铅笔吗？|Bạn có bút chì không?', '我忘了带橡皮。|Tớ quên mang tẩy.', '这个笔记本真漂亮！|Cuốn vở này đẹp quá!'],
  [171, 1628, 23, '何师傅|Chú Hà', '我去邮局寄信。|Tôi đến bưu điện gửi thư.', '请写清楚地址。|Vui lòng ghi rõ địa chỉ.', '包裹明天就到。|Ngày mai bưu kiện sẽ tới.'],
  [903, 1628, 24, '安娜|An Na', '银行几点关门？|Ngân hàng mấy giờ đóng cửa?', '请先取号。|Mời bạn lấy số trước.', '办理业务请带身份证。|Khi làm thủ tục hãy mang theo giấy tờ tùy thân.'],
  [657, 1984, 25, '豆豆|Đậu Đậu', '桥下有好多鱼！|Dưới cầu có rất nhiều cá!', '那条红鱼好大！|Con cá đỏ kia to quá!', '你看见小鸭子了吗？|Bạn thấy vịt con chưa?'],

  [1677, 1334, 32, '王大妈|Bác Vương', '包子真香！|Bánh bao thơm quá!', '肉包子卖完了。|Bánh bao thịt đã bán hết rồi.', '来两个菜包子怎么样？|Lấy hai chiếc bánh bao rau nhé?'],
  [2419, 1333, 33, '马老板|Ông chủ Mã', '欢迎来到老街！|Chào mừng đến phố cổ!', '您要住几晚？|Bạn muốn ở mấy đêm?', '楼上还有一间空房。|Trên lầu còn một phòng trống.'],
  [2933, 1336, 34, '清月|Thanh Nguyệt', '请喝茶。|Mời bạn uống trà.', '这是今年的新茶。|Đây là trà mới của năm nay.', '你喜欢绿茶还是红茶？|Bạn thích trà xanh hay hồng trà?'],
  [1898, 1626, 35, '阿绣|A Tú', '这是手工做的。|Món này làm bằng tay đấy.', '扇子上画着梅花。|Trên quạt có vẽ hoa mai.', '我帮你包起来吧。|Để mình gói lại cho bạn nhé.'],
  [2165, 1628, 36, '郑导游|Hướng dẫn viên Trịnh', '博物馆今天免费。|Hôm nay bảo tàng miễn phí.', '大家请跟我来。|Mời mọi người đi theo tôi.', '展厅里不能拍照。|Trong phòng trưng bày không được chụp ảnh.'],
  [2771, 1984, 37, '糖糖|Đường Đường', '糖葫芦酸酸甜甜的。|Kẹo hồ lô chua chua ngọt ngọt.', '我想要草莓味的。|Em muốn vị dâu tây.', '我们一人一串吧！|Mỗi người một xiên nhé!'],

  [159, 309, 18, '小飞|Tiểu Phi', '您的快递到了。|Hàng của bạn đã đến.', '请在这里签名。|Mời bạn ký ở đây.', '我把包裹放在门口了。|Tôi đã để bưu kiện ở cửa.'],
  [919, 603, 42, '阿光|A Quang', '可以帮我拍张照吗？|Bạn chụp giúp mình một tấm ảnh được không?', '往右边站一点。|Đứng sang phải một chút.', '看镜头，笑一笑！|Nhìn vào ống kính, cười lên nào!'],
  [155, 958, 43, '黄阿姨|Dì Hoàng', '我在打扫街道。|Dì đang quét phố.', '地上有很多落叶。|Trên đường có nhiều lá rụng.', '垃圾桶就在那边。|Thùng rác ở ngay đằng kia.'],

  [2940, 607, 15, '甜甜|Điềm Điềm', '冰淇淋要几个球？|Bạn muốn mấy viên kem?', '今天有芒果味的。|Hôm nay có vị xoài.', '小心，冰淇淋快化了！|Cẩn thận, kem sắp tan rồi!'],
  [1681, 961, 16, '高师傅|Bác Cao', '自行车怎么了？|Xe đạp bị sao thế?', '后轮没气了。|Bánh sau bị xẹp rồi.', '我帮你打气。|Để bác bơm xe cho cháu.'],
  [2426, 964, 17, '暖暖|Noãn Noãn', '这只猫叫雪球。|Chú mèo này tên là Tuyết Cầu.', '它最爱吃鱼。|Nó thích ăn cá nhất.', '你也养猫吗？|Bạn cũng nuôi mèo à?'],
  [1684, 606, 19, '苏女士|Bà Tô', '我刚买了一件外套。|Tôi vừa mua một chiếc áo khoác.', '你觉得紫色怎么样？|Bạn thấy màu tím thế nào?', '今天逛街真开心！|Hôm nay đi mua sắm vui quá!'],

  [1169, 1628, 26, '杜医生|Bác sĩ Đỗ', '你哪里不舒服？|Bạn thấy không khỏe ở đâu?', '请到一号诊室。|Mời bạn đến phòng khám số một.', '今天人不多。|Hôm nay không đông người lắm.'],
  [376, 1987, 27, '小雨|Tiểu Vũ', '我在练吉他。|Mình đang tập ghi ta.', '你想听哪首歌？|Bạn muốn nghe bài nào?', '周末有音乐会。|Cuối tuần có buổi hòa nhạc.'],
  [1165, 1986, 28, '阿龙|A Long', '一起打篮球吧！|Cùng chơi bóng rổ nhé!', '球场在学校后面。|Sân bóng ở sau trường.', '今天我们赢了！|Hôm nay đội mình thắng rồi!'],
  [898, 1334, 29, '周老师|Cô Châu', '我在画这座图书馆。|Cô đang vẽ thư viện này.', '你喜欢画画吗？|Em có thích vẽ không?', '把蓝色和黄色混在一起。|Hãy pha màu xanh dương với màu vàng.'],
  [1389, 1986, 30, '佳佳|Giai Giai', '你会打羽毛球吗？|Bạn biết chơi cầu lông không?', '这副球拍很轻。|Đôi vợt này rất nhẹ.', '下午三点见！|Ba giờ chiều gặp nhé!'],
  [882, 1988, 31, '孙爷爷|Ông Tôn', '我每天来这里散步。|Ngày nào ông cũng tới đây đi dạo.', '这座桥很有名。|Cây cầu này rất nổi tiếng.', '坐下来休息一会儿吧。|Ngồi xuống nghỉ một lát nhé.'],

  [2938, 1628, 38, '陶师傅|Bác Đào', '这个花瓶是我做的。|Bình hoa này do bác làm.', '请轻拿轻放。|Xin hãy nhẹ tay.', '你想学做陶器吗？|Cháu muốn học làm gốm không?'],
  [1914, 1986, 39, '梅姐|Chị Mai', '橙子又大又甜。|Cam vừa to vừa ngọt.', '葡萄多少钱一斤？|Nửa ký nho giá bao nhiêu?', '我给你挑个西瓜。|Để chị chọn cho em một quả dưa hấu.'],
  [2421, 1985, 40, '玉玲|Ngọc Linh', '今晚有京剧表演。|Tối nay có diễn Kinh kịch.', '演出七点开始。|Vở diễn bắt đầu lúc bảy giờ.', '你听过京剧吗？|Bạn từng nghe Kinh kịch chưa?'],
  [1689, 1626, 41, '白先生|Ông Bạch', '我喜欢写毛笔字。|Tôi thích viết chữ bằng bút lông.', '这是你的名字吗？|Đây có phải tên bạn không?', '墨还没干。|Mực còn chưa khô.'],
];

function streetY(x: number, y: number) {
  // Keep Tiểu Châu beside the market, clear of the fountain's west tree.
  if (x === 633) return 488;
  // The market sidewalk returns at y=488. Keep both neighbours within
  // speaking distance when walking straight back towards the house.
  if (x === 389 || x === 159) return 540;
  const south = y >= 1024;
  const local = south ? y - 1024 : y;
  if (!south && x < 1536) return local < 400 ? 568 : local < 800 ? 1112 : 1976;
  return (south ? 4096 : 0) + (local < 400 ? 612 : local < 800 ? 1208 : 1932);
}
// Keep the seller and the meeting spot together even if the storefront moves.
// The old x coordinates remain the resident IDs in saves and story data.
const shops = new Map([[1906, 'bakery'], [2703, 'florist']]);
export const people = residents.map(([x, y, tile, name, ...lines]) => {
  const shop = shops.get(x);
  const door = shop && doors[shop];
  const position = door ? { x: door.x - 44, y: door.y - 42 } : { x: x * 2, y: streetY(x, y) };
  return { key: String(x), ...position, shop, tile, name: word(name), lines: lines.map(word) };
});
export type Resident = typeof people[number];
export const residentByKey = new Map(people.map(p => [p.key, p]));
export const shopkeeper = new Map(people.flatMap(p => p.shop ? [[p.shop, p] as const] : []));
// Visiting residents appear only for the current objective. Their permanent
// addresses, contact IDs and daily activities stay in the original district.
function visitor(key: string, resident: string, x: number, y: number) {
  const person = residentByKey.get(resident)!;
  return { ...person, key, x, y, shop: undefined, resident };
}
export const townVisitors = new Map([
  visitor('breadCart', '1906', 974, 536),
  visitor('flowerCart', '2703', 1110, 488),
  visitor('mealBreak', '797', 964, 536),
  visitor('fruitStand', '1914', 1444, 536),
  visitor('artClass', '898', 1026, 508),
  visitor('teaStand', '2933', 2456, 536),
  visitor('bankDesk', '903', 880, 566),
].map(v => [v.key, v]));
export const personAt = (at: string) => townVisitors.get(at) ?? residentByKey.get(at) ?? shopkeeper.get(at);
export const nearResident = (resident: Resident, p: Point) => distance(resident, p) <= 76;
export const meetingSpot = (person: Resident) => ({
  x: person.shop ? doors[person.shop].x : person.x - 34, y: person.y,
});

// The atlas contains 43 residents and 5 cyclists. Every frame is a square with feet on the same baseline.
export const spritePosition = (tile: number) => ((tile % 8) * 100) / 7 + '% ' + Math.floor(tile / 8) * 20 + '%';
