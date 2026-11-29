'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { compilePlainTtsTextFromPinyin } from './pinyinAudio';

export type SpeakItem = {
  text: string;
  /** Pinyin chuẩn của bài học (ví dụ: "zhòng", "nǚ’ér", "Mā zhòng má, wǒ fàng mǎ.") */
  pinyin?: string;
  /** Chế độ phát: 'pinyin' ép phát từ Kho MP3 Âm tiết Pinyin người thật; 'auto' tự chọn tối ưu */
  mode?: 'auto' | 'pinyin';
  /** Chọn giọng khác nhau cho từng người nói (khi fallback Web Speech API). */
  voice?: number;
};

export type SpeakOptions = {
  /** Định danh của lượt đọc, để giao diện biết nút/câu nào đang được đọc. */
  key?: string;
  rate?: number;
  /** Pinyin chuẩn khi gọi speak(text, { pinyin }). */
  pinyin?: string;
  /** Chế độ phát ('auto' | 'pinyin'). */
  mode?: 'auto' | 'pinyin';
  /** Bắt đầu đọc từ phần tử thứ mấy trong danh sách. */
  startIndex?: number;
};

export type ChineseSpeech = {
  supported: boolean;
  voicesReady: boolean;
  hasVoice: boolean;
  activeKey: string | null;
  /** Vị trí (trong danh sách gốc) của câu đang được đọc, -1 nếu không đọc. */
  activeIndex: number;
  speak: (items: string | SpeakItem[], options?: SpeakOptions) => void;
  stop: () => void;
};

/** Giọng phổ thông (Trung Quốc đại lục) trước, giọng tự nhiên/online được ưu tiên; bỏ giọng Quảng Đông. */
function pickMandarinVoices(all: SpeechSynthesisVoice[]) {
  const mandarin = all.filter((v) => /^(zh|cmn)([-_](cn|hans|tw|sg))?$/i.test(v.lang) || /^zh[-_]hans/i.test(v.lang));
  const rank = (v: SpeechSynthesisVoice) =>
    (/(cn|hans)/i.test(v.lang) ? 0 : 3) +
    (/(xiaoxiao|yunxi|xiaoyi|yunjian|natural|neural)/i.test(v.name) ? 0 : /(online|google)/i.test(v.name) ? 1 : 2);
  return [...mandarin].sort((a, b) => rank(a) - rank(b));
}

function cleanDisplayAnnotations(rawText: string): string {
  return rawText
    .replace(/[（(][a-zA-Z0-9\s,，āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü/]+[)）]/g, '')
    .replace(/\bAI(?=\s*小语)/gi, 'A.I. ')
    .replace(/\s*\/\s*/g, '，')
    .trim();
}

/**
 * Hệ thống phát âm tiếng Trung lấy Pinyin & SSML làm gốc (KHÔNG ép chữ đồng âm thủ công):
 * - Chữ đơn / âm tiết Pinyin -> phát trực tiếp file thu âm người thật theo mã Pinyin (zhong4.mp3, nv3.mp3, de5.mp3...) qua /api/tts.
 * - Câu hội thoại & từ ghép -> phát qua SSML <phoneme> (khi có Azure Neural TTS) hoặc giọng câu Phổ thông Bắc Kinh chuẩn qua /api/tts.
 * - Offline fallback -> tự động chuyển về Web Speech API của trình duyệt khi mất kết nối mạng.
 */
