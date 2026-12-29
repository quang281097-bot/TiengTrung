import { lunchTime } from './career';
import { fruits } from '../shopping';
import {
  clamp,
  level,
  pick,
  skill,
  word,
  type Command,
  type Counts,
  type Game,
} from './model';
import { total } from './wallet';

export const sections = [
  '蔬菜区|Rau củ',
  '蛋奶区|Trứng và sữa',
  '粮油区|Lương thực',
  '肉类区|Thịt, cá',
  '饮料区|Đồ uống',
  '水果区|Trái cây',
  '日用品区|Đồ dùng',
  '调味品区|Gia vị',
];
// Name, unit cost in jiao, aisle, measure word. Keep the original tile order for daily prices.
type Grocery = [string, number, number, string];
const extraArt: Grocery[] = [
  ['梨|Lê', 23, 5, '个'],
  ['桃子|Đào', 32, 5, '个'],
  ['菠萝|Dứa', 48, 5, '个'],
  ['芒果|Xoài', 36, 5, '个'],
  ['火龙果|Thanh long', 42, 5, '个'],
  ['柠檬|Chanh vàng', 18, 5, '个'],
  ['酸奶|Sữa chua', 35, 1, '杯'],
  ['奶酪|Phô mai', 54, 1, '块'],
  ['黄油|Bơ sữa', 58, 1, '块'],
  ['面包|Bánh mì', 30, 2, '个'],
  ['鱼|Cá', 86, 3, '条'],
  ['虾|Tôm', 62, 3, '份'],
  ['绿茶|Trà xanh', 35, 4, '瓶'],
  ['苹果汁|Nước táo', 42, 4, '瓶'],
  ['大米|Gạo', 65, 2, '袋'],
  ['辣椒酱|Tương ớt', 48, 7, '瓶'],
];
const pantryArt: Grocery[] = [
  ['五花肉|Ba chỉ', 145, 3, '份'],
  ['糖|Đường', 20, 7, '包'],
  ['生抽|Xì dầu', 40, 7, '瓶'],
  ['饺子皮|Vỏ sủi cảo', 45, 2, '包'],
  ['肉馅|Thịt xay', 90, 3, '份'],
  ['白菜|Cải thảo', 30, 0, '棵'],
  ['牛肉|Thịt bò', 180, 3, '份'],
  ['调味料|Gia vị', 25, 7, '包'],
  ['蘑菇|Nấm', 40, 0, '份'],
  ['水|Nước', 10, 4, '瓶'],
  ['牙膏|Kem đánh răng', 50, 6, '支'],
  ['牙刷|Bàn chải', 35, 6, '把'],
  ['肥皂|Xà phòng', 23, 6, '块'],
  ['牛奶|Sữa tươi', 45, 1, '瓶'],
  ['橙汁|Nước cam', 55, 4, '杯'],
  ['毛巾|Khăn', 30, 6, '条'],
  ['洗发水|Dầu gội', 70, 6, '瓶'],
  ['梳子|Lược', 32, 6, '把'],
  ['醋|Giấm', 28, 7, '瓶'],
  ['奶茶|Trà sữa', 54, 4, '杯'],
];
// Row-major order of market-fresh.webp.
const freshArt: Grocery[] = [
  ['胡萝卜|Cà rốt', 18, 0, '根'],
  ['黄瓜|Dưa leo', 22, 0, '根'],
  ['豆浆|Sữa đậu nành', 32, 1, '盒'],
  ['奶油|Kem sữa', 62, 1, '盒'],
  ['鸭蛋|Trứng vịt', 23, 1, '个'],
  ['嫩豆腐|Đậu hũ non', 36, 1, '盒'],
  ['面粉|Bột mì', 46, 2, '袋'],
  ['意大利面|Mì Ý', 58, 2, '包'],
  ['燕麦片|Yến mạch', 52, 2, '包'],
  ['米粉|Bún gạo', 36, 2, '包'],
  ['鸡胸肉|Ức gà', 75, 3, '块'],
  ['三文鱼|Cá hồi', 155, 3, '块'],
  ['香肠|Xúc xích', 42, 3, '根'],
  ['咖啡|Cà phê', 65, 4, '杯'],
  ['葡萄汁|Nước nho', 45, 4, '瓶'],
  ['椰子水|Nước dừa', 49, 4, '杯'],
  ['柠檬水|Nước chanh', 33, 4, '杯'],
  ['纸巾|Khăn giấy', 25, 6, '盒'],
  ['洗衣液|Nước giặt', 98, 6, '瓶'],
  ['洗洁精|Nước rửa chén', 53, 6, '瓶'],
  ['洗手液|Nước rửa tay', 38, 6, '瓶'],
  ['黑胡椒|Tiêu đen', 36, 7, '瓶'],
  ['香油|Dầu mè', 46, 7, '瓶'],
  ['蜂蜜|Mật ong', 65, 7, '罐'],
  ['番茄酱|Sốt cà chua', 42, 7, '瓶'],
];
// Keep additions after the original 83 tiles so existing daily prices are stable.
// These illustrations are drawn in Pack, independently of the sprite sheets.
const newStock: Grocery[] = [
  ['玉米|Ngô', 26, 0, '根'],
  ['茄子|Cà tím', 24, 0, '根'],
  ['西兰花|Bông cải xanh', 39, 0, '棵'],
  ['冰淇淋|Kem ốc quế', 45, 1, '支'],
  ['奶粉|Sữa bột', 96, 1, '罐'],
  ['饼干|Bánh quy', 36, 2, '包'],
  ['吐司|Bánh mì lát', 42, 2, '袋'],
  ['螃蟹|Cua', 89, 3, '只'],
  ['鸡腿|Đùi gà', 59, 3, '只'],
  ['西瓜汁|Nước ép dưa hấu', 50, 4, '杯'],
  ['矿泉水|Nước khoáng', 18, 4, '瓶'],
  ['樱桃|Anh đào', 12, 5, '颗'],
  ['猕猴桃|Kiwi', 32, 5, '个'],
  ['蓝莓|Việt quất', 45, 5, '盒'],
  ['椰子|Dừa', 46, 5, '个'],
  ['牛油果|Bơ', 41, 5, '个'],
  ['石榴|Lựu', 38, 5, '个'],
  ['雨伞|Ô che mưa', 95, 6, '把'],
  ['口罩|Khẩu trang', 10, 6, '个'],
  ['芥末|Mù tạt', 37, 7, '管'],
];
export const arrivals = newStock.map(([name]) => word(name).text);
const catalog: Grocery[] = [
  ['西红柿|Cà chua', 25, 0, '个'],
  ['鸡蛋|Trứng', 15, 1, '个'],
  ['葱|Hành lá', 10, 0, '根'],
  ['油|Dầu ăn', 38, 2, '瓶'],
  ['盐|Muối', 12, 7, '包'],
  ['面条|Mì', 40, 2, '包'],
  ['青菜|Rau xanh', 25, 0, '把'],
  ['米饭|Cơm', 30, 2, '碗'],
  ['蒜|Tỏi', 10, 0, '头'],
  ['土豆|Khoai tây', 20, 0, '个'],
  ['青椒|Ớt xanh', 22, 0, '个'],
  ['猪肉|Thịt heo', 100, 3, '份'],
  ['鸡翅|Cánh gà', 120, 3, '份'],
  ['可乐|Cola', 33, 4, '瓶'],
  ['姜|Gừng', 10, 0, '块'],
  ['豆腐|Đậu phụ', 30, 1, '块'],
  ...pantryArt.slice(0, 15),
  ...fruits.map((f, i): [string, number, number, string] => [
    f.text + '|' + f.vi,
    20 + i * 5,
    5,
    ['个', '根', '串', '个', '个', '颗'][i],
  ]),
  ...extraArt,
  ...pantryArt.slice(15),
  ...freshArt,
  ...newStock,
];
export const goods = Object.fromEntries(
  catalog.map(([name, price, section, unit], tile) => [
    word(name).text,
    {
      name,
      price,
      section,
      unit,
      tile,
      extra: extraArt.indexOf(catalog[tile]),
      pantry: pantryArt.indexOf(catalog[tile]),
      fresh: freshArt.indexOf(catalog[tile]),
    },
  ]),
);
export const stock = sections.map((_, i) => Object.keys(goods).filter((k) => goods[k].section === i));
// Price tags, shopping budget and checkout use the same daily quote in jiao.
export function unitPrice(item: string, g?: Game) {
  const { price, tile } = goods[item];
  const round = g?.today.priceRound || 0;
  return price + (round ? ((round * (1 + (tile % 6)) + tile) % 7) - 3 : 0);
}
export const cost = (items: Counts, g?: Game) =>
  Object.entries(items).reduce((sum, [k, n]) => sum + unitPrice(k, g) * n, 0);
