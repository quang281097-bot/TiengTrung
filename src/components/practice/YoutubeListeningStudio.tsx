'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';

import type { ListeningTrack } from '../../data/practiceData';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import {
  CURATED_YOUTUBE_LESSONS,
  extractYoutubeVideoId,
  formatTimeMmSs,
  YOUTUBE_LISTENING_PRESETS,
  type ListeningSubtitleLine,
  type ListeningWordToken,
  type YoutubeListeningLesson,
} from '../../lib/youtubeListening';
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
  cueVideoById: (videoId: string) => void;
  loadVideoById: (videoId: string, startSeconds?: number) => void;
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
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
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

  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      if (window.YT && window.YT.Player) {
        resolve(window.YT);
      }
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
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

type RecentVideoItem = {
  videoId: string;
  title: string;
};

export default function YoutubeListeningStudio({
  initialVideoParam,
  openPassages = false,
  classicTracks,
  classicTips,
}: {
  initialVideoParam?: string;
  openPassages?: boolean;
  classicTracks: ListeningTrack[];
  classicTips: string[];
}) {
  const defaultLesson = CURATED_YOUTUBE_LESSONS.Id6UkrKkhsE;
  const speech = useChineseSpeech();

  const [activeTab, setActiveTab] = useState<'youtube' | 'classic' | 'passages'>(openPassages ? 'passages' : 'youtube');
  const [urlInput, setUrlInput] = useState('https://www.youtube.com/watch?v=Id6UkrKkhsE');
  const [lesson, setLesson] = useState<YoutubeListeningLesson>(defaultLesson);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [needsCustomSub, setNeedsCustomSub] = useState(false);
  const [customSubText, setCustomSubText] = useState('');
  const [isSubmittingCustomSub, setIsSubmittingCustomSub] = useState(false);
  const [recentVideos, setRecentVideos] = useState<RecentVideoItem[]>([]);

  // Player & Subtitle states
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [activeLineIndex, setActiveLineIndex] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [playMode, setPlayMode] = useState<PlayMode>('continuous');
  const [singleShotEndSec, setSingleShotEndSec] = useState<number | null>(null);
  const [loopLineIndex, setLoopLineIndex] = useState<number | null>(null);

  // Display toggles
  const [showHanzi, setShowHanzi] = useState(true);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);

  const playerMountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const loadedVideoIdRef = useRef<string>(defaultLesson.videoId);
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
      const saved = window.localStorage.getItem(RECENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as RecentVideoItem[];
        if (Array.isArray(parsed)) setRecentVideos(parsed.slice(0, 5));
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  const pushRecentVideo = useCallback((videoId: string, title: string) => {
    setRecentVideos((prev) => {
      const filtered = prev.filter((item) => item.videoId !== videoId);
      const next = [{ videoId, title: title.slice(0, 60) }, ...filtered].slice(0, 5);
      try {
        window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const fetchYoutubeLesson = useCallback(
    async (rawUrlOrId: string) => {
      const videoId = extractYoutubeVideoId(rawUrlOrId);
      if (!videoId) {
        setErrorMsg(
          'Link YouTube chưa đúng định dạng. Hãy dán link dạng https://www.youtube.com/watch?v=... hoặc https://youtu.be/...',
        );
        return;
      }

      setErrorMsg('');
      setNeedsCustomSub(false);
      setSingleShotEndSec(null);
      setLoopLineIndex(null);
      speech.stop();

      // Nếu là bài dựng sẵn (như Id6UkrKkhsE), mở tức thì không cần chờ mạng
      if (CURATED_YOUTUBE_LESSONS[videoId]) {
        const curated = CURATED_YOUTUBE_LESSONS[videoId];
        setLesson(curated);
        setActiveLineIndex(0);
        setUrlInput(`https://www.youtube.com/watch?v=${videoId}`);
        return;
      }

      setIsLoading(true);
      try {
        const res = await fetch(`/api/listening/youtube?url=${encodeURIComponent(videoId)}`, {
          cache: 'no-store',
        });
        const data = (await res.json()) as {
          lesson?: YoutubeListeningLesson;
          error?: string;
          code?: string;
          videoMeta?: {
            videoId: string;
            title: string;
            channelTitle: string;
            durationSeconds: number;
            thumbnailUrl: string;
          };
        };

        if (!res.ok) {
          if (data.code === 'NO_CHINESE_CAPTIONS' && data.videoMeta) {
            setLesson({
              ...data.videoMeta,
              captionSource: 'custom',
              lines: [],
            });
            setActiveLineIndex(0);
            setNeedsCustomSub(true);
            setErrorMsg(data.error ?? 'Video này chưa có phụ đề tiếng Trung trên YouTube.');
            return;
          }
          throw new Error(data.error ?? 'Không thể tải phụ đề của video YouTube này.');
        }

        if (data.lesson) {
          setLesson(data.lesson);
          setActiveLineIndex(0);
          setUrlInput(`https://www.youtube.com/watch?v=${data.lesson.videoId}`);
          pushRecentVideo(data.lesson.videoId, data.lesson.title);
        }
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Không thể tải bài luyện nghe.');
      } finally {
        setIsLoading(false);
      }
    },
    [pushRecentVideo, speech],
  );

  // Tự động tải nếu URL có truyền ?v=...
  useEffect(() => {
    if (initialVideoParam) {
      const id = extractYoutubeVideoId(initialVideoParam);
      if (id && id !== defaultLesson.videoId) {
        void fetchYoutubeLesson(id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialVideoParam]);

  // Khởi tạo YouTube IFrame Player
  useEffect(() => {
    if (activeTab !== 'youtube') return;
    let cancelled = false;

    loadYoutubeIframeApi()
      .then((YT) => {
        if (cancelled || !playerMountRef.current) return;
        if (playerRef.current) return;

        const innerDiv = document.createElement('div');
        playerMountRef.current.innerHTML = '';
        playerMountRef.current.appendChild(innerDiv);

        const initialId = lessonRef.current.videoId;
        loadedVideoIdRef.current = initialId;

        const instance = new YT.Player(innerDiv, {
          videoId: initialId,
          playerVars: {
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            cc_load_policy: 0,
            iv_load_policy: 3,
          },
          events: {
            onReady: (ev) => {
              if (cancelled) return;
              playerRef.current = ev.target;
              setIsPlayerReady(true);
              ev.target.setPlaybackRate(playbackRateRef.current);
              if (loadedVideoIdRef.current !== lessonRef.current.videoId) {
                loadedVideoIdRef.current = lessonRef.current.videoId;
                ev.target.cueVideoById(lessonRef.current.videoId);
              }
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              const playing = ev.data === YT.PlayerState.PLAYING;
              setIsPlaying(playing);
              if (playing) {
                ev.target.setPlaybackRate(playbackRateRef.current);
              }
            },
          },
        });
        void instance;
      })
      .catch(() => {
        // Ignore script load error
      });

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore
        }
        playerRef.current = null;
        setIsPlayerReady(false);
        setIsPlaying(false);
      }
    };
  }, [activeTab]);

  // Chuyển sang video mới khi lesson.videoId đổi
  useEffect(() => {
    const player = playerRef.current;
    if (!player || !isPlayerReady) return;
    if (loadedVideoIdRef.current !== lesson.videoId) {
      loadedVideoIdRef.current = lesson.videoId;
      player.cueVideoById(lesson.videoId);
      setIsPlaying(false);
    }
  }, [lesson.videoId, isPlayerReady]);

  // Đồng bộ phụ đề theo thời gian thực + xử lý Nghe từng câu / Tự dừng cuối câu / Lặp lại 1 câu
  useEffect(() => {
    if (!isPlaying || !isPlayerReady) return;

    const timer = window.setInterval(() => {
      const player = playerRef.current;
      const lines = lessonRef.current.lines;
      if (!player || lines.length === 0) return;

      let currentTime = 0;
      try {
        currentTime = player.getCurrentTime();
      } catch {
        return;
      }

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

  // Tự động cuộn danh sách câu bên phải theo câu đang phát (chỉ cuộn bên trong khung transcript)
  useEffect(() => {
    if (!autoScroll) return;
    const container = transcriptListRef.current;
    const itemEl = itemRefs.current.get(activeLineIndex);
    if (!container || !itemEl) return;

    const targetTop = itemEl.offsetTop - container.clientHeight / 2 + itemEl.clientHeight / 2;
    container.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, [activeLineIndex, autoScroll]);

  const activeLine: ListeningSubtitleLine | null = useMemo(
    () => lesson.lines[activeLineIndex] ?? lesson.lines[0] ?? null,
    [lesson.lines, activeLineIndex],
  );

  const playSpecificSentence = useCallback(
    (lineIndex: number, stopAtSentenceEnd: boolean) => {
      const target = lesson.lines[lineIndex];
      const player = playerRef.current;
      if (!target) return;

      speech.stop();
      setActiveLineIndex(lineIndex);
      setLoopLineIndex(null);
      setSingleShotEndSec(stopAtSentenceEnd ? target.end : null);

      if (player && isPlayerReady) {
        player.setPlaybackRate(playbackRate);
        player.seekTo(target.start, true);
        player.playVideo();
      }
    },
    [lesson.lines, isPlayerReady, playbackRate, speech],
  );

  const toggleLoopSentence = useCallback(
    (lineIndex: number) => {
      const target = lesson.lines[lineIndex];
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
        player.setPlaybackRate(playbackRate);
        player.seekTo(target.start, true);
        player.playVideo();
      }
    },
    [lesson.lines, loopLineIndex, isPlayerReady, playbackRate, speech],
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
      });
    },
    [isPlayerReady, isPlaying],
  );

  // Phím tắt tiện lợi khi luyện nghe: Space (Phát/Dừng), ← (Câu trước), → (Câu tiếp), R (Nghe lại câu)
  useEffect(() => {
    if (activeTab !== 'youtube') return;
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target as HTMLElement | null)?.isContentEditable) {
        return;
      }
      if (ev.code === 'Space') {
        ev.preventDefault();
        toggleMainPlayPause();
      } else if (ev.key === 'ArrowLeft' && lesson.lines.length > 0) {
        ev.preventDefault();
        const prevIdx = Math.max(0, activeLineIndex - 1);
        playSpecificSentence(prevIdx, playMode === 'pause_each');
      } else if (ev.key === 'ArrowRight' && lesson.lines.length > 0) {
        ev.preventDefault();
        const nextIdx = Math.min(lesson.lines.length - 1, activeLineIndex + 1);
        playSpecificSentence(nextIdx, playMode === 'pause_each');
      } else if ((ev.key === 'r' || ev.key === 'R') && lesson.lines.length > 0) {
        ev.preventDefault();
        playSpecificSentence(activeLineIndex, true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, activeLineIndex, lesson.lines.length, playMode, playSpecificSentence, toggleMainPlayPause]);

  async function handleSubmitUrl(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (!urlInput.trim() || isLoading) return;
    await fetchYoutubeLesson(urlInput);
  }

  async function handleSubmitCustomSubtitles() {
    if (!customSubText.trim() || isSubmittingCustomSub) return;
    setIsSubmittingCustomSub(true);
    setErrorMsg('');
    try {
      const duration =
        (playerRef.current && isPlayerReady ? Math.round(playerRef.current.getDuration()) : 0) ||
        lesson.durationSeconds ||
        120;
      const res = await fetch('/api/listening/youtube', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: lesson.videoId,
          rawSubtitles: customSubText,
          title: lesson.title,
          channelTitle: lesson.channelTitle,
          durationSeconds: duration,
        }),
      });
      const data = (await res.json()) as { lesson?: YoutubeListeningLesson; error?: string };
      if (!res.ok || !data.lesson) {
        throw new Error(data.error ?? 'Không thể tạo phụ đề từ nội dung đã dán.');
      }
      setLesson(data.lesson);
      setActiveLineIndex(0);
      setNeedsCustomSub(false);
      setCustomSubText('');
      pushRecentVideo(data.lesson.videoId, data.lesson.title);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể xử lý phụ đề.');
    } finally {
      setIsSubmittingCustomSub(false);
    }
  }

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
                  placeholder="Dán link YouTube tiếng Trung vào đây (VD: https://www.youtube.com/watch?v=Id6UkrKkhsE)..."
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
              <button type="submit" className="yt-url-submit" disabled={isLoading}>
                <Icon name="headphones" size={16} />
                {isLoading ? 'Đang trích xuất phụ đề…' : 'Bắt đầu luyện nghe'}
              </button>
            </form>

            <div className="yt-presets-row">
              <span className="yt-presets-label">Bài mẫu gợi ý:</span>
              {YOUTUBE_LISTENING_PRESETS.map((preset) => {
                const isCurrent = lesson.videoId === preset.videoId;
                return (
                  <button
                    key={preset.videoId}
                    type="button"
                    className={`yt-preset-chip${isCurrent ? ' is-active' : ''}`}
                    onClick={() => void fetchYoutubeLesson(preset.videoId)}
                    disabled={isLoading}
                  >
                    <span lang="zh-CN">{preset.title}</span>
                    <span className="yt-preset-badge">{preset.badge}</span>
                  </button>
                );
              })}
            </div>

            {recentVideos.length > 0 && (
              <div className="yt-presets-row">
                <span className="yt-presets-label">Đã mở gần đây:</span>
                {recentVideos.map((rv) => (
                  <button
                    key={rv.videoId}
                    type="button"
                    className={`yt-preset-chip${lesson.videoId === rv.videoId ? ' is-active' : ''}`}
                    onClick={() => void fetchYoutubeLesson(rv.videoId)}
                    disabled={isLoading}
                  >
                    <span>{rv.title}</span>
                  </button>
                ))}
              </div>
            )}

            {errorMsg && (
              <div className="yt-error-banner" role="alert">
                <span>{errorMsg}</span>
              </div>
            )}

            {needsCustomSub && (
              <div className="yt-custom-sub-box">
                <strong>Dán phụ đề chữ Hán hoặc nội dung file SRT / VTT cho video này:</strong>
                <textarea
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
                    disabled={isSubmittingCustomSub || !customSubText.trim()}
                  >
                    {isSubmittingCustomSub
                      ? 'Đang tạo Pinyin & Dịch nghĩa…'
                      : 'Tạo phụ đề Hán – Pinyin – Việt tương tác'}
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Giao diện 2 cột chuẩn Baolingo: Trái (Video + Sub trực tiếp + Tốc độ/Từng câu) | Phải (Danh sách câu) */}
          <div className="yt-main-grid">
            <div className="yt-left-col">
              {/* Khung Video YouTube */}
              <div className="yt-video-card">
                <div className="yt-video-aspect">
                  <div ref={playerMountRef} className="yt-player-mount" />
                </div>
              </div>

              {/* Khung Phụ Đề Tương Tác Trực Tiếp Bên Dưới Video */}
              <section className="yt-live-sub-card" aria-label="Phụ đề câu đang nghe">
                <div className="yt-live-sub-topbar">
                  <div className="yt-live-step-meta">
                    {activeLine ? (
                      <>
                        <span>
                          Câu {activeLine.index + 1} / {lesson.lines.length}
                        </span>
                        <span className="yt-time-pill">
                          {formatTimeMmSs(activeLine.start)} – {formatTimeMmSs(activeLine.end)}
                        </span>
                      </>
                    ) : (
                      <span>{lesson.title}</span>
                    )}
                  </div>

                  <div className="yt-sub-toggles" role="group" aria-label="Bật tắt hiển thị phụ đề">
                    <button
                      type="button"
                      className={`yt-sub-toggle-btn${showHanzi ? ' is-on' : ''}`}
                      onClick={() => setShowHanzi((v) => !v)}
                    >
                      {showHanzi ? '✓ Hán tự' : 'Ẩn Hán tự'}
                    </button>
                    <button
                      type="button"
                      className={`yt-sub-toggle-btn${showPinyin ? ' is-on' : ''}`}
                      onClick={() => setShowPinyin((v) => !v)}
                    >
                      {showPinyin ? '✓ Pinyin' : 'Ẩn Pinyin'}
                    </button>
                    <button
                      type="button"
                      className={`yt-sub-toggle-btn${showMeaning ? ' is-on' : ''}`}
                      onClick={() => setShowMeaning((v) => !v)}
                    >
                      {showMeaning ? '✓ Nghĩa Việt' : 'Ẩn nghĩa'}
                    </button>
                  </div>
                </div>

                <div className="yt-live-sub-body">
                  {activeLine ? (
                    <>
                      {showHanzi || showPinyin ? (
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
                                {showHanzi ? (
                                  <span className="yt-word-hanzi" lang="zh-CN">
                                    {tok.text}
                                  </span>
                                ) : (
                                  <span className="yt-word-hanzi">••</span>
                                )}
                              </button>
                            ) : (
                              <span key={`${activeLine.id}-p-${tIdx}`} className="yt-word-punct">
                                {tok.text}
                              </span>
                            ),
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="yt-masked-pill"
                          onClick={() => {
                            setShowHanzi(true);
                            setShowPinyin(true);
                          }}
                        >
                          👁 Đang ẩn chữ để luyện nghe phản xạ — Bấm để mở đáp án
                        </button>
                      )}

                      {showMeaning && activeLine.meaningVi && (
                        <p className="yt-live-meaning-vi">{activeLine.meaningVi}</p>
                      )}
                    </>
                  ) : (
                    <p className="yt-click-lookup-hint">
                      Dán link một video tiếng Trung có phụ đề CC hoặc dán lời thoại vào khung trên để bắt đầu luyện nghe từng câu.
                    </p>
                  )}
                </div>

                <p className="yt-click-lookup-hint">
                  💡 <strong>Click trực tiếp vào bất kỳ từ tiếng Trung nào</strong> để tạm dừng video và mở từ điển nghĩa Việt + phát âm ngay tại chỗ.
                </p>
              </section>

              {/* Bảng Điều Khiển Nghe Từng Câu & Chỉnh Tốc Độ (Rất chậm / Chậm / Bình thường / Nhanh) */}
              <section className="yt-controls-card" aria-label="Điều khiển câu và tốc độ phát">
                <div className="yt-transport-row">
                  <button
                    type="button"
                    className="yt-ctrl-btn"
                    disabled={lesson.lines.length === 0 || activeLineIndex <= 0}
                    onClick={() => playSpecificSentence(Math.max(0, activeLineIndex - 1), playMode === 'pause_each')}
                    title="Phím tắt: Mũi tên trái (←)"
                  >
                    <Icon name="chevron-left" size={15} />
                    Câu trước
                  </button>

                  <button
                    type="button"
                    className="yt-ctrl-btn"
                    disabled={!activeLine}
                    onClick={() => playSpecificSentence(activeLineIndex, true)}
                    title="Nghe trọn vẹn đúng 1 câu hiện tại rồi dừng (Phím tắt: R)"
                  >
                    <Icon name="rotate" size={14} />
                    Nghe từng câu này
                  </button>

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

                  <button
                    type="button"
                    className="yt-ctrl-btn"
                    disabled={lesson.lines.length === 0 || activeLineIndex >= lesson.lines.length - 1}
                    onClick={() =>
                      playSpecificSentence(
                        Math.min(lesson.lines.length - 1, activeLineIndex + 1),
                        playMode === 'pause_each',
                      )
                    }
                    title="Phím tắt: Mũi tên phải (→)"
                  >
                    Câu tiếp
                    <Icon name="chevron-right" size={15} />
                  </button>
                </div>

                <div className="yt-speed-mode-row">
                  <div className="yt-pill-group" role="group" aria-label="Chế độ phát câu">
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
                      🔁 Lặp câu
                    </button>
                  </div>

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
                        {r.desc} ({r.label})
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* Cột Phải: Danh sách toàn bộ các câu (Sub Hán tự + Pinyin + Nghĩa Việt, bấm nghe từng câu) */}
            <aside className="yt-transcript-card" aria-label="Danh sách lời thoại từng câu">
              <header className="yt-transcript-header">
                <div>
                  <h3 className="yt-transcript-title">Lời thoại theo từng câu ({lesson.lines.length})</h3>
                  <span className="yt-transcript-sub">{lesson.channelTitle}</span>
                </div>
                <button
                  type="button"
                  className={`yt-sub-toggle-btn${autoScroll ? ' is-on' : ''}`}
                  onClick={() => setAutoScroll((v) => !v)}
                >
                  {autoScroll ? '✓ Tự cuộn' : 'Tắt cuộn'}
                </button>
              </header>

              <ul ref={transcriptListRef} className="yt-transcript-list">
                {lesson.lines.map((line, idx) => {
                  const isCurrent = idx === activeLineIndex;
                  const isLoopingThis = loopLineIndex === idx || (playMode === 'loop_one' && isCurrent);
                  return (
                    <li
                      key={line.id}
                      ref={(el) => {
                        if (el) itemRefs.current.set(idx, el);
                        else itemRefs.current.delete(idx);
                      }}
                      className={`yt-sentence-item${isCurrent ? ' is-active' : ''}`}
                    >
                      <div className="yt-sentence-top">
                        <button
                          type="button"
                          className="yt-sentence-play-btn"
                          onClick={() => playSpecificSentence(idx, true)}
                          title="Bấm để nghe trọn vẹn câu này trên video"
                        >
                          <Icon name="play" size={11} />
                          <span>
                            #{idx + 1} · {formatTimeMmSs(line.start)}
                          </span>
                        </button>

                        <div className="yt-sentence-actions">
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

                      {showHanzi && (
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
                      )}

                      {showPinyin && <p className="yt-sentence-pinyin">{line.pinyin}</p>}
                      {showMeaning && line.meaningVi && <p className="yt-sentence-vi">{line.meaningVi}</p>}
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
