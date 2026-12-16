import { fruits } from '../shopping';
import { sequence } from './career';
import { rooms } from './rooms';
import { clamp, level, money, pick, skill, step, word, type Counts, type Game, type Step } from './model';
import { total } from './wallet';

export const sections = [
  '蔬菜区|Rau củ',
  '蛋奶区|Trứng và sữa',
  '粮油区|Gạo và dầu',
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
];
export const recipe = (g: Game) => dishes.find((d) => word(d[1]).text === g.recipe);
export function missing(g: Game, needs: Counts) {
  const list: Counts = {};
  for (const [k, n] of Object.entries(needs)) if ((g.fridge[k] || 0) < n) list[k] = n - (g.fridge[k] || 0);
  return list;
}
export function plan(g: Game, i: number) {
  const atEntrance = g.at === 'market' && (i === -1 || i === -2) && !g.recipe && !Object.keys(g.list).length;
  if ((!atEntrance && g.at !== 'home') || g.bill || g.queue.length || level(g) < 3 || g.today.shopping)
    return;
  if (i === -1 || i === -2) {
    g.marketTask = i === -1 ? 'fruit' : 'mixed';
    g.list = {};
    g.recipe = '';
    if (g.marketTask === 'fruit') {
      const fruit = [...stock[goods.苹果.section]];
      for (let n = 0; n < 3; n++) {
        const [key] = fruit.splice(pick(g, fruit.length), 1);
        g.list[key] = 1 + pick(g, 4);
      }
    } else {
      // Include mandatory toothpaste in one of the four aisles.
      const pool = stock.filter((items) => !g.bag.needPaste || !items.includes('牙膏'));
      for (let n = 0; n < (g.bag.needPaste ? 3 : 4); n++) {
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
const vendor: Partial<Step> = { room: 'market', art: 'shop', type: 'object', speaker: '张阿姨' };
export const quantities = ['一', '两', '三', '四', '五', '六'];
export const checkoutSign = '收银区|Quầy thu ngân';
export const orderLine = (k: string, n: number) => quantities[n - 1] + goods[k].unit + k;

function quantityStep(k: string, n: number) {
  const { section, unit, name } = goods[k];
  return step(
    'qty-' + k,
    '请拿' + orderLine(k, n) + '。|Hãy lấy ' + n + ' ' + word(name).vi.toLowerCase() + '.',
    quantities[n - 1] + unit + '|' + n,
    quantities.map((c, i) => c + unit + '|' + (i + 1)),
    { ...vendor, type: 'quantity', effect: 'cart', value: k, shelf: section },
  );
}

// The first missing item is a hint, not a mandatory order. Keep the original shelf layout
// in the saved step across retries, quantity questions and reloads.
function hunt(g: Game, pending: string[], layout?: Step['choices']): Step {
  const lines = pending.map((k) => orderLine(k, g.list[k]));
  const sentence = lines.length === 1 ? lines[0] : lines.slice(0, -1).join('、') + '和' + lines.at(-1);
  const vi = pending.map((k) => g.list[k] + ' ' + word(goods[k].name).vi.toLowerCase()).join(', ');
  const first = pending[0];
  const task = step(
    'hunt-' + pending.length,
    '请买' + sentence + '。|Hãy mua ' + vi + '。',
    goods[first].name,
    [],
    {
      ...vendor,
      type: 'hunt',
      value: first,
      xp: 150,
    },
  );
  task.choices = layout ?? catalog.map(([name]) => word(name));
  return task;
}

export function selectGrocery(g: Game, s: Step, key: string) {
  const pending = Object.keys(g.list).filter((k) => !g.cart[k]);
  if (!pending.includes(key)) return;
  // Attribute the word and the reward to the item actually identified.
  s.answer = key;
  s.value = key;
  const rest = pending.filter((k) => k !== key);
  if (rest.length) g.queue.splice(1, 0, hunt(g, rest, s.choices));
  g.queue.splice(1, 0, quantityStep(key, g.list[key]));
}

export function shop(g: Game) {
  if (
    g.at !== 'market' ||
    g.queue.length ||
    g.today.shopping ||
    !Object.keys(g.list).length ||
    cost(g.list, g) > total(g.wallet)
  )
    return;
  const first = Object.keys(g.list)[0];
  const otherItems = stock[goods[first].section].filter((k) => !g.list[k]);
  const request = (k: string) =>
    '我想找' + k + '。|Tôi muốn tìm ' + word(goods[k].name).vi.toLowerCase() + '.';
  g.queue.push(
    step(
      'ask-staff',
      '你好！需要帮忙吗？|Xin chào! Bạn cần giúp gì không?',
      request(first),
      g.marketTask
        ? [request(otherItems[pick(g, otherItems.length)]), '不用，谢谢。|Không cần, cảm ơn.']
        : ['我想买票。|Tôi muốn mua vé.', '不用，谢谢。|Không cần, cảm ơn.'],
      {
        ...vendor,
        type: 'talk',
        value: first,
        clue: g.marketTask
          ? 'Hỏi nhân viên cách tìm “' + first + '”.'
          : 'Hỏi nhân viên vị trí của ' + word(goods[first].name).vi.toLowerCase() + '.',
      },
    ),
  );
  if (g.marketTask) g.queue.push(hunt(g, Object.keys(g.list)));
  for (const [k, n] of Object.entries(g.list)) {
    if (!g.marketTask) {
      const { section, name } = goods[k];
      const quantity = quantityStep(k, n);
      g.queue.push(
        step(
          'aisle-' + k,
          k === '鸡蛋'
            ? '鸡蛋在牛奶旁边。|Trứng bên cạnh sữa.'
            : '我要买' + k + '，应该去哪儿？|Muốn mua ' + word(name).vi.toLowerCase() + ' thì tới khu nào?',
          sections[section],
          sections,
          { ...vendor, shelf: section, value: k },
        ),
        step(
          'pick-' + k,
          quantity.prompt.text + '|' + quantity.prompt.vi,
          name,
          catalog.filter(([, , a]) => a === section).map(([p]) => p),
          { ...vendor, shelf: section, value: k },
        ),
        quantity,
      );
    }
    if (level(g) >= 5 && first === k) {
      const price = unitPrice(k, g);
      const tag = (v: number) => v / 10 + '元|' + money(v);
      g.queue.push(
        step(
          'price',
          '买最便宜的。|Chọn giá rẻ nhất.',
          tag(price),
          [tag(price + 10), tag(price + 20)],
          vendor,
        ),
      );
    }
  }
  g.queue.push(
    step(
      'aisle-checkout',
      '东西都买齐了，去哪儿结账？|Đã lấy đủ hàng. Mình đến đâu để tính tiền?',
      checkoutSign,
      sections,
      vendor,
    ),
    step(
      'checkout',
      '还需要别的吗？|Bạn cần gì nữa không?',
      '不用了，请结账。|Không, xin tính tiền.',
      ['请坐。|Mời ngồi.', '我去上班。|Tôi đi làm.'],
      { ...vendor, type: 'talk', effect: 'checkout' },
    ),
  );
}
export function cook(g: Game) {
  const d = recipe(g);
  if (
    !d ||
    level(g) < 4 ||
    skill(g.cooking) < d[0] ||
    g.at !== 'home' ||
    g.queue.length ||
    g.today.cooking ||
    Object.keys(missing(g, d[2])).length
  )
    return;
  g.today.startErrors = g.today.wrong;
  const steps = sequence(g.recipe, d[3].concat(off, serve), {
    room: 'kitchen',
    art: 'cook',
    speaker: g.recipe,
  });
  const k = skill(g.cooking);
  g.prepared = [];
  const props: Partial<Step> = { room: 'kitchen', art: 'cook', type: 'object' };
  if (d[0] === 8)
    g.queue.push(
      step(
        'guest-request',
        '我想吃牛肉面，加点儿葱。|Tớ muốn mì bò thêm ít hành lá.',
        '葱|Hành lá',
        ['辣椒|Ớt', '姜|Gừng'],
        { ...props, speaker: '小美', type: 'talk' },
      ),
    );
  const main = Object.keys(d[2])[0];
  g.queue.push(
    step(
      'ingredient-' + main,
      '请先准备' + main + '。|Hãy lấy ' + word(goods[main].name).vi.toLowerCase() + ' trước.',
      goods[main].name,
      catalog
        .map((c) => c[0])
        .filter((n) => n !== goods[main].name)
        .slice(0, 3),
      props,
    ),
  );
  const tools: Record<string, [string, string, string]> = {
    洗西红柿: ['水槽', '洗好的西红柿', 'Rửa cà chua ở đâu?'],
    切西红柿: ['菜刀', '切好的西红柿', 'Dùng gì để cắt cà chua?'],
    把三个鸡蛋打进碗里: ['碗', '蛋液', 'Đập ba trứng vào đâu?'],
    搅拌: ['筷子', '打好的蛋液', 'Dùng gì đánh trứng?'],
    切葱: ['菜板', '葱花', 'Thái hành trên bề mặt nào?'],
    开火: ['炉灶', '', 'Bật bếp ở đâu?'],
  };
  for (const s of steps) {
    if (k >= 4) s.cue = k === 4 ? 'listen' : 'memory';
    const tool = tools[s.answer];
    if (tool) {
      const [name, prepared, question] = tool;
      const items = rooms.kitchen!,
        item = items.find((t) => word(t).text === name)!;
      g.queue.push(
        step(
          'tool-' + s.id,
          s.answer + '，需要什么？|' + question,
          item,
          items.filter((t) => t !== item).slice(0, 2),
          { ...props, spots: level(g) >= 4 },
        ),
      );
      if (prepared) {
        s.effect = 'prep';
        s.value = prepared;
      }
    }
    g.queue.push(s);
    if (s.answer === '开火' && k >= 3)
      g.queue.push(
        step(
          'heat',
          '火太大了，调小一点儿。|Lửa lớn quá, chỉnh nhỏ lại.',
          '小火|Lửa nhỏ',
          ['大火|Lửa lớn', '关火|Tắt bếp'],
          { ...props, type: 'sequence' },
        ),
      );
  }
  g.queue.push(
    step('dinner', '饭做好了！|Cơm xong rồi!', '吃饭|Ăn cơm', ['睡觉|Đi ngủ', '出门|Ra ngoài'], {
      room: 'kitchen',
      art: 'eat',
      effect: 'cook',
    }),
  );
}
export function eat(g: Game) {
  const d = recipe(g);
  if (!d || g.today.cooking || Object.keys(missing(g, d[2])).length) return;
  for (const [k, n] of Object.entries(d[2])) g.fridge[k] -= n;
  g.today.cooking = true;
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