type Recipe = [number, string, Counts, string[]];
const egg = '打鸡蛋|Đập trứng',
  stir = '搅拌|Khuấy đều',
  wash = '洗菜|Rửa rau',
  cut = '切菜|Thái rau',
  hot = '开火|Bật bếp',
  oil = '倒油|Cho dầu',
  fry = '翻炒|Đảo đều',
  boil = '烧水|Đun nước',
  salt = '加盐|Nêm muối',
  off = '关火|Tắt bếp',
  serve = '装盘|Dọn ra đĩa';
export const dishes: Recipe[] = [
  [1, '煎鸡蛋|Trứng ốp la', { 鸡蛋: 1, 油: 1, 盐: 1 }, [hot, oil, egg, '煎鸡蛋|Chiên trứng', salt]],
  [
    1,
    '鸡蛋面|Mì trứng',
    { 鸡蛋: 1, 面条: 1, 青菜: 1 },
    [wash, boil, '下面条|Thả mì', egg, '放青菜|Thêm rau'],
  ],
  [
    2,
    '西红柿炒鸡蛋|Cà chua xào trứng',
    { 西红柿: 2, 鸡蛋: 3, 葱: 1, 油: 2, 盐: 1 },
    [
      '洗西红柿|Rửa cà chua',
      '切西红柿|Thái cà chua',
      '把三个鸡蛋打进碗里|Đập ba trứng vào bát',
      stir,
      '切葱|Thái hành',
      hot,
      oil,
      '倒入蛋液|Đổ trứng',
      '炒鸡蛋|Đảo trứng',
      '盛出鸡蛋|Trút trứng ra',
      oil,
      '放西红柿|Cho cà chua vào',
      fry,
      '放回鸡蛋|Cho lại trứng',
      salt,
      '撒葱花|Rắc hành',
    ],
  ],
  [
    2,
    '蛋炒饭|Cơm rang trứng',
    { 米饭: 1, 鸡蛋: 2, 葱: 1, 油: 1 },
    [egg, stir, hot, oil, '炒鸡蛋|Đảo trứng', '放米饭|Thêm cơm', fry, '撒葱花|Rắc hành'],
  ],
  [
    2,
    '炒青菜|Rau xào',
    { 青菜: 1, 蒜: 1, 油: 1 },
    [wash, cut, hot, oil, '放蒜|Thêm tỏi', '放青菜|Thêm rau', fry],
  ],
  [
    3,
    '西红柿鸡蛋汤|Canh cà chua trứng',
    { 西红柿: 1, 鸡蛋: 1, 水: 1 },
    [wash, cut, egg, boil, '放西红柿|Cho cà chua', '倒入蛋液|Đổ trứng'],
  ],
  [
    3,
    '炒土豆丝|Khoai tây xào sợi',
    { 土豆: 2, 青椒: 1, 油: 1 },
    [wash, '切丝|Thái sợi', hot, oil, '放土豆丝|Thêm khoai tây', '放青椒|Thêm ớt', fry],
  ],
  [
    3,
    '青椒炒肉|Thịt xào ớt',
    { 猪肉: 1, 青椒: 1, 蒜: 1, 油: 1 },
    [wash, cut, '切肉|Thái thịt', hot, oil, '炒肉|Xào thịt', '放青椒和蒜|Thêm ớt và tỏi', fry],
  ],
  [
    4,
    '可乐鸡翅|Cánh gà om cola',
    { 鸡翅: 1, 可乐: 1, 姜: 1 },
    ['切姜|Thái gừng', hot, '煎鸡翅|Chiên cánh gà', '放姜|Thêm gừng', '倒可乐|Đổ cola', '小火炖|Om nhỏ lửa'],
  ],
  [
    4,
    '红烧肉|Thịt kho',
    { 五花肉: 1, 糖: 1, 生抽: 1 },
    ['切肉|Thái thịt', hot, '炒糖色|Thắng đường', '放肉|Cho thịt', '加生抽|Thêm xì dầu', '小火炖|Om nhỏ lửa'],
  ],
  [
    5,
    '饺子|Sủi cảo',
    { 饺子皮: 1, 肉馅: 1, 白菜: 1 },
    [wash, cut, '拌馅|Trộn nhân', '包饺子|Gói sủi cảo', boil, '煮饺子|Luộc sủi cảo'],
  ],
  [5, '牛肉面|Mì bò', { 牛肉: 1, 面条: 1 }, ['切牛肉|Thái thịt bò', boil, '炖牛肉|Hầm bò', '下面条|Thả mì']],
  [
    6,
    '麻婆豆腐|Đậu phụ Tứ Xuyên',
    { 豆腐: 1, 肉馅: 1, 调味料: 1 },
    [
      '切豆腐|Thái đậu',
      hot,
      '炒肉末|Xào thịt băm',
      '放豆腐|Cho đậu',
      '加调味料|Thêm gia vị',
      '小火炖|Om nhỏ lửa',
    ],
  ],
  [
    6,
    '火锅|Lẩu',
    { 牛肉: 1, 青菜: 1, 豆腐: 1, 蘑菇: 1 },
    [
      wash,
      cut,
      '切牛肉|Thái thịt bò',
      boil,
      '放蘑菇和豆腐|Thêm nấm và đậu',
      '涮牛肉|Nhúng bò',
      '放青菜|Thêm rau',
    ],
  ],
  [
    7,
    '煎鸡蛋和炒青菜|Trứng ốp la và rau xào',
    { 鸡蛋: 1, 盐: 1, 油: 2, 青菜: 1, 蒜: 1 },
    [
      wash,
      cut,
      hot,
      oil,
      egg,
      '煎鸡蛋|Chiên trứng',
      '另起一锅|Bật bếp thứ hai',
      oil,
      '放蒜|Thêm tỏi',
      '放青菜|Thêm rau',
      salt,
      fry,
      '盛出鸡蛋|Dọn trứng ra đĩa',
    ],
  ],
  [
    8,
    '小美的牛肉面|Mì bò Tiểu Mỹ đặt',
    { 牛肉: 1, 面条: 1, 葱: 1, 青菜: 1 },
    [
      wash,
      '切牛肉|Thái thịt bò',
      '切葱|Thái hành',
      boil,
      '炖牛肉|Hầm thịt bò',
      '下面条|Thả mì',
      '放青菜|Thêm rau',
      '撒葱花|Rắc hành',
    ],
  ],
  [
    1,
    '胡萝卜炒饭|Cơm rang cà rốt',
    { 胡萝卜: 1, 鸡蛋: 1, 米饭: 1, 油: 1 },
    [wash, cut, egg, hot, oil, '炒鸡蛋|Đảo trứng', '放胡萝卜|Thêm cà rốt', '放米饭|Thêm cơm', fry],
  ],
  [
    1,
    '黄瓜炒鸡蛋|Dưa leo xào trứng',
    { 黄瓜: 1, 鸡蛋: 1, 油: 1, 盐: 1 },
    [wash, '切黄瓜|Thái dưa leo', egg, stir, hot, oil, '炒鸡蛋|Đảo trứng', '放黄瓜|Thêm dưa leo', fry, salt],
  ],
  [
    1,
    '牛奶燕麦粥|Cháo yến mạch sữa',
    { 燕麦片: 1, 牛奶: 1, 蜂蜜: 1 },
    ['倒牛奶|Rót sữa', hot, '放燕麦片|Cho yến mạch', stir, '煮粥|Nấu cháo', '加蜂蜜|Thêm mật ong'],
  ],
  [
    1,
    '香肠米粉|Bún xúc xích',
    { 米粉: 1, 香肠: 1, 青菜: 1 },
    [wash, '切香肠|Thái xúc xích', boil, '放香肠|Cho xúc xích', '下米粉|Thả bún', '放青菜|Thêm rau'],
  ],
  [
    1,
    '黑椒鸡丁|Gà xào tiêu đen',
    { 鸡胸肉: 1, 胡萝卜: 1, 黑胡椒: 1, 油: 1 },
    [
      wash,
      cut,
      '切鸡丁|Thái gà hạt lựu',
      hot,
      oil,
      '炒鸡丁|Xào gà',
      '放胡萝卜|Thêm cà rốt',
      '撒黑胡椒|Rắc tiêu đen',
      fry,
    ],
  ],
  [
    2,
    '香煎三文鱼|Cá hồi áp chảo',
    { 三文鱼: 1, 黄油: 1, 柠檬: 1 },
    [
      '切柠檬|Cắt chanh',
      hot,
      '放黄油|Cho bơ',
      '煎三文鱼|Áp chảo cá hồi',
      '翻面|Lật mặt cá',
      '挤柠檬汁|Vắt chanh',
    ],
  ],
  [
    2,
    '肉酱意大利面|Mì Ý sốt thịt',
    { 意大利面: 1, 肉馅: 1, 番茄酱: 1, 油: 1 },
    [
      boil,
      '煮意大利面|Luộc mì Ý',
      '捞出面条|Vớt mì',
      hot,
      oil,
      '炒肉馅|Xào thịt xay',
      '加番茄酱|Thêm sốt cà chua',
      '拌面|Trộn mì',
    ],
  ],
  [
    2,
    '奶油蘑菇汤|Súp kem nấm',
    { 蘑菇: 1, 奶油: 1, 面粉: 1, 牛奶: 1 },
    [
      '洗蘑菇|Rửa nấm',
      '切蘑菇|Thái nấm',
      '倒牛奶|Rót sữa',
      '加面粉|Cho bột mì',
      stir,
      hot,
      '放蘑菇|Thêm nấm',
      '加奶油|Thêm kem sữa',
      '煮汤|Nấu súp',
    ],
  ],
  [
    2,
    '葱油豆腐|Đậu hũ dầu hành',
    { 嫩豆腐: 1, 香油: 1, 生抽: 1, 葱: 1 },
    [
      '切豆腐|Thái đậu',
      '切葱|Thái hành',
      hot,
      '蒸豆腐|Hấp đậu',
      '加生抽|Thêm xì dầu',
      '淋香油|Rưới dầu mè',
      '撒葱花|Rắc hành',
    ],
  ],
  [
    1, '玉米鸡蛋饼|Bánh trứng ngô',
    { 玉米:1, 鸡蛋:2, 面粉:1, 牛奶:1, 油:1 },
    ['剥玉米粒|Tách hạt ngô', egg, '倒牛奶|Rót sữa', '加面粉|Thêm bột mì', '加玉米粒|Thêm ngô',
      stir, hot, oil, '倒入面糊|Đổ bột vào chảo', '煎至两面金黄|Chiên vàng hai mặt', off, serve],
  ],
  [
    1, '奶酪鸡蛋吐司|Bánh mì nướng trứng phô mai',
    { 吐司:1, 鸡蛋:2, 奶酪:1, 黄油:1, 西红柿:1 },
    ['洗西红柿|Rửa cà chua','切西红柿|Thái cà chua', hot, '放黄油|Cho bơ vào chảo',
      '煎吐司|Áp chảo bánh mì', egg, '煎鸡蛋|Chiên trứng', '放奶酪|Thêm phô mai', off,
      '夹入鸡蛋和西红柿|Kẹp trứng và cà chua vào bánh', serve],
  ],
  [
    2, '西兰花炒虾仁|Tôm xào bông cải xanh',
    { 西兰花:1, 虾:2, 蒜:1, 生抽:1, 油:1, 黑胡椒:1 },
    [wash, '切西兰花|Cắt bông cải', '剥虾|Bóc vỏ tôm', '切蒜|Băm tỏi', hot, oil,
      '炒蒜末|Phi tỏi', '放虾仁|Cho tôm vào', '放西兰花|Thêm bông cải', '加生抽|Thêm xì dầu',
      '撒黑胡椒|Rắc tiêu đen', fry, off, serve],
  ],
  [
    2, '肉末茄子|Cà tím xào thịt băm',
    { 茄子:2, 肉馅:1, 蒜:1, 葱:1, 油:1, 生抽:1 },
    [wash, '切茄子|Thái cà tím', '切蒜|Băm tỏi', '切葱|Thái hành', hot, oil,
      '炒蒜末|Phi tỏi', '炒肉末|Xào thịt băm', '放茄子|Cho cà tím vào',
      '加生抽|Thêm xì dầu', fry, '撒葱花|Rắc hành', off, serve],
  ],
  [
    3, '蜂蜜柠檬鸡腿|Đùi gà sốt chanh mật ong',
    { 鸡腿:2, 柠檬:1, 蜂蜜:1, 姜:1, 生抽:1, 油:1, 黑胡椒:1 },
    ['切姜|Thái gừng', '挤柠檬汁|Vắt chanh', '加蜂蜜|Thêm mật ong', '加生抽|Thêm xì dầu', stir,
      hot, oil, '放姜片|Cho gừng vào', '煎鸡腿|Áp chảo đùi gà', '倒入酱汁|Rưới sốt',
      '焖熟鸡腿|Om gà đến khi chín', '撒黑胡椒|Rắc tiêu đen', off, serve],
  ],
  [
    3, '蘑菇牛肉盖饭|Cơm bò xào nấm',
    { 米饭:2, 牛肉:1, 蘑菇:1, 胡萝卜:1, 葱:1, 生抽:1, 香油:1, 油:1 },
    [wash, '切蘑菇|Thái nấm', '切胡萝卜|Thái cà rốt', '切牛肉|Thái thịt bò', hot, oil,
      '炒牛肉|Xào thịt bò', '加蘑菇和胡萝卜|Cho nấm và cà rốt vào', '加生抽|Thêm xì dầu', fry,
      '淋香油|Rưới dầu mè', off, '盖在米饭上|Trút lên cơm', '撒葱花|Rắc hành', serve],
  ],
];
export const recipe = (g: Game) => dishes.find((d) => word(d[1]).text === g.recipe);

