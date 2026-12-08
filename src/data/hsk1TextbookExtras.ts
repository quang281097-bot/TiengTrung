import { HSK1_EXTRAS_L3_TO_L5 } from './hsk1ExtrasL3ToL5';
import { HSK1_EXTRAS_L6_TO_L8 } from './hsk1ExtrasL6ToL8';
import { HSK1_EXTRAS_L9_TO_L11 } from './hsk1ExtrasL9ToL11';
import { HSK1_EXTRAS_L12_TO_L15 } from './hsk1ExtrasL12ToL15';
import type { Hsk1LessonTextbookExtras } from './hsk1ExtrasTypes';

export const HSK1_TEXTBOOK_EXTRAS: Partial<Record<number, Hsk1LessonTextbookExtras>> = {
  ...HSK1_EXTRAS_L3_TO_L5,
  ...HSK1_EXTRAS_L6_TO_L8,
  ...HSK1_EXTRAS_L9_TO_L11,
  ...HSK1_EXTRAS_L12_TO_L15,
};

export function getHsk1LessonExtras(lessonNumber: number): Hsk1LessonTextbookExtras | undefined {
  return HSK1_TEXTBOOK_EXTRAS[lessonNumber];
}
