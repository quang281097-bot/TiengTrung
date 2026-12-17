import { doors as centerDoors, paths as centerPaths, crossings } from '../life/cityMotion';
import { distance, mapSize, walkableArea, type Point, type Rect } from '../life/walkMap';

const { width, height } = mapSize;
export const districts = [
  { name: 'Trung tâm', image: '/game/town.webp', x: 0, y: 0 },
  { name: 'Phố Đông', image: '/game/dodo-east.webp', x: width, y: 0 },
  { name: 'Học khu', image: '/game/dodo-south.webp', x: 0, y: height },
  { name: 'Phố cổ', image: '/game/dodo-oldtown.webp', x: width, y: height },
];
export const districtAt = (p: Point) => (p.x >= width ? 1 : 0) + (p.y >= height ? 2 : 0);
export const inDistrict = (p: Point, zone: number) => ({
  x: p.x - districts[zone].x, y: p.y - districts[zone].y,
});

// A visitor asks for a different item or service each day.
type Venue = {
  name: string;
  request: string;
  terms: [string, string, string];
};
const buy = '我想买。|Tôi muốn mua ';
const visit = '我想。|Tôi muốn ';
export const venues: Record<string, Venue> = {
  bakery: { name: '面包店|Tiệm bánh', request: buy, terms: ['牛角包|bánh sừng bò', '吐司|bánh mì gối', '蛋糕|bánh kem'] },
  books: { name: '书店|Hiệu sách', request: buy, terms: ['词典|từ điển', '小说|tiểu thuyết', '漫画书|truyện tranh'] },
  florist: { name: '花店|Tiệm hoa', request: buy, terms: ['向日葵|hoa hướng dương', '玫瑰花|hoa hồng', '百合花|hoa ly'] },
  fashion: { name: '服装店|Tiệm quần áo', request: buy, terms: ['连衣裙|váy liền', '衬衫|áo sơ mi', '牛仔裤|quần bò'] },
  cinema: { name: '电影院|Rạp phim', request: buy, terms: ['电影票|vé xem phim', '爆米花|bỏng ngô', '可乐|nước cola'] },
  ice: { name: '冰淇淋店|Tiệm kem', request: '我想吃。|Tôi muốn ăn ', terms: ['草莓冰淇淋|kem dâu', '巧克力冰淇淋|kem sô cô la', '芒果冰淇淋|kem xoài'] },
  bikes: { name: '自行车店|Tiệm xe đạp', request: buy, terms: ['头盔|mũ bảo hiểm', '车锁|khóa xe', '自行车|xe đạp'] },
  pets: { name: '宠物店|Thú cưng', request: buy, terms: ['猫粮|thức ăn cho mèo', '狗粮|thức ăn cho chó', '鱼缸|bể cá'] },
  tech: { name: '数码店|Điện tử', request: buy, terms: ['手机|điện thoại', '耳机|tai nghe', '充电器|bộ sạc'] },

  school: { name: '学校|Trường học', request: '我在找。|Tôi đang tìm ', terms: ['教室|phòng học', '操场|sân trường', '食堂|nhà ăn'] },
  library: { name: '图书馆|Thư viện', request: visit, terms: ['借书|mượn sách', '还书|trả sách', '办借书证|làm thẻ thư viện'] },
  stationery: { name: '文具店|Văn phòng phẩm', request: buy, terms: ['铅笔|bút chì', '橡皮|tẩy', '笔记本|vở ghi'] },
  post: { name: '邮局|Bưu điện', request: visit, terms: ['寄包裹|gửi bưu kiện', '买邮票|mua tem', '寄信|gửi thư'] },
  bank: { name: '银行|Ngân hàng', request: visit, terms: ['存钱|gửi tiền', '取钱|rút tiền', '换钱|đổi tiền'] },
  clinic: { name: '诊所|Phòng khám', request: '我。|Tôi ', terms: ['头疼|đau đầu', '咳嗽|bị ho', '发烧|bị sốt'] },
  music: { name: '琴行|Nhạc cụ', request: buy, terms: ['吉他|đàn ghi ta', '钢琴|đàn dương cầm', '小提琴|đàn vĩ cầm'] },
  park: { name: '公园|Công viên', request: visit, terms: ['散步|đi dạo', '看鱼|ngắm cá', '拍照|chụp ảnh'] },
  sports: { name: '体育用品店|Đồ thể thao', request: buy, terms: ['足球|bóng đá', '篮球|bóng rổ', '羽毛球拍|vợt cầu lông'] },

  buns: { name: '包子铺|Bánh bao', request: '我想吃。|Tôi muốn ăn ', terms: ['肉包子|bánh bao thịt', '菜包子|bánh bao rau', '豆沙包|bánh bao đậu đỏ'] },
  hotel: { name: '客栈|Nhà trọ', request: visit, terms: ['订房|đặt phòng', '办理入住|làm thủ tục nhận phòng', '退房|trả phòng'] },
  teashop: { name: '茶叶店|Tiệm trà', request: buy, terms: ['绿茶|trà xanh', '红茶|hồng trà', '乌龙茶|trà ô long'] },
  gifts: { name: '纪念品店|Lưu niệm', request: buy, terms: ['扇子|quạt tay', '明信片|bưu thiếp', '灯笼|đèn lồng'] },
  museum: { name: '博物馆|Bảo tàng', request: '我想看。|Tôi muốn xem ', terms: ['文物|hiện vật lịch sử', '画展|triển lãm tranh', '雕塑|tượng điêu khắc'] },
  pottery: { name: '陶瓷店|Gốm sứ', request: buy, terms: ['花瓶|bình hoa', '茶壶|ấm trà', '瓷碗|bát sứ'] },
  fruit: { name: '水果店|Tiệm trái cây', request: buy, terms: ['橙子|cam', '葡萄|nho', '西瓜|dưa hấu'] },
  opera: { name: '戏院|Nhà hát', request: '我想看。|Tôi muốn xem ', terms: ['京剧|Kinh kịch', '木偶戏|múa rối', '舞蹈表演|biểu diễn múa'] },
  candy: { name: '糖果店|Tiệm kẹo', request: buy, terms: ['糖葫芦|kẹo hồ lô', '棒棒糖|kẹo mút', '巧克力|sô cô la'] },
};

