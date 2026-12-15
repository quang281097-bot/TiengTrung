import { pinyin } from 'pinyin-pro';

export type ListeningWordToken = {
  text: string;
  pinyin: string;
  isWord: boolean;
};

export type ListeningSubtitleLine = {
  id: string;
  index: number;
  start: number;
  end: number;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  tokens: ListeningWordToken[];
};

export type YoutubeListeningLesson = {
  videoId: string;
  title: string;
  channelTitle: string;
  durationSeconds: number;
  thumbnailUrl: string;
  hskBadge?: string;
  captionSource: 'youtube-cc' | 'curated' | 'custom';
  lines: ListeningSubtitleLine[];
};

export type YoutubePresetMeta = {
  videoId: string;
  title: string;
  badge: string;
};

export const YOUTUBE_LISTENING_PRESETS: YoutubePresetMeta[] = [
  {
    videoId: 'Id6UkrKkhsE',
    title: '凯丽老师的课堂 18：你要什么？',
    badge: 'HSK 1 · Mẫu Baolingo',
  },
  {
    videoId: 'rwnyaH6cTDE',
    title: '餐车中文对话：面条和饺子',
    badge: 'HSK 1–2 · Hội thoại',
  },
  {
    videoId: 'jdS3ghjgc54',
    title: '小雨去超市 (Xiaoyu đi siêu thị)',
    badge: 'HSK 1–2 · Truyện ngắn',
  },
  {
    videoId: 'oLHfnK9IVZs',
    title: 'Slow Chinese Vlog：一日三餐',
    badge: 'HSK 2–3 · Vlog',
  },
];

const HANZI_CHAR_RE = /[\u3400-\u9fff\uF900-\uFAFF]/;
const HANZI_RUN_RE = /[\u3400-\u9fff\uF900-\uFAFF]+/g;

/**
 * Trích xuất mã video YouTube 11 ký tự từ mọi định dạng link phổ biến:
 * - https://www.youtube.com/watch?v=Id6UkrKkhsE
 * - https://youtu.be/Id6UkrKkhsE
 * - https://www.youtube.com/shorts/Id6UkrKkhsE
 * - https://www.youtube.com/embed/Id6UkrKkhsE
 * - https://baolingo.app/vi/listening/Id6UkrKkhsE
 * - Id6UkrKkhsE (nhập trực tiếp ID)
 */
export function extractYoutubeVideoId(rawInput: string): string | null {
  const input = rawInput.trim();
  if (!input) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
    return input;
  }

  try {
    const url = new URL(input.startsWith('http') ? input : `https://${input}`);
    const host = url.hostname.replace(/^www\./i, '').toLowerCase();

    if (host === 'youtu.be') {
      const seg = url.pathname.split('/').filter(Boolean)[0];
      if (seg && /^[a-zA-Z0-9_-]{11}$/.test(seg)) return seg;
    }

    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;

      const parts = url.pathname.split('/').filter(Boolean);
      const markerIdx = parts.findIndex((p) => ['shorts', 'embed', 'live', 'v'].includes(p));
      if (markerIdx !== -1 && parts[markerIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[markerIdx + 1])) {
        return parts[markerIdx + 1];
      }
    }

    if (host.endsWith('baolingo.app')) {
      const parts = url.pathname.split('/').filter(Boolean);
      const listenIdx = parts.indexOf('listening');
      if (listenIdx !== -1 && parts[listenIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[listenIdx + 1])) {
        return parts[listenIdx + 1];
      }
    }
  } catch {
    // Fallback regex below
  }

  const regexMatch = input.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|listening\/)([a-zA-Z0-9_-]{11})/);
  return regexMatch ? regexMatch[1] : null;
}

type SegmenterLike = {
  segment(input: string): Iterable<{ segment: string; isWordLike?: boolean }>;
};

let cachedSegmenter: SegmenterLike | null = null;

function getChineseSegmenter(): SegmenterLike | null {
  if (cachedSegmenter) return cachedSegmenter;
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const Seg = (Intl as unknown as { Segmenter: new (locale: string, opts: { granularity: 'word' }) => SegmenterLike }).Segmenter;
    cachedSegmenter = new Seg('zh-CN', { granularity: 'word' });
    return cachedSegmenter;
  }
  return null;
}

