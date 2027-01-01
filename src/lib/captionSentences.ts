import type { Cue } from './listeningLibrary';

const ENDS_SENTENCE = /[。？！?!…][”’」』）)"]*$/;
const NEW_SPEAKER = /^\s*(?:[-–—]|[^，。？！\s]{1,6}[：:])/;
const MAX_GAP = 0.6;
const MAX_SECONDS = 7;
const MAX_LENGTH = 40;

function join(left: string, right: string, spaced = false) {
  return left + (spaced || (/[a-z0-9]$/i.test(left) && /^[a-z0-9]/i.test(right)) ? ' ' : '') + right;
}

/**
 * Nối các mảnh của cùng một câu. Nhiều phụ đề tiếng Trung không dùng dấu 。 và mỗi dòng đã là
 * một câu, nên chỉ nối khi chính bản phụ đề đó dùng 。 để kết câu.
 */
export function mergeCaptionFragments(cues: Cue[]): Cue[] {
  const fullStops = cues.filter(cue => /。[”’」』）)"]*$/.test(cue.hanzi)).length;
  if (fullStops < cues.length * 0.2) return cues;

  const merged: Cue[] = [];
  for (const cue of cues) {
    const prev = merged[merged.length - 1];
    if (!prev || ENDS_SENTENCE.test(prev.hanzi) || NEW_SPEAKER.test(cue.hanzi)
        || cue.start - prev.end >= MAX_GAP || cue.end - prev.start > MAX_SECONDS
        || prev.hanzi.length + cue.hanzi.length > MAX_LENGTH) {
      merged.push({ ...cue });
      continue;
    }
    // A partial meaning would look complete, so leave it blank for the whole sentence to be translated.
    prev.meaningVi = !prev.meaningVi || !cue.meaningVi ? ''
      : prev.meaningVi === cue.meaningVi ? prev.meaningVi : join(prev.meaningVi, cue.meaningVi, true);
    prev.hanzi = join(prev.hanzi, cue.hanzi);
    prev.end = cue.end;
  }
  return merged;
}