// Keep the original game's 3 × 3 map and travel rules independent of the pixel districts.
export const doors = { ...centerDoors };
const paths: Rect[] = [...centerPaths];
const streets = [306, 600, 962];
const labels = [81, 368, 747];
const localDoors = [
  [['bakery', 264], ['books', 767], ['florist', 1278],
    ['fashion', 257], ['cinema', 769], ['ice', 1281],
    ['bikes', 260], ['pets', 766], ['tech', 1284]],
  [['school', 263], ['library', 768], ['stationery', 1272],
    ['post', 252], ['bank', 768], ['clinic', 1286],
    ['music', 257], ['park', 768], ['sports', 1277]],
  [['buns', 266], ['hotel', 770], ['teashop', 1296],
    ['gifts', 261], ['museum', 768], ['pottery', 1291],
    ['fruit', 265], ['opera', 766], ['candy', 1293]],
] as const;
for (const [index, lots] of localDoors.entries()) {
  const { x, y } = districts[index + 1];
  lots.forEach(([id, offset], i) => {
    const row = Math.floor(i / 3);
    doors[id] = { x: x + offset, y: y + streets[row], label: y + labels[row] };
  });
  // Leave shop walls solid. The links below join these sidewalks across district boundaries.
  paths.push(
    [x + 42, y + 298, x + 1494, y + 318],
    [x + 118, y + 597, x + 1420, y + 613],
    [x + 46, y + 953, x + 1485, y + 970],
    [x + 462, y + 46, x + 520, y + 984],
    [x + 1015, y + 46, x + 1069, y + 984],
  );
}
export const links: Rect[] = [0, height].flatMap((y): Rect[] => [
  [1470, y + 299, 1600, y + 317],
  [1410, y + 598, 1665, y + 613],
  [1470, y + 956, 1600, y + 969],
]);
paths.push(...links);
for (const x of [0, width]) {
  paths.push([x + 470, 978, x + 512, 1080], [x + 1023, 978, x + 1063, 1080]);
}

export const signals = districts.flatMap(d => crossings.map(x => ({ x: x + d.x, y: d.y + 545 })));
export const sites = Object.keys(doors);
export const nearby = (p: Point) => sites.find(id => distance(p, doors[id]) <= 54);
export const cityArea = walkableArea({ width: width * 2, height: height * 2 }, paths);
