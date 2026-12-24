// Run with node --test scripts/passage-quiz.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const ts = require('typescript');

for (const ext of ['.ts', '.tsx']) {
  require.extensions[ext] = (mod, fileName) => {
    const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
      fileName,
      compilerOptions: {
        esModuleInterop: true,
        jsx: ts.JsxEmit.ReactJSX,
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    });
    mod._compile(outputText, fileName);
  };
}
require.extensions['.css'] = mod => { mod.exports = {}; };

const PassageQuiz = require('../src/components/practice/PassageQuiz').default;
const GrammarDialogues = require('../src/components/practice/GrammarDialogues').default;
const ComprehensiveExercises = require('../src/components/practice/ComprehensiveExercises').default;

test('Listening opens without a preselected video and offers all 52 Boonie Cubs episodes in order', () => {
  const Studio = require('../src/components/practice/YoutubeListeningStudio').default;
  const { YOUTUBE_LISTENING_PRESETS, extractYoutubeVideoId } = require('../src/lib/youtubeListening');
  const render = initialVideoParam => renderToStaticMarkup(React.createElement(Studio, {
    initialVideoParam, classicTracks: [], classicTips: [],
  }));
  const initial = render();
  assert.match(initial, /aria-label="Link video YouTube" value=""/);
  assert.doesNotMatch(initial, /yt-player-mount|yt-main-grid/);
  const ids = YOUTUBE_LISTENING_PRESETS.map(video => video.videoId);
  assert.equal(ids.length, 52);
  assert.equal(new Set(ids).size, 52);
  assert.equal(ids.at(-1), 'zm8yPRCqpFE');
  assert.deepEqual(ids.slice(0, 6), [
    'qrfaldToEag', 'oG5FlfmC7xw', 'rqp1eELd_oo', 'ykzwzys3aW4', 'uD7dggvZkOc', 'emSHWt_mE_Q',
  ]);
  for (const [index, { title, videoId }] of YOUTUBE_LISTENING_PRESETS.entries()) {
    assert.ok(title.startsWith(`《熊熊乐园》第${index + 1}集：`));
    assert.ok(initial.includes(title));
    assert.equal(extractYoutubeVideoId(`https://youtu.be/${videoId}`), videoId);
  }
  const link = 'https://www.youtube.com/watch?v=' + YOUTUBE_LISTENING_PRESETS[0].videoId;
  assert.ok(render(link).includes(`value="${link}"`));
});

test('Boonie Cubs links prefer the video ID over playlist position and start a bare playlist at episode 1', () => {
  const { extractYoutubeVideoId } = require('../src/lib/youtubeListening');
  const list = 'PLxrS3n2SvsMqDFGCiIQAXLtNTxq17Xkvl';
  assert.equal(extractYoutubeVideoId(`https://www.youtube.com/watch?v=emSHWt_mE_Q&list=${list}&index=48`), 'emSHWt_mE_Q');
  assert.equal(extractYoutubeVideoId(`https://www.youtube.com/playlist?list=${list}`), 'qrfaldToEag');
  assert.equal(extractYoutubeVideoId('https://www.youtube.com/playlist?list=other'), null);
  assert.equal(extractYoutubeVideoId(`https://youtu.be/abcdefghijk?list=${list}`), 'abcdefghijk');
});

test('Every Boonie Cubs episode has timed Hanzi, Pinyin and Vietnamese without a network request', async t => {
  const { GET } = require('../src/app/api/listening/youtube/route');
  const { validCachedLesson } = require('../src/lib/youtubeSubtitleCache');
  const { YOUTUBE_LISTENING_PRESETS } = require('../src/lib/youtubeListening');
  const network = t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('Offline');
  });
  for (const { videoId, title } of YOUTUBE_LISTENING_PRESETS) {
    const response = await GET({ nextUrl: new URL('http://localhost/api/listening/youtube?url=' + videoId) });
    assert.equal(response.status, 200, title);
    const { lesson } = await response.json();
    assert.equal(validCachedLesson(videoId, lesson), true, title);
    assert.equal(lesson.videoId, videoId);
    assert.equal(lesson.title, title);
    const dialogue = lesson.lines.slice(lesson.openingWordCount);
    assert.ok(dialogue.length > 100 && dialogue[0].start <= 90 && dialogue.at(-1).end >= 680, title);
    for (const [i, line] of lesson.lines.entries()) {
      const label = title + ' #' + i;
      assert.equal(line.index, i, label);
      assert.ok(line.start >= 0 && line.start < line.end && line.end <= lesson.durationSeconds, label);
      if (i > 0) assert.ok(line.start >= lesson.lines[i - 1].end, label);
      assert.match(line.hanzi, /\p{Script=Han}/u, label);
      assert.match(line.pinyin, /\p{Script=Latin}/u, label);
      assert.match(line.meaningVi, /\p{Script=Latin}/u, label);
      assert.doesNotMatch(line.meaningVi, /\p{Script=Han}/u, label);
      assert.ok(line.tokens.some(token => token.isWord && token.pinyin), label);
    }
  }
  assert.equal(network.mock.callCount(), 0);
});

