import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';
import { HSK1_WB_L4_DATA } from './hsk1WorkbookL4Data';
import { HSK1_WB_L5_DATA } from './hsk1WorkbookL5Data';
import { HSK1_WB_L6_DATA } from './hsk1WorkbookL6Data';
import { HSK1_WB_L7_DATA } from './hsk1WorkbookL7Data';
import { HSK1_WB_L8_DATA } from './hsk1WorkbookL8Data';
import { HSK1_WB_L9_DATA } from './hsk1WorkbookL9Data';
import { HSK1_WB_L10_DATA } from './hsk1WorkbookL10Data';
import { HSK1_WB_L11_DATA } from './hsk1WorkbookL11Data';
import { HSK1_WB_L12_DATA } from './hsk1WorkbookL12Data';
import { HSK1_WB_L13_DATA } from './hsk1WorkbookL13Data';
import { HSK1_WB_L14_DATA } from './hsk1WorkbookL14Data';
import { HSK1_WB_L15_DATA } from './hsk1WorkbookL15Data';

const HSK1_WORKBOOK_FULL_REGISTRY: Partial<Record<number, Hsk1WorkbookFullLessonData>> = {
  4: HSK1_WB_L4_DATA,
  5: HSK1_WB_L5_DATA,
  6: HSK1_WB_L6_DATA,
  7: HSK1_WB_L7_DATA,
  8: HSK1_WB_L8_DATA,
  9: HSK1_WB_L9_DATA,
  10: HSK1_WB_L10_DATA,
  11: HSK1_WB_L11_DATA,
  12: HSK1_WB_L12_DATA,
  13: HSK1_WB_L13_DATA,
  14: HSK1_WB_L14_DATA,
  15: HSK1_WB_L15_DATA,
};

export function getHsk1WorkbookFullLesson(lessonNumber: number): Hsk1WorkbookFullLessonData | null {
  return HSK1_WORKBOOK_FULL_REGISTRY[lessonNumber] ?? null;
}
