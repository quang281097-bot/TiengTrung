import type { CropRect } from './hsk3Types';

export const HSK3_WB_PAGE_WIDTH = 595;
export const HSK3_WB_PAGE_HEIGHT = 842;

export type Hsk3WbSimilarPair = {
  charA: string;
  charAPinyin: string;
  charB: string;
  charBPinyin: string;
  diffHintVi: string;
  wordsA: string[];
  sentenceA: string;
  sentenceAVi: string;
  wordsB: string[];
  sentenceB: string;
  sentenceBVi: string;
};

export type Hsk3WbPolyphonicItem = {
  char: string;
  readings: {
    wordZh: string;
    pinyin: string;
    meaningVi: string;
    sentenceZh: string;
    sentenceVi: string;
  }[];
};

export type Hsk3WbThemeGroup = {
  themeZh: string;
  themeEn: string;
  themeVi: string;
  words: string[];
};

export type Hsk3WbWordDetail = {
  zh: string;
  pinyin: string;
  pos: string;
  meaningVi: string;
  collocationZh: string;
  exampleZh: string;
  dialogueA: string;
  dialogueB: string;
};

export type Hsk3WbSharedPic = {
  key: 'A' | 'B' | 'C' | 'D';
  crop: CropRect;
  captionVi: string;
};

export type Hsk3WbListenPicMatchItem = {
  num: number;
  lines: { speaker: string; zh: string; pinyin: string; vi: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
};

export type Hsk3WbMcqOption = {
  key: 'A' | 'B' | 'C';
  zh: string;
  pinyin: string;
  vi: string;
};

export type Hsk3WbListenMcqItem = {
  num: number;
  lines: { speaker?: string; zh: string; pinyin: string; vi: string }[];
  questionZh: string;
  questionPinyin: string;
  questionVi: string;
  options: Hsk3WbMcqOption[];
  correctKey: 'A' | 'B' | 'C';
};

export type Hsk3WbMatchOptionF = {
  key: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  zh: string;
  pinyin: string;
  vi: string;
};

export type Hsk3WbReadMatchItem = {
  num: number;
  zh: string;
  pinyin: string;
  vi: string;
  correctKey: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
};

export type Hsk3WbReadBlankItem = {
  num: number;
  lines: { speaker?: string; zh: string; pinyin: string; vi: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
};

export type Hsk3WbReadCompItem = {
  num: number;
  passageZh: string;
  passagePinyin: string;
  passageVi: string;
  questionZh: string;
  questionPinyin: string;
  questionVi: string;
  options: Hsk3WbMcqOption[];
  correctKey: 'A' | 'B' | 'C';
};

export type Hsk3WbWriteCharItem = {
  num: number;
  beforeBlankZh: string;
  afterBlankZh: string;
  targetPinyin: string;
  fullPinyin: string;
  meaningVi: string;
  answerChar: string;
};

export type Hsk3WbWriteSentenceItem = {
  num: number;
  givenWord: string;
  givenWordPinyin: string;
  givenWordVi: string;
  crop: CropRect;
  sampleSentenceZh: string;
  sampleSentencePinyin: string;
  sampleSentenceVi: string;
};

export type Hsk3WorkbookLessonData = {
  lessonNumber: number;
  imageFolder: string;
  titleZh: string;
  titlePinyin: string;
  titleEn: string;
  titleVi: string;
  pageRange: string;
  audioSrc: string;
  audioTitleVi: string;

  /* Section A: 小语讲堂 (Pages 1–3) */
  similarPair: Hsk3WbSimilarPair;
  polyphonic: Hsk3WbPolyphonicItem;
  wordBankThemes: Hsk3WbThemeGroup[];
  wordBankDetails: Hsk3WbWordDetail[];

  /* Section B: 模拟测练 (30 HSK 3-style questions) */
  listening: {
    part1Pictures: Hsk3WbSharedPic[];
    part1: Hsk3WbListenPicMatchItem[]; // Q1–3
    part2: Hsk3WbListenMcqItem[]; // Q4–6 (dialogues)
    part3: Hsk3WbListenMcqItem[]; // Q7–10 (passages)
  };
  reading: {
    part1Options: Hsk3WbMatchOptionF[]; // A–F
    part1: Hsk3WbReadMatchItem[]; // Q11–15
    part2WordBank: Hsk3WbMatchOptionF[]; // A–F
    part2: Hsk3WbReadBlankItem[]; // Q16–20
    part3: Hsk3WbReadCompItem[]; // Q21–24
  };
  writing: {
    part1: Hsk3WbWriteCharItem[]; // Q25–27
    part2: Hsk3WbWriteSentenceItem[]; // Q28–30
  };
};