test('Subtitle cache rejects wrong videos, missing text and malformed entries, and accepts pasted SRT timings', () => {
  const { validCachedLesson } = require('../src/lib/youtubeSubtitleCache');
  const { buildSubtitleLinesFromRaw, parseUserPastedSubtitles } = require('../src/lib/youtubeListening');
  const parsed = parseUserPastedSubtitles('1\n00:00:02,000 --> 00:00:06,400\n你好！');
  assert.deepEqual(parsed, [{ start: 2, end: 6.4, hanzi: '你好！' }]);
  const id = '12345678901';
  const lesson = { videoId: id, title: 'Test', lines: buildSubtitleLinesFromRaw(parsed) };
  assert.ok(validCachedLesson(id, lesson));
  assert.equal(validCachedLesson('12345678902', lesson), false);
  for (const lines of [[], [null], [{ ...lesson.lines[0], hanzi: 'Hello!' }], [{ ...lesson.lines[0], tokens: null }]]) {
    assert.equal(validCachedLesson(id, { ...lesson, lines }), false);
  }
});

test('Tab OCR only sends the subtitle band, saves progress and resumes without duplicate lines', async t => {
  const { scanListeningTab } = require('../src/lib/listeningTabScan');
  const { validCachedLesson } = require('../src/lib/youtubeSubtitleCache');
  const { buildSubtitleLinesFromRaw } = require('../src/lib/youtubeListening');
  const setGlobal = (key, value) => {
    const old = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { value, configurable: true });
    t.after(() => old ? Object.defineProperty(globalThis, key, old) : delete globalThis[key]);
  };
  const videoId = 'abcDEF11223';
  const draws = [];
  let surface = 'monitor', cropped = false, stopped = 0, callback, time = 0, end = false;
  const track = {
    getSettings: () => ({ displaySurface: surface }),
    cropTo: async () => { if (surface === 'browser' && !cropped) throw Error('other tab'); },
    stop: () => { stopped++; }, readyState: 'live',
  };
  const stream = { getVideoTracks: () => [track], getTracks: () => [track] };
  setGlobal('navigator', { mediaDevices: { getDisplayMedia: async options => {
    assert.equal(options.audio, false);
    assert.equal(options.surfaceSwitching, 'exclude');
    return stream;
  } } });
  setGlobal('window', { CropTarget: { fromElement: async el => el }, innerWidth: 1000, innerHeight: 700 });
  const video = { play: async () => {}, videoWidth: 960, videoHeight: 540,
    requestVideoFrameCallback: fn => { callback = fn; } };
  const canvas = { getContext: () => ({ drawImage: (_, ...args) => draws.push(args) }),
    toDataURL: () => 'data:image/jpeg;base64,/9j/image' };
  setGlobal('document', { createElement: tag => tag === 'video' ? video : canvas,
    elementFromPoint: () => mount, addEventListener() {}, removeEventListener() {} });
  const mount = { scrollIntoView() {}, isConnected: true, contains: node => node === mount,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 960, height: 540, right: 960, bottom: 540 }) };
  const seek = [];
  const player = {
    seekTo: at => { time = at; seek.push(at); }, getCurrentTime: () => time,
    getDuration: () => 2.6, playVideo() {}, pauseVideo() {},
    getPlayerState: () => { callback(); time += .2; return end && time > 2.55 ? 0 : 1; },
  };
  const network = t.mock.method(globalThis, 'fetch', async (_, request) => {
    const { frames } = JSON.parse(request.body);
    assert.ok(frames.length <= 8 && frames.every(f => f.image === '/9j/image'));
    return Response.json({ videoId, lines: buildSubtitleLinesFromRaw([{
      start: frames[0].at, end: frames.at(-1).at + .2, hanzi: '你好', meaningVi: 'Xin chào',
    }]) });
  });
  const lesson = { title: 'Test', videoId, lines: [] };
  const run = (input, stop = new AbortController()) => scanListeningTab(mount, player, input,
    new AbortController().signal, stop.signal, partial => {
      if (!end && partial.lines.length) stop.abort();
    });
  await assert.rejects(run(lesson), /chính tab/);
  surface = 'browser';
  await assert.rejects(run(lesson), /chính tab/);
  assert.equal(network.mock.callCount(), 0);
  assert.equal(stopped, 2);
  cropped = true;
  const partial = await run(lesson);
  assert.equal(validCachedLesson(videoId, partial), true);
  assert.equal(validCachedLesson(videoId, { ...partial, tabScanUntil: -1 }), false);
  assert.ok(partial.tabScanUntil > 1);
  end = true;
  const result = await run(partial);
  assert.deepEqual(seek, [0, partial.tabScanUntil]);
  assert.equal(result.tabScanUntil, undefined);
  assert.equal(result.lines.length, 1);
  assert.equal(result.lines[0].meaningVi, 'Xin chào');
  assert.ok(draws.length >= 8);
  for (const args of draws) assert.deepEqual(args, [0, 384, 960, 156, 0, 0, 960, 156]);
  assert.equal(stopped, 4);
  assert.equal(video.srcObject, null);
});

