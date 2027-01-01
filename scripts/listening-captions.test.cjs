const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  mod._compile(outputText, fileName);
};
const db = require('../src/lib/db');
db.getPool = () => null;
const { mergeCaptionFragments } = require('../src/lib/captionSentences');
const { nextTranslationBatch, applyMeanings, canAutoTranslate } = require('../src/lib/subtitleTranslation');
const { buildSubtitleLinesFromRaw } = require('../src/lib/youtubeListening');
const { allowRequest } = require('../src/lib/requestLimit');
const youtube = require('../src/app/api/listening/youtube/route');
const url = 'http://localhost/api/listening/youtube';
const get = (id, extra = '') => youtube.GET({ headers: new Headers(), nextUrl: new URL(`${url}?url=${id}${extra}`) });
const translate = (id, translateLines) => youtube.POST(new Request(url, {
  method: 'POST', body: JSON.stringify({ url: id, translateLines }) }));
const cue = (start, end, hanzi, meaningVi = '') => ({ start, end, hanzi, meaningVi });

// Fake YouTube with one Chinese track, and Google Translate answering line by line.
function fakeNetwork(t, state) {
  const calls = { player: 0, google: 0 };
  t.mock.method(globalThis, 'fetch', async input => {
    const target = String(input);
    if (target.includes('/youtubei/v1/player')) {
      calls.player += 1;
      if (state.offline) throw Error('offline');
      return Response.json({ videoDetails: { title: 'CC' }, playabilityStatus: { status: 'OK' },
        captions: { playerCaptionsTracklistRenderer: { captionTracks: state.noTrack ? [] : [
          { languageCode: 'zh', baseUrl: 'https://example.org/zh' }] } } });
    }
    if (target === 'https://example.org/zh') return new Response(state.text);
    if (target.includes('translate.googleapis.com')) {
      calls.google += 1;
      const lines = new URL(target).searchParams.get('q').split('\n');
      return Response.json([[[lines.map((_, i) => 'Nghĩa ' + i).join('\n')]]]);
    }
    return new Response('', { status: 404 });
  });
  return calls;
}

test('Fragments join only inside a sentence of a punctuated transcript', () => {
  assert.deepEqual(mergeCaptionFragments([
    cue(0, 1, '今天', 'Hôm nay'), cue(1, 2, '我们去学校。', 'chúng ta đến trường.'), cue(2, 3, '好。', 'Được.'),
  ]), [cue(0, 2, '今天我们去学校。', 'Hôm nay chúng ta đến trường.'), cue(2, 3, '好。', 'Được.')]);
  const separate = [
    [cue(0, 1, '你好'), cue(1, 2, '你叫什么'), cue(2, 3, '好吗？')],          // no full stops in this track
    [cue(0, 1, '今天'), cue(2, 3, '很好。')],                                  // silence
    [cue(0, 4, '今天'), cue(4, 8, '很好。')],                                  // too long
    [cue(0, 1, '今天'), cue(1, 2, '小明：很好。')],                            // another speaker
  ];
  for (const cues of separate) assert.deepEqual(mergeCaptionFragments(cues), cues);
  assert.equal(mergeCaptionFragments([cue(0, 1, '今天', 'Hôm nay'), cue(1, 2, '很好。')])[0].meaningVi, '');
});

test('Captions return before translation and are reused without contacting YouTube again', async t => {
  const calls = fakeNetwork(t, { text: '<text start="1" dur="2">你好</text><text start="4" dur="2">再见</text>' });
  const { lesson } = await (await get('captionId01')).json();
  assert.deepEqual(lesson.lines.map(line => line.meaningVi), ['', '']);
  assert.ok(lesson.lines[0].pinyin);
  assert.equal(calls.google, 0);
  const players = calls.player;

  const result = await (await translate('captionId01', ['再见', '自己写的'])).json();
  assert.deepEqual(result.meanings, ['Nghĩa 0', 'Nghĩa 1']);
  const again = await (await get('captionId01')).json();
  assert.deepEqual(again.lesson.lines.map(line => line.meaningVi), ['', 'Nghĩa 0']);
  assert.equal(calls.player, players);
  await translate('captionId01', ['再见']);
  assert.equal(calls.google, 1);
  assert.ok(await get('captionId01', '&refresh=1'));
  assert.ok(calls.player > players);
});

