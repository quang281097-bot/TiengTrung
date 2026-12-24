// Offline by default. Only --download retrieves new upstream releases.
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline';
import { pipeline } from 'node:stream/promises';
import { createGunzip, gunzipSync, gzipSync } from 'node:zlib';
import { convert } from 'pinyin-pro';

const inputs = {
  cedict: 'https://www.mdbg.net/chinese/export/cedict/cedict_1_0_ts_utf-8_mdbg.txt.gz',
  viwiktionary: 'https://kaikki.org/viwiktionary/raw-wiktextract-data.jsonl.gz',
};
const cache = (key) => '.dictionary-cache/' + key + '.gz';
if (process.argv.includes('--download')) {
  await mkdir('.dictionary-cache', { recursive: true });
  for (const [key, url] of Object.entries(inputs)) {
    const response = await fetch(url);
    if (!response.ok || !response.body) throw Error(url + ' HTTP ' + response.status);
    await pipeline(response.body, createWriteStream(cache(key) + '.part'));
    await rename(cache(key) + '.part', cache(key));
  }
}

const entries = new Map();
const bySpelling = new Map();
const text = gunzipSync(await readFile(cache('cedict'))).toString('utf8');
const expected = Number(text.match(/^#! entries=(\d+)/m)?.[1]);
let count = 0;
for (const line of text.split(/\r?\n/)) {
  if (!line || line.startsWith('#')) continue;
  const parsed = line.match(/^(\S+) (\S+) \[([^\]]+)\] \/(.*)\/$/);
  if (!parsed) throw Error('Invalid CC-CEDICT line ' + (count + 1));
  count++;
  const [, traditional, hanzi, raw, gloss] = parsed;
  const pinyin = raw.replace(/u:/gi, 'v').replace(/[A-Za-z]+[1-5]\b/g, syllable => {
    const toned = convert(syllable.toLowerCase().replace(/5$/, '')).replace(/v/g, 'ü');
    return /^[A-Z]/.test(syllable) ? toned[0].toUpperCase() + toned.slice(1) : toned;
  }).normalize('NFC');
  const key = [hanzi, traditional, pinyin].join('\t');
  if (!entries.has(key)) {
    const record = { hanzi, traditional, pinyin, en: new Set(), vi: new Set(), wiki: '' };
    entries.set(key, record);
    for (const spelling of new Set([hanzi, traditional])) {
      const records = bySpelling.get(spelling) ?? [];
      records.push(record);
      bySpelling.set(spelling, records);
    }
  }
  for (const sense of gloss.split('/')) if (sense.trim()) entries.get(key).en.add(sense.trim());
}
if (count !== expected || entries.size < 100000) throw Error('Incomplete CC-CEDICT data');

// Exclude romanizations, redirects and ambiguous readings. A Vietnamese definition
// of 行 should never be silently assigned to both háng and xíng.
const lines = createInterface({
  input: createReadStream(cache('viwiktionary')).pipe(createGunzip()), crlfDelay: Infinity,
});
for await (const line of lines) {
  if (!line || !/"lang_code"\s*:\s*"(zh|cmn)"/.test(line)) continue;
  const { lang_code, word, senses, pos } = JSON.parse(line);
  if (!['zh', 'cmn'].includes(lang_code) || pos === 'romanization' || !/^\p{Script=Han}+$/u.test(word)) continue;
  const records = bySpelling.get(word);
  if (records?.length !== 1) continue;
  const [entry] = records;
  for (const sense of senses ?? []) {
    if (sense.form_of || sense.alt_of || sense.tags?.includes('no-gloss')) continue;
    for (const raw of sense.glosses ?? []) {
      const vi = raw.replace(/\s+/g, ' ').trim().normalize('NFC');
      if (!/\p{Script=Latin}/u.test(vi) || /^(Bính âm|Dạng (phồn|giản) thể|Biến thể|Xem |Chữ (giản|phồn) thể)/i.test(vi)) continue;
      if (entry.wiki && entry.wiki !== word) continue;
      entry.wiki = word;
      entry.vi.add(vi);
    }
  }
}
const data = Array.from(entries.values());
const vietnamese = data.filter(row => row.vi.size).length;
if (!vietnamese) throw Error('No Vietnamese definitions found');
const rows = data.map(row => [
  row.hanzi, row.hanzi === row.traditional ? '' : row.traditional, row.pinyin,
  [...row.en].join(' · '), [...row.vi].join(' · '), row.wiki,
].map(field => field.replace(/[\t\r\n]/g, ' ')).join('\t'));
await mkdir('public/dictionary', { recursive: true });
await writeFile('public/dictionary/open.tsv.gz', gzipSync(rows.join('\n'), { level: 9 }));
console.log({ imported: count, entries: rows.length, vietnamese });
