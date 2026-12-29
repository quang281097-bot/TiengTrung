// How the city feels to play: one task at a time, short conversations and paths that can be walked.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const compile = extra => (mod, file) => mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true, ...extra },
}).outputText, file);
require.extensions['.ts'] = compile({});
require.extensions['.tsx'] = compile({ jsx: ts.JsxEmit.ReactJSX });
require.extensions['.css'] = mod => { mod.exports = {}; };

const root = '../src/app/game/thanh-pho-dodo/';
const { createElement } = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { startJourneyCity, playCity, resumeCity } = require(root + 'cityGame');
const { restore } = require(root + '../life/learning');
const { journeyLevels } = require(root + '../life/model');
const { location } = require(root + 'cityLife');
const { journeyMissions, nextMission50 } = require(root + 'missions50');
const { missionStep } = require(root + 'careerCalls');
const { fieldBlock } = require(root + 'missionField');
const { EAST_SITE_IDS, NEW_MAP_H, NEW_MAP_W, PRIMARY_SITE_IDS, SITE_ANCHORS, sidewalks, spawnFor } = require(root + 'newCityLayout');

// Escape the way React does, so sentences with quotation marks still match.
const shown = text => renderToStaticMarkup(createElement('i', null, text)).slice(3, -4);
const render = (component, props) => renderToStaticMarkup(createElement(component, props));
const words = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

test('WASD and shortcuts work while a Vietnamese typing tool is on', () => {
  const { pressedKey } = require(root + '../pressedKey');
  for (const [event, key] of [
    [{ key: 'd', code: 'KeyD' }, 'd'], [{ key: 'W', code: 'KeyW' }, 'w'],
    [{ key: 'Process', code: 'KeyD' }, 'd'], [{ key: 'đ', code: 'KeyD' }, 'd'], [{ key: 'Unidentified', code: 'KeyS' }, 's'],
    [{ key: 'Process', code: 'Digit2' }, '2'], [{ key: 'Dead', code: 'KeyE' }, 'e'],
    // The letter on the key wins on other keyboard layouts.
    [{ key: 'z', code: 'KeyW' }, 'z'], [{ key: 'ArrowLeft', code: 'ArrowLeft' }, 'arrowleft'],
    [{ key: 'Enter', code: 'Enter' }, 'enter'], [{ key: 'Process', code: 'Enter' }, 'process'], [{ key: 'e' }, 'e'],
  ]) assert.equal(pressedKey(event), key, JSON.stringify(event));
});

test('The menu has one clear way in, one small free-play button and nothing else to choose', () => {
  const { CityMenu } = require(root + 'CityMenu');
  const g = startJourneyCity();
  const menu = game => {
    const html = render(CityMenu, { game, sync: { status: 'guest' }, muted: true, winter: false });
    return html.slice(html.indexOf('<section'), html.indexOf('</section>'));
  };
  const buttons = html => [...html.matchAll(/<button[^>]*>(.*?)<\/button>/gs)].map(m => words(m[1]));
  assert.deepEqual(buttons(menu(g)), ['Chơi Bà Lâm đang đợi bạn ngoài phố', 'Chơi tự do']);
  // Later mornings still begin at home with breakfast.
  const later = { ...g, dodoMissions50: { version: 2, completed: [1, 2, 3, 4, 5], path: 'cafe' } };
  assert.deepEqual(buttons(menu(later)), ['Chơi Bắt đầu ngày mới', 'Chơi tự do']);
  assert.deepEqual(buttons(menu({ ...later, time: 700 })), ['Chơi Ra phố', 'Chơi tự do']);
  // An early mission waits on the street, apart from housework already begun.
  const chores = { ...g, dodoMissions50: { version: 2, completed: [1], active: { id: 2, step: 0, wrong: 0 } } };
  assert.match(buttons(menu(chores))[0], /Tiếp tục · Nhà/);
  assert.match(buttons(menu({ ...chores, dodoMissions50: { version: 2, completed: [1] } }))[0], /Ra phố/);
});