test('Concurrent learners share one caption download', async t => {
  const calls = fakeNetwork(t, { text: '<text start="1" dur="2">你好</text>' });
  const results = await Promise.all([get('captionId02'), get('captionId02'), get('captionId02')]);
  assert.ok(results.every(res => res.status === 200));
  assert.equal(calls.player, 1);
});

test('Missing, empty and unreachable captions have different codes', async t => {
  const state = { noTrack: true, text: '' };
  fakeNetwork(t, state);
  const check = async (id, status, code) => {
    const res = await get(id);
    const data = await res.json();
    assert.deepEqual([res.status, data.code, data.videoMeta.videoId], [status, code, id]);
  };
  await check('captionId03', 422, 'NO_CHINESE_CAPTIONS');
  state.noTrack = false;
  await check('captionId03', 422, 'CAPTION_EMPTY');
  state.offline = true;
  await check('captionId03', 503, 'YOUTUBE_UNAVAILABLE');
});

test('Database cache stores only public lines, survives errors and serves stale captions when YouTube fails', async t => {
  const queries = [];
  let row = { videoId: 'captionId04', title: 'DB', channelTitle: '', durationSeconds: 9, captionLanguage: 'zh',
    cues: [cue(1, 2, '你好'), cue(3, 4, '再见')], meanings: { 你好: 'Xin chào' }, stale: true };
  db.getPool = () => ({ query: async (sql, values) => {
    queries.push([sql, values]);
    if (!row) throw Error('missing table');
    return { rows: sql.includes('FROM phu_de_youtube') ? [row] : [] };
  } });
  t.after(() => { db.getPool = () => null; });
  fakeNetwork(t, { offline: true });
  const { lesson } = await (await get('captionId04')).json();
  assert.deepEqual(lesson.lines.map(line => line.meaningVi), ['Xin chào', '']);
  assert.equal((await get('captionId04', '&refresh=1')).status, 503);
  await translate('captionId04', ['再见', '自己写的']);
  const saved = queries.find(([sql]) => sql.startsWith('UPDATE phu_de_youtube'));
  assert.deepEqual(JSON.parse(saved[1][1]), { 再见: 'Nghĩa 0' });
  row = null;
  assert.equal((await get('captionId05')).status, 503);
});

test('Translation starts at the active line and never overwrites edits or private subtitles', () => {
  const lines = buildSubtitleLinesFromRaw(Array.from({ length: 30 }, (_, i) => cue(i, i + 1, '你好')));
  const batch = nextTranslationBatch(lines, 25, new Set(['line-26']));
  assert.deepEqual(batch.slice(0, 5).map(line => line.index), [26, 27, 28, 29, 0]);
  assert.equal(batch.length, 20);
  const edited = { captionSource: 'youtube-cc', lines: lines.map(line => line.index === 26 ? { ...line, hanzi: '再见' }
    : line.index === 27 ? { ...line, meaningVi: 'Của tôi' } : line) };
  const next = applyMeanings(edited, batch, batch.map(() => 'Máy dịch'));
  assert.deepEqual(next.lines.slice(26, 29).map(line => line.meaningVi), ['', 'Của tôi', 'Máy dịch']);
  assert.equal(canAutoTranslate(edited), true);
  assert.equal(canAutoTranslate({ captionSource: 'custom' }), false);
});

test('Request limit is per address and resets each minute', () => {
  const from = ip => new Headers({ 'x-forwarded-for': ip });
  assert.deepEqual([0, 1, 2].map(() => allowRequest(from('1.1.1.1'), 'demo', 2, 0)), [true, true, false]);
  assert.equal(allowRequest(from('2.2.2.2'), 'demo', 2, 0), true);
  assert.equal(allowRequest(from('1.1.1.1'), 'demo', 2, 60_000), true);
});
