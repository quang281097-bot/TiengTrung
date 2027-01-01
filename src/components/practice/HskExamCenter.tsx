'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';

import {
  countHanziChars,
  getHsk5ExamSummaryById,
  gradeHsk5Attempt,
  HSK5_EXAM_SUMMARIES,
  HSK5_SECTION_META,
  HSK5_SECTION_ORDER,
  isWritingOrderCorrect,
  loadHsk5ExamById,
  type ChoiceLetter,
  type Hsk5Exam,
  type Hsk5GradeReport,
  type Hsk5SectionKey,
} from '../../data/hsk5ExamsData';
import {
  ALL_PAPERS, HSK14_BY_LEVEL, HSK30_BY_LEVEL, sectionNames,
  type ExamMode, type HighlightedWordItem, type SavedExamAttempt, type PaperSummary,
} from '../../data/hsk14';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import { useSidebar } from '../dashboard/SidebarContext';
import Icon from '../ui/Icon';
import ExamNotebookDialog from './ExamNotebookDialog';
import HskSpeakingPaper from './HskSpeakingPaper';
import PracticeHeader from './PracticeHeader';

const Hsk14Room = dynamic(() => import('./Hsk14Room'), {
  loading: () => <div className="hsk-loading-box" role="status">Đang mở phòng thi…</div>,
});

type ExamPhase = 'lobby' | 'taking' | 'review';
type PaletteFilter = 'all' | 'unanswered' | 'answered' | 'flagged' | 'wrong';
type ExamListFilter = 'all' | 'unattempted' | 'attempted' | 'passed' | 'transcript';

type SelectionPopoverState = {
  word: string;
  questionNumber: number | null;
  x: number;
  y: number;
  placement: 'above' | 'below';
};

const HISTORY_STORAGE_KEY = 'dodo:hsk5-exam-attempts-v1';
const HISTORY_LIMIT = 150;

function readHistory(key: string): SavedExamAttempt[] {
  try {
    const items = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(items) ? items.slice(0, HISTORY_LIMIT) : [];
  } catch {
    return [];
  }
}
const CHOICE_LETTERS: ChoiceLetter[] = ['A', 'B', 'C', 'D'];
const PLAYBACK_RATES = [0.85, 1, 1.15, 1.25];
const MODE_NAMES: Record<ExamMode, string> = {
  full: 'Thi đủ đề',
  ...sectionNames,
};
const FULL_EXAM = {
  questionCount: HSK5_SECTION_ORDER.reduce((n, key) => n + HSK5_SECTION_META[key].questionCount, 0),
};

