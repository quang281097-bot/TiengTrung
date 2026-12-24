'use client';

import { useRouter } from 'next/navigation';
import { pinyin as toPinyin } from 'pinyin-pro';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { toRuby } from '../../lib/chineseText';
import type { DictionaryWord } from '../../lib/dictionary';
import DictionaryDetails from '../vocabulary/DictionaryDetails';
import { describeComparison, getToneTargets } from '../../lib/pronunciation';
import { usePronunciationRecording } from '../../lib/usePronunciationRecording';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import type {
  ReviewNotebookDeck,
  ReviewPageData,
  ReviewWordItem,
} from '../../lib/reviewRepo';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon, { type IconName } from '../ui/Icon';
import ReviewDeckPicker from './ReviewDeckPicker';
import { ToneExercise, toneExerciseHint } from './ToneExercise';
import VoiceNotice from './VoiceNotice';

type ReviewMode = 'list' | 'quiz' | 'pronunciation' | 'writing' | 'flashcard';
type WordFilter = 'all' | 'unlearned' | 'learning' | 'memorized';
type QuizQuestionType = 'mixed' | 'hanzi_to_vi' | 'vi_to_hanzi' | 'audio_to_hanzi' | 'fill_example';
type GridType = 'mizige' | 'tianzige' | 'fangge';

type HanziStrokeData = {
  strokes: string[];
};

const REVIEW_MODES: { id: ReviewMode; label: string; icon: IconName }[] = [
  { id: 'list', label: 'Sổ tay', icon: 'book' },
  { id: 'quiz', label: 'Trắc nghiệm', icon: 'target' },
  { id: 'pronunciation', label: 'Phát âm', icon: 'mic' },
  { id: 'writing', label: 'Luyện viết', icon: 'pen' },
  { id: 'flashcard', label: 'Thẻ lật', icon: 'layers' },
];

const strokeCache = new Map<string, string[] | null>();
const BATCH_SIZE = 30;
const HANZI_TEST_RE = /[\u3400-\u9fff\uF900-\uFAFF]/;

function suggestPinyinForChinese(rawText: string, capitalizeSentence = false): string {
  const trimmed = rawText.trim();
  if (!trimmed || !HANZI_TEST_RE.test(trimmed)) return '';
  const converted = toPinyin(trimmed, { toneType: 'symbol', type: 'string', v: false });
  const normalized = converted
    .replace(/，/g, ',')
    .replace(/。/g, '.')
    .replace(/？/g, '?')
    .replace(/！/g, '!')
    .replace(/、/g, ',')
    .replace(/；/g, ';')
    .replace(/：/g, ':')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+([,.?!;:])/g, '$1')
    .replace(/([,.?!;:])(?=\S)/g, '$1 ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (!capitalizeSentence || !normalized) return normalized;
  return normalized.charAt(0).toLocaleUpperCase('vi-VN') + normalized.slice(1);
}

function getWordExample(word: ReviewWordItem) {
  if (word.example && word.example.hanzi) return word.example;
  const firstMeaning = word.meaningVi.split('·')[0]?.replace(/^\([^)]+\)\s*/, '').trim() || word.meaningVi;
  return {
    hanzi: `我们要认真学习“${word.hanzi}”这个词的用法。`,
    pinyin: `Wǒmen yào rènzhēn xuéxí "${word.pinyin}" zhège cí de yòngfǎ.`,
    meaningVi: `Chúng ta cần nắm vững cách dùng từ "${word.hanzi}" (${firstMeaning}).`,
  };
}

async function loadCharStrokes(char: string): Promise<string[] | null> {
  if (strokeCache.has(char)) return strokeCache.get(char) ?? null;
  try {
    const res = await fetch(
      `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(char)}.json`,
    );
    if (!res.ok) {
      strokeCache.set(char, null);
      return null;
    }
    const json: HanziStrokeData = await res.json();
    const strokes = Array.isArray(json?.strokes) ? json.strokes : null;
    strokeCache.set(char, strokes);
    return strokes;
  } catch {
    strokeCache.set(char, null);
    return null;
  }
}

/** Ô kẻ chữ Hán Vector SVG dùng cho Luyện viết & Flashcard */
function ReviewHanziCell({
  char,
  strokes,
  mode,
  stepIndex = 0,
  gridType = 'mizige',
  size = 'normal',
}: {
  char: string;
  strokes: string[] | null;
  mode: 'master' | 'step' | 'trace' | 'blank';
  stepIndex?: number;
  gridType?: GridType;
  size?: 'small' | 'normal' | 'large';
}) {
  return (
    <div className={`rv-hanzi-cell is-${size}`}>
      <svg viewBox="0 0 1024 1024" className="rv-hanzi-svg" aria-hidden="true">
        <rect
          x="0"
          y="0"
          width="1024"
          height="1024"
          fill="#ffffff"
          stroke="#dc2626"
          strokeWidth={size === 'large' ? 18 : 26}
        />
        {(gridType === 'mizige' || gridType === 'tianzige') && (
          <g stroke="#fca5a5" strokeWidth={size === 'large' ? 10 : 16} strokeDasharray="26,22">
            <line x1="512" y1="0" x2="512" y2="1024" />
            <line x1="0" y1="512" x2="1024" y2="512" />
          </g>
        )}
        {gridType === 'mizige' && (
          <g stroke="#fca5a5" strokeWidth={size === 'large' ? 10 : 16} strokeDasharray="26,22">
            <line x1="0" y1="0" x2="1024" y2="1024" />
            <line x1="1024" y1="0" x2="0" y2="1024" />
          </g>
        )}

        {mode !== 'blank' && strokes && strokes.length > 0 && (
          <g transform="translate(102, 820) scale(0.8, -0.8)">
            {mode === 'master' &&
              strokes.map((d, idx) => <path key={idx} d={d} fill="#0f172a" />)}
            {mode === 'trace' &&
              strokes.map((d, idx) => <path key={idx} d={d} fill="#cbd5e1" />)}
            {mode === 'step' &&
              strokes.map((d, idx) => {
                if (idx > stepIndex) return null;
                return (
                  <path
                    key={idx}
                    d={d}
                    fill={idx === stepIndex ? '#e11d48' : '#334155'}
                  />
                );
              })}
          </g>
        )}

        {mode !== 'blank' && (!strokes || strokes.length === 0) && (
          <text
            x="512"
            y="545"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="720"
            style={{ fontFamily: 'var(--font-hanzi)' }}
            fill={
              mode === 'master'
                ? '#0f172a'
                : mode === 'step'
                  ? '#e11d48'
                  : '#cbd5e1'
            }
          >
            {char}
          </text>
        )}

        {mode === 'step' && (
          <text
            x="56"
            y="144"
            fontSize="112"
            fontWeight="700"
            fill="#94a3b8"
            style={{ fontFamily: 'var(--dodo-font)' }}
          >
            {stepIndex + 1}
          </text>
        )}
      </svg>
    </div>
  );
}

type ReviewSelection = number[] | 'all' | 'extra';

type ReviewGroup = {
  label: string;
  description: string;
  words: ReviewWordItem[];
};

