'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { HSK2_CATALOG, HSK2_CATALOG_LIST } from '../../data/hsk2Catalog';
import { HSK2_OFFICIAL_AUDIO_TRACKS, getOfficialHsk2LessonTracks } from '../../data/hsk2OfficialAudio';
import {
  HSK2_OFFICIAL_RESOURCES,
  type CropRect,
  type Hsk1CharacterBreakdown,
  type Hsk1GrammarPoint,
  type Hsk1VocabEntry,
  type Hsk2LessonBundle,
  type Hsk2TextSlide,
  type SupportedHsk2LessonNumber,
} from '../../data/hsk2Types';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import QuizQuestion from './QuizQuestion';
import SpeakButton from './SpeakButton';
import Toggle from './Toggle';
import VoiceNotice from './VoiceNotice';

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const MAX_HSK2_LESSON = 15;
const formatLessonNum = (num: number): string => String(num).padStart(2, '0');
const formatPageNum = (page: number): string => String(page).padStart(3, '0');

function getHsk2PageImageSrc(page: number): string {
  if (page === -1) return '/lessons/hsk2-common/page-vii.jpg';
  if (page === -2) return '/lessons/hsk2-common/page-viii.jpg';
  let folder = 'hsk2-lesson1';
  if (page >= 10 && page <= 18) folder = 'hsk2-lesson2';
  else if (page >= 19 && page <= 28) folder = 'hsk2-lesson3';
  else if (page >= 29 && page <= 36) folder = 'hsk2-lesson4';
  else if (page >= 37 && page <= 45) folder = 'hsk2-lesson5';
  else if (page >= 46 && page <= 55) folder = 'hsk2-lesson6';
  else if (page >= 56 && page <= 63) folder = 'hsk2-lesson7';
  else if (page >= 64 && page <= 72) folder = 'hsk2-lesson8';
  else if (page >= 73 && page <= 83) folder = 'hsk2-lesson9';
  else if (page >= 84 && page <= 92) folder = 'hsk2-lesson10';
  else if (page >= 93 && page <= 101) folder = 'hsk2-lesson11';
  else if (page >= 102 && page <= 111) folder = 'hsk2-lesson12';
  else if (page >= 112 && page <= 120) folder = 'hsk2-lesson13';
  else if (page >= 121 && page <= 129) folder = 'hsk2-lesson14';
  else if (page >= 130 && page <= 140) folder = 'hsk2-lesson15';
  return `/lessons/${folder}/page-${formatPageNum(page)}.jpg`;
}

