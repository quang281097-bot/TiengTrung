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

export type Hsk2Speaker = {
  id: string;
  nameZh: string;
  namePinyin: string;
  nameVi: string;
  roleVi: string;
  voiceIndex: number;
  avatarCrop?: CropRect;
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

export type Hsk2TextSlide = {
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
  sceneImage: CropRect;
  layoutStyle: 'side-by-side' | 'top-banner';
  turns: Hsk2Turn[];
  vocabIds: string[];
  grammarPoints?: Hsk1GrammarPoint[];
  activities: {
    zh: string;
    pinyin: string;
    vi: string;
    en: string;
  }[];
};

export type Hsk2PracticeLine = {
  id: string;
  hanzi: string;
  pinyin: string;
  vi: string;
  en: string;
  words: { hanzi: string; pinyin: string; tone: number }[];
};

export type Hsk2CultureBonus = {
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
    easelCrop: CropRect;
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
  tipAvatarCrop: CropRect;
  speakers: Record<string, Hsk2Speaker>;
  objectives: Hsk2Objective[];
  textSlides: Hsk2TextSlide[];
  vocabulary: Hsk1VocabEntry[];
  cultureBonus: Hsk2CultureBonus;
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

/**
 * Ảnh chân dung nhân vật chuẩn từ trang VII (-1) & VIII (-2) giáo trình 《新HSK教程 2》
 * (public/lessons/hsk2-common/page-vii.jpg & page-viii.jpg)
 */
export const HSK2_XIAOYU_AVATAR_CROP: CropRect = {
  page: -1,
  x: 15.6,
  y: 53.8,
  w: 10.2,
  h: 7.2,
  alt: 'Trợ lý AI Tiểu Ngữ (AI小语)',
};

export const HSK2_SHARED_SPEAKERS: Record<string, Hsk2Speaker> = {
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
    avatarCrop: { page: -1, x: 15.6, y: 71.5, w: 10.2, h: 7.2, alt: 'Cô Vương Nhất Phi (王一飞)' },
  },
  'bai-jiayue': {
    id: 'bai-jiayue',
    nameZh: '白家月',
    namePinyin: 'Bái Jiāyuè',
    nameVi: 'Bạch Gia Nguyệt',
    roleVi: 'Sinh viên người Pháp học tiếng Trung',
    voiceIndex: 0,
    avatarCrop: { page: -1, x: 15.6, y: 81.2, w: 10.2, h: 7.2, alt: 'Bạch Gia Nguyệt (白家月)' },
  },
  annie: {
    id: 'annie',
    nameZh: '安妮',
    namePinyin: 'Ānnī',
    nameVi: 'An Ni (Annie)',
    roleVi: 'Sinh viên người Canada học tiếng Trung',
    voiceIndex: 0,
    avatarCrop: { page: -2, x: 9.2, y: 7.6, w: 10.2, h: 7.2, alt: 'An Ni (安妮)' },
  },
  'chen-tianzhong': {
    id: 'chen-tianzhong',
    nameZh: '陈天中',
    namePinyin: 'Chén Tiānzhōng',
    nameVi: 'Trần Thiên Trung',
    roleVi: 'Sinh viên người Thái Lan học tiếng Trung',
    voiceIndex: 1,
    avatarCrop: { page: -2, x: 9.2, y: 17.0, w: 10.2, h: 7.2, alt: 'Trần Thiên Trung (陈天中)' },
  },
  'li-wen': {
    id: 'li-wen',
    nameZh: '李文',
    namePinyin: 'Lǐ Wén',
    nameVi: 'Lý Văn',
    roleVi: 'Du học sinh Trung Quốc ngành Y',
    voiceIndex: 1,
    avatarCrop: { page: -2, x: 9.2, y: 26.2, w: 10.2, h: 7.2, alt: 'Lý Văn (李文)' },
  },
  'wang-yixue': {
    id: 'wang-yixue',
    nameZh: '王一雪',
    namePinyin: 'Wáng Yīxuě',
    nameVi: 'Vương Nhất Tuyết',
    roleVi: 'Chị họ của cô Vương Nhất Phi ở Bắc Kinh',
    voiceIndex: 0,
    avatarCrop: { page: -2, x: 9.2, y: 46.8, w: 10.2, h: 7.2, alt: 'Vương Nhất Tuyết (王一雪)' },
  },
  'liu-ming': {
    id: 'liu-ming',
    nameZh: '刘明',
    namePinyin: 'Liú Míng',
    nameVi: 'Lưu Minh',
    roleVi: 'Bác sĩ ở Bắc Kinh, chồng chị Vương Nhất Tuyết',
    voiceIndex: 1,
    avatarCrop: { page: -2, x: 9.2, y: 56.1, w: 10.2, h: 7.2, alt: 'Bác sĩ Lưu Minh (刘明)' },
  },
  'liu-xiaoxue': {
    id: 'liu-xiaoxue',
    nameZh: '刘小雪',
    namePinyin: 'Liú Xiǎoxuě',
    nameVi: 'Lưu Tiểu Tuyết',
    roleVi: 'Con gái 13 tuổi của Lưu Minh và Vương Nhất Tuyết',
    voiceIndex: 0,
    avatarCrop: { page: -2, x: 9.2, y: 63.7, w: 10.2, h: 7.2, alt: 'Lưu Tiểu Tuyết (刘小雪)' },
  },
  'liu-xiaoming': {
    id: 'liu-xiaoming',
    nameZh: '刘小明',
    namePinyin: 'Liú Xiǎomíng',
    nameVi: 'Lưu Tiểu Minh',
    roleVi: 'Con trai 6 tuổi của Lưu Minh và Vương Nhất Tuyết',
    voiceIndex: 1,
    avatarCrop: { page: -2, x: 9.2, y: 71.4, w: 10.2, h: 7.2, alt: 'Lưu Tiểu Minh (刘小明)' },
  },
  'yang-tongle': {
    id: 'yang-tongle',
    nameZh: '杨同乐',
    namePinyin: 'Yáng Tónglè',
    nameVi: 'Dương Đồng Lạc',
    roleVi: 'Đồng nghiệp của Vương Nhất Tuyết, bạn trai cô Vương Nhất Phi',
    voiceIndex: 1,
    avatarCrop: { page: -2, x: 9.2, y: 79.8, w: 10.2, h: 7.2, alt: 'Dương Đồng Lạc (杨同乐)' },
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