test('OCR filter hides brief misreads without losing original lines, short replies or edits', () => {
  const { filterOcrLines } = require('../src/lib/listeningTabScan');
  const raw = [
    ['早上a妤', .81, 1, 1.5], ['早上好', .97, 1.6, 3], ['人', .75, 4, 4.2],
    ['啊', .98, 5, 5.2], ['我', undefined, 6, 6.2], ['USB接口', .83, 7, 9],
  ].map(([hanzi, confidence, start, end], index) => ({ id: 'line-' + (index+1), index, hanzi, confidence, start, end }));
  const filtered = filterOcrLines(raw);
  assert.deepEqual(filtered.map(line => line.hanzi), ['早上好', '啊', '我', 'USB接口']);
  assert.equal(filtered[0].id, 'line-2');
  assert.equal(filtered[0].index, 0);
  assert.equal(raw[1].index, 1);
  assert.equal(raw.length, 6);
  assert.equal(filterOcrLines([raw[2]]).length, 1);
});

test('OCR distinguishes pinyin copied into the translation from a Vietnamese meaning', () => {
  const { isPhoneticTranslation } = require('../src/lib/listeningTabScan');
  const line = { confidence: .82, pinyin: 'Nǐ hǎo!', meaningVi: 'nihao' };
  assert.equal(isPhoneticTranslation(line), true);
  assert.equal(isPhoneticTranslation({ ...line, meaningVi: 'Xin chào' }), false);
  assert.equal(isPhoneticTranslation({ ...line, confidence: undefined }), false);
});

test('Tab OCR keeps separate repetitions, corrects overlaps and preserves a learner edit on resume', () => {
  const { mergeTabLines } = require('../src/lib/listeningTabScan');
  const { buildSubtitleLinesFromRaw } = require('../src/lib/youtubeListening');
  const lines = buildSubtitleLinesFromRaw([{ start: 1, end: 1.8, hanzi: '你好', meaningVi: 'Chào cậu' }]);
  const checkpoint = lines.slice();
  mergeTabLines(lines, buildSubtitleLinesFromRaw([
    { start: 1.78, end: 2.1, hanzi: '你好', meaningVi: 'Xin chào' },
    { start: 2.08, end: 3, hanzi: '再见' },
    { start: 3.05, end: 3.2, hanzi: '再见', meaningVi: 'Tạm biệt' },
    { start: 5, end: 6, hanzi: '再见', meaningVi: 'Tạm biệt' },
  ]));
  assert.equal(checkpoint[0].end, 1.8);
  assert.deepEqual(lines.map(line => [line.id, line.index, line.start, line.end, line.meaningVi]), [
    ['line-1', 0, 1, 2.08, 'Chào cậu'],
    ['line-2', 1, 2.08, 3.2, 'Tạm biệt'],
    ['line-3', 2, 5, 6, 'Tạm biệt'],
  ]);
});