function ReviewGroupPicker({
  groups,
  isTextbook,
  selection,
  onSelect,
  supplementalCount,
  totalWords,
  selectedWordCount,
}: {
  groups: ReviewGroup[];
  isTextbook: boolean;
  selection: ReviewSelection;
  onSelect: (selection: ReviewSelection) => void;
  supplementalCount: number;
  totalWords: number;
  selectedWordCount: number;
}) {
  const [open, setOpen] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [multi, setMulti] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const unit = isTextbook ? 'bài' : 'chặng';
  const selected = selection === 'extra' ? [] : selection === 'all' ? groups.map((_, i) => i) : selection;
  const all = selection === 'all';
  const single = selection !== 'extra' && !all && selected.length === 1;
  const query = filterText.trim().toLowerCase();

  function summary() {
    if (selection === 'extra') return 'Từ bổ sung';
    if (all || groups.length === 1) return isTextbook ? 'Tất cả các bài' : `Tất cả ${totalWords} từ`;
    if (single) return `${groups[selected[0]]?.label ?? groups[0].label} / ${groups.length}`;
    return `${selected.length} ${unit} · ${selectedWordCount} từ`;
  }

  function close() {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    menuRef.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    function handleOutside(event: PointerEvent | FocusEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('focusin', handleOutside);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
    };
  }, [open]);

  function choose(index: number) {
    if (isTextbook && !multi) {
      onSelect([index]);
      close();
      return;
    }
    const next = selected.includes(index)
      ? selected.filter((i) => i !== index)
      : [...selected, index].sort((a, b) => a - b);
    if (next.length) onSelect(next.length === groups.length ? 'all' : next);
  }

  const visible = groups.map((group, index) => ({ ...group, index })).filter((group) =>
    group.label.toLowerCase().includes(query) || group.description.toLowerCase().includes(query),
  );

  return (
    <div
      className="rv-ms-wrap"
      ref={wrapRef}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) close(); }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`rv-ms-trigger${open ? ' is-open' : ''}`}
        onClick={() => {
          setFilterText('');
          setMulti(false);
          setOpen(!open);
        }}
        aria-label={`Chọn ${unit} ôn tập, ${summary()}`}
        aria-expanded={open}
      >
        <span className="rv-ms-trigger-text">{summary()}</span>
        <Icon name="chevron-down" size={15} className="rv-ms-chevron" />
      </button>
      {open && (
        <div ref={menuRef} className="rv-ms-popover" role="group" aria-label={`Các ${unit} ôn tập`}>
          <div className="rv-ms-head">
            {groups.length > 6 && (
              <input
                type="search"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder={isTextbook ? 'Tìm theo số hoặc tên bài…' : 'Tìm nhanh chặng…'}
                aria-label={`Tìm ${unit}`}
                className="rv-ms-search"
              />
            )}
            <div className="rv-ms-quick-actions">
              {isTextbook ? (
                <label className="rv-ms-multi">
                  <input type="checkbox" checked={multi} onChange={(e) => setMulti(e.target.checked)} />
                  Chọn nhiều bài
                </label>
              ) : (
                <button type="button" className="rv-ms-quick-btn" onClick={() => onSelect([0])}>
                  Chỉ chặng 1
                </button>
              )}
              <button type="button" className="rv-ms-done-btn" onClick={close}>Xong</button>
            </div>
          </div>
          <div className="rv-ms-list">
            {!query && (
              <button
                type="button"
                className={`rv-ms-option is-all${all ? ' is-checked' : ''}`}
                aria-pressed={all}
                onClick={() => {
                  onSelect(all && (!isTextbook || multi) ? [0] : 'all');
                  if (isTextbook && !multi) close();
                }}
              >
                <span className="rv-ms-opt-title">Tất cả các {unit}</span>
                <span className="rv-ms-opt-sub">{totalWords} từ</span>
                {all && <Icon name="check" size={16} />}
              </button>
            )}
            {visible.map(({ index, label, description, words }) => {
              const checked = selected.includes(index);
              return (
                <button
                  type="button"
                  key={index}
                  className={`rv-ms-option${checked && (!all || multi || !isTextbook) ? ' is-checked' : ''}`}
                  aria-pressed={checked}
                  onClick={() => choose(index)}
                >
                  {(!isTextbook || multi) && (
                    <span className="rv-ms-check" aria-hidden="true">{checked && <Icon name="check" size={13} />}</span>
                  )}
                  <span className="rv-ms-opt-title">
                    {label}
                    {isTextbook && <small>{description}</small>}
                  </span>
                  <span className="rv-ms-opt-sub">{isTextbook ? `${words.length} từ` : description}</span>
                  {isTextbook && !multi && checked && !all && <Icon name="check" size={16} />}
                </button>
              );
            })}
            {visible.length === 0 && <p className="rv-ms-empty">Không tìm thấy {unit} phù hợp.</p>}
          </div>
          {supplementalCount > 0 && (
            <button
              type="button"
              className="rv-ms-option rv-ms-extra"
              aria-pressed={selection === 'extra'}
              onClick={() => {
                onSelect('extra');
                close();
              }}
            >
              <span className="rv-ms-opt-title">Từ bổ sung</span>
              <span className="rv-ms-opt-sub">{supplementalCount} từ</span>
              {selection === 'extra' && <Icon name="check" size={16} />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function ReviewNotebookHub({
  initialData,
  initialDeckSlug,
  initialMode,
}: {
  initialData: ReviewPageData;
  initialDeckSlug?: string;
  initialMode?: ReviewMode;
}) {
  const router = useRouter();
  const speech = useChineseSpeech();

  const [notebooks, setNotebooks] = useState<ReviewNotebookDeck[]>(initialData.notebooks);
  const [selectedDeckId, setSelectedDeckId] = useState<string>(() => {
    if (initialDeckSlug && initialData.notebooks.some((n) => n.slug === initialDeckSlug || n.id === initialDeckSlug)) {
      const matched = initialData.notebooks.find((n) => n.slug === initialDeckSlug || n.id === initialDeckSlug);
      return matched ? matched.id : initialDeckSlug;
    }
    // Ưu tiên HSK 1 hoặc sổ tay đầu tiên
    return initialData.notebooks[0]?.id ?? 'hsk-1';
  });

  const [activeMode, setActiveMode] = useState<ReviewMode>(initialMode ?? 'list');
  const workspaceRef = useRef<HTMLDivElement>(null);

  // Bộ lọc ở màn Danh sách sổ tay (Notebook Detail)
  const [wordFilter, setWordFilter] = useState<WordFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedWordId, setExpandedWordId] = useState<ReviewWordItem['id'] | null>(null);
  const [showPinyinList, setShowPinyinList] = useState<boolean>(true);
  const [showMeaningList, setShowMeaningList] = useState<boolean>(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [isCreateDeckModalOpen, setIsCreateDeckModalOpen] = useState<boolean>(false);
  const [newDeckTitle, setNewDeckTitle] = useState('');
  const [createDeckError, setCreateDeckError] = useState('');
  const [deleteDeckError, setDeleteDeckError] = useState('');
  const [deletingDeckId, setDeletingDeckId] = useState<string | null>(null);
  const [addWordError, setAddWordError] = useState('');
  const [dictionaryQuery, setDictionaryQuery] = useState('');
  const [dictionaryResults, setDictionaryResults] = useState<DictionaryWord[]>([]);
  const [hasSearchedDictionary, setHasSearchedDictionary] = useState(false);
  const [isSearchingDictionary, setIsSearchingDictionary] = useState(false);
  const [isAttachingDictionaryWord, setIsAttachingDictionaryWord] = useState<number | null>(null);
  const [newWordForm, setNewWordForm] = useState({
    hanzi: '',
    pinyin: '',
    meaningVi: '',
    exHanzi: '',
    exPinyin: '',
    exVi: '',
  });
  const [isWordPinyinEdited, setIsWordPinyinEdited] = useState(false);
  const [isExPinyinEdited, setIsExPinyinEdited] = useState(false);
  const [isSubmittingWord, setIsSubmittingWord] = useState(false);

  const suggestedWordPinyin = useMemo(
    () => suggestPinyinForChinese(newWordForm.hanzi, false),
    [newWordForm.hanzi],
  );
  const suggestedExPinyin = useMemo(
    () => suggestPinyinForChinese(newWordForm.exHanzi, true),
    [newWordForm.exHanzi],
  );
  const [isCreatingDeck, setIsCreatingDeck] = useState(false);

  // Sổ tay đang chọn
  const currentDeck = useMemo(
    () => notebooks.find((n) => n.id === selectedDeckId) ?? notebooks[0],
    [notebooks, selectedDeckId],
  );

  const fullDeckWords = useMemo(() => currentDeck?.words ?? [], [currentDeck]);

  const isTextbook = Boolean(currentDeck?.lessons);
  const groups = useMemo<ReviewGroup[]>(() => {
    if (currentDeck?.lessons) {
      return currentDeck.lessons.map(({ number, title }) => ({
        label: `Bài ${number}`,
        description: title,
        words: fullDeckWords.filter((word) => word.lessonNumber === number),
      }));
    }
    const count = Math.max(1, Math.ceil(fullDeckWords.length / BATCH_SIZE));
    return Array.from({ length: count }, (_, index) => {
      const start = index * BATCH_SIZE;
      const words = fullDeckWords.slice(start, start + BATCH_SIZE);
      return {
        label: `Chặng ${index + 1}`,
        description: `Từ ${start + 1} – ${start + words.length}`,
        words,
      };
    });
  }, [currentDeck, fullDeckWords]);

  const [selection, setSelection] = useState<ReviewSelection>(() =>
    currentDeck?.kind === 'custom' ? 'all' : [0],
  );
  const [pageIndex, setPageIndex] = useState(0);
  const singleLesson = isTextbook && Array.isArray(selection) && selection.length === 1
    ? groups[selection[0]]
    : undefined;

  useEffect(() => {
    setSelection(selectedDeckId.startsWith('custom-') ? 'all' : [0]);
    setPageIndex(0);
    setSearchQuery('');
    setWordFilter('all');
    setFcStatusFilter('all');
    setFcOnlyUnlearned(false);
    setExpandedWordId(null);
  }, [selectedDeckId]);

  const selectedWords = useMemo(() => {
    if (selection === 'extra') return currentDeck?.supplementalWords ?? [];
    if (selection === 'all') return fullDeckWords;
    return selection.flatMap((index) => groups[index]?.words ?? []);
  }, [currentDeck, selection, groups, fullDeckWords]);

  const deckWords = useMemo(() => {
    if (wordFilter === 'all') return selectedWords;
    const filtered = selectedWords.filter((w) => w.status === wordFilter);
    if (isTextbook || filtered.length) return filtered;
    return fullDeckWords.filter((w) => w.status === wordFilter);
  }, [selectedWords, fullDeckWords, isTextbook, wordFilter]);

  const deckStats = useMemo(() => {
    const memorized = fullDeckWords.filter((w) => w.status === 'memorized').length;
    const pct = fullDeckWords.length ? Math.round((memorized / fullDeckWords.length) * 100) : 0;
    return { memorized, pct };
  }, [fullDeckWords]);

  const listWords = isTextbook ? selectedWords : fullDeckWords;
  const listStats = useMemo(() => {
    const total = listWords.length;
    const memorized = listWords.filter((w) => w.status === 'memorized').length;
    const learning = listWords.filter((w) => w.status === 'learning').length;
    return { total, memorized, learning, unlearned: total - memorized - learning };
  }, [listWords]);

  const allFilteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return listWords.filter((w) => {
      if (wordFilter !== 'all' && w.status !== wordFilter) return false;
      return !q || w.hanzi.toLowerCase().includes(q) ||
        w.pinyin.toLowerCase().includes(q) || w.meaningVi.toLowerCase().includes(q);
    });
  }, [listWords, wordFilter, searchQuery]);

  const showLessons = isTextbook && selection !== 'extra';
  const totalFilteredPages = showLessons ? 1 : Math.max(1, Math.ceil(allFilteredWords.length / BATCH_SIZE));
  const safePageIndex = Math.min(pageIndex, totalFilteredPages - 1);
  const filteredWords = useMemo(() => {
    if (showLessons) return allFilteredWords;
    const start = safePageIndex * BATCH_SIZE;
    return allFilteredWords.slice(start, start + BATCH_SIZE);
  }, [allFilteredWords, safePageIndex, showLessons]);

  const [ratingError, setRatingError] = useState('');

  const updateWordRating = useCallback(
    async (word: ReviewWordItem, rating: 'again' | 'hard' | 'good' | 'easy') => {
      setRatingError('');
      const key = word.dictionaryId ?? word.id;
      try {
        const response = await fetch('/api/review/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'rate_word',
            ...(typeof key === 'number' ? { wordId: key } : { lessonEntryId: key }),
            rating,
          }),
        });
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error(result.error || 'Không thể lưu tiến độ.');
        const update = (item: ReviewWordItem) => {
          const sameWord = (item.dictionaryId ?? item.id) === result.wordId ||
            item.id === word.id || (item.hanzi === word.hanzi && item.pinyin === word.pinyin);
          if (!sameWord) return item;
          return {
            ...item,
            dictionaryId: result.wordId,
            status: result.status,
            reps: rating === 'again' ? 0 : item.reps + 1,
          };
        };
        setNotebooks((prev) => prev.map((deck) => ({
          ...deck,
          words: deck.words.map(update),
          supplementalWords: deck.supplementalWords?.map(update),
        })));
      } catch (error) {
        setRatingError(error instanceof Error ? error.message : 'Không thể lưu tiến độ.');
      }
    },
    [],
  );

  // ============================================================================
  // CHẾ ĐỘ 1: FLASHCARD (LẬT THẺ 3D, AUTO-PLAY, SHUFFLE, SRS)
  // ============================================================================
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcOnlyUnlearned, setFcOnlyUnlearned] = useState(false);
  const [fcStatusFilter, setFcStatusFilter] = useState<WordFilter>('all');
  const [fcReverseFace, setFcReverseFace] = useState(false);
  const [fcAutoSpeak, setFcAutoSpeak] = useState(false);
  const [fcAutoPlay, setFcAutoPlay] = useState(false);
  const [fcShuffledIds, setFcShuffledIds] = useState<ReviewWordItem['id'][] | null>(null);
  const [fcShowHint, setFcShowHint] = useState(false);

  const flashcardList = useMemo(() => {
    const source = selectedWords;
    const base =
      fcStatusFilter !== 'all'
        ? source.filter((w) => w.status === fcStatusFilter)
        : fcOnlyUnlearned
          ? source.filter((w) => w.status !== 'memorized')
          : [...source];
    if (fcShuffledIds) {
      const orderMap = new Map(fcShuffledIds.map((id, i) => [id, i]));
      base.sort((a, b) => (orderMap.get(a.id) ?? 0) - (orderMap.get(b.id) ?? 0));
    }
    return base;
  }, [
    selectedWords,
    fcStatusFilter,
    fcOnlyUnlearned,
    fcShuffledIds,
  ]);

  const currentFlashcard = flashcardList[fcIndex] ?? flashcardList[0] ?? null;

  useEffect(() => {
    setFcIndex(0);
    setFcFlipped(false);
    setFcShuffledIds(null);
  }, [selectedDeckId]);

  useEffect(() => {
    setFcShowHint(false);
    if (fcAutoSpeak && currentFlashcard && activeMode === 'flashcard') {
      speech.speak(currentFlashcard.hanzi, { key: `fc-${currentFlashcard.id}` });
    }
  }, [fcIndex, currentFlashcard, fcAutoSpeak, activeMode]);

  // Auto-play Flashcard
  useEffect(() => {
    if (!fcAutoPlay || activeMode !== 'flashcard' || flashcardList.length === 0) return;
    const timer = window.setInterval(() => {
      setFcFlipped((flipped) => {
        if (!flipped) return true;
        setFcIndex((idx) => (idx + 1) % flashcardList.length);
        return false;
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [fcAutoPlay, activeMode, flashcardList.length]);

  const handleFlashcardRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!currentFlashcard) return;
    updateWordRating(currentFlashcard, rating);
    setFcFlipped(false);
    if (fcIndex < flashcardList.length - 1) {
      setFcIndex((i) => i + 1);
    } else {
      setFcIndex(0);
    }
  };

  const handleShuffleFlashcards = () => {
    const ids = flashcardList.map((w) => w.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setFcShuffledIds(ids);
    setFcIndex(0);
    setFcFlipped(false);
  };

  // ============================================================================
  // CHẾ ĐỘ 2: ÔN TẬP (TRẮC NGHIỆM ĐA DẠNG & KIỂM TRA TỪ VỰNG)
  // ============================================================================
  const [quizType, setQuizType] = useState<QuizQuestionType>('mixed');
  const [quizSeed, setQuizSeed] = useState(1);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelectedOpt, setQuizSelectedOpt] = useState<number | null>(null);
  const [quizFillInput, setQuizFillInput] = useState('');
  const [quizFillSubmitted, setQuizFillSubmitted] = useState(false);
  const [quizHistory, setQuizHistory] = useState<
    { word: ReviewWordItem; isCorrect: boolean }[]
  >([]);
  const [quizCombo, setQuizCombo] = useState(0);
  const [quizSessionSaved, setQuizSessionSaved] = useState(false);
  const [isSavingQuizSession, setIsSavingQuizSession] = useState(false);
  const [quizSessionSaveError, setQuizSessionSaveError] = useState('');

  const allAppWords = useMemo(
    () => notebooks.flatMap((n) => n.words),
    [notebooks],
  );

  const quizQuestions = useMemo(() => {
    if (activeMode !== 'quiz' || deckWords.length === 0) return [];
    const poolWords = isTextbook && selectedWords.length >= 4 ? selectedWords : allAppWords;

    return deckWords.map((word, idx) => {
      const effectiveType: Exclude<QuizQuestionType, 'mixed'> =
        quizType !== 'mixed'
          ? quizType
          : (['hanzi_to_vi', 'vi_to_hanzi', 'audio_to_hanzi', 'fill_example'] as const)[
              (idx + quizSeed) % 4
            ];

      const distractors: ReviewWordItem[] = [];
      const offset = (idx * 13 + quizSeed * 7) % poolWords.length;
      for (let i = 0; i < poolWords.length && distractors.length < 3; i++) {
        const candidate = poolWords[(offset + i) % poolWords.length];
        if (candidate.hanzi === word.hanzi || candidate.meaningVi === word.meaningVi) continue;
        if (distractors.some((item) => item.hanzi === candidate.hanzi || item.meaningVi === candidate.meaningVi)) continue;
        distractors.push(candidate);
      }
      const correctPos = (idx * 3 + quizSeed) % (distractors.length + 1);
      const options = [...distractors];
      options.splice(correctPos, 0, word);

      const ex = getWordExample(word);
      const blankedSentence = ex.hanzi.includes(word.hanzi)
        ? ex.hanzi.replace(word.hanzi, ' ( ___ ) ')
        : `“ ( ___ ) ” — ${ex.meaningVi}`;

      return {
        word,
        type: effectiveType,
        options,
        correctIndex: options.findIndex((o) => o.id === word.id),
        blankedSentence,
      };
    });
  }, [activeMode, deckWords, selectedWords, isTextbook, allAppWords, quizType, quizSeed]);

  const currentQuestion = quizQuestions[quizIdx] ?? null;
  const isQuizFinished = quizQuestions.length > 0 && quizIdx >= quizQuestions.length;

  const resetQuiz = (newType?: QuizQuestionType) => {
    if (newType) setQuizType(newType);
    setQuizSeed((s) => s + 1);
    setQuizIdx(0);
    setQuizSelectedOpt(null);
    setQuizFillInput('');
    setQuizFillSubmitted(false);
    setQuizHistory([]);
    setQuizCombo(0);
    setQuizSessionSaved(false);
    setQuizSessionSaveError('');
  };

  useEffect(() => {
    resetQuiz();
  }, [selectedDeckId]);

  useEffect(() => {
    if (
      activeMode === 'quiz' &&
      currentQuestion &&
      currentQuestion.type === 'audio_to_hanzi' &&
      quizSelectedOpt === null
    ) {
      speech.speak(currentQuestion.word.hanzi, {
        key: `quiz-audio-${currentQuestion.word.id}`,
      });
    }
  }, [activeMode, currentQuestion, quizSelectedOpt]);

  const handleSelectQuizOption = (optIndex: number) => {
    if (!currentQuestion || quizSelectedOpt !== null) return;
    setQuizSelectedOpt(optIndex);
    const isCorrect = optIndex === currentQuestion.correctIndex;
    setQuizHistory((prev) => [...prev, { word: currentQuestion.word, isCorrect }]);
    setQuizCombo((c) => (isCorrect ? c + 1 : 0));
    speech.speak(currentQuestion.word.hanzi, {
      key: `quiz-ans-${currentQuestion.word.id}`,
    });
    updateWordRating(currentQuestion.word, isCorrect ? 'good' : 'again');
  };

  const handleCheckFillQuiz = () => {
    if (!currentQuestion || quizFillSubmitted) return;
    const cleaned = quizFillInput.trim().toLowerCase();
    if (!cleaned) return;
    setQuizFillSubmitted(true);
    const isCorrect =
      cleaned === currentQuestion.word.hanzi.toLowerCase() ||
      cleaned === currentQuestion.word.pinyin.toLowerCase();
    setQuizHistory((prev) => [...prev, { word: currentQuestion.word, isCorrect }]);
    setQuizCombo((c) => (isCorrect ? c + 1 : 0));
    speech.speak(currentQuestion.word.hanzi, {
      key: `quiz-fill-${currentQuestion.word.id}`,
    });
    updateWordRating(currentQuestion.word, isCorrect ? 'easy' : 'again');
  };

  const handleNextQuizQuestion = () => {
    setQuizSelectedOpt(null);
    setQuizFillInput('');
    setQuizFillSubmitted(false);
    setQuizIdx((i) => i + 1);
  };

  const handleSaveQuizSession = async () => {
    if (quizSessionSaved || isSavingQuizSession) return;
    setIsSavingQuizSession(true);
    setQuizSessionSaveError('');
    try {
      const response = await fetch('/api/review/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'complete_session',
          wordsCount: quizQuestions.length,
          seconds: quizQuestions.length * 20,
        }),
      });
      if (!response.ok) throw new Error('Không thể lưu kết quả ôn tập.');
      setQuizSessionSaved(true);
      router.refresh();
    } catch (error) {
      console.error('[ReviewNotebookHub] Không thể lưu kết quả ôn tập:', error);
      setQuizSessionSaveError('Không thể lưu kết quả. Vui lòng thử lại.');
    } finally {
      setIsSavingQuizSession(false);
    }
  };

  // ============================================================================
  // CHẾ ĐỘ 3: PHÁT ÂM (LUYỆN NÓI, AI SPEECH RECOGNITION & GHI ÂM ĐỐI CHIẾU)
  // ============================================================================
  const [pronIndex, setPronIndex] = useState(0);
  const [pronTargetMode, setPronTargetMode] = useState<'word' | 'sentence'>('word');
  const [pronToneSelection, setPronToneSelection] = useState<{ key: string; index: number | null }>();

  const currentPronWord = deckWords[pronIndex] ?? deckWords[0] ?? null;
  const currentPronExample = currentPronWord ? getWordExample(currentPronWord) : null;
  const pronTargetText = currentPronWord
    ? pronTargetMode === 'word'
      ? currentPronWord.hanzi
      : currentPronExample?.hanzi ?? currentPronWord.hanzi
    : '';
  const pronTargetPinyin = currentPronWord
    ? pronTargetMode === 'word'
      ? currentPronWord.pinyin
      : currentPronExample?.pinyin ?? currentPronWord.pinyin
    : '';
  const pronTargetMeaning = currentPronWord
    ? pronTargetMode === 'word'
      ? currentPronWord.meaningVi
      : currentPronExample?.meaningVi ?? currentPronWord.meaningVi
    : '';

  const pronKey = JSON.stringify([activeMode, selectedDeckId, currentPronWord?.id, pronTargetMode, pronTargetText]);
  const pronTokens = useMemo(
    () => toRuby(pronTargetText, pronTargetPinyin),
    [pronTargetText, pronTargetPinyin],
  );
  const pronToneTargets = useMemo(
    () => getToneTargets(pronTargetText, pronTargetPinyin),
    [pronTargetText, pronTargetPinyin],
  );
  const pronToneIndex = pronToneSelection?.key === pronKey ? pronToneSelection.index : null;
  const pronToneTarget = pronToneIndex === null ? undefined : pronToneTargets[pronToneIndex];
  const pronModelText = pronToneTarget?.hanzi ?? pronTargetText;
  const pronModelPinyin = pronToneTarget?.pinyin ?? pronTargetPinyin;
  const pronModelKey = `pron-model:${pronKey}:${pronToneIndex}`;
  const mic = usePronunciationRecording(`${pronKey}:${pronToneIndex}`);
  const { phase: pronPhase, support: pronSupport, message: pronMessage } = mic;
  const { comparison: pronComparison, audioUrl: recordedAudioUrl } = mic;
  const isRecordingPron = pronPhase === 'recording';
  const pronBusy = isRecordingPron || pronPhase === 'opening' || pronPhase === 'processing';
  const pronMicLabel = isRecordingPron
    ? 'Đang thu âm. Bấm để dừng'
    : pronPhase === 'opening'
      ? 'Đang mở micro…'
      : pronPhase === 'processing'
        ? 'Đang xử lý bản thu…'
        : pronPhase === 'idle'
          ? 'Bấm để nói'
          : 'Bấm để thu lại';

  useEffect(() => { setPronIndex(0); }, [selectedDeckId]);

  function handlePronMic() {
    if (!currentPronWord) return;
    if (isRecordingPron) return mic.finish();
    speech.stop();
    void mic.start(pronModelText, pronToneTarget?.tone, !pronToneTarget, pronModelPinyin);
  }

  // ============================================================================
  // CHẾ ĐỘ 4: LUYỆN VIẾT (TẬP VIẾT TỪNG NÉT ĐỎ & BẢNG VẼ CANVAS TRỰC TIẾP)
  // ============================================================================
  const [writeWordIdx, setWriteWordIdx] = useState(0);
  const [writeCharIdx, setWriteCharIdx] = useState(0);
  const [writeGridType, setWriteGridType] = useState<GridType>('mizige');
  const [writeShowTrace, setWriteShowTrace] = useState(true);
  const [writeBrushColor, setWriteBrushColor] = useState<string>('#163124');
  const [writeStrokeMap, setWriteStrokeMap] = useState<Record<string, string[] | null>>({});
  const [writeAnimStep, setWriteAnimStep] = useState(0);
  const [isWriteAnimating, setIsWriteAnimating] = useState(false);
  const [userDrawnStrokes, setUserDrawnStrokes] = useState(0);
  const [writtenCharSet, setWrittenCharSet] = useState<Set<string>>(() => new Set());

  const writeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingCanvasRef = useRef(false);

  const currentWriteWord = deckWords[writeWordIdx] ?? deckWords[0] ?? null;
  const currentWordChars = useMemo(() => {
    if (!currentWriteWord) return [];
    const chars = Array.from(currentWriteWord.hanzi).filter((ch) =>
      /[\u3400-\u9fff\uF900-\uFAFF]/.test(ch),
    );
    return chars.length > 0 ? chars : [currentWriteWord.hanzi];
  }, [currentWriteWord]);

  const activeWriteChar = currentWordChars[writeCharIdx] ?? currentWordChars[0] ?? '';
  const activeCharStrokes = activeWriteChar ? writeStrokeMap[activeWriteChar] ?? null : null;
  const totalTargetStrokes = activeCharStrokes?.length ?? 0;

  useEffect(() => {
    setWriteWordIdx(0);
    setWriteCharIdx(0);
  }, [selectedDeckId]);

  // Tải dữ liệu nét SVG cho tất cả các chữ trong từ đang luyện viết
  useEffect(() => {
    let cancelled = false;
    const missing = currentWordChars.filter((ch) => !(ch in writeStrokeMap));
    if (missing.length === 0) return;

    Promise.all(
      missing.map(async (ch) => {
        const s = await loadCharStrokes(ch);
        return [ch, s] as const;
      }),
    ).then((entries) => {
      if (cancelled) return;
      setWriteStrokeMap((prev) => {
        const next = { ...prev };
        for (const [ch, s] of entries) next[ch] = s;
        return next;
      });
    });

    return () => {
      cancelled = true;
    };
  }, [currentWordChars, writeStrokeMap]);

  const clearWriteCanvas = useCallback(() => {
    const canvas = writeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setUserDrawnStrokes(0);
  }, []);

  useEffect(() => {
    clearWriteCanvas();
    const len = activeCharStrokes?.length ?? 0;
    setWriteAnimStep(len > 0 ? len - 1 : 0);
    setIsWriteAnimating(false);
  }, [activeWriteChar, activeCharStrokes, clearWriteCanvas]);

  useEffect(() => {
    if (!isWriteAnimating || !activeCharStrokes || activeCharStrokes.length === 0) return;
    const timer = window.setInterval(() => {
      setWriteAnimStep((prev) => {
        if (prev >= activeCharStrokes.length - 1) {
          setIsWriteAnimating(false);
          return activeCharStrokes.length - 1;
        }
        return prev + 1;
      });
    }, 600);
    return () => window.clearInterval(timer);
  }, [isWriteAnimating, activeCharStrokes]);

  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = writeCanvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const onCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = writeCanvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    isDrawingCanvasRef.current = true;
    const pt = getCanvasCoords(e);
    ctx.strokeStyle = writeBrushColor;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const onCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingCanvasRef.current) return;
    const canvas = writeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasCoords(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const onCanvasPointerUp = () => {
    if (!isDrawingCanvasRef.current) return;
    isDrawingCanvasRef.current = false;
    setUserDrawnStrokes((c) => {
      const next = c + 1;
      if (activeWriteChar && (totalTargetStrokes === 0 || next >= totalTargetStrokes)) {
        setWrittenCharSet((prev) => new Set(prev).add(activeWriteChar));
      }
      return next;
    });
  };

  const handleMarkCharDone = () => {
    if (activeWriteChar) {
      setWrittenCharSet((prev) => new Set(prev).add(activeWriteChar));
    }
    if (writeCharIdx < currentWordChars.length - 1) {
      setWriteCharIdx((i) => i + 1);
    } else if (currentWriteWord) {
      updateWordRating(currentWriteWord, 'good');
      if (writeWordIdx < deckWords.length - 1) {
        setWriteWordIdx((i) => i + 1);
        setWriteCharIdx(0);
      }
    }
  };

  // Thêm từ mới vào sổ tay
  const handleAddWordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWordForm.hanzi.trim() || !newWordForm.meaningVi.trim() || !currentDeck) return;
    setIsSubmittingWord(true);
    setAddWordError('');
    try {
      const res = await fetch('/api/review/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_word',
          ...(currentDeck.kind === 'custom' ? { deckId: currentDeck.id } : {}),
          hanzi: newWordForm.hanzi,
          pinyin: newWordForm.pinyin,
          meaningVi: newWordForm.meaningVi,
          hskLevel: currentDeck.kind === 'custom' ? null : currentDeck.hskLevel,
          exHanzi: newWordForm.exHanzi,
          exPinyin: newWordForm.exPinyin,
          exVi: newWordForm.exVi,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok || !json.word) {
        setAddWordError(json.error || 'Không thể thêm từ vào sổ tay.');
        return;
      }

      if (json.word) {
        const added: ReviewWordItem = {
          id: Number(json.word.id),
          hanzi: json.word.hanzi,
          pinyin: json.word.pinyin,
          meaningVi: json.word.meaningVi,
          hskLevel: currentDeck.hskLevel,
          partOfSpeech: 'Từ vựng bổ sung',
          status: 'unlearned',
          reps: 0,
          example: {
            hanzi: newWordForm.exHanzi || `我们要认真学习“${json.word.hanzi}”。`,
            pinyin: newWordForm.exPinyin || json.word.pinyin,
            meaningVi: newWordForm.exVi || json.word.meaningVi,
          },
        };
        setNotebooks((prev) => prev.map((deck) => {
          if (deck.id !== currentDeck.id) return deck;
          if (deck.words.some((w) => (w.dictionaryId ?? w.id) === added.id)) return deck;
          if (!deck.lessons) return { ...deck, words: [added, ...deck.words] };
          const extras = deck.supplementalWords ?? [];
          if (extras.some((w) => w.id === added.id)) return deck;
          return { ...deck, supplementalWords: [added, ...extras] };
        }));
        if (currentDeck.lessons) {
          const existing = currentDeck.words.find((w) => w.dictionaryId === added.id);
          const lessonIndex = currentDeck.lessons.findIndex((lesson) => lesson.number === existing?.lessonNumber);
          changeSelection(lessonIndex >= 0 ? [lessonIndex] : 'extra');
          setWordFilter('all');
          setFcStatusFilter('all');
        }
        setNewWordForm({
          hanzi: '',
          pinyin: '',
          meaningVi: '',
          exHanzi: '',
          exPinyin: '',
          exVi: '',
        });
        setIsWordPinyinEdited(false);
        setIsExPinyinEdited(false);
        setIsAddModalOpen(false);
      }
    } catch (error) {
      console.error('[ReviewNotebookHub] Không thể thêm từ vào sổ tay:', error);
      setAddWordError('Không thể kết nối để lưu từ. Vui lòng thử lại.');
    } finally {
      setIsSubmittingWord(false);
    }
  };

  const handleCreateDeckSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = newDeckTitle.trim();
    if (!title) return;

    setIsCreatingDeck(true);
    setCreateDeckError('');
    try {
      const res = await fetch('/api/review/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create_deck', title }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok || !json.deck) {
        setCreateDeckError(json.error || 'Không thể tạo sổ tay.');
        return;
      }

      const deck: ReviewNotebookDeck = {
        id: `custom-${json.deck.id}`,
        slug: `custom-${json.deck.id}`,
        title: json.deck.title,
        subtitle: 'Sổ tay cá nhân của bạn',
        badge: 'Cá nhân',
        hskLevel: 1,
        kind: 'custom',
        words: [],
      };
      setNotebooks((prev) => [...prev, deck]);
      setSelectedDeckId(deck.id);
      setActiveMode('list');
      setNewDeckTitle('');
      setIsCreateDeckModalOpen(false);
    } catch (error) {
      console.error('[ReviewNotebookHub] Không thể tạo sổ tay:', error);
      setCreateDeckError('Không thể kết nối để tạo sổ tay. Vui lòng thử lại.');
    } finally {
      setIsCreatingDeck(false);
    }
  };

  const handleDeleteDeck = async (deck: ReviewNotebookDeck) => {
    if (deck.kind !== 'custom' || deletingDeckId) return;
    if (!window.confirm(`Xóa sổ tay "${deck.title}"? Các từ trong từ điển chung sẽ không bị xóa.`)) {
      return;
    }

    setDeletingDeckId(deck.id);
    setDeleteDeckError('');
    try {
      const res = await fetch('/api/review/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete_deck', deckId: deck.id }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setDeleteDeckError(json.error || 'Không thể xóa sổ tay.');
        return;
      }

      const remaining = notebooks.filter((item) => item.id !== deck.id);
      setNotebooks(remaining);
      if (selectedDeckId === deck.id) {
        setSelectedDeckId(remaining[0]?.id ?? '');
        setActiveMode('list');
      }
    } catch (error) {
      console.error('[ReviewNotebookHub] Không thể xóa sổ tay:', error);
      setDeleteDeckError('Không thể kết nối để xóa sổ tay. Vui lòng thử lại.');
    } finally {
      setDeletingDeckId(null);
    }
  };

  const handleDictionarySearch = async () => {
    const query = dictionaryQuery.trim();
    if (!query) {
      setDictionaryResults([]);
      return;
    }

    setIsSearchingDictionary(true);
    setAddWordError('');
    try {
      const res = await fetch(`/api/vocabulary?q=${encodeURIComponent(query)}`);
      const json = await res.json();
      if (!res.ok) {
        setAddWordError(json.error || 'Không thể tìm trong từ điển.');
        return;
      }
      setDictionaryResults(json.words ?? []);
      setHasSearchedDictionary(true);
    } catch (error) {
      console.error('[ReviewNotebookHub] Không thể tìm từ trong từ điển:', error);
      setAddWordError('Không thể kết nối để tìm từ. Vui lòng thử lại.');
    } finally {
      setIsSearchingDictionary(false);
    }
  };

  const handleAttachDictionaryWord = async (word: DictionaryWord) => {
    if (currentDeck?.kind !== 'custom') return;
    if (word.id < 1 || word.automatic || !word.meanings.length) {
      setNewWordForm({
        hanzi: word.hanzi, pinyin: word.pinyin, meaningVi: word.meanings[0]?.meaningVi ?? '',
        exHanzi: '', exPinyin: '', exVi: '',
      });
      setIsWordPinyinEdited(true);
      setDictionaryResults([]);
      setHasSearchedDictionary(false);
      setAddWordError('');
      return;
    }
    setIsAttachingDictionaryWord(word.id);
    setAddWordError('');
    try {
      const res = await fetch('/api/review/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_dictionary_word',
          deckId: currentDeck.id,
          wordId: word.id,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok || !json.word) {
        setAddWordError(json.error || 'Không thể thêm từ vào sổ tay.');
        return;
      }

      const added: ReviewWordItem = {
        id: Number(json.word.id),
        hanzi: json.word.hanzi,
        pinyin: json.word.pinyin,
        meaningVi: json.word.meaningVi,
        hskLevel: Number(json.word.hskLevel) || 1,
        partOfSpeech: json.word.partOfSpeech || 'Từ vựng',
        status: 'unlearned',
        reps: 0,
      };
      setNotebooks((prev) =>
        prev.map((deck) =>
          deck.id === currentDeck.id && !deck.words.some((item) => item.id === added.id)
            ? { ...deck, words: [added, ...deck.words] }
            : deck,
        ),
      );
    } catch (error) {
      console.error('[ReviewNotebookHub] Không thể thêm từ điển vào sổ tay:', error);
      setAddWordError('Không thể kết nối để thêm từ. Vui lòng thử lại.');
    } finally {
      setIsAttachingDictionaryWord(null);
    }
  };

  function changeSelection(next: ReviewSelection) {
    setSelection(next);
    setPageIndex(!isTextbook && Array.isArray(next) ? next[0] : 0);
    setExpandedWordId(null);
    setSearchQuery('');
    setFcIndex(0);
    setFcFlipped(false);
    setFcShuffledIds(null);
    setPronIndex(0);
    setWriteWordIdx(0);
    setWriteCharIdx(0);
    resetQuiz();
  }

  function goToLesson(index: number) {
    changeSelection([index]);
    workspaceRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function jumpToWordMode(word: ReviewWordItem, targetMode: 'pronunciation' | 'writing' | 'flashcard') {
    let source = deckWords;
    if (!source.some((item) => item.id === word.id)) {
      if (!isTextbook) {
        const index = groups.findIndex((group) => group.words.some((item) => item.id === word.id));
        if (index < 0) return;
        changeSelection([index]);
        source = groups[index].words;
      } else {
        source = selectedWords;
      }
      setWordFilter('all');
      setFcStatusFilter('all');
    }
    const index = source.findIndex((item) => item.id === word.id);
    if (index < 0) return;
    if (targetMode === 'pronunciation') setPronIndex(index);
    if (targetMode === 'writing') {
      setWriteWordIdx(index);
      setWriteCharIdx(0);
    }
    if (targetMode === 'flashcard') {
      setFcStatusFilter(source === deckWords ? wordFilter : 'all');
      setFcOnlyUnlearned(false);
      setFcShuffledIds(null);
      setFcIndex(index);
      setFcFlipped(false);
    }
    setActiveMode(targetMode);
  }

  return (
    <div className="rv-hub">
      {ratingError && <p className="rv-form-error" role="alert">{ratingError}</p>}
      <header className="rv-page-header">
        <div>
          <h1>Ôn tập từ vựng</h1>
          <p>{notebooks.length} sổ tay <span aria-hidden="true">·</span> {allAppWords.length.toLocaleString('vi-VN')} từ vựng</p>
        </div>
        <button
          type="button"
          className="rv-action"
          onClick={() => {
            setCreateDeckError('');
            setIsCreateDeckModalOpen(true);
          }}
        >
          <span aria-hidden="true">+</span> Tạo sổ tay
        </button>
      </header>

      {deleteDeckError && <p className="rv-form-error" role="alert">{deleteDeckError}</p>}

      {currentDeck ? (
        <section className="rv-deck-overview" aria-label="Sổ tay đang ôn">
          <ReviewDeckPicker
            notebooks={notebooks}
            currentDeck={currentDeck}
            groupCount={groups.length}
            onSelect={(id) => {
              setSelectedDeckId(id);
              setExpandedWordId(null);
            }}
          />
          <div className="rv-deck-progress">
            <div><span>Đã thuộc {deckStats.memorized.toLocaleString('vi-VN')} từ</span><strong>{deckStats.pct}%</strong></div>
            <progress value={deckStats.memorized} max={fullDeckWords.length || 1} aria-label="Tiến độ thuộc từ của sổ tay" />
          </div>
          {currentDeck.kind === 'custom' && (
            <button
              type="button"
              className="rv-delete-link"
              disabled={deletingDeckId !== null}
              onClick={() => void handleDeleteDeck(currentDeck)}
            >
              {deletingDeckId ? 'Đang xóa…' : 'Xóa sổ tay này'}
            </button>
          )}
        </section>
      ) : (
        <p className="rv-empty-state">Tạo sổ tay đầu tiên để thêm từ và bắt đầu ôn tập.</p>
      )}

      {currentDeck && (
        <div className="rv-workspace" ref={workspaceRef}>
          <nav className="rv-mode-nav" aria-label="Chế độ ôn tập">
            {REVIEW_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                aria-current={activeMode === mode.id ? 'page' : undefined}
                onClick={() => {
                  if (mode.id === 'flashcard' && wordFilter !== 'all') {
                    setFcStatusFilter(wordFilter);
                    if (!isTextbook) setSelection('all');
                    setFcIndex(0);
                    setFcFlipped(false);
                  }
                  setActiveMode(mode.id);
                }}
              >
                <Icon name={mode.icon} size={17} /> {mode.label}
              </button>
            ))}
          </nav>
          <div className="rv-workspace-tools">
            <div className="rv-workspace-heading">
              <h2>{activeMode === 'list' ? 'Danh sách từ' : REVIEW_MODES.find((mode) => mode.id === activeMode)?.label}</h2>
              {singleLesson && <p>{singleLesson.description}</p>}
            </div>
            <ReviewGroupPicker
              key={currentDeck.id}
              groups={groups}
              isTextbook={isTextbook}
              selection={selection}
              onSelect={changeSelection}
              supplementalCount={currentDeck.supplementalWords?.length ?? 0}
              totalWords={fullDeckWords.length}
              selectedWordCount={selectedWords.length}
            />
          </div>

      {/* ========================================================================
          MÀN 0: CHI TIẾT SỔ TAY TỪ VỰNG
          ======================================================================== */}
      {activeMode === 'list' && currentDeck && (
        <section className="rv-panel">
          <div className="rv-list-toolbar">
            <label className="rv-search-wrap">
              <Icon name="search" size={16} />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setPageIndex(0);
                }}
                placeholder="Tìm chữ Hán, pinyin, nghĩa…"
                aria-label="Tìm từ trong sổ tay"
              />
            </label>
            <div className="rv-toolbar-actions">
              {allFilteredWords.length > 0 && (
                <button
                  type="button"
                  className="rv-action rv-action-primary"
                  onClick={() => {
                    if (!isTextbook) setSelection('all');
                    setFcStatusFilter(wordFilter);
                    setFcOnlyUnlearned(false);
                    setFcIndex(0);
                    setFcFlipped(false);
                    setActiveMode('flashcard');
                  }}
                >
                  <Icon name="layers" size={14} />
                  Ôn với thẻ lật
                </button>
              )}
              <button
                type="button"
                className="rv-action"
                onClick={() => {
                  setAddWordError('');
                  setDictionaryQuery('');
                  setDictionaryResults([]);
                  setHasSearchedDictionary(false);
                  setIsAddModalOpen(true);
                }}
              >
                + Thêm từ
              </button>
            </div>
          </div>

          <div className="rv-list-options">
            <select
              className="rv-filter-select"
              aria-label="Lọc theo trạng thái"
              value={wordFilter}
              onChange={(event) => {
                const status = event.target.value as WordFilter;
                setPageIndex(0);
                setWordFilter(status);
                setFcStatusFilter(status);
              }}
            >
              <option value="all">Tất cả ({listStats.total})</option>
              <option value="unlearned">Chưa thuộc ({listStats.unlearned})</option>
              <option value="learning">Đang ôn ({listStats.learning})</option>
              <option value="memorized">Đã thuộc ({listStats.memorized})</option>
            </select>
            <div className="rv-visibility">
              <label><input type="checkbox" checked={showPinyinList} onChange={(e) => setShowPinyinList(e.target.checked)} /> Pinyin</label>
              <label><input type="checkbox" checked={showMeaningList} onChange={(e) => setShowMeaningList(e.target.checked)} /> Nghĩa Việt</label>
            </div>
          </div>

          <div className="rv-word-cards">
            {filteredWords.map((word, index) => {
              const expanded = expandedWordId === word.id;
              const ex = expanded ? getWordExample(word) : null;
              return (
                <article key={word.id} className="rv-word-row">
                  {showLessons && !singleLesson && filteredWords[index - 1]?.lessonNumber !== word.lessonNumber && (
                    <h3 className="rv-lesson-divider">Bài {word.lessonNumber} · {currentDeck.lessons?.find((lesson) => lesson.number === word.lessonNumber)?.title}</h3>
                  )}
                  <div className="rv-word-line">
                    <div className="rv-word-reading">
                      <button
                        type="button"
                        className="rv-word-hanzi"
                        onClick={() => jumpToWordMode(word, 'writing')}
                        title="Luyện viết từ này"
                      >
                        {word.hanzi}
                      </button>
                      <button
                        type="button"
                        className="rv-icon-btn"
                        onClick={() =>
                          speech.speak(word.hanzi, { key: `list-w-${word.id}` })
                        }
                        aria-label="Nghe phát âm"
                        title="Nghe phát âm"
                      >
                        <Icon name="volume" size={16} />
                      </button>
                      {showPinyinList && <span className="rv-word-pinyin">{word.pinyin}</span>}
                    </div>
                    <div className="rv-word-definition">
                      {showMeaningList && <p>{word.meaningVi}</p>}
                      {word.partOfSpeech && word.partOfSpeech !== 'Từ vựng' && <small>{word.partOfSpeech}</small>}
                    </div>
                    <div className="rv-row-actions">
                      <button
                        type="button"
                        className="rv-memory-toggle"
                        aria-pressed={word.status === 'memorized'}
                        aria-label={`Đánh dấu đã thuộc từ ${word.hanzi}`}
                        title={word.status === 'memorized' ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'}
                        onClick={() => updateWordRating(word, word.status === 'memorized' ? 'again' : 'good')}
                      >
                        <span className={`rv-memory-mark is-${word.status}`} aria-hidden="true">
                          {word.status === 'memorized' && <Icon name="check" size={12} />}
                        </span>
                        <span className="rv-memory-label">{word.status === 'memorized' ? 'Đã thuộc' : word.status === 'learning' ? 'Đang ôn' : 'Chưa thuộc'}</span>
                      </button>
                      <button
                        type="button"
                        className="rv-expand-word"
                        aria-expanded={expanded}
                        aria-label={`Chi tiết từ ${word.hanzi}`}
                        title="Ví dụ và luyện tập"
                        onClick={() => setExpandedWordId(expanded ? null : word.id)}
                      >
                        <Icon name="chevron-down" size={17} />
                      </button>
                    </div>
                  </div>
                  {ex && (
                    <div className="rv-word-detail">
                      <div className="rv-word-example">
                        <div className="rv-example-zh">
                          <span lang="zh">{ex.hanzi}</span>
                          <button
                            type="button"
                            className="rv-example-audio"
                            onClick={() => speech.speak(ex.hanzi, { key: `list-ex-${word.id}` })}
                            aria-label="Nghe câu ví dụ"
                            title="Nghe câu ví dụ"
                          >
                            <Icon name="volume" size={15} />
                          </button>
                        </div>
                        {showPinyinList && <div className="rv-example-py">{ex.pinyin}</div>}
                        {showMeaningList && <div className="rv-example-vi">{ex.meaningVi}</div>}
                      </div>
                      <div className="rv-quick-practice-btns">
                        <button
                          type="button"
                          className="rv-mini-practice-btn"
                          onClick={() => jumpToWordMode(word, 'pronunciation')}
                          title="Luyện phát âm từ này"
                        >
                          <Icon name="mic" size={14} />
                          Phát âm
                        </button>
                        <button
                          type="button"
                          className="rv-mini-practice-btn"
                          onClick={() => jumpToWordMode(word, 'writing')}
                          title="Luyện viết chữ Hán này"
                        >
                          <Icon name="pen" size={14} />
                          Luyện viết
                        </button>
                        <button
                          type="button"
                          className="rv-mini-practice-btn"
                          onClick={() => jumpToWordMode(word, 'flashcard')}
                          title="Mở thẻ Flashcard"
                        >
                          <Icon name="layers" size={14} />
                          Thẻ lật
                        </button>
                        <button
                          type="button"
                          className="rv-mini-practice-btn"
                          onClick={() =>
                            openQuickDictionaryLookup(word.hanzi, {
                              hanzi: word.hanzi,
                              pinyin: word.pinyin,
                              meaningVi: word.meaningVi,
                              partOfSpeech: word.partOfSpeech,
                              hskLevel: word.hskLevel,
                            })
                          }
                          title="Tra chi tiết từ này"
                        >
                          <Icon name="book" size={14} />
                          Tra từ
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}

            {filteredWords.length === 0 && (
              <div className="rv-empty-state">
                <p>{listStats.total ? 'Không tìm thấy từ phù hợp.' : 'Sổ tay còn trống. Chọn “Thêm từ” để bắt đầu.'}</p>
                {listStats.total > 0 && (
                  <button
                    type="button"
                    className="rv-btn-secondary"
                    onClick={() => {
                      setWordFilter('all');
                      setFcStatusFilter('all');
                      setSearchQuery('');
                    }}
                  >
                    Xóa bộ lọc
                  </button>
                )}
              </div>
            )}
          </div>

          {singleLesson && Array.isArray(selection) && (
            <div className="rv-pagination-bar">
              <button
                type="button"
                className="rv-btn-secondary"
                disabled={selection[0] === 0}
                onClick={() => goToLesson(selection[0] - 1)}
              >
                ← Bài trước
              </button>
              <span className="rv-pagination-info">{singleLesson.label} / {groups.length}</span>
              <button
                type="button"
                className="rv-btn-secondary"
                disabled={selection[0] === groups.length - 1}
                onClick={() => goToLesson(selection[0] + 1)}
              >
                Bài sau →
              </button>
            </div>
          )}

          {totalFilteredPages > 1 && (
            <div className="rv-pagination-bar">
              <button
                type="button"
                className="rv-btn-secondary"
                disabled={safePageIndex <= 0}
                onClick={() => setPageIndex(safePageIndex - 1)}
              >
                ← {isTextbook ? 'Trang trước' : 'Chặng trước'}
              </button>
              <span className="rv-pagination-info">
                {isTextbook ? 'Trang' : 'Chặng'} {safePageIndex + 1} / {totalFilteredPages} · {allFilteredWords.length} từ
              </span>
              <button
                type="button"
                className="rv-btn-secondary"
                disabled={safePageIndex >= totalFilteredPages - 1}
                onClick={() => setPageIndex(safePageIndex + 1)}
              >
                {isTextbook ? 'Trang sau' : 'Chặng tiếp theo'} →
              </button>
            </div>
          )}
        </section>
      )}

      {/* ========================================================================
          MÀN 1: ÔN TẬP (QUIZ / TRẮC NGHIỆM & ĐIỀN TỪ THÔNG MINH)
          ======================================================================== */}
      {activeMode === 'quiz' && (
        <section className="rv-panel">
          <div className="rv-submode-bar">
            <label className="rv-quiz-kind">
              Dạng câu hỏi
              <select className="rv-filter-select" value={quizType} onChange={(event) => resetQuiz(event.target.value as QuizQuestionType)}>
                <option value="mixed">Tổng hợp</option>
                <option value="hanzi_to_vi">Nhìn chữ, chọn nghĩa</option>
                <option value="vi_to_hanzi">Nhìn nghĩa, chọn chữ</option>
                <option value="audio_to_hanzi">Nghe âm, chọn từ</option>
                <option value="fill_example">Điền từ vào câu</option>
              </select>
            </label>
            <div className="rv-quiz-score-badges">
              <span className="rv-combo-badge">Chuỗi đúng · {quizCombo}</span>
              <span className="rv-score-badge">
                Đúng {quizHistory.filter((h) => h.isCorrect).length}/{quizQuestions.length}
              </span>
            </div>
          </div>

          {quizQuestions.length === 0 ? (
            <p className="rv-empty-state">Chưa có từ để tạo câu hỏi trong lựa chọn này.</p>
          ) : !isQuizFinished && currentQuestion ? (
            <div className="rv-quiz-stage">
              <div className="rv-quiz-progress-head">
                <span>
                  Câu hỏi <strong>{quizIdx + 1}</strong> / {quizQuestions.length}
                </span>
                <div className="rv-quiz-progress-bar">
                  <span
                    style={{
                      width: `${Math.round(((quizIdx + 1) / quizQuestions.length) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Đề bài theo từng dạng câu hỏi */}
              <div className="rv-quiz-prompt-card">
                {currentQuestion.type === 'hanzi_to_vi' && (
                  <>
                    <span className="rv-prompt-tag">Chọn nghĩa tiếng Việt đúng cho từ sau:</span>
                    <div className="rv-prompt-hanzi-row">
                      <h3 className="rv-prompt-hanzi">{currentQuestion.word.hanzi}</h3>
                      <button
                        type="button"
                        className="rv-audio-circle"
                        onClick={() =>
                          speech.speak(currentQuestion.word.hanzi, {
                            key: `q-${currentQuestion.word.id}`,
                          })
                        }
                      >
                        <Icon name="volume" size={20} />
                      </button>
                    </div>
                    <p className="rv-prompt-pinyin">[{currentQuestion.word.pinyin}]</p>
                  </>
                )}

                {currentQuestion.type === 'vi_to_hanzi' && (
                  <>
                    <span className="rv-prompt-tag">Từ tiếng Trung nào mang ý nghĩa sau?</span>
                    <h3 className="rv-prompt-vi">“{currentQuestion.word.meaningVi}”</h3>
                    <p className="rv-prompt-pos">{currentQuestion.word.partOfSpeech}</p>
                  </>
                )}

                {currentQuestion.type === 'audio_to_hanzi' && (
                  <>
                    <span className="rv-prompt-tag">Nghe phát âm và chọn đúng chữ Hán:</span>
                    <button
                      type="button"
                      className="rv-big-listen-btn"
                      onClick={() =>
                        speech.speak(currentQuestion.word.hanzi, {
                          key: `qa-${currentQuestion.word.id}`,
                        })
                      }
                    >
                      <Icon name="volume" size={28} />
                      <span>Bấm để nghe lại phát âm</span>
                    </button>
                  </>
                )}

                {currentQuestion.type === 'fill_example' && (
                  <>
                    <span className="rv-prompt-tag">
                      Điền từ phù hợp vào chỗ trống (gõ chữ Hán hoặc Pinyin):
                    </span>
                    <h3 className="rv-prompt-sentence">{currentQuestion.blankedSentence}</h3>
                    <p className="rv-prompt-vi">
                      Dịch: “{getWordExample(currentQuestion.word).meaningVi}”
                    </p>
                    <p className="rv-prompt-hint">
                      Gợi ý nghĩa từ cần điền: <strong>{currentQuestion.word.meaningVi}</strong>
                    </p>
                  </>
                )}
              </div>

              {/* Khu vực trả lời */}
              {currentQuestion.type === 'fill_example' ? (
                <div className="rv-fill-box">
                  <input
                    type="text"
                    value={quizFillInput}
                    disabled={quizFillSubmitted}
                    onChange={(e) => setQuizFillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCheckFillQuiz();
                    }}
                    placeholder="Nhập chữ Hán (ví dụ: 喜欢) hoặc Pinyin..."
                    className="rv-fill-input"
                  />
                  {!quizFillSubmitted && (
                    <button
                      type="button"
                      className="rv-btn-primary"
                      onClick={handleCheckFillQuiz}
                      disabled={!quizFillInput.trim()}
                    >
                      Kiểm tra đáp án
                    </button>
                  )}
                </div>
              ) : (
                <div className="rv-quiz-options">
                  {currentQuestion.options.map((opt, optIdx) => {
                    const isAnswered = quizSelectedOpt !== null;
                    const isCorrectOpt = optIdx === currentQuestion.correctIndex;
                    const isChosen = quizSelectedOpt === optIdx;

                    let stateClass = '';
                    if (isAnswered) {
                      if (isCorrectOpt) stateClass = ' is-correct';
                      else if (isChosen) stateClass = ' is-wrong';
                    }

                    return (
                      <button
                        key={`${opt.id}-${optIdx}`}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectQuizOption(optIdx)}
                        className={`rv-quiz-option${stateClass}`}
                      >
                        <span className="rv-opt-letter">
                          {['A', 'B', 'C', 'D'][optIdx]}
                        </span>
                        <div className="rv-opt-content">
                          {currentQuestion.type === 'hanzi_to_vi' ? (
                            <span className="rv-opt-vi">{opt.meaningVi}</span>
                          ) : (
                            <>
                              <span className="rv-opt-hanzi">{opt.hanzi}</span>
                              <span className="rv-opt-pinyin">{opt.pinyin}</span>
                            </>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Hộp giải thích sau khi trả lời */}
              {(quizSelectedOpt !== null || quizFillSubmitted) && (
                <div className="rv-quiz-feedback">
                  <div className="rv-feedback-info">
                    <div className="rv-feedback-word">
                      <strong>{currentQuestion.word.hanzi}</strong> [{currentQuestion.word.pinyin}] —{' '}
                      <span>{currentQuestion.word.meaningVi}</span>
                    </div>
                    <div className="rv-feedback-example">
                      Ví dụ: {getWordExample(currentQuestion.word).hanzi} (
                      {getWordExample(currentQuestion.word).meaningVi})
                    </div>
                  </div>
                  <button
                    type="button"
                    className="rv-btn-primary"
                    onClick={handleNextQuizQuestion}
                  >
                    {quizIdx < quizQuestions.length - 1 ? 'Câu tiếp theo →' : 'Xem kết quả tổng kết'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Màn hình hoàn thành bài Ôn tập */
            <div className="rv-quiz-summary">
              <div className="rv-summary-circle">
                <strong>
                  {quizQuestions.length > 0
                    ? Math.round(
                        (quizHistory.filter((h) => h.isCorrect).length /
                          quizQuestions.length) *
                          100,
                      )
                    : 100}
                  %
                </strong>
                <span>Chính xác</span>
              </div>
              <h3>Hoàn thành bài Ôn tập {currentDeck?.title}!</h3>
              <p>
                Bạn đã trả lời đúng{' '}
                <strong>{quizHistory.filter((h) => h.isCorrect).length}</strong> trên tổng số{' '}
                <strong>{quizQuestions.length}</strong> câu hỏi.
              </p>

              <div className="rv-summary-actions">
                <button
                  type="button"
                  className="rv-btn-primary"
                  onClick={handleSaveQuizSession}
                  disabled={quizSessionSaved || isSavingQuizSession}
                  aria-busy={isSavingQuizSession}
                >
                  <Icon name="check" size={16} />
                  {isSavingQuizSession
                    ? 'Đang lưu kết quả...'
                    : quizSessionSaved
                    ? 'Đã ghi nhận vào tiến độ học hôm nay!'
                    : 'Lưu kết quả & Cộng tiến độ học tập'}
                </button>
                {quizSessionSaveError && <p className="rv-form-error" role="alert">{quizSessionSaveError}</p>}
                <button
                  type="button"
                  className="rv-btn-secondary"
                  onClick={() => resetQuiz()}
                >
                  <Icon name="rotate" size={16} />
                  Làm đề ôn tập mới
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ========================================================================
          MÀN 2: PHÁT ÂM (LUYỆN ĐỌC, THU ÂM MICRO & CHẤM ĐIỂM GIỌNG NÓI)
          ======================================================================== */}
      {activeMode === 'pronunciation' && currentPronWord && (
        <section className="rv-panel">
          <div className="rv-two-col-practice">
            {/* Cột trái: Danh sách từ trong sổ tay & điểm phát âm */}
            <aside className="rv-side-wordlist">
              <div className="rv-side-head">
                <h3>Danh sách luyện phát âm</h3>
                <span>{deckWords.length} từ</span>
              </div>
              <div className="rv-side-scroll">
                {deckWords.map((w, idx) => (
                    <button
                      key={w.id}
                      type="button"
                      className={`rv-side-word-btn${idx === pronIndex ? ' is-active' : ''}`}
                      onClick={() => setPronIndex(idx)}
                    >
                      <div className="rv-side-word-left">
                        <span className="rv-side-hanzi">{w.hanzi}</span>
                        <span className="rv-side-pinyin">{w.pinyin}</span>
                      </div>
                    </button>
                ))}
              </div>
            </aside>

            {/* Cột phải: Sân khấu luyện phát âm */}
            <div className="rv-pron-stage">
              <div className="rv-pron-top-controls">
                <div className="rv-submode-pills">
                  <button
                    type="button"
                    className={`rv-submode-pill${pronTargetMode === 'word' ? ' is-active' : ''}`}
                    onClick={() => setPronTargetMode('word')}
                  >
                    Từ vựng
                  </button>
                  <button
                    type="button"
                    className={`rv-submode-pill${pronTargetMode === 'sentence' ? ' is-active' : ''}`}
                    onClick={() => setPronTargetMode('sentence')}
                  >
                    Câu ví dụ
                  </button>
                </div>

                <span className="rv-step-counter">
                  Từ {pronIndex + 1} / {deckWords.length}
                </span>
              </div>

              <div className="rv-pron-card">
                <span className="rv-pron-badge">{currentDeck?.badge} · Chuẩn Phổ thông</span>
                <p className="lx-ruby" lang="zh-CN">
                  <span className="lx-sr-only">{pronTargetText}</span>
                  {pronTokens.map((token, i) =>
                    token.index < 0 ? (
                      <span key={i} className="lx-ruby-punct" aria-hidden="true">
                        {token.char}
                      </span>
                    ) : (
                      <ruby
                        key={i}
                        aria-hidden="true"
                        className={
                          pronComparison && !pronComparison.uncertain && !pronComparison.hits[token.index]
                            ? 'is-miss'
                            : undefined
                        }
                      >
                        {token.char}
                        <rt>{token.pinyin}</rt>
                      </ruby>
                    ),
                  )}
                </p>
                <p className="rv-pron-meaning">{pronTargetMeaning}</p>
                <ToneExercise
                  targets={pronToneTargets}
                  selected={pronToneIndex}
                  onSelect={(index) => {
                    speech.stop();
                    setPronToneSelection({ key: pronKey, index });
                  }}
                />

                {/* Bộ nút nghe giọng mẫu bản xứ */}
                <div className="rv-listen-row">
                  <button
                    type="button"
                    className="rv-btn-listen"
                    disabled={!speech.supported || pronBusy}
                    onClick={() =>
                      speech.activeKey === pronModelKey
                        ? speech.stop()
                        : speech.speak(pronModelText, {
                            key: pronModelKey,
                            pinyin: pronModelPinyin,
                            rate: 0.9,
                          })
                    }
                  >
                    <Icon name={speech.activeKey === pronModelKey ? 'stop' : 'volume'} size={18} />
                    {pronToneTarget ? 'Nghe âm tiết' : 'Nghe mẫu'}
                  </button>
                  <button
                    type="button"
                    className="rv-btn-listen is-slow"
                    disabled={!speech.supported || pronBusy}
                    onClick={() =>
                      speech.activeKey === `${pronModelKey}:slow`
                        ? speech.stop()
                        : speech.speak(pronModelText, {
                            key: `${pronModelKey}:slow`,
                            pinyin: pronModelPinyin,
                            rate: 0.6,
                          })
                    }
                  >
                    <Icon name={speech.activeKey === `${pronModelKey}:slow` ? 'stop' : 'headphones'} size={18} />
                    Đọc chậm (0.6x)
                  </button>
                </div>

                <VoiceNotice speech={speech} />

                {/* Khu vực bấm Micro thu âm (đồng bộ cơ chế chấm phát âm trên thiết bị như /speaking) */}
                <div className="rv-mic-zone">
                  <button
                    type="button"
                    className={`rv-mic-button${isRecordingPron ? ' is-recording' : ''}`}
                    onClick={handlePronMic}
                    disabled={!pronSupport?.record || (pronBusy && !isRecordingPron)}
                    aria-label={pronMicLabel}
                  >
                    <Icon name={isRecordingPron ? 'stop' : 'mic'} size={28} />
                  </button>
                  <span className="rv-mic-caption" aria-live="polite">
                    {pronMicLabel}
                  </span>
                  <p className="rv-feedback-line" role="note">
                    {pronSupport?.record === false
                      ? 'Micro cần quyền truy cập và trang HTTPS hoặc localhost.'
                      : pronToneTarget
                        ? toneExerciseHint(pronToneTarget)
                        : 'Mô hình chấm phát âm trên thiết bị. Lần đầu cần tải dữ liệu khoảng 76 MB.'}
                  </p>
                </div>

                {(pronComparison || pronMessage || recordedAudioUrl) && (
                  <div className="rv-pron-result-box">
                    {pronComparison && (
                      <div role="status">
                        <p className="rv-recognized-line">Máy nghe được <strong lang="zh-CN">{pronComparison.transcript}</strong></p>
                        <p className="rv-feedback-line">{describeComparison(pronComparison)}</p>
                      </div>
                    )}
                    {pronMessage && <p className="rv-feedback-line" role="status">{pronMessage}</p>}

                    {recordedAudioUrl && (
                      <div className="rv-audio-playback">
                        <span>Bản thu giọng của bạn:</span>
                        <audio controls src={recordedAudioUrl} className="rv-audio-player" />
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="rv-stage-nav-footer">
                <button
                  type="button"
                  className="rv-btn-secondary"
                  disabled={pronIndex === 0}
                  onClick={() => setPronIndex((i) => Math.max(0, i - 1))}
                >
                  ← Từ trước
                </button>
                <button
                  type="button"
                  className="rv-btn-primary"
                  disabled={pronIndex >= deckWords.length - 1}
                  onClick={() => setPronIndex((i) => i + 1)}
                >
                  Từ tiếp theo →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================
          MÀN 3: LUYỆN VIẾT (THỨ TỰ NÉT BÚT ĐỎ & BẢNG VẼ CANVAS TRỰC TIẾP)
          ======================================================================== */}
      {activeMode === 'writing' && currentWriteWord && (
        <section className="rv-panel">
          <div className="rv-two-col-practice">
            {/* Cột trái: Danh sách từ trong sổ tay */}
            <aside className="rv-side-wordlist">
              <div className="rv-side-head">
                <h3>Danh sách từ luyện viết</h3>
                <span>{deckWords.length} từ</span>
              </div>
              <div className="rv-side-scroll">
                {deckWords.map((w, idx) => {
                  const chars = Array.from(w.hanzi).filter((ch) =>
                    /[\u3400-\u9fff\uF900-\uFAFF]/.test(ch),
                  );
                  const allCharsWritten =
                    chars.length > 0 && chars.every((c) => writtenCharSet.has(c));

                  return (
                    <button
                      key={w.id}
                      type="button"
                      className={`rv-side-word-btn${idx === writeWordIdx ? ' is-active' : ''}`}
                      onClick={() => {
                        setWriteWordIdx(idx);
                        setWriteCharIdx(0);
                      }}
                    >
                      <div className="rv-side-word-left">
                        <span className="rv-side-hanzi">{w.hanzi}</span>
                        <span className="rv-side-pinyin">
                          {w.pinyin} · {w.meaningVi}
                        </span>
                      </div>
                      {allCharsWritten ? (
                        <span className="rv-side-score is-high">Đã viết ✓</span>
                      ) : (
                        <span className="rv-side-untested">{chars.length} chữ</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Cột phải: Khu vực luyện viết từng chữ Hán */}
            <div className="rv-writing-stage">
              <div className="rv-writing-word-banner">
                <div className="rv-writing-word-meta">
                  <div className="rv-writing-word-title">
                    <h3>{currentWriteWord.hanzi}</h3>
                    <span className="rv-writing-word-py">[{currentWriteWord.pinyin}]</span>
                    <button
                      type="button"
                      className="rv-icon-btn"
                      onClick={() =>
                        speech.speak(currentWriteWord.hanzi, {
                          key: `wr-${currentWriteWord.id}`,
                        })
                      }
                    >
                      <Icon name="volume" size={16} />
                    </button>
                  </div>
                  <p className="rv-writing-word-vi">
                    Nghĩa: <strong>{currentWriteWord.meaningVi}</strong>
                  </p>
                </div>

                {/* Các tab tách từng chữ Hán trong từ (ví dụ: 潜 -> 移 -> 默 -> 化) */}
                <div className="rv-char-tabs">
                  {currentWordChars.map((ch, idx) => (
                    <button
                      key={`${ch}-${idx}`}
                      type="button"
                      className={`rv-char-tab${idx === writeCharIdx ? ' is-active' : ''}${writtenCharSet.has(ch) ? ' is-done' : ''}`}
                      onClick={() => setWriteCharIdx(idx)}
                    >
                      <span className="rv-char-tab-hanzi">{ch}</span>
                      <span className="rv-char-tab-num">
                        Chữ {idx + 1}/{currentWordChars.length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rv-writing-boards">
                {/* Bảng 1: Minh họa thứ tự nét chuẩn */}
                <div className="rv-board-card">
                  <div className="rv-board-head">
                    <strong>
                      1. Thứ tự nét chuẩn ({totalTargetStrokes > 0 ? `${writeAnimStep + 1}/${totalTargetStrokes} nét` : 'Chữ mẫu'})
                    </strong>
                    <button
                      type="button"
                      className="rv-mini-action-btn"
                      onClick={() => {
                        setWriteAnimStep(0);
                        setIsWriteAnimating(true);
                      }}
                    >
                      <Icon name="play" size={13} />
                      Chạy từng nét
                    </button>
                  </div>

                  <div className="rv-board-box">
                    <ReviewHanziCell
                      char={activeWriteChar}
                      strokes={activeCharStrokes}
                      mode={activeCharStrokes && activeCharStrokes.length > 0 ? 'step' : 'master'}
                      stepIndex={writeAnimStep}
                      gridType={writeGridType}
                      size="large"
                    />
                  </div>

                  {activeCharStrokes && activeCharStrokes.length > 0 && (
                    <div className="rv-stroke-step-pills">
                      {activeCharStrokes.map((_, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          className={`rv-stroke-pill${sIdx === writeAnimStep ? ' is-active' : sIdx < writeAnimStep ? ' is-passed' : ''}`}
                          onClick={() => {
                            setIsWriteAnimating(false);
                            setWriteAnimStep(sIdx);
                          }}
                        >
                          Nét {sIdx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bảng 2: Viết tay trực tiếp trên Canvas */}
                <div className="rv-board-card">
                  <div className="rv-board-head">
                    <strong>
                      2. Bảng tập viết tay ({userDrawnStrokes}
                      {totalTargetStrokes > 0 ? `/${totalTargetStrokes}` : ''} nét đã viết)
                    </strong>
                    <div className="rv-board-tools">
                      <button
                        type="button"
                        className="rv-mini-action-btn"
                        onClick={() => setWriteShowTrace((v) => !v)}
                      >
                        {writeShowTrace ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}
                      </button>
                      <button
                        type="button"
                        className="rv-mini-action-btn is-danger"
                        onClick={clearWriteCanvas}
                      >
                        Xóa viết lại
                      </button>
                    </div>
                  </div>

                  <div className="rv-board-box is-canvas-container">
                    <ReviewHanziCell
                      char={activeWriteChar}
                      strokes={activeCharStrokes}
                      mode={writeShowTrace ? 'trace' : 'blank'}
                      gridType={writeGridType}
                      size="large"
                    />
                    <canvas
                      ref={writeCanvasRef}
                      width={600}
                      height={600}
                      className="rv-write-canvas"
                      onPointerDown={onCanvasPointerDown}
                      onPointerMove={onCanvasPointerMove}
                      onPointerUp={onCanvasPointerUp}
                      onPointerCancel={onCanvasPointerUp}
                    />
                  </div>

                  <div className="rv-canvas-toolbar">
                    <div className="rv-grid-selector">
                      {(
                        [
                          { id: 'mizige', label: 'Ô Mễ' },
                          { id: 'tianzige', label: 'Ô Điền' },
                          { id: 'fangge', label: 'Ô Vuông' },
                        ] as { id: GridType; label: string }[]
                      ).map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          className={`rv-mini-pill${writeGridType === g.id ? ' is-active' : ''}`}
                          onClick={() => setWriteGridType(g.id)}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>

                    <div className="rv-ink-selector">
                      {[
                        { color: '#163124', name: 'Mực xanh tùng' },
                        { color: '#0f172a', name: 'Mực đen' },
                        { color: '#e11d48', name: 'Mực đỏ' },
                      ].map((ink) => (
                        <button
                          key={ink.color}
                          type="button"
                          className={`rv-ink-dot${writeBrushColor === ink.color ? ' is-active' : ''}`}
                          style={{ backgroundColor: ink.color }}
                          onClick={() => setWriteBrushColor(ink.color)}
                          title={ink.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dải phân rã từng nét bên dưới */}
              {activeCharStrokes && activeCharStrokes.length > 0 && (
                <div className="rv-stroke-decomposition">
                  <span className="rv-decomp-label">
                    Phân rã từng bước nét chữ <strong>{activeWriteChar}</strong>:
                  </span>
                  <div className="rv-decomp-row" style={{ flexWrap: 'wrap' }}>
                    {activeCharStrokes.map((_, idx) => (
                      <ReviewHanziCell
                        key={idx}
                        char={activeWriteChar}
                        strokes={activeCharStrokes}
                        mode="step"
                        stepIndex={idx}
                        gridType={writeGridType}
                        size="small"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="rv-stage-nav-footer">
                <button
                  type="button"
                  className="rv-btn-secondary"
                  disabled={writeWordIdx === 0 && writeCharIdx === 0}
                  onClick={() => {
                    if (writeCharIdx > 0) setWriteCharIdx((i) => i - 1);
                    else if (writeWordIdx > 0) {
                      setWriteWordIdx((i) => i - 1);
                      setWriteCharIdx(0);
                    }
                  }}
                >
                  ← Quay lại
                </button>
                <button
                  type="button"
                  className="rv-btn-primary"
                  onClick={handleMarkCharDone}
                >
                  <Icon name="check" size={16} />
                  {writeCharIdx < currentWordChars.length - 1
                    ? `Hoàn thành chữ "${activeWriteChar}" · Sang chữ tiếp →`
                    : 'Hoàn thành từ này · Qua từ tiếp theo →'}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================
          MÀN 4: FLASHCARD (THẺ LẬT 2 MẶT, AUTO-PLAY, SHUFFLE, ĐÁNH GIÁ SRS)
          ======================================================================== */}
      {activeMode === 'flashcard' && (
        <section className="rv-panel">
          <div className="rv-fc-toolbar">
            <details className="rv-fc-settings">
              <summary><Icon name="settings" size={16} /> Tùy chọn thẻ <Icon name="chevron-down" size={14} /></summary>
              <div className="rv-fc-toggles">
                {(['unlearned', 'learning', 'memorized'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`rv-toggle-chip${fcStatusFilter === status ? ' is-on' : ''}`}
                    onClick={() => {
                      setFcStatusFilter((v) => (v === status ? 'all' : status));
                      setFcOnlyUnlearned(false);
                      setFcIndex(0);
                    }}
                  >
                    {fcStatusFilter === status ? '✓ ' : ''}
                    {status === 'unlearned' ? 'Chưa thuộc' : status === 'learning' ? 'Đang ôn' : 'Đã thuộc'}
                  </button>
                ))}
                <button
                  type="button"
                  className={`rv-toggle-chip${fcOnlyUnlearned ? ' is-on' : ''}`}
                  onClick={() => {
                    setFcOnlyUnlearned((v) => !v);
                    setFcIndex(0);
                    setFcFlipped(false);
                    setFcShuffledIds(null);
                  }}
                >
                  {fcOnlyUnlearned ? '✓ ' : ''}Chỉ từ chưa thuộc
                </button>
                <button
                  type="button"
                  className={`rv-toggle-chip${fcReverseFace ? ' is-on' : ''}`}
                  onClick={() => setFcReverseFace((v) => !v)}
                >
                  {fcReverseFace ? '✓ ' : ''}Đảo mặt (Việt → Trung)
                </button>
                <button
                  type="button"
                  className={`rv-toggle-chip${fcAutoSpeak ? ' is-on' : ''}`}
                  onClick={() => setFcAutoSpeak((v) => !v)}
                >
                  {fcAutoSpeak ? '✓ ' : ''}Tự động phát âm
                </button>
                <button
                  type="button"
                  className={`rv-toggle-chip${fcAutoPlay ? ' is-on' : ''}`}
                  onClick={() => setFcAutoPlay((v) => !v)}
                >
                  {fcAutoPlay ? 'Dừng tự động lật' : 'Tự động lật thẻ'}
                </button>
                <button
                  type="button"
                  className="rv-toggle-chip"
                  onClick={handleShuffleFlashcards}
                >
                  Xáo trộn thẻ
                </button>
              </div>
            </details>

            <span className="rv-step-counter">
              Thẻ <strong>{flashcardList.length > 0 ? fcIndex + 1 : 0}</strong> / {flashcardList.length}
            </span>
          </div>

          <div className="rv-fc-stage">
            {!currentFlashcard ? (
              <p className="rv-empty-state">Không có thẻ phù hợp với bộ lọc hiện tại.</p>
            ) : (
              <>
            <div
              className={`rv-flashcard-box is-${currentFlashcard.status}${fcFlipped ? ' is-flipped' : ''}`}
              onClick={() => setFcFlipped((v) => !v)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  setFcFlipped((v) => !v);
                }
              }}
            >
              {!fcFlipped ? (
                /* MẶT TRƯỚC THẺ FLASHCARD */
                <div className="rv-fc-face is-front">
                  <div className="rv-fc-card-top">
                    <span className="rv-fc-deck-tag">{currentDeck?.badge}</span>
                    <button
                      type="button"
                      className="rv-fc-speaker-btn"
                      aria-label="Phát âm từ này"
                      title="Phát âm"
                      onClick={(e) => {
                        e.stopPropagation();
                        speech.speak(currentFlashcard.hanzi, {
                          key: `fc-front-${currentFlashcard.id}`,
                        });
                      }}
                    >
                      <Icon name="volume" size={18} />
                    </button>
                  </div>

                  <div className="rv-fc-center">
                    {!fcReverseFace ? (
                      <>
                        <h3 className="rv-fc-big-hanzi">{currentFlashcard.hanzi}</h3>
                        {fcShowHint && (
                          <div className="rv-fc-hint-row" onClick={(e) => e.stopPropagation()}>
                            <p className="rv-fc-hint-pinyin">[{currentFlashcard.pinyin}]</p>
                            <button
                              type="button"
                              className="rv-fc-hint-btn"
                              aria-pressed="true"
                              onClick={() => setFcShowHint(false)}
                            >
                              Ẩn gợi ý
                            </button>
                          </div>
                        )}
                        {!fcShowHint && (
                          <button
                            type="button"
                            className="rv-fc-hint-btn"
                            aria-pressed="false"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFcShowHint(true);
                            }}
                          >
                            Xem gợi ý Pinyin
                          </button>
                        )}
                      </>
                    ) : (
                      <>
                        <span className="rv-fc-prompt-label">Hãy nhớ lại chữ Hán của nghĩa:</span>
                        <h3 className="rv-fc-big-vi">“{currentFlashcard.meaningVi}”</h3>
                      </>
                    )}

                  </div>

                  <div className="rv-fc-card-foot">
                    <span>Nhấn vào thẻ hoặc bấm phím Space để lật mặt sau ↻</span>
                    <span className={`rv-fc-status-dot is-${currentFlashcard.status}`}>
                      {currentFlashcard.status === 'memorized'
                        ? 'Đã thuộc'
                        : currentFlashcard.status === 'learning'
                          ? 'Đang ôn'
                          : 'Chưa thuộc'}
                    </span>
                  </div>
                </div>
              ) : (
                /* MẶT SAU THẺ FLASHCARD */
                <div className="rv-fc-face is-back">
                  <div className="rv-fc-card-top">
                    <span className="rv-fc-deck-tag">Nghĩa và ví dụ</span>
                    <button
                      type="button"
                      className="rv-mini-action-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        jumpToWordMode(currentFlashcard, 'writing');
                      }}
                    >
                      <Icon name="pen" size={13} />
                      Tập viết từ này
                    </button>
                  </div>

                  <div className="rv-fc-back-content">
                    <div className="rv-fc-back-head">
                      <h3 className="rv-fc-back-hanzi">{currentFlashcard.hanzi}</h3>
                      <span className="rv-fc-back-pinyin">[{currentFlashcard.pinyin}]</span>
                      <span className="rv-fc-part-of-speech">{currentFlashcard.partOfSpeech}</span>
                      <button
                        type="button"
                        className="rv-icon-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          speech.speak(currentFlashcard.hanzi, {
                            key: `fc-back-${currentFlashcard.id}`,
                          });
                        }}
                      >
                        <Icon name="volume" size={18} />
                      </button>
                    </div>

                    <p className="rv-fc-back-meaning">{currentFlashcard.meaningVi}</p>

                    <div
                      className="rv-fc-example-card"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="rv-fc-ex-top">
                        <strong>Câu ví dụ:</strong>
                        <button
                          type="button"
                          className="rv-example-audio"
                          onClick={() =>
                            speech.speak(getWordExample(currentFlashcard).hanzi, {
                              key: `fc-ex-${currentFlashcard.id}`,
                            })
                          }
                        >
                          <Icon name="volume" size={15} />
                          Nghe câu
                        </button>
                      </div>
                      <p className="rv-fc-ex-zh">{getWordExample(currentFlashcard).hanzi}</p>
                      <p className="rv-fc-ex-py">{getWordExample(currentFlashcard).pinyin}</p>
                      <p className="rv-fc-ex-vi">{getWordExample(currentFlashcard).meaningVi}</p>
                    </div>
                  </div>

                  <div className="rv-fc-card-foot">
                    <span>Hãy chọn mức độ ghi nhớ bên dưới để chuyển sang thẻ tiếp theo</span>
                  </div>
                </div>
              )}
            </div>

            {/* 4 Nút đánh giá mức độ nhớ (SRS) */}
            <div className="rv-srs-buttons">
              <button
                type="button"
                className="rv-srs-btn is-again"
                onClick={() => handleFlashcardRate('again')}
              >
                <strong>Chưa thuộc</strong>
                <span>Ôn lại ngay</span>
              </button>
              <button
                type="button"
                className="rv-srs-btn is-hard"
                onClick={() => handleFlashcardRate('hard')}
              >
                <strong>Hơi khó</strong>
                <span>12 giờ sau</span>
              </button>
              <button
                type="button"
                className="rv-srs-btn is-good"
                onClick={() => handleFlashcardRate('good')}
              >
                <strong>Đã thuộc</strong>
                <span>2 ngày sau</span>
              </button>
              <button
                type="button"
                className="rv-srs-btn is-easy"
                onClick={() => handleFlashcardRate('easy')}
              >
                <strong>Thuộc lâu</strong>
                <span>4 ngày sau</span>
              </button>
            </div>

            {/* Điều hướng thẻ trước / sau */}
            <div className="rv-fc-nav-row">
              <button
                type="button"
                className="rv-btn-secondary"
                onClick={() => {
                  setFcFlipped(false);
                  setFcIndex((i) => (i - 1 + flashcardList.length) % flashcardList.length);
                }}
              >
                ← Thẻ trước
              </button>
              <button
                type="button"
                className="rv-btn-secondary"
                onClick={() => setFcFlipped((v) => !v)}
              >
                Lật thẻ (Space)
              </button>
              <button
                type="button"
                className="rv-btn-secondary"
                onClick={() => {
                  setFcFlipped(false);
                  setFcIndex((i) => (i + 1) % flashcardList.length);
                }}
              >
                Thẻ tiếp theo →
              </button>
            </div>
              </>
            )}
          </div>
        </section>
      )}

          {((activeMode === 'pronunciation' && !currentPronWord) || (activeMode === 'writing' && !currentWriteWord)) && (
            <p className="rv-empty-state">Chưa có từ để luyện trong lựa chọn này.</p>
          )}
        </div>
      )}

      {/* MODAL THÊM TỪ MỚI VÀO SỔ TAY */}
      {isAddModalOpen && currentDeck && (
        <div className="rv-modal-backdrop" onClick={() => setIsAddModalOpen(false)}>
          <div className="rv-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="rv-modal-head">
              <h3>Thêm từ vựng vào {currentDeck.title}</h3>
              <button
                type="button"
                className="rv-modal-close"
                onClick={() => setIsAddModalOpen(false)}
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            <form onSubmit={handleAddWordSubmit} className="rv-modal-form">
              {addWordError && (
                <p className="rv-form-error" role="alert">
                  {addWordError}
                </p>
              )}
              {currentDeck.kind === 'custom' && (
                <div className="rv-dictionary-lookup">
                  <label>
                    <span>Tìm từ có sẵn trong từ điển</span>
                    <input
                      type="search"
                      value={dictionaryQuery}
                      onChange={(e) => {
                        setDictionaryQuery(e.target.value);
                        setDictionaryResults([]);
                        setHasSearchedDictionary(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          void handleDictionarySearch();
                        }
                      }}
                      placeholder="Nhập chữ Hán, pinyin hoặc nghĩa..."
                    />
                  </label>
                  <button
                    type="button"
                    className="rv-btn-secondary"
                    onClick={() => void handleDictionarySearch()}
                    disabled={isSearchingDictionary || !dictionaryQuery.trim()}
                  >
                    {isSearchingDictionary ? 'Đang tìm...' : 'Tìm từ'}
                  </button>
                  {dictionaryResults.length > 0 && (
                    <div className="rv-lookup-results">
                      {dictionaryResults.map((word) => (
                        <div className="rv-lookup-result" key={word.id}>
                          <div>
                            <strong>{word.hanzi}</strong>
                            <span>{word.pinyin}</span>
                            <small>{word.meanings[0]?.meaningVi || 'Chưa có nghĩa tiếng Việt'}</small>
                            <DictionaryDetails word={word} />
                          </div>
                          <button
                            type="button"
                            className="rv-btn-add-word"
                            onClick={() => void handleAttachDictionaryWord(word)}
                            disabled={isAttachingDictionaryWord === word.id}
                          >
                            {isAttachingDictionaryWord === word.id ? 'Đang thêm...' :
                              word.id > 0 && !word.automatic && word.meanings.length ? 'Thêm' : 'Điền thông tin'}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {hasSearchedDictionary && !isSearchingDictionary && dictionaryResults.length === 0 && (
                    <small className="rv-lookup-empty">Không tìm thấy từ phù hợp.</small>
                  )}
                  <p className="rv-lookup-divider">
                    Hoặc thêm từ mới (từ sẽ được lưu vào từ điển chung)
                  </p>
                </div>
              )}
              <div className="rv-form-row">
                <label>
                  <span>Chữ Hán *</span>
                  <input
                    type="text"
                    required
                    value={newWordForm.hanzi}
                    onChange={(e) => {
                      const nextHanzi = e.target.value;
                      const autoPy = suggestPinyinForChinese(nextHanzi, false);
                      setNewWordForm((f) => ({
                        ...f,
                        hanzi: nextHanzi,
                        pinyin: !isWordPinyinEdited || !f.pinyin.trim() ? autoPy : f.pinyin,
                      }));
                      if (!nextHanzi.trim()) setIsWordPinyinEdited(false);
                    }}
                    placeholder="Ví dụ: 笃行"
                  />
                </label>
                <label>
                  <span>Phiên âm Pinyin</span>
                  <input
                    type="text"
                    value={newWordForm.pinyin}
                    onChange={(e) => {
                      const val = e.target.value;
                      setIsWordPinyinEdited(val.trim().length > 0 && val.trim() !== suggestedWordPinyin);
                      setNewWordForm((f) => ({ ...f, pinyin: val }));
                    }}
                    placeholder="Ví dụ: dǔ xíng"
                  />
                  {suggestedWordPinyin && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        marginTop: 4,
                        fontSize: 12,
                        color: '#1f4334',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span>
                        Gợi ý Pinyin: <strong style={{ fontFamily: 'var(--font-pinyin, inherit)' }}>{suggestedWordPinyin}</strong>
                      </span>
                      {newWordForm.pinyin.trim() !== suggestedWordPinyin && (
                        <button
                          type="button"
                          onClick={() => {
                            setNewWordForm((f) => ({ ...f, pinyin: suggestedWordPinyin }));
                            setIsWordPinyinEdited(false);
                          }}
                          style={{
                            border: '1px solid #b6d5c4',
                            background: '#eef7f2',
                            color: '#1f4334',
                            borderRadius: 6,
                            padding: '1px 7px',
                            fontSize: 11.5,
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          Dùng gợi ý
                        </button>
                      )}
                    </span>
                  )}
                </label>
              </div>
              <label>
                <span>Nghĩa tiếng Việt *</span>
                <input
                  type="text"
                  required
                  value={newWordForm.meaningVi}
                  onChange={(e) =>
                    setNewWordForm((f) => ({ ...f, meaningVi: e.target.value }))
                  }
                  placeholder="Ví dụ: thực hành chuyên tâm, làm đến nơi đến chốn"
                />
              </label>
              <label>
                <span>Câu ví dụ chữ Hán (Tuỳ chọn)</span>
                <input
                  type="text"
                  value={newWordForm.exHanzi}
                  onChange={(e) => {
                    const nextExHanzi = e.target.value;
                    const autoExPy = suggestPinyinForChinese(nextExHanzi, true);
                    setNewWordForm((f) => ({
                      ...f,
                      exHanzi: nextExHanzi,
                      exPinyin: !isExPinyinEdited || !f.exPinyin.trim() ? autoExPy : f.exPinyin,
                    }));
                    if (!nextExHanzi.trim()) setIsExPinyinEdited(false);
                  }}
                  placeholder="Ví dụ: 博学而笃志，切问而近思。"
                />
              </label>
              <div className="rv-form-row">
                <label>
                  <span>Pinyin câu ví dụ</span>
                  <input
                    type="text"
                    value={newWordForm.exPinyin}
                    onChange={(e) => {
                      const val = e.target.value;
                      setIsExPinyinEdited(val.trim().length > 0 && val.trim() !== suggestedExPinyin);
                      setNewWordForm((f) => ({ ...f, exPinyin: val }));
                    }}
                    placeholder="Bó xué ér dǔ zhì..."
                  />
                  {suggestedExPinyin && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        marginTop: 4,
                        fontSize: 12,
                        color: '#1f4334',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span>
                        Gợi ý Pinyin: <strong style={{ fontFamily: 'var(--font-pinyin, inherit)' }}>{suggestedExPinyin}</strong>
                      </span>
                      {newWordForm.exPinyin.trim() !== suggestedExPinyin && (
                        <button
                          type="button"
                          onClick={() => {
                            setNewWordForm((f) => ({ ...f, exPinyin: suggestedExPinyin }));
                            setIsExPinyinEdited(false);
                          }}
                          style={{
                            border: '1px solid #b6d5c4',
                            background: '#eef7f2',
                            color: '#1f4334',
                            borderRadius: 6,
                            padding: '1px 7px',
                            fontSize: 11.5,
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          Dùng gợi ý
                        </button>
                      )}
                    </span>
                  )}
                </label>
                <label>
                  <span>Nghĩa câu ví dụ</span>
                  <input
                    type="text"
                    value={newWordForm.exVi}
                    onChange={(e) =>
                      setNewWordForm((f) => ({ ...f, exVi: e.target.value }))
                    }
                    placeholder="Học rộng mà chí kiên định..."
                  />
                </label>
              </div>
              <div className="rv-modal-actions">
                <button
                  type="button"
                  className="rv-btn-secondary"
                  onClick={() => setIsAddModalOpen(false)}
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  className="rv-btn-primary"
                  disabled={isSubmittingWord}
                >
                  {isSubmittingWord ? 'Đang lưu...' : '+ Lưu vào sổ tay'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isCreateDeckModalOpen && (
        <div className="rv-modal-backdrop" onClick={() => setIsCreateDeckModalOpen(false)}>
          <div className="rv-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="rv-modal-head">
              <h3>Tạo sổ tay cá nhân</h3>
              <button
                type="button"
                className="rv-modal-close"
                onClick={() => setIsCreateDeckModalOpen(false)}
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            <form onSubmit={handleCreateDeckSubmit} className="rv-modal-form">
              <p className="rv-modal-description">
                Tạo một sổ tay riêng, sau đó thêm từ bạn muốn học và ôn tập.
              </p>
              {createDeckError && (
                <p className="rv-form-error" role="alert">
                  {createDeckError}
                </p>
              )}
              <label>
                <span>Tên sổ tay *</span>
                <input
                  type="text"
                  required
                  maxLength={60}
                  value={newDeckTitle}
                  onChange={(e) => setNewDeckTitle(e.target.value)}
                  placeholder="Ví dụ: Từ mới trong phim"
                />
              </label>
              <div className="rv-modal-actions">
                <button
                  type="button"
                  className="rv-btn-secondary"
                  onClick={() => setIsCreateDeckModalOpen(false)}
                >
                  Huỷ
                </button>
                <button type="submit" className="rv-btn-primary" disabled={isCreatingDeck}>
                  {isCreatingDeck ? 'Đang tạo...' : '+ Tạo sổ tay'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
