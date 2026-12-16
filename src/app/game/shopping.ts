import { shuffled, type Phrase } from './gameWords';

export type Fruit = Phrase & { tile: number };

// Matches the 3 × 2 sprite sheet, independent of the order on the counter.
export const fruits: Fruit[] = [
  { tile: 0, text: '苹果', pinyin: 'píngguǒ', vi: 'Táo' },
  { tile: 1, text: '香蕉', pinyin: 'xiāngjiāo', vi: 'Chuối' },
  { tile: 2, text: '葡萄', pinyin: 'pútao', vi: 'Nho' },
  { tile: 3, text: '橙子', pinyin: 'chéngzi', vi: 'Cam' },
  { tile: 4, text: '西瓜', pinyin: 'xīguā', vi: 'Dưa hấu' },
  { tile: 5, text: '草莓', pinyin: 'cǎoméi', vi: 'Dâu tây' },
];

export const listIntro: Phrase = {
  text: '先看看购物清单吧！', pinyin: 'Xiān kànkan gòuwù qīngdān ba!', vi: 'Xem danh sách cần mua trước nhé!',
};

export function requestFruit(fruit: Fruit): Phrase {
  return {
    text: `我想买${fruit.text}。`,
    pinyin: `Wǒ xiǎng mǎi ${fruit.pinyin}.`,
    vi: `Tôi muốn mua ${fruit.vi.toLowerCase()}.`,
  };
}

export type Shopping = {
  list: Fruit[];
  shelf: Fruit[];
  collected: number;
  firstTry: number;
  wrong: Fruit | null;
  mistakes: number;
  showList: boolean;
};

export function prepareShopping(): Shopping {
  return {
    list: shuffled(fruits).slice(0, 3), shelf: shuffled(fruits),
    collected: 0, firstTry: 0, wrong: null, mistakes: 0, showList: false,
  };
}

export function pickFruit(shop: Shopping, fruit: Fruit): Shopping {
  const { list, collected, mistakes } = shop;
  if (collected === list.length || list.slice(0, collected).includes(fruit)) return shop;
  if (list[collected] !== fruit) {
    return { ...shop, wrong: fruit, mistakes: mistakes + 1, showList: shop.showList || mistakes >= 1 };
  }
  return {
    ...shop, collected: collected + 1, firstTry: shop.firstTry + (mistakes === 0 ? 1 : 0),
    wrong: null, mistakes: 0, showList: false,
  };
}
