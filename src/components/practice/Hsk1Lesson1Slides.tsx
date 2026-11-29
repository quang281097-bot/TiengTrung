'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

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
import type { QuizItem } from '../../data/practiceData';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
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
    };
  };
};

type UnifiedLessonBundle = {
  lessonNumber: 1 | 3;
  folder: 'hsk1-lesson1' | 'hsk1-lesson3';
  pages: number[];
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

const LESSON_3_BUNDLE: UnifiedLessonBundle = {
  lessonNumber: 3,
  folder: 'hsk1-lesson3',
  pages: [10, 11, 12, 13, 14, 15, 16, 17],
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

function formatPageNum(page: number): string {
  return String(page).padStart(3, '0');
}

function getPageImageSrc(page: number): string {
  const folder = page >= 10 && page <= 17 ? 'hsk1-lesson3' : 'hsk1-lesson1';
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
};

const strokeCache = new Map<string, string[] | null>();

/** Ô Mễ (米字格) tương tác từng nét bút và tự động viết mẫu cho từng chữ Hán trong Slide Phân tích từ vựng */
function CharacterStrokeBox({ detail, speech }: { detail: Hsk1CharacterBreakdown; speech: ReturnType<typeof useChineseSpeech> }) {
  const [strokes, setStrokes] = useState<string[] | null>(() => strokeCache.get(detail.character) ?? null);
  const [activeStep, setActiveStep] = useState<number>(-1); // -1 = hiển thị toàn bộ chữ hoàn chỉnh
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setActiveStep(-1);
    setIsAnimating(false);
    const cached = strokeCache.get(detail.character);
    if (cached !== undefined) {
      setStrokes(cached);
      return;
    }
    let cancelled = false;
    fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(detail.character)}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json: HanziStrokeJson | null) => {
        if (cancelled) return;
        const list = json && Array.isArray(json.strokes) ? json.strokes : null;
        strokeCache.set(detail.character, list);
        setStrokes(list);
      })
      .catch(() => {
        if (!cancelled) setStrokes(null);
      });
    return () => {
      cancelled = true;
    };
  }, [detail.character]);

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
            <SpeakButton speech={speech} text={detail.character} label={`Nghe chữ ${detail.character}`} />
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
              {detail.strokeNamesVi.map((sName, idx) => (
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

export default function Hsk1Lesson1Slides({ lessonNumber = 1 }: { lessonNumber?: 1 | 3 }) {
  const bundle = lessonNumber === 3 ? LESSON_3_BUNDLE : LESSON_1_BUNDLE;
  const { meta, speakers, objectives, textSlides, vocabulary, tongueTwister, quiz, slideMeta, pages, tipAvatarCrop } =
    bundle;

  const speech = useChineseSpeech();
  const { speak, stop } = speech;
  const stageRef = useRef<HTMLElement>(null);

  const [slideIndex, setSlideIndex] = useState(0);
  const [visitedSlides, setVisitedSlides] = useState<number[]>([0]);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);
  const [speechRate, setSpeechRate] = useState(0.88);
  const [selectedWord, setSelectedWord] = useState<Hsk1VocabEntry | null>(null);
  const [previewPage, setPreviewPage] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    stop();
    setSlideIndex(0);
    setVisitedSlides([0]);
    setSelectedWord(null);
    setPreviewPage(null);
    setQuizAnswers({});
  }, [lessonNumber, stop]);

  const vocabById = new Map(vocabulary.map((v) => [v.id, v]));

  const goToSlide = (index: number) => {
    stop();
    setSelectedWord(null);
    const bounded = Math.max(0, Math.min(slideMeta.length - 1, index));
    setSlideIndex(bounded);
    setVisitedSlides((prev) => (prev.includes(bounded) ? prev : [...prev, bounded]));
    if (stageRef.current && stageRef.current.getBoundingClientRect().top < 0) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openWordDetailSlide = (word: Hsk1VocabEntry) => {
    stop();
    setSelectedWord(word);
    if (stageRef.current && stageRef.current.getBoundingClientRect().top < 0) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const playSingleText = (text: string, key: string, rateOverride?: number) => {
    if (speech.activeKey === key) {
      stop();
    } else {
      speak([{ text, voice: 0 }], { key, rate: rateOverride ?? speechRate });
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
      words.map((w, i) => ({ text: w.hanzi, voice: i % 2 })),
      { key, rate: speechRate },
    );
  };

  /** Render khối Ngữ pháp 小语讲堂 Xiaoyu's Classroom chuẩn trang 011 & 014 (Bài 3) */
  const renderGrammarClassroom = (points: Hsk1GrammarPoint[]) => (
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
        {points.map((gp) => (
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
          </article>
        ))}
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

          <button
            type="button"
            className="tb-view-original-btn"
            onClick={() => setPreviewPage(textSlide.previewStartPage)}
          >
            <Icon name="book" size={14} />
            Xem trang sách gốc ({textSlide.pageNumber})
          </button>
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
              className={`tb-audio-track-pill${isPlayingAll ? ' is-playing' : ''}`}
              onClick={() => playDialogueSlide(textSlide)}
            >
              <Icon name={isPlayingAll ? 'stop' : 'volume'} size={14} />
              <span>{isPlayingAll ? 'Đang đọc...' : `Nghe bài khóa (${textSlide.audioTrackLabel})`}</span>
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
                        onClick={() =>
                          speak([{ text: turn.hanzi, voice: speaker.voiceIndex }], {
                            key: `${slideKey}:${idx}`,
                            rate: speechRate,
                          })
                        }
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
          renderGrammarClassroom(textSlide.grammarPoints)}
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
            className={`tb-audio-track-pill is-compact${speech.activeKey === audioKey ? ' is-playing' : ''}`}
            onClick={() => playVocabList(allWords, audioKey)}
          >
            <Icon name={speech.activeKey === audioKey ? 'stop' : 'volume'} size={13} />
            <span>{textSlide.newWordsAudioLabel}</span>
          </button>
        </header>

        <div className="tb-newwords-body">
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
                <span className="tb-newword-pos" title={word.partOfSpeechVi}>
                  {word.posAbbr}
                </span>
                {showMeaning && <span className="tb-newword-meaning">{word.meaningVi}</span>}
                <SpeakButton
                  speech={speech}
                  text={word.hanzi}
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
                  onClick={() => playSingleText(word.hanzi, `hero-${word.id}`, 0.85)}
                >
                  <Icon name={speech.activeKey === `hero-${word.id}` ? 'stop' : 'volume'} size={20} />
                  <span>Nghe từ vựng</span>
                </button>
                <button
                  type="button"
                  className="tb-slow-speak-btn"
                  onClick={() => playSingleText(word.hanzi, `hero-slow-${word.id}`, 0.55)}
                >
                  🐢 Nghe chậm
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
          <p className="tb-vocab-slide-desc">
            Bấm biểu tượng <strong>Loa</strong> để nghe phát âm, hoặc <strong>click trực tiếp vào từ vựng</strong> để chuyển qua Slide phân tích chi tiết bộ thủ, các nét, cách viết và mẹo nhớ.
          </p>
        </div>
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
      </div>

      <div className="lx-vocab-table-wrap tb-vocab-table-card">
        <table className="lx-vocab-table tb-vocab-full-table">
          <thead>
            <tr>
              <th scope="col">STT</th>
              <th scope="col">Chữ Hán</th>
              <th scope="col">Loại từ vựng</th>
              <th scope="col">Pinyin</th>
              <th scope="col">Nghĩa tiếng Việt</th>
              <th scope="col">Nghe</th>
              <th scope="col">Phân tích</th>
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
                  >
                    {word.hanzi}
                  </button>
                </td>
                <td>
                  <span className="lx-vocab-part-of-speech">
                    {word.partOfSpeechVi} <small>({word.posAbbr})</small>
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
                    rate={speechRate}
                    speakKey={`tbl-l${meta.lessonNumber}-${word.id}`}
                    label={`Nghe từ ${word.hanzi}`}
                    small
                  />
                </td>
                <td>
                  <button
                    type="button"
                    className="tb-open-detail-pill"
                    onClick={(e) => {
                      e.stopPropagation();
                      openWordDetailSlide(word);
                    }}
                  >
                    Bộ thủ &amp; Nét viết →
                  </button>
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

          <button type="button" className="tb-view-original-btn" onClick={() => setPreviewPage(ttPreviewPage)}>
            <Icon name="book" size={14} />
            Xem trang sách gốc ({tongueTwister.pageNumber})
          </button>
        </div>

        <div className="tb-tongue-twister-card">
          <div className="tb-tt-controls">
            <button
              type="button"
              className={`tb-audio-track-pill${speech.activeKey === 'tt-normal' ? ' is-playing' : ''}`}
              onClick={() => playSingleText(ttFullText, 'tt-normal', 0.85)}
            >
              <Icon name={speech.activeKey === 'tt-normal' ? 'stop' : 'volume'} size={14} />
              <span>Nghe cả bài vè (Tốc độ chuẩn)</span>
            </button>
            <button
              type="button"
              className={`tb-audio-track-pill${speech.activeKey === 'tt-slow' ? ' is-playing' : ''}`}
              onClick={() => playSingleText(ttFullText, 'tt-slow', 0.55)}
            >
              <Icon name={speech.activeKey === 'tt-slow' ? 'stop' : 'volume'} size={14} />
              <span>🐢 Nghe chậm từng chữ (0.55x)</span>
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
                      onClick={() => w.tone > 0 && playSingleText(w.hanzi, `tt-char-${line.id}-${idx}`, 0.7)}
                      title={w.tone > 0 ? `Bấm để nghe chữ ${w.hanzi} (${w.pinyin})` : undefined}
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
                  onClick={() => playSingleText(t.hanzi, `tone-${t.tone}`, 0.75)}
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

            <div className="tb-sandhi-box">
              <div className="tb-sandhi-copy">
                <strong>⭐ {bonus.sandhiRule.titleVi}</strong>
                <p className="tb-sandhi-formula">{bonus.sandhiRule.formula}</p>
                <p className="tb-sandhi-desc">{bonus.sandhiRule.explanationVi}</p>
              </div>
              <SpeakButton
                speech={speech}
                text={bonus.sandhiRule.sampleHanzi}
                speakKey="sandhi-sample"
                label={`Nghe mẫu: ${bonus.sandhiRule.sampleHanzi}`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  /** Slide 6: Luyện tập trắc nghiệm & Tổng kết */
  const renderQuizSlide = () => {
    const correctCount = quiz.filter((q) => quizAnswers[q.id] === q.answer).length;
    const answeredAll = quiz.every((q) => quizAnswers[q.id] !== undefined);

    return (
      <div className="tb-page-sheet">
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
          {bundle.lessonNumber === 3 && (
            <button type="button" className="tb-view-original-btn" onClick={() => setPreviewPage(15)}>
              <Icon name="book" size={14} />
              Xem trang bài tập gốc (015)
            </button>
          )}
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

        {answeredAll && (
          <div className="lx-summary" style={{ marginTop: 18 }}>
            <span className="lx-summary-badge" aria-hidden="true">
              <Icon name="check" size={26} strokeWidth={2.4} />
            </span>
            <h3>
              Bạn trả lời đúng {correctCount} / {quiz.length} câu của Bài 0{meta.lessonNumber}!
            </h3>
            <p>
              Bạn đã hoàn thành toàn bộ 3 bài khóa, {vocabulary.length} từ vựng và các điểm ngữ pháp trọng tâm của Bài {meta.lessonNumber} HSK 1 (3.0).
            </p>
            <div className="lx-summary-actions">
              <button type="button" className="lx-button" onClick={() => goToSlide(3)}>
                Xem lại Bảng từ vựng &amp; Bộ thủ
              </button>
              <Link
                href={bundle.lessonNumber === 1 ? '/learn?level=1&lesson=3' : '/learn?level=1&lesson=1'}
                className="lx-button lx-button-ghost"
              >
                {bundle.lessonNumber === 1 ? 'Chuyển sang Bài 3: 我是中国人 →' : '← Xem lại Bài 1: AI小语，你好！'}
              </Link>
              <Link href="/review" className="lx-button lx-button-ghost">
                Ôn tập Flashcard HSK 1
              </Link>
            </div>
          </div>
        )}
      </div>
    );
  };

  const progressPercent = Math.round((visitedSlides.length / slideMeta.length) * 100);
  const currentMeta = slideMeta[slideIndex] ?? slideMeta[0];

  return (
    <div className="tb-deck-wrapper">
      {/* Thanh chuyển nhanh Bài 1 / Bài 3 trong giáo trình 《新HSK教程 1》 */}
      <nav className="tb-lesson-switcher" aria-label="Chọn bài học HSK 1 (3.0)">
        <span className="tb-switcher-label">Giáo trình 《新HSK教程 1》:</span>
        <Link
          href="/learn?level=1&lesson=1"
          className={`tb-switcher-pill${bundle.lessonNumber === 1 ? ' is-active' : ''}`}
        >
          <strong>Bài 01:</strong> <span lang="zh-CN">AI小语，你好！</span> (Chào AI Tiểu Ngữ!)
        </Link>
        <Link
          href="/learn?level=1&lesson=3"
          className={`tb-switcher-pill${bundle.lessonNumber === 3 ? ' is-active' : ''}`}
        >
          <strong>Bài 03:</strong> <span lang="zh-CN">我是中国人</span> (Tôi là người Trung Quốc)
        </Link>
      </nav>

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
              {selectedWord ? `Phân tích từ vựng · Từ ${selectedWord.numberLabel}` : currentMeta.badge}
            </span>
            <h2 className="tb-slide-main-heading">
              {selectedWord ? `Chi tiết từ vựng: ${selectedWord.hanzi} (${selectedWord.pinyin})` : currentMeta.title}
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

        <div className="lx-stage-body" key={selectedWord ? `word-${selectedWord.id}` : `l${bundle.lessonNumber}-slide-${slideIndex}`}>
          {selectedWord
            ? renderWordDetailSlide(selectedWord)
            : slideIndex === 0
              ? renderTextSlide(textSlides[0])
              : slideIndex === 1
                ? renderTextSlide(textSlides[1])
                : slideIndex === 2
                  ? renderTextSlide(textSlides[2])
                  : slideIndex === 3
                    ? renderVocabTableSlide()
                    : slideIndex === 4
                      ? renderPinyinBonusSlide()
                      : renderQuizSlide()}
        </div>

        {/* Footer chuyển Slide Trước / Slide Tiếp theo */}
        <footer className="lx-stage-foot tb-stage-foot">
          {selectedWord ? (
            <button type="button" className="lx-button lx-button-ghost" onClick={() => setSelectedWord(null)}>
              <Icon name="arrow-left" size={15} />
              Quay lại slide bài học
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
                className={`tb-dot${idx === slideIndex && !selectedWord ? ' is-active' : ''}`}
                onClick={() => goToSlide(idx)}
                title={s.title}
                aria-label={s.title}
              />
            ))}
          </div>

          {slideIndex < slideMeta.length - 1 ? (
            <button type="button" className="lx-button" onClick={() => goToSlide(slideIndex + 1)}>
              Slide tiếp theo: {slideMeta[slideIndex + 1].title}
              <Icon name="arrow-right" size={15} />
            </button>
          ) : (
            <button type="button" className="lx-button lx-button-ghost" onClick={() => goToSlide(0)}>
              Học lại từ Slide 1
            </button>
          )}
        </footer>
      </article>

      {/* Modal xem trang sách giáo trình gốc */}
      {previewPage !== null && (
        <div
          className="tb-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Trang sách gốc ${formatPageNum(previewPage)}`}
          onClick={() => setPreviewPage(null)}
        >
          <div className="tb-modal-content" onClick={(e) => e.stopPropagation()}>
            <header className="tb-modal-header">
              <div>
                <strong>
                  《新HSK教程 1》 · Bài {meta.lessonNumber}: {meta.titleZh}
                </strong>
                <span>
                  Trang {formatPageNum(previewPage)} (Khoảng trang {meta.pageRange})
                </span>
              </div>
              <div className="tb-modal-page-btns">
                {pages.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`tb-mini-btn${previewPage === p ? ' is-primary' : ''}`}
                    onClick={() => setPreviewPage(p)}
                  >
                    Trang {formatPageNum(p)}
                  </button>
                ))}
                <button type="button" className="tb-mini-btn" onClick={() => setPreviewPage(null)}>
                  ✕ Đóng
                </button>
              </div>
            </header>
            <div className="tb-modal-body">
              <img
                src={getPageImageSrc(previewPage)}
                alt={`Trang ${formatPageNum(previewPage)} giáo trình HSK 1`}
                className="tb-modal-full-img"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
