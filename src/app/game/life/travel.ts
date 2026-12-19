import { addTime, clamp, level, word, type Game } from './model';

export const locations: Record<string, [number, number, string, number]> = {
  home: [14, 23, '家|Nhà', 1],
  market: [50, 23, '超市|Siêu thị', 3],
  tea: [86, 23, '饮品店|Quán nước', 5],
  station: [14, 55, '公交车站|Bến xe', 2],
  road: [50, 55, '人民路|Đường Nhân Dân', 2],
  cafe: [86, 55, '咖啡店|Quán cà phê', 2],
  store: [14, 87, '待出租店铺|Mặt bằng', 9],
  street: [50, 87, '街道|Phố', 2],
  restaurant: [86, 87, '餐厅|Nhà hàng', 5],
};
export const place = (key: string) => word(locations[key][2]);
export const lines = [
  ['home', 'market', 'road', 'cafe', 'restaurant'],
  ['store', 'station', 'home', 'market', 'tea', 'cafe', 'restaurant', 'street'],
];
export const lineFor = (from: string, to: string) =>
  lines.findIndex((l) => l.includes(from) && l.includes(to));

export function walkingMinutes(from: string, dest: string) {
  const [x, y] = locations[from];
  const [tx, ty] = locations[dest];
  return (Math.abs(x - tx) / 36 + Math.abs(y - ty) / 32) * 9;
}

export function enterOnFoot(g: Game, dest: string) {
  if (
    g.report || g.route || g.bill || g.queue.length || dest === g.at ||
    level(g) < locations[dest][3]
  ) return false;
  const minutes = walkingMinutes(g.at, dest);
  addTime(g, minutes);
  g.energy = clamp(g.energy - minutes / 9 * 2);
  delete g.teaTable;
  g.at = dest;
  g.feedback = '我到了！ Đã tới ' + place(g.at).vi + '.';
  return true;
}
