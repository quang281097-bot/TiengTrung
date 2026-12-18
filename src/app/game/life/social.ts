import type { Game } from './model';

export const meals: [string, number][] = [
  ['蛋炒饭|Cơm rang trứng', 150],
  ['牛肉面|Mì bò', 250],
  ['饺子|Sủi cảo', 200],
  ['米饭|Cơm', 30],
  ['炒青菜|Rau xào', 120],
  ['西红柿鸡蛋汤|Canh cà chua trứng', 150],
  ['红烧肉|Thịt kho', 350],
  ['火锅|Lẩu', 1200],
];
export const teas: [string, number][] = [
  ['奶茶|Trà sữa', 150],
  ['珍珠奶茶|Trà sữa trân châu', 250],
  ['柠檬茶|Trà chanh', 120],
  ['水果茶|Trà trái cây', 180],
  ['绿茶|Trà xanh', 90],
  ['橙汁|Nước cam', 100],
  ['矿泉水|Nước khoáng', 30],
];
export function consumed(g: Game, name: string) {
  const { consumed, tea, meal } = g.today;
  return consumed.includes(name) || [tea, meal].some((item) => item.split(' · ')[0] === name);
}
