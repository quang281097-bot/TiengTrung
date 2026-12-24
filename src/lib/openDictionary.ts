import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { pinyin as transcribe } from 'pinyin-pro';
import curated from '../data/dictionary-vi.json';
import { normalizePinyinCompact, readingKey, stripAccents, type DictionaryWord } from './dictionary';

type Contexts = {
  labels: [number | null, string][];
  index: Record<string, number[]>;
  textbook: [string, string, number, string, string][];
};

type Entry = {
  id: number;
  hanzi: string;
  traditional: string;
  pinyin: string;
  compact: string;
  english: string;
  vi: string;
  wiki: string;
  pos?: string;
  hskLevel: number | null;
};

function loadDictionary() {
  const contexts: Contexts = JSON.parse(gunzipSync(readFileSync(
    join(process.cwd(), 'src/data/dictionary-context.json.gz'),
  )).toString('utf8'));
  const data = gunzipSync(readFileSync(join(process.cwd(), 'public/dictionary/open.tsv.gz'))).toString('utf8');
  const entries: Entry[] = [];
  const simplified = new Map<string, string>();
  const known = new Map<string, Entry>();
  const supplements = new Set([...contexts.textbook, ...curated].map(row => row[0]));
  let id = -10000;

  function add(hanzi: string, traditional: string, pinyin: string, english: string, vi: string, wiki: string) {
    const row: Entry = { id: id--, hanzi, traditional, pinyin, compact: normalizePinyinCompact(pinyin),
      english, vi, wiki, hskLevel: null };
    entries.push(row);
    if (supplements.has(hanzi)) known.set(readingKey(hanzi, pinyin), row);
    return row;
  }
  for (const line of data.split('\n')) {
    const [hanzi, trad, pinyin, en, vi, wiki] = line.split('\t');
    if (trad) simplified.set(trad, hanzi);
    add(hanzi, trad, pinyin, en, vi, wiki);
  }
  for (const [hanzi, pinyin, level, vi, pos] of contexts.textbook) {
    const entry = known.get(readingKey(hanzi, pinyin)) ?? add(hanzi, '', pinyin, '', '', '');
    if (entry.hskLevel !== null) continue;
    Object.assign(entry, { hskLevel: level, vi, pos, wiki: '' });
  }
  for (const [hanzi, traditional, pinyin, pos, vi] of curated) {
    const entry = known.get(readingKey(hanzi, pinyin)) ?? add(hanzi, traditional, pinyin, '', '', '');
    Object.assign(entry, { vi, pos, wiki: '' });
  }
  return { entries, contexts, simplified };
}

let dictionary: ReturnType<typeof loadDictionary> | undefined;

export function simplifiedForm(word: string) {
  return (dictionary ??= loadDictionary()).simplified.get(word) ?? word;
}

function contextFor(contexts: Contexts, word: string, level: number | null) {
  const examples = contexts.index[word];
  if (!examples) return;
  const id = examples.find(i => level === null || contexts.labels[i][0] === level);
  return id === undefined ? undefined : contexts.labels[id][1];
}

export function searchLocalDictionary(query: string, level: number | null, db: DictionaryWord[],
  readingContext?: string) {
  const { entries, contexts } = dictionary ??= loadDictionary();
  const han = /\p{Script=Han}/u.test(query);
  const compact = normalizePinyinCompact(query);
  const simplified = simplifiedForm(query);
  const plain = stripAccents(query);
  const words = new Map<string, DictionaryWord>();
  for (const word of db) {
    const exact = word.hanzi === query || word.traditional === query || word.hanzi === simplified;
    const context = contextFor(contexts, word.hanzi, level) ?? (exact ? readingContext : undefined);
    if (level !== null && word.hskLevel !== level && !context) continue;
    const key = readingKey(word.hanzi, word.pinyin);
    const prev = words.get(key);
    if (!prev || (!prev.meanings.length && word.meanings.length)) words.set(key, { ...word, context });
  }
  for (const entry of entries) {
    const { hanzi, traditional, pinyin, compact: py, vi, pos, id, english, wiki, hskLevel } = entry;
    if (!query && (hskLevel === null || (level !== null && level !== hskLevel))) continue;
    const exact = hanzi === query || traditional === query;
    if (query && !exact && !hanzi.includes(query) && !traditional.includes(query)) {
      if (han) continue;
      const pinyinMatch = compact.length > 2 ? py.includes(compact) :
        compact.length === 2 ? py.startsWith(compact) : compact && py === compact;
      const meaningMatch = vi && plain.length >= 2 && stripAccents(vi).includes(plain);
      if (!pinyinMatch && !meaningMatch) continue;
    }
    const context = contextFor(contexts, hanzi, level) ?? (exact ? readingContext : undefined);
    // The filter can include words encountered in a course. The badge always
    // comes from an actual vocabulary list, never from an exam occurrence.
    if (level !== null && level !== hskLevel && !context) continue;
    const key = readingKey(hanzi, pinyin);
    const found = words.get(key);
    if (found) {
      found.traditional ||= traditional || null;
      found.context ||= context;
      if (found.meanings.length) continue;
    }
    const word: DictionaryWord = found ?? { id, hanzi, traditional: traditional || null, pinyin, hskLevel, meanings: [], context };
    if (vi) {
      word.meanings = [{ id, meaningVi: vi, partOfSpeech: pos || null, position: 1 }];
      if (wiki) word.wiki = wiki;
    } else if (english) {
      word.english = word.english ? word.english + ' · ' + english : english;
    }
    words.set(key, word);
  }
  const occurrence = han && (contextFor(contexts, query, level) ?? readingContext);
  if (occurrence && !Array.from(words.values()).some(w => w.hanzi === query || w.traditional === query)) {
    words.set(query, { id: -2, hanzi: query, traditional: null, pinyin: transcribe(query),
      hskLevel: null, context: occurrence, meanings: [] });
  }
  function rank(w: DictionaryWord) {
    if (w.hanzi === query || w.traditional === query) return 0;
    if (compact && normalizePinyinCompact(w.pinyin) === compact) {
      return readingKey('', query) === readingKey('', w.pinyin) ? 1 : 2;
    }
    if (w.meanings.some(m => stripAccents(m.meaningVi) === plain)) return 2;
    if (w.hanzi.startsWith(query) || w.traditional?.startsWith(query)) return 3;
    return 4;
  }
  const ranked = Array.from(words.values(), word => ({ word, rank: rank(word) }));
  ranked.sort((a, b) => a.rank - b.rank ||
    Number(!a.word.meanings.length) - Number(!b.word.meanings.length) ||
    (a.word.hskLevel ?? 99) - (b.word.hskLevel ?? 99) ||
    a.word.hanzi.length - b.word.hanzi.length);
  return ranked.map(r => r.word);
}