test('Meeting someone shows the speaker, the question and the answers, for every career', () => {
  const { MissionTalk, MissionTracker, missionHost, missionNow } = require(root + 'MissionTalk');
  const talk = (g, m, spot = s => location(s.at ?? m.at).point) => render(MissionTalk, { g, mission: m, spot, muted: true });
  for (const path of ['cafe', 'market', 'fashion', 'farm']) {
    const g = startJourneyCity();
    g.xp = 60000;
    g.dodoMissions50.path = path;
    for (const m of journeyMissions(g)) {
      g.dodoMissions50.active = undefined;
      const idle = words(render(MissionTracker, { g }));
      assert.ok(idle.includes('Nhiệm vụ ' + m.id + ' · ' + m.title), idle);
      for (const [index] of m.steps.entries()) {
        const step = missionStep(m, index, g.day, g.dodoMissions50.meal);
        g.dodoMissions50.active = { id: m.id, step: index, wrong: 0 };
        const label = path + ' ' + m.id + '/' + (index + 1) + ' ' + step.task;
        const html = talk(g, m), text = words(html);
        assert.doesNotMatch(text, /undefined|NaN|\[object/, label);
        assert.ok(missionHost(m, step), label);
        // Progress, rewards and the list of missions stay in the journey board.
        assert.doesNotMatch(text, /XP|¥\d+ ·|Nhiệm vụ \d|HSK|Bước \d/, label);
        // Seen from the street, the task fits one short line.
        const line = words(render(MissionTracker, { g }));
        assert.ok(line.length <= 150 && !/undefined|NaN/.test(line), line);
        // Out of reach there is nothing to read or to answer yet.
        assert.ok(!talk(g, m, () => undefined).includes('data-choice'), label);
        if (step.mode === 'check') {
          const { reason, inside } = missionNow(g, m);
          assert.equal(reason, fieldBlock(g, step), label);
          if (reason) assert.match(html, /data-game-submit/, label);
          if (inside) assert.match(text, /Vào |Mở quầy/, label);
          continue;
        }
        const calls = !!step.call;
        assert.ok(calls || html.includes(shown(step.line.text)), label);
        assert.match(text, /Pinyin Nghĩa/, label);
        // Some answers are the meaning itself. Otherwise it waits for its button.
        assert.ok(step.answers.includes(step.line.vi) || !text.includes(step.line.vi), 'meaning is given away: ' + label);
        if (step.mode === 'answer' || step.mode === 'arrange')
          for (const answer of step.answers) assert.ok(html.includes('>' + shown(answer) + '</b>'), label + ': ' + answer);
        if (step.mode === 'number') assert.match(html, /inputMode="numeric"/i, label);
        if (step.mode === 'pack') assert.match(text, /Giao đơn/, label);
      }
      g.dodoMissions50.completed.push(m.id);
      g.dodoMissions50.active = undefined;
      const done = words(talk(g, m));
      assert.ok(done.includes('+' + m.xp + ' XP') && done.includes('Dạo phố'), done);
    }
  }
});

test('A first miss only asks to listen again. The second one brings a hint', () => {
  const { missLine } = require(root + 'MissionQuestion');
  const seen = new Set();
  for (const path of ['cafe', 'market', 'fashion', 'farm']) {
    const g = startJourneyCity();
    g.dodoMissions50.path = path;
    for (const m of journeyMissions(g)) for (const [index] of m.steps.entries()) {
      const step = missionStep(m, index, 1);
      if (step.mode === 'check') continue;
      assert.equal(missLine(step, 0), '');
      const first = missLine(step, 1), second = missLine(step, 2);
      assert.ok(!first.includes(step.hint) && !step.answers.some(a => a.length > 1 && first.includes(a)), step.task);
      assert.match(second, /^Gợi ý: \S/);
      assert.equal(missLine(step, 5), second);
      if (step.hint === step.task) assert.ok(!second.includes(step.task), step.task);
      seen.add(step.mode);
    }
  }
  assert.deepEqual([...seen].sort(), ['answer', 'arrange', 'number', 'pack']);
});

test('Today suggests at most three things, and what cannot wait comes first', () => {
  const { ideas } = require(root + 'today');
  const { calendar, places, seasons } = require(root + 'seasons');
  const g = { ...startJourneyCity(), time: 700 };
  const kinds = new Set();
  for (let day = 1; day <= 224; day++) {
    const list = ideas({ ...g, day });
    assert.ok(list.length >= 1 && list.length <= 3, 'day ' + day);
    assert.equal(new Set(list.map(i => i.id)).size, list.length);
    for (const idea of list) {
      kinds.add(idea.id);
      assert.ok(idea.title && idea.note && !/undefined|NaN/.test(idea.title + idea.note), JSON.stringify(idea));
      assert.ok(idea.page || idea.world || idea.id === 'farm', idea.id);
      assert.ok(!idea.at || places[idea.at], idea.id);
      assert.ok(idea.face || idea.icon >= 0, idea.id);
    }
    if (calendar(day).festival) assert.equal(list[0].id, 'festival', 'day ' + day);
  }
  // Jobs, fishing and postcards take turns, so no two mornings look the same.
  for (const id of ['festival', 'story', 'birthday', 'job', 'lake', 'postcard']) assert.ok(kinds.has(id), id);
  // Late at night there is one thing left to do.
  assert.deepEqual(ideas({ ...g, time: 1425 }).map(i => i.id), ['home']);
  // Finished work disappears. With nothing left, the board still opens.
  const state = seasons(g);
  const spent = { ...g, dodoSeasons: { ...state, shifts: [3, 3, 3], catches: 4, story: 3 } };
  assert.ok(ideas(spent).every(i => !['job', 'lake', 'story'].includes(i.id)));
  // A theft at the farm jumps the queue, also on the day of a fair.
  const farm = playCity(g, g.rev, 'dodo:world:farm:claim:a1:' + location('farm').point.x + ':' + location('farm').point.y);
  const robbed = { ...g, day: 7, dodoWorld: { ...farm.dodoWorld, tracks: {}, farm: { ...farm.dodoWorld?.farm, theft: { day: 7 } } } };
  assert.equal(ideas(robbed)[0].id, 'farm');
});

test('Street signs never cover each other and stay beside their own door', () => {
  const { arrangePins } = require(root + 'miniMapPins');
  const { venues } = require(root + 'districts');
  const { locations } = require(root + '../life/travel');
  const sites = [...PRIMARY_SITE_IDS, ...EAST_SITE_IDS, 'pets'];
  const label = id => (venues[id]?.name ?? locations[id][2]).split('|');
  // Chinese at 15 px, Vietnamese at 13 px, the padding and the level of a locked shop.
  const pins = sites.map(id => ({ x: SITE_ANCHORS[id].x, y: SITE_ANCHORS[id].y,
    width: 24 + label(id)[0].length * 15 + label(id)[1].length * 8 + (locations[id]?.[3] > 1 ? 34 : 0), height: 28 }));
  const placed = arrangePins(pins, NEW_MAP_W, NEW_MAP_H);
  placed.forEach((p, i) => {
    for (const q of placed.slice(0, i)) assert.ok(Math.abs(p.x - q.x) >= (p.width + q.width) / 2 ||
      Math.abs(p.y - q.y) >= (p.height + q.height) / 2, sites[i]);
    assert.ok(Math.hypot(p.x - pins[i].x, p.y - pins[i].y) < 75, sites[i] + ' moved too far');
  });
});

test('Every yellow path can be walked with the arrow keys, also a few pixels off the line', () => {
  const step = 184 / 60; // One frame, about 3 px.
  const stops = [...PRIMARY_SITE_IDS, ...EAST_SITE_IDS, 'farm'].map(id => ({ id, x: SITE_ANCHORS[id].doorX, y: SITE_ANCHORS[id].doorY }));
  const home = { id: 'spawn', ...spawnFor('home') };
  for (const start of [home, ...stops]) for (const goal of stops) for (const loose of [4, 5]) {
    let p = { x: start.x, y: start.y }, ticks = 0, from = p;
    const line = sidewalks.routeTo(p, goal).flatMap(corner => {
      const dots = Math.ceil(Math.hypot(corner.x - from.x, corner.y - from.y) / 24);
      const last = from;
      from = corner;
      return Array.from({ length: dots }, (_, i) => ({
        x: last.x + (corner.x - last.x) * (i + 1) / dots, y: last.y + (corner.y - last.y) * (i + 1) / dots }));
    });
    for (const next of line) {
      // Hold the keys along the drawn line and let go when roughly there.
      while (Math.abs(next.x - p.x) > loose || Math.abs(next.y - p.y) > loose) {
        const dx = Math.abs(next.x - p.x) > loose ? Math.sign(next.x - p.x) : 0;
        const dy = Math.abs(next.y - p.y) > loose ? Math.sign(next.y - p.y) : 0;
        const pace = step / Math.hypot(dx, dy);
        p = sidewalks.slide(p, dx * pace, dy * pace);
        assert.ok(sidewalks.onPath(p));
        assert.ok(++ticks < 3600, start.id + ' → ' + goal.id + ' is stuck at ' + Math.round(p.x) + ',' + Math.round(p.y) + ' before ' + Math.round(next.x) + ',' + Math.round(next.y));
      }
    }
    assert.ok(Math.hypot(p.x - goal.x, p.y - goal.y) <= 8, start.id + ' → ' + goal.id);
  }
});
