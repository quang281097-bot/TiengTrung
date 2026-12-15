// Run with node --test scripts/listening-passages.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');

require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  mod._compile(outputText, fileName);
};

const { splitPassage, parsePassage, autoSyllables } = require('../src/lib/listeningPassages');
const sample = {
  title: ' Buổi sáng ', hskLevel: 2, published: false,
  sentences: [{ hanzi: '早上好！', syllables: '', meaning: ' Chào buổi sáng! ' }],
};

test('Split short passages at sentences and line breaks without losing repeats or quoted punctuation', () => {
  assert.deepEqual(splitPassage('我说：“你好！”你好！\r\n你好吗？\n你好！'), ['我说：“你好！”', '你好！', '你好吗？', '你好！']);
  assert.deepEqual(splitPassage('早上7点。今天是１２号。苹果3.5元。'), ['早上七点。', '今天是十二号。', '苹果三点五元。']);
  assert.equal(autoSyllables('我每天早上七点起床。'), 'wǒ měi tiān zǎo shang qī diǎn qǐ chuáng');
  assert.equal(autoSyllables('我去银行。'), 'wǒ qù yín háng');
});

test('Accept generated or corrected syllables, require one per character and a valid HSK level', () => {
  const { data } = parsePassage(sample);
  assert.equal(data.title, 'Buổi sáng');
  assert.deepEqual(data.sentences, [{ hanzi: '早上好！', syllables: 'zǎo shang hǎo', meaning: 'Chào buổi sáng!' }]);
  const row = { hanzi: '你好。', syllables: 'ní   hǎo', meaning: '' };
  assert.equal(parsePassage({ ...sample, sentences: [row] }).data.sentences[0].syllables, 'ní hǎo');
  for (const input of [
    null, {}, { ...sample, title: ' ' }, { ...sample, hskLevel: 7 },
    { ...sample, published: 'true' }, { ...sample, sentences: [] },
    { ...sample, sentences: [null] }, { ...sample, sentences: Array(25).fill(row) },
    ...[{ hanzi: 'Hello' }, { hanzi: '我'.repeat(61) }, { syllables: 'nihao' },
      { syllables: '！ ！' }, { meaning: 'a'.repeat(301) }].map(change => (
        { ...sample, sentences: [{ ...row, ...change }] }
      )),
  ]) assert.ok(parsePassage(input).error);
});

let user = null;
const auth = require('../src/lib/auth');
auth.getSessionUser = async () => user;
const db = require('../src/lib/db');
const { GET, POST, PATCH } = require('../src/app/api/listening/passages/route');

function json(body, origin = 'http://localhost') {
  return new Request('http://localhost/api/listening/passages', {
    method: 'POST', headers: { host: 'localhost', origin, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

test('Only an authenticated administrator can post or change visibility', async () => {
  db.getPool = () => { throw new Error('Invalid requests must not reach the database'); };
  for (const action of [POST, PATCH]) {
    user = null;
    assert.equal((await action(json(sample))).status, 401);
    user = { role: 'learner' };
    assert.equal((await action(json({ ...sample, role: 'admin' }))).status, 403);
    user = { role: 'admin' };
    assert.equal((await action(json(sample, 'https://unrelated.invalid'))).status, 403);
    assert.equal((await action(json({}))).status, 400);
  }
});

test('Listing uses session permissions and does not cache private drafts', async () => {
  db.getPool = () => ({ query: async (_sql, [admin]) => ({ rows: admin ? [sample] : [] }) });
  for (const role of [undefined, 'learner', 'admin']) {
    user = role ? { role } : null;
    const response = await GET();
    assert.match(response.headers.get('cache-control'), /no-store/);
    assert.deepEqual(await response.json(), { admin: role === 'admin', passages: role === 'admin' ? [sample] : [] });
  }
});
