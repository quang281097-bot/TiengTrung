import type { CropRect } from './hsk2Types';

export const HSK2_WB_PAGE_WIDTH = 978;
export const HSK2_WB_PAGE_HEIGHT = 1417.5;

export type Hsk2WbRadicalItem = {
  nameZh: string;
  namePinyin: string;
  radical: string;
  meaningVi: string;
  examples: { char: string; pinyin: string; meaningVi: string }[];
};

export type Hsk2WbTraceItem = {
  char: string;
  pinyin: string;
  phraseZh: string;
  phrasePinyin: string;
  phraseVi: string;
  sentenceZh: string;
  sentencePinyin: string;
  sentenceVi: string;
};

export type Hsk2WbWordExpansionCombo = {
  leftZh: string;
  leftPinyin: string;
  rightZh: string;
  rightPinyin: string;
  resultZh: string;
  resultPinyin: string;
  resultVi: string;
};

export type Hsk2WbFillBlankItem = {
  id: string;
  numLabel: string;
  beforeBlankZh: string;
  afterBlankZh: string;
  fullPinyin: string;
  meaningVi: string;
  answer: string;
  acceptedAnswers: string[];
};

export type Hsk2WbListenPicChoiceItem = {
  num: number;
  transcriptZh: string;
  transcriptPinyin: string;
  transcriptVi: string;
  options: { key: 'A' | 'B' | 'C'; crop: CropRect }[];
  correctKey: 'A' | 'B' | 'C';
};

export type Hsk2WbSharedPic = {
  key: 'A' | 'B' | 'C' | 'D';
  crop: CropRect;
  captionVi: string;
};

export type Hsk2WbListenMatchItem = {
  num: number;
  line1Speaker: string;
  line1Zh: string;
  line1Pinyin: string;
  line1Vi: string;
  line2Speaker: string;
  line2Zh: string;
  line2Pinyin: string;
  line2Vi: string;
  correctKey: 'A' | 'B' | 'C' | 'D';
};

export type Hsk2WbListenMcqItem = {
  num: number;
  dialogue: { speaker: string; zh: string; pinyin: string; vi: string }[];
  questionZh: string;
  questionPinyin: string;
  questionVi: string;
  options: { key: 'A' | 'B' | 'C'; zh: string; pinyin: string; vi: string }[];
  correctKey: 'A' | 'B' | 'C';
};

export type Hsk2WbReadPicMatchItem = {
  num: number;
  sentenceZh: string;
  sentencePinyin: string;
  sentenceVi: string;
  correctKey: 'A' | 'B' | 'C' | 'D';
};

export type Hsk2WbWordBankOption = {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  zh: string;
  pinyin: string;
  vi: string;
};

export type Hsk2WbReadBlankItem = {
  num: number;
  lines: { speaker?: string; zh: string; pinyin: string; vi: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D' | 'E';
};

export type Hsk2WbReadSentenceMatchOption = {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  zh: string;
  pinyin: string;
  vi: string;
};

export type Hsk2WbReadSentenceMatchItem = {
  num: number;
  zh: string;
  pinyin: string;
  vi: string;
  correctKey: 'A' | 'B' | 'C' | 'D' | 'E';
};

export type Hsk2WbReadCompItem = {
  num: number;
  passageZh: string;
  passagePinyin: string;
  passageVi: string;
  questionZh: string;
  questionPinyin: string;
  questionVi: string;
  options: { key: 'A' | 'B' | 'C'; zh: string; pinyin: string; vi: string }[];
  correctKey: 'A' | 'B' | 'C';
};

export type Hsk2WbWriteRadicalOption = {
  key: 'A' | 'B' | 'C' | 'D';
  radical: string;
  nameVi: string;
};

export type Hsk2WbWriteRadicalItem = {
  num: number;
  wordPinyin: string;
  givenDisplay: string; // e.g. "不 [董]" where [董] needs radical
  completedWord: string;
  meaningVi: string;
  correctKey: 'A' | 'B' | 'C' | 'D';
};

export type Hsk2WbWriteCharItem = {
  num: number;
  beforeBlankZh: string;
  afterBlankZh: string;
  targetPinyin: string;
  fullPinyin: string;
  meaningVi: string;
  answerChar: string;
};

export type Hsk2WorkbookLessonData = {
  lessonNumber: number;
  imageFolder: string;
  titleZh: string;
  titlePinyin: string;
  titleEn: string;
  titleVi: string;
  pageRange: string;
  audioSrc: string;
  audioTitleVi: string;

  /* Section A: 小语讲堂 (Pages 1–2) */
  characters: {
    radicals: Hsk2WbRadicalItem[];
    traces: Hsk2WbTraceItem[];
  };
  wordExpansion: {
    readWords: { zh: string; pinyin: string; vi: string }[];
    thinkQuestionZh: string;
    thinkQuestionEn: string;
    thinkQuestionVi: string;
    thinkHintVi: string;
    combos: Hsk2WbWordExpansionCombo[];
    discussQuestionZh: string;
    discussQuestionEn: string;
    discussQuestionVi: string;
    fillBlanks: Hsk2WbFillBlankItem[];
  };

  /* Section B: 模拟测练 (Pages 3–10) */
  listening: {
    part1Example: {
      sentenceZh: string;
      sentencePinyin: string;
      sentenceVi: string;
      answerKey: 'A' | 'B' | 'C';
    };
    part1: Hsk2WbListenPicChoiceItem[];
    part2Pictures: Hsk2WbSharedPic[];
    part2Example: {
      line1Zh: string;
      line2Zh: string;
      vi: string;
      answerKey: 'A' | 'B' | 'C' | 'D';
    };
    part2: Hsk2WbListenMatchItem[];
    part3Example: {
      summaryVi: string;
      answerLabel: string;
    };
    part3: Hsk2WbListenMcqItem[];
  };

  reading: {
    part1Pictures: Hsk2WbSharedPic[];
    part1Example: {
      sentenceZh: string;
      sentencePinyin: string;
      sentenceVi: string;
      answerKey: 'A' | 'B' | 'C' | 'D';
    };
    part1: Hsk2WbReadPicMatchItem[];
    part2WordBank: Hsk2WbWordBankOption[];
    part2Example: {
      zh: string;
      pinyin: string;
      vi: string;
      answerKey: 'A' | 'B' | 'C' | 'D' | 'E';
    };
    part2: Hsk2WbReadBlankItem[];
    part3Options: Hsk2WbReadSentenceMatchOption[];
    part3Example: {
      zh: string;
      pinyin: string;
      vi: string;
      answerKey: 'A' | 'B' | 'C' | 'D' | 'E';
    };
    part3: Hsk2WbReadSentenceMatchItem[];
    part4Example: {
      passageZh: string;
      questionZh: string;
      answerLabel: string;
      vi: string;
    };
    part4: Hsk2WbReadCompItem[];
  };

  writing: {
    part1Options: Hsk2WbWriteRadicalOption[];
    part1Example: {
      givenDisplay: string;
      completedWord: string;
      pinyin: string;
      answerKey: 'A' | 'B' | 'C' | 'D';
    };
    part1: Hsk2WbWriteRadicalItem[];
    part2Example: {
      zh: string;
      pinyin: string;
      vi: string;
    };
    part2: Hsk2WbWriteCharItem[];
  };
};
