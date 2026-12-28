import { addTime, clamp, money, type Command, type Game } from '../life/model';
import { spending } from '../life/payment';
import { debit } from '../life/wallet';

export const packPrice = 100;
export const missingCat = (g: Game) => !!g.dodoMissions50 && g.day >= 2 && !g.dodoLife?.runs['story-1']?.claimed;
export const hasCat = (g: Game) => !missingCat(g) && !!g.dodoLife?.owned.includes('cat');
export const catFollows = (g: Game) => hasCat(g) && !!g.dodoLife?.worn.includes('cat');
export const foodLeft = (g: Game) => g.catFood ?? 3;
export const foodLabel = 'Mua 5 phần thức ăn cho mèo · ' + money(packPrice);

export function buyCatFood(g: Game) {
  if (!hasCat(g) || spending(g) < packPrice) return false;
  debit(g, '猫粮', packPrice);
  g.catFood = foodLeft(g) + 5;
  g.feedback = 'Đã mua thức ăn cho Mướp · Còn ' + g.catFood + ' phần';
  addTime(g, 3);
  return true;
}

export function catCommands(g: Game): Command[] {
  if (!hasCat(g)) return [];
  if (g.at === 'market') return [{
    key: 'cat-food', label: foodLabel, note: '猫粮 · Còn ' + foodLeft(g) + ' phần',
    disabled: spending(g) < packPrice ? 'Chưa đủ tiền có thể chi' : '', run: buyCatFood,
  }];
  if (g.at !== 'home') return [];
  return [{
    key: 'feed-cat', label: 'Cho Mướp ăn', note: '喂猫 · Còn ' + foodLeft(g) + ' phần',
    disabled: g.today.catFed ? 'Đã cho ăn' : !foodLeft(g) ? 'Mua ở siêu thị hoặc tiệm thú cưng' : '',
    run(p) {
      p.catFood = foodLeft(p) - 1;
      p.today.catFed = true;
      p.mood = clamp(p.mood + 3);
      addTime(p, 5);
      p.feedback = 'Mướp đã ăn no · Còn ' + p.catFood + ' phần';
    },
  }, {
    key: 'clean-litter', label: 'Thay cát cho Mướp', note: '换猫砂 · 5 phút',
    disabled: g.today.litterClean ? 'Đã thay cát' : '',
    run(p) {
      p.today.litterClean = true;
      p.mood = clamp(p.mood + 3);
      addTime(p, 5);
      p.feedback = 'Khay cát đã sạch rồi!';
    },
  }];
}
