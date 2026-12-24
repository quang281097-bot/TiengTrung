// Rebuild the public-content index offline. The local audit also checks PostgreSQL.
// Database content is never written into the bundled index.
const fs = require('node:fs');
const { gzipSync, gunzipSync } = require('node:zlib');
const ts = require('typescript');

require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  mod._compile(outputText, fileName);
};

const { getReviewLessons } = require('../src/lib/reviewTextbook');
const { HSK5_EXAM_SUMMARIES, loadHsk5ExamById } = require('../src/data/hsk5ExamsData');
const segmenter = new Intl.Segmenter('zh-CN', { granularity: 'word' });
const terms = new Map();
const lexicon = new Set();
const vietnamese = new Set();
const refs = new Map();
const counts = {};

function record(word, ref) {
  let item = terms.get(word);
  if (!item) terms.set(word, item = { hits: 0, refs: new Set() });
  item.hits++;
  item.refs.add(ref);
}

function scanLine(text, ref) {
  for (const [han] of text.replace(/\[\[\/?u\]\]/g, '').matchAll(/\p{Script=Han}+/gu)) {
    const tokens = Array.from(segmenter.segment(han), token => token.segment);
    for (let i = 0; i < tokens.length; i++) {
      record(tokens[i], ref);
      // Recover dictionary phrases spanning several tokens, e.g. 忍 / 饥 / 挨饿.
      let phrase = tokens[i];
      let longest = '';
      for (let j = i + 1; j < tokens.length && phrase.length < 10; j++) {
        phrase += tokens[j];
        if (phrase.length >= 4 && lexicon.has(phrase)) longest = phrase;
      }
      if (longest) record(longest, ref);
    }
  }
}

function scan(kind, level, label, content) {
  const id = refs.size;
  refs.set(id, [level, label]);
  counts[kind] = (counts[kind] ?? 0) + 1;
  const seen = new WeakSet();
  function visit(value) {
    if (typeof value === 'string') {
      if (/\p{Script=Han}/u.test(value)) scanLine(value, id);
    } else if (value && typeof value === 'object') {
      if (seen.has(value)) return;
      seen.add(value);
      for (const [key, nested] of Object.entries(value)) {
        if (!/(vi|en|pinyin|url|alt|tip|explanation|translation|note|image|source|sheet|path)$/i.test(key)) visit(nested);
      }
    }
  }
  visit(content);
}

async function scanBundled() {
  const open = gunzipSync(fs.readFileSync('public/dictionary/open.tsv.gz')).toString('utf8');
  for (const row of open.split('\n')) {
    const [hanzi, traditional, , , vi] = row.split('\t');
    lexicon.add(hanzi);
    if (traditional) lexicon.add(traditional);
    if (vi) vietnamese.add(hanzi);
  }
  for (const [hanzi] of require('../src/data/dictionary-vi.json')) {
    lexicon.add(hanzi);
    vietnamese.add(hanzi);
  }
  const lessons = await getReviewLessons();
  for (const { words } of lessons) {
    for (const { hanzi, meaningVi } of words) {
      lexicon.add(hanzi);
      if (meaningVi) vietnamese.add(hanzi);
    }
  }
  for (const { id } of HSK5_EXAM_SUMMARIES) {
    const exam = await loadHsk5ExamById(id);
    if (exam.id !== id) throw Error('Missing exam ' + id);
    counts.exams = (counts.exams ?? 0) + 1;
    const { reading, listening, writing, code } = exam;
    for (const group of [...listening.groups, ...reading.part1Cloze, ...reading.part2Single, ...reading.part3Passages,
      ...writing.part1Order, writing.part2Keyword, writing.part2Picture]) {
      const range = String(group.rangeLabel ?? group.number);
      scan('questionGroups', 5, code + ' · ' + (/^\d/.test(range) ? 'Câu ' : '') + range, group);
    }
  }
  for (const { level, number, words } of lessons) {
    const data = level === 4
      ? await require('../src/data/hsk4Catalog').loadHsk4Lesson(number)
      : require('../src/data/hsk' + level + 'Lesson' + number + 'Data');
    const extra = level === 1
      ? require('../src/data/hsk1TextbookExtras').getHsk1LessonExtras(number)
      : level < 4 ? require('../src/data/hsk' + level + 'Comprehensive')['hsk' + level + 'Comprehensive'][number] : null;
    scan('lessons', level, 'HSK ' + level + ' · Bài ' + number, [data, extra]);
    for (const word of words) if (!terms.get(word.hanzi)?.refs.has(refs.size - 1)) record(word.hanzi, refs.size - 1);
    if (level === 4) continue;
    const workbook = level === 1 && number <= 3
      ? require('../src/data/hsk1Workbook' + (number === 1 ? 'L1' : 'L2L3') + 'Data')['HSK1_WB_L' + number + '_DATA']
      : require('../src/data/hsk' + level + 'WorkbookL' + number + 'Data');
    scan('workbooks', level, 'Bài tập HSK ' + level + ' · Bài ' + number, workbook);
  }
  for (const file of fs.readdirSync('src/data').filter(name => /^boonieCubsEp\d+\.ts$/.test(name))) {
    const video = Object.values(require('../src/data/' + file)).find(item => item.cues);
    scan('videos', null, video.title, video.cues.map(cue => cue.hanzi));
  }

  // Intern labels and keep one example per level. Do not embed questions or answers.
  const index = {};
  for (const [word, item] of terms) {
    const examples = new Map();
    for (const id of item.refs) {
      const [level] = refs.get(id);
      if (!examples.has(level)) examples.set(level, id);
    }
    index[word] = [...examples.values()];
  }
  const textbook = lessons.flatMap(({ words }) => words.map(w =>
    [w.hanzi, w.pinyin, w.hskLevel, w.meaningVi, w.partOfSpeech]));
  fs.writeFileSync('src/data/dictionary-context.json.gz',
    gzipSync(JSON.stringify({ labels: [...refs.values()], index, textbook }), { level: 9 }));
}

