const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
const { Client } = require('pg');
require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  mod._compile(outputText, fileName);
};
const { importTimedText, validateTranscript } = require('../src/lib/listeningLibrary');
const { publishedVideos, publishedLesson } = require('../src/lib/listeningLibraryDb');
const auth = require('../src/lib/auth');
const db = require('../src/lib/db');
const admin = require('../src/app/api/admin/listening/route');
const youtube = require('../src/app/api/listening/youtube/route');
const videoId = 'qrfaldToEag';
const draft = { title: 'Chào hỏi', cues: [{ start: 1, end: 3, hanzi: '你好。', meaningVi: 'Xin chào.' }] };
const url = 'http://localhost/api/admin/listening';
const send = (action, revision, value = draft, origin = 'http://localhost') =>
  admin.POST(new Request(url, { method: 'POST', headers: { 'content-type': 'application/json', host: 'localhost', origin },
    body: JSON.stringify({ action, revision, draft: value, videoId }) }));

test('Timed Chinese SRT, bilingual VTT and strict publishing validation', () => {
  assert.deepEqual(importTimedText('\uFEFF1\r\n00:00:01,000 --> 00:00:03,000\r\n你好。\r\nXin chào.'), draft.cues);
  assert.deepEqual(importTimedText('WEBVTT\n\n00:01.000 --> 00:03.000 align:start\n<b>你好。</b>\nXin chào.'), draft.cues);
  assert.throws(() => importTimedText('你好'));
  assert.throws(() => importTimedText('no --> 00:01.000\n你好'));
  assert.throws(() => validateTranscript({ ...draft, cues: draft.cues.concat(draft.cues) }, true));
  const untranslated = { ...draft, cues: [{ ...draft.cues[0], meaningVi: '' }] };
  assert.deepEqual(validateTranscript(untranslated, false), untranslated);
  assert.throws(() => validateTranscript(untranslated, true));
  assert.deepEqual(validateTranscript({ ...draft, private: 'never' }, true), draft);
});

test('Personal bilingual subtitles keep translations and reject timestamps from longer videos', async () => {
  const paste = durationSeconds => youtube.POST(new Request(url, { method: 'POST',
    body: JSON.stringify({ url: videoId, title: 'Test', durationSeconds,
      rawSubtitles: '1\n00:02:11,100 --> 00:02:14,500\n你好。\nChào bạn.' }) }));
  const { lesson } = await (await paste(668)).json();
  assert.equal(lesson.lines[0].meaningVi, 'Chào bạn.');
  assert.equal(lesson.lines[0].start, 131.1);
  assert.equal((await paste(80)).status, 400);
});

test('A caption URL that explicitly belongs to another video is never loaded', async t => {
  const requested = [];
  t.mock.method(globalThis, 'fetch', async input => {
    requested.push(String(input));
    if (String(input).includes('/youtubei/v1/player')) return Response.json({
      videoDetails: { videoId: 'videoTest01', title: 'Test' },
      captions: { playerCaptionsTracklistRenderer: { captionTracks: [
        { languageCode: 'zh', baseUrl: 'https://www.youtube.com/api/timedtext?v=anotherId01' },
      ] } },
    });
    return new Response('', { status: 404 });
  });
  const result = await youtube.GET({ nextUrl: new URL(url + '?url=videoTest01') });
  assert.equal(result.status, 422);
  assert.equal(requested.some(s => s.includes('anotherId01')), false);
});

test('Guest, learner and cross-site calls cannot change library entries', async () => {
  auth.getSessionUser = async () => null;
  assert.equal((await admin.GET(new Request(url))).status, 401);
  assert.equal((await send('save', 0)).status, 401);
  auth.getSessionUser = async () => ({ role: 'learner' });
  assert.equal((await send('publish', 0)).status, 403);
  assert.equal((await admin.GET(new Request(url))).status, 403);
  auth.getSessionUser = async () => ({ role: 'admin' });
  assert.equal((await send('publish', 0, draft, 'https://example.org')).status, 403);
});

test('Draft isolation, public playback, stale edits, re-publish and hide in temporary PostgreSQL table', {
  skip: !process.env.DATABASE_URL,
}, async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    const sql = fs.readFileSync('database/migrations/2026-12-24-listening-library.sql', 'utf8');
    await client.query(sql.replace('CREATE TABLE IF NOT EXISTS', 'CREATE TEMP TABLE'));
    db.getPool = () => client;
    auth.getSessionUser = async () => ({ role: 'admin' });
    const lesson = async () => (await (await youtube.GET({ nextUrl: new URL(url + '?url=' + videoId) })).json()).lesson;
    assert.equal((await lesson()).captionSource, 'custom');
    assert.equal((await send('save', 0)).status, 200);
    assert.equal((await send('save', 0)).status, 409);
    assert.equal(await publishedLesson(videoId), null);
    assert.deepEqual(await publishedVideos(), []);
    const { item } = await (await admin.GET(new Request(url + '?videoId=' + videoId))).json();
    assert.deepEqual(item.draft, draft);
    assert.equal((await send('publish', 1)).status, 200);
    assert.deepEqual(await publishedVideos(), [{ title: draft.title, videoId, count: 1 }]);
    const live = await lesson();
    assert.equal(live.captionSource, 'library');
    assert.match(live.lines[0].pinyin, /[a-z]/);
    const edit = { ...draft, title: 'Nội dung mới' };
    assert.equal((await send('save', 2, edit)).status, 200);
    assert.equal((await lesson()).title, draft.title);
    assert.equal((await send('hide', 2)).status, 409);
    assert.equal((await send('publish', 3, edit)).status, 200);
    assert.equal((await lesson()).title, edit.title);
    assert.equal((await send('hide', 4)).status, 200);
    assert.equal((await lesson()).captionSource, 'custom');
    assert.deepEqual(await publishedVideos(), []);
  } finally { await client.end(); }
});
