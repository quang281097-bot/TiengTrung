import type { Hsk2Picture } from './hsk2Art';
import type { CropRect, Hsk1CharacterBreakdown, Hsk1VocabEntry } from './hsk1Lesson1Data';
import type { Hsk1GrammarPoint } from './hsk1Lesson3Data';
import type { QuizItem } from './practiceData';

export type SupportedHsk2LessonNumber =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15;

export const SUPPORTED_HSK2_LESSONS: SupportedHsk2LessonNumber[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
];

export const HSK2_OFFICIAL_RESOURCES = {
  booksHubUrl: 'https://www.baulchino.com/new-hsk-books-2026',
  textbookPdfUrl: 'https://cdn.baulchino.com/new-hsk-books/hsk-course-2.pdf',
  workbookPdfUrl: 'https://cdn.baulchino.com/new-hsk-books/hsk-course-2-workbook.pdf',
  writingPdfUrl: 'https://cdn.baulchino.com/new-hsk-books/hsk-course-2-writing.pdf',
  audioHubUrl: 'https://www.baulchino.com/new-hsk-audios-2026#hsk-2',
} as const;

// Các cấp dùng chung cấu trúc bài học, mỗi cấp truyền kiểu tranh riêng.
export type Hsk2Speaker<Picture = CropRect> = {
  id: string;
  nameZh: string;
  namePinyin: string;
  nameVi: string;
  roleVi: string;
  voiceIndex: number;
  avatarCrop?: Picture;
};

export type Hsk2Turn = {
  id: string;
  speakerId: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  meaningEn: string;
  highlightChar?: string;
  highlightNoteVi?: string;
};

type PassageOption = [hanzi: string, pinyin: string];

type PassagePrompt = {
  prompt: string;
  pinyin: string;
  vi: string;
};

type ListeningQuestion = PassagePrompt & {
  options: [PassageOption, PassageOption, PassageOption];
  answer: 0 | 1 | 2;
};

export type PassageQuestion = ListeningQuestion | (PassagePrompt & {
  options: [PassageOption, PassageOption];
  answer: 0 | 1;
});

export type PassageActivities = {
  listening: [ListeningQuestion, ListeningQuestion];
  reading: PassageQuestion[];
  discussion?: { zh: string; vi: string };
};

export type DialoguePractice = {
  page: string;
  items: {
    // Each underscore in the Chinese turns corresponds to one list of accepted phrases, in reading order.
    turns: { zh: string; pinyin: string; vi: string }[];
    cue?: string;
    accepted: string[][];
  }[];
};

export type TextbookGrammarPoint = Hsk1GrammarPoint & {
  dialoguePractice?: DialoguePractice;
};

export type Hsk2TextSlide<Picture = CropRect> = {
  textNumber: 1 | 2 | 3 | 4;
  isNarrative?: boolean;
  pageNumber: string;
  previewStartPage: number;
  audioTrackLabel: string;
  newWordsAudioLabel: string;
  contextZh: string;
  contextPinyin: string;
  contextVi: string;
  contextEn: string;
  xiaoyuTip?: {
    hanzi: string;
    pinyin: string;
    meaningVi: string;
    meaningEn: string;
    targetChar: string;
  };
  sceneImage: Picture;
  layoutStyle: 'side-by-side' | 'top-banner';
  turns: Hsk2Turn[];
  vocabIds: string[];
  grammarPoints?: TextbookGrammarPoint[];
  activities: PassageActivities;
};

export type Hsk2PracticeLine = {
  id: string;
  hanzi: string;
  pinyin: string;
  vi: string;
  en: string;
  words: { hanzi: string; pinyin: string; tone: number }[];
};