function formatCountdown(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatAudioTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getSectionQuestionNumbers(section: Hsk5SectionKey): number[] {
  const [start, end] = HSK5_SECTION_META[section].questionRange;
  const nums: number[] = [];
  for (let i = start; i <= end; i += 1) nums.push(i);
  return nums;
}

function getModeLabel(mode: ExamMode): string {
  if (mode === 'full') return 'Thi đủ đề (100 câu)';
  return `Luyện ${HSK5_SECTION_META[mode].titleVi}`;
}

function getSectionOfQuestion(qNum: number): Hsk5SectionKey {
  if (qNum <= 45) return 'listening';
  if (qNum <= 90) return 'reading';
  return 'writing';
}

export default function HskExamCenter() {
  const { user, userReady } = useSidebar();
  const [notebookWord, setNotebookWord] = useState('');
  const { speak, stop: stopSpeech, activeKey: speakingKey } = useChineseSpeech();

  // Lobby setup state
  const [selectedExamId, setSelectedExamId] = useState<string>(HSK5_EXAM_SUMMARIES[0].id);
  const [room, setRoom] = useState<{ summary: PaperSummary; saved?: SavedExamAttempt; wrongOnly?: boolean } | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [selectedMode, setSelectedMode] = useState<ExamMode>('full');
  const [timerEnabled, setTimerEnabled] = useState<boolean>(true);
  const [examSearch, setExamSearch] = useState<string>('');
  const [examListFilter, setExamListFilter] = useState<ExamListFilter>('all');
  const catalogRef = useRef<HTMLElement>(null);
  const ticketRef = useRef<HTMLElement>(null);
  const [attemptHistory, setAttemptHistory] = useState<SavedExamAttempt[]>([]);

  // Loaded exam object (lazy-loaded on demand)
  const [loadedExam, setLoadedExam] = useState<Hsk5Exam | null>(null);
  const [isLoadingExam, setIsLoadingExam] = useState<boolean>(false);

  // Active exam state
  const [phase, setPhase] = useState<ExamPhase>('lobby');
  const [activeSections, setActiveSections] = useState<Hsk5SectionKey[]>(HSK5_SECTION_ORDER);
  const [currentSection, setCurrentSection] = useState<Hsk5SectionKey>('listening');
  const [completedSections, setCompletedSections] = useState<Hsk5SectionKey[]>([]);
  const [remainingSec, setRemainingSec] = useState<number>(30 * 60);
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  // Answers, flags & highlighted words
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<number[]>([]);
  const [highlights, setHighlights] = useState<HighlightedWordItem[]>([]);
  const [manualWord, setManualWord] = useState<string>('');
  const [paletteFilter, setPaletteFilter] = useState<PaletteFilter>('all');
  const [focusedQuestion, setFocusedQuestion] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [showNextSectionModal, setShowNextSectionModal] = useState<boolean>(false);
  const [selectionPop, setSelectionPop] = useState<SelectionPopoverState | null>(null);

  // Audio player state for Listening section
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [listeningAudioStarted, setListeningAudioStarted] = useState<boolean>(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [audioRate, setAudioRate] = useState<number>(1);
  const [isAccountSynced, setIsAccountSynced] = useState<boolean>(false);
  const [syncedUserId, setSyncedUserId] = useState<string | null>(null);

  const paperRef = useRef<HTMLDivElement | null>(null);

  const paper = ALL_PAPERS.find(item => item.id === selectedExamId);
  const level = paper?.level ?? 5;
  const modern = paper?.version === '3.0';
  const levels = modern ? HSK30_BY_LEVEL : [...HSK14_BY_LEVEL, HSK5_EXAM_SUMMARIES];
  const catalog = levels[level - 1];
  function pickCatalog(id: string) {
    setSelectedExamId(id);
    setExamSearch('');
    setExamListFilter('all');
    setSelectedMode('full');
    setTimerEnabled(true);
  }
  const selectedSummary = paper ?? getHsk5ExamSummaryById(selectedExamId);
  const listeningMinutes = selectedSummary.listeningMinutes ?? HSK5_SECTION_META.listening.defaultMinutes;
  const sections = paper?.sections ?? HSK5_SECTION_ORDER.map(key => ({
    key, count: HSK5_SECTION_META[key].questionCount,
    minutes: key === 'listening' ? listeningMinutes : HSK5_SECTION_META[key].defaultMinutes,
  }));
  function modeMinutes(mode: ExamMode) {
    return sections.reduce((n, s) => n + (mode === 'full' || mode === s.key ? s.minutes : 0), 0);
  }

  // Direct links select a paper without starting its timer.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('exam')?.toLowerCase();
    if (id && [...ALL_PAPERS, ...HSK5_EXAM_SUMMARIES].some(item => item.id === id)) setSelectedExamId(id);
  }, []);

  // Load saved history from localStorage + sync with PostgreSQL when logged in
  useEffect(() => {
    const localAttempts = readHistory(HISTORY_STORAGE_KEY);
    setAttemptHistory(localAttempts);

    let cancelled = false;
    fetch('/api/hsk/attempts', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { authenticated?: boolean; userId?: string; attempts?: SavedExamAttempt[] } | null) => {
        if (cancelled || !data) return;
        if (!data.authenticated) {
          setIsAccountSynced(false);
          setSyncedUserId(null);
          return;
        }

        const serverAttempts = Array.isArray(data.attempts) ? data.attempts : [];
        const userKey = data.userId ? `${HISTORY_STORAGE_KEY}:${data.userId}` : HISTORY_STORAGE_KEY;
        setIsAccountSynced(true);
        setSyncedUserId(data.userId ?? null);

        // Merge server history with any legacy unscoped local attempts (one-time migration)
        const serverIds = new Set(serverAttempts.map((a) => a.id));
        const deviceAttempts = [...readHistory(userKey), ...readHistory(HISTORY_STORAGE_KEY)];
        const unsyncedLocal = deviceAttempts.filter(a => !serverIds.has(a.id));

        const mergedMap = new Map<string, SavedExamAttempt>();
        for (const item of [...serverAttempts, ...unsyncedLocal]) {
          if (!mergedMap.has(item.id)) mergedMap.set(item.id, item);
        }
        const merged = [...mergedMap.values()]
          .sort((a, b) => b.submittedAt - a.submittedAt)
          .slice(0, HISTORY_LIMIT);

        setAttemptHistory(merged);
        try {
          window.localStorage.setItem(userKey, JSON.stringify(merged));
          if (userKey !== HISTORY_STORAGE_KEY && localAttempts.length > 0) {
            window.localStorage.removeItem(HISTORY_STORAGE_KEY);
          }
        } catch {
          // ignore quota errors
        }

        // Back-sync unsynced local attempts to PostgreSQL so they appear on other devices
        for (let start = 0; start < unsyncedLocal.length; start += 30) {
          void fetch('/api/hsk/attempts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ attempts: unsyncedLocal.slice(start, start + 30), isSyncBatch: true }),
          }).catch(() => {});
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const persistAttempt = useCallback(
    (attempt: SavedExamAttempt) => {
      setAttemptHistory((prev) => {
        const next = [attempt, ...prev.filter((item) => item.id !== attempt.id)].slice(0, HISTORY_LIMIT);
        try {
          const storageKey = syncedUserId ? `${HISTORY_STORAGE_KEY}:${syncedUserId}` : HISTORY_STORAGE_KEY;
          window.localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // ignore quota errors
        }
        return next;
      });

      // Đồng bộ lên PostgreSQL nếu người dùng đã đăng nhập
      void fetch('/api/hsk/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attempt }),
      })
        .then((res) => {
          if (res.ok) setIsAccountSynced(true);
        })
        .catch(() => {});
    },
    [syncedUserId],
  );

  // Compare scores by ratio so section practice and full exams can share the list.
  const examStatsMap = useMemo(() => {
    const map = new Map<
      string,
      { attempts: number; bestScore: number; bestMax: number; everPassed: boolean; latest: SavedExamAttempt }
    >();
    for (const att of attemptHistory) {
      const prev = map.get(att.examId);
      if (!prev) {
        map.set(att.examId, {
          attempts: 1,
          bestScore: att.totalScore,
          bestMax: att.maxScore,
          everPassed: att.passed,
          latest: att,
        });
      } else {
        const prevRatio = prev.bestMax > 0 ? prev.bestScore / prev.bestMax : 0;
        const currRatio = att.maxScore > 0 ? att.totalScore / att.maxScore : 0;
        map.set(att.examId, {
          attempts: prev.attempts + 1,
          bestScore: currRatio > prevRatio ? att.totalScore : prev.bestScore,
          bestMax: currRatio > prevRatio ? att.maxScore : prev.bestMax,
          everPassed: prev.everPassed || att.passed,
          latest: att.submittedAt > prev.latest.submittedAt ? att : prev.latest,
        });
      }
    }
    return map;
  }, [attemptHistory]);

  const filteredSummaries = useMemo(() => {
    const q = examSearch.trim().toLowerCase();
    const byNumber = /^(?:(?:đề|de)\s*)?(\d{1,2})$/.exec(q);
    return catalog.filter((item) => {
      const stats = examStatsMap.get(item.id);
      if (examListFilter === 'unattempted' && stats) return false;
      if (examListFilter === 'attempted' && !stats) return false;
      if (examListFilter === 'passed' && !stats?.everPassed) return false;
      if (examListFilter === 'transcript' && !item.hasTranscript) return false;
      if (!q) return true;
      if (byNumber) return item.index === Number(byNumber[1]);
      const hay = `${item.shortTitle} ${item.title} ${'q99TopicHintVi' in item ? item.q99TopicHintVi : ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [catalog, examListFilter, examSearch, examStatsMap]);

  // Build answer map for quick correctness checking in review mode
  const objectiveCorrectMap = useMemo(() => {
    const map: Record<number, ChoiceLetter> = {};
    if (!loadedExam) return map;
    for (const g of loadedExam.listening.groups) {
      for (const q of g.questions) map[q.number] = q.answer;
    }
    for (const g of loadedExam.reading.part1Cloze) {
      for (const q of g.questions) map[q.number] = q.answer;
    }
    for (const q of loadedExam.reading.part2Single) {
      map[q.number] = q.answer;
    }
    for (const g of loadedExam.reading.part3Passages) {
      for (const q of g.questions) map[q.number] = q.answer;
    }
    return map;
  }, [loadedExam]);

  const writingOrderMap = useMemo(() => {
    const map: Record<number, string[]> = {};
    if (!loadedExam) return map;
    for (const q of loadedExam.writing.part1Order) {
      map[q.number] = q.acceptedAnswers;
    }
    return map;
  }, [loadedExam]);

  const gradeReport: Hsk5GradeReport | null = useMemo(
    () => (loadedExam ? gradeHsk5Attempt(loadedExam, activeSections, answers) : null),
    [loadedExam, activeSections, answers],
  );

  // Pause audio helper
  const pauseAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsAudioPlaying(false);
  }, []);

  // Finalize & submit exam
  const finalizeSubmission = useCallback(
    (reason: 'manual' | 'auto_timeout') => {
      if (!loadedExam) return;
      pauseAudio();
      stopSpeech();
      setShowSubmitModal(false);
      setShowNextSectionModal(false);
      setSelectionPop(null);
      setPhase('review');
      setCompletedSections(activeSections);
      setPaletteFilter('all');

      const report = gradeHsk5Attempt(loadedExam, activeSections, answers);
      const attempt: SavedExamAttempt = {
        id: `${loadedExam.id}-${Date.now()}`,
        examId: loadedExam.id,
        examCode: loadedExam.code,
        examTitle: loadedExam.title,
        mode: selectedMode,
        activeSections,
        answers,
        flagged,
        highlights,
        totalScore: report.totalScore,
        maxScore: report.maxScore,
        passed: report.passed,
        submittedAt: Date.now(),
        elapsedSec,
      };
      persistAttempt(attempt);

      if (reason === 'auto_timeout') {
        setToastMessage(
          'Hết thời gian làm bài! Hệ thống đã tự động nộp bài và chấm điểm. Bạn có thể xem đáp án, kiểm tra phần Nghe và tra lại các từ đã highlight bên dưới.',
        );
      } else {
        setToastMessage(
          'Đã nộp bài thành công! Hãy xem kết quả, đối chiếu đáp án và nhấn vào các từ đã highlight để tra từ điển.',
        );
      }

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [
      activeSections,
      answers,
      elapsedSec,
      flagged,
      highlights,
      loadedExam,
      pauseAudio,
      persistAttempt,
      selectedMode,
      stopSpeech,
    ],
  );

  // Advance to next section (used both by auto-timeout and manual "Chuyển phần")
  const advanceToNextSection = useCallback(
    (isAuto: boolean) => {
      if (!loadedExam) return;
      const idx = activeSections.indexOf(currentSection);
      const nextSection = idx >= 0 ? activeSections[idx + 1] : undefined;
      if (!nextSection) {
        finalizeSubmission(isAuto ? 'auto_timeout' : 'manual');
        return;
      }

      pauseAudio();
      stopSpeech();
      setShowNextSectionModal(false);
      setSelectionPop(null);
      setCompletedSections((prev) => (prev.includes(currentSection) ? prev : [...prev, currentSection]));
      setCurrentSection(nextSection);
      setRemainingSec(loadedExam.sectionDurationsSec[nextSection]);
      setPaletteFilter('all');

      const prevMeta = HSK5_SECTION_META[currentSection];
      const nextMeta = HSK5_SECTION_META[nextSection];
      setToastMessage(
        isAuto
          ? `Hết giờ ${prevMeta.titleVi} (${loadedExam.sectionDurationsSec[currentSection] / 60} phút)! Hệ thống đã tự động chuyển sang ${nextMeta.titleVi} (${nextMeta.defaultMinutes} phút).`
          : `Đã chuyển sang ${nextMeta.titleVi} (${nextMeta.defaultMinutes} phút).`,
      );

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeSections, currentSection, finalizeSubmission, loadedExam, pauseAudio, stopSpeech],
  );

  // Countdown tick while taking exam (Listening waits until audio actually starts playing)
  const isWaitingForListeningAudio =
    phase === 'taking' && currentSection === 'listening' && !listeningAudioStarted;

  useEffect(() => {
    if (phase !== 'taking' || !loadedExam) return;
    if (currentSection === 'listening' && !listeningAudioStarted) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      if (timerEnabled) {
        setRemainingSec((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [currentSection, listeningAudioStarted, loadedExam, phase, timerEnabled]);

  // Trigger automatic section transition / auto-submit when remainingSec hits 0
  useEffect(() => {
    if (phase !== 'taking' || !timerEnabled || remainingSec > 0) return;
    advanceToNextSection(true);
  }, [advanceToNextSection, phase, remainingSec, timerEnabled]);

  // Dismiss selection popover when scrolling or clicking outside / show menu
  useEffect(() => {
    if (!selectionPop) return;
    const handleDismiss = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('.hsk-selection-pop')) return;
      setSelectionPop(null);
      if (target?.closest('.lx-topbar, .lx-sidebar, .lx-toggle-sidebar-btn, .lx-sidebar-close-btn, .lx-user-wrap, .lx-bell-wrap')) {
        window.getSelection()?.removeAllRanges();
      }
    };
    const handleScroll = () => setSelectionPop(null);
    window.addEventListener('mousedown', handleDismiss, true);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      window.removeEventListener('mousedown', handleDismiss, true);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [selectionPop]);

  // Sync audio playback rate
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = audioRate;
    }
  }, [audioRate]);

  // Start a new exam or section practice (lazy-loads exam data)
  const handleStartExam = async (overrideExamId?: string, overrideMode?: ExamMode) => {
    const targetExamId = overrideExamId ?? selectedExamId;
    const targetMode = overrideMode ?? selectedMode;

    pauseAudio();
    stopSpeech();
    setSelectedExamId(targetExamId);
    setSelectedMode(targetMode);
    const summary = ALL_PAPERS.find(item => item.id === targetExamId);
    if (summary) {
      setRoom({ summary });
      window.scrollTo({ top: 0 });
      return;
    }
    setIsLoadingExam(true);

    try {
      const targetExam = await loadHsk5ExamById(targetExamId);
      const sections: Hsk5SectionKey[] = targetMode === 'full' ? [...HSK5_SECTION_ORDER] : [targetMode];
      const firstSection = sections[0];
      const effectiveTimer = targetMode === 'full' ? true : timerEnabled;

      setLoadedExam(targetExam);
      setActiveSections(sections);
      setCurrentSection(firstSection);
      setCompletedSections([]);
      setTimerEnabled(effectiveTimer);
      setRemainingSec(targetExam.sectionDurationsSec[firstSection]);
      setElapsedSec(0);
      setAnswers({});
      setFlagged([]);
      setHighlights([]);
      setManualWord('');
      setPaletteFilter('all');
      setToastMessage(null);
      setSelectionPop(null);
      setShowSubmitModal(false);
      setShowNextSectionModal(false);
      setAudioCurrentTime(0);
      setAudioDuration(0);
      setIsAudioPlaying(false);
      setListeningAudioStarted(false);
      setPhase('taking');

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } finally {
      setIsLoadingExam(false);
    }
  };

  // Reopen a saved past attempt in Review mode
  const handleOpenSavedAttempt = async (attempt: SavedExamAttempt, wrongOnly = false) => {
    pauseAudio();
    stopSpeech();
    setSelectedExamId(attempt.examId);
    setSelectedMode(attempt.mode);
    const summary = ALL_PAPERS.find(item => item.id === attempt.examId);
    if (summary) {
      setRoom({ summary, saved: attempt, wrongOnly });
      window.scrollTo({ top: 0 });
      return;
    }
    setIsLoadingExam(true);

    try {
      const targetExam = await loadHsk5ExamById(attempt.examId);
      setLoadedExam(targetExam);
      setActiveSections(attempt.activeSections);
      setCurrentSection(attempt.activeSections[0]);
      setCompletedSections(attempt.activeSections);
      setAnswers(attempt.answers);
      setFlagged(attempt.flagged);
      setHighlights(attempt.highlights);
      setElapsedSec(attempt.elapsedSec);
      setPaletteFilter('all');
      setToastMessage('Đang xem lại bài thi đã lưu. Bạn có thể kiểm tra đáp án và tra các từ đã highlight.');
      setPhase('review');

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } finally {
      setIsLoadingExam(false);
    }
  };

  const handleBackToLobby = () => {
    pauseAudio();
    stopSpeech();
    setPhase('lobby');
    setToastMessage(null);
    setSelectionPop(null);
    window.scrollTo({ top: 0 });
  };

  const handleQuickSwitchExamInRoom = (newExamId: string) => {
    if (!loadedExam || newExamId === loadedExam.id) return;
    if (phase === 'taking' && Object.keys(answers).length > 0) {
      const ok = window.confirm(
        'Bạn đang làm dở đề hiện tại. Chuyển sang đề khác sẽ bắt đầu lượt làm bài mới — bạn chắc chắn muốn đổi đề?',
      );
      if (!ok) return;
    }
    void handleStartExam(newExamId, selectedMode);
  };

  const handleSelectChoice = (qNum: number, letter: ChoiceLetter) => {
    if (phase !== 'taking') return;
    if (typeof window !== 'undefined' && (window.getSelection()?.toString().trim().length ?? 0) > 0) {
      return;
    }
    setAnswers((prev) => ({ ...prev, [qNum]: letter }));
  };

  const handleSetTextAnswer = (qNum: number, value: string) => {
    if (phase !== 'taking') return;
    setAnswers((prev) => ({ ...prev, [qNum]: value }));
  };

  const handleAppendOrderWord = (qNum: number, word: string) => {
    if (phase !== 'taking') return;
    setAnswers((prev) => {
      const current = prev[qNum] ?? '';
      return { ...prev, [qNum]: current + word };
    });
  };

  const toggleFlag = (qNum: number) => {
    setFlagged((prev) =>
      prev.includes(qNum) ? prev.filter((item) => item !== qNum) : [...prev, qNum],
    );
  };

  const addHighlightWord = useCallback(
    (rawWord: string, questionNumber: number | null) => {
      const cleaned = rawWord
        .trim()
        .replace(/^[。！？，、；：“”‘’"'.,!?;:（）()【】\[\]\s]+|[。！？，、；：“”‘’"'.,!?;:（）()【】\[\]\s]+$/g, '');
      if (!cleaned || !/[\u4e00-\u9fff]/.test(cleaned)) return;

      setHighlights((prev) => {
        if (prev.some((item) => item.word === cleaned)) return prev;
        return [
          {
            word: cleaned,
            questionNumber,
            section: questionNumber ? getSectionOfQuestion(questionNumber) : currentSection,
            createdAt: Date.now(),
          },
          ...prev,
        ];
      });
    },
    [currentSection],
  );

  const removeHighlightWord = (word: string) => {
    setHighlights((prev) => prev.filter((item) => item.word !== word));
  };

  const handleManualHighlightSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!manualWord.trim()) return;
    addHighlightWord(manualWord, null);
    setManualWord('');
  };

  // Detect Chinese text selection inside exam paper
  const handlePaperTextSelection = () => {
    if (typeof window === 'undefined') return;
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;

    const raw = selection.toString().trim();
    const cleaned = raw.replace(
      /^[。！？，、；：“”‘’"'.,!?;:（）()【】\[\]\s]+|[。！？，、；：“”‘’"'.,!?;:（）()【】\[\]\s]+$/g,
      '',
    );
    if (!cleaned || cleaned.length > 20 || !/[\u4e00-\u9fff]/.test(cleaned)) {
      return;
    }

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;

    const anchorNode = selection.anchorNode;
    const anchorEl =
      anchorNode instanceof HTMLElement ? anchorNode : anchorNode?.parentElement ?? null;
    const qContainer = anchorEl?.closest('[data-question-number]') as HTMLElement | null;
    const qNumAttr = qContainer?.getAttribute('data-question-number');
    const questionNumber = qNumAttr ? Number.parseInt(qNumAttr, 10) : null;

    const margin = Math.min(222, window.innerWidth / 2);
    const x = Math.min(window.innerWidth - margin, Math.max(margin, rect.left + rect.width / 2));
    const placeBelow = rect.top < 155;
    const y = placeBelow
      ? Math.min(window.innerHeight - 56, rect.bottom + 10)
      : Math.max(88, rect.top - 10);

    setSelectionPop({
      word: cleaned,
      questionNumber: Number.isFinite(questionNumber) ? questionNumber : null,
      x,
      y,
      placement: placeBelow ? 'below' : 'above',
    });
  };

  const jumpToQuestion = (qNum: number) => {
    const targetSection = getSectionOfQuestion(qNum);
    if (phase === 'review' && targetSection !== currentSection && activeSections.includes(targetSection)) {
      setCurrentSection(targetSection);
      window.setTimeout(() => {
        const el = document.getElementById(`hsk-q-${qNum}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setFocusedQuestion(qNum);
        window.setTimeout(() => setFocusedQuestion(null), 1600);
      }, 60);
      return;
    }
    const el = document.getElementById(`hsk-q-${qNum}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setFocusedQuestion(qNum);
    window.setTimeout(() => setFocusedQuestion(null), 1600);
  };

  // Highlighted regex for rendering <mark> inside Chinese texts
  const highlightRegex = useMemo(() => {
    if (highlights.length === 0) return null;
    const sorted = [...highlights]
      .map((item) => item.word)
      .filter(Boolean)
      .sort((a, b) => b.length - a.length);
    if (sorted.length === 0) return null;
    return new RegExp(`(${sorted.map(escapeRegExp).join('|')})`, 'g');
  }, [highlights]);

  const highlightLookupAllowed = phase === 'review';

  const renderMarkedText = useCallback(
    (text: string): ReactNode => {
      if (!highlightRegex) return text;
      const parts = text.split(highlightRegex);
      return parts.map((part, idx) => {
        if (!part) return null;
        const isHl = highlights.some((item) => item.word === part);
        if (!isHl) return <Fragment key={idx}>{part}</Fragment>;
        return (
          <mark
            key={idx}
            className={`hsk-highlight-mark ${highlightLookupAllowed ? 'is-clickable' : ''}`}
            title={
              highlightLookupAllowed
                ? `Nhấn để tra từ "${part}"`
                : `Đã highlight "${part}" — nộp bài xong để tra từ điển`
            }
            onClick={(e) => {
              if (!highlightLookupAllowed) return;
              e.stopPropagation();
              openQuickDictionaryLookup(part);
            }}
          >
            {part}
          </mark>
        );
      });
    },
    [highlightLookupAllowed, highlightRegex, highlights],
  );

  // Supports [[u]]underlined[[/u]] + highlighted words
  const renderRichText = useCallback(
    (text: string): ReactNode => {
      const tokens = text.split(/(\[\[u\]\].*?\[\[\/u\]\])/g);
      return tokens.map((token, idx) => {
        if (token.startsWith('[[u]]') && token.endsWith('[[/u]]')) {
          const inner = token.slice(5, -6);
          return (
            <span key={idx} className="hsk-passage-u">
              {renderMarkedText(inner)}
            </span>
          );
        }
        return <Fragment key={idx}>{renderMarkedText(token)}</Fragment>;
      });
    },
    [renderMarkedText],
  );

  // Supports __46__ cloze blanks + highlighted words
  const renderClozeParagraph = (
    paragraph: string,
    clozeQuestions: { number: number; options: Record<ChoiceLetter, string>; answer: ChoiceLetter }[],
  ): ReactNode => {
    const qLookup = new Map(clozeQuestions.map((q) => [q.number, q]));
    const parts = paragraph.split(/(__\d+__)/g);
    return parts.map((part, idx) => {
      const match = /^__(\d+)__$/.exec(part);
      if (!match) return <Fragment key={idx}>{renderRichText(part)}</Fragment>;

      const qNum = Number.parseInt(match[1], 10);
      const qData = qLookup.get(qNum);
      const chosen = answers[qNum] as ChoiceLetter | undefined;
      const chosenWord = chosen && qData ? qData.options[chosen] : '';
      let stateClass = '';
      if (phase === 'review' && qData) {
        stateClass = chosen === qData.answer ? 'is-correct' : 'is-wrong';
      } else if (chosen) {
        stateClass = 'is-filled';
      }

      return (
        <button
          key={idx}
          type="button"
          className={`hsk-cloze-blank ${stateClass}`}
          onClick={() => jumpToQuestion(qNum)}
          title={`Đi tới câu ${qNum}`}
        >
          <span>{qNum}</span>
          {chosen && <span>· {chosenWord}</span>}
        </button>
      );
    });
  };

  // Current section & overall question counts for palette
  const visibleSectionQuestions = useMemo(
    () => getSectionQuestionNumbers(currentSection),
    [currentSection],
  );

  const allActiveQuestionNumbers = useMemo(
    () => activeSections.flatMap((sec) => getSectionQuestionNumbers(sec)),
    [activeSections],
  );

  const paletteQuestions = useMemo(() => {
    return visibleSectionQuestions.filter((qNum) => {
      const val = answers[qNum]?.trim() ?? '';
      const isAnswered = val.length > 0;
      const isFlagged = flagged.includes(qNum);
      if (paletteFilter === 'answered') return isAnswered;
      if (paletteFilter === 'unanswered') return !isAnswered;
      if (paletteFilter === 'flagged') return isFlagged;
      if (paletteFilter === 'wrong' && phase === 'review') {
        if (qNum <= 90) return val !== objectiveCorrectMap[qNum];
        if (qNum <= 98) return !isWritingOrderCorrect(val, writingOrderMap[qNum] ?? []);
        return false;
      }
      return true;
    });
  }, [
    answers,
    flagged,
    objectiveCorrectMap,
    paletteFilter,
    phase,
    visibleSectionQuestions,
    writingOrderMap,
  ]);

  const currentSectionAnsweredCount = useMemo(
    () => visibleSectionQuestions.filter((q) => (answers[q]?.trim() ?? '').length > 0).length,
    [answers, visibleSectionQuestions],
  );

  const totalAnsweredCount = useMemo(
    () => allActiveQuestionNumbers.filter((q) => (answers[q]?.trim() ?? '').length > 0).length,
    [allActiveQuestionNumbers, answers],
  );

  const currentSectionIdx = activeSections.indexOf(currentSection);
  const nextSectionKey = currentSectionIdx >= 0 ? activeSections[currentSectionIdx + 1] : undefined;

  // Audio controls
  const toggleAudioPlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsAudioPlaying(true);
      setListeningAudioStarted(true);
    } else {
      el.pause();
      setIsAudioPlaying(false);
    }
  };

  const seekAudioBy = (delta: number) => {
    const el = audioRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min(el.duration || 0, el.currentTime + delta));
    el.currentTime = next;
    setAudioCurrentTime(next);
  };

  const getQuestionReviewStatus = (qNum: number): 'correct' | 'wrong' | 'essay' | 'skipped' => {
    const val = answers[qNum]?.trim() ?? '';
    if (qNum === 99 || qNum === 100) return val ? 'essay' : 'skipped';
    if (!val) return 'skipped';
    if (qNum <= 90) return val === objectiveCorrectMap[qNum] ? 'correct' : 'wrong';
    return isWritingOrderCorrect(val, writingOrderMap[qNum] ?? []) ? 'correct' : 'wrong';
  };

  // ========================================================================
  // Exam library
  if (speaking && paper && modern && level >= 3) {
    return <HskSpeakingPaper summary={paper} onExit={() => { setSpeaking(false); window.scrollTo({ top: 0 }); }} />;
  }
  if (room) {
    return <Hsk14Room summary={room.summary} saved={room.saved} wrongOnly={room.wrongOnly} mode={selectedMode}
      timed={selectedMode === 'full' || timerEnabled} onSubmit={persistAttempt}
      onExit={() => { setRoom(null); window.scrollTo({ top: 0 }); }} />;
  }

  if (phase === 'lobby') {
    const total = catalog.length;
    const attempted = catalog.filter((item) => examStatsMap.has(item.id));
    const recent = attemptHistory.filter(a => catalog.some(item => item.id === a.examId));
    const mistakes = paper ? recent.filter(a => a.totalScore < a.maxScore &&
      examStatsMap.get(a.examId)?.latest.id === a.id) : [];
    const modes: ExamMode[] = ['full', ...sections.map(s => s.key)];
    const count = paper?.count ?? FULL_EXAM.questionCount;
    const passed = attempted.filter((item) => examStatsMap.get(item.id)?.everPassed).length;
    const progress = Math.round((attempted.length / total) * 100);
    const selectedStats = examStatsMap.get(selectedSummary.id);
    const filters: [ExamListFilter, string][] = [
      ['all', 'Tất cả'],
      ['unattempted', 'Chưa làm'],
      ['attempted', 'Đã làm'],
      ['passed', `Đạt (${passed})`],
      ['transcript', 'Có lời thoại'],
    ];

    return (
      <div className="hsk-library">
        <header className="hsk-library-head">
          <div>
            <p className="hsk-eyebrow">Phòng thi &nbsp;/&nbsp; HSK {modern ? '3.0' : '2.0'}</p>
            <h1>Kho đề thi HSK {level}</h1>
            <p>{total} đề có bài nghe gốc · {count} câu mỗi đề</p>
          </div>
          <div className="hsk-progress">
            <div>
              <strong>Đã làm {attempted.length}/{total} đề</strong>
              <span>{progress}%</span>
            </div>
            <progress aria-label="Tiến độ làm đề" value={attempted.length} max={total} />
          </div>
        </header>

        <div className="hsk-versions" role="group" aria-label="Phiên bản kỳ thi">
          <button type="button" aria-pressed={!modern} disabled={isLoadingExam}
            onClick={() => modern && pickCatalog(HSK14_BY_LEVEL[level - 1][0].id)}>HSK 2.0</button>
          <button type="button" aria-pressed={modern} disabled={isLoadingExam}
            onClick={() => !modern && pickCatalog(HSK30_BY_LEVEL[level === 5 ? 0 : level - 1][0].id)}>HSK 3.0</button>
        </div>
        <div className="hsk-levels" style={{ gridTemplateColumns: `repeat(${levels.length}, minmax(0, 1fr))` }}
          role="group" aria-label="Chọn cấp độ HSK">
          {levels.map((items, i) => (
            <button type="button" key={i} aria-pressed={level === i + 1} disabled={isLoadingExam}
              onClick={() => {
                if (level === i + 1) return;
                pickCatalog(items[0].id);
              }}>
              HSK {i + 1}<small>{items.length} đề</small>
            </button>
          ))}
        </div>
        <div className="hsk-library-grid">
          <section ref={catalogRef} className="hsk-catalog hsk-panel" aria-labelledby="hsk-catalog-title">
            <div className="hsk-catalog-tools">
              <div className="hsk-catalog-heading">
                <h2 id="hsk-catalog-title">Chọn đề thi</h2>
                <label className="hsk-search">
                  <Icon name="search" size={18} />
                  <input
                    type="search"
                    aria-label="Tìm theo số đề hoặc mã đề"
                    placeholder="Tìm đề"
                    value={examSearch}
                    onChange={(event) => setExamSearch(event.target.value)}
                  />
                </label>
              </div>
                <div className="hsk-filters" role="group" aria-label="Lọc đề thi">
                  {filters.filter(([key]) => !modern || key !== 'transcript').map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={examListFilter === key}
                    onClick={() => setExamListFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <span className="lx-sr-only" role="status">{filteredSummaries.length} đề phù hợp</span>
            {filteredSummaries.length === 0 ? (
              <div className="hsk-no-results">
                <p>Không có đề phù hợp với tìm kiếm và bộ lọc.</p>
                <button
                  type="button"
                  className="hsk-text-action"
                  onClick={() => {
                    setExamSearch('');
                    setExamListFilter('all');
                  }}
                >
                  Xem tất cả đề
                </button>
              </div>
            ) : (
              <>
                <div className="hsk-exam-row hsk-column-labels" aria-hidden="true">
                  <span>Đề thi</span>
                  <span>Cao nhất</span>
                  <span>Lời thoại</span>
                </div>
                {filteredSummaries.map((item) => {
                  const stats = examStatsMap.get(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="hsk-exam-row"
                      aria-pressed={item.id === selectedExamId}
                      disabled={isLoadingExam}
                      onClick={() => {
                        setSelectedExamId(item.id);
                        const ticket = ticketRef.current;
                        if (ticket && ticket.getBoundingClientRect().top < 64) {
                          ticket.scrollIntoView({ block: 'start' });
                        }
                      }}
                      onDoubleClick={() => void handleStartExam(item.id)}
                    >
                      <span className="hsk-exam-name">
                        <strong>Đề {String(item.index).padStart(2, '0')}</strong>
                        <small>{item.code}</small>
                      </span>
                      {stats ? (
                        <span className={stats.everPassed ? 'hsk-passed' : 'hsk-tried'}>
                          <span className="lx-sr-only">Cao nhất </span>
                          <strong>{stats.bestScore}</strong> / {stats.bestMax}
                        </span>
                      ) : (
                        <span>Chưa làm</span>
                      )}
                      <span className={item.hasTranscript ? 'hsk-passed' : undefined}>
                        {item.hasTranscript ? (
                          <><Icon name="check" size={14} /> Có<span className="lx-sr-only"> lời thoại</span></>
                        ) : (
                          <><span aria-hidden="true">—</span><span className="lx-sr-only">Không có lời thoại</span></>
                        )}
                      </span>
                      <span className="hsk-radio" aria-hidden="true" />
                    </button>
                  );
                })}
              </>
            )}
            {modern && <div className="hsk-version-note">
              <strong>HSK 3.0 · Cấp {level}</strong>
              <p>{sections.map(s => sectionNames[s.key] + ' ' + s.count + ' câu').join(' · ')}</p>
              {level >= 3 && <button type="button" className="hsk-btn hsk-btn-secondary" onClick={() => {
                setSpeaking(true);
                window.scrollTo({ top: 0 });
              }}>Luyện thi Nói · {level === 3 ? 15 : 5} câu</button>}
            </div>}
          </section>

          <div className="hsk-library-side">
            <section className="hsk-ticket hsk-panel" ref={ticketRef} aria-labelledby="hsk-ticket-title">
              <header className="hsk-ticket-cover" aria-live="polite">
                <p className="hsk-eyebrow">Phiếu dự thi</p>
                <h2 id="hsk-ticket-title">Đề {String(selectedSummary.index).padStart(2, '0')}</h2>
                <span lang="zh-CN">汉语水平考试</span>
                <strong>{selectedSummary.code}</strong>
              </header>
              <div className="hsk-ticket-body">
                <div className="hsk-ticket-heading">
                  <h3>Chế độ làm bài</h3>
                  <button
                    type="button"
                    className="hsk-text-action"
                    onClick={() => catalogRef.current?.scrollIntoView({ block: 'start' })}
                  >
                    Đổi đề
                  </button>
                </div>
                <div className="hsk-mode-options" role="group" aria-label="Chế độ làm bài">
                  {modes.map((mode) => {
                    const questionCount = mode === 'full' ? count : sections.find(s => s.key === mode)?.count;
                    return (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={selectedMode === mode}
                        disabled={isLoadingExam}
                        onClick={() => setSelectedMode(mode)}
                      >
                        <span className="hsk-radio" aria-hidden="true" />
                        {MODE_NAMES[mode]}
                        <small>{questionCount} câu · {modeMinutes(mode)} phút</small>
                      </button>
                    );
                  })}
                </div>
                {selectedMode !== 'full' && (
                  <label className="hsk-countdown">
                    <input
                      type="checkbox"
                      checked={timerEnabled}
                      disabled={isLoadingExam}
                      onChange={(event) => setTimerEnabled(event.target.checked)}
                    />
                    Đếm ngược {modeMinutes(selectedMode)} phút
                  </label>
                )}
                <button
                  type="button"
                  className="hsk-start"
                  disabled={isLoadingExam}
                  aria-describedby="hsk-ticket-title"
                  aria-busy={isLoadingExam}
                  onClick={() => void handleStartExam()}
                >
                  {isLoadingExam
                    ? `Đang tải đề ${selectedSummary.code}…`
                    : selectedMode === 'full' ? 'Bắt đầu thi' : `Bắt đầu luyện ${MODE_NAMES[selectedMode].toLowerCase()}`}
                  <Icon name="arrow-right" size={19} />
                </button>
                {selectedStats && (
                  <button
                    type="button"
                    className="hsk-text-action"
                    disabled={isLoadingExam}
                    onClick={() => void handleOpenSavedAttempt(selectedStats.latest)}
                  >
                    Xem lại lần gần nhất
                  </button>
                )}
              </div>
            </section>

            <div className="hsk-library-info">
              <details className="hsk-panel">
                <summary>Chi tiết đề và quy chế <Icon name="chevron-down" size={17} /></summary>
                <div className="hsk-rule-info">
                  <strong>{selectedSummary.title}</strong>
                  {'q99TopicHintVi' in selectedSummary && <p lang="zh-CN">{selectedSummary.q99TopicHintVi}</p>}
                  <ul>
                    <li>Nhấn đúp vào một đề để bắt đầu ngay với chế độ đã chọn.</li>
                    <li>Thi đủ đề gồm {sections.map(s => `${sectionNames[s.key]} ${s.minutes} phút`).join(', ')}. Hết giờ, hệ thống tự chuyển phần hoặc nộp bài.</li>
                    {(level === 4 || (modern && level === 3)) && <li>Các bài viết mở đủ điều kiện được tự chấm sau khi nộp bài.</li>}
                    <li>Khi luyện từng phần, bạn có thể tắt đếm ngược để luyện tự do.</li>
                    <li>Đánh dấu câu cần xem lại hoặc bôi đen chữ Hán để lưu và tra sau khi nộp bài.</li>
                  </ul>
                </div>
              </details>
              {mistakes.length > 0 && (
                <details className="hsk-panel">
                  <summary>Sổ câu sai · {mistakes.length} đề <Icon name="chevron-down" size={17} /></summary>
                  <p className="hsk-rule-info">Câu sai và câu bỏ trống ở lần làm gần nhất của mỗi đề.</p>
                  {mistakes.map(item => (
                    <div key={item.id} className="hsk-history-row">
                      <strong>{item.examCode} · {MODE_NAMES[item.mode]}</strong>
                      <button type="button" className="hsk-text-action" disabled={isLoadingExam}
                        onClick={() => void handleOpenSavedAttempt(item, true)}>Ôn câu sai</button>
                    </div>
                  ))}
                </details>
              )}
              {recent.length > 0 && (
                <details className="hsk-panel">
                  <summary>Lịch sử gần đây <Icon name="chevron-down" size={17} /></summary>
                  {recent.slice(0, 5).map((item) => (
                    <div key={item.id} className="hsk-history-row">
                      <div>
                        <strong>{item.examCode} · {item.mode === 'full' ? `Thi đủ đề (${count} câu)` : MODE_NAMES[item.mode]}</strong>
                        <p>{item.totalScore}/{item.maxScore} · {item.passed ? 'Đạt' : 'Chưa đạt'}</p>
                        <p>{new Date(item.submittedAt).toLocaleDateString('vi-VN')} · {item.highlights.length} từ đã lưu</p>
                      </div>
                      <button
                        type="button"
                        className="hsk-text-action"
                        disabled={isLoadingExam}
                        onClick={() => void handleOpenSavedAttempt(item)}
                      >
                        Xem lại
                      </button>
                    </div>
                  ))}
                </details>
              )}
              <p className="hsk-sync-note">
                {isAccountSynced ? 'Đã đồng bộ theo tài khoản' : 'Lưu trên thiết bị này. Đăng nhập để đồng bộ.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Loading fallback while switching exam chunk
  if (!loadedExam || isLoadingExam || !gradeReport) {
    return (
      <div className="hsk-wrap">
        <div className="hsk-loading-box">Đang tải bộ đề {selectedSummary.shortTitle}...</div>
      </div>
    );
  }

  const exam = loadedExam;

  // ========================================================================
  // TAKING & REVIEW ROOM VIEW
  // ========================================================================
  const timerStateClass =
    phase === 'taking' && timerEnabled
      ? remainingSec <= 60
        ? 'is-danger'
        : remainingSec <= 300
          ? 'is-warning'
          : ''
      : '';

  const currentMeta = HSK5_SECTION_META[currentSection];

  return (
    <div className="hsk-wrap" data-disable-floating-lookup="true">
      <PracticeHeader
        eyebrow={phase === 'review' ? 'Xem lại bài thi' : 'Phòng thi HSK 5'}
        title={selectedSummary.shortTitle}
        titleHanzi="汉语水平考试"
      />
      {notebookWord && userReady && (
        <ExamNotebookDialog key={user?.sessionId} word={notebookWord} session={user?.sessionId}
          onClose={() => setNotebookWord('')} />
      )}
      {/* Floating Selection Highlight Popover */}
      {selectionPop && (
        <div
          className={`hsk-selection-pop${selectionPop.placement === 'below' ? ' is-below' : ''}`}
          style={{ left: selectionPop.x, top: selectionPop.y }}
          role="dialog"
          aria-label="Highlight từ vựng"
        >
          <button
            type="button"
            className="hsk-sel-hl-btn"
            onClick={() => {
              addHighlightWord(selectionPop.word, selectionPop.questionNumber);
              window.getSelection()?.removeAllRanges();
              setSelectionPop(null);
            }}
          >
            🖍 Highlight &ldquo;{selectionPop.word}&rdquo;
          </button>
          <button
            type="button"
            className="hsk-sel-lookup-btn"
            onClick={() => {
              openQuickDictionaryLookup(selectionPop.word);
              window.getSelection()?.removeAllRanges();
              setSelectionPop(null);
            }}
          >
            🔍 Tra từ
          </button>
          <button type="button" className="hsk-sel-notebook-btn" onClick={() => {
            addHighlightWord(selectionPop.word, selectionPop.questionNumber);
            setNotebookWord(selectionPop.word);
            window.getSelection()?.removeAllRanges();
            setSelectionPop(null);
          }}>
            Thêm vào sổ tay
          </button>
        </div>
      )}

      {/* Sticky Top Exam Header */}
      <div className="hsk-topbar">
        <div className="hsk-topbar-left">
          <button
            type="button"
            className="hsk-btn hsk-btn-secondary hsk-btn-sm"
            onClick={handleBackToLobby}
          >
            <Icon name="arrow-left" size={14} />
            Kho đề thi
          </button>

          <select
            className="hsk-quick-select"
            value={exam.id}
            onChange={(e) => handleQuickSwitchExamInRoom(e.target.value)}
            aria-label="Chuyển nhanh giữa các đề HSK 5"
          >
            {HSK5_EXAM_SUMMARIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.shortTitle}
              </option>
            ))}
          </select>

          <div className="hsk-stepper" role="tablist" aria-label="Các phần thi">
            {activeSections.map((secKey) => {
              const meta = HSK5_SECTION_META[secKey];
              const isActive = secKey === currentSection;
              const isDone = completedSections.includes(secKey) && !isActive;
              const canClick = phase === 'review';
              return (
                <button
                  key={secKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  disabled={!canClick}
                  className={`hsk-step-pill ${isActive ? 'is-active' : isDone ? 'is-done' : ''}`}
                  onClick={() => {
                    if (canClick) {
                      setCurrentSection(secKey);
                      setPaletteFilter('all');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                >
                  <span>
                    {meta.order}. {meta.hanzi} ({exam.sectionDurationsSec[secKey] / 60}p)
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hsk-topbar-right">
          {phase === 'taking' ? (
            <>
              <div
                className={`hsk-timer-pill ${isWaitingForListeningAudio ? 'is-waiting' : timerStateClass}`}
                title={
                  isWaitingForListeningAudio
                    ? 'Bấm Phát Audio ở phần Nghe để bắt đầu tính giờ làm bài'
                    : timerEnabled
                      ? 'Thời gian còn lại của phần hiện tại — hết giờ tự động chuyển phần'
                      : 'Thời gian đã làm (chế độ luyện tự do)'
                }
              >
                <Icon name="clock" size={16} />
                <span>
                  {isWaitingForListeningAudio
                    ? `⏸ ${timerEnabled ? formatCountdown(remainingSec) : '00:00'} · Chờ phát Audio`
                    : timerEnabled
                      ? formatCountdown(remainingSec)
                      : formatCountdown(elapsedSec)}
                </span>
              </div>

              {nextSectionKey && (
                <button
                  type="button"
                  className="hsk-btn hsk-btn-amber hsk-btn-sm"
                  onClick={() => setShowNextSectionModal(true)}
                >
                  Qua phần {HSK5_SECTION_META[nextSectionKey].hanzi}
                  <Icon name="arrow-right" size={14} />
                </button>
              )}

              <button
                type="button"
                className="hsk-btn hsk-btn-primary hsk-btn-sm"
                onClick={() => setShowSubmitModal(true)}
              >
                <Icon name="check" size={15} />
                Nộp bài ({totalAnsweredCount}/{allActiveQuestionNumbers.length})
              </button>
            </>
          ) : (
            <>
              <span className={`hsk-pass-pill ${gradeReport.passed ? 'is-pass' : 'is-fail'}`}>
                {gradeReport.totalScore}/{gradeReport.maxScore} điểm ·{' '}
                {gradeReport.passed ? 'ĐẠT' : 'CHƯA ĐẠT'}
              </span>
              <button
                type="button"
                className="hsk-btn hsk-btn-primary hsk-btn-sm"
                onClick={() => void handleStartExam(exam.id, selectedMode)}
              >
                <Icon name="rotate" size={14} />
                Làm lại đề này
              </button>
            </>
          )}
        </div>
      </div>

      {/* Auto-switch / submit notification toast */}
      {toastMessage && (
        <div className="hsk-toast" role="status">
          <span>{toastMessage}</span>
          <button
            type="button"
            className="hsk-hl-icon-btn"
            onClick={() => setToastMessage(null)}
            aria-label="Đóng thông báo"
          >
            ✕
          </button>
        </div>
      )}

      {/* Post-Submit Official Score Report & Highlight Lookup Hub */}
      {phase === 'review' && (
        <div className="hsk-result-card">
          <div className="hsk-result-top">
            <div>
              <p className="lx-eyebrow" style={{ margin: '0 0 4px' }}>
                KẾT QUẢ CHẤM ĐIỂM · {exam.code} · {getModeLabel(selectedMode)}
              </p>
              <div className="hsk-score-big">
                <span className="hsk-score-num">{gradeReport.totalScore}</span>
                <span className="hsk-score-max">/ {gradeReport.maxScore} điểm</span>
                <span className={`hsk-pass-pill ${gradeReport.passed ? 'is-pass' : 'is-fail'}`}>
                  {gradeReport.passed ? '✓ ĐẠT CHUẨN HSK 5' : 'Chưa đạt (cần ≥ 60%)'}
                </span>
              </div>
            </div>
            <div style={{ fontSize: 13, color: 'var(--lx-muted, #64748b)', textAlign: 'right' }}>
              <div>
                Đã trả lời: <strong>{gradeReport.answeredCount}</strong>/
                {gradeReport.totalActiveQuestions} câu
              </div>
              <div>
                Thời gian làm bài: <strong>{formatCountdown(elapsedSec)}</strong>
              </div>
              <div>
                Câu lưu ý: <strong>{flagged.length}</strong> · Từ highlight:{' '}
                <strong>{highlights.length}</strong>
              </div>
            </div>
          </div>

          <div className="hsk-score-grid">
            {activeSections.includes('listening') && (
              <div className="hsk-score-box">
                <span className="hsk-score-box-label">Phần 1 · Nghe hiểu (听力)</span>
                <span className="hsk-score-box-val">{gradeReport.listeningScore} / 100</span>
                <span className="hsk-score-box-sub">
                  Đúng {gradeReport.listeningCorrect}/{gradeReport.listeningTotal} câu
                </span>
              </div>
            )}
            {activeSections.includes('reading') && (
              <div className="hsk-score-box">
                <span className="hsk-score-box-label">Phần 2 · Đọc hiểu (阅读)</span>
                <span className="hsk-score-box-val">{gradeReport.readingScore} / 100</span>
                <span className="hsk-score-box-sub">
                  Đúng {gradeReport.readingCorrect}/{gradeReport.readingTotal} câu
                </span>
              </div>
            )}
            {activeSections.includes('writing') && (
              <div className="hsk-score-box">
                <span className="hsk-score-box-label">Phần 3 · Viết (书写 · ước tính)</span>
                <span className="hsk-score-box-val">{gradeReport.writingScore} / 100</span>
                <span className="hsk-score-box-sub">
                  Sắp xếp câu: {gradeReport.writingOrderCorrect}/8 · Câu 99:{' '}
                  {gradeReport.q99UsedKeywords.length}/5 từ ({gradeReport.q99CharCount} chữ) · Câu 100:{' '}
                  {gradeReport.q100CharCount} chữ
                </span>
              </div>
            )}
          </div>

          {highlights.length > 0 && (
            <div className="hsk-hl-review-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <strong style={{ fontSize: 14, color: '#78350f' }}>
                  🖍 Tra cứu nhanh {highlights.length} từ vựng bạn đã highlight trong bài:
                </strong>
                <span style={{ fontSize: 12.5, color: '#92400e' }}>
                  Nhấn vào bất kỳ từ nào để mở từ điển Trung–Việt + phát âm ngay trên trang
                </span>
              </div>
              <div className="hsk-hl-chip-wrap">
                {highlights.map((item) => (
                  <button
                    key={item.word}
                    type="button"
                    className="hsk-hl-review-chip"
                    onClick={() => openQuickDictionaryLookup(item.word)}
                  >
                    <span lang="zh-CN">{item.word}</span>
                    {item.questionNumber && (
                      <span style={{ fontSize: 11, opacity: 0.75 }}>#{item.questionNumber}</span>
                    )}
                    <span style={{ fontSize: 12 }}>🔍</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main 2-column Exam Workspace */}
      <div className="hsk-workspace">
        {/* LEFT: Active Section Paper */}
        <div
          ref={paperRef}
          className="hsk-paper"
          onMouseUp={handlePaperTextSelection}
          onTouchEnd={handlePaperTextSelection}
        >
          {/* Section Banner */}
          <div className="hsk-section-banner">
            <div>
              <h2>
                {currentMeta.titleVi}{' '}
                <span lang="zh-CN" style={{ opacity: 0.9, marginLeft: 6 }}>
                  {currentMeta.hanzi}
                </span>
              </h2>
              <p>{currentMeta.descriptionVi}</p>
            </div>
            <div style={{ textAlign: 'right', fontSize: 13 }}>
              <div>
                <strong>
                  {currentSectionAnsweredCount}/{visibleSectionQuestions.length}
                </strong>{' '}
                câu đã làm trong phần này
              </div>
              {phase === 'taking' && timerEnabled && nextSectionKey && (
                <div style={{ opacity: 0.85, fontSize: 12 }}>
                  Hết giờ sẽ tự động chuyển sang {HSK5_SECTION_META[nextSectionKey].titleVi}
                </div>
              )}
            </div>
          </div>

          {/* Highlight instruction tip */}
          <div className="hsk-tip-strip">
            <span>
              💡 <strong>Mẹo Highlight từ vựng:</strong> Bôi đen bất kỳ chữ Hán nào trong đề để đánh dấu
              lưu lại;{' '}
              {phase === 'review'
                ? 'nhấn trực tiếp vào chữ được tô vàng để tra từ điển ngay.'
                : 'sau khi nộp bài bạn có thể tra từ điển từng từ chỉ với 1 chạm.'}
            </span>
          </div>

          {/* ===================== SECTION 1: LISTENING ===================== */}
          {currentSection === 'listening' && (
            <>
              <div className="hsk-audio-dock">
                <audio
                  key={exam.audioUrl}
                  ref={audioRef}
                  src={exam.audioUrl}
                  preload="metadata"
                  onPlay={() => {
                    setIsAudioPlaying(true);
                    setListeningAudioStarted(true);
                  }}
                  onPause={() => setIsAudioPlaying(false)}
                  onTimeUpdate={(e) => setAudioCurrentTime(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration)}
                  onEnded={() => setIsAudioPlaying(false)}
                />
                {isWaitingForListeningAudio && (
                  <div className="hsk-audio-wait-banner" role="status">
                    <span>⏱</span>
                    <span>
                      Đồng hồ phần Nghe chưa chạy — hãy bấm <strong>&ldquo;Phát Audio&rdquo;</strong> khi bạn sẵn sàng để bắt đầu tính giờ làm bài!
                    </span>
                  </div>
                )}
                <div className="hsk-audio-top">
                  <div className="hsk-audio-title">
                    <Icon name="headphones" size={18} />
                    <span>File nghe chuẩn Hanban · {exam.code}.mp3</span>
                  </div>
                  <div className="hsk-audio-controls">
                    <button
                      type="button"
                      className="hsk-btn hsk-btn-primary hsk-btn-sm"
                      onClick={toggleAudioPlay}
                    >
                      <Icon name={isAudioPlaying ? 'stop' : 'play'} size={14} />
                      {isAudioPlaying ? 'Tạm dừng' : 'Phát Audio'}
                    </button>
                    <button
                      type="button"
                      className="hsk-btn hsk-btn-secondary hsk-btn-sm"
                      onClick={() => seekAudioBy(-10)}
                    >
                      -10s
                    </button>
                    <button
                      type="button"
                      className="hsk-btn hsk-btn-secondary hsk-btn-sm"
                      onClick={() => seekAudioBy(10)}
                    >
                      +10s
                    </button>
                    {PLAYBACK_RATES.map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        className={`hsk-filter-pill ${audioRate === rate ? 'is-active' : ''}`}
                        onClick={() => setAudioRate(rate)}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>
                <div className="hsk-audio-scrubber">
                  <input
                    type="range"
                    min={0}
                    max={audioDuration || 100}
                    step={0.5}
                    value={audioCurrentTime}
                    onChange={(e) => {
                      const nextTime = Number(e.target.value);
                      if (audioRef.current) audioRef.current.currentTime = nextTime;
                      setAudioCurrentTime(nextTime);
                    }}
                    aria-label="Thanh tua audio phần nghe"
                  />
                  <span className="hsk-audio-time">
                    {formatAudioTime(audioCurrentTime)} / {formatAudioTime(audioDuration)}
                  </span>
                </div>
              </div>

              {exam.listening.groups.map((group) => {
                const sharedSpeechText = group.sharedTranscript?.join(' ') ?? '';
                return (
                  <div key={group.id} className="hsk-group-card">
                    <div className="hsk-group-header">
                      <span className="hsk-group-badge">{group.rangeLabel}</span>
                      <span style={{ fontSize: 12.5, color: 'var(--lx-muted, #64748b)' }}>
                        Chọn 1 đáp án đúng (A / B / C / D)
                      </span>
                    </div>

                    {phase === 'review' && group.sharedTranscript && group.sharedTranscript.length > 0 && (
                      <div className="hsk-transcript-box">
                        <div className="hsk-transcript-head">
                          <span>📜 Lời thoại chung ({group.rangeLabel}) · 听力材料</span>
                          <button
                            type="button"
                            className="hsk-btn hsk-btn-secondary hsk-btn-sm"
                            onClick={() => {
                              const speechKey = `group-${group.id}`;
                              if (speakingKey === speechKey) {
                                stopSpeech();
                              } else {
                                speak(sharedSpeechText, { key: speechKey, rate: 0.92 });
                              }
                            }}
                          >
                            <Icon name={speakingKey === `group-${group.id}` ? 'stop' : 'volume'} size={13} />
                            {speakingKey === `group-${group.id}` ? 'Dừng đọc' : 'Nghe đoạn thoại này'}
                          </button>
                        </div>
                        {group.sharedTranscript.map((line, i) => (
                          <p key={i} className="hsk-transcript-line" lang="zh-CN">
                            {renderRichText(line)}
                          </p>
                        ))}
                      </div>
                    )}

                    {group.questions.map((q) => {
                      const chosen = answers[q.number] as ChoiceLetter | undefined;
                      const isFlagged = flagged.includes(q.number);
                      const isCorrect = phase === 'review' && chosen === q.answer;
                      const isWrong = phase === 'review' && chosen !== q.answer;
                      const hasTranscriptContent =
                        (q.transcript && q.transcript.length > 0) ||
                        !q.questionPrompt.includes('không kèm lời thoại');
                      const singleSpeechText = q.transcript
                        ? `${q.transcript.join(' ')} ${q.questionPrompt}`
                        : q.questionPrompt;

                      return (
                        <div
                          key={q.number}
                          id={`hsk-q-${q.number}`}
                          data-question-number={q.number}
                          className={`hsk-q-card ${chosen ? 'is-answered' : ''} ${
                            isFlagged ? 'is-flagged' : ''
                          } ${isCorrect ? 'is-review-correct' : ''} ${
                            isWrong ? 'is-review-wrong' : ''
                          } ${focusedQuestion === q.number ? 'is-focused' : ''}`}
                        >
                          <div className="hsk-q-head">
                            <div className="hsk-q-num-group">
                              <span className="hsk-q-num">Câu {q.number}</span>
                              {phase === 'taking' && chosen && (
                                <span className="hsk-status-tag is-done">Đã chọn {chosen}</span>
                              )}
                              {phase === 'review' && (
                                <span
                                  className={`hsk-status-tag ${
                                    isCorrect ? 'is-correct' : chosen ? 'is-wrong' : 'is-skipped'
                                  }`}
                                >
                                  {isCorrect
                                    ? `✓ Đúng (${q.answer})`
                                    : chosen
                                      ? `✕ Bạn chọn ${chosen} · Đáp án đúng: ${q.answer}`
                                      : `Chưa làm · Đáp án đúng: ${q.answer}`}
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              className={`hsk-flag-btn ${isFlagged ? 'is-active' : ''}`}
                              onClick={() => toggleFlag(q.number)}
                            >
                              {isFlagged ? '🚩 Đã lưu ý' : '⚑ Lưu ý'}
                            </button>
                          </div>

                          <div className="hsk-options-grid">
                            {CHOICE_LETTERS.map((letter) => {
                              const isSelected = chosen === letter;
                              let optClass = '';
                              if (phase === 'review') {
                                if (letter === q.answer) optClass = 'is-correct';
                                else if (isSelected && letter !== q.answer) optClass = 'is-wrong';
                              } else if (isSelected) {
                                optClass = 'is-selected';
                              }
                              return (
                                <button
                                  key={letter}
                                  type="button"
                                  disabled={phase !== 'taking'}
                                  className={`hsk-option-btn ${optClass}`}
                                  onClick={() => handleSelectChoice(q.number, letter)}
                                >
                                  <span className="hsk-option-letter">{letter}</span>
                                  <span lang="zh-CN">{renderRichText(q.options[letter])}</span>
                                </button>
                              );
                            })}
                          </div>

                          {phase === 'review' && hasTranscriptContent && (
                            <div className="hsk-transcript-box">
                              <div className="hsk-transcript-head">
                                <span>🎧 Lời thoại & câu hỏi câu {q.number}</span>
                                <button
                                  type="button"
                                  className="hsk-btn hsk-btn-secondary hsk-btn-sm"
                                  onClick={() => {
                                    const speechKey = `q-${q.number}`;
                                    if (speakingKey === speechKey) {
                                      stopSpeech();
                                    } else {
                                      speak(singleSpeechText, { key: speechKey, rate: 0.92 });
                                    }
                                  }}
                                >
                                  <Icon
                                    name={speakingKey === `q-${q.number}` ? 'stop' : 'volume'}
                                    size={13}
                                  />
                                  {speakingKey === `q-${q.number}` ? 'Dừng' : 'Nghe lại câu này'}
                                </button>
                              </div>
                              {q.transcript?.map((line, i) => (
                                <p key={i} className="hsk-transcript-line" lang="zh-CN">
                                  {renderRichText(line)}
                                </p>
                              ))}
                              <p
                                className="hsk-transcript-line"
                                lang="zh-CN"
                                style={{ fontWeight: 700, color: 'var(--lx-forest, #1f4334)' }}
                              >
                                {renderRichText(q.questionPrompt)}
                              </p>
                            </div>
                          )}
                          {phase === 'review' && q.explanationVi && (
                            <div
                              className="hsk-sample-box"
                              style={{ marginTop: 10, borderLeft: '3px solid var(--lx-forest, #1f4334)' }}
                            >
                              <span className="hsk-sample-label">Giải thích vì sao chọn {q.answer}:</span>
                              <p style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.65 }}>{q.explanationVi}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </>
          )}

          {/* ===================== SECTION 2: READING ===================== */}
          {currentSection === 'reading' && (
            <>
              {/* Part 1: Cloze 46-60 */}
              <div className="hsk-group-card">
                <div className="hsk-group-header">
                  <span className="hsk-group-badge">Đọc phần 1 · Câu 46–60 (Điền từ vào chỗ trống)</span>
                </div>
                {exam.reading.part1Cloze.map((group) => (
                  <div
                    key={group.id}
                    style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                    data-question-number={group.questions[0]?.number}
                  >
                    <div style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--lx-forest)' }}>
                      Đoạn văn {group.rangeLabel}
                    </div>
                    <div className="hsk-passage-box" lang="zh-CN">
                      {group.paragraphs.map((p, idx) => (
                        <p key={idx}>{renderClozeParagraph(p, group.questions)}</p>
                      ))}
                    </div>

                    {group.questions.map((q) => {
                      const chosen = answers[q.number] as ChoiceLetter | undefined;
                      const isFlagged = flagged.includes(q.number);
                      const isCorrect = phase === 'review' && chosen === q.answer;
                      const isWrong = phase === 'review' && chosen !== q.answer;
                      return (
                        <div
                          key={q.number}
                          id={`hsk-q-${q.number}`}
                          data-question-number={q.number}
                          className={`hsk-q-card ${chosen ? 'is-answered' : ''} ${
                            isFlagged ? 'is-flagged' : ''
                          } ${isCorrect ? 'is-review-correct' : ''} ${
                            isWrong ? 'is-review-wrong' : ''
                          } ${focusedQuestion === q.number ? 'is-focused' : ''}`}
                        >
                          <div className="hsk-q-head">
                            <div className="hsk-q-num-group">
                              <span className="hsk-q-num">Câu {q.number}</span>
                              {phase === 'taking' && chosen && (
                                <span className="hsk-status-tag is-done">Đã chọn {chosen}</span>
                              )}
                              {phase === 'review' && (
                                <span
                                  className={`hsk-status-tag ${
                                    isCorrect ? 'is-correct' : chosen ? 'is-wrong' : 'is-skipped'
                                  }`}
                                >
                                  {isCorrect
                                    ? `✓ Đúng (${q.answer})`
                                    : chosen
                                      ? `✕ Bạn chọn ${chosen} · Đáp án đúng: ${q.answer}`
                                      : `Chưa làm · Đáp án đúng: ${q.answer}`}
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              className={`hsk-flag-btn ${isFlagged ? 'is-active' : ''}`}
                              onClick={() => toggleFlag(q.number)}
                            >
                              {isFlagged ? '🚩 Đã lưu ý' : '⚑ Lưu ý'}
                            </button>
                          </div>

                          <div className="hsk-options-grid">
                            {CHOICE_LETTERS.map((letter) => {
                              const isSelected = chosen === letter;
                              let optClass = '';
                              if (phase === 'review') {
                                if (letter === q.answer) optClass = 'is-correct';
                                else if (isSelected && letter !== q.answer) optClass = 'is-wrong';
                              } else if (isSelected) {
                                optClass = 'is-selected';
                              }
                              return (
                                <button
                                  key={letter}
                                  type="button"
                                  disabled={phase !== 'taking'}
                                  className={`hsk-option-btn ${optClass}`}
                                  onClick={() => handleSelectChoice(q.number, letter)}
                                >
                                  <span className="hsk-option-letter">{letter}</span>
                                  <span lang="zh-CN">{renderRichText(q.options[letter])}</span>
                                </button>
                              );
                            })}
                          </div>
                          {phase === 'review' && q.explanationVi && (
                            <div
                              className="hsk-sample-box"
                              style={{ marginTop: 10, borderLeft: '3px solid var(--lx-forest, #1f4334)' }}
                            >
                              <span className="hsk-sample-label">Giải thích vì sao chọn {q.answer}:</span>
                              <p style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.65 }}>{q.explanationVi}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Part 2: Single paragraph matching 61-70 */}
              <div className="hsk-group-card">
                <div className="hsk-group-header">
                  <span className="hsk-group-badge">
                    Đọc phần 2 · Câu 61–70 (Chọn câu phù hợp với nội dung đoạn văn)
                  </span>
                </div>
                {exam.reading.part2Single.map((q) => {
                  const chosen = answers[q.number] as ChoiceLetter | undefined;
                  const isFlagged = flagged.includes(q.number);
                  const isCorrect = phase === 'review' && chosen === q.answer;
                  const isWrong = phase === 'review' && chosen !== q.answer;
                  return (
                    <div
                      key={q.number}
                      id={`hsk-q-${q.number}`}
                      data-question-number={q.number}
                      className={`hsk-q-card ${chosen ? 'is-answered' : ''} ${
                        isFlagged ? 'is-flagged' : ''
                      } ${isCorrect ? 'is-review-correct' : ''} ${
                        isWrong ? 'is-review-wrong' : ''
                      } ${focusedQuestion === q.number ? 'is-focused' : ''}`}
                    >
                      <div className="hsk-q-head">
                        <div className="hsk-q-num-group">
                          <span className="hsk-q-num">Câu {q.number}</span>
                          {phase === 'taking' && chosen && (
                            <span className="hsk-status-tag is-done">Đã chọn {chosen}</span>
                          )}
                          {phase === 'review' && (
                            <span
                              className={`hsk-status-tag ${
                                isCorrect ? 'is-correct' : chosen ? 'is-wrong' : 'is-skipped'
                              }`}
                            >
                              {isCorrect
                                ? `✓ Đúng (${q.answer})`
                                : chosen
                                  ? `✕ Bạn chọn ${chosen} · Đáp án đúng: ${q.answer}`
                                  : `Chưa làm · Đáp án đúng: ${q.answer}`}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          className={`hsk-flag-btn ${isFlagged ? 'is-active' : ''}`}
                          onClick={() => toggleFlag(q.number)}
                        >
                          {isFlagged ? '🚩 Đã lưu ý' : '⚑ Lưu ý'}
                        </button>
                      </div>

                      <div className="hsk-passage-box" lang="zh-CN">
                        <p style={{ textIndent: 0 }}>{renderRichText(q.passage)}</p>
                      </div>

                      <div className="hsk-options-grid">
                        {CHOICE_LETTERS.map((letter) => {
                          const isSelected = chosen === letter;
                          let optClass = '';
                          if (phase === 'review') {
                            if (letter === q.answer) optClass = 'is-correct';
                            else if (isSelected && letter !== q.answer) optClass = 'is-wrong';
                          } else if (isSelected) {
                            optClass = 'is-selected';
                          }
                          return (
                            <button
                              key={letter}
                              type="button"
                              disabled={phase !== 'taking'}
                              className={`hsk-option-btn ${optClass}`}
                              onClick={() => handleSelectChoice(q.number, letter)}
                            >
                              <span className="hsk-option-letter">{letter}</span>
                              <span lang="zh-CN">{renderRichText(q.options[letter])}</span>
                            </button>
                          );
                        })}
                      </div>
                      {phase === 'review' && q.explanationVi && (
                        <div
                          className="hsk-sample-box"
                          style={{ marginTop: 10, borderLeft: '3px solid var(--lx-forest, #1f4334)' }}
                        >
                          <span className="hsk-sample-label">Giải thích vì sao chọn {q.answer}:</span>
                          <p style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.65 }}>{q.explanationVi}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Part 3: Long reading passages 71-90 */}
              {exam.reading.part3Passages.map((group) => (
                <div
                  key={group.id}
                  className="hsk-group-card"
                  data-question-number={group.questions[0]?.number}
                >
                  <div className="hsk-group-header">
                    <span className="hsk-group-badge">Đọc phần 3 · {group.rangeLabel}</span>
                    <span style={{ fontSize: 12.5, color: 'var(--lx-muted, #64748b)' }}>
                      Đọc kỹ bài văn và trả lời các câu hỏi bên dưới
                    </span>
                  </div>

                  <div className="hsk-passage-box" lang="zh-CN">
                    {group.paragraphs.map((p, idx) => (
                      <p key={idx}>{renderRichText(p)}</p>
                    ))}
                  </div>

                  {group.questions.map((q) => {
                    const chosen = answers[q.number] as ChoiceLetter | undefined;
                    const isFlagged = flagged.includes(q.number);
                    const isCorrect = phase === 'review' && chosen === q.answer;
                    const isWrong = phase === 'review' && chosen !== q.answer;
                    return (
                      <div
                        key={q.number}
                        id={`hsk-q-${q.number}`}
                        data-question-number={q.number}
                        className={`hsk-q-card ${chosen ? 'is-answered' : ''} ${
                          isFlagged ? 'is-flagged' : ''
                        } ${isCorrect ? 'is-review-correct' : ''} ${
                          isWrong ? 'is-review-wrong' : ''
                        } ${focusedQuestion === q.number ? 'is-focused' : ''}`}
                      >
                        <div className="hsk-q-head">
                          <div className="hsk-q-num-group">
                            <span className="hsk-q-num">Câu {q.number}</span>
                            {phase === 'taking' && chosen && (
                              <span className="hsk-status-tag is-done">Đã chọn {chosen}</span>
                            )}
                            {phase === 'review' && (
                              <span
                                className={`hsk-status-tag ${
                                  isCorrect ? 'is-correct' : chosen ? 'is-wrong' : 'is-skipped'
                                }`}
                              >
                                {isCorrect
                                  ? `✓ Đúng (${q.answer})`
                                  : chosen
                                    ? `✕ Bạn chọn ${chosen} · Đáp án đúng: ${q.answer}`
                                    : `Chưa làm · Đáp án đúng: ${q.answer}`}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            className={`hsk-flag-btn ${isFlagged ? 'is-active' : ''}`}
                            onClick={() => toggleFlag(q.number)}
                          >
                            {isFlagged ? '🚩 Đã lưu ý' : '⚑ Lưu ý'}
                          </button>
                        </div>

                        <p className="hsk-q-prompt" lang="zh-CN">
                          {renderRichText(q.prompt)}
                        </p>

                        <div className="hsk-options-grid">
                          {CHOICE_LETTERS.map((letter) => {
                            const isSelected = chosen === letter;
                            let optClass = '';
                            if (phase === 'review') {
                              if (letter === q.answer) optClass = 'is-correct';
                              else if (isSelected && letter !== q.answer) optClass = 'is-wrong';
                            } else if (isSelected) {
                              optClass = 'is-selected';
                            }
                            return (
                              <button
                                key={letter}
                                type="button"
                                disabled={phase !== 'taking'}
                                className={`hsk-option-btn ${optClass}`}
                                onClick={() => handleSelectChoice(q.number, letter)}
                              >
                                <span className="hsk-option-letter">{letter}</span>
                                <span lang="zh-CN">{renderRichText(q.options[letter])}</span>
                              </button>
                            );
                          })}
                        </div>
                        {phase === 'review' && q.explanationVi && (
                          <div
                            className="hsk-sample-box"
                            style={{ marginTop: 10, borderLeft: '3px solid var(--lx-forest, #1f4334)' }}
                          >
                            <span className="hsk-sample-label">Giải thích vì sao chọn {q.answer}:</span>
                            <p style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.65 }}>{q.explanationVi}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </>
          )}

          {/* ===================== SECTION 3: WRITING ===================== */}
          {currentSection === 'writing' && (
            <>
              {/* Part 1: Q91–98 Sentence ordering */}
              <div className="hsk-group-card">
                <div className="hsk-group-header">
                  <span className="hsk-group-badge">Viết phần 1 · Câu 91–98 (Sắp xếp từ thành câu)</span>
                  <span style={{ fontSize: 12.5, color: 'var(--lx-muted, #64748b)' }}>
                    Nhấn lần lượt vào các thẻ từ hoặc gõ trực tiếp vào ô bên dưới
                  </span>
                </div>

                {exam.writing.part1Order.map((q) => {
                  const val = answers[q.number] ?? '';
                  const isFlagged = flagged.includes(q.number);
                  const isCorrect =
                    phase === 'review' && isWritingOrderCorrect(val, q.acceptedAnswers);
                  const isWrong = phase === 'review' && !isCorrect;

                  return (
                    <div
                      key={q.number}
                      id={`hsk-q-${q.number}`}
                      data-question-number={q.number}
                      className={`hsk-q-card ${val.trim() ? 'is-answered' : ''} ${
                        isFlagged ? 'is-flagged' : ''
                      } ${isCorrect ? 'is-review-correct' : ''} ${
                        isWrong ? 'is-review-wrong' : ''
                      } ${focusedQuestion === q.number ? 'is-focused' : ''}`}
                    >
                      <div className="hsk-q-head">
                        <div className="hsk-q-num-group">
                          <span className="hsk-q-num">Câu {q.number}</span>
                          {phase === 'taking' && val.trim() && (
                            <span className="hsk-status-tag is-done">Đã viết</span>
                          )}
                          {phase === 'review' && (
                            <span
                              className={`hsk-status-tag ${
                                isCorrect ? 'is-correct' : val.trim() ? 'is-wrong' : 'is-skipped'
                              }`}
                            >
                              {isCorrect ? '✓ Chính xác' : val.trim() ? '✕ Chưa khớp đáp án' : 'Chưa làm'}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          className={`hsk-flag-btn ${isFlagged ? 'is-active' : ''}`}
                          onClick={() => toggleFlag(q.number)}
                        >
                          {isFlagged ? '🚩 Đã lưu ý' : '⚑ Lưu ý'}
                        </button>
                      </div>

                      <div className="hsk-word-chips">
                        {q.words.map((word, idx) => {
                          const alreadyUsed = val.includes(word);
                          return (
                            <button
                              key={`${word}-${idx}`}
                              type="button"
                              disabled={phase !== 'taking'}
                              className={`hsk-word-chip ${alreadyUsed ? 'is-used' : ''}`}
                              onClick={() => handleAppendOrderWord(q.number, word)}
                              lang="zh-CN"
                            >
                              {renderRichText(word)}
                            </button>
                          );
                        })}
                      </div>

                      <div className="hsk-writing-input-row">
                        <input
                          type="text"
                          className="hsk-text-input"
                          lang="zh-CN"
                          disabled={phase !== 'taking'}
                          placeholder="Nhấn các từ ở trên hoặc nhập câu hoàn chỉnh..."
                          value={val}
                          onChange={(e) => handleSetTextAnswer(q.number, e.target.value)}
                        />
                        {phase === 'taking' && val && (
                          <button
                            type="button"
                            className="hsk-btn hsk-btn-secondary hsk-btn-sm"
                            onClick={() => handleSetTextAnswer(q.number, '')}
                          >
                            Xóa
                          </button>
                        )}
                      </div>

                      {phase === 'review' && (
                        <div className="hsk-sample-box">
                          <span className="hsk-sample-label">Đáp án chuẩn Hanban:</span>
                          <p className="hsk-sample-zh" lang="zh-CN">
                            {renderRichText(q.acceptedAnswers.join(' / '))}
                          </p>
                          {q.explanationVi && (
                            <p style={{ margin: '6px 0 0', fontSize: 14, lineHeight: 1.65, color: 'var(--lx-ink-soft, #4b5563)' }}>
                              <strong>Giải thích:</strong> {q.explanationVi}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Part 2: Q99 Keyword Essay */}
              {(() => {
                const q99 = exam.writing.part2Keyword;
                const val = answers[99] ?? '';
                const hanziCount = countHanziChars(val);
                const isFlagged = flagged.includes(99);
                return (
                  <div
                    id="hsk-q-99"
                    data-question-number={99}
                    className={`hsk-q-card ${val.trim() ? 'is-answered' : ''} ${
                      isFlagged ? 'is-flagged' : ''
                    } ${focusedQuestion === 99 ? 'is-focused' : ''}`}
                  >
                    <div className="hsk-q-head">
                      <div className="hsk-q-num-group">
                        <span className="hsk-q-num">Câu 99</span>
                        <span className="hsk-status-tag is-done">
                          {hanziCount} / ~80 chữ Hán
                        </span>
                      </div>
                      <button
                        type="button"
                        className={`hsk-flag-btn ${isFlagged ? 'is-active' : ''}`}
                        onClick={() => toggleFlag(99)}
                      >
                        {isFlagged ? '🚩 Đã lưu ý' : '⚑ Lưu ý'}
                      </button>
                    </div>

                    <p className="hsk-q-prompt" lang="zh-CN">
                      {renderRichText(q99.instruction)}
                    </p>

                    <div className="hsk-kw-row">
                      {q99.keywords.map((kw) => {
                        const used = val.includes(kw);
                        return (
                          <span
                            key={kw}
                            className={`hsk-kw-badge ${used ? 'is-used' : ''}`}
                            lang="zh-CN"
                          >
                            {used ? '✓' : '○'} {renderRichText(kw)}
                          </span>
                        );
                      })}
                    </div>

                    <textarea
                      className="hsk-textarea"
                      lang="zh-CN"
                      disabled={phase !== 'taking'}
                      placeholder="Viết đoạn văn khoảng 80 chữ Hán sử dụng đủ cả 5 từ khóa trên..."
                      value={val}
                      onChange={(e) => handleSetTextAnswer(99, e.target.value)}
                    />

                    {phase === 'review' && (
                      <div className="hsk-sample-box">
                        <span className="hsk-sample-label">
                          Bài viết mẫu tham khảo câu 99 ({countHanziChars(q99.sampleEssay)} chữ Hán):
                        </span>
                        <p className="hsk-sample-zh" lang="zh-CN">
                          {renderRichText(q99.sampleEssay)}
                        </p>
                        <p className="hsk-sample-vi">{q99.sampleTranslationVi}</p>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Part 2: Q100 Picture Essay */}
              {(() => {
                const q100 = exam.writing.part2Picture;
                const val = answers[100] ?? '';
                const hanziCount = countHanziChars(val);
                const isFlagged = flagged.includes(100);
                return (
                  <div
                    id="hsk-q-100"
                    data-question-number={100}
                    className={`hsk-q-card ${val.trim() ? 'is-answered' : ''} ${
                      isFlagged ? 'is-flagged' : ''
                    } ${focusedQuestion === 100 ? 'is-focused' : ''}`}
                  >
                    <div className="hsk-q-head">
                      <div className="hsk-q-num-group">
                        <span className="hsk-q-num">Câu 100</span>
                        <span className="hsk-status-tag is-done">
                          {hanziCount} / ~80 chữ Hán
                        </span>
                      </div>
                      <button
                        type="button"
                        className={`hsk-flag-btn ${isFlagged ? 'is-active' : ''}`}
                        onClick={() => toggleFlag(100)}
                      >
                        {isFlagged ? '🚩 Đã lưu ý' : '⚑ Lưu ý'}
                      </button>
                    </div>

                    <p className="hsk-q-prompt" lang="zh-CN">
                      {renderRichText(q100.instruction)}
                    </p>

                    <div className="hsk-picture-frame">
                      <Image
                        src={q100.imageUrl}
                        alt={q100.imageAlt}
                        width={240}
                        height={180}
                        unoptimized
                        className="hsk-picture-img"
                      />
                      <div style={{ flex: 1, minWidth: 200, fontSize: 13.5, color: '#475569', lineHeight: 1.6 }}>
                        <strong style={{ color: 'var(--lx-ink)' }}>Quan sát tranh & viết đoạn văn ~80 chữ:</strong>
                        <p style={{ margin: '6px 0 0' }}>{q100.sceneHintVi}</p>
                      </div>
                    </div>

                    <textarea
                      className="hsk-textarea"
                      lang="zh-CN"
                      disabled={phase !== 'taking'}
                      placeholder="Viết đoạn văn khoảng 80 chữ Hán mô tả / kể chuyện theo bức tranh..."
                      value={val}
                      onChange={(e) => handleSetTextAnswer(100, e.target.value)}
                    />

                    {phase === 'review' && (
                      <div className="hsk-sample-box">
                        <span className="hsk-sample-label">
                          Bài viết mẫu tham khảo câu 100 ({countHanziChars(q100.sampleEssay)} chữ Hán):
                        </span>
                        <p className="hsk-sample-zh" lang="zh-CN">
                          {renderRichText(q100.sampleEssay)}
                        </p>
                        <p className="hsk-sample-vi">{q100.sampleTranslationVi}</p>
                      </div>
                    )}
                  </div>
                );
              })()}
            </>
          )}

          {/* Bottom section action bar */}
          {phase === 'taking' && (
            <div
              className="hsk-card"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
                alignItems: 'center',
              }}
            >
              <div style={{ fontSize: 13.5, color: 'var(--lx-muted, #64748b)' }}>
                Đã làm{' '}
                <strong style={{ color: 'var(--lx-ink)' }}>
                  {currentSectionAnsweredCount}/{visibleSectionQuestions.length}
                </strong>{' '}
                câu trong {currentMeta.titleVi}.
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {nextSectionKey ? (
                  <button
                    type="button"
                    className="hsk-btn hsk-btn-primary"
                    onClick={() => setShowNextSectionModal(true)}
                  >
                    Hoàn thành phần này & chuyển sang {HSK5_SECTION_META[nextSectionKey].titleVi}
                    <Icon name="arrow-right" size={15} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="hsk-btn hsk-btn-primary"
                    onClick={() => setShowSubmitModal(true)}
                  >
                    <Icon name="check" size={16} />
                    Nộp bài & Chấm điểm
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT STICKY SIDEBAR: Question Palette + Highlighted Words */}
        <aside className="hsk-sidebar">
          {/* Question Navigator */}
          <div className="hsk-side-card">
            <h3 className="hsk-side-title">
              <span>Bảng câu hỏi ({currentMeta.hanzi})</span>
              <span style={{ fontSize: 12, color: 'var(--lx-forest)' }}>
                {currentSectionAnsweredCount}/{visibleSectionQuestions.length} đã làm
              </span>
            </h3>

            <div className="hsk-palette-filters">
              <button
                type="button"
                className={`hsk-filter-pill ${paletteFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setPaletteFilter('all')}
              >
                Tất cả
              </button>
              <button
                type="button"
                className={`hsk-filter-pill ${paletteFilter === 'unanswered' ? 'is-active' : ''}`}
                onClick={() => setPaletteFilter('unanswered')}
              >
                Chưa làm
              </button>
              <button
                type="button"
                className={`hsk-filter-pill ${paletteFilter === 'answered' ? 'is-active' : ''}`}
                onClick={() => setPaletteFilter('answered')}
              >
                Đã làm
              </button>
              <button
                type="button"
                className={`hsk-filter-pill ${paletteFilter === 'flagged' ? 'is-active' : ''}`}
                onClick={() => setPaletteFilter('flagged')}
              >
                Lưu ý ({visibleSectionQuestions.filter((q) => flagged.includes(q)).length})
              </button>
              {phase === 'review' && (
                <button
                  type="button"
                  className={`hsk-filter-pill ${paletteFilter === 'wrong' ? 'is-active' : ''}`}
                  onClick={() => setPaletteFilter('wrong')}
                >
                  Câu sai
                </button>
              )}
            </div>

            {paletteQuestions.length === 0 ? (
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--lx-muted, #64748b)' }}>
                Không có câu hỏi nào khớp bộ lọc này.
              </p>
            ) : (
              <div className="hsk-palette-grid">
                {paletteQuestions.map((qNum) => {
                  const isAnswered = (answers[qNum]?.trim() ?? '').length > 0;
                  const isFlagged = flagged.includes(qNum);
                  let statusClass = '';
                  if (phase === 'review') {
                    const st = getQuestionReviewStatus(qNum);
                    if (st === 'correct') statusClass = 'is-correct';
                    else if (st === 'wrong') statusClass = 'is-wrong';
                    else if (st === 'essay') statusClass = 'is-essay';
                  } else if (isAnswered) {
                    statusClass = 'is-answered';
                  }

                  return (
                    <button
                      key={qNum}
                      type="button"
                      className={`hsk-p-btn ${statusClass} ${isFlagged ? 'is-flagged' : ''}`}
                      onClick={() => jumpToQuestion(qNum)}
                      title={`Câu ${qNum}${isAnswered ? ' · Đã làm' : ' · Chưa làm'}${isFlagged ? ' · Cần lưu ý' : ''}`}
                    >
                      {qNum}
                      {isFlagged && <span className="hsk-p-flag-dot" />}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="hsk-legend">
              {phase === 'taking' ? (
                <>
                  <span className="hsk-legend-item">
                    <span className="hsk-legend-swatch is-done" /> Đã làm
                  </span>
                  <span className="hsk-legend-item">
                    <span className="hsk-legend-swatch" /> Chưa làm
                  </span>
                  <span className="hsk-legend-item">
                    <span className="hsk-legend-swatch is-flag" /> Lưu ý
                  </span>
                </>
              ) : (
                <>
                  <span className="hsk-legend-item">
                    <span className="hsk-legend-swatch is-ok" /> Đúng
                  </span>
                  <span className="hsk-legend-item">
                    <span className="hsk-legend-swatch is-bad" /> Sai
                  </span>
                  <span className="hsk-legend-item">
                    <span className="hsk-legend-swatch is-flag" /> Lưu ý
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Highlighted Words Panel */}
          <div className="hsk-side-card">
            <h3 className="hsk-side-title">
              <span>🖍 Từ đã highlight ({highlights.length})</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#92400e' }}>
                {phase === 'review' ? 'Sẵn sàng tra cứu' : 'Tra sau khi nộp'}
              </span>
            </h3>

            <form className="hsk-hl-manual-row" onSubmit={handleManualHighlightSubmit}>
              <input
                type="text"
                lang="zh-CN"
                placeholder="Bôi đen trong đề hoặc gõ chữ Hán..."
                value={manualWord}
                onChange={(e) => setManualWord(e.target.value)}
              />
              <button type="submit" className="hsk-btn hsk-btn-amber hsk-btn-sm">
                Lưu
              </button>
            </form>

            {highlights.length === 0 ? (
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--lx-muted, #64748b)', lineHeight: 1.5 }}>
                Bôi đen từ trong đề để đánh dấu, tra từ hoặc chọn <strong>Thêm vào sổ tay</strong>.
              </p>
            ) : (
              <div className="hsk-hl-list">
                {highlights.map((item) => (
                  <div key={item.word} className="hsk-hl-item">
                    <div className="hsk-hl-word-info">
                      <span className="hsk-hl-word" lang="zh-CN">
                        {item.word}
                      </span>
                      <span className="hsk-hl-meta">
                        {item.questionNumber
                          ? `Câu #${item.questionNumber}`
                          : HSK5_SECTION_META[item.section].hanzi}
                      </span>
                    </div>
                    <div className="hsk-hl-actions">
                      <button type="button" className="hsk-hl-icon-btn"
                        aria-label={`Thêm ${item.word} vào sổ tay`} onClick={() => setNotebookWord(item.word)}>
                        + Sổ tay
                      </button>
                      {phase === 'review' ? (
                        <>
                          <button
                            type="button"
                            className="hsk-hl-icon-btn is-lookup"
                            onClick={() => openQuickDictionaryLookup(item.word)}
                          >
                            Tra từ
                          </button>
                          <button
                            type="button"
                            className="hsk-hl-icon-btn"
                            title="Nghe phát âm"
                            onClick={() => speak(item.word)}
                          >
                            🔊
                          </button>
                        </>
                      ) : (
                        <span style={{ fontSize: 11, color: '#92400e' }}>🔒</span>
                      )}
                      {item.questionNumber && (
                        <button
                          type="button"
                          className="hsk-hl-icon-btn"
                          title={`Tới câu ${item.questionNumber}`}
                          onClick={() => jumpToQuestion(item.questionNumber!)}
                        >
                          ↗
                        </button>
                      )}
                      <button
                        type="button"
                        className="hsk-hl-icon-btn"
                        title="Bỏ highlight"
                        onClick={() => removeHighlightWord(item.word)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Confirm Next Section Modal */}
      {showNextSectionModal && nextSectionKey && (
        <div className="hsk-modal-backdrop" role="dialog" aria-modal="true">
          <div className="hsk-modal">
            <h3>Chuyển sang {HSK5_SECTION_META[nextSectionKey].titleVi}?</h3>
            <p style={{ margin: 0, fontSize: 14, color: '#475569', lineHeight: 1.55 }}>
              Theo đúng quy chế thi HSK 5, sau khi chuyển sang phần tiếp theo bạn sẽ không quay lại sửa
              bài của <strong>{currentMeta.titleVi}</strong> cho đến khi nộp bài.
            </p>
            <div className="hsk-modal-stats">
              <div className="hsk-modal-stat">
                <span>Đã làm phần này</span>
                <strong>
                  {currentSectionAnsweredCount}/{visibleSectionQuestions.length}
                </strong>
              </div>
              <div className="hsk-modal-stat">
                <span>Chưa làm</span>
                <strong>{visibleSectionQuestions.length - currentSectionAnsweredCount}</strong>
              </div>
            </div>
            <div className="hsk-modal-actions">
              <button
                type="button"
                className="hsk-btn hsk-btn-secondary"
                onClick={() => setShowNextSectionModal(false)}
              >
                Làm tiếp phần này
              </button>
              <button
                type="button"
                className="hsk-btn hsk-btn-primary"
                onClick={() => advanceToNextSection(false)}
              >
                Chuyển ngay →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Submit Modal */}
      {showSubmitModal && (
        <div className="hsk-modal-backdrop" role="dialog" aria-modal="true">
          <div className="hsk-modal">
            <h3>Xác nhận nộp bài & chấm điểm?</h3>
            <p style={{ margin: 0, fontSize: 14, color: '#475569', lineHeight: 1.55 }}>
              Sau khi nộp bài, hệ thống sẽ chấm điểm tự động, mở khóa toàn bộ đáp án + lời thoại phần
              Nghe và cho phép tra cứu tất cả từ vựng bạn đã highlight.
            </p>
            <div className="hsk-modal-stats">
              <div className="hsk-modal-stat">
                <span>Câu đã làm</span>
                <strong>
                  {totalAnsweredCount}/{allActiveQuestionNumbers.length}
                </strong>
              </div>
              <div className="hsk-modal-stat">
                <span>Câu chưa làm</span>
                <strong>{allActiveQuestionNumbers.length - totalAnsweredCount}</strong>
              </div>
              <div className="hsk-modal-stat">
                <span>Câu đánh dấu lưu ý</span>
                <strong>{flagged.length}</strong>
              </div>
              <div className="hsk-modal-stat">
                <span>Từ đã highlight</span>
                <strong>{highlights.length}</strong>
              </div>
            </div>
            <div className="hsk-modal-actions">
              <button
                type="button"
                className="hsk-btn hsk-btn-secondary"
                onClick={() => setShowSubmitModal(false)}
              >
                Quay lại kiểm tra
              </button>
              <button
                type="button"
                className="hsk-btn hsk-btn-primary"
                onClick={() => finalizeSubmission('manual')}
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
