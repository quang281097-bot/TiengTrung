import { HSK5_H51001 } from './hsk5H51001';
import { HSK5_H51002 } from './hsk5H51002';
import type { Hsk5Exam } from './hsk5Types';

export * from './hsk5Types';

export const HSK5_EXAMS: Hsk5Exam[] = [HSK5_H51001, HSK5_H51002];

export function getHsk5ExamById(id: string): Hsk5Exam | undefined {
  return HSK5_EXAMS.find((exam) => exam.id === id);
}
