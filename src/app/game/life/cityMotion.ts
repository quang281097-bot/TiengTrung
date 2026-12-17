import { walkableArea, distance, mapSize, type Point, type Rect } from './walkMap';
export { clamp, distance, type Point } from './walkMap';

// Coordinates in town.webp, with collisions at the player's feet.
export const town = mapSize;
export const doors: Record<string, Point & { label: number }> = {
  home: { x: 304, y: 293, label: 153 },
  market: { x: 770, y: 293, label: 147 },
  tea: { x: 1281, y: 293, label: 144 },
  station: { x: 280, y: 599, label: 405 },
  road: { x: 768, y: 599, label: 381 },
  cafe: { x: 1276, y: 599, label: 376 },
  store: { x: 267, y: 954, label: 788 },
  street: { x: 769, y: 954, label: 758 },
  restaurant: { x: 1292, y: 954, label: 779 },
};
export const crossings = [490, 1043];
export const paths: Rect[] = [
  [49, 289, 1485, 329],
  [114, 597, 1422, 613],
  [46, 953, 1485, 970],
  [462, 46, 520, 984],
  [1015, 46, 1069, 984],
  [284, 254, 324, 300],
  [723, 258, 813, 300],
  [1172, 268, 1405, 304],
  [175, 551, 357, 604],
  [1244, 552, 1312, 605],
  [191, 910, 345, 961],
  [745, 855, 794, 960],
  [1256, 917, 1324, 960],
  [115, 578, 406, 605],
  [454, 579, 529, 606],
  [574, 584, 960, 606],
  [1126, 585, 1422, 606],
  [58, 934, 404, 959],
  [574, 934, 958, 959],
  [1128, 934, 1485, 959],
  // Fountain promenade. Four entrances connect to a loop around the water.
  [742, 318, 790, 408],
  [705, 397, 824, 417],
  [669, 413, 711, 441],
  [642, 436, 680, 506],
  [657, 497, 691, 523],
  [681, 519, 719, 541],
  [813, 411, 860, 440],
  [853, 436, 888, 509],
  [835, 498, 868, 530],
  [805, 520, 842, 547],
  [704, 534, 819, 556],
  [723, 541, 812, 604],
  [508, 460, 651, 478],
  [879, 460, 1035, 478],
];
const sites = Object.keys(doors);
export function nearby(p: Point) {
  return sites.find((k) => distance(p, doors[k]) <= 54);
}

export const cityArea = walkableArea(town, paths);
export const { onPath, pavement, slide, routeTo } = cityArea;
