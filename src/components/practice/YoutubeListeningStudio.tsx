'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';

import type { ListeningTrack } from '../../data/practiceData';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import { readSubtitleCache, writeSubtitleCache } from '../../lib/youtubeSubtitleCache';
import { recognizeVideo, progressLabel, type RecognitionProgress } from '../../lib/listeningRecognition';
import { filterOcrLines, isPhoneticTranslation, scanListeningTab } from '../../lib/listeningTabScan';
import {
  extractYoutubeVideoId,
  formatTimeMmSs,
  hasChineseSubtitles,
  tokenizeChineseSentence,
  YOUTUBE_LISTENING_PRESETS,
  type ListeningSubtitleLine,
  type ListeningWordToken,
  type YoutubeListeningLesson,
} from '../../lib/youtubeListening';
import { useSidebar } from '../dashboard/SidebarContext';
import Icon from '../ui/Icon';
import ListeningPractice from './ListeningPractice';
import ListeningPassages from './ListeningPassages';

type PlayMode = 'continuous' | 'pause_each' | 'loop_one';

type YTPlayerInstance = {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  setPlaybackRate: (suggestedRate: number) => void;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onError?: (event: { data: number }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
    BUFFERING: number;
    PLAYING: number;
    PAUSED: number;
    ENDED: number;
  };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYoutubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://www.youtube.com/iframe_api"]');
    const script = existing ?? document.createElement('script');
    const fail = () => {
      window.clearTimeout(timeout);
      script.removeEventListener('error', fail);
      script.remove();
      window.onYouTubeIframeAPIReady = prevCallback;
      ytApiPromise = null;
      reject(new Error('Không tải được trình phát YouTube.'));
    };
    const timeout = window.setTimeout(fail, 20000);
    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeout);
      script.removeEventListener('error', fail);
      window.onYouTubeIframeAPIReady = prevCallback;
      prevCallback?.();
      if (window.YT && window.YT.Player) {
        resolve(window.YT);
      } else fail();
    };

    script.addEventListener('error', fail, { once: true });
    if (!existing) {
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

const PLAYBACK_RATES: Array<{ value: number; label: string; desc: string }> = [
  { value: 0.5, label: '0.5x', desc: 'Rất chậm' },
  { value: 0.75, label: '0.75x', desc: 'Chậm' },
  { value: 1, label: '1.0x', desc: 'Bình thường' },
  { value: 1.25, label: '1.25x', desc: 'Nhanh' },
  { value: 1.5, label: '1.5x', desc: 'Rất nhanh' },
];

const RECENT_STORAGE_KEY = 'dodo:youtube-listening-recent-v1';
const cacheMessages = {
  saved: 'Đã lưu phụ đề trên trình duyệt này.',
  restored: 'Đang dùng phụ đề đã lưu trên trình duyệt này.',
  unavailable: 'Trình duyệt chưa lưu được phụ đề. Bạn vẫn có thể học trong lần mở này.',
};

type RecentVideoItem = {
  videoId: string;
  title: string;
};

type VideoMeta = Pick<YoutubeListeningLesson, 'videoId' | 'title' | 'channelTitle' | 'durationSeconds'>;

export default function YoutubeListeningStudio({
  initialVideoParam,
  cacheScope = 'guest',
  openPassages = false,
  classicTracks,
  classicTips,
}: {
  initialVideoParam?: string;
  cacheScope?: string;
  openPassages?: boolean;
  classicTracks: ListeningTrack[];
  classicTips: string[];
}) {
  const speech = useChineseSpeech();
  const { isCollapsed, closeSidebar } = useSidebar();

  const [activeTab, setActiveTab] = useState<'youtube' | 'classic' | 'passages'>(openPassages ? 'passages' : 'youtube');
  const [urlInput, setUrlInput] = useState(initialVideoParam ?? '');
  const [rawLesson, setLesson] = useState<YoutubeListeningLesson | null>(null);
  const [showRawOcr, setShowRawOcr] = useState(false);
  const rawLessonRef = useRef(rawLesson);
  rawLessonRef.current = rawLesson;
  const filtered = useMemo(() => {
    if (rawLesson?.captionSource !== 'ocr') return rawLesson;
    const lines = filterOcrLines(rawLesson.lines);
    return lines === rawLesson.lines ? rawLesson : { ...rawLesson, lines };
  }, [rawLesson]);
  const lesson = showRawOcr ? rawLesson : filtered;
  const hiddenCount = (rawLesson?.lines.length ?? 0) - (filtered?.lines.length ?? 0);
  const needsTranslation = useMemo(() => new Set(lesson?.captionSource === 'ocr'
    ? lesson.lines.filter(line => !line.pinyin.trim() || !line.meaningVi.trim() || isPhoneticTranslation(line))
      .map(line => line.id) : []), [lesson]);
  const hasVideo = Boolean(lesson);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [pendingVideo, setPendingVideo] = useState<(VideoMeta & { reason: string }) | null>(null);
  const [customSubText, setCustomSubText] = useState('');
  const [isSubmittingCustomSub, setIsSubmittingCustomSub] = useState(false);
  const [recentVideos, setRecentVideos] = useState<RecentVideoItem[]>([]);
  const recentKey = `${RECENT_STORAGE_KEY}:${cacheScope}`;
  const [cacheStatus, setCacheStatus] = useState<keyof typeof cacheMessages | null>(null);
  const [recognition, setRecognition] = useState<RecognitionProgress | null>(null);
  const [edit, setEdit] = useState<{ index: number; hanzi: string; meaningVi: string } | null>(null);
  const lessonRequest = useRef<AbortController | null>(null);
  const stopTabScan = useRef<AbortController | null>(null);
  const [tabScan, setTabScan] = useState<{
    partial?: YoutubeListeningLesson; draining?: boolean; stopping?: boolean;
  } | null>(null);

  useEffect(() => () => lessonRequest.current?.abort(), []);

  // Player & Subtitle states
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [playerFailed, setPlayerFailed] = useState(false);
  const [playerAttempt, setPlayerAttempt] = useState(0);
  const [activeLineIndex, setActiveLineIndex] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [playMode, setPlayMode] = useState<PlayMode>('continuous');
  const [singleShotEndSec, setSingleShotEndSec] = useState<number | null>(null);
  const [loopLineIndex, setLoopLineIndex] = useState<number | null>(null);

  // Display toggles
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);
  const [wideScreen, setWideScreen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [splitFocus, setSplitFocus] = useState(false);
  const stackedFocus = focusMode && (!wideScreen || !splitFocus);
  const focusButtonRef = useRef<HTMLButtonElement>(null);
  const inlineSubtitle = !focusMode && wideScreen && autoScroll && Boolean(lesson?.lines.length);

  const exitFocusMode = useCallback(() => {
    // The desktop sidebar becomes an overlay if the viewport narrowed during playback.
    if (!isCollapsed && window.matchMedia('(max-width: 860px)').matches) closeSidebar();
    setFocusMode(false);
    requestAnimationFrame(() => {
      focusButtonRef.current?.focus({ preventScroll: true });
      focusButtonRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  }, [isCollapsed, closeSidebar]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1025px)');
    const update = () => setWideScreen(desktop.matches);
    update();
    desktop.addEventListener('change', update);
    return () => desktop.removeEventListener('change', update);
  }, []);

  const playerMountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const pendingSeek = useRef<{ start: number; until: number } | null>(null);
  const transcriptListRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Map<number, HTMLLIElement>>(new Map());

  // Refs for interval callback access without re-creating timer
  const lessonRef = useRef(lesson);
  const playModeRef = useRef(playMode);
  const activeLineIdxRef = useRef(activeLineIndex);
  const singleShotEndRef = useRef<number | null>(singleShotEndSec);
  const loopLineIdxRef = useRef<number | null>(loopLineIndex);
  const playbackRateRef = useRef(playbackRate);

  lessonRef.current = lesson;
  playModeRef.current = playMode;
  activeLineIdxRef.current = activeLineIndex;
  singleShotEndRef.current = singleShotEndSec;
  loopLineIdxRef.current = loopLineIndex;
  playbackRateRef.current = playbackRate;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(recentKey);
      if (saved) {
        const parsed = JSON.parse(saved) as RecentVideoItem[];
        if (Array.isArray(parsed)) setRecentVideos(parsed.slice(0, 5));
      }
    } catch {
      // Ignore storage error
    }
  }, [recentKey]);

  const pushRecentVideo = useCallback((videoId: string, title: string) => {
    setRecentVideos((prev) => {
      const filtered = prev.filter((item) => item.videoId !== videoId);
      const next = [{ videoId, title: title.slice(0, 60) }, ...filtered].slice(0, 5);
      try {
        window.localStorage.setItem(recentKey, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, [recentKey]);

  const openLesson = useCallback(async (
    next: YoutubeListeningLesson, signal: AbortSignal, restored = false, keepPosition = false,
  ) => {
    const saved = restored || await writeSubtitleCache(cacheScope, next);
    if (signal.aborted) return;
    setCacheStatus(restored ? 'restored' : saved ? 'saved' : 'unavailable');
    setLesson(next);
    if (!keepPosition) setActiveLineIndex(0);
    setPendingVideo(null);
    setCustomSubText('');
    pushRecentVideo(next.videoId, next.title);
  }, [cacheScope, pushRecentVideo]);

  const fetchYoutubeLesson = useCallback(
    async (rawUrlOrId: string, retry = false, refresh = false) => {
      setFocusMode(false);
      const videoId = extractYoutubeVideoId(rawUrlOrId);
      if (!videoId) {
        setErrorMsg(
          'Link YouTube chưa đúng định dạng. Hãy dán link dạng https://www.youtube.com/watch?v=... hoặc https://youtu.be/...',
        );
        return;
      }

      lessonRequest.current?.abort();
      setTabScan(null);
      setShowRawOcr(false);
      stopTabScan.current = null;
      const controller = new AbortController();
      lessonRequest.current = controller;
      if (!refresh) setCacheStatus(null);
      setEdit(null);
      setRecognition(null);
      const preset = YOUTUBE_LISTENING_PRESETS.find(item => item.videoId === videoId);
      setUrlInput(`https://www.youtube.com/watch?v=${videoId}`);
      // Keep the player mounted on retry, including when the video has no separate CC track.
      const preview: YoutubeListeningLesson = {
        videoId,
        title: preset?.title ?? `YouTube (${videoId})`,
        channelTitle: '',
        durationSeconds: preset ? 810 : 120,
        thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        captionSource: preset ? 'custom' : 'youtube-cc',
        lines: [],
      };
      if (!retry && !refresh) {
        setLesson(preset ? preview : null);
        setPendingVideo(null);
        setCustomSubText('');
      }
      if (playerFailed) setPlayerAttempt(attempt => attempt + 1);
      setActiveLineIndex(0);
      setErrorMsg('');
      setSingleShotEndSec(null);
      setLoopLineIndex(null);
      speech.stop();

      setIsLoading(true);
      const previous = refresh ? rawLessonRef.current : null;
      try {
        const cached = refresh ? null : await readSubtitleCache(cacheScope, videoId);
        if (controller.signal.aborted) return;
        if (cached) {
          await openLesson(cached, controller.signal, true);
          return;
        }
        if (!preset && !retry && !refresh) setLesson(preview);
        const res = await fetch(`/api/listening/youtube?url=${encodeURIComponent(videoId)}`, {
          cache: 'no-store',
          signal: controller.signal,
        });
        const data = (await res.json()) as {
          lesson?: YoutubeListeningLesson;
          error?: string;
          code?: string;
          videoMeta?: VideoMeta;
        };

        if (controller.signal.aborted) return;
        if (!res.ok || !hasChineseSubtitles(data.lesson) || data.lesson.videoId !== videoId) {
          if (data.code === 'NO_CHINESE_CAPTIONS' && data.videoMeta?.videoId === videoId) {
            const meta = data.videoMeta;
            setPendingVideo(null);
            try {
              const recognized = await recognizeVideo({ ...preview, ...meta }, controller.signal, refresh,
                (progress, partial) => {
                  if (controller.signal.aborted) return;
                  setRecognition(progress);
                  if (partial) setLesson(partial);
                });
              await openLesson(recognized, controller.signal, false, true);
            } catch (err) {
              if (controller.signal.aborted) return;
              const reason = err instanceof Error ? err.message : 'Chưa nhận diện được phụ đề.';
              if (previous) {
                setLesson(previous);
                setActiveLineIndex(0);
                setErrorMsg(reason + ' Bản phụ đề trước vẫn được giữ lại.');
              } else {
                setPendingVideo({ ...meta, reason });
              }
            }
            return;
          }
          throw new Error(data.error ?? 'Không thể tải phụ đề tiếng Trung của video YouTube này.');
        }

        await openLesson(data.lesson, controller.signal);
      } catch {
        if (controller.signal.aborted) return;
        if (previous) {
          setErrorMsg('Chưa tải lại được phụ đề. Bản trước vẫn được giữ lại.');
          return;
        }
        setPendingVideo(previous => ({
          ...(previous?.videoId === videoId ? previous : preview),
          reason: 'Kết nối bị gián đoạn khi tải phụ đề. Bạn có thể thử lại.',
        }));
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
          setRecognition(null);
        }
      }
    },
    [cacheScope, openLesson, speech, playerFailed],
  );

  // Tự động tải nếu URL có truyền ?v=...
  useEffect(() => {
    if (initialVideoParam) {
      const id = extractYoutubeVideoId(initialVideoParam);
      if (id) {
        void fetchYoutubeLesson(id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialVideoParam]);

  const playerVideoId = lesson?.videoId;
  const captionLanguage = lesson?.captionLanguage ?? 'zh';
  // Mỗi video cần trình phát riêng để áp dụng đúng ngôn ngữ CC khi khởi tạo.
  useEffect(() => {
    if (activeTab !== 'youtube' || !playerVideoId) return;
    let cancelled = false;
    let instance: YTPlayerInstance | undefined;
    let bufferTimeout: number | undefined;
    const fail = () => {
      if (cancelled) return;
      stopTabScan.current?.abort();
      window.clearTimeout(bufferTimeout);
      setIsPlaying(false);
      setIsPlayerReady(false);
      setPlayerFailed(true);
    };
    const timeout = window.setTimeout(fail, 20000);

    loadYoutubeIframeApi()
      .then((YT) => {
        if (cancelled || !playerMountRef.current) return;

        const innerDiv = document.createElement('div');
        playerMountRef.current.innerHTML = '';
        playerMountRef.current.appendChild(innerDiv);

        instance = new YT.Player(innerDiv, {
          videoId: playerVideoId,
          playerVars: {
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            cc_load_policy: 1,
            cc_lang_pref: captionLanguage,
            iv_load_policy: 3,
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              window.clearTimeout(timeout);
              setPlayerFailed(false);
              playerRef.current = ev.target;
              setIsPlayerReady(true);
              ev.target.setPlaybackRate(playbackRateRef.current);
            },
            onError: fail,
            onStateChange: (ev) => {
              if (cancelled) return;
              window.clearTimeout(bufferTimeout);
              if (ev.data === YT.PlayerState.BUFFERING) {
                bufferTimeout = window.setTimeout(fail, 15000);
              }
              const playing = ev.data === YT.PlayerState.PLAYING;
              setIsPlaying(playing);
              if (playing) {
                setIsPlayerReady(true);
                setPlayerFailed(false);
                ev.target.setPlaybackRate(playbackRateRef.current);
              }
            },
          },
        });
      })
      .catch(fail);

    return () => {
      cancelled = true;
      stopTabScan.current?.abort();
      window.clearTimeout(timeout);
      window.clearTimeout(bufferTimeout);
      pendingSeek.current = null;
      setPlayerFailed(false);
      if (instance) {
        try {
          instance.destroy();
        } catch {
          // Ignore
        }
        playerRef.current = null;
        setIsPlayerReady(false);
        setIsPlaying(false);
      }
    };
  }, [activeTab, playerVideoId, captionLanguage, playerAttempt]);

  const videoId = playerVideoId ?? pendingVideo?.videoId;
  const episodeIndex = YOUTUBE_LISTENING_PRESETS.findIndex(item => item.videoId === videoId);
  const previousEpisode = YOUTUBE_LISTENING_PRESETS[episodeIndex - 1];
  const nextEpisode = episodeIndex >= 0 ? YOUTUBE_LISTENING_PRESETS[episodeIndex + 1] : undefined;

  // Đồng bộ phụ đề theo thời gian thực + xử lý Nghe từng câu / Tự dừng cuối câu / Lặp lại 1 câu
  useEffect(() => {
    if (!isPlaying || !isPlayerReady) return;

    const timer = window.setInterval(() => {
      const player = playerRef.current;
      const lines = lessonRef.current?.lines;
      if (!player || !lines?.length) return;

      let currentTime = 0;
      try {
        currentTime = player.getCurrentTime();
      } catch {
        return;
      }

      // YouTube can keep reporting the previous position while a seek is buffering.
      const seek = pendingSeek.current;
      if (seek && performance.now() < seek.until && Math.abs(currentTime - seek.start) > 0.5) return;
      pendingSeek.current = null;

      // 1. Nếu đang lặp cố định 1 câu (từ nút Loop câu hoặc chế độ Lặp lại câu)
      const activeLoopIdx =
        loopLineIdxRef.current !== null
          ? loopLineIdxRef.current
          : playModeRef.current === 'loop_one'
            ? activeLineIdxRef.current
            : null;

      if (activeLoopIdx !== null && lines[activeLoopIdx]) {
        const target = lines[activeLoopIdx];
        if (currentTime >= target.end - 0.04 || currentTime < target.start - 0.35) {
          player.seekTo(target.start, true);
        }
        if (activeLineIdxRef.current !== activeLoopIdx) {
          setActiveLineIndex(activeLoopIdx);
        }
        return;
      }

      // 2. Nếu người dùng bấm "Nghe 1 câu" cụ thể -> dừng ngay khi hết câu đó
      if (singleShotEndRef.current !== null && currentTime >= singleShotEndRef.current - 0.04) {
        setSingleShotEndSec(null);
        player.pauseVideo();
        return;
      }

      // 3. Nếu đang bật chế độ "Tự dừng cuối câu" -> tự động pause khi chạm mốc kết thúc câu hiện tại
      if (playModeRef.current === 'pause_each') {
        const currentLine = lines[activeLineIdxRef.current];
        if (currentLine && currentTime >= currentLine.end - 0.04) {
          player.pauseVideo();
          return;
        }
      }

      // 4. Tìm câu tương ứng với mốc thời gian hiện tại của video
      let matchedIdx = -1;
      for (let i = 0; i < lines.length; i++) {
        // Tại đúng mốc bắt đầu câu mới, ưu tiên câu mới kể cả khi hai câu nối sát nhau.
        if (i + 1 < lines.length && currentTime >= lines[i + 1].start) continue;
        if (currentTime >= lines[i].start - 0.08 && currentTime <= lines[i].end + 0.15) {
          matchedIdx = i;
          break;
        }
      }
      if (matchedIdx === -1) {
        // Giữa khoảng nghỉ 2 câu -> giữ ở câu vừa đọc gần nhất
        for (let i = lines.length - 1; i >= 0; i--) {
          if (currentTime >= lines[i].start) {
            matchedIdx = i;
            break;
          }
        }
      }

      if (matchedIdx !== -1 && matchedIdx !== activeLineIdxRef.current) {
        setActiveLineIndex(matchedIdx);
      }
    }, 85);

    return () => window.clearInterval(timer);
  }, [isPlaying, isPlayerReady]);

  // Chừa phần lớn khoảng trống cho câu tiếp theo, chỉ cuộn bên trong danh sách.
  useEffect(() => {
    const list = transcriptListRef.current;
    const item = itemRefs.current.get(activeLineIndex);
    if (focusMode || !autoScroll || !list || !item) return;

    let previousTop = -1;
    function followSentence() {
      if (!list || !item) return;
      const available = Math.max(0, list.clientHeight - item.offsetHeight);
      const top = Math.max(0, Math.round(item.offsetTop - available * 0.25));
      if (top === previousTop) return;
      previousTop = top;
      const smooth = Math.abs(list.scrollTop - top) < list.clientHeight
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      list.scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' });
    }

    const observer = new ResizeObserver(followSentence);
    observer.observe(list);
    observer.observe(item);
    return () => observer.disconnect();
  }, [activeLineIndex, autoScroll, activeTab, lesson, showPinyin, showMeaning, wideScreen, focusMode]);

  const activeLine: ListeningSubtitleLine | null = useMemo(
    () => tabScan ? null : lesson?.lines[activeLineIndex] ?? lesson?.lines[0] ?? null,
    [lesson?.lines, activeLineIndex, tabScan],
  );

  const playSpecificSentence = useCallback(
    (lineIndex: number, stopAtSentenceEnd: boolean) => {
      const target = lesson?.lines[lineIndex];
      const player = playerRef.current;
      if (!target) return;

      speech.stop();
      setActiveLineIndex(lineIndex);
      setLoopLineIndex(null);
      setSingleShotEndSec(stopAtSentenceEnd ? target.end : null);

      if (player && isPlayerReady) {
        pendingSeek.current = { start: target.start, until: performance.now() + 2500 };
        player.setPlaybackRate(playbackRate);
        player.seekTo(target.start, true);
        player.playVideo();
      }
    },
    [lesson?.lines, isPlayerReady, playbackRate, speech],
  );

  const toggleLoopSentence = useCallback(
    (lineIndex: number) => {
      const target = lesson?.lines[lineIndex];
      const player = playerRef.current;
      if (!target) return;

      speech.stop();
      if (loopLineIndex === lineIndex) {
        setLoopLineIndex(null);
        return;
      }

      setActiveLineIndex(lineIndex);
      setSingleShotEndSec(null);
      setLoopLineIndex(lineIndex);

      if (player && isPlayerReady) {
        pendingSeek.current = { start: target.start, until: performance.now() + 2500 };
        player.setPlaybackRate(playbackRate);
        player.seekTo(target.start, true);
        player.playVideo();
      }
    },
    [lesson?.lines, loopLineIndex, isPlayerReady, playbackRate, speech],
  );

  const toggleMainPlayPause = useCallback(() => {
    const player = playerRef.current;
    if (!player || !isPlayerReady) return;
    speech.stop();

    if (isPlaying) {
      player.pauseVideo();
      return;
    }

    setSingleShotEndSec(null);
    if (playMode === 'pause_each' && activeLine) {
      const now = player.getCurrentTime();
      if (now < activeLine.start - 0.1 || now >= activeLine.end - 0.08) {
        player.seekTo(activeLine.start, true);
      }
    }
    player.setPlaybackRate(playbackRate);
    player.playVideo();
  }, [isPlayerReady, isPlaying, playMode, activeLine, playbackRate, speech]);

  const handleChangeSpeed = useCallback((nextRate: number) => {
    setPlaybackRate(nextRate);
    if (playerRef.current && isPlayerReady) {
      playerRef.current.setPlaybackRate(nextRate);
    }
  }, [isPlayerReady]);

  const handleWordLookup = useCallback(
    (token: ListeningWordToken) => {
      if (!token.isWord) return;
      // Tự động tạm dừng video để người học tra từ thoải mái không bị trôi bài
      if (playerRef.current && isPlayerReady && isPlaying) {
        playerRef.current.pauseVideo();
      }
      openQuickDictionaryLookup(token.text, {
        hanzi: token.text,
        pinyin: token.pinyin,
        meaningVi: token.meaningVi,
      });
    },
    [isPlayerReady, isPlaying],
  );

  const lineCount = lesson?.lines.length ?? 0;
  const openingCount = lesson?.openingWordCount ?? 0;
  const inOpening = activeLineIndex < openingCount;
  const dialogueCount = lineCount - openingCount;

  // Phím tắt tiện lợi khi luyện nghe: Space (Phát/Dừng), ← (Câu trước), → (Câu tiếp), R (Nghe lại câu)
  useEffect(() => {
    if (activeTab !== 'youtube' || !hasVideo || tabScan) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.defaultPrevented || ev.isComposing) return;
      if (focusMode && document.querySelector('.lx-dictionary-chat-panel')) return;
      if (ev.key === 'Escape' && focusMode) {
        exitFocusMode();
        return;
      }
      const tag = (ev.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target as HTMLElement | null)?.isContentEditable) {
        return;
      }
      if (ev.code === 'Space') {
        if (ev.target === focusButtonRef.current) return;
        ev.preventDefault();
        toggleMainPlayPause();
      } else if (ev.key === 'ArrowLeft' && lineCount > 0) {
        ev.preventDefault();
        const prevIdx = Math.max(0, activeLineIndex - 1);
        playSpecificSentence(prevIdx, playMode === 'pause_each');
      } else if (ev.key === 'ArrowRight' && lineCount > 0) {
        ev.preventDefault();
        const nextIdx = Math.min(lineCount - 1, activeLineIndex + 1);
        playSpecificSentence(nextIdx, playMode === 'pause_each');
      } else if ((ev.key === 'r' || ev.key === 'R') && lineCount > 0) {
        ev.preventDefault();
        playSpecificSentence(activeLineIndex, true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, hasVideo, activeLineIndex, lineCount, playMode, playSpecificSentence, toggleMainPlayPause, focusMode, exitFocusMode, tabScan]);

  async function handleSubmitUrl(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (!urlInput.trim() || isLoading) return;
    await fetchYoutubeLesson(urlInput);
  }

  async function handleSubmitCustomSubtitles() {
    if (!pendingVideo || !customSubText.trim() || isSubmittingCustomSub) return;
    lessonRequest.current?.abort();
    const controller = new AbortController();
    lessonRequest.current = controller;
    setIsSubmittingCustomSub(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/listening/youtube', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: pendingVideo.videoId,
          rawSubtitles: customSubText,
          title: pendingVideo.title,
          channelTitle: pendingVideo.channelTitle,
          durationSeconds: pendingVideo.durationSeconds,
        }),
      });
      const data = (await res.json()) as { lesson?: YoutubeListeningLesson; error?: string };
      if (controller.signal.aborted) return;
      if (!res.ok || !hasChineseSubtitles(data.lesson) || data.lesson.videoId !== pendingVideo.videoId) {
        throw new Error(data.error ?? 'Không thể tạo phụ đề từ nội dung đã dán.');
      }
      await openLesson(data.lesson, controller.signal);
    } catch (err) {
      if (controller.signal.aborted) return;
      setErrorMsg(err instanceof Error ? err.message : 'Không thể xử lý phụ đề.');
    } finally {
      setIsSubmittingCustomSub(false);
    }
  }

  async function startTabScan() {
    const mount = playerMountRef.current;
    const player = playerRef.current;
    if (!mount || !player || !rawLesson || !isPlayerReady || tabScan || isLoading) return;
    const preview = pendingVideo ? { ...rawLesson, title: pendingVideo.title, channelTitle: pendingVideo.channelTitle,
      durationSeconds: pendingVideo.durationSeconds } : rawLesson;
    lessonRequest.current?.abort();
    const controller = new AbortController();
    const stop = new AbortController();
    lessonRequest.current = controller;
    stopTabScan.current = stop;
    setTabScan({});
    setEdit(null);
    setErrorMsg('');
    setLoopLineIndex(null);
    setSingleShotEndSec(null);
    setPlayMode('continuous');
    setPlaybackRate(1);
    player.setPlaybackRate(1);
    speech.stop();
    let latest: YoutubeListeningLesson | undefined;
    let checkpoint = preview.tabScanUntil ?? 0;
    const saveProgress = () => {
      if (latest?.lines.length) void writeSubtitleCache(cacheScope, latest);
    };
    controller.signal.addEventListener('abort', saveProgress);
    try {
      const result = await scanListeningTab(mount, player, preview, controller.signal, stop.signal,
        (partial, draining) => {
          latest = partial;
          setTabScan({ partial, draining, stopping: stop.signal.aborted });
          if (partial.tabScanUntil && partial.tabScanUntil - checkpoint >= 20) {
            checkpoint = partial.tabScanUntil;
            saveProgress();
          }
        });
      if (result && !controller.signal.aborted) {
        controller.signal.removeEventListener('abort', saveProgress);
        await openLesson(result, controller.signal);
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      setErrorMsg(error instanceof Error && !(error instanceof DOMException)
        ? error.message : 'Chưa quét được video. Hãy chọn lại tab luyện nghe.');
      if (latest?.lines.length) await openLesson(latest, controller.signal);
    } finally {
      controller.signal.removeEventListener('abort', saveProgress);
      if (!controller.signal.aborted) {
        setTabScan(null);
        stopTabScan.current = null;
      }
    }
  }

  async function saveLineEdit() {
    if (!edit || !rawLesson || !lesson?.lines[edit.index] || !/\p{Script=Han}/u.test(edit.hanzi)) return;
    const id = lesson.lines[edit.index].id;
    const hanzi = edit.hanzi.trim();
    const { tokens, sentencePinyin } = tokenizeChineseSentence(hanzi);
    const lines = rawLesson.lines.map(line => line.id !== id ? line : {
      ...line, hanzi, tokens, pinyin: sentencePinyin, meaningVi: edit.meaningVi.trim(), confidence: undefined,
    });
    const next = { ...rawLesson, lines };
    setEdit(null);
    setLesson(next);
    const saved = await writeSubtitleCache(cacheScope, next);
    if (rawLessonRef.current === next) setCacheStatus(saved ? 'saved' : 'unavailable');
  }

  const lastScanned = tabScan?.partial?.lines.at(-1);
  const subtitleToggles = (
    <div className="yt-sub-toggles" role="group" aria-label="Bật tắt hiển thị phụ đề">
      <button
        type="button"
        className={`yt-sub-toggle-btn${showPinyin ? ' is-on' : ''}`}
        aria-pressed={showPinyin}
        onClick={() => setShowPinyin((v) => !v)}
      >
        {showPinyin ? '✓ Pinyin' : 'Ẩn Pinyin'}
      </button>
      <button
        type="button"
        className={`yt-sub-toggle-btn${showMeaning ? ' is-on' : ''}`}
        aria-pressed={showMeaning}
        onClick={() => setShowMeaning((v) => !v)}
      >
        {showMeaning ? '✓ Nghĩa Việt' : 'Ẩn nghĩa'}
      </button>
    </div>
  );

  const subtitleToolbar = lesson && (
    <div className="yt-live-sub-topbar">
      <div className="yt-live-step-meta">
        {activeLine ? (
          <>
            <span>
              {inOpening
                ? `Từ ${activeLineIndex + 1} / ${openingCount}`
                : `Câu ${activeLineIndex - openingCount + 1} / ${dialogueCount}`}
            </span>
            <span className="yt-time-pill">
              {formatTimeMmSs(activeLine.start)} – {formatTimeMmSs(activeLine.end)}
            </span>
          </>
        ) : (
          <span>{lesson.title}</span>
        )}
      </div>

      {subtitleToggles}
    </div>
  );

  const liveSubtitle = activeLine && (
    <div className="yt-live-sub-body" key={activeLine.id}>
      <div className="yt-ruby-words-row">
        {activeLine.tokens.map((tok, tIdx) =>
          tok.isWord ? (
            <button
              key={`${activeLine.id}-w-${tIdx}`}
              type="button"
              className="yt-word-chip"
              onClick={() => handleWordLookup(tok)}
              title={`Click để tra từ “${tok.text}” (${tok.pinyin})`}
            >
              {showPinyin && <span className="yt-word-pinyin">{tok.pinyin}</span>}
              <span className="yt-word-hanzi" lang="zh-CN">
                {tok.text}
              </span>
            </button>
          ) : (
            <span key={`${activeLine.id}-p-${tIdx}`} className="yt-word-punct">
              {tok.text}
            </span>
          ),
        )}
      </div>

      {showMeaning && needsTranslation.has(activeLine.id) ? (
        <p className="yt-live-meaning-vi">Cần kiểm tra nghĩa tiếng Việt</p>
      ) : showMeaning && activeLine.meaningVi && (
        <p className="yt-live-meaning-vi">{activeLine.meaningVi}</p>
      )}
      {inOpening && lesson?.lines[openingCount] && (
        <div className="yt-opening-label">
          <span>Học từ qua nhạc mở đầu</span>
          <button type="button" onClick={() => playSpecificSentence(openingCount, playMode === 'pause_each')}>
            Đến câu 1 · {formatTimeMmSs(lesson.lines[openingCount].start)}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="yt-studio-wrap">
      <div className="yt-mode-tabs" role="tablist" aria-label="Chọn chế độ luyện nghe">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'youtube'}
          className={`yt-mode-tab${activeTab === 'youtube' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('youtube')}
        >
          <Icon name="play" size={15} />
          Nghe qua YouTube
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'classic'}
          className={`yt-mode-tab${activeTab === 'classic' ? ' is-active' : ''}`}
          onClick={() => {
            if (playerRef.current && isPlayerReady) {
              playerRef.current.pauseVideo();
            }
            setActiveTab('classic');
          }}
        >
          <Icon name="headphones" size={15} />
          Hội thoại HSK &amp; Trắc nghiệm ({classicTracks.length} bài)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'passages'}
          className={`yt-mode-tab${activeTab === 'passages' ? ' is-active' : ''}`}
          onClick={() => {
            speech.stop();
            setActiveTab('passages');
          }}
        >
          <Icon name="mic" size={15} />
          Đoạn văn luyện nói
        </button>
      </div>

      {activeTab === 'passages' ? (
        <ListeningPassages />
      ) : activeTab === 'classic' ? (
        <ListeningPractice tracks={classicTracks} tips={classicTips} />
      ) : (
        <>
          {/* Thanh dán link YouTube & các video mẫu chọn nhanh */}
          <section className="yt-url-card" aria-label="Nhập link YouTube để luyện nghe">
            <form className="yt-url-form" onSubmit={handleSubmitUrl}>
              <div className="yt-url-input-wrap">
                <span className="yt-url-icon" aria-hidden="true">
                  <Icon name="play" size={17} />
                </span>
                <input
                  type="text"
                  className="yt-url-input"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onPaste={(event) => {
                    const id = extractYoutubeVideoId(event.clipboardData.getData('text/plain'));
                    if (!id || isSubmittingCustomSub) return;
                    event.preventDefault();
                    void fetchYoutubeLesson(id);
                  }}
                  placeholder="Dán link YouTube có phụ đề tiếng Trung…"
                  aria-label="Link video YouTube"
                />
                {urlInput && (
                  <button
                    type="button"
                    className="yt-url-clear"
                    onClick={() => setUrlInput('')}
                    aria-label="Xóa ô nhập link"
                  >
                    <Icon name="x" size={13} />
                  </button>
                )}
              </div>
              <button type="submit" className="yt-url-submit" disabled={isLoading || isSubmittingCustomSub || !urlInput.trim()}>
                <Icon name="headphones" size={16} />
                {isLoading ? 'Đang tải phụ đề…' : 'Bắt đầu luyện nghe'}
              </button>
            </form>

            <div className="yt-episodes">
              <label htmlFor="yt-episode">
                <strong lang="zh-CN">《熊熊乐园》</strong>
                Mùa 1 · {YOUTUBE_LISTENING_PRESETS.length} tập
              </label>
              <select
                id="yt-episode"
                value={episodeIndex < 0 ? '' : videoId}
                disabled={isSubmittingCustomSub}
                onChange={event => void fetchYoutubeLesson(event.target.value)}
              >
                <option value="" disabled>Chọn tập để luyện nghe</option>
                {YOUTUBE_LISTENING_PRESETS.map(preset => (
                  <option key={preset.videoId} value={preset.videoId} lang="zh-CN">{preset.title}</option>
                ))}
              </select>
              <button
                type="button" className="yt-ctrl-btn"
                disabled={!previousEpisode || isSubmittingCustomSub}
                onClick={() => void fetchYoutubeLesson(previousEpisode.videoId)}
              >
                <Icon name="chevron-left" size={15} /> Tập trước
              </button>
              <button
                type="button" className="yt-ctrl-btn"
                disabled={!nextEpisode || isSubmittingCustomSub}
                onClick={() => nextEpisode && void fetchYoutubeLesson(nextEpisode.videoId)}
              >
                Tập sau <Icon name="chevron-right" size={15} />
              </button>
            </div>

            {recentVideos.length > 0 && (
              <div className="yt-presets-row">
                <span className="yt-presets-label">Đã mở gần đây:</span>
                {recentVideos.map((rv) => (
                  <button
                    key={rv.videoId}
                    type="button"
                    className={`yt-preset-chip${videoId === rv.videoId ? ' is-active' : ''}`}
                    onClick={() => void fetchYoutubeLesson(rv.videoId)}
                    disabled={isLoading || isSubmittingCustomSub}
                  >
                    <span>{rv.title}</span>
                  </button>
                ))}
              </div>
            )}

            {recognition && (
              <div className="yt-recognition" role="status">
                <div className="yt-presets-row">
                  <strong>{progressLabel(recognition)}</strong>
                  {recognition.stage !== 'queued' && <span>{recognition.percent}%</span>}
                  {recognition.count > 0 && <span>{recognition.count} câu</span>}
                  {recognition.seconds > 0 && <span>{formatTimeMmSs(recognition.seconds)} / {formatTimeMmSs(recognition.duration)}</span>}
                </div>
                <progress max={100} value={recognition.percent || undefined} aria-label="Tiến độ tạo phụ đề" />
              </div>
            )}
            {cacheStatus && lesson && !isLoading && !tabScan && (
              <div className="yt-presets-row">
                <span className="yt-presets-label" role="status">{cacheMessages[cacheStatus]}</span>
                {lesson.captionSource === 'ocr' && (
                  <span className="yt-presets-label">{lineCount - needsTranslation.size}/{lineCount} dòng có Pinyin và nghĩa Việt</span>
                )}
                {needsTranslation.size > 0 && (
                  <button type="button" className="yt-preset-chip" disabled={!!edit} onClick={() => {
                    const line = lesson.lines.find(item => needsTranslation.has(item.id));
                    if (!line) return;
                    playerRef.current?.pauseVideo();
                    setLoopLineIndex(null);
                    setSingleShotEndSec(null);
                    setActiveLineIndex(line.index);
                    setEdit({ index: line.index, hanzi: line.hanzi, meaningVi: line.meaningVi });
                    requestAnimationFrame(() => itemRefs.current.get(line.index)?.scrollIntoView({ block: 'center' }));
                  }}>Kiểm tra nghĩa ({needsTranslation.size})</button>
                )}
                {hiddenCount > 0 && rawLesson && filtered && (
                  <button type="button" className="yt-preset-chip" disabled={!!edit}
                    onClick={() => {
                      const target = showRawOcr ? filtered : rawLesson;
                      const index = target.lines.findIndex(line => line.id === activeLine?.id
                        || line.start >= (activeLine?.start ?? 0));
                      setLoopLineIndex(null);
                      setSingleShotEndSec(null);
                      setActiveLineIndex(index < 0 ? target.lines.length - 1 : index);
                      setShowRawOcr(!showRawOcr);
                    }}>
                    {showRawOcr ? `Ẩn ${hiddenCount} dòng nghi nhiễu` : `Hiện ${hiddenCount} dòng nghi nhiễu`}
                  </button>
                )}
                {!YOUTUBE_LISTENING_PRESETS.some(item => item.videoId === lesson.videoId) && (
                  <button type="button" className="yt-preset-chip" disabled={isLoading}
                    onClick={() => {
                      if (window.confirm('Tạo lại phụ đề sẽ thay thế các câu đã sửa nếu thành công. Tiếp tục?')) {
                        void fetchYoutubeLesson(lesson.videoId, false, true);
                      }
                    }}>Tạo lại phụ đề</button>
                )}
              </div>
            )}

            {errorMsg && (
              <div className="yt-error-banner" role="alert">
                <span>{errorMsg}</span>
              </div>
            )}
          </section>

          {lesson && !isLoading && (pendingVideo || lesson.tabScanUntil !== undefined || tabScan) && (
            <section className="yt-recognition yt-tab-scan" aria-label="Quét chữ từ video">
              {tabScan ? <>
                <div className="yt-presets-row">
                  <strong role="status">{tabScan.stopping ? 'Đang lưu các câu đã quét…'
                    : !tabScan.partial ? 'Chọn tab luyện nghe trong cửa sổ chia sẻ…'
                    : tabScan.draining ? 'Đang xử lý, video sẽ tự phát tiếp…'
                    : isPlaying ? 'Đang quét chữ trong video' : 'Nhấn phát trên video để tiếp tục quét'}</strong>
                  {tabScan.partial && <span>{formatTimeMmSs(tabScan.partial.tabScanUntil ?? 0)} / {formatTimeMmSs(tabScan.partial.durationSeconds)} · {tabScan.partial.lines.length} câu</span>}
                  <button type="button" className="yt-ctrl-btn" disabled={tabScan.stopping || !tabScan.partial}
                    onClick={() => {
                      setTabScan({ ...tabScan, stopping: true });
                      stopTabScan.current?.abort();
                    }}>Dừng và lưu</button>
                </div>
                {tabScan.partial && <progress max={tabScan.partial.durationSeconds || 1}
                  value={tabScan.partial.tabScanUntil ?? 0} aria-label="Tiến độ quét chữ" />}
                <span>Giữ khung hình trong tầm nhìn và tránh tua. Bạn có thể dừng rồi quét tiếp sau.</span>
              </> : <>
                <div className="yt-presets-row">
                  <strong>{lesson.tabScanUntil !== undefined
                    ? 'Đã quét đến ' + formatTimeMmSs(lesson.tabScanUntil) : 'Có chữ Trung trong hình?'}</strong>
                  <button type="button" className="yt-ctrl-btn is-primary" onClick={() => void startTabScan()}
                    disabled={!isPlayerReady || isSubmittingCustomSub}>
                    <Icon name="target" size={16} />
                    {lesson.tabScanUntil !== undefined ? 'Quét tiếp' : 'Quét chữ từ tab này'}
                  </button>
                </div>
                <span>Chọn chính tab luyện nghe khi trình duyệt hỏi. Video sẽ phát theo thời gian thực. Chỉ dải dưới video được gửi đến dịch vụ OCR, không thu âm. Câu chưa có nghĩa sẽ được gửi đến Google Dịch.</span>
              </>}
            </section>
          )}

          {pendingVideo && !tabScan && (
            <div className="yt-custom-sub-box">
              <div className="yt-presets-row">
                <span role="status">{isLoading ? 'Đang tải lại phụ đề…' : pendingVideo.reason}</span>
                <button type="button" className="yt-ctrl-btn" disabled={isLoading || isSubmittingCustomSub}
                  onClick={() => void fetchYoutubeLesson(pendingVideo.videoId, true)}>
                  Thử tải lại phụ đề
                </button>
              </div>
              <details>
                <summary>Thêm phụ đề của bạn</summary>
                <label htmlFor="yt-custom-sub">Lời thoại chữ Hán hoặc phụ đề SRT, VTT</label>
                <textarea
                  id="yt-custom-sub"
                  className="yt-custom-sub-textarea"
                  value={customSubText}
                  onChange={(e) => setCustomSubText(e.target.value)}
                  placeholder={'Ví dụ:\n你好，请问你叫什么名字？\n我叫李文，很高兴认识你！\n(Hoặc dán nguyên nội dung file phụ đề .srt / .vtt có mốc thời gian)'}
                />
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="yt-ctrl-btn is-primary"
                    onClick={() => void handleSubmitCustomSubtitles()}
                    disabled={isLoading || isSubmittingCustomSub || !customSubText.trim()}
                  >
                    {isSubmittingCustomSub
                      ? 'Đang tạo Pinyin & Dịch nghĩa…'
                      : 'Tạo phụ đề cho video'}
                  </button>
                </div>
              </details>
            </div>
          )}

          {lesson && <div className={`yt-main-grid${focusMode ? ' is-focused' : ''}${stackedFocus ? ' is-stacked' : ''}${tabScan ? ' is-scanning' : ''}`}>
            {activeLine && <header className="yt-view-bar">
              <h2 title={lesson.title}>{lesson.title}</h2>
              {stackedFocus && wideScreen && subtitleToolbar}
              {focusMode && wideScreen && (
                <button
                  type="button"
                  className="yt-focus-btn yt-layout-btn"
                  onClick={() => setSplitFocus(value => !value)}
                  title={splitFocus ? 'Đặt phụ đề sát dưới video' : 'Đặt phụ đề bên cạnh video'}
                >
                  <Icon name={splitFocus ? 'layers' : 'panel-left'} size={17} />
                  {splitFocus ? 'Một cột' : 'Chia đôi'}
                </button>
              )}
              <button
                ref={focusButtonRef}
                type="button"
                className="yt-focus-btn"
                disabled={isLoading && !recognition}
                onClick={focusMode ? exitFocusMode : () => setFocusMode(true)}
                title={focusMode ? 'Trở về bố cục thường (Esc)' : 'Xem video và phụ đề lớn trong cùng một khung'}
              >
                <Icon name={focusMode ? 'x' : 'target'} size={18} />
                {focusMode ? 'Thoát tập trung' : 'Chế độ tập trung'}
              </button>
            </header>}
            <div className="yt-left-col">
              {/* Khung Video YouTube */}
              <div className="yt-video-card">
                <div className="yt-video-aspect">
                  <div ref={playerMountRef} className="yt-player-mount" />
                </div>
              </div>
              {playerFailed && (
                <div className="yt-error-banner" role="alert">
                  YouTube chưa phát được video này.
                  <button type="button" className="yt-ctrl-btn" onClick={() => {
                    setPlayerFailed(false);
                    setPlayerAttempt(attempt => attempt + 1);
                  }}>
                    Thử tải lại video
                  </button>
                  <a href={`https://www.youtube.com/watch?v=${lesson.videoId}&t=${Math.floor(activeLine?.start ?? 0)}s`}
                    target="_blank" rel="noopener noreferrer">
                    Mở trên YouTube tại {formatTimeMmSs(activeLine?.start ?? 0)}
                  </a>
                </div>
              )}

              {activeLine && !inlineSubtitle && <section className="yt-live-sub-card" aria-label="Phụ đề câu đang nghe">
                {!stackedFocus && subtitleToolbar}
                {liveSubtitle}
                {stackedFocus && !wideScreen && subtitleToolbar}

                {focusMode && !stackedFocus && (
                  <p className="yt-click-lookup-hint">Chạm vào từ để tra nghĩa và nghe phát âm.</p>
                )}
                {!focusMode && <p className="yt-click-lookup-hint">
                  💡 <strong>Click trực tiếp vào bất kỳ từ tiếng Trung nào</strong> để tạm dừng video và mở từ điển nghĩa Việt + phát âm ngay tại chỗ.
                </p>}
              </section>}

              {/* Bảng Điều Khiển Nghe Từng Câu & Chỉnh Tốc Độ (Rất chậm / Chậm / Bình thường / Nhanh) */}
              {!tabScan && <section className="yt-controls-card" aria-label="Điều khiển câu và tốc độ phát">
                <div className="yt-transport-row">
                  {activeLine && <button
                    type="button"
                    className="yt-ctrl-btn"
                    disabled={activeLineIndex <= 0}
                    onClick={() => playSpecificSentence(Math.max(0, activeLineIndex - 1), playMode === 'pause_each')}
                    title="Phím tắt: Mũi tên trái (←)"
                  >
                    <Icon name="chevron-left" size={15} />
                    <span>{inOpening ? 'Từ trước' : 'Câu trước'}</span>
                  </button>}

                  {activeLine && <button
                    type="button"
                    className="yt-ctrl-btn"
                    onClick={() => playSpecificSentence(activeLineIndex, true)}
                    title="Nghe trọn vẹn đúng 1 câu hiện tại rồi dừng (Phím tắt: R)"
                  >
                    <Icon name="rotate" size={14} />
                    {focusMode ? 'Nghe lại' : inOpening ? 'Nghe lại đoạn nhạc' : 'Nghe từng câu này'}
                  </button>}

                  <button
                    type="button"
                    className="yt-ctrl-btn is-primary"
                    disabled={!isPlayerReady}
                    onClick={toggleMainPlayPause}
                    title="Phím tắt: Space"
                  >
                    <Icon name={isPlaying ? 'stop' : 'play'} size={15} />
                    {isPlaying ? 'Tạm dừng' : 'Phát video'}
                  </button>

                  {activeLine && <button
                    type="button"
                    className="yt-ctrl-btn"
                    disabled={activeLineIndex >= lesson.lines.length - 1}
                    onClick={() =>
                      playSpecificSentence(
                        Math.min(lesson.lines.length - 1, activeLineIndex + 1),
                        playMode === 'pause_each',
                      )
                    }
                    title="Phím tắt: Mũi tên phải (→)"
                  >
                    <span>{inOpening && activeLineIndex + 1 < openingCount ? 'Từ tiếp' : 'Câu tiếp'}</span>
                    <Icon name="chevron-right" size={15} />
                  </button>}
                </div>

                <div className="yt-speed-mode-row">
                  {activeLine && <div className="yt-pill-group" role="group" aria-label="Chế độ phát câu">
                    <span className="yt-group-label">Chế độ:</span>
                    <button
                      type="button"
                      className={`yt-rate-pill${playMode === 'continuous' && loopLineIndex === null ? ' is-active' : ''}`}
                      onClick={() => {
                        setLoopLineIndex(null);
                        setSingleShotEndSec(null);
                        setPlayMode('continuous');
                      }}
                    >
                      Liên tục
                    </button>
                    <button
                      type="button"
                      className={`yt-rate-pill${playMode === 'pause_each' && loopLineIndex === null ? ' is-active' : ''}`}
                      onClick={() => {
                        setLoopLineIndex(null);
                        setSingleShotEndSec(null);
                        setPlayMode('pause_each');
                      }}
                      title="Tự động dừng lại sau mỗi câu để bạn nghe kỹ từng câu"
                    >
                      Tự dừng mỗi câu
                    </button>
                    <button
                      type="button"
                      className={`yt-rate-pill${playMode === 'loop_one' || loopLineIndex !== null ? ' is-active' : ''}`}
                      onClick={() => {
                        setSingleShotEndSec(null);
                        if (playMode === 'loop_one' || loopLineIndex !== null) {
                          setLoopLineIndex(null);
                          setPlayMode('continuous');
                        } else {
                          setPlayMode('loop_one');
                        }
                      }}
                      title="Lặp đi lặp lại câu hiện tại để luyện nghe sâu & nhại lại (Shadowing)"
                    >
                      {focusMode ? 'Lặp câu' : '🔁 Lặp câu'}
                    </button>
                  </div>}

                  <div className="yt-pill-group" role="group" aria-label="Tốc độ nghe">
                    <span className="yt-group-label">Tốc độ:</span>
                    {PLAYBACK_RATES.map((r) => (
                      <button
                        key={r.value}
                        type="button"
                        className={`yt-rate-pill${playbackRate === r.value ? ' is-active' : ''}`}
                        onClick={() => handleChangeSpeed(r.value)}
                        title={`Nghe ở tốc độ ${r.desc} (${r.label})`}
                      >
                        {focusMode ? r.label : `${r.desc} (${r.label})`}
                      </button>
                    ))}
                  </div>
                </div>
              </section>}
            </div>



            {tabScan && <aside className="yt-scan-preview" aria-label="Kết quả quét chữ">
              <div className="yt-presets-row">
                <strong>Câu vừa nhận diện</strong>
                {lastScanned && <span>{formatTimeMmSs(lastScanned.start)} – {formatTimeMmSs(lastScanned.end)}</span>}
              </div>
              {lastScanned ? <>
                <div lang="zh-CN" className="yt-scan-hanzi">{lastScanned.hanzi}</div>
                <div className="yt-scan-pinyin">{lastScanned.pinyin}</div>
                <p className="yt-live-meaning-vi">{isPhoneticTranslation(lastScanned)
                  ? 'Cần kiểm tra nghĩa tiếng Việt' : lastScanned.meaningVi || 'Chưa dịch được câu này.'}</p>
              </> : <span>{(tabScan.partial?.tabScanUntil ?? 0) >= 15
                ? 'Chưa thấy chữ Hán. Hãy kiểm tra vùng dưới video có chữ rõ và không bị thanh điều khiển che.'
                : 'Chữ Hán, Pinyin và nghĩa tiếng Việt sẽ hiện ở đây khi đọc được câu đầu tiên.'}</span>}
            </aside>}
            {activeLine && <aside className="yt-transcript-card" aria-label="Danh sách lời thoại từng câu">
              <header className="yt-transcript-header">
                <div>
                  <h3 className="yt-transcript-title">
                    {openingCount ? `${openingCount} từ mở đầu · ${dialogueCount} câu thoại` : `Lời thoại theo từng câu (${dialogueCount})`}
                  </h3>
                  <span className="yt-transcript-sub">{lesson.channelTitle}</span>
                </div>
                <button
                  type="button"
                  className={`yt-sub-toggle-btn${autoScroll ? ' is-on' : ''}`}
                  aria-pressed={autoScroll}
                  onClick={() => setAutoScroll((v) => !v)}
                >
                  {autoScroll ? '✓ Tự cuộn' : 'Tắt cuộn'}
                </button>
                {inlineSubtitle && subtitleToggles}
              </header>

              <ul ref={transcriptListRef} className="yt-transcript-list" data-follow={autoScroll}>
                {lesson.lines.map((line, idx) => {
                  const isCurrent = idx === activeLineIndex;
                  const isOpeningWord = idx < openingCount;
                  const isLoopingThis = loopLineIndex === idx || (playMode === 'loop_one' && isCurrent);
                  return (
                    <li
                      key={line.id}
                      ref={(el) => {
                        if (el) itemRefs.current.set(idx, el);
                        else itemRefs.current.delete(idx);
                      }}
                      className={`yt-sentence-item${isCurrent ? ' is-active' : ''}`}
                      aria-current={isCurrent ? 'step' : undefined}
                    >
                      <div className="yt-sentence-top">
                        <button
                          type="button"
                          className="yt-sentence-play-btn"
                          onClick={() => playSpecificSentence(idx, true)}
                          title={isOpeningWord ? 'Nghe đoạn nhạc luyện từ này' : 'Bấm để nghe trọn vẹn câu này trên video'}
                        >
                          <Icon name="play" size={11} />
                          <span>
                            {isOpeningWord ? `♫ Từ ${idx + 1}` : `#${idx - openingCount + 1}`} · {formatTimeMmSs(line.start)}
                          </span>
                        </button>

                        <div className="yt-sentence-actions">
                          {!isOpeningWord && !isLoading && (
                            <button type="button" className="yt-mini-icon-btn"
                              onClick={() => setEdit({ index: idx, hanzi: line.hanzi, meaningVi: line.meaningVi })}>
                              {needsTranslation.has(line.id) || (line.confidence !== undefined && line.confidence < .85) ? 'Kiểm tra' : 'Sửa'}
                            </button>
                          )}
                          <button
                            type="button"
                            className={`yt-mini-icon-btn${isLoopingThis ? ' is-looping' : ''}`}
                            onClick={() => toggleLoopSentence(idx)}
                            title="Lặp đi lặp lại câu này"
                          >
                            {isLoopingThis ? '🔁 Đang lặp' : '🔁 Lặp'}
                          </button>
                          <button
                            type="button"
                            className="yt-mini-icon-btn"
                            onClick={() => {
                              if (playerRef.current && isPlayerReady && isPlaying) {
                                playerRef.current.pauseVideo();
                              }
                              speech.speak(line.hanzi, {
                                key: `yt-tts-${line.id}`,
                                pinyin: line.pinyin,
                                rate: playbackRate <= 0.75 ? 0.7 : 0.9,
                              });
                            }}
                            title="Nghe phát âm mẫu rõ từng chữ bằng giọng từ điển"
                          >
                            🔊 Đọc mẫu
                          </button>
                        </div>
                      </div>

                      {edit?.index === idx && (
                        <div className="yt-line-editor">
                          <input aria-label="Chữ Hán" value={edit.hanzi} maxLength={500}
                            onChange={event => setEdit({ ...edit, hanzi: event.target.value })} />
                          <input aria-label="Nghĩa tiếng Việt" value={edit.meaningVi} maxLength={1000}
                            onChange={event => setEdit({ ...edit, meaningVi: event.target.value })} />
                          <div className="yt-presets-row">
                            <button type="button" className="yt-ctrl-btn is-primary"
                              disabled={!/\p{Script=Han}/u.test(edit.hanzi)} onClick={() => void saveLineEdit()}>Lưu câu</button>
                            <button type="button" className="yt-ctrl-btn" onClick={() => setEdit(null)}>Hủy</button>
                          </div>
                        </div>
                      )}
                      {isCurrent && inlineSubtitle ? liveSubtitle : (
                        <>
                          <div className="yt-sentence-hanzi-line">
                            {line.tokens.map((tok, tIdx) =>
                              tok.isWord ? (
                                <button
                                  key={`${line.id}-tw-${tIdx}`}
                                  type="button"
                                  className="yt-inline-word"
                                  onClick={() => handleWordLookup(tok)}
                                  title={`Tra từ “${tok.text}” (${tok.pinyin})`}
                                >
                                  {tok.text}
                                </button>
                              ) : (
                                <span key={`${line.id}-tp-${tIdx}`} className="yt-inline-punct">
                                  {tok.text}
                                </span>
                              ),
                            )}
                          </div>

                          {showPinyin && <p className="yt-sentence-pinyin">{line.pinyin}</p>}
                          {showMeaning && (needsTranslation.has(line.id)
                            ? <p className="yt-sentence-vi">Cần kiểm tra nghĩa tiếng Việt</p>
                            : line.meaningVi && <p className="yt-sentence-vi">{line.meaningVi}</p>)}
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </aside>}
          </div>}
        </>
      )}
    </div>
  );
}
