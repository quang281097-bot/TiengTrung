import { tokenizePinyinToCodes } from './pinyinAudio';

export type Tone = 1 | 2 | 3 | 4;
export type ToneTarget = { hanzi: string; pinyin: string; tone: Tone };

export const toneDirections: Record<Tone, string> = {
  1: 'ngang',
  2: 'đi lên',
  3: 'hạ xuống rồi nhấc lên',
  4: 'đi xuống',
};

const toneMarks = { 1: '\u0304', 2: '\u0301', 3: '\u030c', 4: '\u0300' };

function displayPinyin(base: string, tone: Tone) {
  const syllable = base.replace('v', 'ü');
  const markedVowel = /[ae]/.exec(syllable) ?? /o(?=u)/.exec(syllable) ?? /[iouü](?=[^aeiouü]*$)/.exec(syllable);
  const index = markedVowel?.index ?? syllable.search(/[mn]/);
  if (index < 0) return syllable;
  return (syllable.slice(0, index + 1) + toneMarks[tone] + syllable.slice(index + 1)).normalize('NFC');
}

export function getToneTargets(text: string, pinyin: string): ToneTarget[] {
  const chars = Array.from(text).filter((char) => /\p{Script=Han}/u.test(char));
  const syllables = tokenizePinyinToCodes(pinyin);
  if (chars.length !== syllables.length || /[\p{L}\p{N}]/u.test(text.replace(/\p{Script=Han}/gu, ''))) return [];

  return syllables.flatMap((code, index) => {
    const tone = Number(code.slice(-1)) as Tone | 5;
    if (tone === 5) return [];
    return [{
      hanzi: chars[index],
      pinyin: displayPinyin(code.slice(0, -1), tone),
      tone,
    }];
  });
}

export function describeComparison(result: { exact: boolean; uncertain: boolean; extra: number }): string {
  if (result.uncertain) return 'Kết quả nhận dạng chưa đủ tin cậy. Hãy nghe lại bản thu hoặc đọc lại.';
  if (result.exact) return 'Chữ nhận dạng được khớp với mẫu. Hãy nghe lại để đối chiếu cách phát âm.';
  if (result.extra) return 'Có chữ khác hoặc thừa so với mẫu. Hãy đọc lại đúng thứ tự.';
  return 'Có chữ bị thiếu hoặc chưa khớp. Hãy nghe mẫu và đọc lại.';
}
