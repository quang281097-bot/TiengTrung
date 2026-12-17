import { walkableArea, type Point } from './walkMap';
export type { Point } from './walkMap';

// Wheel positions in percent of the 3:2 market hall, in sections order.
export const entry: Point = { x: 50, y: 94 };
export const checkoutStop: Point = { x: 71, y: 81 };
export const stops: Point[] = [
  { x: 14, y: 46 },
  { x: 62, y: 46 },
  { x: 14, y: 78 },
  { x: 86, y: 46 },
  { x: 62, y: 78 },
  { x: 38, y: 46 },
  { x: 86, y: 78 },
  { x: 38, y: 78 },
];

// Two horizontal aisles, three passages between the islands and the entrance.
// Use a 1200×800 grid for pathfinding, with corners on walkMap's 8px cells.
const floor = walkableArea({ width: 1200, height: 800 }, [
  [56, 312, 1144, 384],
  [56, 568, 1144, 648],
  [296, 384, 328, 568],
  [584, 384, 616, 568],
  [872, 384, 904, 568],
  [336, 648, 792, 768],
]);
const pixels = (p: Point) => ({ x: p.x * 12, y: p.y * 8 });
const percent = (p: Point) => ({ x: p.x / 12, y: p.y / 8 });
const speed = 41;
export const distance = (a: Point, b: Point) => Math.hypot((a.x - b.x) * 1.5, a.y - b.y);
export const onFloor = (p: Point) => (floor.onPath(pixels(p)) ? p : percent(floor.pavement(pixels(p))));

export function steer(from: Point, input: Point, seconds: number): Point {
  if (!input.x && !input.y) return from;
  const step = (seconds * speed * 8) / Math.max(1, Math.hypot(input.x, input.y));
  return percent(floor.slide(pixels(from), step * input.x, step * input.y));
}

export function routeTo(from: Point, to: Point): Point[] {
  return floor.routeTo(pixels(from), pixels(to)).map(percent);
}

export function approach(from: Point, to: Point, seconds: number): Point {
  const length = distance(from, to);
  const step = seconds * speed * 1.6;
  if (length <= step) return to;
  return { x: from.x + ((to.x - from.x) * step) / length, y: from.y + ((to.y - from.y) * step) / length };
}
