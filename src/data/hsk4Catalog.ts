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
  grammar: { form: string; explanation: string };
  summaryVi: string;
  comprehension: { prompt: string; options: string[]; answer: number };
  lines: { speaker?: string; hanzi: string; pinyin: string }[];
  words: Hsk4Word[];
};

export type Hsk4Lesson = {
  lessonNumber: number;
  volume: string;
  pageRange: string;
  titleZh: string;
  titleVi: string;
  titlePinyin: string;
  sections: Hsk4Section[];
};

export const hsk4LessonNumbers = Array.from({ length: 20 }, (_, index) => index + 1);

export async function loadHsk4Lesson(number: number): Promise<Hsk4Lesson> {
  if (!hsk4LessonNumbers.includes(number)) throw new RangeError('Số bài HSK 4 không hợp lệ.');
  return (await import(`./hsk4/${number}.json`)).default;
}