export type Hsk2CultureBonus<Picture = CropRect> = {
  pageNumber: string;
  previewStartPage?: number;
  audioTrackLabel: string;
  sectionTitleZh?: string;
  sectionTitleVi?: string;
  lines: Hsk2PracticeLine[];
  xiaoyuTip: {
    hanzi: string;
    pinyin: string;
    vi: string;
    en: string;
  };
  bonusContent: {
    videoLabel: string;
    titleZh: string;
    titleEn: string;
    titleVi: string;
    easelCrop: Picture;
    tones: { tone: number; mark: string; hanzi: string; meaningVi: string }[];
    sandhiRule: {
      titleVi: string;
      formula: string;
      explanationVi: string;
      sampleHanzi: string;
      samplePinyin?: string;
      examples?: {
        hanzi: string;
        pinyin: string;
        speakPinyin?: string;
        vi: string;
      }[];
    };
  };
};

export type Hsk2LessonMeta = {
  course: string;
  lessonNumber: SupportedHsk2LessonNumber;
  pageRange: string;
  titleZh: string;
  titlePinyin: string;
  titleEn: string;
  titleVi: string;
};

export type Hsk2Objective = {
  id: string;
  zh: string;
  pinyin: string;
  en: string;
  vi: string;
};

export type Hsk2SlideMeta = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
};

export type Hsk2LessonBundle = {
  lessonNumber: SupportedHsk2LessonNumber;
  pages: number[];
  exercisePage?: number;
  meta: Hsk2LessonMeta;
  tipAvatarCrop: Hsk2Picture;
  speakers: Record<string, Hsk2Speaker<Hsk2Picture>>;
  objectives: Hsk2Objective[];
  textSlides: Hsk2TextSlide<Hsk2Picture>[];
  vocabulary: Hsk1VocabEntry[];
  cultureBonus: Hsk2CultureBonus<Hsk2Picture>;
  quiz: QuizItem[];
  slideMeta: Hsk2SlideMeta[];
};

export type Hsk2CatalogEntry = {
  lessonNumber: SupportedHsk2LessonNumber;
  pageRange: string;
  titleZh: string;
  titlePinyin: string;
  titleEn: string;
  titleVi: string;
  grammarSummaryVi: string;
};

// Giữ số trang để tra cứu. Chân dung dùng chung bảng nhân vật của HSK 1.
export const HSK2_XIAOYU_AVATAR_CROP: Hsk2Picture = { page: -1, art: ['cast', 16], alt: 'Trợ lý AI Tiểu Ngữ (AI小语)' };

