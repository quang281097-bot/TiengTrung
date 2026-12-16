export type Phrase = {
  text: string;
  pinyin: string;
  vi: string;
};

export function phrase(text: string, pinyin: string, vi: string): Phrase {
  return { text, pinyin, vi };
}

// The tile matches the position in the 4 × 4 inventory, counted from zero.
export const actions = {
  sleep: { tile: 0, ...phrase('睡觉', 'shuìjiào', 'Đi ngủ') },
  wake: { tile: 1, ...phrase('起床', 'qǐchuáng', 'Thức dậy') },
  eat: { tile: 2, ...phrase('吃饭', 'chīfàn', 'Ăn cơm') },
  wash: { tile: 3, ...phrase('洗脸', 'xǐliǎn', 'Rửa mặt') },
  alarm: { tile: 4, ...phrase('关闹钟', 'guān nàozhōng', 'Tắt báo thức') },
  fold: { tile: 5, ...phrase('叠被子', 'dié bèizi', 'Gấp chăn') },
  slippers: { tile: 6, ...phrase('穿拖鞋', 'chuān tuōxié', 'Đi dép') },
  curtains: { tile: 7, ...phrase('拉开窗帘', 'lākāi chuānglián', 'Mở rèm cửa') },
  brush: { tile: 8, ...phrase('刷牙', 'shuāyá', 'Đánh răng') },
  change: { tile: 9, ...phrase('换衣服', 'huàn yīfu', 'Thay quần áo') },
  breakfast: { tile: 10, ...phrase('吃早饭', 'chī zǎofàn', 'Ăn sáng') },
  work: { tile: 11, ...phrase('上班', 'shàngbān', 'Đi làm') },
  coffee: { tile: 12, ...phrase('喝咖啡', 'hē kāfēi', 'Uống cà phê') },
  chat: { tile: 13, ...phrase('聊天', 'liáotiān', 'Trò chuyện') },
  shop: { tile: 14, ...phrase('去超市', 'qù chāoshì', 'Đi siêu thị') },
  cook: { tile: 15, ...phrase('做饭', 'zuòfàn', 'Nấu cơm') },
};

export type Action = keyof typeof actions;
export type Place = 'bedroom' | 'bathroom' | 'kitchen' | 'office' | 'cafe' | 'market' | 'living' | 'tea' | 'restaurant' | 'store';

export function shuffled<T>(items: readonly T[]): T[] {
  const choices = [...items];
  for (let i = choices.length - 1; i > 0; i--) {
    const other = Math.floor(Math.random() * (i + 1));
    [choices[i], choices[other]] = [choices[other], choices[i]];
  }
  return choices;
}
