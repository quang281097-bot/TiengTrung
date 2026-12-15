import type { SpeakingSentence } from '../data/practiceData';
import { normalizeChinese } from './chineseText';
import { listeningSyllables } from './youtubeListening';

export type PassageLine = Pick<SpeakingSentence, 'hanzi' | 'meaning' | 'syllables'>;
export type ListeningPassage = {
  id: number;
  title: string;
  hskLevel: number | null;
  published: boolean;
  sentences: SpeakingSentence[];
};

export const MAX_PASSAGE = 600;
export const MAX_SENTENCES = 24;
export const MAX_LINE = 60;

const han = /\p{Script=Han}/u;
const syllable = /^[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜńňǹḿ]+$/iu;

export function splitPassage(text: string): string[] {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/[\d０-９]+(?:\.[\d０-９]+)?/g, raw => {
      const [integer, fraction] = raw.normalize('NFKC').split('.');
      const digits = (s: string) => Array.from(s, normalizeChinese).join('');
      const value = integer.length > 2 || integer.startsWith('0') ? digits(integer) : normalizeChinese(integer);
      return fraction ? value + '点' + digits(fraction) : value;
    })
    .replace(/([。！？!?.]+)([”’」』"）)]*)/g, '$1$2\n')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);
}

export function passageError(lines: string[]) {
  if (!lines.length) return 'Nhập đoạn văn tiếng Trung.';
  if (lines.length > MAX_SENTENCES || lines.join('').length > MAX_PASSAGE) {
    return 'Mỗi đoạn tối đa 600 ký tự và 24 câu.';
  }
  for (const [index, line] of lines.entries()) {
    if (!han.test(line) || /[^\p{Script=Han}\p{P}\s]/u.test(line)) {
      return 'Câu ' + (index + 1) + ' cần dùng chữ Hán và dấu câu. Hãy viết số bằng chữ, ví dụ 七点.';
    }
    if (line.length > MAX_LINE) {
      return 'Câu ' + (index + 1) + ' dài hơn 60 ký tự. Hãy xuống dòng để chia thành câu ngắn hơn.';
    }
  }
}

export function autoSyllables(line: string) {
  return Array.from(listeningSyllables(line).values()).join(' ');
}

export function parsePassage(body: unknown) {
  if (!body || typeof body !== 'object') return { error: 'Dữ liệu không hợp lệ.' } as const;
  const { title, hskLevel, published, sentences } = body as Record<string, unknown>;
  if (typeof title !== 'string' || !title.trim() || title.trim().length > 100 || title.includes('\0')) {
    return { error: 'Tiêu đề cần từ 1 đến 100 ký tự.' } as const;
  }
  if (typeof hskLevel !== 'number' || !Number.isInteger(hskLevel) || hskLevel < 1 || hskLevel > 6) {
    return { error: 'Chọn cấp độ HSK từ 1 đến 6.' } as const;
  }
  if (typeof published !== 'boolean' || !Array.isArray(sentences) || sentences.length > MAX_SENTENCES) {
    return { error: 'Trạng thái hoặc danh sách câu không hợp lệ.' } as const;
  }
  const texts: string[] = sentences.map(line => typeof line?.hanzi === 'string' ? line.hanzi.trim() : '');
  const error = passageError(texts);
  if (error) return { error } as const;
  const lines: PassageLine[] = [];
  for (const [i, hanzi] of texts.entries()) {
    const line = sentences[i];
    if (typeof line.meaning !== 'string' || line.meaning.length > 300 || line.meaning.includes('\0')) {
      return { error: 'Nghĩa tiếng Việt của câu ' + (i + 1) + ' không hợp lệ.' } as const;
    }
    const value: string = typeof line.syllables === 'string' ? line.syllables.trim().normalize('NFC') : '';
    const parts = (value || autoSyllables(hanzi)).split(/\s+/);
    if (parts.length !== Array.from(hanzi).filter(c => han.test(c)).length ||
      parts.some(part => !syllable.test(part) || part.length > 10)) {
      return { error: 'Kiểm tra Pinyin câu ' + (i + 1) + '. Mỗi chữ Hán cần một âm tiết, cách nhau bằng dấu cách.' } as const;
    }
    lines.push({ hanzi, syllables: parts.join(' '), meaning: line.meaning.trim() });
  }
  return { data: { title: title.trim(), hskLevel, published, sentences: lines } } as const;
}
