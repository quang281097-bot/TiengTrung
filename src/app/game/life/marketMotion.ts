// Positions are the point between the wheels on the floor, in percent of the scene.
export type Point = { x: number; y: number };
export const entry: Point = { x: 46, y: 81 };
export const checkoutStop: Point = { x: 86, y: 51 };
export const stops: Point[] = [
  { x: 38, y: 46 }, // Vegetables
  { x: 19, y: 51 }, // Eggs and milk
  { x: 63, y: 63 }, // Rice and oil
  { x: 71, y: 44 }, // Meat
  { x: 59, y: 78 }, // Drinks
  { x: 56, y: 43 }, // Fruit
  { x: 35, y: 79 }, // Household goods
  { x: 30, y: 62 }, // Condiments
];

const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(n, high));
const aspect = 16 / 9;
const speed = 41; // Percent of the scene height travelled per second.
export const distance = (a: Point, b: Point) => Math.hypot((a.x - b.x) * aspect, a.y - b.y);

// The cross aisle runs the width of the shop. Below it the two low shelf islands
// leave a central corridor. Allow sliding along their edges when moving diagonally.
const crossEnd = 65;
const inMiddle = (x: number) => x >= 35 && x <= 60;
export function onFloor(p: Point): Point {
  const y = clamp(p.y, 41, 91);
  return { x: y <= crossEnd ? clamp(p.x, 13, 87) : clamp(p.x, 35, 60), y };
}

export function steer(from: Point, input: Point, seconds: number): Point {
  const length = Math.max(1, Math.hypot(input.x, input.y));
  const step = (seconds * speed) / length;
  const x = from.x + (step * input.x) / aspect;
  let y = from.y + step * input.y;
  if (from.y <= crossEnd && y > crossEnd && !inMiddle(x)) y = crossEnd;
  return onFloor({ x, y });
}

// Route clicks around the corners instead of cutting across a shelf.
export function routeTo(from: Point, to: Point): Point[] {
  const goal = onFloor(to);
  if (from.y > crossEnd && !inMiddle(goal.x)) return [{ x: from.x, y: 60 }, goal];
  if (!inMiddle(from.x) && goal.y > crossEnd) return [{ x: goal.x, y: 60 }, goal];
  return [goal];
}

export function approach(from: Point, to: Point, seconds: number): Point {
  const length = distance(from, to);
  const step = seconds * speed * 1.6;
  if (length <= step) return to;
  return { x: from.x + ((to.x - from.x) * step) / length, y: from.y + ((to.y - from.y) * step) / length };
}