test('Tab OCR proxy rejects malformed batches before calling the worker and enriches real timed cues', async t => {
  const { POST } = require('../src/app/api/listening/recognize/route');
  const original = process.env.NODE_ENV;
  process.env.NODE_ENV = 'development';
  t.after(() => {
    if (original === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = original;
  });
  const videoId = 'abcDEF11223';
  const frame = { at: 3.2, image: '/9j/AA==' };
  const send = (frames, extra = {}, origin = 'http://localhost') => POST(new Request('http://localhost/api/listening/recognize', {
    method: 'POST', headers: { host: 'localhost', origin, 'Content-Type': 'application/json' },
    body: JSON.stringify({ videoId, frames, ...extra }),
  }));
  const network = t.mock.method(globalThis, 'fetch', async (url, options) => {
    if (String(url).includes('translate.googleapis.com')) return Response.json([[['Xin chào']]]);
    assert.equal(new URL(url).pathname.endsWith('/frames'), true);
    assert.equal(options.headers['X-Listening-Worker'], '1');
    assert.deepEqual(JSON.parse(options.body), { videoId, frames: [frame] });
    return Response.json({ videoId, method: 'ocr', cues: [{ start: 3.2, end: 4, hanzi: '你好', confidence: .97 }] });
  });
  for (const frames of [[], [null], Array(9).fill(frame), [{ ...frame, at: -1 }], [{ ...frame, at: 7201 }],
    [{ ...frame, image: 'data:image/png;base64,AA==' }], [{ ...frame, image: '/9j/' + 'a'.repeat(240000) }]]) {
    assert.equal((await send(frames)).status, 400);
  }
  assert.equal((await send([frame], { jobId: 'a'.repeat(32) })).status, 400);
  assert.equal((await send([frame], {}, 'https://other.example')).status, 403);
  assert.equal(network.mock.callCount(), 0);
  const result = await (await send([frame])).json();
  assert.equal(result.lines.length, 1);
  assert.equal(result.lines[0].start, 3.2);
  assert.ok(result.lines[0].pinyin);
  assert.ok(result.lines[0].meaningVi);
  assert.equal(result.lines[0].confidence, .97);
});

test('Recognition paginates by the received line count and only completes with the full transcript', async t => {
  const { recognizeVideo } = require('../src/lib/listeningRecognition');
  const { buildSubtitleLinesFromRaw } = require('../src/lib/youtubeListening');
  const { validCachedLesson } = require('../src/lib/youtubeSubtitleCache');
  const videoId = 'abcDEF11223';
  const lines = buildSubtitleLinesFromRaw([
    { start: 1, end: 2, hanzi: '你好', meaningVi: 'Xin chào' },
    { start: 3, end: 4, hanzi: '再见', meaningVi: 'Tạm biệt' },
  ]);
  const offsets = [];
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    const { jobId, offset } = JSON.parse(options.body);
    if (!jobId) return Response.json({ id: 'job' });
    offsets.push(offset);
    return Response.json({ videoId, method: 'ocr', stage: 'done', lines: [lines[offset]], count: 2, duration: 5 });
  });
  const partials = [];
  const result = await recognizeVideo({ videoId, title: 'Test' }, new AbortController().signal, false,
    (_, partial) => { if (partial) partials.push(partial.lines.length); });
  assert.deepEqual(offsets, [0, 1]);
  assert.deepEqual(partials, [1]);
  assert.equal(result.lines.length, 2);
  assert.equal(result.captionSource, 'ocr');
  assert.equal(validCachedLesson(videoId, result), true);
});

test('Recognition rejects worker responses for a different video and ignores cancelled requests', async t => {
  const { recognizeVideo } = require('../src/lib/listeningRecognition');
  const controller = new AbortController();
  const fake = t.mock.method(globalThis, 'fetch', async (_, options) => JSON.parse(options.body).jobId
    ? Response.json({ videoId: 'another', lines: [] }) : Response.json({ id: 'job' }));
  const start = () => recognizeVideo({ videoId: 'abcDEF11223' }, controller.signal, false, () => {});
  await assert.rejects(start());
  fake.mock.mockImplementation(async () => {
    controller.abort();
    return Response.json({ id: 'job' });
  });
  await assert.rejects(start(), { name: 'AbortError' });
});

test('Long YouTube captions retain every line before browser caching', async t => {
  const { GET } = require('../src/app/api/listening/youtube/route');
  const tracks = ['zh', 'vi'].map(languageCode => ({ languageCode, baseUrl: 'https://example.org/' + languageCode }));
  t.mock.method(globalThis, 'fetch', async url => {
    if (url.includes('/youtubei/v1/player')) {
      return Response.json({ captions: { playerCaptionsTracklistRenderer: { captionTracks: tracks } } });
    }
    if (url.startsWith('https://example.org/')) {
      const text = url.endsWith('/zh') ? '你好' : 'Xin chào';
      return new Response(Array.from({ length: 300 }, (_, i) => `<text start="${i}" dur="1">${text}</text>`).join(''));
    }
    return new Response('', { status: 404 });
  });
  const result = await GET({ nextUrl: new URL('http://localhost/api/listening/youtube?url=longtest123') });
  const { lesson } = await result.json();
  assert.equal(lesson.lines.length, 300);
  assert.equal(lesson.lines.at(-1).meaningVi, 'Xin chào');
});

test('Listening tries the other Chinese tracks when the preferred one is empty', async t => {
  const { GET } = require('../src/app/api/listening/youtube/route');
  const tracks = [
    { languageCode: 'zh-Hans', baseUrl: 'https://www.youtube.com/api/timedtext?v=multiTest01&lang=zh-Hans' },
    { languageCode: 'cmn-Hans', kind: 'asr', baseUrl: 'https://example.org/mandarin' },
  ];
  t.mock.method(globalThis, 'fetch', async url => {
    if (url.includes('/youtubei/v1/player')) {
      return Response.json({ captions: { playerCaptionsTracklistRenderer: { captionTracks: tracks } } });
    }
    if (url.includes('mandarin')) return new Response('WEBVTT\n\n00:00:01.000 --> 00:00:07.100\n你好');
    return new Response('');
  });
  const res = await GET({ nextUrl: new URL('http://localhost/api/listening/youtube?url=multiTest01') });
  const { lesson } = await res.json();
  assert.equal(lesson.captionLanguage, 'cmn-Hans');
  assert.equal(lesson.lines[0].end, 7.1);
});

