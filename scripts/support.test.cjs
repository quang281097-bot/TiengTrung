// node --env-file=.env.local --test scripts/support.test.cjs
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
const { Client } = require('pg');

require.extensions['.ts'] = (mod, fileName) => {
  const result = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  mod._compile(result.outputText, fileName);
};

const auth = require('../src/lib/auth');
const db = require('../src/lib/db');
const support = require('../src/lib/support');
const chat = require('../src/app/api/support/chat/route');
const feedback = require('../src/app/api/support/feedback/route');
const status = require('../src/app/api/support/status/route');
const telegram = require('../src/app/api/support/telegram/route');

const id = () => randomUUID().replaceAll('-', '');
const secret = id();
process.env.SUPPORT_TELEGRAM_BOT_TOKEN = '123:test';
process.env.SUPPORT_TELEGRAM_ADMIN_ID = '54321';
process.env.SUPPORT_TELEGRAM_WEBHOOK_SECRET = secret;
const student = { role: 'learner', id: randomUUID(), displayName: 'An' };
const other = { role: 'learner', id: randomUUID(), displayName: 'Bình' };
const admin = { role: 'admin', id: randomUUID(), displayName: 'DoDo', sessionId: randomUUID() };
const target = '?user=' + student.id;

async function call(user, api, method = 'GET', data, query = '', token = '') {
  auth.getSessionUser = async () => user;
  return api[method](new Request('http://localhost/api/support/test' + query, {
    method, body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json', 'x-telegram-bot-api-secret-token': token },
  }));
}

test('Private chat, admin tools, webhook and image access are restricted', async () => {
  db.getPool = () => assert.fail('Unexpected DB access');
  assert.equal((await call(null, chat)).status, 401);
  for (const method of ['GET', 'PATCH', 'POST']) {
    assert.equal((await call(other, chat, method, undefined, target)).status, 403);
  }
  assert.equal((await call(student, feedback, 'PATCH', { resolved: true })).status, 403);
  assert.equal((await call(student, feedback, 'GET', undefined, '?image=1')).status, 403);
  assert.equal((await call(null, feedback, 'GET', undefined, '?image=1')).status, 401);
  assert.equal((await call(null, telegram, 'POST', {}, '', 'invalid')).status, 403);
  assert.equal((await call(null, feedback, 'POST', {
    guest: true, requestId: id(), category: 'bug', screenshot: 'data:text/html;base64,abc', message: 'x',
  })).status, 400);
  assert.equal(support.parseScreenshot('data:image/jpeg;base64,' + 'A'.repeat(700000)), null);
});

test('Support lifecycle in temporary PostgreSQL tables, including Telegram replies and guest retries', {
  skip: !process.env.DATABASE_URL && 'Set DATABASE_URL to test PostgreSQL',
}, async t => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  const pool = { query: client.query.bind(client), connect: async () => ({ query: client.query.bind(client), release() {} }) };
  db.getPool = () => pool;
  const deliveries = [];
  t.mock.method(global, 'fetch', async (_url, init) => {
    deliveries.push(JSON.parse(init.body));
    return Response.json({ ok: true, result: { message_id: deliveries.length } });
  });
  try {
    await client.query('SET search_path TO pg_temp');
    await client.query('CREATE TEMP TABLE nguoi_dung (id uuid PRIMARY KEY, role text, display_name text, email text, locked_at timestamptz)');
    await client.query('CREATE TEMP TABLE phien_dang_nhap (id uuid PRIMARY KEY, user_id uuid, expires_at timestamptz)');
    await client.query('CREATE TEMP TABLE phan_hoi (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, user_id uuid, message text, rating smallint, page text, created_at timestamptz DEFAULT now())');
    const old = fs.readFileSync('database/migrations/2026-12-14-support.sql', 'utf8').replace('CREATE TABLE', 'CREATE TEMP TABLE');
    const migration = fs.readFileSync('database/migrations/2026-12-23-support-live.sql', 'utf8');
    await client.query(old);
    await client.query(migration);
    await client.query(migration);
    for (const user of [student, other, admin]) {
      await client.query('INSERT INTO nguoi_dung VALUES ($1,$2,$3)', [user.id, user.role, user.displayName]);
    }
    await client.query("INSERT INTO phien_dang_nhap VALUES ($1,$2,now()+interval '1 hour')", [admin.sessionId, admin.id]);
    const state = async user => (await call(user, status)).json();
    assert.equal((await state(student)).online, false);
    assert.equal((await call(admin, status, 'POST', {})).status, 200);
    assert.equal((await state(student)).online, true);
    const question = { message: '你好', requestId: id() };
    assert.equal((await call(admin, chat, 'POST', question, target)).status, 404);
    for (let i = 0; i < 2; i++) assert.equal((await call(student, chat, 'POST', question)).status, 200);
    assert.equal(deliveries.length, 1);
    assert.equal((await state(admin)).inbox, 1);
    assert.equal((await state(other)).inbox, 0);
    assert.equal((await (await call(other, chat)).json()).messages.length, 0);
    assert.equal((await support.listSupportConversations(pool, null)).entries[0].unread, 1);

    const message = {
      from: { id: 54321 }, chat: { type: 'private', id: 54321 },
      message_id: 5, text: 'Chào bạn!', reply_to_message: { message_id: 1, from: { id: 123 } },
    };
    const reply = async msg => assert.equal((await call(null, telegram, 'POST', { message: msg }, '', secret)).status, 200);
    await reply({ ...message, from: { id: 1 } });
    await reply({ ...message, chat: { type: 'group', id: 54321 } });
    assert.equal((await state(student)).unread, 0);
    await reply(message);
    await reply(message);
    assert.equal((await state(student)).unread, 1);
    assert.equal((await state(admin)).inbox, 0);
    const thread = (await (await call(student, chat)).json()).messages;
    assert.deepEqual(thread.map(m => m.message), ['你好', 'Chào bạn!']);
    await call(student, chat, 'PATCH', { through: thread[1].id });
    assert.equal((await state(student)).unread, 0);
    const payload = { category: 'bug', guest: true, message: 'Lỗi', requestId: id(), rating: 5 };
    for (let i = 0; i < 2; i++) assert.equal((await call(null, feedback, 'POST', payload)).status, 200);
    assert.equal(deliveries.length, 2);
    assert.equal((await state(admin)).pending, 1);
    const entry = (await support.getFeedbackDashboard(pool, null, null)).entries[0];
    assert.equal(entry.name, null);
    assert.equal((await call(admin, feedback, 'PATCH', { id: entry.id, resolved: true })).status, 200);
    assert.equal((await state(admin)).pending, 0);
    for (let i = 0; i < 4; i++) {
      assert.equal((await call(null, feedback, 'POST', { ...payload, requestId: id() })).status, 200);
    }
    assert.equal((await call(null, feedback, 'POST', { ...payload, requestId: id() })).status, 429);
  } finally {
    await client.end();
  }
});
