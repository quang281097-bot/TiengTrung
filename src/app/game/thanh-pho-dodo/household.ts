import { level, word, type Game } from '../life/model';

export const appliances = [
  { key: 'riceCooker', term: '电饭锅|Nồi cơm điện', price: 38, level: 5, x: 1135, y: 555, icon: '🍚' },
  { key: 'kettle', term: '电水壶|Ấm đun nước', price: 22, level: 5, x: 1375, y: 564, icon: '🫖' },
  { key: 'fan', term: '电风扇|Quạt điện', price: 46, level: 10, x: 680, y: 253, icon: '🌀' },
  { key: 'vacuum', term: '吸尘器|Máy hút bụi', price: 64, level: 10, x: 320, y: 858, icon: '🧹' },
  { key: 'washer', term: '洗衣机|Máy giặt', price: 98, level: 15, x: 875, y: 220, icon: '🧺' },
  { key: 'microwave', term: '微波炉|Lò vi sóng', price: 78, level: 15, x: 1000, y: 520, icon: '🍲' },
];

export function availableAppliances(g: Game) {
  const lv = level(g);
  return appliances.filter(item => item.level <= lv && !g.dodoLife?.owned.includes(item.key));
}

export function vocabularyRound(g: Game, item: typeof appliances[number]) {
  const stage = g.dodoLife?.houseWords?.[item.key] ?? 0;
  const term = word(item.term);
  const showChinese = stage === 1;
  const options = [0, 1, 3].map(i => appliances[(appliances.indexOf(item) + i) % appliances.length]);
  return { stage, term, question: showChinese ? term.vi : term.text, options,
    label: (entry: typeof item) => showChinese ? word(entry.term).text : word(entry.term).vi };
}
