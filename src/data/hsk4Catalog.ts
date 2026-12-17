import type { DialoguePractice } from './hsk2Types';

// Hai tập dùng số trang riêng. Chỉ nạp nội dung của bài được yêu cầu.
export type Hsk4Word = {
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  proper?: boolean;
};

export type Hsk4Section = {
  title: string;
  page: number;
  grammar: {
    form: string;
    category: string;
    sourcePages: [number, number?];
    explanation: string[];
    markers: string[];
    lineIndex: number;
    dialoguePractice?: DialoguePractice & { editorNote?: string };
    practice: {
      prompt: string;
      choices: string[];
      answer: number;
      parts: string[];
      meaningVi: string;
    };
    drill: { prompt: string; answer: string; meaningVi: string };
  };
  summaryVi: string;
  comprehension: { prompt: string; options: string[]; answer: number };
  lines: {
    speaker?: string;
    hanzi: string;
    pinyin: string;
    meaningVi: string;
    sourceNote?: string;
    xiaoyuTip?: { page: number; hanzi: string; pinyin: string; meaningVi: string; editorNote?: string };
  }[];
  words: Hsk4Word[];
};

export type Hsk4Options = { choices: string[]; answers: number[] };

export type Hsk4Lesson = {
  lessonNumber: number;
  volume: string;
  pageRange: string;
  titleZh: string;
  titleVi: string;
  titlePinyin: string;
  goals: string[];
  warmup: Hsk4Options & {
    flavors?: Hsk4Options;
    prompts: { hanzi: string; meaningVi: string }[];
  };
  comprehensive: {
    pages: number[];
    banks: (Hsk4Options & { questions: string[] })[];
    paragraph: Hsk4Options & { text: string };
    pictures: string[];
    examples: string[];
    editorNote?: string;
  };
  sections: Hsk4Section[];
};

export const hsk4LessonNumbers = Array.from({ length: 20 }, (_, index) => index + 1);

export async function loadHsk4Lesson(number: number): Promise<Hsk4Lesson> {
  if (!hsk4LessonNumbers.includes(number)) throw new RangeError('Số bài HSK 4 không hợp lệ.');
  return (await import(`./hsk4/${number}.json`)).default;
}

