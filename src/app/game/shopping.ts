import type { Phrase } from './gameWords';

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