export const HSK2_SHARED_SPEAKERS: Record<string, Hsk2Speaker<Hsk2Picture>> = {
  'ai-xiaoyu': {
    id: 'ai-xiaoyu',
    nameZh: 'AI小语',
    namePinyin: 'AI Xiǎoyǔ',
    nameVi: 'AI Tiểu Ngữ',
    roleVi: 'Trợ giảng AI thông minh của bộ giáo trình',
    voiceIndex: 0,
    avatarCrop: HSK2_XIAOYU_AVATAR_CROP,
  },
  'wang-yifei': {
    id: 'wang-yifei',
    nameZh: '王一飞',
    namePinyin: 'Wáng Yīfēi',
    nameVi: 'Cô Vương Nhất Phi',
    roleVi: 'Giáo viên tiếng Trung giảng dạy ở nước ngoài',
    voiceIndex: 0,
    avatarCrop: { page: -1, art: ['cast', 15], alt: 'Cô Vương Nhất Phi (王一飞)' },
  },
  'bai-jiayue': {
    id: 'bai-jiayue',
    nameZh: '白家月',
    namePinyin: 'Bái Jiāyuè',
    nameVi: 'Bạch Gia Nguyệt',
    roleVi: 'Sinh viên người Pháp học tiếng Trung',
    voiceIndex: 0,
    avatarCrop: { page: -1, art: ['cast', 2], alt: 'Bạch Gia Nguyệt (白家月)' },
  },
  annie: {
    id: 'annie',
    nameZh: '安妮',
    namePinyin: 'Ānnī',
    nameVi: 'An Ni (Annie)',
    roleVi: 'Sinh viên người Canada học tiếng Trung',
    voiceIndex: 0,
    avatarCrop: { page: -2, art: ['cast', 4], alt: 'An Ni (安妮)' },
  },
  'chen-tianzhong': {
    id: 'chen-tianzhong',
    nameZh: '陈天中',
    namePinyin: 'Chén Tiānzhōng',
    nameVi: 'Trần Thiên Trung',
    roleVi: 'Sinh viên người Thái Lan học tiếng Trung',
    voiceIndex: 1,
    avatarCrop: { page: -2, art: ['cast', 1], alt: 'Trần Thiên Trung (陈天中)' },
  },
  'li-wen': {
    id: 'li-wen',
    nameZh: '李文',
    namePinyin: 'Lǐ Wén',
    nameVi: 'Lý Văn',
    roleVi: 'Du học sinh Trung Quốc ngành Y',
    voiceIndex: 1,
    avatarCrop: { page: -2, art: ['cast', 3], alt: 'Lý Văn (李文)' },
  },
  'wang-yixue': {
    id: 'wang-yixue',
    nameZh: '王一雪',
    namePinyin: 'Wáng Yīxuě',
    nameVi: 'Vương Nhất Tuyết',
    roleVi: 'Chị họ của cô Vương Nhất Phi ở Bắc Kinh',
    voiceIndex: 0,
    avatarCrop: { page: -2, art: ['cast', 5], alt: 'Vương Nhất Tuyết (王一雪)' },
  },
  'liu-ming': {
    id: 'liu-ming',
    nameZh: '刘明',
    namePinyin: 'Liú Míng',
    nameVi: 'Lưu Minh',
    roleVi: 'Bác sĩ ở Bắc Kinh, chồng chị Vương Nhất Tuyết',
    voiceIndex: 1,
    avatarCrop: { page: -2, art: ['cast', 6], alt: 'Bác sĩ Lưu Minh (刘明)' },
  },
  'liu-xiaoxue': {
    id: 'liu-xiaoxue',
    nameZh: '刘小雪',
    namePinyin: 'Liú Xiǎoxuě',
    nameVi: 'Lưu Tiểu Tuyết',
    roleVi: 'Con gái 13 tuổi của Lưu Minh và Vương Nhất Tuyết',
    voiceIndex: 0,
    avatarCrop: { page: -2, art: ['cast', 8], alt: 'Lưu Tiểu Tuyết (刘小雪)' },
  },
  'liu-xiaoming': {
    id: 'liu-xiaoming',
    nameZh: '刘小明',
    namePinyin: 'Liú Xiǎomíng',
    nameVi: 'Lưu Tiểu Minh',
    roleVi: 'Con trai 6 tuổi của Lưu Minh và Vương Nhất Tuyết',
    voiceIndex: 1,
    avatarCrop: { page: -2, art: ['cast', 9], alt: 'Lưu Tiểu Minh (刘小明)' },
  },
  'yang-tongle': {
    id: 'yang-tongle',
    nameZh: '杨同乐',
    namePinyin: 'Yáng Tónglè',
    nameVi: 'Dương Đồng Lạc',
    roleVi: 'Đồng nghiệp của Vương Nhất Tuyết, bạn trai cô Vương Nhất Phi',
    voiceIndex: 1,
    avatarCrop: { page: -2, art: ['cast', 7], alt: 'Dương Đồng Lạc (杨同乐)' },
  },
  narrator: {
    id: 'narrator',
    nameZh: '叙述',
    namePinyin: 'Xùshù',
    nameVi: 'Bài đọc tự sự',
    roleVi: 'Đoạn văn tự sự chuẩn HSK 2',
    voiceIndex: 0,
    avatarCrop: HSK2_XIAOYU_AVATAR_CROP,
  },
};

export type { CropRect, Hsk1CharacterBreakdown, Hsk1GrammarPoint, Hsk1VocabEntry, QuizItem };