// Paid items travel in the bag. Older saves already have the food in the fridge.
export function bagFood(g: Game) {
  return Object.keys(g.bag).filter(
    (k) =>
      Object.hasOwn(goods, k) &&
      goods[k].section !== goods.牙膏.section &&
      Number.isSafeInteger(g.bag[k]) &&
      g.bag[k] > 0,
  );
}

export function storageCommands(g: Game): Command[] {
  if (g.at !== 'home' || g.bill || g.route || g.report || g.queue.length) return [];
  const food = bagFood(g);
  if (!food.length) return [];
  return ['all', ...food].map((item) => ({
    key: 'stow:' + item,
    label: item === 'all' ? 'Cất tất cả' : 'Cất ' + word(goods[item].name).vi.toLowerCase(),
    run(p) {
      const items = item === 'all' ? food : [item];
      for (const k of items) {
        p.fridge[k] = (p.fridge[k] || 0) + p.bag[k];
        delete p.bag[k];
      }
      const name =
        item === 'all' ? items.length + ' loại thực phẩm' : word(goods[item].name).vi.toLowerCase();
      p.feedback = 'Đã cất ' + name + ' vào tủ lạnh.';
    },
  }));
}

export function missing(g: Game, needs: Counts, basket: Counts = {}) {
  const list: Counts = {};
  for (const [k, n] of Object.entries(needs)) {
    const remaining = n - (g.fridge[k] || 0) - (g.bag[k] || 0) - (basket[k] || 0);
    if (remaining > 0) list[k] = remaining;
  }
  return list;
}

