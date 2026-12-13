import { type Hsk1Picture } from './hsk1Art';

/** Bài tập Khởi động (热身 Warm-Up): 1 cột ảnh cắt từ SGK ↔ 1 cột text để nối cặp & chấm điểm */
export type Hsk1WarmUpMatchImage = {
  id: string;
  label: string;
  crop: Hsk1Picture;
  correctWordId: string;
};

export type Hsk1WarmUpMatchWord = {
  id: string;
  keyLabel: string; // 'A' | 'B' | 'C' | ...
  hanzi: string;
  pinyin: string;
  meaningVi: string;
};

export type Hsk1WarmUpPart2Item = {
  id: string;
  promptZh: string;
  promptPinyin?: string;
  promptVi: string;
  sampleAnswerZh: string;
  sampleAnswerPinyin?: string;
  sampleAnswerVi: string;
  options?: string[];
  correctOptionIndex?: number;
};

export type Hsk1WarmUpSection = {
  pageNumber: number;
  instructionZh: string;
  instructionEn: string;
  instructionVi: string;
  images: Hsk1WarmUpMatchImage[];
  words: Hsk1WarmUpMatchWord[];
  part2?: {
    instructionZh: string;
    instructionVi: string;
    items: Hsk1WarmUpPart2Item[];
  };
};

/** Bài tập chọn đáp án / Đúng-Sai sau khi nghe bài khóa (听两遍对话，选择正确答案 / 判断正误) */
export type Hsk1ListeningQuestion = {
  id: string;
  promptZh: string;
  promptPinyin?: string;
  promptVi: string;
  options: {
    key: string; // 'A' | 'B' | 'C' | 'T' | 'F'
    textZh: string;
    textPinyin?: string;
    textVi?: string;
  }[];
  correctKey: string;
  explanationVi: string;
};

export type Hsk1TextListeningCheck = {
  textNumber: 1 | 2 | 3;
  instructionZh: string;
  instructionVi: string;
  audioTrackLabel: string;
  questions: Hsk1ListeningQuestion[];
};

/** Bài tập thực hành ngay sau từng điểm ngữ pháp 小语讲堂 (完成对话 / 完成句子 / 看图填空) */
export type Hsk1GrammarPracticeItem = {
  id: string;
  promptZh: string;
  promptPinyin?: string;
  promptVi: string;
  crop?: Hsk1Picture;
  options?: string[];
  correctOptionIndex?: number;
  acceptedAnswers?: string[];
  sampleAnswerZh: string;
  sampleAnswerPinyin?: string;
  sampleAnswerVi: string;
};

export type Hsk1GrammarPracticeSection = {
  /** Gắn theo textNumber và chỉ số điểm ngữ pháp (1-based) trong bài khóa đó, hoặc grammarNumberLabel ('1', '2', '3', '4') */
  textNumber: 1 | 2 | 3;
  grammarNumberLabel: string;
  instructionZh: string;
  instructionVi: string;
  items: Hsk1GrammarPracticeItem[];
};

/** Bài tập tổng hợp 综合练习 chuẩn SGK: 选词填空 + 看图完成句子/描述图片 + 连线/选择 */
export type Hsk1WordBankItem = {
  id: string;
  /** Câu có chỗ trống dùng ký hiệu ____ (1 hoặc nhiều chỗ trống) */
  promptZh: string;
  promptVi: string;
  /** Mỗi chỗ trống ứng với 1 key chữ cái trong bank (ví dụ ['B'] hoặc ['A', 'D']) */
  correctKeys: string[];
  explanationVi: string;
};

export type Hsk1WordBankExercise = {
  instructionZh: string;
  instructionVi: string;
  bank: { key: string; hanzi: string; pinyin: string; meaningVi: string }[];
  items: Hsk1WordBankItem[];
};

export type Hsk1PictureCompleteItem = {
  id: string;
  crop: Hsk1Picture;
  /** Mẫu câu có chỗ trống ____ để học viên điền/hoàn thành */
  templateZh: string;
  templateVi: string;
  /** Các từ gợi ý (tùy chọn) */
  hintWords?: string[];
  /** Đáp án chấp nhận cho từng chỗ trống (hoặc cả câu); mảng tương ứng số chỗ trống ____ */
  blankAcceptedAnswers?: string[][];
  sampleFullZh: string;
  sampleFullPinyin: string;
  sampleFullVi: string;
};

export type Hsk1PictureCompleteExercise = {
  instructionZh: string;
  instructionVi: string;
  items: Hsk1PictureCompleteItem[];
};

export type Hsk1ExtraChoiceExercise = {
  instructionZh: string;
  instructionVi: string;
  items: {
    id: string;
    promptZh: string;
    promptVi: string;
    crop?: Hsk1Picture;
    options: string[];
    correctIndex: number;
    explanationVi: string;
  }[];
};

export type Hsk1ComprehensiveExercises = {
  pageNumber: string;
  wordBank?: Hsk1WordBankExercise;
  pictureComplete?: Hsk1PictureCompleteExercise;
  extraChoice?: Hsk1ExtraChoiceExercise;
};

/** Hoạt động lớp học (课堂活动 Classroom Activity) */
export type Hsk1ClassroomActivity = {
  pageNumber: number;
  modeZh: string;
  modeEn: string;
  modeVi: string;
  instructionZh: string;
  instructionEn: string;
  instructionVi: string;
  exampleLines: {
    speaker?: string;
    zh: string;
    pinyin: string;
    vi: string;
  }[];
  prompts?: { zh: string; pinyin: string; vi: string }[];
  imageCrop?: Hsk1Picture;
};

/** Tổng kết học tập định kỳ (学习小结 Learning Summary — Bài 3, 6, 9, 12, 15) */
export type Hsk1LearningSummary = {
  pageRange: string;
  lessonRangeZh: string;
  lessonRangeVi: string;
  checklist: {
    id: string;
    titleZh: string;
    titleEn: string;
    titleVi: string;
    exampleZh: string;
    examplePinyin: string;
    exampleVi: string;
  }[];
};

/** Gói bổ sung chuẩn SGK cho 1 bài học HSK 1 (Bài 3..15) */
export type Hsk1LessonTextbookExtras = {
  lessonNumber: number;
  warmUp?: Hsk1WarmUpSection;
  listeningChecks?: Hsk1TextListeningCheck[];
  grammarPractices?: Hsk1GrammarPracticeSection[];
  comprehensiveExercises?: Hsk1ComprehensiveExercises;
  classroomActivity?: Hsk1ClassroomActivity;
  learningSummary?: Hsk1LearningSummary;
};
