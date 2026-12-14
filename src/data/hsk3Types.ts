import type { Hsk3Picture } from './hsk3Art';
import type { Hsk1CharacterBreakdown, Hsk1VocabEntry } from './hsk1Lesson1Data';
import type { Hsk1GrammarPoint } from './hsk1Lesson3Data';
import type {
  Hsk2CultureBonus,
  Hsk2Objective,
  Hsk2PracticeLine,
  Hsk2SlideMeta,
  Hsk2Speaker,
  Hsk2TextSlide,
  Hsk2Turn,
} from './hsk2Types';
import type { QuizItem } from './practiceData';

type Hsk3Speaker = Hsk2Speaker<Hsk3Picture>;
type Hsk3CultureBonus = Hsk2CultureBonus<Hsk3Picture>;
type Hsk3TextSlide = Hsk2TextSlide<Hsk3Picture>;

export type SupportedHsk3LessonNumber =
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
  | 15
  | 16
  | 17
  | 18;

export const SUPPORTED_HSK3_LESSONS: SupportedHsk3LessonNumber[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
];

export type Hsk3LessonMeta = {
  course: string;
  lessonNumber: SupportedHsk3LessonNumber;
  pageRange: string;
  titleZh: string;
  titlePinyin: string;
  titleEn: string;
  titleVi: string;
};

export type Hsk3LessonBundle = {
  lessonNumber: SupportedHsk3LessonNumber;
  pages: number[];
  exercisePage?: number;
  meta: Hsk3LessonMeta;
  tipAvatarCrop: Hsk3Picture;
  speakers: Record<string, Hsk3Speaker>;
  objectives: Hsk2Objective[];
  textSlides: Hsk3TextSlide[];
  vocabulary: Hsk1VocabEntry[];
  cultureBonus: Hsk3CultureBonus;
  quiz: QuizItem[];
  slideMeta: Hsk2SlideMeta[];
};

export type Hsk3CatalogEntry = {
  lessonNumber: SupportedHsk3LessonNumber;
  pageRange: string;
  titleZh: string;
  titlePinyin: string;
  titleEn: string;
  titleVi: string;
  grammarSummaryVi: string;
};

// Giữ số trang để đối chiếu, sử dụng chân dung nhất quán với HSK 1 và HSK 2.
export const HSK3_XIAOYU_AVATAR_CROP: Hsk3Picture = { page: -1, art: ['cast', 16], alt: 'Trợ lý AI Tiểu Ngữ (AI小语)' };

export const HSK3_SHARED_SPEAKERS: Record<string, Hsk3Speaker> = {
  'ai-xiaoyu': {
    id: 'ai-xiaoyu',
    nameZh: 'AI小语',
    namePinyin: 'AI Xiǎoyǔ',
    nameVi: 'AI Tiểu Ngữ',
    roleVi: 'Trợ giảng AI thông minh của bộ giáo trình',
    voiceIndex: 0,
    avatarCrop: HSK3_XIAOYU_AVATAR_CROP,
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
    roleVi: 'Du học sinh Trung Quốc ngành Y, bạn trai Bạch Gia Nguyệt',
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
    roleVi: 'Con gái 14 tuổi của Lưu Minh và Vương Nhất Tuyết',
    voiceIndex: 0,
    avatarCrop: { page: -2, art: ['cast', 8], alt: 'Lưu Tiểu Tuyết (刘小雪)' },
  },
  'liu-xiaoming': {
    id: 'liu-xiaoming',
    nameZh: '刘小明',
    namePinyin: 'Liú Xiǎomíng',
    nameVi: 'Lưu Tiểu Minh',
    roleVi: 'Con trai 7 tuổi của Lưu Minh và Vương Nhất Tuyết',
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
    roleVi: 'Đoạn văn tự sự chuẩn HSK 3',
    voiceIndex: 0,
    avatarCrop: HSK3_XIAOYU_AVATAR_CROP,
  },
};

export type {
  Hsk1CharacterBreakdown,
  Hsk1GrammarPoint,
  Hsk1VocabEntry,
  Hsk3CultureBonus,
  Hsk2Objective,
  Hsk2PracticeLine,
  Hsk2SlideMeta,
  Hsk3Speaker,
  Hsk3TextSlide,
  Hsk2Turn,
  QuizItem,
};
