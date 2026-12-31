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
const { journeyText } = require(root + 'Reading');
const { missionStep } = require(root + 'careerCalls');
const { fieldBlock } = require(root + 'missionField');
const { EAST_SITE_IDS, NEW_MAP_H, NEW_MAP_W, PRIMARY_SITE_IDS, SITE_ANCHORS, sidewalks, spawnFor } = require(root + 'newCityLayout');

// Escape the way React does, so sentences with quotation marks still match.
const shown = text => renderToStaticMarkup(createElement('i', null, text)).slice(3, -4);
const render = (component, props) => renderToStaticMarkup(createElement(component, props));
const words = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

test('First play offers 16 custom looks and the original sprite, saving only on confirmation', () => {
  const { AvatarPicker } = require(root + 'AvatarPicker');
  const { HeroSprite } = require(root + '../life/Sprites');
  const { chooseAvatar, currentAvatar, firstPlay, playerLook, shirts } = require(root + 'avatar');
  const game = startJourneyCity();
  const original = JSON.stringify(game);
  assert.equal(firstPlay(game), true);
  assert.equal(currentAvatar(game), 0);
  const picker = render(AvatarPicker, { game, entering: true });
  for (const label of ['Kẹp hoa','Tóc ngắn','Hai búi','Tóc tím','Pixel','Xoay trái','Xoay phải','Trắng','Xanh dương','Hồng','Xanh lá']) {
    assert.ok(picker.includes('aria-label="'+label+'"'), label);
  }
  assert.ok(picker.includes('进入游戏'));
  assert.match(picker, /aria-label="Đi thử" aria-pressed="false"/);
  assert.match(picker, /aria-label="Chơi thử trên phố"/);
  assert.match(picker, /data-motion="hello"/);
  const ids = [...picker.matchAll(/<[^>]+ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [,paint] of picker.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(paint));
  const looks = new Set();
  for (const style of [0,1,2,3]) for (const shirt of shirts) {
    const next = chooseAvatar(game, { style, shirt });
    assert.deepEqual(next, { ...game, rev: game.rev + 1, dodoAvatar: { style, shirt } });
    const loaded = resumeCity(restore(JSON.stringify(next)));
    assert.equal(firstPlay(loaded), false);
    assert.equal(currentAvatar(loaded), style);
    assert.deepEqual(playerLook(loaded), [shirt,1,1,0]);
    assert.equal(chooseAvatar(loaded, { style, shirt }), loaded);
    const sprite = props => render(HeroSprite, { game: loaded, ...props });
    const views = [{row:2},{row:1},{row:0},{row:1,left:true}].map(sprite);
    assert.equal(new Set(views).size, 4);
    for (const [i, frame] of views.entries()) {
      assert.ok(frame.includes('data-view="'+i+'"'));
      assert.ok(frame.includes('data-motion="idle"'));
    }
    assert.match(sprite({row:1,walking:true}), /data-motion="walk"/);
    assert.match(sprite({row:2,still:true}), /data-motion="still"/);
    looks.add(views[0]);
  }
  assert.equal(looks.size, 16);
  const pixel = chooseAvatar(game, { style:'pixel', shirt:0 });
  assert.equal(firstPlay(pixel), false);
  assert.match(render(HeroSprite,{game:pixel,row:2}), /data-walking="false"/);
  assert.equal(JSON.stringify(game), original);
});

test('Existing saves skip setup and keep boutique ownership when switching styles', () => {
  const { chooseAvatar, currentAvatar, firstPlay, playerLook } = require(root + 'avatar');
  const { restoreBoutique } = require(root + 'boutique');
  const { seasons } = require(root + 'seasons');
  const { restartCity } = require(root + 'cityGame');
  const game = { ...startJourneyCity(), rev: 42 };
  assert.equal(firstPlay(game), false);
  assert.equal(currentAvatar(game), 'pixel');
  const boutique = restoreBoutique({ owned:[5], wearing:[5,1,1,0] }, 1);
  game.dodoSeasons = { ...seasons(game), boutique };
  assert.equal(currentAvatar(game), 0);
  const next = chooseAvatar(game, { style:2, shirt:4 });
  assert.deepEqual(playerLook(next), [5,1,1,0]);
  assert.deepEqual(restartCity(next).dodoAvatar, next.dodoAvatar);
  const pixel = chooseAvatar(next, { style:'pixel', shirt:4 });
  assert.equal(pixel.dodoSeasons.boutique.wearing, undefined);
  assert.deepEqual(pixel.dodoSeasons.boutique.owned, boutique.owned);
  assert.deepEqual(boutique.wearing, [5,1,1,0]);
  for (const invalid of [null, -1, { style:4, shirt:0 }, { style:1, shirt:7 }, { style:'2', shirt:1 }]) {
    assert.equal(chooseAvatar(game, invalid), game);
    assert.equal(restore(JSON.stringify({ ...game, dodoAvatar: invalid })).dodoAvatar, undefined);
  }
});

test('Street trial wears the draft on a fresh map and returns it to the picker without changing the save', () => {
  const { startAvatarTrial } = require(root + 'cityGame');
  const { NewCityMap } = require(root + 'NewCityMap');
  const { AvatarPicker } = require(root + 'AvatarPicker');
  const { restoreBoutique } = require(root + 'boutique');
  const { seasons } = require(root + 'seasons');
  const { playerLook } = require(root + 'avatar');
  const game = { ...startJourneyCity(), rev: 52, day: 12, dodoAvatar: { style: 'pixel', shirt: 0 } };
  const draft = { style: 2, shirt: 4 };
  const trial = startAvatarTrial(game, draft);
  assert.equal(trial.at, 'home');
  assert.equal(trial.day, 1);
  assert.deepEqual(trial.dodoAvatar, draft);
  assert.deepEqual(playerLook(trial), [4,1,1,0]);
  const map = render(NewCityMap, { g: trial, pin: 'story', muted: true, trial: true });
  assert.match(map, /aria-label="Thoát chơi thử"/);
  assert.match(map, /data-motion="idle"/);
  assert.doesNotMatch(map, /Hoàn thành mọi nhiệm vụ/);
  const picker = render(AvatarPicker, { game, draft });
  assert.match(picker, /aria-pressed="true" aria-label="Hai búi"/);
  assert.match(picker, /aria-label="Xanh lá" aria-pressed="true"/);
  assert.equal(game.dodoAvatar.style, 'pixel');
  assert.equal(game.rev, 52);
  const boutique = restoreBoutique({ owned:[5], wearing:[5,1,1,0] }, game.day);
  game.dodoSeasons = { ...seasons(game), boutique };
  const dressed = startAvatarTrial(game, draft);
  assert.deepEqual(playerLook(dressed), boutique.wearing);
  assert.notEqual(playerLook(dressed), boutique.wearing);
  assert.equal(startAvatarTrial(game, game.dodoAvatar).dodoSeasons?.boutique?.wearing, undefined);
  assert.deepEqual(boutique.wearing, [5,1,1,0]);
});

test('Street residents rotate without chat bubbles and mission contacts stay visible', () => {
  const { NewCityMap } = require(root + 'NewCityMap');
  const { streetResidents } = require(root + 'useResidentWalk');
  const { CORE_RESIDENT_SPOTS } = require(root + 'newCityLayout');
  const { locals } = require(root + 'seasons');
  const layout = { residents: CORE_RESIDENT_SPOTS, sites: SITE_ANCHORS };
  const g = startJourneyCity();
  const map = game => render(NewCityMap, { g: game, pin: 'story', muted: true });
  const seen = new Set();
  for (const day of [1, 2, 3]) {
    for (const time of [390, 540, 780, 1080]) {
      const street = streetResidents({ ...g, day, time }, layout);
      assert.ok(street.size <= 8);
      for (const { id } of locals) assert.ok(street.has(id));
      for (const id of street) seen.add(id);
    }
    const html = map({ ...g, day });
    assert.doesNotMatch(html, /•••/);
    assert.match(html, /Trò chuyện · Bà Lâm[^<]*<em[^>]*><\/em><span[^>]*>★/);
    assert.ok((html.match(/Trò chuyện · /g) ?? []).length <= 9);
  }
  for (const key of Object.keys(CORE_RESIDENT_SPOTS)) assert.ok(seen.has(key), key);
  const neighbors = { day: 1, found: [], residents: ['1906', '2703', '1917'] };
  const active = map({ ...g, dodoQuests: { neighbors } });
  for (const name of ['Bác Ngô', 'Tiểu Lan', 'Dì Hứa']) {
    const buttons = active.match(new RegExp('Trò chuyện · ' + name + '[^]*?</button>', 'g'));
    assert.equal(buttons?.length, 1, name);
    assert.match(buttons[0], /★/);
  }
});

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

test('Only settings offer reading switches, leaving the two play modes on the menu', () => {
  const { CityMenu } = require(root + 'CityMenu');
  const g = startJourneyCity();
  const menu = game => {
    const html = render(CityMenu, { game, sync: { status: 'guest' }, muted: true, winter: false });
    const settings = html.slice(html.indexOf('<dialog'),html.indexOf('</dialog>'));
    for(const label of ['Pinyin','Nghĩa tiếng Việt']){
      assert.ok(settings.includes('role="switch" aria-label="'+label+'" aria-checked="false"'));
      assert.equal(html.split('aria-label="'+label+'"').length,2);
    }
    return html.slice(html.indexOf('<section'), html.indexOf('</section>'));
  };
  const buttons = html => {
    const [avatar, ...play] = [...html.matchAll(/<button[^>]*>(.*?)<\/button>/gs)].map(m => words(m[1]));
    assert.equal(avatar, '换造型');
    return play;
  };
  assert.deepEqual(buttons(menu(g)), ['开始游戏 林奶奶在街上等你', '自由探索']);
  // Later mornings still begin at home with breakfast.
  const later = { ...g, dodoMissions50: { version: 2, completed: [1, 2, 3, 4, 5], path: 'cafe' } };
  assert.deepEqual(buttons(menu(later)), ['开始游戏 开始新的一天', '自由探索']);
  assert.deepEqual(buttons(menu({ ...later, time: 700 })), ['开始游戏 上街', '自由探索']);
  // An early mission waits on the street, apart from housework already begun.
  const chores = { ...g, dodoMissions50: { version: 2, completed: [1], active: { id: 2, step: 0, wrong: 0 } } };
  assert.match(buttons(menu(chores))[0], /继续 · 家/);
  assert.match(buttons(menu({ ...chores, dodoMissions50: { version: 2, completed: [1] } }))[0], /上街/);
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
      assert.ok(idle.includes('任务 ' + m.id + ' · ' + journeyText(m.title)), idle);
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
          if (inside) assert.match(text, /进入|去卖农产品/, label);
          continue;
        }
        const calls = !!step.call;
        assert.ok(calls || html.includes(shown(step.line.text)), label);
        assert.doesNotMatch(text, /Pinyin|Nghĩa/, label);
        assert.ok(!step.line.vi || !text.includes(step.line.vi), 'meaning is given away: ' + label);
        assert.doesNotMatch(html, /lang="(vi|zh-Latn)"/, label);
        if (step.mode === 'answer') {
          const options = step.answers.map(journeyText);
          assert.equal(new Set(options).size, new Set(step.answers).size, 'ambiguous translation: ' + label);
        }
        if (step.mode === 'answer' || step.mode === 'arrange')
          for (const answer of step.answers) assert.ok(html.includes('>' + shown(journeyText(answer)) + '</b>'), label + ': ' + answer);
        if (step.mode === 'number') assert.match(html, /inputMode="numeric"/i, label);
        if (step.mode === 'pack') assert.match(text, /交货/, label);
      }
      g.dodoMissions50.completed.push(m.id);
      g.dodoMissions50.active = undefined;
      const done = words(talk(g, m));
      assert.ok(done.includes('+' + m.xp + ' XP') && done.includes('逛街'), done);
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

test('Street labels clear the player marker, residents and quest stars without moving map targets', () => {
  const { actorBounds, arrangePins } = require(root + 'miniMapPins');
  const player = spawnFor('home');
  const actors = [
    actorBounds(Math.round(player.x / 16) * 16, Math.round(player.y / 16) * 16, 'hero'),
    actorBounds(508, 358, 'resident'), actorBounds(605, 365, 'resident'),
  ];
  for (const [width, height] of [[28, 20], [54, 20], [56, 20], [56, 32]]) {
    const signs = ['home', 'tea', 'station', 'store'].map((id, i) => {
      const { x, y } = SITE_ANCHORS[id];
      return { x, y, width: i ? width + 68 : width, height };
    });
    const original = structuredClone(signs);
    const map = arrangePins(signs, NEW_MAP_W, NEW_MAP_H);
    const street = arrangePins(signs, NEW_MAP_W, NEW_MAP_H, actors);
    assert.equal(street.length, signs.length);
    street.forEach((p, i) => {
      for (const q of [...actors, ...street.slice(0, i)]) {
        assert.ok(Math.abs(p.x - q.x) >= (p.width + q.width) / 2 ||
          Math.abs(p.y - q.y) >= (p.height + q.height) / 2);
      }
    });
    assert.deepEqual(signs, original);
    assert.deepEqual(arrangePins(signs, NEW_MAP_W, NEW_MAP_H), map);
    assert.equal(map[0].y, SITE_ANCHORS.home.y);
    assert.ok(street[0].y + height / 2 < player.y - 64);
  }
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
