import { goods, orderLine, stock } from '../life/kitchen';
import { word, type Counts, type Game } from '../life/model';

export const fruitCount = 6;
export const fruitTask = 'Tìm ' + fruitCount + ' loại quả';
export const fruitNames = stock[goods.苹果.section];

// The remaining prompt changes on every pick, but the original order stays the same.
export function newShoppingOrder(g: Game, lastOrder: string) {
  if (g.queue[0]?.id !== 'dodo-basket' || Object.keys(g.cart).length) return;
  const id = g.day + ':' + JSON.stringify(g.list);
  if (id !== lastOrder) return id;
}

export function itemDescription(k: string, n: number) {
  const unit = k === '蓝莓' ? 'hộp ' : k === '葡萄' ? 'chùm ' : k === '牙膏' ? 'tuýp '
    : fruitNames.includes(k) ? 'quả ' : '';
  return n + ' ' + unit + word(goods[k].name).vi.toLowerCase();
}

// The list is rolled only once. Reuse its order in the story, shelf and audio.
export function shoppingRequest(list: Counts, keys = Object.keys(list)) {
  const lines = keys.map(k => orderLine(k, list[k]));
  const vi = keys.map(k => itemDescription(k, list[k]));
  const text = lines.length > 1 ? lines.slice(0, -1).join('、') + '和' + lines.at(-1) : lines[0];
  return word('请帮我买' + text + '。|Mua giúp tôi ' + vi.join(', ') + ' nhé.');
}
