'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type SpeakItem = {
  text: string;
  /** Văn bản thay thế đồng âm (nếu chữ gốc là chữ đa âm 多音字). */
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
  /** Gợi ý Pinyin khi gọi speak(text, { pinyin }). */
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
 * Bảng ánh xạ chữ đa âm (多音字) -> chữ đơn âm (单音字 - chỉ có duy nhất 1 cách đọc trong tiếng Trung)
 * theo từng âm Pinyin cụ thể. Giúp mọi bộ TTS (kể cả Google TTS và Web Speech API) đọc đúng 100%.
 */
const POLYPHONE_BY_PINYIN: Record<string, Record<string, string>> = {
  种: {
    zhòng: '众', // trồng (妈种麻 Mā zhòng má)
    zhǒng: '肿', // hạt giống, chủng loại
    chóng: '虫', // họ Trùng
  },
  还: {
    hái: '孩', // vẫn, còn (你工作还忙吗？)
    huán: '环', // trả lại
  },
  乐: {
    lè: '勒', // vui vẻ (杨同乐 Yáng Tónglè, 快乐 kuàilè)
    yuè: '月', // âm nhạc (音乐 yīnyuè)
  },
  好: {
    hǎo: '好', // tốt, khỏe (你好)
    hào: '号', // yêu thích (爱好 àihào)
  },
  少: {
    shǎo: '少', // ít
    shao: '少', // bao nhiêu (多少 duōshao)
    shào: '绍', // thiếu niên (少年 shàonián)
  },
  长: {
    cháng: '常', // dài
    zhǎng: '掌', // trưởng, lớn lên
  },
  行: {
    xíng: '形', // được, đi bộ
    háng: '航', // ngân hàng, ngành nghề
  },
  教: {
    jiāo: '交', // dạy học (教书)
    jiào: '叫', // giáo viên, phòng học (教室, 教程)
  },
  觉: {
    jué: '决', // cảm thấy (觉得)
    jiào: '叫', // ngủ (睡觉 shuìjiào)
  },
  只: {
    zhǐ: '纸', // chỉ (只有)
    zhī: '汁', // lượng từ con vật (一只猫)
  },
  发: {
    fā: '伐', // phát triển, gửi
    fà: '法', // tóc (头发)
  },
  为: {
    wèi: '胃', // vì, để (因为, 为了)
    wéi: '围', // làm, trở thành (成为)
  },
  重: {
    zhòng: '众', // nặng, quan trọng
    chóng: '虫', // lặp lại (重新)
  },
  都: {
    dōu: '兜', // đều (都是)
    dū: '督', // thủ đô (首都)
  },
  看: {
    kàn: '看', // nhìn, xem (好看)
    kān: '刊', // trông coi (看门)
  },
  分: {
    fēn: '芬', // phút, phân chia
    fèn: '奋', // thành phần, bổn phận
  },
  作: {
    zuò: '做', // làm việc (工作 gōngzuò)
    zuō: '桌', // xưởng (作坊)
  },
  喂: {
    wèi: '胃', // alo (thanh 4 theo giáo trình HSK 1 Bài 3)
    wéi: '围', // alo (thanh 2)
  },
  号: {
    hào: '浩', // ngày, số hiệu (几号)
    háo: '毫', // gào thét
  },
};

/**
 * Từ điển đồng âm chuẩn hoá khi phát âm độc lập 1 chữ/từ không kèm Pinyin.
 */
const ISOLATED_POLYPHONE_MAP: Record<string, string> = {
  种: '众', // zhòng (Bài 1: 妈种麻)
  还: '孩', // hái (Bài 3: 还忙)
  的: '得', // de
  吗: '嘛', // ma
  呢: '呐', // ne
  号: '浩', // hào
  作: '做', // zuò
  喂: '胃', // wèi
};

/**
 * Chuẩn hoá các cụm từ/câu có chữ đa âm dễ bị TTS phân tích sai ngữ cảnh (như 妈种麻, 杨同乐, 还很忙...).
 */
function applyPhrasePolyphoneFixes(text: string): string {
  return (
    text
      // Bài 1 (Vè luyện âm): "妈种麻" -> chữ 种 là động từ thanh 4 (zhòng = trồng), ép bằng chữ đồng âm "众" (zhòng)
      .replace(/妈种麻/g, '妈众麻')
      .replace(/种麻/g, '众麻')
      .replace(/种花/g, '众花')
      .replace(/种树/g, '众树')
      .replace(/种菜/g, '众菜')
      // Bài 3, 4, 5: Tên riêng "杨同乐" (Yáng Tónglè) -> chữ 乐 đọc là lè, ép bằng "勒" để không đọc nhầm thành yuè
      .replace(/同乐/g, '同勒')
      // Bài 2, 3: "还" khi đứng trước 忙 / 很 / 是 / 会 / 有 / 没 đều đọc là hái (vẫn/còn)
      .replace(/还(?=[忙很是会有没不])/g, '孩')
      // Bài 3: "喂，一飞" -> giữ đúng thanh 4 (Wèi) theo sách giáo trình
      .replace(/^喂([，,！!])/g, '胃$1')
  );
}

