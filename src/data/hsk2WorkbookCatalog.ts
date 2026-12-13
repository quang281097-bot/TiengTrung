import { HSK2_WB_L1_DATA } from './hsk2WorkbookL1Data';
import { HSK2_WB_L2_DATA } from './hsk2WorkbookL2Data';
import { HSK2_WB_L3_DATA } from './hsk2WorkbookL3Data';
import { HSK2_WB_L4_DATA } from './hsk2WorkbookL4Data';
import { HSK2_WB_L5_DATA } from './hsk2WorkbookL5Data';
import { HSK2_WB_L6_DATA } from './hsk2WorkbookL6Data';
import { HSK2_WB_L7_DATA } from './hsk2WorkbookL7Data';
import { HSK2_WB_L8_DATA } from './hsk2WorkbookL8Data';
import { HSK2_WB_L9_DATA } from './hsk2WorkbookL9Data';
import { HSK2_WB_L10_DATA } from './hsk2WorkbookL10Data';
import { HSK2_WB_L11_DATA } from './hsk2WorkbookL11Data';
import { HSK2_WB_L12_DATA } from './hsk2WorkbookL12Data';
import { HSK2_WB_L13_DATA } from './hsk2WorkbookL13Data';
import { HSK2_WB_L14_DATA } from './hsk2WorkbookL14Data';
import { HSK2_WB_L15_DATA } from './hsk2WorkbookL15Data';
import type { Hsk2WorkbookLessonData } from './hsk2WorkbookTypes';

const HSK2_WORKBOOK_REGISTRY: Partial<Record<number, Hsk2WorkbookLessonData>> = {
  1: HSK2_WB_L1_DATA,
  2: HSK2_WB_L2_DATA,
  3: HSK2_WB_L3_DATA,
  4: HSK2_WB_L4_DATA,
  5: HSK2_WB_L5_DATA,
  6: HSK2_WB_L6_DATA,
  7: HSK2_WB_L7_DATA,
  8: HSK2_WB_L8_DATA,
  9: HSK2_WB_L9_DATA,
  10: HSK2_WB_L10_DATA,
  11: HSK2_WB_L11_DATA,
  12: HSK2_WB_L12_DATA,
  13: HSK2_WB_L13_DATA,
  14: HSK2_WB_L14_DATA,
  15: HSK2_WB_L15_DATA,
};

export function getHsk2WorkbookLesson(lessonNumber: number): Hsk2WorkbookLessonData | null {
  return HSK2_WORKBOOK_REGISTRY[lessonNumber] ?? null;
}
