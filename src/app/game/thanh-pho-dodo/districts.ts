import { distance, mapSize, walkableArea, type Point, type Rect } from '../life/walkMap';

// One block covers four original map tiles. Gardens flank the central square.
export const block = { width: mapSize.width * 2, height: mapSize.height * 2 };
const { width, height } = block;
const district = (name: string, slug: string, x: number, y: number) => ({
  name, x, y, image: '/game/dodo-' + slug + '.webp', winter: '/game/dodo-' + slug + '-winter.webp',
});
export const districts = [
  district('Khu nhà', 'town', 0, 0),
  district('Phố Đông', 'east', width, 0),
  district('Học khu', 'south', 0, height * 2),
  district('Phố cổ', 'oldtown', width, height * 2),
  district('Quảng trường', 'plaza', width / 2, height),
];
export const garden = district('Vườn hoa', 'garden', 0, height);
export const plaza = { x: width, y: height + 1280 };
export const districtAt = (p: Point) => p.y >= height && p.y < height * 2
  ? 4 : (p.x >= width ? 1 : 0) + (p.y >= height * 2 ? 2 : 0);
// Atlas and activity backgrounds use the original 1536 × 1024 coordinate space.
export const inDistrict = (p: Point, zone: number) => ({
  x: (p.x - districts[zone].x) / 2, y: (p.y - districts[zone].y) / 2,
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

// The painted lots shrink around their door's x coordinate. Top-row roofs
// meet the map edge, middle lots meet the curb, bottom lots meet the gardens.
export const buildingScale = 0.8;
// Recess the clothing shop and its planters from the crossing.
export const fashionSetback = 80;

// Feet and labels are aligned with the shop fronts in both seasons.
export const doors: Record<string, Point & { label: number }> = {
  home: { x: 580, y: 550, label: 158 },
  market: { x: 1628, y: 550, label: 152 },
  tea: { x: 2616, y: 550, label: 152 },
  station: { x: 476, y: 1088, label: 692 },
  road: { x: 1556, y: 1088, label: 678 },
  cafe: { x: 2636, y: 1088, label: 672 },
  store: { x: 430, y: 1960, label: 1590 },
  street: { x: 1432, y: 1960, label: 1560 },
  restaurant: { x: 2600, y: 1960, label: 1590 },
};
const paths: Rect[] = [
  [40, 416, 3072, 608], [40, 1032, 3072, 1232], [40, 1936, 3072, 2032],
  [940, 48, 1190, 560], [2072, 48, 2296, 560],
  [888, 552, 1032, 1104], [2040, 552, 2200, 1104],
  [862, 1088, 988, 1504], [2016, 1088, 2136, 1504],
  [40, 1408, 3056, 1560],
  [904, 1432, 1064, 1968], [2024, 1432, 2192, 1976],
  [1352, 1880, 1504, 1976],
];
const streets = [306, 604, 966];
const labels = [76, 376, 752];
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
    const stop = streets[row] * 2 - (id === 'fashion' ? fashionSetback / 2 : 0);
    doors[id] = { x: x + offset * 2, y: y + stop, label: y + labels[row] * 2 };
  });
  if (index === 0) {
    // Move the rear walkway clear of the roof and open the new forecourt.
    paths.push([x + 80, 480, x + 980, 704 - fashionSetback], [x, 1208 - fashionSetback, x + 980, 1232]);
  }
  paths.push(
    [x + (index === 0 ? 856 : 80), y + 480, x + 2992, y + 704],
    [x + 200, y + 1188, x + 2872, y + 1232],
    [x + 84, y + 1908, x + 2980, y + 1956],
    [x + 72, y + 1400, x + 3000, y + 1480],
    [x + 932, y + 52, x + 1040, y + 1960],
    [x + 2036, y + 52, x + 2136, y + 1960],
    ...[980, 2086].flatMap((center): Rect[] => [
      [x + center - 124, y + 52, x + center + 124, y + 1220],
      [x + center - 124, y + 1400, x + center + 124, y + 1956],
    ]),
  );
}

