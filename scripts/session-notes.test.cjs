// node --env-file=.env.local --test scripts/session-notes.test.cjs
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
const { Client } = require('pg');

require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  mod._compile(outputText, fileName);
};

const auth = require('../src/lib/auth');
const db = require('../src/lib/db');
const notes = require('../src/app/api/notes/route');

function request(method, session, body, query = '') {
  return notes[method](new Request('http://localhost/api/notes' + query, {
    method,
    headers: { 'content-type': 'application/json', 'x-session-id': session },
    body: JSON.stringify(body),
  }));
}

test('Guests and tabs from another session cannot read or change notes', async () => {
  const sessionId = randomUUID();
  db.getPool = () => assert.fail('Unexpected database access');
  auth.getSessionUser = async () => null;
  assert.equal((await request('GET', sessionId)).status, 401);
  auth.getSessionUser = async () => ({ sessionId });
  for (const method of ['GET', 'POST', 'PATCH', 'DELETE']) {
    assert.equal((await request(method, randomUUID())).status, 403);
  }
});

test('Reject empty, oversized and invalid note data', async () => {
  const sessionId = randomUUID();
  auth.getSessionUser = async () => ({ sessionId });
  db.getPool = () => ({ query: () => assert.fail('Unexpected query') });
  for (const content of [null, '  ', 'a'.repeat(2001), 'a\0b']) {
    assert.equal((await request('POST', sessionId, { content })).status, 400);
  }
  assert.equal((await request('DELETE', sessionId, { id: 'bad' })).status, 400);
});

test('Notes, counts and logout are isolated between two logins of one learner', {
  skip: !process.env.DATABASE_URL && 'Set DATABASE_URL to run the PostgreSQL test',
}, async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query('BEGIN');
    await client.query('SET LOCAL search_path TO pg_temp');
    await client.query('CREATE TEMP TABLE phien_dang_nhap (id uuid PRIMARY KEY)');
    const sql = fs.readFileSync(require.resolve('../database/migrations/2026-12-17-session-notes.sql'), 'utf8');
    await client.query(sql.replace('CREATE TABLE', 'CREATE TEMP TABLE'));
    const [one, two] = [randomUUID(), randomUUID()];
    await client.query('INSERT INTO phien_dang_nhap (id) VALUES ($1), ($2)', [one, two]);
    db.getPool = () => client;
    const id = randomUUID();
    let sessionId = one;
    auth.getSessionUser = async () => ({ id, sessionId });
    const count = async () => (await (await request('GET', sessionId, undefined, '?count')).json()).count;

    assert.equal(await count(), 0);
    const saved = await request('POST', one, { content: '  你好\nxin chào  ', sessionId: two });
    assert.equal(saved.status, 201);
    assert.match(saved.headers.get('cache-control'), /no-store/);
    const { note } = await saved.json();
    assert.equal(note.content, '你好\nxin chào');
    assert.equal(await count(), 1);
    const edit = { id: note.id, content: '你好 nǐ hǎo' };
    assert.equal((await request('PATCH', one, edit)).status, 200);
    assert.equal((await (await request('GET', one)).json()).notes[0].content, edit.content);

    sessionId = two;
    assert.equal(await count(), 0);
    assert.deepEqual((await (await request('GET', two)).json()).notes, []);
    assert.equal((await request('PATCH', two, edit)).status, 404);
    assert.equal((await request('DELETE', two, edit)).status, 404);
    const other = await request('POST', two, { content: '再见' });
    await client.query('DELETE FROM phien_dang_nhap WHERE id = $1', [one]);
    assert.equal((await client.query('SELECT id FROM ghi_chu_phien')).rowCount, 1);
    assert.equal(await count(), 1);
    assert.equal((await request('DELETE', two, (await other.json()).note)).status, 200);
    assert.equal(await count(), 0);
  } finally {
    await client.query('ROLLBACK');
    await client.end();
  }
});