async function audit() {
  require('@next/env').loadEnvConfig(process.cwd());
  const pool = require('../src/lib/db').getPool();
  if (pool) {
    try {
      const { rows } = await pool.query(
        'SELECT w.hanzi, EXISTS(SELECT 1 FROM tu_vung_nghia s WHERE s.word_id=w.id AND btrim(s.meaning_vi) <> $1) AS vi FROM tu_vung w', ['']);
      for (const row of rows) {
        lexicon.add(row.hanzi);
        if (row.vi) vietnamese.add(row.hanzi);
      }
      const readings = await pool.query('SELECT id, title_zh, passage_zh FROM bai_doc WHERE is_published ORDER BY id');
      for (const row of readings.rows) scan('readings', null, 'Bài đọc ' + row.id, [row.title_zh, row.passage_zh]);
      const passages = await pool.query('SELECT b.id, array_agg(c.hanzi ORDER BY m.position) AS lines FROM bo_bai_luyen_noi b JOIN muc_luyen_noi m ON m.set_id=b.id JOIN cau_tieng_trung c ON c.id=m.sentence_id WHERE b.is_published GROUP BY b.id');
      for (const row of passages.rows) scan('listening', null, 'Bài nghe ' + row.id, row.lines);
    } finally {
      await pool.end();
    }
  } else console.warn('DATABASE_URL chưa cấu hình. Chỉ quét nội dung trong mã nguồn.');
  const pending = [...terms].filter(([word]) => !vietnamese.has(word))
    .sort((a, b) => b[1].refs.size - a[1].refs.size || b[1].hits - a[1].hits);
  const report = pending.map(([word, item]) => [
    word, lexicon.has(word) ? 'needs_vi' : 'check_segmentation', item.hits, item.refs.size, refs.get([...item.refs][0])[1],
  ].join('\t'));
  fs.mkdirSync('.dictionary-cache', { recursive: true });
  fs.writeFileSync('.dictionary-cache/pending.tsv', ['hanzi\tstatus\thits\tcontexts\tfirst', ...report].join('\n'));
  console.log({ missingVietnamese: pending.length, checkSegmentation: pending.filter(([word]) => !lexicon.has(word)).length });
}

(async () => {
  await scanBundled();
  if (!process.argv.includes('--static')) await audit();
  console.log({ ...counts, candidates: terms.size });
})().catch(error => { console.error(error); process.exitCode = 1; });