// Keep one continuous north/south path between the two pairs of storefronts.
// Its crossings align with the same open strip on the plaza's north and south sides.
export const centralCrossings: Rect[] = [
  [3000, 1232, 3144, 1392], [3000, 5332, 3144, 5468],
];
// These rectangles describe collision geometry only. The painted paving and
// road run across both districts independently of the shapes used for walking.
const links: Rect[] = [
  [3000, 544, 3144, 2072], [3000, 4064, 3144, 6044],
  [2952, 480, 3192, 636], [2880, 1136, 3304, 1232],
  [2912, 1920, 3264, 2048],
  [2960, 4576, 3184, 4800], [2840, 5288, 3304, 5324], [2944, 6012, 3192, 6044],
  [5120, 1936, 5200, 2072], [944, 4064, 1020, 4184], [5120, 4064, 5200, 4184],
];
paths.push(...links,
  [848, 1984, 1000, 4100], [5140, 2048, 5304, 4100],
  [48, 2916, 2704, 3196], [3440, 2916, 6096, 3196],
  // Leave room for the entire silhouette of the tree, including the star.
  [2896, 2048, 3248, 2312], [2896, 3320, 3248, 4096],
  [2504, 2304, 3640, 2344], [2472, 3272, 3672, 3592],
  [2384, 2344, 2920, 2496], [3224, 2344, 3760, 2496],
  [2224, 2480, 2816, 3432], [3328, 2480, 3920, 3432],
  [1960, 2704, 2752, 3360], [3392, 2704, 4184, 3360],
  [1536, 2784, 2728, 3264], [3416, 2784, 4608, 3264],
);

// A shared road spans the west and east sides. All stripes, lights and bus
// positions use the same elevations, even when the storefronts are offset.
export const roads = centralCrossings.map(([left, top, right, bottom], row) => {
  const west = row === 0 ? [[862, 988], [2016, 2136]] : [[932, 1040], [2036, 2136]];
  const east = [[width + 932, width + 1040], [width + 2036, width + 2136]];
  return { top, bottom, crossings: [...west, [left, right], ...east] };
});
export const signals = roads.flatMap(({ top, crossings }) => crossings.map(([left, right]) => ({
  x: right + 8, y: top - 92,
  // The buses reach the center of each road about seven seconds into the cycle.
  delay: left < width && right > width ? 5 : 0,
})));
export const sites = Object.keys(doors);
export const districtSites = districts.map((_, i) => sites.filter(key => districtAt(doors[key]) === i));
export const nearby = (p: Point) => sites.find(id => {
  const door = doors[id];
  // The first row now has a deeper forecourt. Allow interaction all the way
  // from the original navigation stop to the new threshold.
  const localY = door.y % height;
  const threshold = localY < 700 ? door.y - localY * (1 - buildingScale) : door.y;
  return distance(p, { x: door.x, y: Math.max(threshold, Math.min(door.y, p.y)) }) <= 60;
});
// Follow changes in sidewalk depth while a direction is held at a join.
const turnAssist = (p: Point) => {
  if (Math.abs(p.x - width) <= 256) return 128;
  if (Math.abs(p.x - (width + 980)) <= 128 && p.y < 1232) return fashionSetback;
  return 18;
};
export const cityArea = walkableArea({ width: width * 2, height: height * 3 }, paths, 16, turnAssist);
// A tap on the asphalt beside a crossing should not snap back to the curb
// the player is standing on. Aim for the painted stripes on the same row.
export function streetTarget(point: Point) {
  if (!cityArea.onPath(point)) {
    for (const [left, top, right, bottom] of centralCrossings) {
      if (point.y > top && point.y < bottom && point.x >= left - 128 && point.x <= right + 128)
        return { x: (left + right) / 2, y: point.y };
    }
  }
  return point;
}
export const entranceAt = (p: Point) => cityArea.onPath(p) ? nearby(p) : undefined;