function normalizePunctuationToAsciiForPinyin(punct: string): string {
  return punct
    .replace(/，/g, ', ')
    .replace(/,/g, ', ')
    .replace(/。/g, '. ')
    .replace(/？/g, '? ')
    .replace(/！/g, '! ')
    .replace(/、/g, ', ')
    .replace(/：/g, ': ')
    .replace(/；/g, '; ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");
}

/**
 * Từ điển chuẩn thanh nhẹ (轻声) & đa âm (多音字) phổ biến trong khẩu ngữ HSK 1–4
 * để sửa các trường hợp thư viện pinyin-pro trả về thanh gốc thay vì thanh nhẹ tự nhiên.
 */
const STANDARD_WORD_PINYIN_OVERRIDES: Record<string, string[]> = {
  早上: ['zǎo', 'shang'],
  晚上: ['wǎn', 'shang'],
  还是: ['hái', 'shi'],
  谢谢: ['xiè', 'xie'],
  饺子: ['jiǎo', 'zi'],
  包子: ['bāo', 'zi'],
  桌子: ['zhuō', 'zi'],
  椅子: ['yǐ', 'zi'],
  杯子: ['bēi', 'zi'],
  筷子: ['kuài', 'zi'],
  孩子: ['hái', 'zi'],
  儿子: ['ér', 'zi'],
  名字: ['míng', 'zi'],
  日子: ['rì', 'zi'],
  房子: ['fáng', 'zi'],
  车子: ['chē', 'zi'],
  盒子: ['hé', 'zi'],
  瓶子: ['píng', 'zi'],
  本子: ['běn', 'zi'],
  镜子: ['jìng', 'zi'],
  帽子: ['mào', 'zi'],
  裤子: ['kù', 'zi'],
  裙子: ['qún', 'zi'],
  鞋子: ['xié', 'zi'],
  鼻子: ['bí', 'zi'],
  肚子: ['dù', 'zi'],
  脑子: ['nǎo', 'zi'],
  样子: ['yàng', 'zi'],
  盘子: ['pán', 'zi'],
  勺子: ['sháo', 'zi'],
  被子: ['bèi', 'zi'],
  果子: ['guǒ', 'zi'],
  多少: ['duō', 'shao'],
  东西: ['dōng', 'xi'],
  朋友: ['péng', 'you'],
  学生: ['xué', 'sheng'],
  先生: ['xiān', 'sheng'],
  意思: ['yì', 'si'],
  认识: ['rèn', 'shi'],
  休息: ['xiū', 'xi'],
  喜欢: ['xǐ', 'huan'],
  漂亮: ['piào', 'liang'],
  客气: ['kè', 'qi'],
  关系: ['guān', 'xi'],
  衣服: ['yī', 'fu'],
  舒服: ['shū', 'fu'],
  便宜: ['pián', 'yi'],
  地方: ['dì', 'fang'],
  时候: ['shí', 'hou'],
  明白: ['míng', 'bai'],
  清楚: ['qīng', 'chu'],
  故事: ['gù', 'shi'],
  消息: ['xiāo', 'xi'],
  眼睛: ['yǎn', 'jing'],
  耳朵: ['ěr', 'duo'],
  头发: ['tóu', 'fa'],
  声音: ['shēng', 'yin'],
  爸爸: ['bà', 'ba'],
  妈妈: ['mā', 'ma'],
  哥哥: ['gē', 'ge'],
  姐姐: ['jiě', 'jie'],
  弟弟: ['dì', 'di'],
  妹妹: ['mèi', 'mei'],
  爷爷: ['yé', 'ye'],
  奶奶: ['nǎi', 'nai'],
  叔叔: ['shū', 'shu'],
  太太: ['tài', 'tai'],
  小姐: ['xiǎo', 'jie'],
  馒头: ['mán', 'tou'],
  石头: ['shí', 'tou'],
  木头: ['mù', 'tou'],
  枕头: ['zhěn', 'tou'],
  里头: ['lǐ', 'tou'],
  外头: ['wài', 'tou'],
  怎么: ['zěn', 'me'],
  什么: ['shén', 'me'],
  那么: ['nà', 'me'],
  这么: ['zhè', 'me'],
  我们: ['wǒ', 'men'],
  你们: ['nǐ', 'men'],
  他们: ['tā', 'men'],
  她们: ['tā', 'men'],
  它们: ['tā', 'men'],
  人们: ['rén', 'men'],
  朋友们: ['péng', 'you', 'men'],
  同学们: ['tóng', 'xué', 'men'],
  先生们: ['xiān', 'sheng', 'men'],
  女士们: ['nǚ', 'shì', 'men'],
};

/** Ghép âm tiết cho 1 từ tiếng Trung và CHỈ chèn dấu cách âm (') giữa 2 âm tiết khi âm tiết sau bắt đầu bằng a/e/o (VD: nǚ'ér, xī'ān). */
function joinWordSyllables(syllables: string[]): string {
  if (syllables.length === 0) return '';
  if (syllables.length > 3) return syllables.join(' ');
  let out = syllables[0];
  for (let i = 1; i < syllables.length; i++) {
    const next = syllables[i];
    if (/^[aāáǎàeēéěèoōóǒò]/i.test(next)) {
      out += `'${next}`;
    } else {
      out += next;
    }
  }
  return out;
}

/** Tách gọn các cụm mà Intl.Segmenter hay dính liền đại từ/trợ từ với động từ (VD: 你要 -> 你 + 要, 今天是 -> 今天 + 是). */
const SPLIT_GLUED_TOKENS: Record<string, string[]> = {
  你要: ['你', '要'],
  我要: ['我', '要'],
  他要: ['他', '要'],
  她要: ['她', '要'],
  也要: ['也', '要'],
  我在: ['我', '在'],
  你在: ['你', '在'],
  他在: ['他', '在'],
  她在: ['她', '在'],
  我是: ['我', '是'],
  你是: ['你', '是'],
  他是: ['他', '是'],
  她是: ['她', '是'],
  今天是: ['今天', '是'],
  明天是: ['明天', '是'],
  昨天是: ['昨天', '是'],
  这是: ['这', '是'],
  那是: ['那', '是'],
  又去: ['又', '去'],
  我去: ['我', '去'],
  你去: ['你', '去'],
  好的: ['好', '的'],
  我的: ['我', '的'],
  你的: ['你', '的'],
  他的: ['他', '的'],
  她的: ['她', '的'],
  多少钱: ['多少', '钱'],
};

/** Hợp nhất lại một số từ ghép phổ biến đôi khi bị Intl.Segmenter tách lẻ */
const MERGE_ADJACENT_PAIRS = new Set(['凯丽', '煎饼', '麦片', '面条', '饺子', '果汁', '牛奶', '中超']);

function refineChineseSegments(rawSegments: string[]): string[] {
  const expanded: string[] = [];
  for (const seg of rawSegments) {
    const split = SPLIT_GLUED_TOKENS[seg];
    if (split) {
      expanded.push(...split);
    } else {
      expanded.push(seg);
    }
  }

  const merged: string[] = [];
  for (let i = 0; i < expanded.length; i++) {
    const cur = expanded[i];
    const next = expanded[i + 1];
    if (next && MERGE_ADJACENT_PAIRS.has(cur + next)) {
      merged.push(cur + next);
      i += 1;
    } else {
      merged.push(cur);
    }
  }
  return merged;
}

export function listeningSyllables(hanzi: string) {
  // Tính Pinyin theo từng cụm chữ Hán liên tiếp để giữ ngữ cảnh từ đa âm và khớp 1-1 từng ký tự Hán
  const charPinyinMap = new Map<number, string>();
  let match: RegExpExecArray | null;
  HANZI_RUN_RE.lastIndex = 0;
  while ((match = HANZI_RUN_RE.exec(hanzi)) !== null) {
    const runText = match[0];
    const startOffset = match.index;
    const syllables = pinyin(runText, { type: 'array', toneType: 'symbol' });
    const chars = Array.from(runText);
    let utf16Offset = startOffset;
    for (let i = 0; i < chars.length; i++) {
      charPinyinMap.set(utf16Offset, syllables[i] ?? '');
      utf16Offset += chars[i].length;
    }

    // Áp dụng bảng chuẩn thanh nhẹ & từ đa âm thông dụng (VD: 早上 -> zǎoshang, 还是 -> háishi, 饺子 -> jiǎozi, 谢谢 -> xièxie)
    for (const [word, overrideSyllables] of Object.entries(STANDARD_WORD_PINYIN_OVERRIDES)) {
      let searchPos = 0;
      while ((searchPos = runText.indexOf(word, searchPos)) !== -1) {
        const wordChars = Array.from(word);
        let wOff = startOffset + searchPos;
        for (let k = 0; k < wordChars.length; k++) {
          if (overrideSyllables[k]) {
            charPinyinMap.set(wOff, overrideSyllables[k]);
          }
          wOff += wordChars[k].length;
        }
        searchPos += word.length;
      }
    }
  }
  return charPinyinMap;
}

/**
 * Tách từ tiếng Trung theo ngữ cảnh cả câu và sinh Pinyin chuẩn dấu thanh (xử lý từ đa âm 多音字 và thanh nhẹ 轻声).
 */
export function tokenizeChineseSentence(rawHanzi: string): {
  tokens: ListeningWordToken[];
  sentencePinyin: string;
} {
  const hanzi = rawHanzi.trim();
  if (!hanzi) return { tokens: [], sentencePinyin: '' };

  const charPinyinMap = listeningSyllables(hanzi);
  const segmenter = getChineseSegmenter();
  const rawSegments: string[] = segmenter
    ? Array.from(segmenter.segment(hanzi), (s) => s.segment)
    : Array.from(hanzi);
  const refinedSegments = refineChineseSegments(rawSegments);

  const tokens: ListeningWordToken[] = [];
  let cursor = 0;

  for (const seg of refinedSegments) {
    const segLen = seg.length;
    if (!seg.trim()) {
      cursor += segLen;
      continue;
    }

    const hasHanzi = HANZI_CHAR_RE.test(seg);
    if (!hasHanzi) {
      tokens.push({
        text: seg,
        pinyin: '',
        isWord: false,
      });
      cursor += segLen;
      continue;
    }

    const segSyllables: string[] = [];
    let innerOffset = cursor;
    for (const ch of Array.from(seg)) {
      const py = charPinyinMap.get(innerOffset);
      if (py) segSyllables.push(py);
      innerOffset += ch.length;
    }

    const wordPinyin = joinWordSyllables(segSyllables);

    tokens.push({
      text: seg,
      pinyin: wordPinyin,
      isWord: true,
    });
    cursor += segLen;
  }

  // Xây dựng câu Pinyin hoàn chỉnh dễ đọc, viết hoa đầu câu và sau dấu . ? !
  let sentencePinyin = '';
  for (const tok of tokens) {
    if (tok.isWord) {
      if (sentencePinyin && !/[\s"'“‘(（]$/.test(sentencePinyin)) {
        sentencePinyin += ' ';
      }
      sentencePinyin += tok.pinyin;
    } else if (/^[a-zA-Z0-9]+$/.test(tok.text)) {
      if (sentencePinyin && !/\s$/.test(sentencePinyin)) sentencePinyin += ' ';
      sentencePinyin += tok.text;
    } else {
      sentencePinyin = sentencePinyin.trimEnd() + normalizePunctuationToAsciiForPinyin(tok.text);
    }
  }

  sentencePinyin = sentencePinyin
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(^|[.?!]\s+)([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü])/g, (_, prefix: string, ch: string) => {
      return prefix + ch.toLocaleUpperCase('en-US');
    });

  return { tokens, sentencePinyin };
}

export function buildSubtitleLinesFromRaw(
  rawLines: Array<{ start: number; end: number; hanzi: string; meaningVi?: string }>,
): ListeningSubtitleLine[] {
  return rawLines.map((item, idx) => {
    const { tokens, sentencePinyin } = tokenizeChineseSentence(item.hanzi);
    return {
      id: `line-${idx + 1}`,
      index: idx,
      start: Number(item.start.toFixed(2)),
      end: Number(Math.max(item.start + 0.8, item.end).toFixed(2)),
      hanzi: item.hanzi.trim(),
      pinyin: sentencePinyin,
      meaningVi: (item.meaningVi ?? '').trim(),
      tokens,
    };
  });
}

/**
 * Dữ liệu chuẩn hóa sẵn cho video mẫu mặc định Id6UkrKkhsE (Little Fox Chinese - 凯丽老师的课堂 18: 你要什么?)
 * khớp chính xác từng mốc thời gian của video trên YouTube & Baolingo.
 */
export const CURATED_YOUTUBE_LESSONS: Record<string, YoutubeListeningLesson> = {
  Id6UkrKkhsE: {
    videoId: 'Id6UkrKkhsE',
    title: '凯丽老师的课堂 18：你要什么？ (Mrs. Kelly’s Class 18: What Do You Want?)',
    channelTitle: 'Little Fox Chinese',
    durationSeconds: 70,
    thumbnailUrl: 'https://i.ytimg.com/vi/Id6UkrKkhsE/hqdefault.jpg',
    hskBadge: 'HSK 1',
    captionSource: 'curated',
    lines: buildSubtitleLinesFromRaw([
      {
        start: 0.7,
        end: 3.9,
        hanzi: '凯丽老师的课堂十八：',
        meaningVi: 'Lớp học của cô Kelly – Bài 18:',
      },
      {
        start: 3.92,
        end: 7.4,
        hanzi: '你要什么？',
        meaningVi: 'Em muốn dùng gì nào?',
      },
      {
        start: 10.45,
        end: 14.5,
        hanzi: '早上好！',
        meaningVi: 'Chào buổi sáng!',
      },
      {
        start: 15.8,
        end: 18.05,
        hanzi: '你要什么？',
        meaningVi: 'Con muốn uống gì?',
      },
      {
        start: 18.1,
        end: 21.8,
        hanzi: '牛奶还是果汁？',
        meaningVi: 'Sữa bò hay là nước trái cây?',
      },
      {
        start: 22.25,
        end: 26.3,
        hanzi: '请给我牛奶。',
        meaningVi: 'Làm ơn cho con sữa bò ạ.',
      },
      {
        start: 29.35,
        end: 31.02,
        hanzi: '你要什么？',
        meaningVi: 'Thế em muốn ăn gì?',
      },
      {
        start: 31.05,
        end: 34.0,
        hanzi: '煎饼还是麦片？',
        meaningVi: 'Bánh kếp hay là ngũ cốc?',
      },
      {
        start: 34.03,
        end: 39.8,
        hanzi: '请给我煎饼。',
        meaningVi: 'Làm ơn cho em bánh kếp ạ.',
      },
      {
        start: 42.8,
        end: 47.2,
        hanzi: '好的，给你！',
        meaningVi: 'Được thôi, của em đây!',
      },
      {
        start: 48.25,
        end: 52.2,
        hanzi: '我也要煎饼！',
        meaningVi: 'Em cũng muốn ăn bánh kếp nữa!',
      },
      {
        start: 52.32,
        end: 57.8,
        hanzi: '谢谢你！',
        meaningVi: 'Cảm ơn bạn nhé!',
      },
    ]),
  },
};

function parseTimestampToSeconds(ts: string): number {
  const clean = ts.trim().replace(',', '.');
  const parts = clean.split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] ?? 0;
}

