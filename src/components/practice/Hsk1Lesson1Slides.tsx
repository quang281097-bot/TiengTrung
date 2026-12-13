'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import {
  HSK1_L1_META,
  HSK1_L1_OBJECTIVES,
  HSK1_L1_QUIZ,
  HSK1_L1_SPEAKERS,
  HSK1_L1_TEXT_SLIDES,
  HSK1_L1_TONGUE_TWISTER,
  HSK1_L1_VOCABULARY,
  XIAOYU_TIP_AVATAR_CROP,
  type CropRect,
  type Hsk1CharacterBreakdown,
  type Hsk1VocabEntry,
} from '../../data/hsk1Lesson1Data';
import {
  HSK1_L2_META,
  HSK1_L2_OBJECTIVES,
  HSK1_L2_QUIZ,
  HSK1_L2_SPEAKERS,
  HSK1_L2_TEXT_SLIDES,
  HSK1_L2_TONGUE_TWISTER,
  HSK1_L2_VOCABULARY,
  HSK1_L2_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson2Data';
import {
  HSK1_L3_META,
  HSK1_L3_OBJECTIVES,
  HSK1_L3_QUIZ,
  HSK1_L3_SPEAKERS,
  HSK1_L3_TEXT_SLIDES,
  HSK1_L3_TONGUE_TWISTER,
  HSK1_L3_VOCABULARY,
  HSK1_L3_XIAOYU_TIP_AVATAR_CROP,
  type Hsk1GrammarPoint,
} from '../../data/hsk1Lesson3Data';
import {
  HSK1_L4_META,
  HSK1_L4_OBJECTIVES,
  HSK1_L4_QUIZ,
  HSK1_L4_SPEAKERS,
  HSK1_L4_TEXT_SLIDES,
  HSK1_L4_TONGUE_TWISTER,
  HSK1_L4_VOCABULARY,
  HSK1_L4_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson4Data';
import {
  HSK1_L5_META,
  HSK1_L5_OBJECTIVES,
  HSK1_L5_QUIZ,
  HSK1_L5_SPEAKERS,
  HSK1_L5_TEXT_SLIDES,
  HSK1_L5_TONGUE_TWISTER,
  HSK1_L5_VOCABULARY,
  HSK1_L5_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson5Data';
import {
  HSK1_L6_META,
  HSK1_L6_OBJECTIVES,
  HSK1_L6_QUIZ,
  HSK1_L6_SPEAKERS,
  HSK1_L6_TEXT_SLIDES,
  HSK1_L6_TONGUE_TWISTER,
  HSK1_L6_VOCABULARY,
  HSK1_L6_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson6Data';
import {
  HSK1_L7_META,
  HSK1_L7_OBJECTIVES,
  HSK1_L7_QUIZ,
  HSK1_L7_SPEAKERS,
  HSK1_L7_TEXT_SLIDES,
  HSK1_L7_TONGUE_TWISTER,
  HSK1_L7_VOCABULARY,
  HSK1_L7_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson7Data';
import {
  HSK1_L8_META,
  HSK1_L8_OBJECTIVES,
  HSK1_L8_QUIZ,
  HSK1_L8_SPEAKERS,
  HSK1_L8_TEXT_SLIDES,
  HSK1_L8_TONGUE_TWISTER,
  HSK1_L8_VOCABULARY,
  HSK1_L8_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson8Data';
import {
  HSK1_L9_META,
  HSK1_L9_OBJECTIVES,
  HSK1_L9_QUIZ,
  HSK1_L9_SPEAKERS,
  HSK1_L9_TEXT_SLIDES,
  HSK1_L9_TONGUE_TWISTER,
  HSK1_L9_VOCABULARY,
  HSK1_L9_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson9Data';
import {
  HSK1_L10_META,
  HSK1_L10_OBJECTIVES,
  HSK1_L10_QUIZ,
  HSK1_L10_SPEAKERS,
  HSK1_L10_TEXT_SLIDES,
  HSK1_L10_TONGUE_TWISTER,
  HSK1_L10_VOCABULARY,
  HSK1_L10_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson10Data';
import {
  HSK1_L11_META,
  HSK1_L11_OBJECTIVES,
  HSK1_L11_QUIZ,
  HSK1_L11_SPEAKERS,
  HSK1_L11_TEXT_SLIDES,
  HSK1_L11_TONGUE_TWISTER,
  HSK1_L11_VOCABULARY,
  HSK1_L11_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson11Data';
import {
  HSK1_L12_META,
  HSK1_L12_OBJECTIVES,
  HSK1_L12_QUIZ,
  HSK1_L12_SPEAKERS,
  HSK1_L12_TEXT_SLIDES,
  HSK1_L12_TONGUE_TWISTER,
  HSK1_L12_VOCABULARY,
  HSK1_L12_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson12Data';
import {
  HSK1_L13_META,
  HSK1_L13_OBJECTIVES,
  HSK1_L13_QUIZ,
  HSK1_L13_SPEAKERS,
  HSK1_L13_TEXT_SLIDES,
  HSK1_L13_TONGUE_TWISTER,
  HSK1_L13_VOCABULARY,
  HSK1_L13_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson13Data';
import {
  HSK1_L14_META,
  HSK1_L14_OBJECTIVES,
  HSK1_L14_QUIZ,
  HSK1_L14_SPEAKERS,
  HSK1_L14_TEXT_SLIDES,
  HSK1_L14_TONGUE_TWISTER,
  HSK1_L14_VOCABULARY,
  HSK1_L14_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson14Data';
import {
  HSK1_L15_META,
  HSK1_L15_OBJECTIVES,
  HSK1_L15_QUIZ,
  HSK1_L15_SPEAKERS,
  HSK1_L15_TEXT_SLIDES,
  HSK1_L15_TONGUE_TWISTER,
  HSK1_L15_VOCABULARY,
  HSK1_L15_XIAOYU_TIP_AVATAR_CROP,
} from '../../data/hsk1Lesson15Data';
import {
  HSK1_OFFICIAL_AUDIO_TRACKS,
  getOfficialLessonTracks,
} from '../../data/hsk1OfficialAudio';
import { getHsk1LessonExtras } from '../../data/hsk1TextbookExtras';
import { getHsk1WorkbookFullLesson } from '../../data/hsk1WorkbookFullCatalog';
import type { QuizItem } from '../../data/practiceData';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import '../../styles/hsk1TextbookExtras.css';
import Icon from '../ui/Icon';
import {
  ClassroomActivityWidget,
  ComprehensiveExerciseWidget,
  GrammarPracticeWidget,
  LearningSummaryWidget,
  ListeningCheckWidget,
  WarmUpMatchWidget,
} from './Hsk1TextbookInteractiveBlocks';
import Hsk1WorkbookFullWidget from './Hsk1WorkbookFullWidget';
import Hsk1WorkbookL1Widget from './Hsk1WorkbookL1Widget';
import Hsk1WorkbookL2L3Widget from './Hsk1WorkbookL2L3Widget';
import QuizQuestion from './QuizQuestion';
import SpeakButton from './SpeakButton';
import Toggle from './Toggle';
import VoiceNotice from './VoiceNotice';

const PAGE_WIDTH = 595.276;
const PAGE_HEIGHT = 841.89;

type UnifiedSpeaker = {
  id: string;
  nameZh: string;
  namePinyin: string;
  nameVi: string;
  roleVi: string;
  voiceIndex: number;
  avatarCrop: CropRect;
};

type UnifiedTurn = {
  id: string;
  speakerId: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  meaningEn: string;
  highlightChar?: string;
  highlightNoteVi?: string;
};

type UnifiedTextSlide = {
  textNumber: 1 | 2 | 3;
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
  turns: UnifiedTurn[];
  vocabIds: string[];
  grammarPoints?: Hsk1GrammarPoint[];
  activities: {
    zh: string;
    pinyin: string;
    vi: string;
    en: string;
  }[];
};

type UnifiedTongueTwister = {
  pageNumber: string;
  previewStartPage?: number;
  audioTrackLabel: string;
  lines: {
    id: string;
    hanzi: string;
    pinyin: string;
    vi: string;
    en: string;
    words: { hanzi: string; pinyin: string; tone: number }[];
  }[];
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

type SupportedHsk1LessonNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
const MAX_SUPPORTED_LESSON = 15;
const formatLessonNum = (num: number): string => String(num).padStart(2, '0');

type AddedHsk1Exercise = {
  id: string;
  promptVi: string;
  optionsZh: string[];
  correctOptionIndex: number | null;
  isPublished: boolean;
};

type Hsk1ExerciseResult = {
  id: string;
  selectedIndex: number;
  correct: boolean;
  correctOptionIndex: number;
  correctOptionZh: string;
};

type UnifiedLessonBundle = {
  lessonNumber: SupportedHsk1LessonNumber;
  folder: `hsk1-lesson${SupportedHsk1LessonNumber}`;
  pages: number[];
  exercisePage?: number;
  meta: typeof HSK1_L1_META;
  tipAvatarCrop: CropRect;
  speakers: Record<string, UnifiedSpeaker>;
  objectives: typeof HSK1_L1_OBJECTIVES;
  textSlides: UnifiedTextSlide[];
  vocabulary: Hsk1VocabEntry[];
  tongueTwister: UnifiedTongueTwister;
  quiz: QuizItem[];
  slideMeta: {
    id: string;
    badge: string;
    title: string;
    subtitle: string;
  }[];
};

const LESSON_1_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 1,
  folder: 'hsk1-lesson1',
  pages: [1, 2, 3, 4],
  meta: HSK1_L1_META,
  tipAvatarCrop: XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L1_SPEAKERS,
  objectives: HSK1_L1_OBJECTIVES,
  textSlides: HSK1_L1_TEXT_SLIDES.map((s) => ({
    ...s,
    previewStartPage: s.textNumber,
  })),
  vocabulary: HSK1_L1_VOCABULARY,
  tongueTwister: {
    ...HSK1_L1_TONGUE_TWISTER,
    previewStartPage: 4,
  },
  quiz: HSK1_L1_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 001', title: 'Mục tiêu & Bài khóa 1', subtitle: '课文 1: AI小语，你好！' },
    { id: 'text-2', badge: 'Slide 2 · Trang 002', title: 'Bài khóa 2 & Kính ngữ “您”', subtitle: '课文 2: 老师，您好！' },
    { id: 'text-3', badge: 'Slide 3 · Trang 003', title: 'Bài khóa 3: Cảm ơn & Tạm biệt', subtitle: '课文 3: 谢谢！ / 再见！' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: 'Bảng Từ vựng Bài 1 (13 từ)', subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 004', title: 'Vè luyện âm & Pinyin', subtitle: '跟读绕口令 & 小语的彩蛋' },
    { id: 'quiz', badge: 'Slide 6 · Thực hành', title: 'Kiểm tra & Tổng kết Bài 1', subtitle: '5 câu hỏi ôn tập trọng tâm' },
  ],
};

const LESSON_2_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 2,
  folder: 'hsk1-lesson2',
  pages: [5, 6, 7, 8, 9],
  meta: HSK1_L2_META,
  tipAvatarCrop: HSK1_L2_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L2_SPEAKERS,
  objectives: HSK1_L2_OBJECTIVES,
  textSlides: HSK1_L2_TEXT_SLIDES,
  vocabulary: HSK1_L2_VOCABULARY,
  tongueTwister: HSK1_L2_TONGUE_TWISTER,
  quiz: HSK1_L2_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 005–006', title: 'Bài khóa 1: Hỏi tên lịch sự', subtitle: '课文 1: 请问，你叫什么名字？' },
    { id: 'text-2', badge: 'Slide 2 · Trang 007–008', title: 'Bài khóa 2: Xin lỗi & Trật tự câu', subtitle: '课文 2: 对不起 / 没关系' },
    { id: 'text-3', badge: 'Slide 3 · Trang 008–009', title: 'Bài khóa 3: Làm quen bạn mới', subtitle: '课文 3: 很高兴认识你' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 2 (${HSK1_L2_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 009', title: 'Vè luyện âm j/q/x & Tên nước', subtitle: '跟读绕口令: 七加一，再减一' },
    { id: 'quiz', badge: 'Slide 6 · Thực hành', title: 'Kiểm tra & Tổng kết Bài 2', subtitle: '5 câu hỏi ôn tập trọng tâm' },
  ],
};

const LESSON_3_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 3,
  folder: 'hsk1-lesson3',
  pages: [10, 11, 12, 13, 14, 15, 16, 17],
  exercisePage: 15,
  meta: HSK1_L3_META,
  tipAvatarCrop: HSK1_L3_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L3_SPEAKERS,
  objectives: HSK1_L3_OBJECTIVES,
  textSlides: HSK1_L3_TEXT_SLIDES,
  vocabulary: HSK1_L3_VOCABULARY,
  tongueTwister: HSK1_L3_TONGUE_TWISTER,
  quiz: HSK1_L3_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 010–011', title: 'Bài khóa 1 & Câu chữ “是”, “的”', subtitle: '课文 1: 我是中国人' },
    { id: 'text-2', badge: 'Slide 2 · Trang 012–013', title: 'Bài khóa 2: Hỏi người & Quốc tịch', subtitle: '课文 2: 这是谁？ / 哪国人？' },
    { id: 'text-3', badge: 'Slide 3 · Trang 013–014', title: 'Bài khóa 3 & Câu hỏi “吗”', subtitle: '课文 3: 你工作还忙吗？' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: 'Bảng Từ vựng Bài 3 (22 từ)', subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 016–017', title: 'Vè luyện âm s/sh & Sơ kết', subtitle: '跟读绕口令: 四是四，十是十' },
    { id: 'quiz', badge: 'Slide 6 · Trang 015', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 3' },
  ],
};

const LESSON_4_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 4,
  folder: 'hsk1-lesson4',
  pages: [18, 19, 20, 21, 22, 23, 24, 25, 26],
  exercisePage: 25,
  meta: HSK1_L4_META,
  tipAvatarCrop: HSK1_L4_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L4_SPEAKERS,
  objectives: HSK1_L4_OBJECTIVES,
  textSlides: HSK1_L4_TEXT_SLIDES,
  vocabulary: HSK1_L4_VOCABULARY,
  tongueTwister: HSK1_L4_TONGUE_TWISTER,
  quiz: HSK1_L4_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 018–021', title: 'Bài khóa 1: Câu chữ “有” & Số đếm', subtitle: '课文 1: 她有二十个学生' },
    { id: 'text-2', badge: 'Slide 2 · Trang 021–023', title: 'Bài khóa 2: Gia đình & Trợ từ “呢”', subtitle: '课文 2: 你家有几口人？' },
    { id: 'text-3', badge: 'Slide 3 · Trang 024–025', title: 'Bài khóa 3: Hỏi tuổi “几岁 / 多大”', subtitle: '课文 3: 我有两个孩子' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: 'Bảng Từ vựng Bài 4 (21 từ)', subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 026', title: 'Thực hành & Cách hỏi tuổi', subtitle: '小语的彩蛋 4-1: 年龄的问法' },
    { id: 'quiz', badge: 'Slide 6 · Trang 025', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 4' },
  ],
};

const LESSON_5_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 5,
  folder: 'hsk1-lesson5',
  pages: [27, 28, 29, 30, 31, 32, 33, 34],
  exercisePage: 33,
  meta: HSK1_L5_META,
  tipAvatarCrop: HSK1_L5_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L5_SPEAKERS,
  objectives: HSK1_L5_OBJECTIVES,
  textSlides: HSK1_L5_TEXT_SLIDES,
  vocabulary: HSK1_L5_VOCABULARY,
  tongueTwister: HSK1_L5_TONGUE_TWISTER,
  quiz: HSK1_L5_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 027–030', title: 'Bài khóa 1: Ngày tháng & Thứ', subtitle: '课文 1: 今天9月8号，星期日' },
    { id: 'text-2', badge: 'Slide 2 · Trang 030–031', title: 'Bài khóa 2: Động từ năng nguyện “会”', subtitle: '课文 2: 你会做饭吗？' },
    { id: 'text-3', badge: 'Slide 3 · Trang 031–032', title: 'Bài khóa 3: Tan làm & Khen ngợi', subtitle: '课文 3: 这是你的新电脑吗？' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: 'Bảng Từ vựng Bài 5 (22 từ)', subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 034', title: 'Ẩm thực Trung Hoa: Sủi cảo (饺子)', subtitle: '小语的彩蛋 5-1: 中国美食——饺子' },
    { id: 'quiz', badge: 'Slide 6 · Trang 033', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 5' },
  ],
};

const LESSON_6_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 6,
  folder: 'hsk1-lesson6',
  pages: [35, 36, 37, 38, 39, 40, 41, 42, 43, 44],
  exercisePage: 41,
  meta: HSK1_L6_META,
  tipAvatarCrop: HSK1_L6_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L6_SPEAKERS,
  objectives: HSK1_L6_OBJECTIVES,
  textSlides: HSK1_L6_TEXT_SLIDES,
  vocabulary: HSK1_L6_VOCABULARY,
  tongueTwister: HSK1_L6_TONGUE_TWISTER,
  quiz: HSK1_L6_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 035–036', title: 'Mục tiêu & Bài khóa 1: Số điện thoại', subtitle: '课文 1: 你的手机号是多少？' },
    { id: 'text-2', badge: 'Slide 2 · Trang 037–038', title: 'Bài khóa 2 & Động từ năng nguyện “想”', subtitle: '课文 2: 我想去超市买东西' },
    { id: 'text-3', badge: 'Slide 3 · Trang 038–041', title: 'Bài khóa 3: Câu liên động & “怎么”', subtitle: '课文 3: 星期天我们去哪儿吃晚饭？' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 6 (${HSK1_L6_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 042–044', title: 'Hoạt động lớp học & Sơ kết Bài 4–6', subtitle: '课堂活动 & 4～6课学习小结' },
    { id: 'quiz', badge: 'Slide 6 · Trang 041–042', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 6' },
  ],
};

const LESSON_7_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 7,
  folder: 'hsk1-lesson7',
  pages: [45, 46, 47, 48, 49, 50, 51, 52, 53],
  exercisePage: 52,
  meta: HSK1_L7_META,
  tipAvatarCrop: HSK1_L7_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L7_SPEAKERS,
  objectives: HSK1_L7_OBJECTIVES,
  textSlides: HSK1_L7_TEXT_SLIDES,
  vocabulary: HSK1_L7_VOCABULARY,
  tongueTwister: HSK1_L7_TONGUE_TWISTER,
  quiz: HSK1_L7_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 045–048', title: 'Mục tiêu & Bài khóa 1: Hỏi giờ & “吧”', subtitle: '课文 1: 现在几点？ / 下午两点见吧' },
    { id: 'text-2', badge: 'Slide 2 · Trang 048–050', title: 'Bài khóa 2: Trạng ngữ & “呢” (2)', subtitle: '课文 2: 下午我想去电影院看电影' },
    { id: 'text-3', badge: 'Slide 3 · Trang 050–051', title: 'Bài khóa 3: Lịch làm việc & “里”', subtitle: '课文 3: 我晚上六点半下班' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 7 (${HSK1_L7_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 053', title: 'Luyện đọc giờ & Trứng phục sinh', subtitle: '课堂活动 & 小语的彩蛋：学汉字' },
    { id: 'quiz', badge: 'Slide 6 · Trang 052', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 7' },
  ],
};

const LESSON_8_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 8,
  folder: 'hsk1-lesson8',
  pages: [54, 55, 56, 57, 58, 59, 60],
  exercisePage: 59,
  meta: HSK1_L8_META,
  tipAvatarCrop: HSK1_L8_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L8_SPEAKERS,
  objectives: HSK1_L8_OBJECTIVES,
  textSlides: HSK1_L8_TEXT_SLIDES,
  vocabulary: HSK1_L8_VOCABULARY,
  tongueTwister: HSK1_L8_TONGUE_TWISTER,
  quiz: HSK1_L8_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 054–056', title: 'Mục tiêu & Bài khóa 1: Phương vị từ', subtitle: '课文 1: 房间外有一只小猫' },
    { id: 'text-2', badge: 'Slide 2 · Trang 056–058', title: 'Bài khóa 2: Giới từ “在” & “能”', subtitle: '课文 2: 我们在哪儿见呢？' },
    { id: 'text-3', badge: 'Slide 3 · Trang 058–059', title: 'Bài khóa 3: Công việc ở bệnh viện', subtitle: '课文 3: 我爸爸也在医院工作' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 8 (${HSK1_L8_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 060', title: 'Thực hành đôi & Biến điệu', subtitle: '课堂活动 双人活动 & Quy tắc biến điệu Bài 8' },
    { id: 'quiz', badge: 'Slide 6 · Trang 059–060', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 8' },
  ],
};

const LESSON_9_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 9,
  folder: 'hsk1-lesson9',
  pages: [61, 62, 63, 64, 65, 66, 67, 68, 69],
  exercisePage: 67,
  meta: HSK1_L9_META,
  tipAvatarCrop: HSK1_L9_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L9_SPEAKERS,
  objectives: HSK1_L9_OBJECTIVES,
  textSlides: HSK1_L9_TEXT_SLIDES,
  vocabulary: HSK1_L9_VOCABULARY,
  tongueTwister: HSK1_L9_TONGUE_TWISTER,
  quiz: HSK1_L9_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 061–063', title: 'Mục tiêu & Bài khóa 1: Câu tồn tại', subtitle: '课文 1: 学校前边有一家电影院' },
    { id: 'text-2', badge: 'Slide 2 · Trang 063–065', title: 'Bài khóa 2: Số thứ tự “第” & “上”', subtitle: '课文 2: 我明天上午在学校学习' },
    { id: 'text-3', badge: 'Slide 3 · Trang 065–066', title: 'Bài khóa 3: Hoạt động cuối tuần', subtitle: '课文 3: 明天星期六，你做什么？' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 9 (${HSK1_L9_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 068–069', title: 'Thực hành & Tổng kết Bài 7–9', subtitle: '课堂活动 & 学习小结（第7～9课）' },
    { id: 'quiz', badge: 'Slide 6 · Trang 067', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 9' },
  ],
};

const LESSON_10_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 10,
  folder: 'hsk1-lesson10',
  pages: [70, 71, 72, 73, 74, 75, 76, 77],
  exercisePage: 76,
  meta: HSK1_L10_META,
  tipAvatarCrop: HSK1_L10_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L10_SPEAKERS,
  objectives: HSK1_L10_OBJECTIVES,
  textSlides: HSK1_L10_TEXT_SLIDES,
  vocabulary: HSK1_L10_VOCABULARY,
  tongueTwister: HSK1_L10_TONGUE_TWISTER,
  quiz: HSK1_L10_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 070–072', title: 'Mục tiêu & Bài khóa 1: Mua cốc & Giá tiền', subtitle: '课文 1: 请问，有杯子吗？' },
    { id: 'text-2', badge: 'Slide 2 · Trang 072–074', title: 'Bài khóa 2: Mua hoa quả & Vị ngữ tính từ', subtitle: '课文 2: 这儿的水果真不少！' },
    { id: 'text-3', badge: 'Slide 3 · Trang 074–076', title: 'Bài khóa 3: Mua quần áo & “怎么样”', subtitle: '课文 3: 这家商店衣服真多！' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 10 (${HSK1_L10_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 077', title: 'Làm quen với Nhân dân tệ (人民币)', subtitle: '小语的彩蛋 10-1: 认识人民币' },
    { id: 'quiz', badge: 'Slide 6 · Trang 076', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 10' },
  ],
};

const LESSON_11_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 11,
  folder: 'hsk1-lesson11',
  pages: [78, 79, 80, 81, 82, 83, 84, 85],
  exercisePage: 84,
  meta: HSK1_L11_META,
  tipAvatarCrop: HSK1_L11_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L11_SPEAKERS,
  objectives: HSK1_L11_OBJECTIVES,
  textSlides: HSK1_L11_TEXT_SLIDES,
  vocabulary: HSK1_L11_VOCABULARY,
  tongueTwister: HSK1_L11_TONGUE_TWISTER,
  quiz: HSK1_L11_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 078–080', title: 'Mục tiêu & Bài khóa 1: Câu hỏi chính phản', subtitle: '课文 1: 你什么时候能到饭店？' },
    { id: 'text-2', badge: 'Slide 2 · Trang 080–082', title: 'Bài khóa 2: Hành động đang diễn ra “在/正在”', subtitle: '课文 2: 你还在读大学吗？' },
    { id: 'text-3', badge: 'Slide 3 · Trang 082–084', title: 'Bài khóa 3: Động từ năng nguyện “要”', subtitle: '课文 3: 弟弟起床没起床呢？' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 11 (${HSK1_L11_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 085', title: 'Hoạt động đôi & Biến điệu “不”', subtitle: '课堂活动 · 双人活动（小语的例子）' },
    { id: 'quiz', badge: 'Slide 6 · Trang 084', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 11' },
  ],
};

const LESSON_12_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 12,
  folder: 'hsk1-lesson12',
  pages: [86, 87, 88, 89, 90, 91, 92, 93, 94],
  exercisePage: 92,
  meta: HSK1_L12_META,
  tipAvatarCrop: HSK1_L12_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L12_SPEAKERS,
  objectives: HSK1_L12_OBJECTIVES,
  textSlides: HSK1_L12_TEXT_SLIDES,
  vocabulary: HSK1_L12_VOCABULARY,
  tongueTwister: HSK1_L12_TONGUE_TWISTER,
  quiz: HSK1_L12_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 086–088', title: 'Mục tiêu & Bài khóa 1: Thời tiết & “了 (1)”', subtitle: '课文 1: 今天天气怎么样？' },
    { id: 'text-2', badge: 'Slide 2 · Trang 089–090', title: 'Bài khóa 2: Tuyết rơi & “太……了”', subtitle: '课文 2: 昨天下雪了' },
    { id: 'text-3', badge: 'Slide 3 · Trang 090–091', title: 'Bài khóa 3: Khám bệnh & Uống nước ấm', subtitle: '课文 3: 医生，我病了' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 12 (${HSK1_L12_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 093–094', title: 'Thực hành & Tổng kết Bài 10–12', subtitle: '课堂活动 & 学习小结（第10～12课）' },
    { id: 'quiz', badge: 'Slide 6 · Trang 092', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 12' },
  ],
};

const LESSON_13_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 13,
  folder: 'hsk1-lesson13',
  pages: [95, 96, 97, 98, 99, 100, 101, 102],
  exercisePage: 101,
  meta: HSK1_L13_META,
  tipAvatarCrop: HSK1_L13_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L13_SPEAKERS,
  objectives: HSK1_L13_OBJECTIVES,
  textSlides: HSK1_L13_TEXT_SLIDES,
  vocabulary: HSK1_L13_VOCABULARY,
  tongueTwister: HSK1_L13_TONGUE_TWISTER,
  quiz: HSK1_L13_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 095–097', title: 'Mục tiêu & Bài khóa 1: “可以” & “动词+一下”', subtitle: '课文 1: 我可以再问您一个问题吗？' },
    { id: 'text-2', badge: 'Slide 2 · Trang 098–099', title: 'Bài khóa 2 & Câu hai tân ngữ', subtitle: '课文 2: 请给我一杯牛奶' },
    { id: 'text-3', badge: 'Slide 3 · Trang 099–100', title: 'Bài khóa 3: Gọi món tại nhà hàng', subtitle: '课文 3: 我要一斤饺子 / 请给我一杯茶吧' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 13 (${HSK1_L13_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 102', title: 'Gọi món & Văn hóa Trà Trung Hoa', subtitle: '课堂活动 & 小语的彩蛋 13-1: 中国茶' },
    { id: 'quiz', badge: 'Slide 6 · Trang 101', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 13' },
  ],
};

const LESSON_14_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 14,
  folder: 'hsk1-lesson14',
  pages: [103, 104, 105, 106, 107, 108, 109, 110, 111],
  exercisePage: 110,
  meta: HSK1_L14_META,
  tipAvatarCrop: HSK1_L14_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L14_SPEAKERS,
  objectives: HSK1_L14_OBJECTIVES,
  textSlides: HSK1_L14_TEXT_SLIDES,
  vocabulary: HSK1_L14_VOCABULARY,
  tongueTwister: HSK1_L14_TONGUE_TWISTER,
  quiz: HSK1_L14_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 103–106', title: 'Mục tiêu & Bài khóa 1: “了 (2)” & Từ ly hợp', subtitle: '课文 1: 我看了一个电影' },
    { id: 'text-2', badge: 'Slide 2 · Trang 106–108', title: 'Bài khóa 2: Phó từ “都” & Học chữ Hán', subtitle: '课文 2: 你们都会写哪些汉字了？' },
    { id: 'text-3', badge: 'Slide 3 · Trang 108–110', title: 'Bài khóa 3: Đi học & 他们/她们/它们', subtitle: '课文 3: 上学后，他们都忙了' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 14 (${HSK1_L14_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 111', title: 'Thực hành đôi & Biến điệu Bài 14', subtitle: '课堂活动 双人活动 & Quy tắc biến điệu 一 / 不' },
    { id: 'quiz', badge: 'Slide 6 · Trang 110–111', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 14' },
  ],
};

const LESSON_15_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 15,
  folder: 'hsk1-lesson15',
  pages: [112, 113, 114, 115, 116, 117, 118, 119, 120, 121],
  exercisePage: 118,
  meta: HSK1_L15_META,
  tipAvatarCrop: HSK1_L15_XIAOYU_TIP_AVATAR_CROP,
  speakers: HSK1_L15_SPEAKERS,
  objectives: HSK1_L15_OBJECTIVES,
  textSlides: HSK1_L15_TEXT_SLIDES,
  vocabulary: HSK1_L15_VOCABULARY,
  tongueTwister: HSK1_L15_TONGUE_TWISTER,
  quiz: HSK1_L15_QUIZ,
  slideMeta: [
    { id: 'text-1', badge: 'Slide 1 · Trang 112–114', title: 'Mục tiêu & Bài khóa 1: Câu phức “还/也”', subtitle: '课文 1: 你们爱吃哪个菜？' },
    { id: 'text-2', badge: 'Slide 2 · Trang 114–115', title: 'Bài khóa 2: Du lịch Tây An & Bắc Kinh', subtitle: '课文 2: 你们都想去哪儿？' },
    { id: 'text-3', badge: 'Slide 3 · Trang 116–117', title: 'Bài khóa 3: Hẹn gặp ở Sân bay Đại Hưng', subtitle: '课文 3: 大兴机场见！' },
    { id: 'vocab-table', badge: 'Slide 4 · Từ vựng', title: `Bảng Từ vựng Bài 15 (${HSK1_L15_VOCABULARY.length} từ)`, subtitle: '生词表 · Click từ để xem Bộ thủ & Nét viết' },
    { id: 'pinyin-bonus', badge: 'Slide 5 · Trang 119–121', title: 'Bắc Kinh chào đón & Tổng kết 13–15', subtitle: '小语的彩蛋 15-1: 北京欢迎你 & 学习小结' },
    { id: 'quiz', badge: 'Slide 6 · Trang 118', title: 'Bài tập tổng hợp & Kiểm tra', subtitle: '综合练习 · 6 câu hỏi trọng tâm Bài 15' },
  ],
};

const ALL_LESSON_BUNDLES: Record<SupportedHsk1LessonNumber, UnifiedLessonBundle> = {
  1: LESSON_1_BUNDLE,
  2: LESSON_2_BUNDLE,
  3: LESSON_3_BUNDLE,
  4: LESSON_4_BUNDLE,
  5: LESSON_5_BUNDLE,
  6: LESSON_6_BUNDLE,
  7: LESSON_7_BUNDLE,
  8: LESSON_8_BUNDLE,
  9: LESSON_9_BUNDLE,
  10: LESSON_10_BUNDLE,
  11: LESSON_11_BUNDLE,
  12: LESSON_12_BUNDLE,
  13: LESSON_13_BUNDLE,
  14: LESSON_14_BUNDLE,
  15: LESSON_15_BUNDLE,
};

function formatPageNum(page: number): string {
  return String(page).padStart(3, '0');
}

function getPageImageSrc(page: number): string {
  let folder = 'hsk1-lesson1';
  if (page >= 5 && page <= 9) folder = 'hsk1-lesson2';
  else if (page >= 10 && page <= 17) folder = 'hsk1-lesson3';
  else if (page >= 18 && page <= 26) folder = 'hsk1-lesson4';
  else if (page >= 27 && page <= 34) folder = 'hsk1-lesson5';
  else if (page >= 35 && page <= 44) folder = 'hsk1-lesson6';
  else if (page >= 45 && page <= 53) folder = 'hsk1-lesson7';
  else if (page >= 54 && page <= 60) folder = 'hsk1-lesson8';
  else if (page >= 61 && page <= 69) folder = 'hsk1-lesson9';
  else if (page >= 70 && page <= 77) folder = 'hsk1-lesson10';
  else if (page >= 78 && page <= 85) folder = 'hsk1-lesson11';
  else if (page >= 86 && page <= 94) folder = 'hsk1-lesson12';
  else if (page >= 95 && page <= 102) folder = 'hsk1-lesson13';
  else if (page >= 103 && page <= 111) folder = 'hsk1-lesson14';
  else if (page >= 112 && page <= 121) folder = 'hsk1-lesson15';
  return `/lessons/${folder}/page-${formatPageNum(page)}.webp`;
}

/** Hiển thị chính xác vùng hình ảnh cắt từ trang sách giáo trình gốc theo toạ độ % */
function TextbookCrop({
  crop,
  className = '',
  rounded = false,
}: {
  crop: CropRect;
  className?: string;
  rounded?: boolean;
}) {
  const aspect = (crop.w * PAGE_WIDTH) / (crop.h * PAGE_HEIGHT);
  const src = getPageImageSrc(crop.page);

  return (
    <div
      className={`tb-crop${rounded ? ' is-rounded' : ''}${className ? ` ${className}` : ''}`}
      style={{ aspectRatio: `${aspect}` }}
    >
      <img
        src={src}
        alt={crop.alt}
        loading="lazy"
        style={{
          width: `${(100 / crop.w) * 100}%`,
          height: `${(100 / crop.h) * 100}%`,
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
        }}
      />
    </div>
  );
}

type HanziStrokeJson = {
  strokes: string[];
  medians?: number[][][];
};

const strokeCache = new Map<string, HanziStrokeJson | null>();

/** Tự động suy luận tên nét viết tiếng Việt chuẩn từ tọa độ median (hanzi-writer-data) khi cần đồng bộ chính xác 1-1 */
function inferVietnameseStrokeName(median: number[][] | undefined, index: number): string {
  const num = index + 1;
  if (!median || median.length < 2) return `${num}. Nét ${num}`;
  const [x0, y0] = median[0];
  const [xn, yn] = median[median.length - 1];
  const dx = xn - x0;
  const dy = yn - y0; // y trong hanzi-writer-data hướng lên trên
  const totalDist = Math.hypot(dx, dy);

  if (totalDist < 145) return `${num}. Chấm (丶)`;

  if (median.length >= 3) {
    let maxTurn = 0;
    for (let i = 1; i < median.length - 1; i++) {
      const vx1 = median[i][0] - median[i - 1][0];
      const vy1 = median[i][1] - median[i - 1][1];
      const vx2 = median[i + 1][0] - median[i][0];
      const vy2 = median[i + 1][1] - median[i][1];
      const l1 = Math.hypot(vx1, vy1);
      const l2 = Math.hypot(vx2, vy2);
      if (l1 > 20 && l2 > 20) {
        const cos = (vx1 * vx2 + vy1 * vy2) / (l1 * l2);
        const angle = Math.acos(Math.max(-1, Math.min(1, cos)));
        if (angle > maxTurn) maxTurn = angle;
      }
    }
    if (maxTurn > 1.05) {
      const dx1 = median[1][0] - median[0][0];
      const dy1 = median[1][1] - median[0][1];
      const lastDx = median[median.length - 1][0] - median[median.length - 2][0];
      const lastDy = median[median.length - 1][1] - median[median.length - 2][1];
      if (dx1 > Math.abs(dy1) * 0.8) {
        if (lastDx > 25 && lastDy > 20) return `${num}. Ngang gập hất (㇊)`;
        if (lastDx < -20 && lastDy > 15) return `${num}. Ngang gập móc (𠃌)`;
        return `${num}. Ngang gập (𠃍)`;
      }
      if (dy1 < -Math.abs(dx1) * 0.8) {
        if (lastDx > 30 && lastDy > 15) return `${num}. Sổ hất (𠄌)`;
        if (lastDx > 35 && Math.abs(lastDy) <= 25) return `${num}. Sổ gập (∟)`;
        if (lastDx < -20 && lastDy > 15) return `${num}. Sổ móc (亅)`;
      }
      return `${num}. Nét gập / móc (𠃍)`;
    }
  }

  if (dx > 0 && Math.abs(dy) < dx * 0.35) return `${num}. Ngang (一)`;
  if (dy < 0 && Math.abs(dx) < Math.abs(dy) * 0.32) return `${num}. Sổ (丨)`;
  if (dx > 40 && dy > 35) return `${num}. Hất (㇀)`;
  if (dx < -35 && dy < -35) return `${num}. Phẩy (丿)`;
  if (dx > 45 && dy < -45) return `${num}. Mác / Chấm dài (㇏)`;
  return `${num}. Nét ${num}`;
}

/** Ô Mễ (米字格) tương tác từng nét bút và tự động viết mẫu cho từng chữ Hán trong Slide Phân tích từ vựng */
function CharacterStrokeBox({ detail, speech }: { detail: Hsk1CharacterBreakdown; speech: ReturnType<typeof useChineseSpeech> }) {
  const [strokeData, setStrokeData] = useState<HanziStrokeJson | null>(() => strokeCache.get(detail.character) ?? null);
  const [activeStep, setActiveStep] = useState<number>(0); // Mặc định hiển thị ngay từ Nét số 1 màu đỏ
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setActiveStep(0);
    setIsAnimating(false);
    const cached = strokeCache.get(detail.character);
    if (cached !== undefined) {
      setStrokeData(cached);
      return;
    }
    let cancelled = false;
    fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(detail.character)}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json: HanziStrokeJson | null) => {
        if (cancelled) return;
        const valid = json && Array.isArray(json.strokes) ? json : null;
        strokeCache.set(detail.character, valid);
        setStrokeData(valid);
      })
      .catch(() => {
        if (!cancelled) setStrokeData(null);
      });
    return () => {
      cancelled = true;
    };
  }, [detail.character]);

  const strokes = strokeData?.strokes ?? null;

  useEffect(() => {
    if (!isAnimating || !strokes || strokes.length === 0) return;
    const timer = window.setTimeout(() => {
      setActiveStep((prev) => {
        if (prev + 1 >= strokes.length) {
          setIsAnimating(false);
          return strokes.length - 1;
        }
        return prev + 1;
      });
    }, 520);
    return () => window.clearTimeout(timer);
  }, [isAnimating, activeStep, strokes]);

  const startAutoWrite = () => {
    if (!strokes || strokes.length === 0) return;
    setActiveStep(0);
    setIsAnimating(true);
  };

  const totalStrokes = strokes?.length ?? detail.strokes;
  const strokeLabels =
    strokes && strokes.length !== detail.strokeNamesVi.length
      ? strokes.map((_, idx) => inferVietnameseStrokeName(strokeData?.medians?.[idx], idx))
      : detail.strokeNamesVi;
  const activeMedian = activeStep >= 0 ? strokeData?.medians?.[activeStep] : undefined;
  const activeStartPt = activeMedian && activeMedian.length > 0 ? activeMedian[0] : null;
  const activeStrokeLabel = activeStep >= 0 ? strokeLabels[activeStep] : null;

  return (
    <article className="tb-char-analysis-card">
      <div className="tb-char-analysis-top">
        <div className="tb-mizige-stage">
          <div className="tb-mizige-box">
            <svg viewBox="0 0 1024 1024" className="tb-mizige-svg" aria-label={`Ô tập viết chữ ${detail.character}`}>
              <rect x="0" y="0" width="1024" height="1024" fill="#fffdf9" stroke="#d93829" strokeWidth="24" />
              <g stroke="#f5a39b" strokeWidth="10" strokeDasharray="24,20">
                <line x1="512" y1="0" x2="512" y2="1024" />
                <line x1="0" y1="512" x2="1024" y2="512" />
                <line x1="0" y1="0" x2="1024" y2="1024" />
                <line x1="1024" y1="0" x2="0" y2="1024" />
              </g>

              {strokes && strokes.length > 0 ? (
                <g transform="translate(102, 820) scale(0.8, -0.8)">
                  {activeStep >= 0 &&
                    strokes.map((d, idx) => <path key={`bg-${idx}`} d={d} fill="#e5dfd5" />)}

                  {strokes.map((d, idx) => {
                    if (activeStep >= 0 && idx > activeStep) return null;
                    const isCurrentStroke = activeStep >= 0 && idx === activeStep;
                    return (
                      <path
                        key={idx}
                        d={d}
                        fill={isCurrentStroke ? '#d92d20' : '#1e293b'}
                      />
                    );
                  })}

                  {activeStartPt && (
                    <circle
                      cx={activeStartPt[0]}
                      cy={activeStartPt[1]}
                      r="20"
                      fill="#fef08a"
                      stroke="#991b1b"
                      strokeWidth="8"
                    />
                  )}
                </g>
              ) : (
                <text
                  x="512"
                  y="545"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="720"
                  style={{ fontFamily: 'var(--font-hanzi)' }}
                  fill="#1e293b"
                >
                  {detail.character}
                </text>
              )}

              {activeStep >= 0 && (
                <text
                  x="54"
                  y="116"
                  fontSize="84"
                  fontWeight="700"
                  fill="#d92d20"
                  style={{ fontFamily: 'var(--dodo-font)' }}
                >
                  Nét {activeStep + 1}/{totalStrokes}
                </text>
              )}
            </svg>
          </div>

          {activeStrokeLabel && (
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: '#b42318',
                background: '#fef3f2',
                border: '1px solid #fecdca',
                borderRadius: 8,
                padding: '5px 10px',
                textAlign: 'center',
                lineHeight: 1.35,
              }}
            >
              Đang xem: {activeStrokeLabel} <span style={{ color: '#7a271a', fontWeight: 500 }}>(● điểm đặt bút)</span>
            </div>
          )}

          <div className="tb-mizige-controls">
            <button type="button" className="tb-mini-btn is-primary" onClick={startAutoWrite}>
              <Icon name="play" size={13} />
              Viết mẫu từng nét
            </button>
            <button
              type="button"
              className="tb-mini-btn"
              onClick={() => {
                setIsAnimating(false);
                setActiveStep((prev) => (prev < 0 ? 0 : (prev + 1) % totalStrokes));
              }}
            >
              Nét tiếp ({activeStep < 0 ? '1' : ((activeStep + 1) % totalStrokes) + 1})
            </button>
            {activeStep >= 0 && (
              <button
                type="button"
                className="tb-mini-btn"
                onClick={() => {
                  setIsAnimating(false);
                  setActiveStep(-1);
                }}
              >
                Hiện đủ chữ
              </button>
            )}
          </div>
        </div>

        <div className="tb-char-info-col">
          <div className="tb-char-title-bar">
            <div>
              <span className="tb-char-badge">Phân tích chữ Hán</span>
              <h4 className="tb-char-heading">
                <span lang="zh-CN" className="tb-char-big">
                  {detail.character}
                </span>
                <span className="tb-char-pinyin">{detail.pinyin}</span>
                <span className="tb-char-meaning">“{detail.meaningVi}”</span>
              </h4>
            </div>
            <SpeakButton
              speech={speech}
              text={detail.character}
              pinyin={detail.pinyin}
              label={`Nghe chữ ${detail.character}`}
            />
          </div>

          <div className="tb-char-meta-grid">
            <div className="tb-char-meta-box">
              <span className="tb-meta-label">Bộ thủ cấu thành</span>
              <strong className="tb-meta-val" lang="zh-CN">
                {detail.radical} · {detail.radicalNameVi}
              </strong>
              <small>{detail.radicalMeaningVi}</small>
            </div>
            <div className="tb-char-meta-box">
              <span className="tb-meta-label">Cấu tạo &amp; Chiết tự</span>
              <strong className="tb-meta-val" lang="zh-CN">
                {detail.components}
              </strong>
              <small>{detail.structureVi} · {totalStrokes} nét</small>
            </div>
          </div>

          <div className="tb-stroke-steps-box">
            <span className="tb-meta-label">Các nét theo thứ tự bút thuận (bấm vào từng nét để xem trên ô Mễ):</span>
            <div className="tb-stroke-pills">
              {strokeLabels.map((sName, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`tb-stroke-pill${activeStep === idx ? ' is-active' : ''}`}
                  onClick={() => {
                    setIsAnimating(false);
                    setActiveStep(idx);
                  }}
                >
                  {sName}
                </button>
              ))}
            </div>
            <p className="tb-writing-guide">
              <strong>Cách viết:</strong> {detail.writingOrderVi}
            </p>
          </div>

          <div className="tb-char-mnemonic">
            <Icon name="bulb" size={16} />
            <div>
              <strong>Mẹo nhớ chữ {detail.character}:</strong> {detail.memoryTipVi}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Hsk1Lesson1Slides({
  courseSlug = 'hsk-1',
  lessonNumber = 1,
}: {
  courseSlug?: string;
  lessonNumber?: SupportedHsk1LessonNumber;
}) {
  const bundle = ALL_LESSON_BUNDLES[lessonNumber] ?? LESSON_1_BUNDLE;
  const { meta, speakers, objectives, textSlides, vocabulary, tongueTwister, quiz, slideMeta, pages, tipAvatarCrop } =
    bundle;
  const lessonExtras = getHsk1LessonExtras(bundle.lessonNumber);

  const router = useRouter();
  const speech = useChineseSpeech();
  const { speak, stop } = speech;
  const stageRef = useRef<HTMLElement>(null);

  const [slideIndex, setSlideIndex] = useState(0);
  const [visitedSlides, setVisitedSlides] = useState<number[]>([0]);
  const [isCompletionView, setIsCompletionView] = useState(false);
  const [isSavingFlashcards, setIsSavingFlashcards] = useState(false);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);
  const [speechRate, setSpeechRate] = useState(0.88);
  const [selectedWord, setSelectedWord] = useState<Hsk1VocabEntry | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLessonCompleted, setIsLessonCompleted] = useState(false);
  const [isSavingCompletion, setIsSavingCompletion] = useState(false);
  const [completionError, setCompletionError] = useState('');
  const [addedExercises, setAddedExercises] = useState<AddedHsk1Exercise[]>([]);
  const [exerciseSelections, setExerciseSelections] = useState<Record<string, number>>({});
  const [exerciseResults, setExerciseResults] = useState<Record<string, Hsk1ExerciseResult>>({});
  const [exerciseError, setExerciseError] = useState('');
  const [isSubmittingExercises, setIsSubmittingExercises] = useState(false);
  const [newExercisePrompt, setNewExercisePrompt] = useState('');
  const [newExerciseOptions, setNewExerciseOptions] = useState(['', '', '', '']);
  const [newExerciseCorrectIndex, setNewExerciseCorrectIndex] = useState(0);
  const [publishNewExercise, setPublishNewExercise] = useState(true);
  const [isSavingExercise, setIsSavingExercise] = useState(false);
  const [exerciseSaveMessage, setExerciseSaveMessage] = useState('');

  // Trình phát Audio gốc chuẩn phòng thu của giáo trình 《新HSK教程 1》 (1-1.mp3 .. 5-6.mp3)
  const officialAudioRef = useRef<HTMLAudioElement | null>(null);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isTrackPlaying, setIsTrackPlaying] = useState(false);
  const [trackTime, setTrackTime] = useState(0);
  const [trackDuration, setTrackDuration] = useState(0);

  const stopOfficialAudio = () => {
    if (officialAudioRef.current) {
      officialAudioRef.current.pause();
      officialAudioRef.current.currentTime = 0;
    }
    setIsTrackPlaying(false);
    setActiveTrackId(null);
    setTrackTime(0);
    setTrackDuration(0);
  };

  const toggleOfficialTrack = (trackId: string) => {
    const metaTrack = HSK1_OFFICIAL_AUDIO_TRACKS[trackId];
    if (!metaTrack) return;

    stop(); // Dừng TTS nếu đang đọc

    if (activeTrackId === trackId && officialAudioRef.current) {
      if (isTrackPlaying) {
        officialAudioRef.current.pause();
        setIsTrackPlaying(false);
      } else {
        officialAudioRef.current.playbackRate = speechRate < 0.75 ? 0.78 : 1.0;
        officialAudioRef.current.play().catch(() => setIsTrackPlaying(false));
        setIsTrackPlaying(true);
      }
      return;
    }

    if (officialAudioRef.current) {
      officialAudioRef.current.pause();
      officialAudioRef.current = null;
    }

    const audio = new Audio(metaTrack.localSrc);
    officialAudioRef.current = audio;
    audio.playbackRate = speechRate < 0.75 ? 0.78 : 1.0;
    setActiveTrackId(trackId);
    setTrackTime(0);
    setTrackDuration(0);
    setIsTrackPlaying(true);

    audio.onloadedmetadata = () => {
      setTrackDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };
    audio.ontimeupdate = () => {
      setTrackTime(audio.currentTime);
    };
    audio.onended = () => {
      setIsTrackPlaying(false);
      setTrackTime(0);
    };
    audio.onerror = () => {
      setIsTrackPlaying(false);
    };
    audio.play().catch(() => {
      setIsTrackPlaying(false);
    });
  };

  const seekOfficialTrack = (trackId: string, seconds: number) => {
    if (activeTrackId === trackId && officialAudioRef.current) {
      officialAudioRef.current.currentTime = seconds;
      setTrackTime(seconds);
    }
  };

  useEffect(() => {
    if (officialAudioRef.current) {
      officialAudioRef.current.playbackRate = speechRate < 0.75 ? 0.78 : 1.0;
    }
  }, [speechRate]);

  useEffect(() => {
    stop();
    stopOfficialAudio();
    setSlideIndex(0);
    setIsCompletionView(false);
    setSelectedWord(null);
    setQuizAnswers({});
    try {
      const savedRaw = localStorage.getItem(`dodo_hsk1_visited_l${lessonNumber}`);
      const parsed = savedRaw ? (JSON.parse(savedRaw) as number[]) : null;
      if (Array.isArray(parsed) && parsed.length > 0) {
        setVisitedSlides(Array.from(new Set([0, ...parsed.filter((n) => n >= 0 && n < slideMeta.length)])));
      } else {
        setVisitedSlides([0]);
      }
    } catch {
      setVisitedSlides([0]);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      if (officialAudioRef.current) {
        officialAudioRef.current.pause();
        officialAudioRef.current = null;
      }
    };
  }, [lessonNumber, slideMeta.length, stop]);

  useEffect(() => {
    try {
      localStorage.setItem(`dodo_hsk1_visited_l${lessonNumber}`, JSON.stringify(visitedSlides));
    } catch {
      // ignore storage quota errors
    }
  }, [lessonNumber, visitedSlides]);

  useEffect(() => {
    const controller = new AbortController();
    const lessonApiUrl = `/api/courses/${encodeURIComponent(courseSlug)}/lessons/${lessonNumber}`;
    const progressUrl = `${lessonApiUrl}/progress`;
    const exercisesUrl = `${lessonApiUrl}/exercises`;

    setIsLessonCompleted(false);
    setCompletionError('');
    setAddedExercises([]);
    setExerciseSelections({});
    setExerciseResults({});
    setExerciseError('');
    setIsSignedIn(false);
    setIsAdmin(false);

    fetch('/api/auth/me', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Không thể kiểm tra phiên đăng nhập.');
        return response.json();
      })
      .then((result: { user: { role: 'admin' | 'learner' } | null }) => {
        if (controller.signal.aborted) return;
        const signedIn = Boolean(result.user);
        const admin = result.user?.role === 'admin';
        setIsSignedIn(signedIn);
        setIsAdmin(admin);

        fetch(exercisesUrl, { cache: 'no-store', signal: controller.signal })
          .then(async (response) => {
            const exercisesResult = await response.json();
            if (!response.ok) throw new Error(exercisesResult.error ?? 'Không thể tải bài tập bổ sung.');
            if (!controller.signal.aborted) setAddedExercises(exercisesResult.exercises);
          })
          .catch((error: unknown) => {
            if (!(error instanceof Error && error.name === 'AbortError') && !controller.signal.aborted) {
              setExerciseError(error instanceof Error ? error.message : 'Không thể tải bài tập bổ sung.');
            }
          });

        if (signedIn) {
          fetch(progressUrl, { cache: 'no-store', signal: controller.signal })
            .then(async (response) => {
              const progress = await response.json();
              if (!response.ok) throw new Error(progress.error ?? 'Không thể tải tiến độ bài học.');
              if (!controller.signal.aborted) setIsLessonCompleted(progress.completed === true);
            })
            .catch((error: unknown) => {
              if (!(error instanceof Error && error.name === 'AbortError') && !controller.signal.aborted) {
                setCompletionError(error instanceof Error ? error.message : 'Không thể tải tiến độ bài học.');
              }
            });
        }
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') return;
        if (!controller.signal.aborted) {
          setExerciseError(error instanceof Error ? error.message : 'Không thể tải dữ liệu bài học.');
        }
      });

    return () => controller.abort();
  }, [courseSlug, lessonNumber]);

  const vocabById = new Map(vocabulary.map((v) => [v.id, v]));

  const formatClock = (sec: number) => {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  /** Thanh trình phát file Audio MP3 gốc của giáo trình 《新HSK教程 1》 */
  const renderOfficialTrackPlayer = (trackId: string, compact = false) => {
    const trackMeta = HSK1_OFFICIAL_AUDIO_TRACKS[trackId];
    if (!trackMeta) return null;
    const isCurrent = activeTrackId === trackId;
    const playing = isCurrent && isTrackPlaying;
    const currentSec = isCurrent ? trackTime : 0;
    const totalSec = isCurrent && trackDuration > 0 ? trackDuration : 0;

    return (
      <div className={`tb-official-player${compact ? ' is-compact' : ''}${playing ? ' is-playing' : ''}`}>
        <button
          type="button"
          className="tb-official-play-btn"
          onClick={() => toggleOfficialTrack(trackId)}
          aria-label={playing ? `Tạm dừng Audio gốc ${trackMeta.fileName}` : `Phát Audio gốc ${trackMeta.fileName}`}
          title={playing ? `Tạm dừng Audio gốc ${trackMeta.fileName}` : `Phát Audio gốc ${trackMeta.fileName}`}
        >
          <Icon name="volume" size={18} />
        </button>

        <div className="tb-official-info">
          <div className="tb-official-title-row">
            <span className="tb-official-file-badge">🎧 {trackMeta.fileName}</span>
            <strong className="tb-official-title">{trackMeta.titleVi}</strong>
            <span className="tb-official-time">
              {formatClock(currentSec)}
              {totalSec > 0 ? ` / ${formatClock(totalSec)}` : ''}
            </span>
          </div>
          <input
            type="range"
            className="tb-official-slider"
            min={0}
            max={totalSec > 0 ? totalSec : 100}
            step={0.1}
            value={currentSec}
            disabled={!isCurrent || totalSec <= 0}
            onChange={(e) => seekOfficialTrack(trackId, Number(e.target.value))}
            aria-label={`Thanh tua Audio gốc ${trackMeta.fileName}`}
          />
        </div>

        <a
          href={trackMeta.localSrc}
          download={trackMeta.fileName}
          className="tb-official-download"
          title={`Tải file ${trackMeta.fileName}`}
        >
          ⬇ MP3
        </a>
      </div>
    );
  };

  const goToSlide = (index: number) => {
    stop();
    stopOfficialAudio();
    setSelectedWord(null);
    setIsCompletionView(false);
    const bounded = Math.max(0, Math.min(slideMeta.length - 1, index));
    setSlideIndex(bounded);
    setVisitedSlides((prev) => (prev.includes(bounded) ? prev : [...prev, bounded]));
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddAllToFlashcard = async () => {
    if (isSavingFlashcards) return;
    setIsSavingFlashcards(true);
    try {
      const response = await fetch('/api/review/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_lesson_flashcards',
          title: `HSK 1 · Bài ${formatLessonNum(meta.lessonNumber)}: ${meta.titleZh}`,
          words: vocabulary.map((w) => ({
            hanzi: w.hanzi,
            pinyin: w.pinyin,
            meaningVi: w.meaningVi,
            partOfSpeech: w.partOfSpeechVi,
          })),
        }),
      });
      const result = await response.json();
      if (response.ok && result.deckSlug) {
        router.push(`/review?deck=${encodeURIComponent(result.deckSlug)}&mode=flashcard`);
        return;
      }
    } catch {
      // fallback to HSK 1 flashcard mode
    } finally {
      setIsSavingFlashcards(false);
    }
    router.push('/review?deck=hsk-1&mode=flashcard');
  };

  const openWordDetailSlide = (word: Hsk1VocabEntry) => {
    stop();
    stopOfficialAudio();
    setSelectedWord(word);
    if (stageRef.current && stageRef.current.getBoundingClientRect().top < 0) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const playSingleText = (
    text: string,
    key: string,
    rateOverride?: number,
    pinyinHint?: string,
    mode?: 'auto' | 'pinyin',
  ) => {
    if (speech.activeKey === key) {
      stop();
    } else {
      speak([{ text, pinyin: pinyinHint, mode, voice: 0 }], {
        key,
        rate: rateOverride ?? speechRate,
        pinyin: pinyinHint,
        mode,
      });
    }
  };

  const playDialogueSlide = (textSlide: UnifiedTextSlide) => {
    const key = `hsk1-l${bundle.lessonNumber}-text-${textSlide.textNumber}`;
    if (speech.activeKey === key) {
      stop();
      return;
    }
    const items = textSlide.turns.map((turn) => ({
      text: turn.hanzi,
      pinyin: turn.pinyin,
      voice: speakers[turn.speakerId]?.voiceIndex ?? 0,
    }));
    speak(items, { key, rate: speechRate });
  };

  const playVocabList = (words: Hsk1VocabEntry[], key: string) => {
    if (speech.activeKey === key) {
      stop();
      return;
    }
    speak(
      words.map((w, i) => ({ text: w.hanzi, pinyin: w.pinyin, voice: i % 2 })),
      { key, rate: speechRate },
    );
  };

  /** Render khối Ngữ pháp 小语讲堂 Xiaoyu's Classroom chuẩn sách giáo trình kèm bài tập thực hành */
  const renderGrammarClassroom = (points: Hsk1GrammarPoint[], textNumber: 1 | 2 | 3) => (
    <section className="tb-classroom-section" aria-label="Tiểu Ngữ Giảng Đường - Ngữ pháp trọng tâm">
      <div className="tb-section-ribbon-row">
        <div className="tb-section-ribbon">
          <span className="tb-ribbon-zh" lang="zh-CN">
            小语讲堂
          </span>
          <span className="tb-ribbon-en">Xiaoyu&apos;s Classroom · Ngữ pháp trọng tâm</span>
        </div>
      </div>

      <div className="tb-grammar-list">
        {points.map((gp) => {
          const grammarPractice = lessonExtras?.grammarPractices?.find(
            (p) => p.textNumber === textNumber && p.grammarNumberLabel === gp.numberLabel,
          );
          return (
            <article key={gp.id} className="tb-grammar-card">
              <header className="tb-grammar-head">
                <span className="tb-grammar-num">{gp.numberLabel}</span>
                <div>
                  <h4 className="tb-grammar-title">
                    <strong lang="zh-CN">{gp.titleZh}</strong> <span>{gp.titleEn}</span>
                  </h4>
                  {showMeaning && <p className="tb-grammar-title-vi">{gp.titleVi}</p>}
                </div>
              </header>

              <div className="tb-grammar-exp">
                <p className="tb-grammar-exp-zh" lang="zh-CN">
                  {gp.explanationZh}
                </p>
                {showMeaning ? (
                  <p className="tb-grammar-exp-vi">{gp.explanationVi}</p>
                ) : (
                  <p className="tb-grammar-exp-en">{gp.explanationEn}</p>
                )}
              </div>

              <div className="tb-grammar-examples">
                <div className="tb-grammar-read-label">
                  <span className="tb-red-square" aria-hidden="true" />
                  <strong lang="zh-CN">大声朗读。</strong>
                  <span>{showMeaning ? 'Đọc to các câu mẫu:' : 'Read aloud.'}</span>
                </div>
                <ol className="tb-grammar-ex-list">
                  {gp.examples.map((ex, idx) => (
                    <li key={idx} className="tb-grammar-ex-item">
                      <div className="tb-grammar-ex-copy">
                        <p className="tb-grammar-ex-zh" lang="zh-CN">
                          （{idx + 1}）{ex.zh}
                        </p>
                        {showPinyin && <p className="tb-grammar-ex-pinyin">{ex.pinyin}</p>}
                        {showMeaning && <p className="tb-grammar-ex-vi">{ex.vi}</p>}
                      </div>
                      <SpeakButton
                        speech={speech}
                        text={ex.zh}
                        rate={speechRate}
                        speakKey={`gp-${gp.id}-ex-${idx}`}
                        label={`Nghe câu mẫu: ${ex.zh}`}
                        small
                      />
                    </li>
                  ))}
                </ol>
              </div>

              {(gp.extraNoteZh || gp.extraNoteVi) && (
                <div className="tb-grammar-note">
                  <p lang="zh-CN">{gp.extraNoteZh}</p>
                  {showMeaning && gp.extraNoteVi && <p className="tb-grammar-note-vi">{gp.extraNoteVi}</p>}
                </div>
              )}

              {grammarPractice && (
                <GrammarPracticeWidget
                  practice={grammarPractice}
                  lessonNumber={bundle.lessonNumber}
                  showPinyin={showPinyin}
                  showMeaning={showMeaning}
                  speech={speech}
                />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );

  /** Render Slide Bài khóa 1, 2, hoặc 3 giữ nguyên thiết kế sách 《新HSK教程 1》 */
  const renderTextSlide = (textSlide: UnifiedTextSlide) => {
    const slideKey = `hsk1-l${bundle.lessonNumber}-text-${textSlide.textNumber}`;
    const isPlayingAll = speech.activeKey === slideKey;
    const activeTurnIndex = isPlayingAll
      ? speech.activeIndex
      : speech.activeKey?.startsWith(`${slideKey}:`)
        ? Number(speech.activeKey.slice(slideKey.length + 1))
        : -1;

    const slideWords = textSlide.vocabIds
      .map((id) => vocabById.get(id))
      .filter((v): v is Hsk1VocabEntry => Boolean(v));
    const regularWords = slideWords.filter((w) => !w.isProperNoun);
    const properNouns = slideWords.filter((w) => w.isProperNoun);

    return (
      <div className="tb-page-sheet">
        {/* Slide 1 có Banner đỏ Lesson + Khung Mục tiêu (Objectives) chuẩn giáo trình */}
        {textSlide.textNumber === 1 && (
          <>
            <div className="tb-lesson-banner">
              <div className="tb-lesson-number-box">
                <span className="tb-lesson-pill">Lesson</span>
                <strong className="tb-lesson-num">{meta.lessonNumber}</strong>
              </div>
              <div className="tb-lesson-title-box">
                {showPinyin && <p className="tb-lesson-title-pinyin">{meta.titlePinyin}</p>}
                <h2 className="tb-lesson-title-zh" lang="zh-CN">
                  {meta.titleZh}
                </h2>
                <p className="tb-lesson-title-sub">
                  {meta.titleEn} {showMeaning && <span>· {meta.titleVi}</span>}
                </p>
              </div>
              <button
                type="button"
                className={`tb-banner-audio-btn${speech.activeKey === `banner-title-${meta.lessonNumber}` ? ' is-active' : ''}`}
                onClick={() => playSingleText(meta.titleZh, `banner-title-${meta.lessonNumber}`)}
                title="Nghe tiêu đề bài học"
              >
                <Icon name={speech.activeKey === `banner-title-${meta.lessonNumber}` ? 'stop' : 'volume'} size={18} />
                <span>Nghe tiêu đề</span>
              </button>
            </div>

            <section className="tb-objectives-box" aria-label="Mục tiêu bài học">
              <div className="tb-objectives-head">
                <span className="tb-target-icon" aria-hidden="true">🎯</span>
                <strong lang="zh-CN">目标</strong>
                <span>Objectives · Mục tiêu bài học</span>
              </div>
              <ul className="tb-objectives-list">
                {objectives.map((obj) => (
                  <li key={obj.id}>
                    <span className="tb-checkbox-icon" aria-hidden="true">☐</span>
                    <div className="tb-objective-copy">
                      <p className="tb-objective-zh" lang="zh-CN">
                        {obj.zh}
                      </p>
                      {showPinyin && <p className="tb-objective-pinyin">{obj.pinyin}</p>}
                      {showMeaning && <p className="tb-objective-vi">{obj.vi}</p>}
                    </div>
                    <SpeakButton speech={speech} text={obj.zh} label="Nghe mục tiêu" small />
                  </li>
                ))}
              </ul>
            </section>

            {lessonExtras?.warmUp && (
              <WarmUpMatchWidget
                section={lessonExtras.warmUp}
                lessonNumber={bundle.lessonNumber}
                showPinyin={showPinyin}
                showMeaning={showMeaning}
                speech={speech}
              />
            )}
          </>
        )}

        {/* Dải băng đỏ 课文 1 / 2 / 3 | Text 1 / 2 / 3 */}
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">
              课文 {textSlide.textNumber}
            </span>
            <span className="tb-ribbon-en">Text {textSlide.textNumber}</span>
          </div>

        </div>

        {/* Dòng bối cảnh (📍 ...) */}
        <div className="tb-context-row">
          <span className="tb-pin-icon" aria-hidden="true">📍</span>
          <div className="tb-context-copy">
            <p className="tb-context-zh" lang="zh-CN">
              {textSlide.contextZh}
            </p>
            {showPinyin && <p className="tb-context-pinyin">{textSlide.contextPinyin}</p>}
            {showMeaning ? (
              <p className="tb-context-vi">{textSlide.contextVi}</p>
            ) : (
              <p className="tb-context-en">{textSlide.contextEn}</p>
            )}
          </div>
          <SpeakButton
            speech={speech}
            text={textSlide.contextZh}
            label="Nghe câu giới thiệu bối cảnh"
            speakKey={`ctx-l${bundle.lessonNumber}-${textSlide.textNumber}`}
            small
          />
        </div>

        {/* Dòng hướng dẫn ■ 朗读对话。 Read the dialogue aloud. 🔊 + Nút Bật/Tắt Pinyin & Nghĩa tiếng Việt ngay trong Bài khóa */}
        <div className="tb-instruction-bar">
          <div className="tb-instruction-left">
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">朗读对话。</strong>
            <span>{showMeaning ? 'Đọc to đoạn hội thoại.' : 'Read the dialogue aloud.'}</span>
            <button
              type="button"
              className={`tb-audio-track-pill${activeTrackId === textSlide.audioTrackLabel && isTrackPlaying ? ' is-playing' : ''}`}
              onClick={() => toggleOfficialTrack(textSlide.audioTrackLabel)}
            >
              <Icon
                name={activeTrackId === textSlide.audioTrackLabel && isTrackPlaying ? 'stop' : 'volume'}
                size={14}
              />
              <span>
                {activeTrackId === textSlide.audioTrackLabel && isTrackPlaying
                  ? `Đang phát Audio gốc (${textSlide.audioTrackLabel}.mp3)`
                  : `🎧 Nghe Audio gốc (${textSlide.audioTrackLabel}.mp3)`}
              </span>
            </button>
            <button
              type="button"
              className={`tb-audio-track-pill is-compact${isPlayingAll ? ' is-playing' : ''}`}
              onClick={() => {
                stopOfficialAudio();
                playDialogueSlide(textSlide);
              }}
              title="Đọc tự động từng câu kèm hiệu ứng sáng câu đang đọc"
            >
              <Icon name={isPlayingAll ? 'stop' : 'play'} size={13} />
              <span>{isPlayingAll ? 'Dừng đọc từng câu' : 'Đọc từng câu (Highlight)'}</span>
            </button>
          </div>

          <div className="tb-dialogue-toggles" role="group" aria-label="Bật tắt Pinyin và Nghĩa tiếng Việt trong bài khóa">
            <Toggle pressed={showPinyin} onChange={setShowPinyin}>
              Pinyin
            </Toggle>
            <Toggle pressed={showMeaning} onChange={setShowMeaning}>
              Nghĩa tiếng Việt
            </Toggle>
          </div>
        </div>

        {/* Trình phát file Audio MP3 gốc của Bài khóa */}
        {renderOfficialTrackPlayer(textSlide.audioTrackLabel)}

        {/* Hộp 小语助力 Xiaoyu's Tip (nếu có, ví dụ Bài 1 chữ 您, Bài 3 chữ 谁) */}
        {textSlide.xiaoyuTip && (
          <aside className="tb-xiaoyu-tip-box" aria-label="Mẹo của Tiểu Ngữ">
            <div className="tb-xiaoyu-tip-avatar">
              <TextbookCrop crop={tipAvatarCrop} />
              <span className="tb-xiaoyu-tip-tag" lang="zh-CN">
                小语助力
              </span>
              <small>Xiaoyu&apos;s Tip</small>
            </div>
            <div className="tb-xiaoyu-tip-content">
              <p className="tb-xiaoyu-tip-zh" lang="zh-CN">
                {textSlide.xiaoyuTip.hanzi}
              </p>
              {showPinyin && <p className="tb-xiaoyu-tip-pinyin">{textSlide.xiaoyuTip.pinyin}</p>}
              {showMeaning ? (
                <p className="tb-xiaoyu-tip-vi">{textSlide.xiaoyuTip.meaningVi}</p>
              ) : (
                <p className="tb-xiaoyu-tip-en">{textSlide.xiaoyuTip.meaningEn}</p>
              )}
            </div>
            <SpeakButton
              speech={speech}
              text={textSlide.xiaoyuTip.hanzi}
              label="Nghe giải thích của Tiểu Ngữ"
              speakKey={`tip-l${bundle.lessonNumber}-${textSlide.textNumber}`}
              small
            />
          </aside>
        )}

        {/* Bài khóa 3 có ảnh minh họa lớn nằm ngang phía trên hội thoại đúng theo sách */}
        {textSlide.layoutStyle === 'top-banner' && (
          <div className="tb-scene-top-banner">
            <TextbookCrop crop={textSlide.sceneImage} className="tb-scene-photo" />
          </div>
        )}

        {/* Khối chính: Hội thoại bong bóng + Hình minh họa + Từ mới (生词) + Khung bản dịch */}
        <div className={`tb-main-grid is-text-${textSlide.textNumber}`}>
          {/* Cột Trái: Bong bóng hội thoại (Speech Bubbles) + Khung dịch nghĩa / Từ mới */}
          <div className="tb-dialogue-col">
            <ul className="tb-speech-list" aria-label={`Hội thoại Bài khóa ${textSlide.textNumber}`}>
              {textSlide.turns.map((turn, idx) => {
                const speaker = speakers[turn.speakerId];
                const isTurnPlaying = activeTurnIndex === idx;
                return (
                  <li key={turn.id} className={`tb-speech-item${isTurnPlaying ? ' is-playing' : ''}`}>
                    <div className="tb-speaker-badge">
                      <div className="tb-speaker-avatar-wrap">
                        <TextbookCrop crop={speaker.avatarCrop} rounded />
                      </div>
                      {showPinyin && <span className="tb-speaker-pinyin">{speaker.namePinyin}</span>}
                      <strong className="tb-speaker-zh" lang="zh-CN">
                        {speaker.nameZh}
                      </strong>
                      {showMeaning && <span className="tb-speaker-vi">{speaker.nameVi}</span>}
                    </div>

                    <div className="tb-speech-bubble-wrap">
                      <button
                        type="button"
                        className="tb-speech-bubble"
                        onClick={() => {
                          stopOfficialAudio();
                          speak([{ text: turn.hanzi, pinyin: turn.pinyin, voice: speaker.voiceIndex }], {
                            key: `${slideKey}:${idx}`,
                            rate: speechRate,
                            pinyin: turn.pinyin,
                          });
                        }}
                        title="Bấm vào câu thoại để nghe phát âm"
                      >
                        {showPinyin && <span className="tb-bubble-pinyin">{turn.pinyin}</span>}
                        <span className="tb-bubble-hanzi" lang="zh-CN">
                          {turn.hanzi}
                        </span>
                        {showMeaning && <span className="tb-bubble-meaning-vi">{turn.meaningVi}</span>}
                        {turn.highlightChar && (
                          <span className="tb-bubble-highlight-note">
                            {turn.highlightNoteVi ??
                              `↑ Điểm ngữ pháp trọng tâm: “${turn.highlightChar}”`}
                          </span>
                        )}
                      </button>

                      <SpeakButton
                        speech={speech}
                        text={turn.hanzi}
                        pinyin={turn.pinyin}
                        voice={speaker.voiceIndex}
                        rate={speechRate}
                        speakKey={`${slideKey}:${idx}`}
                        label={`Nghe câu: ${turn.hanzi}`}
                        small
                      />
                    </div>
                  </li>
                );
              })}
            </ul>

            {textSlide.textNumber === 1 && renderNewWordsBox(textSlide, regularWords, properNouns)}

            {textSlide.textNumber === 2 && showMeaning && renderTranslationBox(textSlide)}
          </div>

          {/* Cột Phải: Hình ảnh minh họa (Bài 1, 2) + Khung bản dịch / Khung Từ mới */}
          <div className="tb-side-col">
            {textSlide.layoutStyle === 'side-by-side' && (
              <div className="tb-scene-card">
                <TextbookCrop crop={textSlide.sceneImage} className="tb-scene-photo" />
              </div>
            )}

            {textSlide.textNumber === 1 && showMeaning && renderTranslationBox(textSlide)}

            {(textSlide.textNumber === 2 || textSlide.textNumber === 3) &&
              renderNewWordsBox(textSlide, regularWords, properNouns)}

            {textSlide.textNumber === 3 && showMeaning && renderTranslationBox(textSlide)}
          </div>
        </div>

        {/* Bài tập chọn đáp án đúng / Đúng-Sai sau khi nghe hội thoại trong sách giáo trình */}
        {(() => {
          const listeningCheck = lessonExtras?.listeningChecks?.find(
            (c) => c.textNumber === textSlide.textNumber,
          );
          if (!listeningCheck) return null;
          return (
            <ListeningCheckWidget
              check={listeningCheck}
              lessonNumber={bundle.lessonNumber}
              showPinyin={showPinyin}
              showMeaning={showMeaning}
            />
          );
        })()}

        {/* Các hoạt động thực hành cuối bài khóa (■ 分角色朗读对话...) */}
        {textSlide.activities.length > 1 && (
          <div className="tb-activities-footer">
            {textSlide.activities.slice(1).map((act, idx) => (
              <div key={idx} className="tb-activity-line">
                <span className="tb-red-square" aria-hidden="true" />
                <div>
                  <strong lang="zh-CN">{act.zh}</strong>{' '}
                  {showMeaning ? <span>{act.vi}</span> : <span>{act.en}</span>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Khối Tiểu Ngữ Giảng Đường (小语讲堂 Xiaoyu's Classroom) nếu có trong bài khóa này */}
        {textSlide.grammarPoints && textSlide.grammarPoints.length > 0 &&
          renderGrammarClassroom(textSlide.grammarPoints, textSlide.textNumber)}
      </div>
    );
  };

  /** Hộp Từ mới (生词 New Words) chuẩn thiết kế sách giáo trình — click vào từ mở ngay Slide Phân tích từ vựng */
  const renderNewWordsBox = (
    textSlide: UnifiedTextSlide,
    regularWords: Hsk1VocabEntry[],
    properNouns: Hsk1VocabEntry[],
  ) => {
    const allWords = [...regularWords, ...properNouns];
    const audioKey = `newwords-l${bundle.lessonNumber}-${textSlide.textNumber}`;

    return (
      <section className="tb-newwords-box" aria-label={`Từ mới Bài khóa ${textSlide.textNumber}`}>
        <header className="tb-newwords-header">
          <strong className="tb-newwords-zh" lang="zh-CN">
            生词
          </strong>
          <span className="tb-newwords-en">New Words</span>
          <button
            type="button"
            className={`tb-audio-track-pill is-compact${activeTrackId === textSlide.newWordsAudioLabel && isTrackPlaying ? ' is-playing' : ''}`}
            onClick={() => toggleOfficialTrack(textSlide.newWordsAudioLabel)}
            title={`Phát file Audio gốc ${textSlide.newWordsAudioLabel}.mp3 của mục Từ mới`}
          >
            <Icon
              name={activeTrackId === textSlide.newWordsAudioLabel && isTrackPlaying ? 'stop' : 'volume'}
              size={13}
            />
            <span>🎧 {textSlide.newWordsAudioLabel}.mp3</span>
          </button>
          <button
            type="button"
            className={`tb-audio-track-pill is-compact${speech.activeKey === audioKey ? ' is-playing' : ''}`}
            onClick={() => {
              stopOfficialAudio();
              playVocabList(allWords, audioKey);
            }}
          >
            <Icon name={speech.activeKey === audioKey ? 'stop' : 'play'} size={12} />
            <span>Đọc lần lượt</span>
          </button>
        </header>

        <div className="tb-newwords-body">
          {renderOfficialTrackPlayer(textSlide.newWordsAudioLabel, true)}
          <ul className="tb-newwords-list">
            {regularWords.map((word) => (
              <li key={word.id} className="tb-newword-row">
                <span className="tb-newword-num">{word.numberLabel}</span>
                <button
                  type="button"
                  className="tb-newword-hanzi"
                  lang="zh-CN"
                  onClick={() => openWordDetailSlide(word)}
                  title={`Click để mở slide phân tích bộ thủ & cách viết từ “${word.hanzi}”`}
                >
                  {word.hanzi}
                </button>
                {showPinyin && <span className="tb-newword-pinyin">{word.pinyin}</span>}
                <span className="tb-newword-pos" title={`${word.partOfSpeechVi} (${word.posAbbr})`}>
                  {word.partOfSpeechVi}
                </span>
                {showMeaning && <span className="tb-newword-meaning">{word.meaningVi}</span>}
                <SpeakButton
                  speech={speech}
                  text={word.hanzi}
                  pinyin={word.pinyin}
                  rate={speechRate}
                  speakKey={`nw-l${bundle.lessonNumber}-${word.id}`}
                  label={`Nghe từ ${word.hanzi}`}
                  small
                />
              </li>
            ))}
          </ul>

          {properNouns.length > 0 && (
            <div className="tb-proper-nouns-block">
              <p className="tb-proper-heading">
                <strong lang="zh-CN">专有名词</strong> <span>Proper Nouns · Danh từ riêng</span>
              </p>
              <ul className="tb-newwords-list">
                {properNouns.map((word) => (
                  <li key={word.id} className="tb-newword-row">
                    <span className="tb-newword-num">{word.numberLabel}</span>
                    <button
                      type="button"
                      className="tb-newword-hanzi"
                      lang="zh-CN"
                      onClick={() => openWordDetailSlide(word)}
                      title={`Click để mở slide phân tích từ “${word.hanzi}”`}
                    >
                      {word.hanzi}
                    </button>
                    {showPinyin && <span className="tb-newword-pinyin">{word.pinyin}</span>}
                    <span className="tb-newword-pos">{word.partOfSpeechVi}</span>
                    {showMeaning && <span className="tb-newword-meaning">{word.meaningVi}</span>}
                    <SpeakButton
                      speech={speech}
                      text={word.hanzi}
                      pinyin={word.pinyin}
                      rate={speechRate}
                      speakKey={`nw-l${bundle.lessonNumber}-${word.id}`}
                      label={`Nghe từ ${word.hanzi}`}
                      small
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="tb-newwords-click-hint">
            💡 Bấm vào chữ Hán bất kỳ để mở <strong>Slide phân tích bộ thủ, nét viết &amp; mẹo nhớ</strong>.
          </p>
        </div>
      </section>
    );
  };

  /** Khung giấy màu cam ấm hiển thị bản dịch tiếng Việt & tiếng Anh của đoạn hội thoại */
  const renderTranslationBox = (textSlide: UnifiedTextSlide) => (
    <aside className="tb-translation-box" aria-label="Bản dịch hội thoại">
      <div className="tb-translation-label">Bản dịch tiếng Việt (kèm đối chiếu sách gốc)</div>
      {textSlide.turns.map((turn) => {
        const speaker = speakers[turn.speakerId];
        return (
          <div key={turn.id} className="tb-translation-line">
            <p className="tb-trans-vi">
              <strong>{speaker.nameVi}:</strong> {turn.meaningVi}
            </p>
            <p className="tb-trans-en">
              <span>{speaker.namePinyin}:</span> {turn.meaningEn}
            </p>
          </div>
        );
      })}
    </aside>
  );

  /** Render Slide Phân tích chi tiết từ vựng (khi người học click vào một từ vựng) */
  const renderWordDetailSlide = (word: Hsk1VocabEntry) => {
    const currentIdx = vocabulary.findIndex((w) => w.id === word.id);
    const prevWord = currentIdx > 0 ? vocabulary[currentIdx - 1] : null;
    const nextWord = currentIdx < vocabulary.length - 1 ? vocabulary[currentIdx + 1] : null;

    return (
      <section className="tb-vocab-detail-slide" aria-label={`Slide phân tích chi tiết từ ${word.hanzi}`}>
        <div className="tb-vocab-detail-topbar">
          <button
            type="button"
            className="lx-button lx-button-ghost"
            onClick={() => {
              stop();
              setSelectedWord(null);
            }}
          >
            <Icon name="arrow-left" size={15} />
            Quay lại {slideIndex === 3 ? 'Bảng từ vựng' : `Bài khóa ${word.textIndex}`}
          </button>

          <div className="tb-vocab-quick-chips" role="tablist" aria-label={`Chuyển nhanh giữa các từ trong Bài ${meta.lessonNumber}`}>
            {vocabulary.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`tb-vocab-chip${item.id === word.id ? ' is-current' : ''}`}
                lang="zh-CN"
                onClick={() => openWordDetailSlide(item)}
              >
                {item.hanzi}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Card của từ vựng */}
        <div className="tb-vocab-hero-card">
          <div className="tb-vocab-hero-main">
            <span className="tb-vocab-hero-num">
              Từ {word.numberLabel} · Bài khóa {word.textIndex} (Bài {meta.lessonNumber})
            </span>
            <div className="tb-vocab-hero-word-row">
              <h2 className="tb-vocab-hero-hanzi" lang="zh-CN">
                {word.hanzi}
              </h2>
              <div className="tb-vocab-hero-meta">
                {showPinyin && <p className="tb-vocab-hero-pinyin">{word.pinyin}</p>}
                <div className="tb-vocab-hero-badges">
                  <span className="tb-pos-badge">{word.partOfSpeechVi}</span>
                  <span className="tb-pos-abbr">({word.posAbbr})</span>
                </div>
                {showMeaning && (
                  <p className="tb-vocab-hero-meaning">
                    <strong>Nghĩa tiếng Việt:</strong> {word.meaningVi}{' '}
                    <span className="tb-vocab-hero-en">({word.meaningEn})</span>
                  </p>
                )}
              </div>
              <div className="tb-vocab-hero-audio">
                <button
                  type="button"
                  className={`tb-big-speak-btn${speech.activeKey === `hero-${word.id}` ? ' is-active' : ''}`}
                  onClick={() => playSingleText(word.hanzi, `hero-${word.id}`, 0.85, word.pinyin)}
                >
                  <Icon name={speech.activeKey === `hero-${word.id}` ? 'stop' : 'volume'} size={20} />
                  <span>Nghe từ vựng</span>
                </button>
                <button
                  type="button"
                  className="tb-slow-speak-btn"
                  onClick={() => playSingleText(word.hanzi, `hero-slow-${word.id}`, 0.55, word.pinyin)}
                >
                  🐢 Nghe chậm
                </button>
                <button
                  type="button"
                  className="tb-slow-speak-btn"
                  onClick={() =>
                    openQuickDictionaryLookup(word.hanzi, {
                      hanzi: word.hanzi,
                      pinyin: word.pinyin,
                      meaningVi: word.meaningVi,
                      partOfSpeech: word.partOfSpeechVi,
                      hskLevel: 1,
                    })
                  }
                >
                  🔍 Tra từ điển
                </button>
              </div>
            </div>
          </div>

          {/* Câu ví dụ trong giáo trình */}
          <div className="tb-vocab-example-bar">
            <div className="tb-vocab-example-copy">
              <span className="tb-example-tag">Câu trong bài khóa</span>
              <p className="tb-example-zh" lang="zh-CN">
                {word.exampleHanzi}
              </p>
              {showPinyin && <p className="tb-example-pinyin">{word.examplePinyin}</p>}
              {showMeaning && <p className="tb-example-vi">{word.exampleMeaningVi}</p>}
            </div>
            <SpeakButton
              speech={speech}
              text={word.exampleHanzi}
              rate={speechRate}
              speakKey={`ex-${word.id}`}
              label="Nghe câu ví dụ"
            />
          </div>

          {/* Mẹo nhớ toàn bộ từ vựng */}
          <div className="tb-word-memory-banner">
            <Icon name="bulb" size={18} />
            <div>
              <strong>Mẹo nhớ nhanh từ “{word.hanzi}”:</strong>
              <p>{word.memoryTipVi}</p>
            </div>
          </div>
        </div>

        {/* Phân tích chi tiết từng chữ Hán: Bộ thủ, Các nét, Ô Mễ viết mẫu và Mẹo nhớ */}
        <div className="tb-char-breakdown-section">
          <h3 className="tb-breakdown-title">
            Phân tích cấu tạo Bộ thủ, Thứ tự các nét &amp; Cách viết ({word.characters.length} chữ Hán)
          </h3>
          <div className="tb-char-analysis-list">
            {word.characters.map((charDetail, idx) => (
              <CharacterStrokeBox key={`${charDetail.character}-${idx}`} detail={charDetail} speech={speech} />
            ))}
          </div>
        </div>

        {/* Điều hướng Từ trước / Từ tiếp theo */}
        <div className="tb-vocab-detail-nav">
          {prevWord ? (
            <button type="button" className="lx-button lx-button-ghost" onClick={() => openWordDetailSlide(prevWord)}>
              <Icon name="arrow-left" size={15} />
              Từ trước: <strong lang="zh-CN">{prevWord.hanzi}</strong> ({prevWord.meaningVi})
            </button>
          ) : (
            <span />
          )}
          {nextWord ? (
            <button type="button" className="lx-button" onClick={() => openWordDetailSlide(nextWord)}>
              Từ tiếp theo: <strong lang="zh-CN">{nextWord.hanzi}</strong> ({nextWord.meaningVi})
              <Icon name="arrow-right" size={15} />
            </button>
          ) : (
            <button type="button" className="lx-button" onClick={() => setSelectedWord(null)}>
              Hoàn tất xem từ vựng
            </button>
          )}
        </div>
      </section>
    );
  };

  /** Slide 4: Bảng Từ vựng tổng hợp (Chữ Hán, Loại từ vựng, Pinyin, Nghĩa tiếng Việt, Loa + Click mở Slide chi tiết) */
  const renderVocabTableSlide = () => (
    <div className="tb-page-sheet">
      <div className="tb-vocab-slide-header">
        <div>
          <span className="tb-section-kicker">Tổng hợp từ mới Bài {meta.lessonNumber} · 《新HSK教程 1》</span>
          <h3 className="tb-vocab-slide-title">
            Bảng Từ vựng Bài {meta.lessonNumber}: {meta.titleZh} ({vocabulary.length} từ vựng &amp; danh từ riêng)
          </h3>
        </div>
        <div className="tb-vocab-header-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <button
            type="button"
            className={`lx-button${speech.activeKey === `all-vocab-l${meta.lessonNumber}` ? ' lx-button-soft' : ''}`}
            onClick={() => playVocabList(vocabulary, `all-vocab-l${meta.lessonNumber}`)}
          >
            <Icon name={speech.activeKey === `all-vocab-l${meta.lessonNumber}` ? 'stop' : 'volume'} size={15} />
            {speech.activeKey === `all-vocab-l${meta.lessonNumber}`
              ? 'Dừng phát'
              : `Nghe toàn bộ ${vocabulary.length} từ`}
          </button>
          <button
            type="button"
            className="lx-button lx-button-ghost"
            onClick={() => void handleAddAllToFlashcard()}
            disabled={isSavingFlashcards}
          >
            <Icon name="layers" size={15} />
            {isSavingFlashcards ? 'Đang tạo Flashcard…' : 'Thêm tất cả vào Flashcard'}
          </button>
          <button
            type="button"
            className="lx-button lx-button-ghost"
            onClick={() => {
              const chars = Array.from(
                new Set(
                  vocabulary.flatMap((word) => Array.from(word.hanzi).filter((char) => /[\u3400-\u9fff\uF900-\uFAFF]/.test(char))),
                ),
              ).join('');
              router.push(`/writing?chars=${encodeURIComponent(chars)}`);
            }}
          >
            <Icon name="pen" size={15} />
            In phiếu A4 luyện chữ
          </button>
        </div>
      </div>

      <div className="tb-vocab-official-tracks">
        {getOfficialLessonTracks(bundle.lessonNumber)
          .filter((t) => t.category === 'newwords')
          .map((t) => (
            <div key={t.trackId}>{renderOfficialTrackPlayer(t.trackId, true)}</div>
          ))}
      </div>

      <div className="lx-vocab-table-wrap tb-vocab-table-card">
        <table className="lx-vocab-table tb-vocab-full-table">
          <thead>
            <tr>
              <th scope="col">STT</th>
              <th scope="col">Chữ Hán</th>
              <th scope="col">Loại từ</th>
              <th scope="col">Pinyin</th>
              <th scope="col">Nghĩa tiếng Việt</th>
              <th scope="col">Nghe</th>
              <th scope="col">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {vocabulary.map((word) => (
              <tr
                key={word.id}
                className="tb-vocab-tr-clickable"
                onClick={() => openWordDetailSlide(word)}
              >
                <td>
                  <span className="tb-table-num">
                    {word.numberLabel} <small>Bài khóa {word.textIndex}</small>
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className="lx-vocab-word-link tb-table-hanzi-btn"
                    lang="zh-CN"
                    onClick={(e) => {
                      e.stopPropagation();
                      openWordDetailSlide(word);
                    }}
                    title={`Click xem phân tích nét viết từ “${word.hanzi}”`}
                  >
                    {word.hanzi}
                  </button>
                </td>
                <td>
                  <span className="lx-vocab-part-of-speech">
                    {word.partOfSpeechVi}
                  </span>
                </td>
                <td className="lx-word-pinyin">
                  {showPinyin ? word.pinyin : <span className="tb-hidden-pill">Đã ẩn Pinyin</span>}
                </td>
                <td className="lx-word-meaning">
                  {showMeaning ? (
                    <div>
                      <strong>{word.meaningVi}</strong>
                      <small className="tb-table-en"> · {word.meaningEn}</small>
                    </div>
                  ) : (
                    <span className="tb-hidden-pill">Đã ẩn nghĩa</span>
                  )}
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <SpeakButton
                    speech={speech}
                    text={word.hanzi}
                    pinyin={word.pinyin}
                    rate={speechRate}
                    speakKey={`tbl-l${meta.lessonNumber}-${word.id}`}
                    label={`Nghe từ ${word.hanzi}`}
                    small
                  />
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="tb-table-actions">
                    <button
                      type="button"
                      className="tb-open-detail-pill"
                      onClick={() => openWordDetailSlide(word)}
                    >
                      Nét viết →
                    </button>
                    <button
                      type="button"
                      className="tb-open-lookup-pill"
                      onClick={() =>
                        openQuickDictionaryLookup(word.hanzi, {
                          hanzi: word.hanzi,
                          pinyin: word.pinyin,
                          meaningVi: word.meaningVi,
                          partOfSpeech: word.partOfSpeechVi,
                          hskLevel: 1,
                        })
                      }
                      title={`Tra từ trực tiếp “${word.hanzi}”`}
                    >
                      Tra từ
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  /** Slide 5: 跟读绕口令 (Shadow the Tongue Twister) & 小语的彩蛋 / 学习小结 */
  const renderPinyinBonusSlide = () => {
    const ttFullText = tongueTwister.lines.map((l) => l.hanzi).join(' ');
    const ttFullPinyin = tongueTwister.lines.map((l) => l.pinyin).join(' ');
    const bonus = tongueTwister.bonusContent;
    const ttPreviewPage = tongueTwister.previewStartPage ?? pages[pages.length - 1];

    return (
      <div className="tb-page-sheet">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">
              跟读绕口令
            </span>
            <span className="tb-ribbon-en">
              Shadow the Tongue Twister · 🔊 {tongueTwister.audioTrackLabel}
            </span>
          </div>

        </div>

        <div className="tb-tongue-twister-card">
          {renderOfficialTrackPlayer(tongueTwister.audioTrackLabel)}
          <div className="tb-tt-controls">
            <button
              type="button"
              className={`tb-audio-track-pill${speech.activeKey === 'tt-normal' ? ' is-playing' : ''}`}
              onClick={() => {
                stopOfficialAudio();
                playSingleText(ttFullText, 'tt-normal', 0.85, ttFullPinyin);
              }}
            >
              <Icon name={speech.activeKey === 'tt-normal' ? 'stop' : 'volume'} size={14} />
              <span>Đọc mẫu cả bài (Tốc độ chuẩn)</span>
            </button>
            <button
              type="button"
              className={`tb-audio-track-pill${speech.activeKey === 'tt-slow' ? ' is-playing' : ''}`}
              onClick={() => {
                stopOfficialAudio();
                playSingleText(ttFullText, 'tt-slow', 0.65, ttFullPinyin);
              }}
            >
              <Icon name={speech.activeKey === 'tt-slow' ? 'stop' : 'volume'} size={14} />
              <span>🐢 Đọc chậm từng chữ</span>
            </button>
          </div>

          <div className="tb-tt-lines">
            {tongueTwister.lines.map((line) => (
              <div key={line.id} className="tb-tt-line-row">
                <div className="tb-tt-rubies">
                  {line.words.map((w, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`tb-tt-char-box${w.tone === 0 ? ' is-punct' : ''}`}
                      onClick={() => {
                        if (w.tone > 0) {
                          stopOfficialAudio();
                          playSingleText(w.hanzi, `tt-char-${line.id}-${idx}`, 0.8, w.pinyin, 'pinyin');
                        }
                      }}
                      title={w.tone > 0 ? `Bấm để nghe âm Pinyin: ${w.pinyin} (${w.hanzi})` : undefined}
                    >
                      {showPinyin && <span className="tb-tt-pinyin">{w.pinyin || '\u00A0'}</span>}
                      <span className="tb-tt-hanzi" lang="zh-CN">
                        {w.hanzi}
                      </span>
                    </button>
                  ))}
                </div>
                <SpeakButton
                  speech={speech}
                  text={line.hanzi}
                  pinyin={line.pinyin}
                  rate={speechRate}
                  speakKey={`tt-line-${line.id}`}
                  label={`Nghe câu: ${line.hanzi}`}
                />
              </div>
            ))}
          </div>

          {showMeaning && (
            <div className="tb-tt-translation">
              {tongueTwister.lines.map((line) => (
                <div key={line.id}>
                  <p className="tb-trans-vi">• {line.vi}</p>
                  <p className="tb-trans-en">{line.en}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Hộp 小语助力 / 小语的例子 */}
        <aside className="tb-xiaoyu-tip-box">
          <div className="tb-xiaoyu-tip-avatar">
            <TextbookCrop crop={tipAvatarCrop} />
            <span className="tb-xiaoyu-tip-tag" lang="zh-CN">
              {bundle.lessonNumber === 3 ? '小语的例子' : '小语助力'}
            </span>
            <small>{bundle.lessonNumber === 3 ? "Xiaoyu's Example" : "Xiaoyu's Tip"}</small>
          </div>
          <div className="tb-xiaoyu-tip-content">
            <p className="tb-xiaoyu-tip-zh" lang="zh-CN">
              {tongueTwister.xiaoyuTip.hanzi}
            </p>
            {showPinyin && <p className="tb-xiaoyu-tip-pinyin">{tongueTwister.xiaoyuTip.pinyin}</p>}
            {showMeaning ? (
              <p className="tb-xiaoyu-tip-vi">{tongueTwister.xiaoyuTip.vi}</p>
            ) : (
              <p className="tb-xiaoyu-tip-en">{tongueTwister.xiaoyuTip.en}</p>
            )}
          </div>
          <SpeakButton
            speech={speech}
            text={tongueTwister.xiaoyuTip.hanzi}
            speakKey="tt-xiaoyu-tip"
            label="Nghe lời nhắn của Tiểu Ngữ"
            small
          />
        </aside>

        {/* Mục 小语的彩蛋 / Trọng tâm ngữ âm */}
        <div className="tb-section-ribbon-row" style={{ marginTop: 10 }}>
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">
              {bundle.lessonNumber === 3 ? '语音与小结' : '小语的彩蛋'}
            </span>
            <span className="tb-ribbon-en">▶ {bonus.videoLabel}</span>
          </div>
        </div>

        <div className="tb-bonus-grid">
          <div className="tb-bonus-card-preview">
            <TextbookCrop crop={bonus.easelCrop} className="tb-scene-photo" />
          </div>

          <div className="tb-bonus-interactive">
            <h4 className="tb-bonus-title">
              <span lang="zh-CN">{bonus.titleZh}</span> · {bonus.titleVi}
            </h4>
            <p className="tb-bonus-desc">
              Bấm vào từng thẻ âm tiết bên dưới để nghe phát âm mẫu:
            </p>
            <div className="tb-tones-grid">
              {bonus.tones.map((t) => (
                <button
                  key={t.tone}
                  type="button"
                  className={`tb-tone-card${speech.activeKey === `tone-${t.tone}` ? ' is-active' : ''}`}
                  onClick={() => {
                    stopOfficialAudio();
                    playSingleText(
                      t.hanzi,
                      `tone-${t.tone}`,
                      0.8,
                      t.hanzi.length === 1 ? t.mark.split(' ')[0] : undefined,
                    );
                  }}
                >
                  <div className="tb-tone-top">
                    <span className="tb-tone-badge">Mẫu {t.tone}</span>
                    <strong className="tb-tone-mark">{t.mark}</strong>
                    <span className="tb-tone-hanzi" lang="zh-CN">
                      {t.hanzi}
                    </span>
                  </div>
                  <small>{t.meaningVi}</small>
                </button>
              ))}
            </div>

            <div className="tb-sandhi-box" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div className="tb-sandhi-copy">
                  <strong>⭐ {bonus.sandhiRule.titleVi}</strong>
                  <p className="tb-sandhi-formula">{bonus.sandhiRule.formula}</p>
                  <p className="tb-sandhi-desc">{bonus.sandhiRule.explanationVi}</p>
                </div>
                <SpeakButton
                  speech={speech}
                  text={bonus.sandhiRule.sampleHanzi}
                  pinyin={bonus.sandhiRule.samplePinyin}
                  speakKey="sandhi-sample"
                  label={`Nghe mẫu: ${bonus.sandhiRule.sampleHanzi}`}
                />
              </div>

              {bonus.sandhiRule.examples && bonus.sandhiRule.examples.length > 0 && (
                <div className="tb-sandhi-examples">
                  <span className="tb-sandhi-examples-label">Ví dụ minh họa biến điệu (bấm loa để nghe):</span>
                  <div className="tb-sandhi-examples-grid">
                    {bonus.sandhiRule.examples.map((ex, exIdx) => (
                      <div key={exIdx} className="tb-sandhi-example-card">
                        <div className="tb-sandhi-example-copy">
                          <div className="tb-sandhi-example-top">
                            <strong lang="zh-CN" className="tb-sandhi-ex-zh">{ex.hanzi}</strong>
                            <span className="tb-sandhi-ex-py">{ex.pinyin}</span>
                          </div>
                          {showMeaning && <small className="tb-sandhi-ex-vi">{ex.vi}</small>}
                        </div>
                        <SpeakButton
                          speech={speech}
                          text={ex.hanzi}
                          pinyin={ex.speakPinyin}
                          speakKey={`sandhi-ex-${meta.lessonNumber}-${exIdx}`}
                          label={`Nghe ví dụ biến điệu: ${ex.hanzi}`}
                          small
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Hoạt động lớp học (课堂活动 Classroom Activity) */}
        {lessonExtras?.classroomActivity && (
          <ClassroomActivityWidget
            activity={lessonExtras.classroomActivity}
            lessonNumber={bundle.lessonNumber}
            showPinyin={showPinyin}
            showMeaning={showMeaning}
            speech={speech}
          />
        )}

        {/* Tổng kết học tập định kỳ (学习小结 Learning Summary — Bài 3, 6, 9, 12, 15) */}
        {lessonExtras?.learningSummary && (
          <LearningSummaryWidget
            summary={lessonExtras.learningSummary}
            lessonNumber={bundle.lessonNumber}
            showPinyin={showPinyin}
            showMeaning={showMeaning}
            speech={speech}
          />
        )}
      </div>
    );
  };

  const markLessonComplete = async () => {
    if (isLessonCompleted || isSavingCompletion) return;
    setIsSavingCompletion(true);
    setCompletionError('');
    try {
      const response = await fetch(
        `/api/courses/${encodeURIComponent(courseSlug)}/lessons/${lessonNumber}/progress`,
        { method: 'POST' },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Không thể lưu tiến độ bài học.');
      setIsLessonCompleted(true);
      window.dispatchEvent(
        new CustomEvent('course-progress-updated', { detail: { courseSlug, lessonNumber } }),
      );
    } catch (error) {
      setCompletionError(error instanceof Error ? error.message : 'Không thể lưu tiến độ bài học.');
    } finally {
      setIsSavingCompletion(false);
    }
  };

  const refreshAddedExercises = async () => {
    const response = await fetch(
      `/api/courses/${encodeURIComponent(courseSlug)}/lessons/${lessonNumber}/exercises`,
      { cache: 'no-store' },
    );
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? 'Không thể tải bài tập.');
    setAddedExercises(result.exercises);
  };

  const saveAddedExercise = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSavingExercise(true);
    setExerciseError('');
    setExerciseSaveMessage('');
    try {
      const response = await fetch(
        `/api/courses/${encodeURIComponent(courseSlug)}/lessons/${lessonNumber}/exercises`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            promptVi: newExercisePrompt,
            optionsZh: newExerciseOptions,
            correctOptionIndex: newExerciseCorrectIndex,
            isPublished: publishNewExercise,
          }),
        },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Không thể lưu bài tập.');
      await refreshAddedExercises();
      setNewExercisePrompt('');
      setNewExerciseOptions(['', '', '', '']);
      setNewExerciseCorrectIndex(0);
      setExerciseSaveMessage(publishNewExercise ? 'Đã đăng bài tập cho học viên.' : 'Đã lưu bài tập ở dạng nháp.');
    } catch (error) {
      setExerciseError(error instanceof Error ? error.message : 'Không thể lưu bài tập.');
    } finally {
      setIsSavingExercise(false);
    }
  };

  const submitAddedExercises = async () => {
    const publishedExercises = addedExercises.filter((item) => item.isPublished);
    if (publishedExercises.length === 0 || isSubmittingExercises) return;
    const unanswered = publishedExercises.filter((item) => exerciseSelections[item.id] === undefined);
    if (unanswered.length > 0) {
      setExerciseError(`Hãy chọn đáp án cho ${unanswered.length} câu trước khi nộp.`);
      return;
    }

    setIsSubmittingExercises(true);
    setExerciseError('');
    try {
      const response = await fetch(
        `/api/courses/${encodeURIComponent(courseSlug)}/lessons/${lessonNumber}/exercises/submit`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            answers: publishedExercises.map((item) => ({
              id: item.id,
              selectedIndex: exerciseSelections[item.id],
            })),
          }),
        },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Không thể chấm bài tập.');
      setExerciseResults(
        Object.fromEntries((result.results as Hsk1ExerciseResult[]).map((item) => [item.id, item])),
      );
    } catch (error) {
      setExerciseError(error instanceof Error ? error.message : 'Không thể chấm bài tập.');
    } finally {
      setIsSubmittingExercises(false);
    }
  };

  /** Slide 6: Luyện tập trắc nghiệm & Tổng kết */
  const renderQuizSlide = () => {
    const hasWorkbookL1 = bundle.lessonNumber === 1;
    const hasWorkbookL2L3 = bundle.lessonNumber === 2 || bundle.lessonNumber === 3;
    const workbookFullLesson = getHsk1WorkbookFullLesson(bundle.lessonNumber);
    const hasTextbookComprehensive =
      Boolean(lessonExtras?.comprehensiveExercises) ||
      hasWorkbookL1 ||
      hasWorkbookL2L3 ||
      Boolean(workbookFullLesson);
    const correctCount = quiz.filter((q) => quizAnswers[q.id] === q.answer).length;
    const answeredAll = quiz.every((q) => quizAnswers[q.id] !== undefined);
    const viewedAllSlides = slideMeta.every((_, index) => visitedSlides.includes(index));
    const nextLessonNum = (bundle.lessonNumber < MAX_SUPPORTED_LESSON ? bundle.lessonNumber + 1 : 1) as SupportedHsk1LessonNumber;
    const nextLessonMeta = ALL_LESSON_BUNDLES[nextLessonNum].meta;

    return (
      <div className="tb-page-sheet">
        {/* Bài tập chuẩn Sách bài tập (学练手册) cho Bài 1 */}
        {hasWorkbookL1 && (
          <Hsk1WorkbookL1Widget
            showPinyin={showPinyin}
            showMeaning={showMeaning}
            speech={speech}
          />
        )}

        {/* Bài tập tổng hợp chuẩn sách giáo trình (综合练习: 选词填空 + 看图完成句子/描述图片) */}
        {lessonExtras?.comprehensiveExercises && (
          <ComprehensiveExerciseWidget
            exercises={lessonExtras.comprehensiveExercises}
            lessonNumber={bundle.lessonNumber}
            showPinyin={showPinyin}
            showMeaning={showMeaning}
            speech={speech}
          />
        )}

        {/* Bài tập chuẩn Sách bài tập (学练手册) cho Bài 2 & Bài 3 */}
        {(bundle.lessonNumber === 2 || bundle.lessonNumber === 3) && (
          <Hsk1WorkbookL2L3Widget
            key={bundle.lessonNumber}
            lessonNumber={bundle.lessonNumber}
            showPinyin={showPinyin}
            showMeaning={showMeaning}
            speech={speech}
          />
        )}

        {/* Bài tập chuẩn Sách bài tập (学练手册) cho Bài 4 → Bài 15 */}
        {workbookFullLesson && (
          <Hsk1WorkbookFullWidget
            key={workbookFullLesson.lessonNumber}
            data={workbookFullLesson}
            showPinyin={showPinyin}
            showMeaning={showMeaning}
            speech={speech}
          />
        )}

        {/* Chỉ hiển thị khối kiểm tra nhanh cũ ở các bài chưa có 综合练习 chuẩn SGK (Bài 1–2) để tránh trùng lặp */}
        {!hasTextbookComprehensive && (
          <>
            <div className="tb-vocab-slide-header">
              <div>
                <span className="tb-section-kicker">Thực hành cuối bài · Lesson {meta.lessonNumber}</span>
                <h3 className="tb-vocab-slide-title">
                  Kiểm tra nhanh kiến thức Bài {meta.lessonNumber}: {meta.titleZh} ({meta.titleVi})
                </h3>
                <p className="tb-vocab-slide-desc">
                  Chọn đáp án đúng cho {quiz.length} câu hỏi dưới đây để củng cố từ vựng và ngữ pháp trọng tâm của Bài {meta.lessonNumber}.
                </p>
              </div>
            </div>

            <div className="lx-quiz-list">
              {quiz.map((question, idx) => (
                <QuizQuestion
                  key={question.id}
                  index={idx}
                  question={question}
                  selected={quizAnswers[question.id]}
                  onSelect={(opt) => setQuizAnswers((prev) => ({ ...prev, [question.id]: opt }))}
                />
              ))}
            </div>
          </>
        )}

        <section className="tb-added-exercises" aria-label="Bài tập bổ sung">
          <div className="tb-added-exercises-heading">
            <div>
              <span className="tb-section-kicker">Luyện dịch</span>
              <h4>Bài tập dịch Việt → Trung</h4>
            </div>
            {isAdmin && <span className="tb-admin-badge">Quản trị viên</span>}
          </div>

          {isAdmin && (
            <form className="tb-admin-exercise-form" onSubmit={saveAddedExercise}>
              <label>
                Câu tiếng Việt
                <input
                  type="text"
                  value={newExercisePrompt}
                  onChange={(event) => setNewExercisePrompt(event.target.value)}
                  maxLength={500}
                  required
                  placeholder="Ví dụ: Chào cô Vương ạ!"
                />
              </label>
              <fieldset>
                <legend>Các lựa chọn tiếng Trung · chọn đáp án đúng</legend>
                {newExerciseOptions.map((option, index) => (
                  <div className="tb-admin-option-row" key={`new-option-${index}`}>
                    <input
                      type="radio"
                      name="new-exercise-correct-option"
                      checked={newExerciseCorrectIndex === index}
                      onChange={() => setNewExerciseCorrectIndex(index)}
                      aria-label={`Đánh dấu lựa chọn ${index + 1} là đáp án đúng`}
                    />
                    <input
                      type="text"
                      value={option}
                      onChange={(event) =>
                        setNewExerciseOptions((previous) =>
                          previous.map((item, itemIndex) => (itemIndex === index ? event.target.value : item)),
                        )
                      }
                      maxLength={100}
                      required
                      lang="zh-CN"
                      placeholder={`Lựa chọn ${index + 1} bằng tiếng Trung`}
                    />
                  </div>
                ))}
              </fieldset>
              <label className="tb-admin-publish-toggle">
                <input
                  type="checkbox"
                  checked={publishNewExercise}
                  onChange={(event) => setPublishNewExercise(event.target.checked)}
                />
                Hiển thị bài tập cho học viên ngay khi lưu
              </label>
              <button type="submit" className="lx-button" disabled={isSavingExercise}>
                {isSavingExercise ? 'Đang lưu…' : publishNewExercise ? 'Đăng bài tập' : 'Lưu bài tập nháp'}
              </button>
              {exerciseSaveMessage && <p className="tb-admin-save-message" role="status">{exerciseSaveMessage}</p>}
            </form>
          )}

          {exerciseError && <p className="tb-exercise-error" role="alert">{exerciseError}</p>}

          {addedExercises.filter((item) => item.isPublished).length > 0 ? (
            <div className="tb-added-exercise-list">
              {addedExercises.filter((item) => item.isPublished).map((item, index) => {
                const result = exerciseResults[item.id];
                return (
                  <fieldset className="tb-added-exercise-card" key={item.id}>
                    <legend>{index + 1}. {item.promptVi}</legend>
                    <div className="tb-added-exercise-options">
                      {item.optionsZh.map((option, optionIndex) => {
                        const isCorrectOption = result?.correctOptionIndex === optionIndex;
                        const isSelectedWrong = result?.selectedIndex === optionIndex && !result.correct;
                        return (
                          <label
                            key={`${item.id}-${optionIndex}`}
                            className={`${isCorrectOption ? 'is-correct' : ''}${isSelectedWrong ? ' is-wrong' : ''}`}
                          >
                            <input
                              type="radio"
                              name={`exercise-${item.id}`}
                              value={optionIndex}
                              checked={exerciseSelections[item.id] === optionIndex}
                              disabled={Boolean(result)}
                              onChange={() => {
                                setExerciseSelections((previous) => ({ ...previous, [item.id]: optionIndex }));
                                setExerciseResults((previous) => {
                                  const next = { ...previous };
                                  delete next[item.id];
                                  return next;
                                });
                              }}
                            />
                            <span lang="zh-CN">{option}</span>
                            {isCorrectOption && <Icon name="check" size={15} />}
                          </label>
                        );
                      })}
                    </div>
                    {result && (
                      <p className={result.correct ? 'tb-exercise-feedback is-correct' : 'tb-exercise-feedback is-wrong'}>
                        {result.correct
                          ? 'Chính xác!'
                          : `Chưa đúng. Đáp án là: ${result.correctOptionZh}`}
                      </p>
                    )}
                  </fieldset>
                );
              })}
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={submitAddedExercises}
                disabled={
                  isSubmittingExercises
                  || addedExercises.filter((item) => item.isPublished).length === 0
                  || addedExercises.filter((item) => item.isPublished).every((item) => exerciseResults[item.id])
                }
              >
                {isSubmittingExercises ? 'Đang chấm…' : 'Nộp bài dịch'}
              </button>
            </div>
          ) : (
            <p className="tb-added-exercise-empty">
              {isAdmin ? 'Chưa có bài tập đã đăng.' : 'Chưa có bài tập bổ sung cho bài này.'}
            </p>
          )}

          {isAdmin && addedExercises.some((item) => !item.isPublished) && (
            <details className="tb-admin-drafts">
              <summary>Bài tập nháp ({addedExercises.filter((item) => !item.isPublished).length})</summary>
              <ul>
                {addedExercises.filter((item) => !item.isPublished).map((item) => (
                  <li key={item.id}>
                    <span>{item.promptVi}</span>
                    <small>Đáp án: {item.optionsZh[item.correctOptionIndex ?? -1] ?? 'Chưa chọn'}</small>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>

        {(hasTextbookComprehensive || answeredAll) && (
          <div className="lx-summary" style={{ marginTop: 18 }}>
            <span className="lx-summary-badge" aria-hidden="true">
              <Icon name="check" size={26} strokeWidth={2.4} />
            </span>
            <h3>
              Chúc mừng bạn đã hoàn tất bài học!
            </h3>
            <p>
              {hasTextbookComprehensive
                ? `Bạn đã hoàn thành toàn bộ 3 bài khóa, ${vocabulary.length} từ vựng, các điểm ngữ pháp trọng tâm và Bài tập tổng hợp (综合练习) của Bài ${meta.lessonNumber} HSK 1 (3.0).`
                : `Bạn đã trả lời đúng ${correctCount} / ${quiz.length} câu và hoàn thành toàn bộ 3 bài khóa, ${vocabulary.length} từ vựng và các điểm ngữ pháp trọng tâm của Bài ${meta.lessonNumber} HSK 1 (3.0).`}
            </p>
            <div className="lx-summary-actions">
              <button type="button" className="lx-button" onClick={() => goToSlide(0)}>
                Học lại từ Slide 1
              </button>
              <button type="button" className="lx-button" onClick={() => goToSlide(3)}>
                Xem lại Bảng từ vựng &amp; Bộ thủ
              </button>
              {isLessonCompleted ? (
                <p className="tb-lesson-completed" role="status">
                  <Icon name="check" size={16} />
                  Đã học xong Bài {meta.lessonNumber}
                </p>
              ) : viewedAllSlides ? (
                <button
                  type="button"
                  className="lx-button"
                  onClick={markLessonComplete}
                  disabled={isSavingCompletion}
                >
                  <Icon name="check" size={15} />
                  {isSavingCompletion ? 'Đang lưu tiến độ…' : 'Đã học xong bài này'}
                </button>
              ) : (
                <p className="tb-completion-hint">Mở đủ các slide để đánh dấu hoàn thành bài.</p>
              )}
              <Link
                href={`/learn?level=1&lesson=${nextLessonNum}`}
                className="lx-button lx-button-ghost"
              >
                {bundle.lessonNumber < MAX_SUPPORTED_LESSON
                  ? `Học tiếp Bài ${formatLessonNum(nextLessonNum)}: ${nextLessonMeta.titleZh} →`
                  : '← Ôn lại từ Bài 01: AI小语，你好！'}
              </Link>
              <Link href="/review" className="lx-button lx-button-ghost">
                Ôn tập Flashcard HSK 1
              </Link>
            </div>
            {completionError && <p className="tb-exercise-error" role="alert">{completionError}</p>}
            {!isSignedIn && !isLessonCompleted && (
              <p className="tb-completion-hint">
                Đăng nhập để lưu tiến độ bài học.
                {' '}
                <Link href="/login">Đăng nhập</Link>
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  const progressPercent = Math.round((visitedSlides.length / slideMeta.length) * 100);
  const currentMeta = slideMeta[slideIndex] ?? slideMeta[0];

  return (
    <div className="tb-deck-wrapper">
      {/* Thanh Stepper chọn Slide 1..6 */}
      <section className="lx-card lx-steps tb-slide-stepper" aria-label="Danh sách Slide bài giảng">
        <ol className="lx-steps-list tb-steps-6">
          {slideMeta.map((item, idx) => {
            const isCurrent = idx === slideIndex && !selectedWord;
            const isDone = visitedSlides.includes(idx);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`lx-step${isCurrent ? ' is-current' : ''}${isDone ? ' is-done' : ''}`}
                  onClick={() => goToSlide(idx)}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <span className="lx-step-dot">
                    {isDone && !isCurrent ? <Icon name="check" size={13} strokeWidth={2.4} /> : idx + 1}
                  </span>
                  <span className="lx-step-label">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="lx-progress-row">
          <span>
            {selectedWord
              ? `Đang xem Slide Phân tích chi tiết từ vựng: “${selectedWord.hanzi}” (${selectedWord.meaningVi})`
              : `Đang học ${currentMeta.badge}: ${currentMeta.title} — Đã mở ${visitedSlides.length}/${slideMeta.length} slide`}
          </span>
          <strong>{progressPercent}%</strong>
        </div>
        <div
          className="lx-progress"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Tiến độ bài giảng"
        >
          <span style={{ width: `${progressPercent}%` }} />
        </div>
      </section>

      {/* Khung Slide chính */}
      <article className="lx-card lx-stage tb-stage-card" ref={stageRef}>
        <header className="tb-slide-toolbar">
          <div className="tb-slide-toolbar-left">
            <span className="tb-slide-badge">
              {selectedWord
                ? `Phân tích từ vựng · Từ ${selectedWord.numberLabel}`
                : isCompletionView
                  ? `Hoàn thành · Bài ${formatLessonNum(meta.lessonNumber)}`
                  : currentMeta.badge}
            </span>
            <h2 className="tb-slide-main-heading">
              {selectedWord
                ? `Chi tiết từ vựng: ${selectedWord.hanzi} (${selectedWord.pinyin})`
                : isCompletionView
                  ? `Tổng kết Bài ${formatLessonNum(meta.lessonNumber)}: ${meta.titleZh} (${meta.titleVi})`
                  : currentMeta.title}
            </h2>
          </div>

          <div className="tb-slide-toolbar-controls">
            <div className="lx-toggles">
              <Toggle pressed={showPinyin} onChange={setShowPinyin}>
                Pinyin
              </Toggle>
              <Toggle pressed={showMeaning} onChange={setShowMeaning}>
                Nghĩa tiếng Việt
              </Toggle>
            </div>

            <div className="tb-rate-switch" role="group" aria-label="Tốc độ giọng đọc">
              <button
                type="button"
                className={`tb-rate-btn${speechRate < 0.75 ? ' is-active' : ''}`}
                onClick={() => setSpeechRate(0.68)}
              >
                Chậm
              </button>
              <button
                type="button"
                className={`tb-rate-btn${speechRate >= 0.75 ? ' is-active' : ''}`}
                onClick={() => setSpeechRate(0.88)}
              >
                Chuẩn
              </button>
            </div>
          </div>
        </header>

        <VoiceNotice speech={speech} />

        <div
          className="lx-stage-body"
          key={
            selectedWord
              ? `word-${selectedWord.id}`
              : isCompletionView
                ? `l${bundle.lessonNumber}-completed`
                : `l${bundle.lessonNumber}-slide-${slideIndex}`
          }
        >
          {selectedWord ? (
            renderWordDetailSlide(selectedWord)
          ) : isCompletionView ? (
            <div className="lx-summary" style={{ padding: '36px 24px' }}>
              <span className="lx-summary-badge" aria-hidden="true">
                <Icon name="check" size={28} strokeWidth={2.5} />
              </span>
              <h3>Chúc mừng bạn đã hoàn tất bài học!</h3>
              <p>
                Bạn đã hoàn thành toàn bộ {slideMeta.length} slide bài giảng, {vocabulary.length} mục từ vựng và điểm ngữ pháp trọng tâm của{' '}
                <strong>
                  Bài {formatLessonNum(meta.lessonNumber)}: {meta.titleZh} ({meta.titleVi})
                </strong>
                .
              </p>
              <dl className="lx-summary-stats">
                <div>
                  <dt>Tiến độ slide</dt>
                  <dd>
                    {visitedSlides.length}/{slideMeta.length}
                  </dd>
                </div>
                <div>
                  <dt>Từ vựng</dt>
                  <dd>{vocabulary.length} từ</dd>
                </div>
                <div>
                  <dt>Kiểm tra</dt>
                  <dd>
                    {quiz.filter((q) => quizAnswers[q.id] === q.answer).length}/{quiz.length}
                  </dd>
                </div>
              </dl>
              <div className="lx-summary-actions">
                {bundle.lessonNumber < MAX_SUPPORTED_LESSON ? (
                  <Link
                    href={`/learn?level=1&lesson=${bundle.lessonNumber + 1}`}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="lx-button"
                  >
                    Học tiếp Bài {formatLessonNum(bundle.lessonNumber + 1)}:{' '}
                    {ALL_LESSON_BUNDLES[(bundle.lessonNumber + 1) as SupportedHsk1LessonNumber].meta.titleZh}
                    <Icon name="arrow-right" size={15} />
                  </Link>
                ) : (
                  <Link
                    href="/learn?level=2&lesson=1"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="lx-button"
                  >
                    Lên khóa HSK 2 · Bài 01: 她请我们吃了北京烤鸭
                    <Icon name="arrow-right" size={15} />
                  </Link>
                )}
                <button type="button" className="lx-button lx-button-ghost" onClick={() => goToSlide(0)}>
                  Học lại (Quay về Slide 1)
                </button>
                <button
                  type="button"
                  className="lx-button lx-button-ghost"
                  onClick={() => void handleAddAllToFlashcard()}
                  disabled={isSavingFlashcards}
                >
                  <Icon name="layers" size={15} />
                  {isSavingFlashcards ? 'Đang tạo Flashcard…' : 'Ôn Flashcard bài này'}
                </button>
              </div>
              {isLessonCompleted && (
                <p className="tb-lesson-completed" role="status" style={{ marginTop: 10 }}>
                  <Icon name="check" size={16} />
                  Đã lưu hoàn thành Bài {formatLessonNum(meta.lessonNumber)} vào hồ sơ học tập
                </p>
              )}
            </div>
          ) : slideIndex === 0 ? (
            renderTextSlide(textSlides[0])
          ) : slideIndex === 1 ? (
            renderTextSlide(textSlides[1])
          ) : slideIndex === 2 ? (
            renderTextSlide(textSlides[2])
          ) : slideIndex === 3 ? (
            renderVocabTableSlide()
          ) : slideIndex === 4 ? (
            renderPinyinBonusSlide()
          ) : (
            renderQuizSlide()
          )}
        </div>

        {/* Footer chuyển Slide Trước / Slide Tiếp theo / Hoàn tất bài học */}
        <footer className="lx-stage-foot tb-stage-foot">
          {selectedWord ? (
            <button type="button" className="lx-button lx-button-ghost" onClick={() => setSelectedWord(null)}>
              <Icon name="arrow-left" size={15} />
              Quay lại slide bài học
            </button>
          ) : isCompletionView ? (
            <button
              type="button"
              className="lx-button lx-button-ghost"
              onClick={() => {
                setIsCompletionView(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <Icon name="arrow-left" size={15} />
              Quay lại Slide 6
            </button>
          ) : (
            <button
              type="button"
              className="lx-button lx-button-ghost"
              onClick={() => goToSlide(slideIndex - 1)}
              disabled={slideIndex === 0}
            >
              <Icon name="arrow-left" size={15} />
              Slide trước
            </button>
          )}

          <div className="tb-slide-dots" aria-label="Chọn nhanh slide">
            {slideMeta.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`tb-dot${idx === slideIndex && !selectedWord && !isCompletionView ? ' is-active' : ''}`}
                onClick={() => goToSlide(idx)}
                title={s.title}
                aria-label={s.title}
              />
            ))}
          </div>

          {isCompletionView ? (
            <button type="button" className="lx-button lx-button-ghost" onClick={() => goToSlide(0)}>
              Học lại từ Slide 1
            </button>
          ) : slideIndex < slideMeta.length - 1 ? (
            <button type="button" className="lx-button" onClick={() => goToSlide(slideIndex + 1)}>
              Slide tiếp theo: {slideMeta[slideIndex + 1].title}
              <Icon name="arrow-right" size={15} />
            </button>
          ) : (
            <button
              type="button"
              className="lx-button"
              onClick={() => {
                stop();
                stopOfficialAudio();
                setSelectedWord(null);
                setVisitedSlides(slideMeta.map((_, idx) => idx));
                setIsCompletionView(true);
                if (isSignedIn && !isLessonCompleted) {
                  void markLessonComplete();
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Hoàn tất bài học
              <Icon name="arrow-right" size={15} />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
}