test('Listening recovers a track from the watch page and retries empty caption data in JSON3', async t => {
  const { GET } = require('../src/app/api/listening/youtube/route');
  const videoId = 'watchTest01';
  const tracks = [{ languageCode: 'zh', baseUrl: 'https://www.youtube.com/api/timedtext?v=' + videoId }];
  const player = { videoDetails: { videoId, title: 'Watch' }, captions: { playerCaptionsTracklistRenderer: { captionTracks: tracks } } };
  t.mock.method(globalThis, 'fetch', async url => {
    if (url.includes('/watch?')) return new Response('<script>var ytInitialPlayerResponse = ' + JSON.stringify(player) + '; more();</script>');
    if (url.includes('fmt=json3')) return Response.json({ events: [{ tStartMs: 2500, segs: [{ utf8: '你好' }] }] });
    return new Response('');
  });
  const res = await GET({ nextUrl: new URL('http://localhost/api/listening/youtube?url=' + videoId) });
  const { lesson } = await res.json();
  assert.equal(lesson.title, 'Watch');
  assert.equal(lesson.lines[0].start, 2.5);
  assert.equal(lesson.lines[0].hanzi, '你好');
});

test('YouTube listening selects the Chinese CC language and requires Hanzi for a transcript', async t => {
  const { GET, POST } = require('../src/app/api/listening/youtube/route');
  const { hasChineseSubtitles } = require('../src/lib/youtubeListening');
  const getVideo = id => GET({ nextUrl: new URL('http://localhost/api/listening/youtube?url=' + id) });
  const tracks = [{ languageCode: 'en', baseUrl: 'https://example.org/en' }];
  t.mock.method(globalThis, 'fetch', async url => {
    if (url.includes('/youtubei/v1/player')) {
      return Response.json({
        videoDetails: { title: 'Listening' },
        captions: { playerCaptionsTracklistRenderer: { captionTracks: tracks } },
      });
    }
    if (url === 'https://example.org/zh') {
      return new Response('<text start="1" dur="2">你好</text>');
    }
    return new Response('', { status: 404 });
  });

  const missing = await getVideo('abcdefghijk');
  assert.equal(missing.status, 422);
  assert.equal((await missing.json()).code, 'NO_CHINESE_CAPTIONS');
  assert.equal(hasChineseSubtitles({ lines: [] }), false);
  assert.equal(hasChineseSubtitles({ lines: [{ hanzi: 'hello' }] }), false);

  tracks.push({ languageCode: 'zh-Hant', baseUrl: 'https://example.org/zh' });
  const { lesson } = await (await getVideo('lmnopqrstuv')).json();
  assert.equal(lesson.captionLanguage, 'zh-Hant');
  assert.equal(hasChineseSubtitles(lesson), true);

  const paste = rawSubtitles => POST(new Request('http://localhost/api/listening/youtube', {
    method: 'POST',
    body: JSON.stringify({ url: 'abcdefghijk', title: 'Listening', rawSubtitles }),
  }));
  assert.equal((await paste('Hello')).status, 400);
  const custom = await (await paste('你好！')).json();
  assert.equal(hasChineseSubtitles(custom.lesson), true);
});