export function useChineseSpeech(): ChineseSpeech {
  const [supported, setSupported] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voicesReady, setVoicesReady] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const token = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const hasWebSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
    const hasAudio = typeof window !== 'undefined' && typeof Audio !== 'undefined';
    if (!hasWebSpeech && !hasAudio) {
      setSupported(false);
      return;
    }

    if (!hasWebSpeech) {
      setVoicesReady(true);
      return;
    }

    const synth = window.speechSynthesis;
    const load = () => {
      const all = synth.getVoices();
      setVoices(pickMandarinVoices(all));
      if (all.length > 0) setVoicesReady(true);
    };
    load();
    synth.addEventListener('voiceschanged', load);
    const timer = window.setTimeout(() => setVoicesReady(true), 1500);
    return () => {
      synth.removeEventListener('voiceschanged', load);
      window.clearTimeout(timer);
      token.current += 1;
      synth.cancel();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const stop = useCallback(() => {
    token.current += 1;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setActiveKey(null);
    setActiveIndex(-1);
  }, []);

  const speak = useCallback(
    (items: string | SpeakItem[], options: SpeakOptions = {}) => {
      if (typeof window === 'undefined') return;
      const list =
        typeof items === 'string'
          ? [{ text: items, pinyin: options.pinyin, mode: options.mode }]
          : items;
      const start = Math.max(0, Math.min(options.startIndex ?? 0, list.length - 1));
      const queue = list.slice(start);
      if (queue.length === 0) return;

      token.current += 1;
      const current = token.current;

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }

      setActiveKey(options.key ?? list.map((item) => item.text).join(''));
      setActiveIndex(start);

      const finish = () => {
        if (token.current !== current) return;
        setActiveKey(null);
        setActiveIndex(-1);
      };

      const rate = options.rate ?? 0.9;

      const speakItemWithServerAudio = (item: SpeakItem): Promise<boolean> =>
        new Promise((resolve) => {
          if (token.current !== current || typeof Audio === 'undefined') {
            resolve(false);
            return;
          }
          const cleanedText = cleanDisplayAnnotations(item.text);
          const pinyin = (item.pinyin ?? options.pinyin ?? '').trim();
          const mode = item.mode ?? options.mode ?? 'auto';
          if (!cleanedText && !pinyin) {
            resolve(true);
            return;
          }

          const params = new URLSearchParams();
          if (cleanedText) params.set('text', cleanedText);
          if (pinyin) params.set('pinyin', pinyin);
          if (mode === 'pinyin') params.set('mode', 'pinyin');
          // Tham số phiên bản v=4 để vượt qua hoàn toàn bộ nhớ đệm disk cache (immutable) cũ của trình duyệt
          params.set('v', '4');

          const audio = new Audio(`/api/tts?${params.toString()}`);
          audioRef.current = audio;
          audio.playbackRate = Math.max(0.55, Math.min(1.25, rate / 0.9));

          const cleanup = () => {
            audio.onended = null;
            audio.onerror = null;
          };

          audio.onended = () => {
            cleanup();
            resolve(true);
          };
          audio.onerror = () => {
            // Nếu audio đã phát được một phần (> 0.15s) rồi mới dừng thì KHÔNG trả về false,
            // tránh kích hoạt Web Speech đọc lặp lại cả câu từ đầu.
            const alreadyStarted = audio.currentTime > 0.15;
            cleanup();
            resolve(alreadyStarted);
          };

          audio.play().catch(() => {
            cleanup();
            resolve(false);
          });
        });

      const speakItemWithWebSpeech = (item: SpeakItem): Promise<void> =>
        new Promise((resolve) => {
          if (token.current !== current || !('speechSynthesis' in window)) {
            resolve();
            return;
          }
          const synth = window.speechSynthesis;
          const rawCleaned = cleanDisplayAnnotations(item.text);
          if (!rawCleaned) {
            resolve();
            return;
          }
          const pinyin = (item.pinyin ?? options.pinyin ?? '').trim();
          const spokenText = compilePlainTtsTextFromPinyin(rawCleaned, pinyin || undefined);
          const utterance = new SpeechSynthesisUtterance(spokenText);
          const voice = voices.length > 0 ? voices[(item.voice ?? 0) % voices.length] : undefined;
          utterance.lang = voice?.lang ?? 'zh-CN';
          if (voice) utterance.voice = voice;
          utterance.rate = rate;
          utterance.onend = () => resolve();
          utterance.onerror = () => resolve();
          synth.speak(utterance);
        });

      (async () => {
        for (let i = 0; i < queue.length; i++) {
          if (token.current !== current) return;
          setActiveIndex(start + i);
          const item = queue[i];

          const ok = await speakItemWithServerAudio(item);
          if (!ok && token.current === current) {
            await speakItemWithWebSpeech(item);
          }
        }
        finish();
      })();
    },
    [voices],
  );

  return useMemo(
    () => ({ supported, voicesReady, hasVoice: true, activeKey, activeIndex, speak, stop }),
    [supported, voicesReady, activeKey, activeIndex, speak, stop],
  );
}