export function firstMeal(g: Game) {
  const journey = g.dodoMissions50;
  return journey?.completed.includes(2) && !journey.completed.includes(4);
}

export function canBrowse(g: Game) {
  if (firstMeal(g)) return false;
  return (
    g.at === 'market' &&
    level(g) >= 3 &&
    !g.today.shopping &&
    !g.report &&
    !g.route &&
    !g.bill &&
    !g.queue.length &&
    !g.marketTask &&
    !Object.keys(g.list).length
  );
}

// While shopping freely the cart is saved between visits. Lock the list only when
// the player confirms the bill. Both game modes settle it via payment.settle.
export function changeCart(g: Game, action: string, pay: (price: number) => void) {
  if (!canBrowse(g)) return false;
  if (action.startsWith('pay:')) {
    const dish = action.slice(4);
    if (!Object.keys(g.cart).length || (g.bag.needPaste && !g.cart.牙膏)) return false;
    for (const [k, n] of Object.entries(g.cart)) {
      if (!Object.hasOwn(goods, k) || !Number.isInteger(n) || n < 1 || n > quantities.length) return false;
    }
    const price = cost(g.cart, g);
    if (price > total(g.wallet)) return false;
    if (dish) {
      const d = dishes.find((item) => word(item[1]).text === dish);
      if (!d || g.today.cooking || skill(g.cooking) < d[0] || Object.keys(missing(g, d[2], g.cart)).length)
        return false;
    }
    g.recipe = dish;
    g.list = { ...g.cart };
    pay(price);
    return true;
  }
  const k = action.slice(1);
  if (!Object.hasOwn(goods, k) || !['+', '-'].includes(action[0])) return false;
  const n = (g.cart[k] || 0) + (action[0] === '+' ? 1 : -1);
  if (n < 0 || n > quantities.length) return false;
  if (n) g.cart[k] = n;
  else delete g.cart[k];
  return true;
}
export function drawFruitOrder(random: Pick<Game, 'seed'>, count: 3 | 6): Counts {
  const fruit = [...stock[goods.苹果.section]];
  const list: Counts = {};
  for (let n = 0; n < count; n++) {
    const [key] = fruit.splice(pick(random, fruit.length), 1);
    list[key] = 1 + pick(random, 4);
  }
  return list;
}