test('Slide 7 covers each textbook word bank and picture in print order', () => {
  const pages = {
    2: [[8,8], [17,17], [26,26], [35,36], [44,44], [53,53], [62,63], [71,71],
      [81,81], [91,92], [100,100], [109,110], [119,120], [128,129], [137,138]],
    3: [[8,9], [17,18], [25,26], [36,37], [44,46], [53,54], [64,65], [74,75], [82,83],
      [93,94], [102,103], [111,112], [122,123], [131,132], [140,141], [151,153], [161,162], [170,171]],
  };
  let questions = 0, photos = 0, gaps = 0;
  for (const level of [2, 3]) {
    const lessons = require(`../src/data/hsk${level}Comprehensive`)[`hsk${level}Comprehensive`];
    assert.equal(Object.keys(lessons).length, pages[level].length);
    for (const [i, [start, end]] of pages[level].entries()) {
      const lesson = i + 1, id = `HSK${level} L${lesson}`;
      const data = lessons[lesson];
      assert.equal(data.startPage, start, id);
      assert.equal(data.banks.length, level === 2 ? 1 : 2, id);
      assert.equal(data.pictures.length, level === 2 ? 4 : 3, id);
      assert.equal(data.pictures.at(-1).crop[0], end, id);
      const attempts = { pictures: { fields: {}, checked: true } };
      for (const [bank, { words, rows }] of data.banks.entries()) {
        assert.equal(new Set(words).size, 5, id);
        assert.equal(rows.length, 5, id);
        assert.deepEqual(rows.map(q => q.answer).sort(), [...words].sort(), id);
        const fields = {};
        for (const [j, row] of rows.entries()) {
          assert.equal(row.text.split('_').length, 2, id);
          fields[j] = row.answer;
          questions++;
        }
        attempts[bank] = { fields, checked: true };
      }
      for (const [row, { crop, alt, text, samples }] of data.pictures.entries()) {
        const [p, x, y, w, h] = crop;
        assert.ok(p >= start && p <= end && x >= 0 && y >= 0 && w > 0 && h > 0 && x+w <= 1240 && y+h <= 1752, id);
        const jpg = `public/lessons/hsk${level}-lesson${lesson}/page-${String(p).padStart(3, '0')}.jpg`;
        assert.ok(fs.existsSync(jpg), jpg);
        assert.ok(alt && text.includes('_') && samples.length, id);
        if (level === 3) assert.match(text, /^A：.+\nB：/, id);
        for (const variant of samples) {
          assert.equal(variant.length, text.split('_').length - 1, id);
          assert.ok(variant.every(group => group.length && group.every(value => value.trim())), id);
        }
        samples[0].forEach(([sample], slot) => {
          attempts.pictures.fields[`${row}-${slot}`] = ' ' + sample + '。';
          gaps++;
        });
        photos++;
      }
      const render = (state) => renderToStaticMarkup(React.createElement(ComprehensiveExercises, {
        level, lesson, data, attempts: state, showMeaning: true,
      }));
      const initial = render({});
      assert.equal(initial.match(/<select/g).length, data.banks.length * 5, id);
      assert.equal(initial.match(/role="img"/g).length, data.pictures.length, id);
      assert.equal(initial.match(/<input/g).length, Object.keys(attempts.pictures.fields).length, id);
      assert.doesNotMatch(initial, /data-match|Khớp mẫu|Chưa đúng|Gợi ý đáp án|Comprehensive Exercises/, id);
      const graded = render(attempts);
      assert.equal(graded.match(/Đúng 5\/5/g).length, data.banks.length, id);
      assert.ok(graded.includes(`Khớp mẫu ${data.pictures.length}/${data.pictures.length}`), id);
      attempts[0].fields[0] = attempts[0].fields[1];
      attempts.pictures.fields['0-0'] = '错错错';
      const retry = render(attempts);
      assert.match(retry, /Đúng 4\/5/, id);
      assert.match(retry, /Chưa khớp mẫu/, id);
    }
  }
  assert.deepEqual([questions, photos, gaps], [255, 114, 259]);
});

test('Complete the dialogues follows the HSK2–4 textbook pages and keeps answers private', () => {
  const pages = {
    2: [[3,5,6], [12,14,16], [21,23,25], [31,33,34], [39,41,43], [48,50,52], [58,60,61],
      [66,68,70], [75,77,79], [86,88,90], [95,97,99], [104,106,108], [114,116,118], [123,125,127], [132,134,136]],
    3: [[,5], [,,15], [,,24], [], [,42], [], [,61,,64], [,,72], [,80], [], [97,,100,102], [],
      [117,,121], [126,128,129], [,137], [,,150,151], [,158,,161], [,,169]],
    4: [[3,5], [14,16], [25,27], [37,39], [49,51], [61,63], [73,75], [85,87], [97,99], [109,111],
      [3,5], [15,17], [28,30], [40,42], [52,54], [64,66], [76,78], [88,91], [101,103], [114,116]],
  };
  let exercises = 0, gaps = 0;
  for (const level of [2, 3, 4]) {
    for (const [i, expected] of pages[level].entries()) {
      const lesson = i + 1;
      const points = level === 4
        ? require(`../src/data/hsk4/${lesson}.json`).sections.map((section, index) => [index + 1, section.grammar])
        : require(`../src/data/hsk${level}Lesson${lesson}Data.ts`)[`HSK${level}_LESSON_${lesson}_BUNDLE`]
          .textSlides.map(slide => [slide.textNumber, slide.grammarPoints?.[0]]);
      for (const [number, point] of points) {
        const page = expected[number - 1];
        const practice = point?.dialoguePractice;
        const id = `HSK${level} L${lesson} T${number}`;
        assert.equal(Boolean(practice), Boolean(page), id);
        if (!practice) continue;
        assert.equal(parseInt(practice.page, 10), page, id);
        assert.equal(practice.items.length, 3, id);
        assert.doesNotMatch(point.extraNoteZh || '', /完成对话|回答例/, id);
        const fields = {};
        for (const [row, { turns, accepted }] of practice.items.entries()) {
          assert.ok(turns.length >= 2 && accepted.length > 0, id);
          let count = 0;
          for (const { zh, pinyin, vi } of turns) {
            const blanks = zh.split('_').length - 1;
            assert.ok(zh && pinyin && vi, id);
            assert.equal(pinyin.split('___').length - 1, blanks, id);
            assert.equal(vi.split('___').length - 1, blanks, id);
            count += blanks;
          }
          assert.equal(count, accepted.length, id);
          accepted.forEach((list, slot) => {
            assert.ok(list.length && list.every(value => value.trim()), id);
            fields[`${row}-${slot}`] = ' ' + list[0] + '。';
          });
        }
        const render = (attempt, show = true) => renderToStaticMarkup(React.createElement(GrammarDialogues, {
          practice, attempt, showPinyin: show, showMeaning: show,
        }));
        const initial = render();
        const count = Object.keys(fields).length;
        assert.equal(initial.match(/<input/g)?.length, count, id);
        assert.equal(initial.match(/value=""/g)?.length, count, id);
        assert.match(initial, /Hoàn thành hội thoại/, id);
        assert.doesNotMatch(initial, /Complete the dialogues/, id);
        assert.doesNotMatch(initial, /data-match=|Gợi ý đáp án|Khớp mẫu/, id);
        assert.doesNotMatch(render(undefined, false), /tb-ex-py|tb-ex-vi/, id);
        const graded = render({ fields, checked: true });
        assert.match(graded, /Khớp mẫu 3\/3 hội thoại/, id);
        const missed = render({ fields: { ...fields, '0-0': '错错错' }, checked: true });
        assert.match(missed, /Khớp mẫu 2\/3 hội thoại/, id);
        assert.doesNotMatch(missed, /Gợi ý đáp án|Đáp án đúng/, id);
        exercises++;
        gaps += count;
      }
    }
  }
  assert.deepEqual([exercises, gaps], [107, 354]);
});

