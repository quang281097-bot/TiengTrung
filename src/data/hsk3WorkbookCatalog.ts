import { HSK3_WB_L1_DATA } from './hsk3WorkbookL1Data';
import { HSK3_WB_L2_DATA } from './hsk3WorkbookL2Data';
import { HSK3_WB_L3_DATA } from './hsk3WorkbookL3Data';
import { HSK3_WB_L4_DATA } from './hsk3WorkbookL4Data';
import { HSK3_WB_L5_DATA } from './hsk3WorkbookL5Data';
import { HSK3_WB_L6_DATA } from './hsk3WorkbookL6Data';
import { HSK3_WB_L7_DATA } from './hsk3WorkbookL7Data';
import { HSK3_WB_L8_DATA } from './hsk3WorkbookL8Data';
import { HSK3_WB_L9_DATA } from './hsk3WorkbookL9Data';
import { HSK3_WB_L10_DATA } from './hsk3WorkbookL10Data';
import { HSK3_WB_L11_DATA } from './hsk3WorkbookL11Data';
import { HSK3_WB_L12_DATA } from './hsk3WorkbookL12Data';
import { HSK3_WB_L13_DATA } from './hsk3WorkbookL13Data';
import { HSK3_WB_L14_DATA } from './hsk3WorkbookL14Data';
import { HSK3_WB_L15_DATA } from './hsk3WorkbookL15Data';
import { HSK3_WB_L16_DATA } from './hsk3WorkbookL16Data';
import { HSK3_WB_L17_DATA } from './hsk3WorkbookL17Data';
import { HSK3_WB_L18_DATA } from './hsk3WorkbookL18Data';
import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

const HSK3_WORKBOOK_REGISTRY: Partial<Record<number, Hsk3WorkbookLessonData>> = {
  1: HSK3_WB_L1_DATA,
  2: HSK3_WB_L2_DATA,
  3: HSK3_WB_L3_DATA,
  4: HSK3_WB_L4_DATA,
  5: HSK3_WB_L5_DATA,
  6: HSK3_WB_L6_DATA,
  7: HSK3_WB_L7_DATA,
  8: HSK3_WB_L8_DATA,
  9: HSK3_WB_L9_DATA,
  10: HSK3_WB_L10_DATA,
  11: HSK3_WB_L11_DATA,
  12: HSK3_WB_L12_DATA,
  13: HSK3_WB_L13_DATA,
  14: HSK3_WB_L14_DATA,
  15: HSK3_WB_L15_DATA,
  16: HSK3_WB_L16_DATA,
  17: HSK3_WB_L17_DATA,
  18: HSK3_WB_L18_DATA,
};

export function getHsk3WorkbookLesson(lessonNumber: number): Hsk3WorkbookLessonData | null {
  return HSK3_WORKBOOK_REGISTRY[lessonNumber] ?? null;
}