/**
 * Hỗ trợ phân tích nội dung phụ đề SRT / WebVTT / văn bản thuần do người học dán vào
 * (dùng khi video YouTube gốc không bật phụ đề CC).
 */
export function parseUserPastedSubtitles(
  rawText: string,
  totalDurationSeconds = 120,
): Array<{ start: number; end: number; hanzi: string }> {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  // Kiểm tra định dạng SRT / VTT có dòng thời gian "00:00:01,000 --> 00:00:04,000"
  const blocks = normalized.split(/\n\s*\n/);
  const timedItems: Array<{ start: number; end: number; hanzi: string }> = [];

  for (const block of blocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !/^WEBVTT/i.test(l) && !/^\d+$/.test(l));
    const timeLineIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeLineIdx !== -1) {
      const [rawStart, rawEnd] = lines[timeLineIdx].split('-->');
      const start = parseTimestampToSeconds(rawStart);
      const end = parseTimestampToSeconds((rawEnd ?? '').split(/\s+/)[0] || '');
      const textLines = lines
        .slice(timeLineIdx + 1)
        .filter((l) => HANZI_CHAR_RE.test(l))
        .join(' ')
        .trim();
      if (textLines) {
        timedItems.push({
          start,
          end: end > start ? end : start + 3,
          hanzi: textLines,
        });
      }
    }
  }

  if (timedItems.length > 0) {
    return timedItems.sort((a, b) => a.start - b.start);
  }

  // Nếu là văn bản chữ Hán thuần: tách theo dòng hoặc dấu kết câu 。？！
  const sentences = normalized
    .split(/\n+|(?<=[。？！?!])/)
    .map((s) => s.trim())
    .filter((s) => HANZI_CHAR_RE.test(s));

  if (sentences.length === 0) return [];

  const step = Math.max(2.5, totalDurationSeconds / sentences.length);
  return sentences.map((hanzi, i) => ({
    start: Number((i * step).toFixed(2)),
    end: Number(((i + 1) * step - 0.1).toFixed(2)),
    hanzi,
  }));
}

export function formatTimeMmSs(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
