import type { hsk2Sheets } from './hsk2Sheets';
import type { hsk3Sheets } from './hsk3Sheets';

export type WarmupTerm = [hanzi: string, pinyin: string, meaningVi: string];

export type WarmupArt = (
  | { level: 2; tile: [keyof typeof hsk2Sheets, number] }
  | { level: 3; tile: [keyof typeof hsk3Sheets, number] }
) & { alt: string };

export type WarmupItem = {
  answer: string;
  picture?: WarmupArt | 'left' | 'right';
  prompt?: WarmupTerm;
  pin?: [x: number, y: number, labelX: number, labelY: number];
};

export type WarmupMatch = {
  title: string;
  words: WarmupTerm[];
  items: WarmupItem[];
  diagram?: WarmupArt;
};

export type WarmupPractice = {
  title: string;
  questions: WarmupTerm[];
  pictures?: WarmupArt[];
  columns?: string[];
};

export type LessonWarmup = [WarmupMatch, WarmupMatch | WarmupPractice];

// Mỗi cấp có 5 bảng tranh khởi động, mỗi bảng gồm 16 ô đếm theo hàng.
const sheets = ['warmup-1', 'warmup-2', 'warmup-3', 'warmup-4', 'warmup-5'] as const;
export function warmupPicture(level: 2 | 3, number: number, alt: string): WarmupArt {
  const sheet = sheets[Math.floor((number - 1) / 16)];
  return { level, tile: [sheet, (number - 1) % 16 + 1], alt };
}

export function pictures(level: 2 | 3, start: number, words: WarmupTerm[], clues: [answer: string, alt: string][]): WarmupMatch {
  return {
    title: 'Chọn từ hoặc cụm từ phù hợp với từng tranh',
    words,
    items: clues.map(([answer, alt], i) => ({ answer, picture: warmupPicture(level, start + i, alt) })),
  };
}