function Hsk2TextbookCrop({
  crop,
  className = '',
  rounded = false,
}: {
  crop: CropRect;
  className?: string;
  rounded?: boolean;
}) {
  const aspect = (crop.w * PAGE_WIDTH) / (crop.h * PAGE_HEIGHT);
  const src = getHsk2PageImageSrc(crop.page);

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

const hsk2StrokeCache = new Map<string, HanziStrokeJson | null>();

function inferVietnameseStrokeName(median: number[][] | undefined, index: number): string {
  const num = index + 1;
  if (!median || median.length < 2) return `${num}. Nét ${num}`;
  const [x0, y0] = median[0];
  const [xn, yn] = median[median.length - 1];
  const dx = xn - x0;
  const dy = yn - y0;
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

function Hsk2CharacterStrokeBox({
  detail,
  speech,
}: {
  detail: Hsk1CharacterBreakdown;
  speech: ReturnType<typeof useChineseSpeech>;
}) {
  const [strokeData, setStrokeData] = useState<HanziStrokeJson | null>(() => hsk2StrokeCache.get(detail.character) ?? null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setActiveStep(0);
    setIsAnimating(false);
    const cached = hsk2StrokeCache.get(detail.character);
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
        hsk2StrokeCache.set(detail.character, valid);
        setStrokeData(valid);
      })
      .catch(() => {
        if (!cancelled) {
          hsk2StrokeCache.set(detail.character, null);
          setStrokeData(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [detail.character]);

  const totalStrokes = strokeData?.strokes.length ?? detail.strokes;
  const resolvedStrokeNames = (() => {
    if (!strokeData) return detail.strokeNamesVi;
    if (detail.strokeNamesVi.length === strokeData.strokes.length) return detail.strokeNamesVi;
    return strokeData.strokes.map((_, idx) => inferVietnameseStrokeName(strokeData.medians?.[idx], idx));
  })();

  useEffect(() => {
    if (!isAnimating) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev + 1 >= totalStrokes) {
          setIsAnimating(false);
          return totalStrokes - 1;
        }
        return prev + 1;
      });
    }, 620);
    return () => window.clearInterval(timer);
  }, [isAnimating, totalStrokes]);

  const handleAnimate = () => {
    setActiveStep(0);
    setIsAnimating(true);
  };

  return (
    <article className="tb-char-analysis-card">
      <div className="tb-char-grid-col">
        <div className="tb-mi-grid" aria-label={`Ô Mễ hướng dẫn viết chữ ${detail.character}`}>
          <svg viewBox="0 0 1024 1024" className="tb-mi-svg" role="img" aria-label={`Nét chữ ${detail.character}`}>
            <line x1="0" y1="512" x2="1024" y2="512" stroke="#f0b6a6" strokeDasharray="18 14" strokeWidth="4" />
            <line x1="512" y1="0" x2="512" y2="1024" stroke="#f0b6a6" strokeDasharray="18 14" strokeWidth="4" />
            <line x1="0" y1="0" x2="1024" y2="1024" stroke="#f5cfc4" strokeDasharray="14 14" strokeWidth="3" />
            <line x1="1024" y1="0" x2="0" y2="1024" stroke="#f5cfc4" strokeDasharray="14 14" strokeWidth="3" />
            {strokeData ? (
              <g transform="scale(1, -1) translate(0, -900)">
                {strokeData.strokes.map((pathD, idx) => {
                  const isActive = idx === activeStep;
                  const isDone = idx < activeStep;
                  const fill = isActive ? '#dc2626' : isDone ? '#1e293b' : '#e2e8f0';
                  return <path key={idx} d={pathD} fill={fill} />;
                })}
                {strokeData.medians?.[activeStep]?.[0] && (
                  <circle
                    cx={strokeData.medians[activeStep][0][0]}
                    cy={strokeData.medians[activeStep][0][1]}
                    r={32}
                    fill="#fef08a"
                    stroke="#b91c1c"
                    strokeWidth={12}
                  />
                )}
              </g>
            ) : (
              <text
                x="512"
                y="700"
                textAnchor="middle"
                fontSize="660"
                fill="#1e293b"
                fontFamily="'Noto Serif SC', 'Kaiti SC', serif"
              >
                {detail.character}
              </text>
            )}
          </svg>
        </div>

        <div className="tb-char-stroke-controls">
          <button type="button" className="tb-stroke-btn is-primary" onClick={handleAnimate}>
            <Icon name="play" size={13} />
            <span>{isAnimating ? 'Đang viết…' : 'Viết từng nét'}</span>
          </button>
          <button
            type="button"
            className="tb-stroke-btn"
            onClick={() => {
              setIsAnimating(false);
              setActiveStep((prev) => Math.max(0, prev - 1));
            }}
            disabled={activeStep <= 0}
          >
            ← Nét trước
          </button>
          <button
            type="button"
            className="tb-stroke-btn"
            onClick={() => {
              setIsAnimating(false);
              setActiveStep((prev) => Math.min(totalStrokes - 1, prev + 1));
            }}
            disabled={activeStep >= totalStrokes - 1}
          >
            Nét sau →
          </button>
        </div>
        <p className="tb-char-step-caption">
          Nét <strong>{activeStep + 1}/{totalStrokes}</strong>:{' '}
          <span>{resolvedStrokeNames[activeStep] ?? `Nét ${activeStep + 1}`}</span>
        </p>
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
            speakKey={`hsk2-char-${detail.character}`}
            label={`Nghe phát âm chữ ${detail.character}`}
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
          <span className="tb-meta-label">Các nét theo thứ tự bút thuận ({totalStrokes} nét — bấm vào từng nét để xem trên Ô Mễ):</span>
          <div className="tb-stroke-pills">
            {resolvedStrokeNames.map((sName, idx) => (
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
    </article>
  );
}

export default function Hsk2LessonSlides({
  bundle,
  courseSlug = 'hsk-2',
}: {
  bundle: Hsk2LessonBundle;
  courseSlug?: string;
}) {
  const { meta, speakers, objectives, textSlides, vocabulary, cultureBonus, quiz, slideMeta, tipAvatarCrop } = bundle;
  const lessonNumber = bundle.lessonNumber;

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
  const [isLessonCompleted, setIsLessonCompleted] = useState(false);
  const [isSavingCompletion, setIsSavingCompletion] = useState(false);
  const [completionError, setCompletionError] = useState('');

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
    const metaTrack = HSK2_OFFICIAL_AUDIO_TRACKS[trackId];
    if (!metaTrack) return;

    stop();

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

    let triedFallback = false;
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
      if (!triedFallback && metaTrack.cdnSrc) {
        triedFallback = true;
        audio.src = metaTrack.cdnSrc;
        audio.play().catch(() => setIsTrackPlaying(false));
        return;
      }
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
      const savedRaw = localStorage.getItem(`dodo_hsk2_visited_l${lessonNumber}`);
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
      localStorage.setItem(`dodo_hsk2_visited_l${lessonNumber}`, JSON.stringify(visitedSlides));
    } catch {
      // ignore storage errors
    }
  }, [lessonNumber, visitedSlides]);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/auth/me', { signal: controller.signal, cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data: { user?: { id: string } | null }) => {
        if (controller.signal.aborted) return;
        const signed = Boolean(data.user);
        setIsSignedIn(signed);
        if (signed) {
          fetch(`/api/courses/${encodeURIComponent(courseSlug)}/lessons/${lessonNumber}/progress`, {
            signal: controller.signal,
            cache: 'no-store',
          })
            .then((r) => (r.ok ? r.json() : { completed: false }))
            .then((prog: { completed?: boolean }) => {
              if (!controller.signal.aborted) setIsLessonCompleted(prog.completed === true);
            })
            .catch(() => {});
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [courseSlug, lessonNumber]);

  const vocabById = new Map(vocabulary.map((v) => [v.id, v]));

  const formatClock = (sec: number) => {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const renderOfficialTrackPlayer = (trackId: string, compact = false) => {
    const trackMeta = HSK2_OFFICIAL_AUDIO_TRACKS[trackId];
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
          title={playing ? `Tạm dừng Audio gốc ${trackMeta.fileName}` : `Phát Audio gốc ${trackMeta.fileName}`}
        >
          <Icon name={playing ? 'stop' : 'play'} size={14} />
          <span>{playing ? 'Tạm dừng' : 'Phát Audio gốc'}</span>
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
          download={`hsk2-${trackMeta.fileName}`}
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
          title: `HSK 2 · Bài ${formatLessonNum(meta.lessonNumber)}: ${meta.titleZh}`,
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
      // fallback
    } finally {
      setIsSavingFlashcards(false);
    }
    router.push('/review?deck=hsk-2&mode=flashcard');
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

  const playDialogueSlide = (textSlide: Hsk2TextSlide) => {
    const key = `hsk2-l${lessonNumber}-text-${textSlide.textNumber}`;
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
    } catch (error) {
      setCompletionError(error instanceof Error ? error.message : 'Không thể lưu tiến độ bài học.');
    } finally {
      setIsSavingCompletion(false);
    }
  };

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
                <strong lang="zh-CN">例句朗读。</strong>
                <span>{showMeaning ? 'Đọc to các câu mẫu:' : 'Read the examples aloud.'}</span>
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
                      speakKey={`hsk2-gp-${gp.id}-ex-${idx}`}
                      label={`Nghe câu mẫu: ${ex.zh}`}
                      small
                    />
                  </li>
                ))}
              </ol>
            </div>

            {(gp.extraNoteZh || gp.extraNoteVi) && (
              <div className="tb-grammar-note">
                {gp.extraNoteZh && <p lang="zh-CN">{gp.extraNoteZh}</p>}
                {showMeaning && gp.extraNoteVi && <p className="tb-grammar-note-vi">{gp.extraNoteVi}</p>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );

  const renderNewWordsBox = (
    textSlide: Hsk2TextSlide,
    regularWords: Hsk1VocabEntry[],
    properNouns: Hsk1VocabEntry[],
  ) => {
    const allWords = [...regularWords, ...properNouns];
    const audioKey = `hsk2-newwords-l${lessonNumber}-${textSlide.textNumber}`;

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
            title={`Phát file Audio gốc ${textSlide.newWordsAudioLabel}.mp3`}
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
                  title={`Click để mở slide phân tích bộ thủ & nét viết từ “${word.hanzi}”`}
                >
                  {word.hanzi}
                </button>
                {showPinyin && <span className="tb-newword-pinyin">{word.pinyin}</span>}
                <span className="tb-newword-pos">{word.posAbbr}</span>
                {showMeaning && <span className="tb-newword-meaning">{word.meaningVi}</span>}
                <SpeakButton
                  speech={speech}
                  text={word.hanzi}
                  pinyin={word.pinyin}
                  rate={speechRate}
                  speakKey={`hsk2-nw-${lessonNumber}-${word.id}`}
                  label={`Nghe từ ${word.hanzi}`}
                  small
                />
              </li>
            ))}
          </ul>

          {properNouns.length > 0 && (
            <div className="tb-proper-nouns">
              <div className="tb-proper-label">
                <strong lang="zh-CN">专有名词</strong> <span>Proper Noun · Danh từ riêng</span>
              </div>
              <ul className="tb-newwords-list">
                {properNouns.map((word) => (
                  <li key={word.id} className="tb-newword-row">
                    <span className="tb-newword-num">{word.numberLabel}</span>
                    <button
                      type="button"
                      className="tb-newword-hanzi"
                      lang="zh-CN"
                      onClick={() => openWordDetailSlide(word)}
                    >
                      {word.hanzi}
                    </button>
                    {showPinyin && <span className="tb-newword-pinyin">{word.pinyin}</span>}
                    {showMeaning && <span className="tb-newword-meaning">{word.meaningVi}</span>}
                    <SpeakButton
                      speech={speech}
                      text={word.hanzi}
                      pinyin={word.pinyin}
                      rate={speechRate}
                      speakKey={`hsk2-pn-${lessonNumber}-${word.id}`}
                      label={`Nghe từ ${word.hanzi}`}
                      small
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    );
  };

  const renderTranslationBox = (textSlide: Hsk2TextSlide) => (
    <section className="tb-translation-box" aria-label={`Bản dịch Bài khóa ${textSlide.textNumber}`}>
      <div className="tb-translation-head">
        <strong>Bản dịch Tiếng Việt &amp; Tiếng Anh</strong>
      </div>
      <div className="tb-translation-list">
        {textSlide.turns.map((turn) => {
          const sp = speakers[turn.speakerId];
          return (
            <div key={turn.id} className="tb-translation-row">
              <p className="tb-trans-vi">
                {!textSlide.isNarrative && sp ? <strong>{sp.nameVi}: </strong> : null}
                {turn.meaningVi}
              </p>
              <p className="tb-trans-en">
                {!textSlide.isNarrative && sp ? `${sp.namePinyin}: ` : ''}
                {turn.meaningEn}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );

  const renderTextSlide = (textSlide: Hsk2TextSlide) => {
    const slideKey = `hsk2-l${lessonNumber}-text-${textSlide.textNumber}`;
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
        {textSlide.textNumber === 1 && (
          <>
            <div className="tb-lesson-banner">
              <div className="tb-lesson-number-box">
                <span className="tb-lesson-pill">HSK 2 · Lesson</span>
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
                className={`tb-banner-audio-btn${speech.activeKey === `hsk2-banner-${meta.lessonNumber}` ? ' is-active' : ''}`}
                onClick={() => playSingleText(meta.titleZh, `hsk2-banner-${meta.lessonNumber}`)}
                title="Nghe tiêu đề bài học"
              >
                <Icon name={speech.activeKey === `hsk2-banner-${meta.lessonNumber}` ? 'stop' : 'volume'} size={18} />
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

        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">
              课文 {textSlide.textNumber}
            </span>
            <span className="tb-ribbon-en">
              Text {textSlide.textNumber}
              {textSlide.isNarrative ? ' · 叙述体 (Đoạn văn tự sự)' : ''}
            </span>
          </div>
        </div>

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
            speakKey={`hsk2-ctx-${lessonNumber}-${textSlide.textNumber}`}
            small
          />
        </div>

        <div className="tb-instruction-bar">
          <div className="tb-instruction-left">
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">{textSlide.isNarrative ? '朗读课文。' : '朗读对话。'}</strong>
            <span>
              {showMeaning
                ? textSlide.isNarrative
                  ? 'Đọc to đoạn văn tự sự.'
                  : 'Đọc to đoạn hội thoại.'
                : textSlide.isNarrative
                  ? 'Read the text aloud.'
                  : 'Read the dialogue aloud.'}
            </span>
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
            >
              <Icon name={isPlayingAll ? 'stop' : 'play'} size={13} />
              <span>{isPlayingAll ? 'Dừng đọc từng câu' : 'Đọc từng câu (Highlight)'}</span>
            </button>
          </div>

          <div className="tb-dialogue-toggles" role="group" aria-label="Bật tắt Pinyin và Nghĩa tiếng Việt">
            <Toggle pressed={showPinyin} onChange={setShowPinyin}>
              Pinyin
            </Toggle>
            <Toggle pressed={showMeaning} onChange={setShowMeaning}>
              Nghĩa tiếng Việt
            </Toggle>
          </div>
        </div>

        {renderOfficialTrackPlayer(textSlide.audioTrackLabel)}

        {textSlide.xiaoyuTip && (
          <aside className="tb-xiaoyu-tip-box" aria-label="Mẹo của Tiểu Ngữ">
            <div className="tb-xiaoyu-tip-avatar">
              <Hsk2TextbookCrop crop={tipAvatarCrop} rounded />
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
              speakKey={`hsk2-tip-${lessonNumber}-${textSlide.textNumber}`}
              small
            />
          </aside>
        )}

        {textSlide.layoutStyle === 'top-banner' && (
          <div className="tb-scene-top-banner">
            <Hsk2TextbookCrop crop={textSlide.sceneImage} className="tb-scene-photo" />
          </div>
        )}

        <div className={`tb-main-grid is-text-${textSlide.textNumber}`}>
          <div className="tb-dialogue-col">
            <ul className="tb-speech-list" aria-label={`Nội dung Bài khóa ${textSlide.textNumber}`}>
              {textSlide.turns.map((turn, idx) => {
                const speaker = speakers[turn.speakerId];
                const isTurnPlaying = activeTurnIndex === idx;
                return (
                  <li key={turn.id} className={`tb-speech-item${isTurnPlaying ? ' is-playing' : ''}`}>
                    {!textSlide.isNarrative && speaker && (
                      <div className="tb-speaker-badge">
                        {speaker.avatarCrop ? (
                          <div className="tb-speaker-avatar-wrap">
                            <Hsk2TextbookCrop crop={speaker.avatarCrop} rounded />
                          </div>
                        ) : (
                          <div
                            className="tb-speaker-avatar-wrap"
                            style={{
                              display: 'grid',
                              placeItems: 'center',
                              background: '#fff3e8',
                              color: '#c2410c',
                              fontWeight: 700,
                              borderRadius: '50%',
                              width: 44,
                              height: 44,
                              border: '2px solid #fdba74',
                            }}
                          >
                            {speaker.nameZh.slice(0, 1)}
                          </div>
                        )}
                        {showPinyin && <span className="tb-speaker-pinyin">{speaker.namePinyin}</span>}
                        <strong className="tb-speaker-zh" lang="zh-CN">
                          {speaker.nameZh}
                        </strong>
                        {showMeaning && <span className="tb-speaker-vi">{speaker.nameVi}</span>}
                      </div>
                    )}

                    <div className="tb-speech-bubble-wrap" style={textSlide.isNarrative ? { width: '100%' } : undefined}>
                      <button
                        type="button"
                        className="tb-speech-bubble"
                        onClick={() => {
                          stopOfficialAudio();
                          speak([{ text: turn.hanzi, pinyin: turn.pinyin, voice: speaker?.voiceIndex ?? 0 }], {
                            key: `${slideKey}:${idx}`,
                            rate: speechRate,
                            pinyin: turn.pinyin,
                          });
                        }}
                        title="Bấm vào câu để nghe phát âm"
                      >
                        {showPinyin && <span className="tb-bubble-pinyin">{turn.pinyin}</span>}
                        <span className="tb-bubble-hanzi" lang="zh-CN">
                          {turn.hanzi}
                        </span>
                        {showMeaning && <span className="tb-bubble-meaning-vi">{turn.meaningVi}</span>}
                        {turn.highlightChar && (
                          <span className="tb-bubble-highlight-note">
                            {turn.highlightNoteVi ?? `↑ Điểm ngữ pháp trọng tâm: “${turn.highlightChar}”`}
                          </span>
                        )}
                      </button>

                      <SpeakButton
                        speech={speech}
                        text={turn.hanzi}
                        pinyin={turn.pinyin}
                        voice={speaker?.voiceIndex ?? 0}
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

            {(textSlide.textNumber === 1 || textSlide.textNumber === 4) &&
              renderNewWordsBox(textSlide, regularWords, properNouns)}

            {textSlide.textNumber === 2 && showMeaning && renderTranslationBox(textSlide)}
          </div>

          <div className="tb-side-col">
            {textSlide.layoutStyle === 'side-by-side' && (
              <div className="tb-scene-card">
                <Hsk2TextbookCrop crop={textSlide.sceneImage} className="tb-scene-photo" />
              </div>
            )}

            {(textSlide.textNumber === 1 || textSlide.textNumber === 4) &&
              showMeaning &&
              renderTranslationBox(textSlide)}

            {(textSlide.textNumber === 2 || textSlide.textNumber === 3) &&
              renderNewWordsBox(textSlide, regularWords, properNouns)}

            {textSlide.textNumber === 3 && showMeaning && renderTranslationBox(textSlide)}
          </div>
        </div>

        {textSlide.activities.length > 0 && (
          <div className="tb-activities-footer">
            {textSlide.activities.map((act, idx) => (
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

        {textSlide.grammarPoints && textSlide.grammarPoints.length > 0 && renderGrammarClassroom(textSlide.grammarPoints)}
      </div>
    );
  };

  const renderWordDetailSlide = (word: Hsk1VocabEntry) => {
    const wordIdx = vocabulary.findIndex((w) => w.id === word.id);
    const prevWord = wordIdx > 0 ? vocabulary[wordIdx - 1] : null;
    const nextWord = wordIdx >= 0 && wordIdx < vocabulary.length - 1 ? vocabulary[wordIdx + 1] : null;

    return (
      <section className="tb-vocab-detail-slide" aria-label={`Phân tích từ vựng ${word.hanzi}`}>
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
            Quay lại {slideIndex === 4 ? 'Bảng từ vựng' : `Bài khóa ${word.textIndex}`}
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

        <div className="tb-vocab-hero-card">
          <div className="tb-vocab-hero-main">
            <span className="tb-vocab-hero-num">
              Từ {word.numberLabel} · Bài khóa {word.textIndex} (HSK 2 · Bài {meta.lessonNumber})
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
                  className={`tb-big-speak-btn${speech.activeKey === `hsk2-hero-${word.id}` ? ' is-active' : ''}`}
                  onClick={() => playSingleText(word.hanzi, `hsk2-hero-${word.id}`, 0.85, word.pinyin)}
                >
                  <Icon name={speech.activeKey === `hsk2-hero-${word.id}` ? 'stop' : 'volume'} size={20} />
                  <span>Nghe từ vựng</span>
                </button>
                <button
                  type="button"
                  className="tb-slow-speak-btn"
                  onClick={() => playSingleText(word.hanzi, `hsk2-hero-slow-${word.id}`, 0.55, word.pinyin)}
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
                      hskLevel: 2,
                    })
                  }
                >
                  🔍 Tra từ điển
                </button>
              </div>
            </div>
          </div>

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
              speakKey={`hsk2-ex-${word.id}`}
              label="Nghe câu ví dụ"
            />
          </div>

          <div className="tb-word-memory-banner">
            <Icon name="bulb" size={18} />
            <div>
              <strong>Mẹo nhớ nhanh từ “{word.hanzi}”:</strong>
              <p>{word.memoryTipVi}</p>
            </div>
          </div>
        </div>

        <div className="tb-char-breakdown-section">
          <h3 className="tb-breakdown-title">
            Phân tích cấu tạo Bộ thủ, Thứ tự các nét &amp; Cách viết ({word.characters.length} chữ Hán)
          </h3>
          <div className="tb-char-analysis-list">
            {word.characters.map((charDetail, idx) => (
              <Hsk2CharacterStrokeBox key={`${charDetail.character}-${idx}`} detail={charDetail} speech={speech} />
            ))}
          </div>
        </div>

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

  const renderVocabTableSlide = () => (
    <div className="tb-page-sheet">
      <div className="tb-vocab-slide-header">
        <div>
          <span className="tb-section-kicker">Tổng hợp từ mới Bài {meta.lessonNumber} · 《新HSK教程 2》</span>
          <h3 className="tb-vocab-slide-title">
            Bảng Từ vựng Bài {meta.lessonNumber}: {meta.titleZh} ({vocabulary.length} từ vựng &amp; danh từ riêng)
          </h3>
          <p className="tb-vocab-slide-desc">
            Bấm biểu tượng <strong>Loa</strong> để nghe phát âm, hoặc <strong>click trực tiếp vào từ vựng</strong> để mở Slide phân tích chi tiết bộ thủ, Ô Mễ viết từng nét và mẹo nhớ.
          </p>
        </div>
        <div className="tb-vocab-header-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <button
            type="button"
            className={`lx-button${speech.activeKey === `hsk2-all-vocab-l${meta.lessonNumber}` ? ' lx-button-soft' : ''}`}
            onClick={() => playVocabList(vocabulary, `hsk2-all-vocab-l${meta.lessonNumber}`)}
          >
            <Icon name={speech.activeKey === `hsk2-all-vocab-l${meta.lessonNumber}` ? 'stop' : 'volume'} size={15} />
            {speech.activeKey === `hsk2-all-vocab-l${meta.lessonNumber}`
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
                  vocabulary.flatMap((word) => Array.from(word.hanzi).filter((c) => /[\u3400-\u9fff\uF900-\uFAFF]/.test(c))),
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
        {getOfficialHsk2LessonTracks(lessonNumber)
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
              <tr key={word.id} className="tb-vocab-tr-clickable" onClick={() => openWordDetailSlide(word)}>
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
                  <span className="lx-vocab-part-of-speech">{word.partOfSpeechVi}</span>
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
                    speakKey={`hsk2-tbl-${meta.lessonNumber}-${word.id}`}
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
                          hskLevel: 2,
                        })
                      }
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

  const renderCultureBonusSlide = () => {
    const fullText = cultureBonus.lines.map((l) => l.hanzi).join(' ');
    const fullPinyin = cultureBonus.lines.map((l) => l.pinyin).join(' ');
    const bonus = cultureBonus.bonusContent;

    return (
      <div className="tb-page-sheet">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">
              {cultureBonus.sectionTitleZh ?? '课堂活动'}
            </span>
            <span className="tb-ribbon-en">
              {cultureBonus.sectionTitleVi ?? 'Hoạt động giao tiếp & Luyện đọc mẫu'}
            </span>
          </div>
        </div>

        <div className="tb-tongue-twister-card">
          {renderOfficialTrackPlayer(cultureBonus.audioTrackLabel)}
          <div className="tb-tt-controls">
            <button
              type="button"
              className={`tb-audio-track-pill${speech.activeKey === `hsk2-tt-norm-${lessonNumber}` ? ' is-playing' : ''}`}
              onClick={() => {
                stopOfficialAudio();
                playSingleText(fullText, `hsk2-tt-norm-${lessonNumber}`, 0.85, fullPinyin);
              }}
            >
              <Icon name={speech.activeKey === `hsk2-tt-norm-${lessonNumber}` ? 'stop' : 'volume'} size={14} />
              <span>Đọc mẫu cả đoạn (Tốc độ chuẩn)</span>
            </button>
            <button
              type="button"
              className={`tb-audio-track-pill${speech.activeKey === `hsk2-tt-slow-${lessonNumber}` ? ' is-playing' : ''}`}
              onClick={() => {
                stopOfficialAudio();
                playSingleText(fullText, `hsk2-tt-slow-${lessonNumber}`, 0.65, fullPinyin);
              }}
            >
              <Icon name={speech.activeKey === `hsk2-tt-slow-${lessonNumber}` ? 'stop' : 'volume'} size={14} />
              <span>🐢 Đọc chậm từng chữ</span>
            </button>
          </div>

          <div className="tb-tt-lines">
            {cultureBonus.lines.map((line) => (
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
                          playSingleText(w.hanzi, `hsk2-tt-c-${line.id}-${idx}`, 0.8, w.pinyin, 'pinyin');
                        }
                      }}
                      title={w.tone > 0 ? `Bấm để nghe: ${w.pinyin} (${w.hanzi})` : undefined}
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
                  speakKey={`hsk2-tt-l-${line.id}`}
                  label={`Nghe câu: ${line.hanzi}`}
                />
              </div>
            ))}
          </div>

          {showMeaning && (
            <div className="tb-tt-translation">
              {cultureBonus.lines.map((line) => (
                <div key={line.id}>
                  <p className="tb-trans-vi">• {line.vi}</p>
                  <p className="tb-trans-en">{line.en}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="tb-xiaoyu-tip-box">
          <div className="tb-xiaoyu-tip-avatar">
            <Hsk2TextbookCrop crop={tipAvatarCrop} rounded />
            <span className="tb-xiaoyu-tip-tag" lang="zh-CN">
              小语的例子
            </span>
            <small>Xiaoyu&apos;s Example</small>
          </div>
          <div className="tb-xiaoyu-tip-content">
            <p className="tb-xiaoyu-tip-zh" lang="zh-CN">
              {cultureBonus.xiaoyuTip.hanzi}
            </p>
            {showPinyin && <p className="tb-xiaoyu-tip-pinyin">{cultureBonus.xiaoyuTip.pinyin}</p>}
            {showMeaning ? (
              <p className="tb-xiaoyu-tip-vi">{cultureBonus.xiaoyuTip.vi}</p>
            ) : (
              <p className="tb-xiaoyu-tip-en">{cultureBonus.xiaoyuTip.en}</p>
            )}
          </div>
          <SpeakButton
            speech={speech}
            text={cultureBonus.xiaoyuTip.hanzi}
            speakKey={`hsk2-bonus-tip-${lessonNumber}`}
            label="Nghe ví dụ của Tiểu Ngữ"
            small
          />
        </aside>

        <div className="tb-section-ribbon-row" style={{ marginTop: 10 }}>
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">
              小语的彩蛋
            </span>
            <span className="tb-ribbon-en">▶ {bonus.videoLabel}</span>
          </div>
        </div>

        <div className="tb-bonus-grid">
          <div className="tb-bonus-card-preview">
            <Hsk2TextbookCrop crop={bonus.easelCrop} className="tb-scene-photo" />
          </div>

          <div className="tb-bonus-interactive">
            <h4 className="tb-bonus-title">
              <span lang="zh-CN">{bonus.titleZh}</span> · {bonus.titleVi}
            </h4>
            <p className="tb-bonus-desc">Bấm vào từng thẻ mẫu bên dưới để nghe phát âm chuẩn:</p>
            <div className="tb-tones-grid">
              {bonus.tones.map((t) => (
                <button
                  key={`${t.tone}-${t.hanzi}`}
                  type="button"
                  className={`tb-tone-card${speech.activeKey === `hsk2-tone-${lessonNumber}-${t.tone}` ? ' is-active' : ''}`}
                  onClick={() => {
                    stopOfficialAudio();
                    playSingleText(t.hanzi, `hsk2-tone-${lessonNumber}-${t.tone}`, 0.8);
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
                  speakKey={`hsk2-sandhi-sample-${lessonNumber}`}
                  label={`Nghe mẫu: ${bonus.sandhiRule.sampleHanzi}`}
                />
              </div>

              {bonus.sandhiRule.examples && bonus.sandhiRule.examples.length > 0 && (
                <div className="tb-sandhi-examples">
                  <span className="tb-sandhi-examples-label">Ví dụ minh họa (bấm loa để nghe):</span>
                  <div className="tb-sandhi-examples-grid">
                    {bonus.sandhiRule.examples.map((ex, exIdx) => (
                      <div key={exIdx} className="tb-sandhi-example-card">
                        <div className="tb-sandhi-example-copy">
                          <div className="tb-sandhi-example-top">
                            <strong lang="zh-CN" className="tb-sandhi-ex-zh">
                              {ex.hanzi}
                            </strong>
                            <span className="tb-sandhi-ex-py">{ex.pinyin}</span>
                          </div>
                          {showMeaning && <small className="tb-sandhi-ex-vi">{ex.vi}</small>}
                        </div>
                        <SpeakButton
                          speech={speech}
                          text={ex.hanzi}
                          pinyin={ex.speakPinyin}
                          speakKey={`hsk2-sandhi-ex-${lessonNumber}-${exIdx}`}
                          label={`Nghe ví dụ: ${ex.hanzi}`}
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
      </div>
    );
  };

  const renderQuizSlide = () => {
    const answeredCount = Object.keys(quizAnswers).length;
    const correctCount = quiz.filter((q) => quizAnswers[q.id] === q.answer).length;

    return (
      <div className="tb-page-sheet">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">
              综合练习
            </span>
            <span className="tb-ribbon-en">
              Comprehensive Exercises · Kiểm tra nhanh Bài {formatLessonNum(meta.lessonNumber)}
            </span>
          </div>
        </div>

        <div className="tb-quiz-intro-bar" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <p style={{ margin: 0 }}>
            Trả lời <strong>{quiz.length} câu hỏi</strong> trọng tâm bám sát mục <em>综合练习</em> và 3 điểm ngữ pháp <em>小语讲堂</em> của Bài {meta.lessonNumber}.
          </p>
          <span className="tb-slide-badge">
            Đúng: {correctCount}/{quiz.length} · Đã làm: {answeredCount}/{quiz.length}
          </span>
        </div>

        <div className="lx-quiz-list">
          {quiz.map((item, idx) => (
            <QuizQuestion
              key={item.id}
              item={item}
              index={idx}
              selected={quizAnswers[item.id] ?? null}
              onSelect={(choiceIndex) => setQuizAnswers((prev) => ({ ...prev, [item.id]: choiceIndex }))}
              speech={speech}
              showPinyin={showPinyin}
              showMeaning={showMeaning}
            />
          ))}
        </div>

        <div
          className="tb-word-memory-banner"
          style={{ marginTop: 20, justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon name="book" size={18} />
            <div>
              <strong>Luyện tập thêm với Sách Bài tập &amp; Sách Tập viết HSK 2 chính thức:</strong>
              <p style={{ margin: '2px 0 0' }}>
                Tải hoặc mở trực tiếp bộ PDF <em>Workbook</em> &amp; <em>Writing Book</em> chuẩn HSK 3.0 của khóa học.
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <a
              href={HSK2_OFFICIAL_RESOURCES.workbookPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="lx-button lx-button-ghost"
            >
              📘 Sách bài tập (PDF)
            </a>
            <a
              href={HSK2_OFFICIAL_RESOURCES.writingPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="lx-button lx-button-ghost"
            >
              ✍️ Sách tập viết (PDF)
            </a>
          </div>
        </div>
        {completionError && <p className="lx-error-text">{completionError}</p>}
      </div>
    );
  };

  const currentMeta = slideMeta[slideIndex] ?? slideMeta[0];
  const progressPercent = Math.round((visitedSlides.length / slideMeta.length) * 100);
  const nextLessonEntry =
    lessonNumber < MAX_HSK2_LESSON
      ? HSK2_CATALOG[(lessonNumber + 1) as SupportedHsk2LessonNumber]
      : null;

  return (
    <div className="tb-slides-wrapper">
      {/* Thanh chọn nhanh Bài 01–15 của HSK 2 + chuyển khóa HSK 1 + tài liệu gốc */}
      <nav className="tb-lesson-switcher" aria-label="Chuyển đổi giữa các bài học HSK 2">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', width: '100%' }}>
          <span className="tb-slide-badge" style={{ background: '#c2410c', color: '#fff' }}>
            《新HSK教程 2》 · 15 Bài
          </span>
          <Link href="/learn?level=1&lesson=1" className="tb-lesson-tab">
            ← Khóa HSK 1
          </Link>
          <a
            href={HSK2_OFFICIAL_RESOURCES.textbookPdfUrl}
            target="_blank"
            rel="noreferrer"
            className="tb-lesson-tab"
          >
            📖 Giáo trình PDF
          </a>
          <a
            href={HSK2_OFFICIAL_RESOURCES.workbookPdfUrl}
            target="_blank"
            rel="noreferrer"
            className="tb-lesson-tab"
          >
            📘 Bài tập PDF
          </a>
          <a
            href={HSK2_OFFICIAL_RESOURCES.writingPdfUrl}
            target="_blank"
            rel="noreferrer"
            className="tb-lesson-tab"
          >
            ✍️ Tập viết PDF
          </a>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, width: '100%', marginTop: 6 }}>
          {HSK2_CATALOG_LIST.map((entry) => {
            const isCurrent = entry.lessonNumber === lessonNumber;
            return (
              <Link
                key={entry.lessonNumber}
                href={`/learn?level=2&lesson=${entry.lessonNumber}`}
                className={`tb-lesson-tab${isCurrent ? ' is-current' : ''}`}
                title={`Bài ${formatLessonNum(entry.lessonNumber)}: ${entry.titleZh} (${entry.titleVi})`}
              >
                <strong>Bài {formatLessonNum(entry.lessonNumber)}</strong>{' '}
                <span lang="zh-CN">{entry.titleZh}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Thanh Audio phòng thu gốc (8 track MP3 của bài học hiện tại) */}
      <section className="tb-lesson-audio-strip" aria-label={`Danh mục Audio gốc HSK 2 Bài ${meta.lessonNumber}`}>
        <div className="tb-audio-strip-head">
          <span className="tb-audio-strip-badge">🎧 Audio gốc HSK 2 · Bài {formatLessonNum(meta.lessonNumber)} (8 track)</span>
          <div className="tb-audio-strip-chips">
            {getOfficialHsk2LessonTracks(lessonNumber).map((track) => {
              const active = activeTrackId === track.trackId && isTrackPlaying;
              return (
                <button
                  key={track.trackId}
                  type="button"
                  className={`tb-audio-chip${active ? ' is-playing' : ''}${activeTrackId === track.trackId ? ' is-selected' : ''}`}
                  onClick={() => toggleOfficialTrack(track.trackId)}
                  title={track.titleVi}
                >
                  <Icon name={active ? 'stop' : 'volume'} size={13} />
                  <strong>{track.fileName}</strong>
                  <span>{track.category === 'text' ? `Bài khóa ${track.textNumber}` : `Từ mới ${track.textNumber}`}</span>
                </button>
              );
            })}
          </div>
        </div>
        {activeTrackId && HSK2_OFFICIAL_AUDIO_TRACKS[activeTrackId]?.lessonNumber === lessonNumber && (
          <div className="tb-audio-strip-active">{renderOfficialTrackPlayer(activeTrackId, true)}</div>
        )}
      </section>

      {/* Thanh Stepper 7 Slide */}
      <section className="lx-card lx-steps tb-slide-stepper" aria-label="Danh sách Slide bài giảng HSK 2">
        <ol
          className="lx-steps-list"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(128px, 1fr))', gap: 8 }}
        >
          {slideMeta.map((item, idx) => {
            const isCurrent = idx === slideIndex && !selectedWord && !isCompletionView;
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
              ? `Đang xem Slide Phân tích từ vựng: “${selectedWord.hanzi}” (${selectedWord.meaningVi})`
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
          aria-label="Tiến độ bài giảng HSK 2"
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
                  ? `Hoàn thành · HSK 2 Bài ${formatLessonNum(meta.lessonNumber)}`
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
              ? `hsk2-word-${selectedWord.id}`
              : isCompletionView
                ? `hsk2-l${lessonNumber}-done`
                : `hsk2-l${lessonNumber}-slide-${slideIndex}`
          }
        >
          {selectedWord ? (
            renderWordDetailSlide(selectedWord)
          ) : isCompletionView ? (
            <div className="lx-summary" style={{ padding: '36px 24px' }}>
              <span className="lx-summary-badge" aria-hidden="true">
                <Icon name="check" size={28} strokeWidth={2.5} />
              </span>
              <h3>Chúc mừng bạn đã hoàn tất bài học HSK 2!</h3>
              <p>
                Bạn đã hoàn thành toàn bộ {slideMeta.length} slide bài giảng, {vocabulary.length} từ mới và điểm ngữ pháp trọng tâm của{' '}
                <strong>
                  HSK 2 · Bài {formatLessonNum(meta.lessonNumber)}: {meta.titleZh} ({meta.titleVi})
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
                {nextLessonEntry ? (
                  <Link
                    href={`/learn?level=2&lesson=${nextLessonEntry.lessonNumber}`}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="lx-button"
                  >
                    Học tiếp Bài {formatLessonNum(nextLessonEntry.lessonNumber)}: {nextLessonEntry.titleZh}
                    <Icon name="arrow-right" size={15} />
                  </Link>
                ) : (
                  <Link
                    href="/learn?level=2&lesson=1"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="lx-button"
                  >
                    Hoàn thành trọn khóa HSK 2 · Ôn lại từ Bài 01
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
                  Đã lưu hoàn thành HSK 2 · Bài {formatLessonNum(meta.lessonNumber)} vào hồ sơ học tập
                </p>
              )}
            </div>
          ) : slideIndex >= 0 && slideIndex <= 3 ? (
            renderTextSlide(textSlides[slideIndex] ?? textSlides[0])
          ) : slideIndex === 4 ? (
            renderVocabTableSlide()
          ) : slideIndex === 5 ? (
            renderCultureBonusSlide()
          ) : (
            renderQuizSlide()
          )}
        </div>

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
              Quay lại Slide 7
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
