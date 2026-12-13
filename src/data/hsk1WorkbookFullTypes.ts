import type { CropRect } from './hsk1Lesson1Data';
import type { WbPictureCard } from './hsk1WorkbookL1Data';

export const HSK1_WB_FULL_PAGE_WIDTH = 978;
export const HSK1_WB_FULL_PAGE_HEIGHT = 1417.5;

export type Hsk1WbClassroomTableRow = {
  col1Zh: string;
  col2Text: string;
  meaningVi?: string;
  speakText: string;
};

export type Hsk1WbDrillWord = {
  display: string;
  pinyin?: string;
  meaningVi?: string;
  speakText: string;
};

export type Hsk1WbListenPairItem = {
  id: string;
  numLabel: string;
  optionA: string;
  optionB: string;
  correctOption: 'A' | 'B';
  speakText: string;
  speakPinyin: string;
};

export type Hsk1WbClassroomBlock = {
  id: string;
  badge: string; // e.g. "1", "2", "汉字"
  titleZh: string;
  titleEn: string;
  titleVi: string;
  descZh: string;
  descVi: string;
  tableHeaders?: [string, string];
  tableRows?: Hsk1WbClassroomTableRow[];
  drillTitleZh?: string;
  drillTitleVi?: string;
  drills?: Hsk1WbDrillWord[];
  pictures?: WbPictureCard[];
  listenPairsTitleZh?: string;
  listenPairsTitleVi?: string;
  listenPairs?: Hsk1WbListenPairItem[];
};

export type Hsk1WbPicChoiceItem = {
  num: number;
  transcriptZh: string;
  transcriptPinyin: string;
  transcriptVi: string;
  options: { key: 'A' | 'B' | 'C'; crop: CropRect }[];
  correctKey: 'A' | 'B' | 'C';
};

export type Hsk1WbTextMcqOption = {
  key: 'A' | 'B' | 'C';
  zh: string;
  pinyin: string;
  vi: string;
};

export type Hsk1WbListenQuestionItem = {
  num: number;
  promptZh: string;
  promptPinyin: string;
  promptVi: string;
  questionZh?: string;
  questionPinyin?: string;
  questionVi?: string;
  options: Hsk1WbTextMcqOption[];
  correctKey: 'A' | 'B' | 'C';
};

export type Hsk1WbSharedPic = {
  key: 'A' | 'B' | 'C' | 'D';
  crop: CropRect;
  captionVi?: string;
};

export type Hsk1WbListenDialoguePicItem = {
  num: number;
  lines: { speaker: string; zh: string; pinyin: string; vi: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
};

export type Hsk1WbReadPicMatchItem = {
  num: number;
  sentenceZh: string;
  sentencePinyin: string;
  sentenceVi: string;
  correctKey: 'A' | 'B' | 'C' | 'D';
};

export type Hsk1WbReadSentenceOption = {
  key: 'A' | 'B' | 'C' | 'D';
  zh: string;
  pinyin: string;
  vi: string;
};

export type Hsk1WbReadSentenceMatchItem = {
  num: number;
  zh: string;
  pinyin: string;
  vi: string;
  correctKey: 'A' | 'B' | 'C' | 'D';
};

export type Hsk1WbReadBlankOption = {
  key: 'A' | 'B' | 'C';
  zh: string;
  pinyin: string;
  vi: string;
};

export type Hsk1WbReadBlankItem = {
  num: number;
  lines: { speaker?: string; zh: string; pinyin: string; vi: string }[];
  correctKey: 'A' | 'B' | 'C';
};

export type Hsk1WbReadCompItem = {
  num: number;
  passageZh: string;
  passagePinyin: string;
  passageVi: string;
  questionZh: string;
  questionPinyin: string;
  questionVi: string;
  options: Hsk1WbTextMcqOption[];
  correctKey: 'A' | 'B' | 'C';
};

export type Hsk1WorkbookFullLessonData = {
  lessonNumber: number;
  imageFolder: string;
  titleZh: string;
  titlePinyin: string;
  titleEn: string;
  titleVi: string;
  pageRange: string;

  /* Section A: 小语讲堂 (Pronunciation / Listen-Read-Practice / Characters) */
  classroomAudio: {
    trackLabel: string;
    src: string;
    titleVi: string;
  }[];
  classroomBlocks: Hsk1WbClassroomBlock[];

  /* Section B: 模拟测练 (20 HSK 1-style questions: Q1–10 Listening, Q11–20 Reading) */
  listeningAudio: {
    trackLabel: string;
    src: string;
    titleVi: string;
  };
  listening: {
    part1: Hsk1WbPicChoiceItem[]; // Q1–3
    part2: Hsk1WbListenQuestionItem[]; // Q4–5
    part3Pictures: Hsk1WbSharedPic[];
    part3: Hsk1WbListenDialoguePicItem[]; // Q6–8
    part4: Hsk1WbListenQuestionItem[]; // Q9–10
  };
  reading: {
    part1Pictures: Hsk1WbSharedPic[];
    part1: Hsk1WbReadPicMatchItem[]; // Q11–13
    part2Options: Hsk1WbReadSentenceOption[];
    part2: Hsk1WbReadSentenceMatchItem[]; // Q14–16
    part3Options: Hsk1WbReadBlankOption[];
    part3: Hsk1WbReadBlankItem[]; // Q17–18
    part4: Hsk1WbReadCompItem[]; // Q19–20
  };
};
