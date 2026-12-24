const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const { gunzipSync } = require('node:zlib');
const ts = require('typescript');
require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  mod._compile(outputText, fileName);
};
const db = require('../src/lib/db');
const { GET } = require('../src/app/api/vocabulary/route');
const { searchLocalDictionary } = require('../src/lib/openDictionary');
const { readingKey } = require('../src/lib/dictionary');

async function lookup(q, params = {}) {
  const response = await GET(new Request('http://localhost/api/vocabulary?' + new URLSearchParams({ q, ...params })));
  assert.equal(response.status, 200);
  return response.json();
}

test.beforeEach(t => {
  t.mock.method(db, 'getPool', () => null);
  t.mock.method(global, 'fetch', async () => { throw Error('offline'); });
});

test('Open data keeps English and Vietnamese separate, with original spelling and tone marks', () => {
  const rows = gunzipSync(fs.readFileSync('public/dictionary/open.tsv.gz')).toString().split('\n');
  assert.ok(rows.length >= 100000);
  assert.ok(rows.filter(line => line.split('\t')[4]).length > 1000);
  assert.ok(rows.every(line => line.split('\t').length === 6));
  assert.ok(rows.some(line => line.startsWith('爱尔兰\t愛爾蘭\tÀi ěr lán\t')));
  assert.ok(rows.some(line => line.startsWith('女朋友\t\tnǚ péng you\t')));
});

test('JJ01 lookup uses the contextual Vietnamese sense even offline, without assigning an HSK level', async () => {
  for (const query of [' 灾荒 ', '災荒', 'zaihuang', 'zāi huāng', 'nạn mất mùa', 'nan mat mua']) {
    const { words: [entry] } = await lookup(query, { level: 5 });
    assert.equal(entry.hanzi, '灾荒');
    assert.equal(entry.traditional, '災荒');
    assert.match(entry.meanings[0].meaningVi, /mất mùa/);
    assert.match(entry.context, /JJ01 · Câu 57-60/);
    assert.equal(entry.hskLevel, null);
  }
  assert.equal((await lookup('灾荒', { level: 2 })).total, 0);
  assert.equal((await lookup('灾荒')).words[0].hanzi, '灾荒');
  assert.equal(global.fetch.mock.callCount(), 0);
});

test('Single-reading Vietnamese gloss and multiple readings are retained', async () => {
  const dolphin = (await lookup('海豚')).words[0];
  assert.match(dolphin.meanings[0].meaningVi, /cá heo/i);
  assert.ok(dolphin.wiki);
  const entries = (await lookup('行')).words.filter(w => w.hanzi === '行');
  assert.ok(entries.some(w => w.pinyin === 'háng'));
  assert.ok(entries.some(w => w.pinyin === 'xíng'));
  const readings = (await lookup('不是')).words.filter(w => w.hanzi === '不是');
  assert.equal(readings.find(w => w.pinyin === 'bù shì').meanings[0].meaningVi, 'Không phải');
  assert.match(readings.find(w => w.pinyin === 'bù shi').meanings[0].meaningVi, /Lỗi/);
  assert.equal(global.fetch.mock.callCount(), 0);
});

test('A failed translator still returns English, never as the Vietnamese gloss', async () => {
  const entry = (await lookup('粒子加速器')).words[0];
  assert.match(entry.english, /particle accelerator/i);
  assert.equal(entry.meanings.length, 0);
  assert.equal(global.fetch.mock.callCount(), 2);
});

test('Automatic translation of a new word is labelled and keeps its lexical reading', async () => {
  global.fetch.mock.mockImplementation(async () => Response.json([[['máy gia tốc hạt']]]));
  const entry = (await lookup('粒子加速器')).words[0];
  assert.deepEqual(new URL(global.fetch.mock.calls[0].arguments[0]).searchParams.getAll('dt'), ['t', 'bd']);
  assert.equal(entry.automatic, true);
  assert.match(entry.meanings[0].meaningVi, /gia tốc/);
  assert.equal(entry.pinyin, 'lì zǐ jiā sù qì');
});

test('An existing entry keeps its real ID, reading and meaning after merging a textbook or open match', () => {
  const word = { id: 42, hanzi: '银行', pinyin: 'yínháng', traditional: null, hskLevel: 2,
    meanings: [{ id: 143, meaningVi: 'ngân hàng', position: 1, partOfSpeech: 'Danh từ' }] };
  const rows = searchLocalDictionary('銀行', 5, [word]).filter(w => w.hanzi === word.hanzi);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, 42);
  assert.equal(rows[0].hskLevel, 2);
  assert.equal(rows[0].traditional, '銀行');
  assert.deepEqual(rows[0].meanings, word.meanings);
});

test('Published reading context applies to a word without rewriting its HSK level', async () => {
  db.getPool.mock.mockImplementation(() => ({ query: async sql =>
    ({ rows: sql.includes('FROM bai_doc') ? [{ title_vi: 'Bài đọc thử' }] : [] }) }));
  const entry = (await lookup('粒子加速器', { level: 3 })).words[0];
  assert.match(entry.context, /Bài đọc thử/);
  assert.equal(entry.hskLevel, null);
});

test('Search merges before pagination and does not repeat entries', async () => {
  const a = await lookup('中国', { limit: 10 });
  const b = await lookup('中国', { limit: 10, offset: 10 });
  assert.equal(a.total, b.total);
  const list = [...a.words, ...b.words];
  assert.equal(new Set(list.map(w => w.id)).size, 20);
  assert.equal(new Set(list.map(w => readingKey(w.hanzi, w.pinyin))).size, 20);
  assert.equal(list[0].hanzi, '中国');
});
