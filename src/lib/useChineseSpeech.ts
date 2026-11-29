'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type SpeakItem = {
  text: string;
  /** Văn bản thay thế đồng âm (nếu chữ gốc là chữ đa âm 多音字 khi đứng độc lập). */
  ttsText?: string;
  /** Gợi ý Pinyin để bộ đọc tự động chọn đúng âm của chữ đa âm (ví dụ: 种 zhòng vs zhǒng, 还 hái vs huán). */
  pinyin?: string;
  /** Chọn giọng khác nhau cho từng người nói. */
  voice?: number;
};

export type SpeakOptions = {
  /** Định danh của lượt đọc, để giao diện biết nút/câu nào đang được đọc. */
  key?: string;
  rate?: number;
  /** Gợi ý Pinyin khi gọi speak(text, { pinyin }) cho chữ đơn. */
  pinyin?: string;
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

/**
 * Từ điển đồng âm chuẩn hoá các chữ đa âm (多音字) khi phát âm độc lập 1 chữ/từ,
 * tránh việc bộ TTS đọc nhầm sang âm khác khi không có ngữ cảnh câu.
 */
const ISOLATED_POLYPHONE_MAP: Record<string, string> = {
  // Bài 3 HSK 1: 还 (hái - vẫn, còn) khi đứng một mình thường bị TTS đọc thành huán (trả lại)
  还: '孩',
  // Bài 3 HSK 1: 的 (de - trợ từ kết cấu thanh nhẹ) khi đứng một mình thường bị đọc thành dì (目的)
  的: '得',
  // Bài 3 HSK 1: 吗 (ma - trợ từ nghi vấn thanh nhẹ) khi đứng một mình hay bị đọc thành mǎ (thanh 3)
  吗: '嘛',
  // Bài 4 HSK 1: 呢 (ne - trợ từ ngữ khí cuối câu hỏi) khi đứng một mình hay bị đọc thành ní (毛呢)
  呢: '呐',
  // Bài 5 HSK 1: 号 (hào - ngày, thanh 4) khi đứng một mình tránh bị đọc thành háo (thanh 2)
  号: '浩',
  // Bài 3 HSK 1: 作 trong 工作 (gōngzuò - thanh 4) khi tách riêng 1 chữ hay bị đọc thành zuō (thanh 1)
  作: '做',
  // Bài 3 HSK 1: 喂 (wèi - thanh 4 theo sách giáo trình 《新HSK教程 1》)
  喂: '为',
  // Bài 1 HSK 1 (Vè luyện âm 妈种麻): 种 (zhòng - trồng, thanh 4) khi tách lẻ bị đọc thành zhǒng (hạt giống, thanh 3)
  种: '众',
};

/**
 * Chuẩn hoá văn bản tiếng Trung trước khi đưa vào bộ phát âm (TTS):
 * 1. Xử lý chữ đa âm (多音字) dựa theo Pinyin hoặc bảng đồng âm chuẩn HSK.
 * 2. Chuẩn hoá chữ viết tắt tiếng Anh như "AI小语" -> "A.I.小语" để không bị đọc dính thành "ài".
 * 3. Loại bỏ dấu gạch chéo "/" (như "十四 / 四十") để TTS không đọc chữ "斜杠" (gạch chéo).
 */
export function normalizeChineseTtsText(rawText: string, pinyinHint?: string): string {
  const trimmed = rawText.trim();
  if (!trimmed) return '';

  const lowerPinyin = (pinyinHint ?? '').trim().toLowerCase();

  // 1. Nếu có gợi ý Pinyin cụ thể cho các chữ đa âm phổ biến
  if (trimmed === '种') {
    return lowerPinyin.includes('zhǒng') ? '肿' : '众';
  }
  if (trimmed === '还') {
    return lowerPinyin.includes('huán') ? '环' : '孩';
  }
  if (trimmed === '好') {
    return lowerPinyin.includes('hào') ? '号' : '好';
  }
  if (trimmed === '少') {
    return lowerPinyin.includes('shào') ? '绍' : '少';
  }
  if (trimmed === '长') {
    return lowerPinyin.includes('zhǎng') ? '掌' : '常';
  }
  if (trimmed === '行') {
    return lowerPinyin.includes('háng') ? '航' : '形';
  }
  if (trimmed === '乐') {
    return lowerPinyin.includes('yuè') ? '月' : '勒';
  }
  if (trimmed === '教') {
    return lowerPinyin.includes('jiào') ? '叫' : '交';
  }
  if (trimmed === '觉') {
    return lowerPinyin.includes('jiào') ? '叫' : '决';
  }

  // 2. Nếu là chữ đơn nằm trong bảng chữ đa âm mặc định của giáo trình HSK 1
  if (ISOLATED_POLYPHONE_MAP[trimmed]) {
    return ISOLATED_POLYPHONE_MAP[trimmed];
  }

  // 3. Chuẩn hoá các cụm câu đặc biệt trong bài khóa
  let normalized = trimmed
    // Loại bỏ chú thích tiếng Anh/Pinyin trong ngoặc nếu có, ví dụ "你有（yǒu, have）姐姐吗？"
    .replace(/[（(][a-zA-Z0-9\s,，āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü/]+[)）]/g, '')
    // "AI小语" -> "A.I.小语" để đọc tách 2 chữ cái A - I
    .replace(/\bAI(?=\s*小语)/gi, 'A.I. ')
    // "喂，一飞" -> giữ đúng thanh 4 "Wèi" theo sách giáo trình Bài 3
    .replace(/^喂([，,])/g, '为$1')
    // Thay dấu gạch chéo " / " giữa các chữ Hán bằng dấu phẩy nghỉ nhịp
    .replace(/\s*\/\s*/g, '，');

  return normalized.trim();
}

/** Giọng phổ thông (Trung Quốc đại lục) trước, giọng tự nhiên/online được ưu tiên; bỏ giọng Quảng Đông. */
function pickMandarinVoices(all: SpeechSynthesisVoice[]) {
  const mandarin = all.filter((v) => /^(zh|cmn)([-_](cn|hans|tw|sg))?$/i.test(v.lang) || /^zh[-_]hans/i.test(v.lang));
  const rank = (v: SpeechSynthesisVoice) =>
    (/(cn|hans)/i.test(v.lang) ? 0 : 3) +
    (/(xiaoxiao|yunxi|xiaoyi|yunjian|natural|neural)/i.test(v.name) ? 0 : /(online|google)/i.test(v.name) ? 1 : 2);
  return [...mandarin].sort((a, b) => rank(a) - rank(b));
}

/**
 * Đọc tiếng Trung kết hợp:
 * - Chuẩn hoá chữ đa âm (多音字) & quy tắc biến điệu
 * - Phát âm Cloud AI Mandarin (/api/tts) chuẩn Phổ thông Bắc Kinh trên mọi thiết bị
 * - Tự động fallback sang Web Speech API (window.speechSynthesis) khi offline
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
      const list = typeof items === 'string' ? [{ text: items, pinyin: options.pinyin }] : items;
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

      // Phát một mục bằng Web Speech API (dùng khi có giọng Natural chất lượng cao hoặc khi fallback offline)
      const speakItemWithWebSpeech = (item: SpeakItem): Promise<void> =>
        new Promise((resolve) => {
          if (token.current !== current || !('speechSynthesis' in window)) {
            resolve();
            return;
          }
          const synth = window.speechSynthesis;
          const spokenText = normalizeChineseTtsText(item.ttsText ?? item.text, item.pinyin ?? options.pinyin);
          const utterance = new SpeechSynthesisUtterance(spokenText);
          const voice = voices.length > 0 ? voices[(item.voice ?? 0) % voices.length] : undefined;
          utterance.lang = voice?.lang ?? 'zh-CN';
          if (voice) utterance.voice = voice;
          utterance.rate = rate;
          utterance.onend = () => resolve();
          utterance.onerror = () => resolve();
          synth.speak(utterance);
        });

      // Phát một mục bằng Cloud AI Mandarin Audio (/api/tts) giúp phát âm chuẩn Bắc Kinh trên mọi thiết bị
      const speakItemWithCloudAudio = (item: SpeakItem): Promise<boolean> =>
        new Promise((resolve) => {
          if (token.current !== current || typeof Audio === 'undefined') {
            resolve(false);
            return;
          }
          const spokenText = normalizeChineseTtsText(item.ttsText ?? item.text, item.pinyin ?? options.pinyin);
          if (!spokenText) {
            resolve(true);
            return;
          }
          const audio = new Audio(`/api/tts?text=${encodeURIComponent(spokenText)}`);
          audioRef.current = audio;
          // Điều chỉnh tốc độ phát mượt mà (0.55x .. 1.15x)
          audio.playbackRate = Math.max(0.5, Math.min(1.25, rate / 0.92));

          const cleanup = () => {
            audio.onended = null;
            audio.onerror = null;
          };

          audio.onended = () => {
            cleanup();
            resolve(true);
          };
          audio.onerror = () => {
            cleanup();
            resolve(false);
          };

          audio.play().catch(() => {
            cleanup();
            resolve(false);
          });
        });

      // Kiểm tra xem trình duyệt có sẵn giọng Neural/Natural zh-CN chất lượng cao (như Edge Xiaoxiao/Yunxi) hay không
      const hasHighQualityLocalVoice = voices.some(
        (v) => /(cn|hans)/i.test(v.lang) && /(xiaoxiao|yunxi|xiaoyi|yunjian|natural|neural)/i.test(v.name),
      );

      (async () => {
        for (let i = 0; i < queue.length; i++) {
          if (token.current !== current) return;
          setActiveIndex(start + i);
          const item = queue[i];

          // Nếu không có giọng Neural local hoặc chỉ đọc từ/câu ngắn, ưu tiên Cloud TTS chuẩn Bắc Kinh;
          // nếu offline hoặc Cloud TTS lỗi thì tự động chuyển ngay sang Web Speech API.
          if (!hasHighQualityLocalVoice) {
            const ok = await speakItemWithCloudAudio(item);
            if (!ok && token.current === current) {
              await speakItemWithWebSpeech(item);
            }
          } else {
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