export function plan(g: Game, i: number, fruitCount: 3 | 6 = 3, aisles: 4 | 6 | 8 = 4) {
  const atEntrance = g.at === 'market' && (i === -1 || i === -2) && !g.recipe && !Object.keys(g.list).length;
  if ((!atEntrance && g.at !== 'home') || g.bill || g.queue.length || level(g) < 3 || g.today.shopping)
    return;
  if (i === -1 || i === -2) {
    g.marketTask = i === -1 ? 'fruit' : 'mixed';
    g.list = {};
    g.recipe = '';
    if (g.marketTask === 'fruit') {
      g.list = drawFruitOrder(g, fruitCount);
    } else {
      // Mandatory toothpaste takes the household slot, even in a full-store order.
      const pool = stock.filter((items) => !g.bag.needPaste || !items.includes('牙膏'));
      for (let n = 0; n < aisles - (g.bag.needPaste ? 1 : 0); n++) {
        const [aisle] = pool.splice(pick(g, pool.length), 1);
        const key = aisle[pick(g, aisle.length)];
        g.list[key] = 1 + pick(g, 3);
      }
    }
  } else {
    const d = dishes[i];
    if (!d || skill(g.cooking) < d[0]) return;
    delete g.marketTask;
    g.recipe = word(d[1]).text;
    g.list = missing(g, d[2]);
  }
  if (g.bag.needPaste) g.list.牙膏 = 1;
  g.cart = {};
}
export const quantities = ['一', '两', '三', '四', '五', '六'];
export const checkoutSign = '收银区|Quầy thu ngân';
export const orderLine = (k: string, n: number) => quantities[n - 1] + goods[k].unit + k;

