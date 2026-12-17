import { walkableArea } from '../life/walkMap';
import type { Game } from '../life/model';

// Foot positions on the 3:2 cafe map. The central aisle connects all four rugs.
export const cafeSize = { width: 480, height: 320 };
export const cafeFloor = walkableArea(cafeSize, [
  [40, 136, 448, 148],
  [40, 196, 448, 220],
  [64, 272, 416, 304],
  [176, 136, 288, 304],
  [40, 136, 64, 272],
  [408, 136, 448, 272],
]);

export type CafeTable = NonNullable<Game['cafeTable']>;
export const seats: { number: CafeTable; x: number; y: number }[] = [
  { number: 1, x: 120, y: 162 },
  { number: 2, x: 352, y: 162 },
  { number: 3, x: 120, y: 237 },
  { number: 4, x: 352, y: 237 },
];
export const cafeDoor = { x: 238, y: 280, table: undefined, label: 'Ra phố' };
export const counter = { x: 232, y: 144, table: undefined, label: 'Quầy phục vụ' };
export const tableStops = seats.map(({ number, x, y }) => ({
  x: x < 240 ? 182 : 284,
  y: y + 16,
  table: number,
  label: 'Bàn ' + number,
}));
export const destinations = [counter, ...tableStops, cafeDoor];
