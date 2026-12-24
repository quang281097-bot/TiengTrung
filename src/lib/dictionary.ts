export type DictionaryWord = {
  id: number;
  hanzi: string;
  traditional: string | null;
  pinyin: string;
  hskLevel: number | null;
  meanings: Array<{
    id: number;
    meaningVi: string;
    partOfSpeech: string | null;
    position: number;
  }>;
  context?: string;
  english?: string;
  wiki?: string;
  automatic?: boolean;
};

export function stripAccents(input: string): string {
  return input.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
}

export function normalizePinyinCompact(input: string): string {
  return stripAccents(input).replace(/[^a-z0-9]/g, '');
}

// Preserve tone and ü when distinguishing readings, but ignore word spacing.
export function readingKey(hanzi: string, pinyin: string) {
  return hanzi + '\t' + pinyin.normalize('NFC').toLowerCase().replace(/[\s'’·-]/g, '');
}
