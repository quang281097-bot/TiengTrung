// node --env-file=.env.local --test scripts/exam-notebook.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const { randomUUID } = require('node:crypto');
const { Client } = require('pg');
const ts = require('typescript');

require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  mod._compile(outputText, fileName);
};
require('next/cache').revalidatePath = () => {};
const auth = require('../src/lib/auth');
const db = require('../src/lib/db');
const review = require('../src/app/api/review/progress/route');

function request(session, body) {
  const method = body ? 'POST' : 'GET';
  return review[method](new Request('http://localhost/api/review/progress', {
    method, headers: { 'X-Session-Id': session, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }));
}

test('An exam picker cannot use the demo account or an expired session', async () => {
  db.getPool = () => ({ query: () => assert.fail('Unauthorized query') });
  auth.getSessionUser = async () => null;
  assert.equal((await request('old')).status, 401);
  assert.equal((await request('old', { action: 'create_deck', title: 'HSK' })).status, 403);
  auth.getSessionUser = async () => ({ id: randomUUID(), sessionId: 'new' });
  assert.equal((await request('old')).status, 403);
  assert.equal((await request('old', { action: 'add_dictionary_word' })).status, 403);
});

test('Highlight saves once to a personal notebook and never to another learner’s deck', {
  skip: !process.env.DATABASE_URL && 'Set DATABASE_URL to run the PostgreSQL test',
}, async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query('BEGIN');
    await client.query('SET LOCAL search_path TO pg_temp');
    await client.query(`
      CREATE TEMP TABLE bo_tu_vung (id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        owner_id uuid, kind text, title text, created_at timestamptz DEFAULT now());
      CREATE TEMP TABLE tu_trong_bo_tu_vung (deck_id int,word_id int,position int,PRIMARY KEY(deck_id,word_id));
      CREATE TEMP TABLE tu_vung (id int PRIMARY KEY,hanzi text,pinyin text,hsk_level int);
      CREATE TEMP TABLE tu_vung_nghia (id int,word_id int,part_of_speech text,meaning_vi text,position int);
      INSERT INTO tu_vung VALUES (7,'考试','kǎoshì',2);
    `);
    const query = (sql, args) => client.query(sql, args);
    // Keep route transactions inside this test's rollback.
    const tx = { BEGIN: 'SAVEPOINT action', COMMIT: 'RELEASE SAVEPOINT action', ROLLBACK: 'ROLLBACK TO action' };
    db.getPool = () => ({ query, connect: async () => ({
      query: (sql, args) => query(tx[sql] ?? sql, args), release() {},
    }) });
    const session = randomUUID();
    const owner = randomUUID();
    auth.getSessionUser = async () => ({ id: owner, sessionId: session });
    assert.equal((await request(session, { action: 'create_deck', title: 'Từ thi HSK 5' })).status, 200);
    const list = await request(session);
    assert.match(list.headers.get('cache-control'), /no-store/);
    const { decks } = await list.json();
    assert.deepEqual(decks, [{ id: 'custom-1', title: 'Từ thi HSK 5' }]);
    const add = { action: 'add_dictionary_word', wordId: 7, deckId: decks[0].id };
    for (let i = 0; i < 2; i++) assert.equal((await request(session, add)).status, 200);
    assert.equal((await query('SELECT * FROM tu_trong_bo_tu_vung')).rowCount, 1);
    const other = randomUUID();
    auth.getSessionUser = async () => ({ id: randomUUID(), sessionId: other });
    assert.deepEqual((await (await request(other)).json()).decks, []);
    assert.equal((await request(other, add)).status, 404);
  } finally {
    await client.query('ROLLBACK');
    await client.end();
  }
});
