import { HANBAN_2018_SUMMARIES } from './hsk5Hanban2018';

export type Hsk5SectionKey = 'listening' | 'reading' | 'writing';

export type ChoiceLetter = 'A' | 'B' | 'C' | 'D';

export type ChoiceOptions = Record<ChoiceLetter, string>;

export type Hsk5ListeningQuestion = {
  number: number;
  part: 1 | 2;
  options: ChoiceOptions;
  answer: ChoiceLetter;
  /** Transcript of single-question dialogue (Q1–30). For Q31–45, passage transcript lives on the group. */
  transcript?: string[];
  /** Question spoken by narrator in audio (shown in Review mode). */
  questionPrompt: string;
  /** Vietnamese explanation of why the correct answer is right (shown in Review mode). */
  explanationVi?: string;
};

export type Hsk5ListeningGroup = {
  id: string;
  part: 1 | 2;
  rangeLabel: string;
  /** Shared dialogue/passage transcript for grouped questions (Q31–45). */
  sharedTranscript?: string[];
  questions: Hsk5ListeningQuestion[];
};

export type Hsk5ReadingClozeGroup = {
  id: string;
  rangeLabel: string;
  /** Paragraphs with numbered blanks formatted as __46__, __47__, etc. */
  paragraphs: string[];
  questions: {
    number: number;
    options: ChoiceOptions;
    answer: ChoiceLetter;
    explanationVi?: string;
  }[];
};

export type Hsk5ReadingSingleQuestion = {
  number: number;
  passage: string;
  options: ChoiceOptions;
  answer: ChoiceLetter;
  explanationVi?: string;
};

export type Hsk5ReadingPassageGroup = {
  id: string;
  rangeLabel: string;
  /** Paragraphs; underlined phrase can be wrapped with [[u]]...[[/u]] */
  paragraphs: string[];
  questions: {
    number: number;
    prompt: string;
    options: ChoiceOptions;
    answer: ChoiceLetter;
    explanationVi?: string;
  }[];
};

export type Hsk5WritingOrderQuestion = {
  number: number;
  words: string[];
  acceptedAnswers: string[];
  explanationVi?: string;
};

export type Hsk5WritingKeywordEssay = {
  number: 99;
  instruction: string;
  keywords: string[];
  sampleEssay: string;
  sampleTranslationVi: string;
};

export type Hsk5WritingPictureEssay = {
  number: 100;
  instruction: string;
  imageUrl: string;
  imageAlt: string;
  sceneHintVi: string;
  sampleEssay: string;
  sampleTranslationVi: string;
};

export type Hsk5Exam = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  sourceLabel: string;
  sourceUrl: string;
  audioUrl: string;
  pdfDriveUrl: string;
  mp3DriveUrl: string;
  sectionDurationsSec: Record<Hsk5SectionKey, number>;
  listening: {
    totalQuestions: 45;
    groups: Hsk5ListeningGroup[];
  };
  reading: {
    totalQuestions: 45;
    part1Cloze: Hsk5ReadingClozeGroup[];
    part2Single: Hsk5ReadingSingleQuestion[];
    part3Passages: Hsk5ReadingPassageGroup[];
  };
  writing: {
    totalQuestions: 10;
    part1Order: Hsk5WritingOrderQuestion[];
    part2Keyword: Hsk5WritingKeywordEssay;
    part2Picture: Hsk5WritingPictureEssay;
  };
};

export type Hsk5ExamSummary = {
  id: string;
  index: number;
  code: string;
  shortTitle: string;
  title: string;
  hasTranscript: boolean;
  listeningMinutes?: number;
  audioUrl: string;
  pdfDriveUrl: string;
  mp3DriveUrl: string;
  q99TopicHintVi: string;
};

export type Hsk5ArchiveItem = {
  index: number;
  code: string;
  title: string;
  pdfUrl: string;
  mp3Url: string;
  interactiveExamId?: string;
};

export const HSK5_SECTION_META: Record<
  Hsk5SectionKey,
  {
    key: Hsk5SectionKey;
    order: number;
    titleVi: string;
    hanzi: string;
    questionCount: number;
    questionRange: [number, number];
    defaultMinutes: number;
    descriptionVi: string;
  }