export function eat(g: Game) {
  const d = recipe(g);
  if (!d || g.today.cooking || Object.keys(missing(g, d[2])).length) return;
  // The player can also cook straight from the shopping bag.
  for (const [k, n] of Object.entries(d[2])) {
    const stored = g.fridge[k] || 0;
    if (stored >= n) g.fridge[k] = stored - n;
    else {
      g.fridge[k] = 0;
      g.bag[k] -= n - stored;
      if (!g.bag[k]) delete g.bag[k];
    }
  }
  g.today.cooking = true;
  g.today.meal = g.recipe;
  if (g.time >= lunchTime) g.today.lunch = true;
  const score = 100 - Object.values(g.today.penalty).reduce((sum, n) => sum + n, 0);
  const stars = (g.today.rating = Math.max(1, Math.ceil(score / 20)));
  g.fullness = clamp(g.fullness + 35 + 13 * stars);
  g.mood = clamp(g.mood + stars * 2);
  g.energy = clamp(g.energy + 5 * stars);
  g.cooking += stars >= 4 ? 2 : 1;
  if (d[0] === 8) g.friends['小美'] = (g.friends['小美'] || 0) + stars;
  g.feedback =
    ['还可以。', '再试试！', '不错！', '味道不错！', '非常好吃！'][stars - 1] +
    ' ' +
    g.recipe +
    ' · ' +
    stars +
    '/5 sao · ' +
    score +
    ' điểm';
  g.recipe = '';
  g.prepared = [];
}
