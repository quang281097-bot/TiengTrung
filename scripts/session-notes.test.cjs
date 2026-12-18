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

test('Existing notes survive logout, follow the account and remain private between learners', {
  skip: !process.env.DATABASE_URL && 'Set DATABASE_URL to run the PostgreSQL test',
}, async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query('BEGIN');
    await client.query('SET LOCAL search_path TO pg_temp');
    await client.query('CREATE TEMP TABLE nguoi_dung (id uuid PRIMARY KEY)');
    await client.query('CREATE TEMP TABLE phien_dang_nhap (id uuid PRIMARY KEY, user_id uuid REFERENCES nguoi_dung)');
    const sql = fs.readFileSync(require.resolve('../database/migrations/2026-12-17-session-notes.sql'), 'utf8');
    await client.query(sql.replace('CREATE TABLE', 'CREATE TEMP TABLE'));
    const [one, two, three, owner, other] = Array.from({ length: 5 }, () => randomUUID());
    await client.query('INSERT INTO nguoi_dung VALUES ($1), ($2)', [owner, other]);
    await client.query('INSERT INTO phien_dang_nhap VALUES ($1,$4), ($2,$4), ($3,$5)', [one, two, three, owner, other]);
    const old = await client.query(
      "INSERT INTO ghi_chu_phien(session_id, content) VALUES ($1,'旧'),($2,'旧'),($3,'别的') RETURNING id, updated_at", [one, two, three],
    );
    const migration = fs.readFileSync(require.resolve('../database/migrations/2026-12-18-account-notes.sql'), 'utf8')
      .replace(/^BEGIN;/, '').replace(/COMMIT;\s*$/, '');
    await client.query(migration);
    await client.query(migration);
    db.getPool = () => client;
    let sessionId = one;
    auth.getSessionUser = async () => ({ id: sessionId === three ? other : owner, sessionId });
    const count = async () => (await (await request('GET', sessionId, undefined, '?count')).json()).count;

    assert.equal(await count(), 2);
    const previous = (await (await request('GET', one)).json()).notes;
    for (const row of old.rows.slice(0, 2)) {
      assert.deepEqual(previous.find(note => note.id === row.id),
        { id: row.id, content: '旧', updatedAt: row.updated_at.toISOString() });
    }
    const saved = await request('POST', one, { content: '  你好\nxin chào  ', userId: other, sessionId: three });
    assert.equal(saved.status, 201);
    assert.match(saved.headers.get('cache-control'), /no-store/);
    const { note } = await saved.json();
    assert.equal(note.content, '你好\nxin chào');
    assert.equal(await count(), 3);
    const edit = { id: note.id, content: '你好 nǐ hǎo' };
    assert.equal((await request('PATCH', one, edit)).status, 200);
    await client.query('DELETE FROM phien_dang_nhap WHERE id = $1', [one]);
    sessionId = two;
    assert.equal(await count(), 3);
    assert.equal((await request('GET', one)).status, 403);
    const notes = (await (await request('GET', two)).json()).notes;
    assert.equal(notes.find(n => n.id === note.id).content, edit.content);
    sessionId = three;
    assert.equal(await count(), 1);
    assert.equal((await (await request('GET', three)).json()).notes[0].content, '别的');
    assert.equal((await request('PATCH', three, edit)).status, 404);
    assert.equal((await request('DELETE', three, edit)).status, 404);
    sessionId = two;
    assert.equal((await request('DELETE', two, edit)).status, 200);
    assert.equal(await count(), 2);
  } finally {
    await client.query('ROLLBACK');
    await client.end();
  }
});