> = {
  listening: {
    key: 'listening',
    order: 1,
    titleVi: 'Phần 1 · Nghe hiểu',
    hanzi: '听力',
    questionCount: 45,
    questionRange: [1, 45],
    defaultMinutes: 30,
    descriptionVi: 'Câu 1–45 · Audio chuẩn phòng thu Hanban · Tự chuyển phần khi hết giờ',
  },
  reading: {
    key: 'reading',
    order: 2,
    titleVi: 'Phần 2 · Đọc hiểu',
    hanzi: '阅读',
    questionCount: 45,
    questionRange: [46, 90],
    defaultMinutes: 45,
    descriptionVi: 'Câu 46–90 · Điền từ (46–60), Chọn câu đồng nghĩa (61–70), Đọc đoạn văn (71–90)',
  },
  writing: {
    key: 'writing',
    order: 3,
    titleVi: 'Phần 3 · Viết',
    hanzi: '书写',
    questionCount: 10,
    questionRange: [91, 100],
    defaultMinutes: 40,
    descriptionVi: 'Câu 91–100 · Sắp xếp câu (91–98), Viết đoạn văn 5 từ cho sẵn (99) & theo tranh (100)',
  },
};

export const HSK5_SECTION_ORDER: Hsk5SectionKey[] = ['listening', 'reading', 'writing'];

export const HSK5_NGUYENKHOI_ARCHIVE: Hsk5ArchiveItem[] = [
  {
    index: 1,
    code: 'H51001',
    title: 'Đề thi thử HSK 5 số 1 (Chuẩn Hanban H51001)',
    pdfUrl: 'https://drive.google.com/file/d/1stZi-t7-mDWa_FAjkHtXtFo85vJdTy5G/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1xdgxop1QeOJoy2IIHDn3P1g_qnz9mEtU/view?usp=sharing',
    interactiveExamId: 'h51001',
  },
  {
    index: 2,
    code: 'H51002',
    title: 'Đề thi thử HSK 5 số 2 (Chuẩn Hanban H51002)',
    pdfUrl: 'https://drive.google.com/file/d/1kzwIuuWIWvOWUVB2V_qq7XNHkNEh_9mk/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/11zUjGvQaCcSD2-TTx0mwUA7ZkLUzw-JM/view?usp=sharing',
    interactiveExamId: 'h51002',
  },
  {
    index: 3,
    code: 'H51003',
    title: 'Đề thi thử HSK 5 số 3 (Chuẩn Hanban H51003)',
    pdfUrl: 'https://drive.google.com/file/d/1Bmf4kn3FDQTMh5vzjdPHIzaEB4EZB4MV/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1SYrnTTs7wrJcAbqao04xui5iSYI0aSJD/view?usp=sharing',
    interactiveExamId: 'h51003',
  },
  {
    index: 4,
    code: 'H51004',
    title: 'Đề thi thử HSK 5 số 4 (Chuẩn Hanban H51004)',
    pdfUrl: 'https://drive.google.com/file/d/1vZU70bATOMF-Eg56yNFX5zMUGYx9W08t/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1xgutsBQKg89Br6hHb9KkEyQVfi4u1xva/view?usp=sharing',
    interactiveExamId: 'h51004',
  },
  {
    index: 5,
    code: 'H51005',
    title: 'Đề thi thử HSK 5 số 5 (Chuẩn Hanban H51005)',
    pdfUrl: 'https://drive.google.com/file/d/1MJVhlupgKej7ZXr4S9Cp7vTqL9WoR-HX/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1xI2-x5GHd1pNbwYB_Z3EB7adwfDFLjRI/view?usp=sharing',
    interactiveExamId: 'h51005',
  },
  {
    index: 6,
    code: 'H51006',
    title: 'Đề thi thử HSK 5 số 6 (Chuẩn Hanban H51006)',
    pdfUrl: 'https://drive.google.com/file/d/1PRPVkRGXBYaNEnYjzbjDbJsRtALQ4Ofr/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1ZT2xflejadPGeH1JoK-8HS7v03C5HmKG/view?usp=sharing',
    interactiveExamId: 'h51006',
  },
  {
    index: 7,
    code: 'H51008',
    title: 'Đề thi thử HSK 5 số 7 (Chuẩn Hanban H51008)',
    pdfUrl: 'https://drive.google.com/file/d/10D-qwZoJu8DkJVt3hraLZgX1HwEgA5CH/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1S9u59fw59DsU6iOVC26x_tLRJYfzoCeh/view?usp=sharing',
    interactiveExamId: 'h51008',
  },
  {
    index: 8,
    code: 'H51113',
    title: 'Đề thi thử HSK 5 số 8 (Chuẩn Hanban H51113)',
    pdfUrl: 'https://drive.google.com/file/d/1tymuUr_VYk3kIFKgjPJqNHnXW7dr3cIp/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1rvnJ5xBRzWcNB84FRQCqThD8Y8iyIbLC/view?usp=sharing',
    interactiveExamId: 'h51113',
  },
  {
    index: 9,
    code: 'H51328',
    title: 'Đề thi thử HSK 5 số 9 (Chuẩn Hanban H51328)',
    pdfUrl: 'https://drive.google.com/file/d/1OP_rK1fXHluPH2F8ZOuMy9NteIKs2huX/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1vbT1ofoIjkNYRUmJaulA7tRzkoLveXPO/view?usp=sharing',
    interactiveExamId: 'h51328',
  },
  {
    index: 10,
    code: 'H51329',
    title: 'Đề thi thử HSK 5 số 10 (Chuẩn Hanban H51329)',
    pdfUrl: 'https://drive.google.com/file/d/1yZuTGG2pa3pAaCjBId8nvc_0JdJAE5nV/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/11NmgVLndwq3rLGQ_HksIaxIF4PD-VeM2/view?usp=sharing',
    interactiveExamId: 'h51329',
  },
  {
    index: 11,
    code: 'H51332',
    title: 'Đề thi thử HSK 5 số 11 (Chuẩn Hanban H51332)',
    pdfUrl: 'https://drive.google.com/file/d/1EJF4k2-cnuzmgGjgPQDbW6lWFOQ8sMhf/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1hLyt8aqadYcJh5gLKuzU1fm9SO31YDGy/view?usp=sharing',
    interactiveExamId: 'h51332',
  },
  {
    index: 12,
    code: 'H51333',
    title: 'Đề thi thử HSK 5 số 12 (Chuẩn Hanban H51333)',
    pdfUrl: 'https://drive.google.com/file/d/1lFzbPr_mYF-kEPXnmfrgUmy0Rc8yqFlX/view?usp=sharing',
    mp3Url: 'https://drive.google.com/file/d/1CHCLPwYvp1F3KAmGFDTcQw_tp0Xn6iKa/view?usp=sharing',
    interactiveExamId: 'h51333',
  },
  ...HANBAN_2018_SUMMARIES.map(({ index, code, title, pdfDriveUrl, mp3DriveUrl, id }) => ({
    index, code, title, pdfUrl: pdfDriveUrl, mp3Url: mp3DriveUrl, interactiveExamId: id,
  })),
];