test('HSK1 follow-up answers and tone keys are separate from visible instructions', () => {
  const { getHsk1WorkbookFullLesson } = require('../src/data/hsk1WorkbookFullCatalog.ts');
  for (let lesson = 4; lesson <= 15; lesson++) {
    const data = require(`../src/data/hsk1Lesson${lesson}Data.ts`);
    for (const slide of data[`HSK1_L${lesson}_TEXT_SLIDES`]) {
      for (const activity of slide.activities.filter(a => a.zh.includes('根据课文内容回答问题'))) {
        assert.equal(activity.suggestedAnswers.length, 2);
        assert.doesNotMatch(activity.vi, /\?\s*\((?!\d+\))/);
        for (const answer of activity.suggestedAnswers) {
          assert.ok(answer.trim() && !activity.vi.includes(answer));
        }
      }
    }
    for (const block of getHsk1WorkbookFullLesson(lesson).classroomBlocks) {
      if (block.tableHeaders?.[1].includes('Đáp án')) assert.ok(block.answerColumn, block.id);
    }
  }
});

test('HSK1 retains textbook choices without hints or explanations', () => {
  const { HSK1_TEXTBOOK_EXTRAS } = require('../src/data/hsk1TextbookExtras');
  const { ListeningCheckWidget } = require('../src/components/practice/Hsk1TextbookInteractiveBlocks');
  let count = 0;
  for (const [lesson, { listeningChecks }] of Object.entries(HSK1_TEXTBOOK_EXTRAS)) {
    for (const check of listeningChecks ?? []) {
      const initial = renderToStaticMarkup(React.createElement(ListeningCheckWidget, {
        check, lessonNumber: Number(lesson), showPinyin: true, showMeaning: true,
      }));
      assert.doesNotMatch(initial, /Gợi ý đáp án|aria-expanded=/);
      for (const q of check.questions) {
        assert.ok(initial.includes(q.promptZh));
        assert.ok(!initial.includes(q.explanationVi));
        for (const { key } of q.options) assert.ok(initial.includes('tb-ex-opt-key">' + key + '</span>'));
        count++;
      }
    }
  }
  assert.ok(count > 0);
});

