import { HSK2_WB_L1_DATA } from './hsk2WorkbookL1Data';
import type { Hsk2WorkbookLessonData } from './hsk2WorkbookTypes';

const HSK2_WORKBOOK_REGISTRY: Partial<Record<number, Hsk2WorkbookLessonData>> = {
  1: HSK2_WB_L1_DATA,
};

export function getHsk2WorkbookLesson(lessonNumber: number): Hsk2WorkbookLessonData | null {
  return HSK2_WORKBOOK_REGISTRY[lessonNumber] ?? null;
}
