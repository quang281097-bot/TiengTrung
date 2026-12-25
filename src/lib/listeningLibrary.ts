export type Cue = { start: number; end: number; hanzi: string; meaningVi: string };
export type Transcript = { title: string; cues: Cue[] };
export type LibraryEntry = { videoId: string; title: string; count: number };
export type DraftSummary = LibraryEntry & { revision: number; published: boolean; changed: boolean };
export const MAX_CUES = 1500;
const hasHan = /\p{Script=Han}/u;

function time(raw: string) {
  const match = /^(?:(\d{1,2}):)?([0-5]\d):([0-5]\d)(?:[.,](\d{1,3}))?$/.exec(raw);
  if (!match) throw new Error('Mốc thời gian không hợp lệ. Hãy dùng SRT hoặc VTT.');
  return (+match[1] || 0) * 3600 + +match[2] * 60 + +match[3] + Number('0.' + (match[4] || '0'));
}

export function importTimedText(text: string): Cue[] {
  const cues: Cue[] = [];
  for (const block of text.replace(/\r\n?/g, '\n').trim().split(/\n[ \t]*\n+/)) {
    if (/^(NOTE|STYLE|REGION)\b/.test(block)) continue;
    const lines = block.split('\n').map(s => s.trim());
    const i = lines.findIndex(s => s.includes('-->'));
    if (i < 0) {
      if (hasHan.test(block) && !block.startsWith('WEBVTT')) throw new Error('Có câu thiếu mốc thời gian.');
      continue;
    }
    if (lines.slice(i + 1).some(l => l.includes('-->'))) throw new Error('Cần một dòng trống giữa hai câu.');
    const [start, end] = lines[i].split(/\s*-->\s*/);
    const words = lines.slice(i + 1).map(s => s.replace(/<[^>]*>/g, '').trim()).filter(Boolean);
    const hanzi = words.filter(s => hasHan.test(s)).join(' ');
    if (!hanzi) continue;
    cues.push({ start: time(start), end: time(end.split(/\s/)[0]), hanzi,
      meaningVi: words.filter(s => !hasHan.test(s) && /\p{L}/u.test(s)
        && !/[āēīōūǖǎěǐǒǔǚǘǜü]/iu.test(s)).join(' ') });
  }
  if (!cues.length || cues.length > MAX_CUES) throw new Error('Cần từ 1 đến 1.500 câu chữ Hán có mốc thời gian.');
  return cues;
}

// Rebuild the object on the server. Never publish browser-only state or arbitrary JSON.
export function validateTranscript(input: unknown, publish: boolean): Transcript {
  const { title, cues } = (input ?? {}) as Partial<Transcript>;
  if (typeof title !== 'string' || !title.trim() || title.length > 160) throw new Error('Cần tiêu đề tối đa 160 ký tự.');
  if (!Array.isArray(cues) || !cues.length || cues.length > MAX_CUES) throw new Error('Cần từ 1 đến 1.500 câu.');
  let last = 0;
  return { title: title.trim(), cues: cues.map((row, index) => {
    const { start, end, hanzi, meaningVi } = row ?? {};
    const label = 'Câu ' + (index + 1);
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < last || end > 7200
        || Math.round(end * 100) <= Math.round(start * 100)) {
      throw new Error(label + ' bị chồng thời gian hoặc nằm ngoài khoảng 0–7.200 giây.');
    }
    last = end;
    if (typeof hanzi !== 'string' || !hasHan.test(hanzi) || hanzi.length > 200
        || typeof meaningVi !== 'string' || meaningVi.length > 400
        || /[\u0000\r\n]/.test(hanzi + meaningVi)) throw new Error(label + ' cần chữ Hán (tối đa 200 ký tự) và phần dịch tối đa 400 ký tự.');
    if (publish && !meaningVi.trim()) throw new Error(label + ' còn thiếu nghĩa tiếng Việt.');
    return { start, end, hanzi: hanzi.trim(), meaningVi: meaningVi.trim() };
  }) };
}