/**
 * Căn chỉnh từng chữ Hán với từng âm tiết Pinyin (nếu được truyền vào)
 * để tự động thay thế mọi chữ đa âm (多音字) trong câu hoặc từ bằng chữ đơn âm chuẩn 100%.
 */
function alignHanziWithPinyin(hanziText: string, pinyinHint?: string): string {
  if (!pinyinHint) return hanziText;

  // Tách danh sách âm tiết Pinyin (bỏ dấu câu, tách cả các từ dính liền nếu có)
  const rawSyllables = pinyinHint
    .toLowerCase()
    .replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s']/g, ' ')
    .split(/[\s']+/)
    .filter(Boolean);

  // Chỉ trích xuất các chữ Hán trong câu
  const hanziChars = Array.from(hanziText).filter((ch) => /\p{Script=Han}/u.test(ch));

  // Nếu số lượng âm tiết Pinyin khớp với số chữ Hán (ví dụ câu vè, từ đơn, hoặc câu có Pinyin tách chữ)
  if (rawSyllables.length === hanziChars.length && hanziChars.length > 0) {
    let hanziIdx = 0;
    return Array.from(hanziText)
      .map((ch) => {
        if (!/\p{Script=Han}/u.test(ch)) return ch;
        const syllable = rawSyllables[hanziIdx++];
        const mapForChar = POLYPHONE_BY_PINYIN[ch];
        if (mapForChar && syllable && mapForChar[syllable]) {
          return mapForChar[syllable];
        }
        return ch;
      })
      .join('');
  }

  // Trường hợp chỉ có 1 chữ Hán đơn lẻ và có pinyinHint
  if (hanziChars.length === 1) {
    const ch = hanziChars[0];
    const mapForChar = POLYPHONE_BY_PINYIN[ch];
    if (mapForChar) {
      for (const [py, replacement] of Object.entries(mapForChar)) {
        if (rawSyllables.includes(py) || pinyinHint.toLowerCase().includes(py)) {
          return hanziText.replace(ch, replacement);
        }
      }
    }
  }

  return hanziText;
}

/**
 * Chuẩn hoá văn bản tiếng Trung trước khi đưa vào bộ phát âm (TTS):
 * 1. Sửa các cụm từ chứa chữ đa âm trong bài học (như 妈种麻 -> 妈众麻).
 * 2. Đối chiếu từng chữ Hán với Pinyin của bài học để ép đúng thanh điệu cho chữ đa âm (多音字).
 * 3. Chuẩn hoá chữ viết tắt tiếng Anh như "AI小语" -> "A.I. 小语" và bỏ ký hiệu "/".
 */
export function normalizeChineseTtsText(rawText: string, pinyinHint?: string): string {
  const trimmed = rawText.trim();
  if (!trimmed) return '';

  // Bước 1: Loại bỏ chú thích tiếng Anh/Pinyin trong ngoặc nếu có, thay "/" bằng dấu phẩy
  let cleaned = trimmed
    .replace(/[（(][a-zA-Z0-9\s,，āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü/]+[)）]/g, '')
    .replace(/\bAI(?=\s*小语)/gi, 'A.I. ')
    .replace(/\s*\/\s*/g, '，')
    .trim();

  // Bước 2: Sửa các cụm từ có chữ đa âm đặc trưng trong giáo trình (như 妈种麻 -> 妈众麻)
  cleaned = applyPhrasePolyphoneFixes(cleaned);

  // Bước 3: Đối chiếu Pinyin với từng chữ Hán trong câu/từ
  cleaned = alignHanziWithPinyin(cleaned, pinyinHint);

  // Bước 4: Nếu vẫn là 1 chữ đơn nằm trong bảng chữ đa âm mặc định
  if (ISOLATED_POLYPHONE_MAP[cleaned]) {
    return ISOLATED_POLYPHONE_MAP[cleaned];
  }

  return cleaned;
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
 * - Chuẩn hoá chữ đa âm (多音字) theo Pinyin từng chữ & cụm từ
 * - Ưu tiên phát âm Cloud AI Mandarin (/api/tts) chuẩn Phổ thông Bắc Kinh trên mọi thiết bị
 * - Tự động fallback sang Web Speech API (window.speechSynthesis) khi offline
 */
export function useChineseSpeech(): ChineseSpeech {
  const [supported, setSupported] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voicesReady, setVoicesReady] = useState(false);
  const [activeKey, setActiveKey] = useState(null as string | null);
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

      (async () => {
        for (let i = 0; i < queue.length; i++) {
          if (token.current !== current) return;
          setActiveIndex(start + i);
          const item = queue[i];

          // Luôn ưu tiên phát qua Cloud TTS (/api/tts) đã chuẩn hoá chữ đa âm để đồng nhất giọng chuẩn Bắc Kinh;
          // nếu offline hoặc lỗi mạng thì fallback tức thì sang Web Speech API (cũng đã chuẩn hoá chữ đa âm).
          const ok = await speakItemWithCloudAudio(item);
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
