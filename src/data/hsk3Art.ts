import type { hsk3Sheets } from './hsk3Sheets';

type Tile = readonly [sheet: keyof typeof hsk3Sheets, cell: number];

// Thứ tự các ô trùng với thứ tự trong bài. Hai phần của Bài 12 dùng cùng bộ bốn mùa.
export const hsk3Groups = {
  sports: [
    ['activities', 1], ['activities', 2], ['activities', 3],
    ['activities', 4], ['activities', 5], ['activities', 6],
  ],
  workplace: [
    ['activities', 7], ['activities', 8], ['activities', 9],
    ['activities', 10], ['activities', 11], ['activities', 12],
  ],
  seasons: [['seasons', 3], ['seasons', 4], ['seasons', 5], ['seasons', 6]],
  emotions: [
    ['portraits', 10], ['portraits', 11], ['portraits', 12], ['portraits', 13],
    ['portraits', 14], ['portraits', 15], ['portraits', 16],
  ],
  customs: [
    ['customs', 1], ['customs', 2], ['customs', 3],
    ['customs', 4], ['customs', 5], ['customs', 6],
  ],
} satisfies Record<string, Tile[]>;

export type Hsk3Picture = {
  page: number;
  alt: string;
  art: Tile | keyof typeof hsk3Groups | 'timetable' | 'badLuck';
};