export function normalizeChineseSentence(input: string): string {
  return input
    .trim()
    .replace(/[\s。！？，、；：“”‘’"'.,!?;:（）()【】\[\]—\-·]/g, '')
    .toLowerCase();
}

export function countHanziChars(input: string): number {
  const matches = input.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

export function isWritingOrderCorrect(userText: string, acceptedAnswers: string[]): boolean {
  const normalized = normalizeChineseSentence(userText);
  if (!normalized) return false;
  return acceptedAnswers.some((ans) => normalizeChineseSentence(ans) === normalized);
}

export type Hsk5GradeReport = {
  listeningCorrect: number;
  listeningTotal: number;
  listeningScore: number;
  readingCorrect: number;
  readingTotal: number;
  readingScore: number;
  writingOrderCorrect: number;
  writingOrderTotal: number;
  q99UsedKeywords: string[];
  q99MissingKeywords: string[];
  q99CharCount: number;
  q99EstimatedScore: number; // out of 30
  q100CharCount: number;
  q100EstimatedScore: number; // out of 30
  writingScore: number; // out of 100
  totalScore: number; // out of 300 (for full) or section score (for single section)
  maxScore: number;
  passed: boolean;
  answeredCount: number;
  totalActiveQuestions: number;
};

export function gradeHsk5Attempt(
  exam: Hsk5Exam,
  activeSections: Hsk5SectionKey[],
  answers: Record<number, string>,
): Hsk5GradeReport {
  const hasListening = activeSections.includes('listening');
  const hasReading = activeSections.includes('reading');
  const hasWriting = activeSections.includes('writing');

  let listeningCorrect = 0;
  let readingCorrect = 0;
  let writingOrderCorrect = 0;
  let answeredCount = 0;

  if (hasListening) {
    for (const group of exam.listening.groups) {
      for (const q of group.questions) {
        const val = answers[q.number]?.trim();
        if (val) answeredCount += 1;
        if (val === q.answer) listeningCorrect += 1;
      }
    }
  }

  if (hasReading) {
    for (const g of exam.reading.part1Cloze) {
      for (const q of g.questions) {
        const val = answers[q.number]?.trim();
        if (val) answeredCount += 1;
        if (val === q.answer) readingCorrect += 1;
      }
    }
    for (const q of exam.reading.part2Single) {
      const val = answers[q.number]?.trim();
      if (val) answeredCount += 1;
      if (val === q.answer) readingCorrect += 1;
    }
    for (const g of exam.reading.part3Passages) {
      for (const q of g.questions) {
        const val = answers[q.number]?.trim();
        if (val) answeredCount += 1;
        if (val === q.answer) readingCorrect += 1;
      }
    }
  }

  let q99UsedKeywords: string[] = [];
  let q99MissingKeywords: string[] = [...exam.writing.part2Keyword.keywords];
  let q99CharCount = 0;
  let q99EstimatedScore = 0;
  let q100CharCount = 0;
  let q100EstimatedScore = 0;

  if (hasWriting) {
    for (const q of exam.writing.part1Order) {
      const val = answers[q.number]?.trim() ?? '';
      if (val) answeredCount += 1;
      if (isWritingOrderCorrect(val, q.acceptedAnswers)) {
        writingOrderCorrect += 1;
      }
    }

    const q99Text = answers[99]?.trim() ?? '';
    if (q99Text) answeredCount += 1;
    q99CharCount = countHanziChars(q99Text);
    q99UsedKeywords = exam.writing.part2Keyword.keywords.filter((kw) => q99Text.includes(kw));
    q99MissingKeywords = exam.writing.part2Keyword.keywords.filter((kw) => !q99Text.includes(kw));
    if (q99CharCount > 0) {
      const keywordPts = (q99UsedKeywords.length / exam.writing.part2Keyword.keywords.length) * 18;
      const lengthPts = Math.min(1, q99CharCount / 75) * 12;
      q99EstimatedScore = Math.round(keywordPts + lengthPts);
    }

    const q100Text = answers[100]?.trim() ?? '';
    if (q100Text) answeredCount += 1;
    q100CharCount = countHanziChars(q100Text);
    if (q100CharCount > 0) {
      q100EstimatedScore = Math.round(Math.min(1, q100CharCount / 75) * 26 + (q100CharCount >= 55 ? 4 : 0));
    }
  }

  const listeningScore = hasListening ? Math.round((listeningCorrect / 45) * 100) : 0;
  const readingScore = hasReading ? Math.round((readingCorrect / 45) * 100) : 0;
  const writingOrderPts = (writingOrderCorrect / 8) * 40;
  const writingScore = hasWriting
    ? Math.min(100, Math.round(writingOrderPts + q99EstimatedScore + q100EstimatedScore))
    : 0;

  const totalScore = listeningScore + readingScore + writingScore;
  const maxScore = activeSections.length * 100;
  const totalActiveQuestions =
    (hasListening ? 45 : 0) + (hasReading ? 45 : 0) + (hasWriting ? 10 : 0);

  return {
    listeningCorrect,
    listeningTotal: hasListening ? 45 : 0,
    listeningScore,
    readingCorrect,
    readingTotal: hasReading ? 45 : 0,
    readingScore,
    writingOrderCorrect,
    writingOrderTotal: hasWriting ? 8 : 0,
    q99UsedKeywords,
    q99MissingKeywords,
    q99CharCount,
    q99EstimatedScore,
    q100CharCount,
    q100EstimatedScore,
    writingScore,
    totalScore,
    maxScore,
    passed: maxScore > 0 ? totalScore >= maxScore * 0.6 : false,
    answeredCount,
    totalActiveQuestions,
  };
}