for (const level of [2, 3]) {
  test(`HSK${level} presents two A/B/C listening questions per passage and grades only on submit`, () => {
    for (let lesson = 1; lesson <= (level === 2 ? 15 : 18); lesson++) {
      const data = require(`../src/data/hsk${level}Lesson${lesson}Data.ts`);
      const bundle = data[`HSK${level}_LESSON_${lesson}_BUNDLE`];
      assert.equal(bundle.textSlides.length, 4);
      for (const { textNumber, activities, isNarrative, audioTrackLabel } of bundle.textSlides) {
        const id = `HSK${level} lesson ${lesson} passage ${textNumber}`;
        const { listening, reading, discussion } = activities;
        assert.equal(listening.length, 2, id);
        assert.ok(reading.length || discussion?.zh, id);
        const questions = [...listening, ...reading];
        for (const { prompt, pinyin, vi, options, answer } of questions) {
          assert.ok(prompt && pinyin && vi && options[answer], id);
          assert.equal(new Set(options.map(([zh]) => zh.trim())).size, options.length, id);
          assert.ok(options.every(([zh, py]) => zh.trim() && py.trim()), id);
          assert.doesNotMatch(prompt + vi, /[√×→]|Đáp án|[（(][ABC][.:\s]/i, id);
        }
        for (const q of listening) {
          assert.equal(q.options.length, 3, id);
          assert.ok(q.prompt.includes('（ ）') && q.pinyin.includes('( )') && q.vi.includes('( )'), id);
        }

        const render = (answers, showMeaning = true, showPinyin = true) => renderToStaticMarkup(
          React.createElement(PassageQuiz, {
            activities, narrative: isNarrative, audioTrackLabel, onPlay() {}, answers, showMeaning, showPinyin,
          }),
        );
        const initial = render({});
        assert.equal(initial.match(/tb-listening-q-card/g)?.length, questions.length, id);
        assert.doesNotMatch(initial, /Gợi ý đáp án|aria-expanded=/, id);
        assert.doesNotMatch(initial, /is-correct|is-wrong|Chính xác!|Chưa đúng/, id);
        const audio = initial.split('</section>')[0];
        assert.ok(audio.includes(audioTrackLabel + '.mp3'), id);
        assert.match(audio, /听两遍(课文|对话)，选择正确答案。/, id);
        assert.equal(audio.match(/tb-ex-choice-btn/g)?.length, 6, id);
        assert.equal(audio.match(/tb-ex-opt-py/g)?.length, 6, id);
        assert.equal(audio.match(/tb-ex-py/g)?.length, 2, id);
        for (const key of 'ABC') {
          assert.equal(audio.split('tb-ex-opt-key">' + key + '</span>').length, 3, id);
        }
        assert.ok(initial.includes(listening[0].vi), id);
        assert.ok(!render({}, false).includes(listening[0].vi), id);
        assert.doesNotMatch(render({}, true, false), /tb-ex-opt-py|tb-ex-py/, id);
        const selected = { 0: listening[0].answer, 1: (listening[1].answer + 1) % 3 };
        const picked = render({ listening: { selected, submitted: false } });
        assert.equal(picked.match(/aria-pressed="true"/g)?.length, 2, id);
        assert.doesNotMatch(picked, /is-correct|is-wrong|Đúng \d|Chính xác!|Chưa đúng/, id);
        const graded = render({ listening: { selected, submitted: true } });
        assert.match(graded, /Đúng 1\/2 câu/, id);
        assert.match(graded, /Chính xác!/, id);
        assert.match(graded, /Chưa đúng/, id);
        assert.match(graded, /Làm lại/, id);
        assert.doesNotMatch(graded, /Đáp án là|Gợi ý đáp án|aria-expanded=/, id);
        assert.equal(graded.match(/is-picked is-correct/g)?.length, 1, id);
        assert.equal(graded.match(/is-picked is-wrong/g)?.length, 1, id);
      }
    }
  });
}

test('HSK quizzes mark a wrong choice without revealing the key', () => {
  const QuizQuestion = require('../src/components/practice/QuizQuestion').default;
  const wrong = renderToStaticMarkup(React.createElement(QuizQuestion, {
    index: 0, question: { prompt: '我想喝（ ）。', options: ['水', '书'], answer: 0 },
    selected: 1, showCorrectAnswer: false,
  }));
  assert.match(wrong, /Chưa đúng/);
  assert.doesNotMatch(wrong, /Gợi ý đáp án|Đáp án là|is-correct/);
});

test('HSK4 grammar and picture exercises do not offer sample answers', () => {
  const { Comprehensive } = require('../src/components/practice/Hsk4Exercises');
  const Practice = require('../src/components/practice/Hsk4GrammarPractice').default;
  const { hsk4LessonNumbers } = require('../src/data/hsk4Catalog');
  for (const number of hsk4LessonNumbers) {
    const lesson = require(`../src/data/hsk4/${number}.json`);
    const markup = renderToStaticMarkup(React.createElement(Comprehensive, { lesson }));
    assert.doesNotMatch(markup, /Gợi ý đáp án|Xem câu tham khảo/);
    assert.equal(markup.match(/<textarea/g)?.length, lesson.comprehensive.pictures.length);
    for (const { grammar } of lesson.sections) {
      const retry = renderToStaticMarkup(React.createElement(Practice, {
        grammar, meaning: true, attempt: { order: [], checked: true },
      }));
      assert.match(retry, /Thứ tự chưa khớp/);
      assert.doesNotMatch(retry, /Gợi ý đáp án|Xem câu mẫu/);
    }
  }
});
