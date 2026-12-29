export const seeds = ['carrot', 'corn', 'tomato', 'rice', 'strawberry', 'pumpkin', 'eggplant', 'watermelon'] as const;
export const products = [...seeds, 'eggs', 'fish', 'milk', 'mushroom', 'apple', 'orange'] as const;
export const produce = {
  carrot: { name: '胡萝卜|Cà rốt', days: 2, price: 5, order: '请给我一根胡萝卜。' },
  corn: { name: '玉米|Ngô', days: 3, price: 9, order: '我想买一根玉米。' },
  tomato: { name: '西红柿|Cà chua', days: 4, price: 14, order: '我需要一个西红柿。' },
  rice: { name: '大米|Gạo', days: 3, price: 10, order: '我要一袋大米。' },
  strawberry: { name: '草莓|Dâu tây', days: 3, price: 12, order: '请给我一盒草莓。' },
  pumpkin: { name: '南瓜|Bí đỏ', days: 4, price: 17, order: '我要一个南瓜。' },
  eggplant: { name: '茄子|Cà tím', days: 3, price: 10, order: '我想买一根茄子。' },
  watermelon: { name: '西瓜|Dưa hấu', days: 5, price: 23, order: '请给我一个大西瓜。' },
  milk: { name: '牛奶|Sữa bò', price: 9, order: '我想买一瓶牛奶。' },
  mushroom: { name: '蘑菇|Nấm', price: 11, order: '请给我一份蘑菇。' },
  apple: { name: '苹果|Táo', price: 4, order: '还有苹果吗？我要一个。' },
  orange: { name: '橙子|Cam', price: 4, order: '我想吃一个橙子。' },
  eggs: { name: '鸡蛋|Trứng gà', price: 7, order: '还有鸡蛋吗？我要一个。' },
  fish: { name: '鱼|Cá', price: 13, order: '请给我一条新鲜的鱼。' },
};
export type Seed = typeof seeds[number];
export type Product = typeof products[number];
