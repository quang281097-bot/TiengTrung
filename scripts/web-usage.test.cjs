const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
const { Client } = require('pg');

require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  mod._compile(outputText, fileName);
};
const { startWebUsage } = require('../src/components/dashboard/webUsageTracker');
const { recordWebUsage } = require('../src/lib/webUsage');
const { listUsers } = require('../src/lib/adminUsers');
const auth = require('../src/lib/auth');
const db = require('../src/lib/db');
const usage = require('../src/app/api/web-usage/route');
const admin = require('../src/app/api/admin/users/route');

test('Reports visible use, stops when idle or hidden and flushes only once on exit', async t => {
  let now = 0;
  let tick;
  const reports = [];
  global.document = Object.assign(new EventTarget(), { hidden: false });
  global.window = Object.assign(new EventTarget(), {
    setInterval(fn, ms) { tick = fn; assert.equal(ms, 30000); },
    clearInterval() { tick = null; },
  });
  t.after(() => { delete global.document; delete global.window; });
  t.mock.method(Date, 'now', () => now);
  t.mock.method(global, 'fetch', async (url, options) => {
    reports.push({ url, options, seconds: JSON.parse(options.body).seconds });
    return new Response(null, { status: 204 });
  });
  const tracker = startWebUsage('abc');
  for (let i = 0; i < 12; i++) {
    now += 30000;
    await tick();
  }
  assert.deepEqual(reports.map(r => r.seconds), Array(10).fill(30));
  window.dispatchEvent(new Event('keydown'));
  now += 7000;
  document.hidden = true;
  document.dispatchEvent(new Event('visibilitychange'));
  now += 60000;
  await tick();
  document.hidden = false;
  document.dispatchEvent(new Event('visibilitychange'));
  now += 9000;
  window.dispatchEvent(new Event('pagehide'));
  tracker.stop();
  assert.equal(tick, null);
  assert.deepEqual(reports.slice(10).map(r => r.seconds), [7, 9]);
  for (const { url, options } of reports) {
    assert.equal(url, '/api/web-usage');
    assert.equal(options.headers['X-Session-Id'], 'abc');
    assert.equal(options.keepalive, true);
  }
});

function report(seconds, session = 's1', origin = 'http://localhost') {
  return usage.POST(new Request('http://localhost/api/web-usage', {
    method: 'POST', headers: { 'content-type': 'application/json', host: 'localhost', origin, 'x-session-id': session },
    body: JSON.stringify({ seconds, userId: 'somebody-else' }),
  }));
}

test('Only the authenticated session can record bounded time for itself', async t => {
  const queries = [];
  t.mock.method(db, 'getPool', () => ({ query: async (_, params) => queries.push(params) }));
  const session = t.mock.method(auth, 'getSessionUser', async () => null);
  assert.equal((await report(30)).status, 401);
  session.mock.mockImplementation(async () => ({ id: 'me', role: 'learner', sessionId: 's1' }));
  assert.equal((await admin.GET(new Request('http://localhost/api/admin/users'))).status, 403);
  assert.equal((await report(30, 'old')).status, 403);
  assert.equal((await report(30, 's1', 'https://example.org')).status, 403);
  for (const invalid of [0, -1, 1.5, 41, '30', null]) assert.equal((await report(invalid)).status, 400);
  assert.equal((await report(30)).status, 204);
  assert.deepEqual(queries.map(params => params.slice(0, 2)), [['me', 30]]);
});

test('PostgreSQL splits midnight, merges overlaps and lists only the requested users', {
  skip: !process.env.DATABASE_URL,
}, async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query(`CREATE TEMP TABLE nguoi_dung (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), display_name text, email text,
      role text DEFAULT 'learner', created_at timestamptz DEFAULT now(), last_study_date date, locked_at timestamptz
    )`);
    const sql = fs.readFileSync('database/migrations/2026-12-25-web-usage.sql', 'utf8');
    await client.query(sql.replace('CREATE TABLE IF NOT EXISTS', 'CREATE TEMP TABLE'));
    const { rows: [user] } = await client.query("INSERT INTO nguoi_dung (display_name) VALUES ('An'), ('Binh') RETURNING id");
    const save = time => recordWebUsage(client, user.id, 30, new Date(time + '+07:00'));
    await save('2020-01-02T00:00:10');
    await save('2020-01-02T00:00:10');
    await save('2020-01-02T00:00:35');
    await save('2020-01-02T00:12:00');
    const daily = await client.query('SELECT day::text, seconds FROM thoi_gian_su_dung_web ORDER BY day');
    assert.deepEqual(daily.rows, [{ day: '2020-01-01', seconds: 20 }, { day: '2020-01-02', seconds: 65 }]);
    await client.query(`INSERT INTO thoi_gian_su_dung_web VALUES ($1, (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date, 12, 12)`, [user.id]);
    const list = async q => (await listUsers(client, new URLSearchParams({ q }))).users;
    assert.deepEqual((await list('An')).map(u => [u.webSeconds, u.todayWebSeconds, u.lastStudyDate]), [[97, 12, null]]);
    assert.deepEqual((await list('Binh')).map(u => [u.webSeconds, u.todayWebSeconds]), [[0, 0]]);
  } finally { await client.end(); }
});
