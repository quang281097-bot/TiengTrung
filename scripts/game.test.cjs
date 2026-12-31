// Run in an isolated node:test worker. Use the project's TS compiler for the game rules.
const fs = require('fs'),
  ts = require('typescript'),
  assert = require('assert/strict'),
  test = require('node:test');
for (const ext of ['.ts'])
  require.extensions[ext] = (m, f) =>
    m._compile(
      ts.transpileModule(fs.readFileSync(f, 'utf8'), {
        compilerOptions: {
          esModuleInterop: true,
          jsx: ts.JsxEmit.ReactJSX,
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
        },
      }).outputText,
      f,
    );
const root = require('node:path').resolve(__dirname, '../src/app/game/life') + '/';
const { profile, level, levels, step, word } = require(root + 'model');
const { restore, reward } = require(root + 'learning');
const { total, change } = require(root + 'wallet');
const { dishes, cost } = require(root + 'kitchen');
const { spending } = require(root + 'payment');
const { recallKey, recallLine, needsRecall, recallTiles, recallText } = require(root + 'recall');
const pixel = require(root + '../thanh-pho-dodo/cityGame');

test('Background music loops without clipping, a sharp seam or silent bars', () => {
  const { gameMusic, rate } = require(root + '../gameMusic');
  const track = gameMusic();
  assert.ok(track.length >= rate * 60);
  assert.ok(Math.abs(track[0] - track[track.length - 1]) < .01);
  for (let i = 0; i < track.length; i += rate) {
    const second = track.subarray(i, i + rate);
    const peak = second.reduce((max, sample) => Math.max(max, Math.abs(sample)), 0);
    assert.ok(peak > .01 && peak < 1);
  }
});

test('Game readings cover kitchen actions, service, prices and bus lines without changing answer keys', () => {
  const { spokenText, spokenLine } = require(root + 'pronunciation');
  assert.equal(word('店长，早上好！').pinyin, 'diàn zhǎng， zǎo shàng hǎo！');
  assert.equal(word('洗发水').pinyin, 'xǐ fà shuǐ');
  assert.deepEqual(spokenLine(word('洗发水')), { text: '洗发水', pinyin: undefined });
  assert.equal(word('倒牛奶').pinyin, 'dào niú nǎi');
  assert.equal(word('在哪儿倒茶？').pinyin, 'zài nǎr dào chá？');
  assert.equal(word('切橙子').pinyin, 'qiē chéng zi');
  assert.equal(word('一切').pinyin, 'yí qiè');
  assert.equal(word('第1步，切西红柿。').pinyin, 'dì yī bù， qiē xī hóng shì。');
  assert.equal(word('重做饺子').pinyin, 'chóng zuò jiǎo zi');
  assert.equal(word('101路').pinyin, 'yī líng yī lù');
  assert.equal(word('2杯').pinyin, 'liǎng bēi');
  assert.equal(word('50.5元').pinyin, 'wǔ shí diǎn wǔ yuán');
  assert.equal(word('50.5元').text, '50.5元');
  assert.equal(spokenText('一共50.5元，给你100元。'), '一共五十点五元，给你一百元。');
  assert.equal(spokenText('12元，21元，105元，110元'), '十二元，二十一元，一百零五元，一百一十元');
  const g = cityAction(pixel.startCity(), 'city-breakfast');
  g.queue[0].prompt = { text: '店长', vi: 'Quản lý', pinyin: 'diàn cháng' };
  assert.equal(restore(JSON.stringify(g)).queue[0].prompt.pinyin, 'diàn zhǎng');
});

test('The game menu and bookmarked journey open the same DoDo page', async () => {
  const config = require('../next.config.js')();
  const redirects = await config.redirects();
  for (const source of ['/game', '/game/cuoc-doi-tieng-trung']) {
    const redirect = redirects.find(rule => rule.source === source);
    assert.equal(redirect?.destination, '/game/thanh-pho-dodo');
    assert.equal(redirect.permanent, true);
  }
  assert(fs.existsSync(root + '../thanh-pho-dodo/page.tsx'));
  assert(!fs.existsSync(root + '../cuoc-doi-tieng-trung/page.tsx'));
  assert(!fs.existsSync(root + '../../api/game/progress/route.ts'));
});

test('Wages are paid once at all five career levels', () => {
  const { finishShift, wages } = require(root + 'career');
  for (let c = 1; c <= 5; c++) {
    const g = cityAtLevel(8);
    g.career = c;
    g.at = 'cafe';
    g.today.first = g.today.correct = 4;
    Object.assign(g.today.service, { first: 3, completed: 3, guests: 3 });
    const initial = total(g.wallet);
    finishShift(g);
    finishShift(g);
    assert.equal(total(g.wallet), initial + wages[c - 1]);
    assert.equal(g.shifts, 1);
  }
});

test('DoDo cooks every recipe from paid stock exactly once', () => {
  for (const [index, dish] of dishes.entries()) {
    let g = cityAtLevel(8);
    g.cooking = 24;
    g.fridge = { ...dish[2] };
    g = cityAction(g, 'plan:' + index);
    g = cityAction(g, 'cook');
    g = cityAction(g, g.queue[0].answer);
    assert(Object.values(g.fridge).every(q => q === 0));
    assert.equal(pixel.playCity(g, g.rev, 'cook'), g);
  }
});

test('The six new meals have complete grocery lists, individual illustrations and reachable kitchen levels',()=>{
  const {goods}=require(root+'kitchen');
  withGameComponents(render=>{
    const {Product}=require(root+'Product');
    const images=new Set();
    for(const [rank,name,needs] of dishes.slice(25)){
      assert(rank>=1 && rank<=3);
      assert(Object.keys(needs).length>=5);
      for(const key of Object.keys(needs))assert(goods[key],key);
      const html=render(Product,{name:word(name).text});
      assert.match(html,/<svg/);
      images.add(html);
    }
    assert.equal(images.size,6);
  });
});

test('The counter rejects forged notes, protects the budget and settles once', () => {
  const { purchase } = require(root + '../thanh-pho-dodo/interactions');
  const { settle } = require(root + 'payment');
  const g = cityAtLevel(5);
  g.at = 'restaurant';
  purchase(g, spending(g) + 1, 'food');
  assert(!g.bill);
  purchase(g, 380, 'food');
  g.bill.tray = { 1000: 2 };
  settle(g);
  assert.equal(total(g.wallet), 2000);
  g.bill.tray = { 500: 1 };
  settle(g);
  settle(g);
  assert.equal(total(g.wallet), 1620);
});

test('Every home object is reachable through doorways, with the full 37-word vocabulary', () => {
  const { houseArea, furniture, foyer, doorstep, homeRooms, roomAt, closestStation } = require(root + 'homeMotion');
  const { rooms } = require(root + 'rooms');
  const { distance } = require(root + 'walkMap');
  const terms = new Set(furniture.flatMap(f => f.items.map(item => item.phrase.text)));
  assert.deepEqual(terms, new Set(Object.values(rooms).flat().map(term => word(term).text)));
  for (const f of furniture) {
    assert.equal(roomAt(f), f.room);
    assert.equal(closestStation(f), f);
  }
  for (const end of [...furniture, ...Object.values(homeRooms), doorstep]) {
    const label = end.items?.[0].phrase.text || end.phrase?.text || 'exit';
    assert(houseArea.onPath(end), label);
    for (const [from, to] of [[foyer, end], [end, foyer]]) {
      const route = houseArea.routeTo(from, to);
      assert.equal(route.at(-1), to, label);
      let p = from;
      for (const q of route) {
        const n = Math.ceil(distance(p, q));
        for (let i = 1; i <= n; i++) {
          assert(houseArea.onPath({ x: p.x + (q.x - p.x) * i / n, y: p.y + (q.y - p.y) * i / n }), label);
        }
        p = q;
      }
    }
  }
  for (const [x, y] of [[150, 260], [768, 605], [410, 800], [998, 680], [1300, 830], [1410, 263]]) {
    assert(!houseArea.onPath({ x, y }));
  }
  assert.deepEqual(houseArea.slide({ x: 596, y: 650 }, -2, 0), { x: 596, y: 650 });
});

test('Tiểu Tuyết stands clear of all selectable objects at home, including small items on furniture', () => {
  const { furniture, homeSpriteSize } = require(root + 'homeMotion');
  // The walking frames span up to 42% of the sprite width and 88% of its height.
  const side = homeSpriteSize * 0.21;
  const height = homeSpriteSize * 0.88;
  for (const { x, y, items } of furniture) {
    for (const { box: [left, top, right, bottom], phrase } of items) {
      assert(x + side <= left || x - side >= right || y <= top || y - height >= bottom, phrase.text);
    }
  }
});

test('Walking speed is consistent at different frame rates and diagonal motion respects shelves', () => {
  const { entry, distance, steer } = require(root + 'marketMotion');
  for (const fps of [10, 30, 60, 120]) {
    let point = entry;
    for (let i = 0; i < fps / 2; i++) point = steer(point, { x: 0, y: -1 }, 1 / fps);
    assert(Math.abs(point.y - (entry.y - 20.5)) < 0.001);
    assert.deepEqual(steer(point, { x: 0, y: 0 }, 1 / fps), point);
    // At 10 fps a diagonal from the end of the entrance walk clips the shelf.
    // Measure free speed in the open aisle, then check the shelf boundaries below.
    point = { x: 50, y: 78 };
    // Check free diagonal movement on the mat before entering a narrow passage.
    assert(Math.abs(distance(entry, steer(entry, { x: 1, y: -1 }, 1 / fps)) - 41 / fps) < 0.001);
  }
  assert.deepEqual(steer({ x: 28, y: 88 }, { x: -1, y: 0 }, 0.1), { x: 28, y: 88 });
  for (const x of [14, 38, 62, 86]) {
    assert.deepEqual(steer({ x, y: 48 }, { x: 0, y: 1 }, 0.1), { x, y: 48 });
    assert.deepEqual(steer({ x, y: 71 }, { x: 0, y: -1 }, 0.1), { x, y: 71 });
  }
  for (const x of [26, 50, 74]) {
    let p = { x, y: 76 };
    for (let i = 0; i < 8; i++) p = steer(p, { x: 0, y: -1 }, 0.1);
    assert(p.y < 48);
  }
});

test('The cart can walk from every department to every other department and the register', () => {
  const { sections } = require(root + 'kitchen');
  const { entry, checkoutStop, stops, onFloor, routeTo, approach, distance } = require(root + 'marketMotion');
  assert.equal(stops.length, sections.length);
  const points = [entry, checkoutStop, ...stops];
  for (const start of points) {
    for (const end of points) {
      let p = start;
      for (const waypoint of routeTo(start, end)) {
        for (let ticks = 0; distance(p, waypoint) > 0; ticks++) {
          assert(ticks < 240);
          const next = approach(p, waypoint, 1 / 60);
          assert(distance(p, next) <= 1.1);
          assert.deepEqual(onFloor(next), next);
          p = next;
        }
      }
      assert.deepEqual(p, end);
    }
  }
});

const { createProgress, newId } = require(root + 'progress');
const { randomUUID } = require('node:crypto');

// Each device has its own browser storage. The fake service enforces the same save ID check as PostgreSQL.
function devices(t) {
  const sessions = [], visits = new Set(), storage = new Map();
  const cloud = { writes: 0, offline: false, save: null, status: 200 };
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const originalFetch = globalThis.fetch;
  t.after(() => {
    sessions.forEach(s => s.close());
    globalThis.fetch = originalFetch;
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  });
  globalThis.fetch = async (url, { method, body }) => {
    assert.equal(url, '/api/game/dodo/progress');
    if (cloud.offline) throw new Error('offline');
    if (cloud.status !== 200) return Response.json({}, { status: cloud.status });
    const { id, player, visitId, base, game } = JSON.parse(body);
    assert.equal(player, 'account');
    if (method === 'POST') {
      visits.add(visitId);
      return Response.json({ visits: [...visits], save: cloud.save });
    }
    if (base !== (cloud.save?.id ?? null)) {
      return Response.json({ ok: false, save: cloud.save }, { status: 409 });
    }
    cloud.save = { game, id };
    cloud.writes++;
    return Response.json({ ok: true });
  };

  function open(name, player = 'account') {
    const local = storage.get(name) ?? new Map();
    storage.set(name, local);
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
      getItem: key => local.get(key) ?? null,
      setItem: (key, value) => local.set(key, value),
    } });
    const screen = {};
    const store = createProgress(player, randomUUID(), g => screen.game = g, s => screen.sync = s);
    sessions.push(store);
    return { ...store, screen, local };
  }
  return { open, cloud, visits };
}

test('DoDo goes from the bed to a fresh pixel day without launching a campaign lesson', () => {
  const { playCity, resumeCity } = require(root + '../thanh-pho-dodo/cityGame');
  const step = (g, key) => playCity(g, g.rev, key);
  const home = cityAtLevel(3);
  home.today.paid = true;
  home.today.consumed = ['珍珠奶茶'];
  home.energy = 10;
  home.list = { 苹果: 2 };
  const night = step(home, 'sleep');
  assert(night.report);
  assert.deepEqual(night.queue, []);
  assert.equal(night.day, 1);
  assert.equal(night.time, 1320);
  assert.equal(step(night, 'sleep'), night);
  assert.equal(step(night, 'enter:market:1628:550'), night);
  assert.equal(playCity(night, home.rev, 'tomorrow'), night);
  const day = step(resumeCity(restore(JSON.stringify(night))), 'tomorrow');
  assert.equal(day.at, 'home');
  assert.equal(day.day, 2);
  assert.equal(day.time, 390);
  assert.equal(day.energy, 100);
  assert.equal(day.today.paid, false);
  assert.deepEqual(day.today.consumed, []);
  assert.deepEqual(day.list, home.list);
  assert.deepEqual(day.wallet, home.wallet);
  assert.deepEqual(day.unlocked, home.unlocked);
  assert.equal(day.report, false);
  assert.deepEqual(day.queue, []);
  assert.equal(step(day, 'tomorrow'), day);
  assert.equal(step(day, 'enter:market:1628:550').at, 'market');
  const breakfast = step(day, 'city-breakfast');
  assert.equal(step(breakfast, 'sleep'), breakfast);
  const picked = breakfast.queue[0].choices[0].text;
  const fed = step(breakfast, picked);
  assert.equal(fed.today.breakfast, picked);
  assert.equal(step(fed, 'city-breakfast'), fed);
  assert.deepEqual(fed.queue, []);
  assert.deepEqual(fed.unlocked, day.unlocked);
  assert.equal(step(step(fed, 'sleep'), 'tomorrow').day, 3);
  assert.equal(home.report, false);
  assert.equal(home.rev, 0);
});

function legacyStep(id) {
  return step(id, '起床。|Thức dậy.', '起床|Thức dậy', ['睡觉|Đi ngủ']);
}

test('DoDo migrates interrupted bedtime, morning and travel saves', () => {
  const home = cityAtLevel(5);
  const legacy = { ...home, queue: [{ ...legacyStep('sleep'), effect: 'sleep' }] };
  const city = pixel.resumeCity(restore(JSON.stringify(legacy)));
  assert.equal(city.report, true);
  assert.deepEqual(city.queue, []);
  const oldDay = { ...home, day: 2, queue: ['wake','alarm','lock'].map(legacyStep) };
  const upgraded = pixel.resumeCity(oldDay);
  assert.deepEqual(upgraded.queue, []);
  assert.deepEqual(upgraded.words, oldDay.words);
  assert.equal(upgraded.xp, oldDay.xp);
  assert.equal(upgraded.day, oldDay.day);
  assert.equal(cityAction(upgraded, 'enter:market:1628:550').at, 'market');
  assert.equal(legacy.queue[0].effect, 'sleep');
  assert.equal(oldDay.queue.length, 3);
  const going = { ...home, route: { dest: 'cafe', mode: 'bike' }, queue: [legacyStep('turn')] };
  assert.equal(pixel.resumeCity(going).route, null);
  assert.deepEqual(pixel.resumeCity(going).queue, []);
});

function cityWithWords() {
  const city = cityAtLevel(2);
  for (const item of ['苹果|Táo', '茶|Trà', '牛奶|Sữa', '面包|Bánh mì']) {
    const s = step('dodo-review', '怎么说？|Nói thế nào?', item, []);
    reward(city, s, s.answer, 2);
  }
  return city;
}

test('Wrong answers still require reassembly after reload, with no XP for reopening', () => {
  let g = cityAction(cityAction(cityWithWords(), 'sleep'), 'tomorrow');
  g = cityAction(g, 'review');
  const s = g.queue[0];
  const wrong = s.choices.find(c => c.text !== s.answer).text;
  g = cityAction(g, wrong);
  assert(needsRecall(g, s));
  for (const key of [wrong, s.answer, '@recall=错']) assert.equal(pixel.playCity(g, g.rev, key), g);
  const line = recallLine(s);
  const { tiles, count } = recallTiles(line, g.rev);
  assert.notEqual(tiles.slice(0, count).join(''), recallText(line));
  const reopened = cityAction(g, recallKey(line));
  assert.equal(reopened.xp, g.xp);
  assert.deepEqual(reopened.attempt, g.attempt);
  assert.equal(reopened.queue[0].answer, s.answer);
  assert(!needsRecall(reopened, s));
  assert.notEqual(cityAction(reopened, s.answer).queue[0].answer, s.answer);
});

test('DoDo starts each day in free movement and offers previous-day review on demand', () => {
  const { resumeCity, playCity } = require(root + '../thanh-pho-dodo/cityGame');
  let city = cityWithWords();
  city = playCity(city, city.rev, 'sleep');
  city = playCity(city, city.rev, 'tomorrow');
  assert.deepEqual(city.queue, []);
  city = playCity(city, city.rev, 'review');
  for (let i = 0; i < 4; i++) {
    assert.equal(city.queue.length, 1);
    const q = city.queue[0];
    assert.equal(q.id, 'dodo-review');
    city = playCity(city, city.rev, q.answer, 2);
    city = resumeCity(restore(JSON.stringify(city)));
  }
  assert.equal(city.at, 'home');
  assert.deepEqual(city.queue, []);
  assert.equal(city.day, 2);
  assert.equal(playCity(city, city.rev, 'enter:cafe:2636:1088').at, 'cafe');
});

function cityAtLevel(lv) {
  return { ...pixel.startCity(), xp: levels[lv - 1] };
}

function cityAction(g, key, seconds = 0) {
  const next = pixel.playCity(g, g.rev, key, seconds);
  assert.notEqual(next, g, 'city action ' + key);
  assert.equal(next.route, null);
  assert(next.queue.length <= 1);
  assert(next.queue.every(q => q.id.startsWith('dodo-')));
  assert.deepEqual(next.unlocked, []);
  const loaded = restore(JSON.stringify(next));
  assert.equal(pixel.resumeCity(loaded), loaded);
  return loaded;
}

test('DoDo story plays all ten pages from a new save, with no scripted queue or free level grants', () => {
  const { storyView } = require(root + '../thanh-pho-dodo/windowStory');
  const { pages } = require(root + '../thanh-pho-dodo/storyPages');
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  const mapQuests = ['items', 'neighbors', 'places'];
  const { doors } = require(root + '../thanh-pho-dodo/districts');
  const { lesson } = require(root + '../thanh-pho-dodo/visits');
  let g = pixel.startCity();
  const run = key => { g = cityAction(g, key); };
  const reject = key => assert.equal(pixel.playCity(g, g.rev, key), g, key);
  const enter = place => {
    if (place !== g.at) run(['enter', place, doors[place].x, doors[place].y].join(':'));
  };
  const visit = place => run(['dodo', 'visit', place, doors[place].x, doors[place].y, lesson(place, g.day).answer].join(':'));
  const answer = (id, question, text) => run(['dodo','story','answer',id,question,text].join(':'));
  const claim = id => {
    const key = 'dodo:story:claim:' + id + ':500:570';
    const page = pages[id - 1];
    assert.equal(storyView(g).status, 'ready', JSON.stringify(storyView(g).tasks));
    const { xp, work, wallet, today } = g;
    reject('dodo:story:claim:' + id + ':580:550');
    run(key);
    assert.equal(g.dodoStory.claimed, id);
    assert.equal(g.xp, xp + page.xp);
    assert.equal(g.today.xp, today.xp + page.xp);
    assert.equal(total(g.wallet), total(wallet) + page.coins);
    assert.equal(g.work, work);
    reject(key);
  };
  const pay = () => {
    run('@bill1000');
    run('付款');
    if (g.bill) run(g.queue[0].answer);
  };
  const { schedule, lunchTime } = require(root + 'career');
  const work = () => {
    while (g.today.paid || schedule(g).off || schedule(g).missed) {
      enter('home');
      run('sleep');
      run('tomorrow');
    }
    if (schedule(g).needsLunch) {
      enter('home');
      if (g.time < lunchTime) run('wait-lunch');
      run('simple');
    }
    enter('cafe');
    g = studyMenu(g);
    while (!g.today.paid) {
      if (storyView(g).id === 6 && storyView(g).quiz) {
        reject('dodo:story:answer:6:ice:少冰');
        answer(6,'error','去冰');
        answer(6,'ice','少冰');
        answer(6,'confirm','确认订单');
      }
      if (!g.queue.length) run('shift');
      if (g.queue[0].register) {
        const { paid, total: price } = g.queue[0].register;
        for (const [n,count] of Object.entries(change(paid - price)))
          for (let i = 0; i < count; i++) run('@bill' + n);
      }
      run(g.queue[0].answer);
    }
    if (pixel.cityCommands(g).some(c => c.key === 'exam' && !c.disabled)) {
      run('exam');
      while (g.queue.length) run(g.queue[0].answer);
    }
    assert(g.day < 50, 'should be able to save enough before day 50');
  };
  const accept = id => {
    const key = 'dodo:story:accept:' + id + ':500:570';
    while (level(g) < id) {
      reject(key);
      work();
    }
    run(key);
    reject(key);
  };

  reject('dodo:story:accept:2:500:570');
  reject('dodo:story:accept:1:580:550');
  accept(1);
  for (const key of mapQuests) run('dodo:accept:' + key + ':500:570');
  reject('dodo:story:answer:1:greet:早上好！');
  run('dodo:find:neighbors:389');
  assert.equal(quest(g,'neighbors').found, 1);
  answer(1,'greet','晚安！');
  assert.equal(g.dodoStory.mistakes, 1);
  assert.equal(storyView(g).found, 0);
  for (const text of ['早上好！', '再见！', '晚安！', '@recall=再见']) reject('dodo:story:answer:1:greet:' + text);
  answer(1,'greet','@recall=早上好');
  reject('dodo:story:answer:1:greet:@recall=早上好');
  assert.equal(storyView(g).found, 0);
  assert.equal(g.dodoStudy.errors.word, 1);
  assert.equal(g.xp, 0);
  answer(1,'greet','早上好！');
  run('dodo:find:items:冰箱');
  assert.equal(quest(g,'items').found, 1);
  run('dodo:find:places:cafe');
  assert.equal(quest(g,'places').found, 1);
  claim(1);
  assert.equal(level(g), 2);
  assert.equal(storyView(g).status, 'available');
  for (const key of mapQuests) {
    for (const item of quest(g, key).targets.filter(t => !t.done)) run('dodo:find:' + key + ':' + item.key);
    run('dodo:claim:' + key + ':500:570');
  }
  assert.equal(g.xp, 500);
  accept(2);
  work();
  claim(2);

  accept(3);
  enter('market');
  run('hunt:fruit');
  const list = { ...g.list };
  run('shop');
  for (const key of Object.keys(list)) {
    run(key);
    run(g.queue[0].answer);
  }
  run('收银区');
  run('@leave');
  assert.equal(storyView(g).found, 1);
  assert.equal(g.dodoStory.receipt, undefined);
  run('shop');
  run('收银区');
  pay();
  assert.deepEqual(g.dodoStory.receipt, list);
  enter('home');
  run('stow:' + Object.keys(list)[0]);
  assert.equal(storyView(g).found, 2);
  run('sleep');
  run('tomorrow');
  run('stow:all');
  claim(3);

  accept(4);
  if (g.at === 'cafe') run('home:bike');
  reject('dodo:find:neighbors:2703');
  run('cafe:bike');
  run('dodo:find:neighbors:2703');
  answer(4,'gift','送给林奶奶。');
  reject('dodo:story:answer:4:flower:百合花');
  visit('florist');
  answer(4,'flower','百合花');
  claim(4);
  accept(5);
  run('invite');
  answer(5,'meet','饮品店见！');
  run('tea:bike');
  run('sit:1');
  run('order:1');
  run('@leave');
  assert.equal(storyView(g).found, 2);
  run('home:bike');
  run('sleep');
  run('tomorrow');
  assert.equal(storyView(g).found, 0);
  run('invite');
  answer(5,'meet','饮品店见！');
  run('tea:bike');
  run('sit:1');
  run('order:1');
  pay();
  claim(5);

  accept(6);
  reject('dodo:story:answer:6:error:去冰');
  work();
  claim(6);
  while (level(g) < 7) work();
  visit('bank');
  accept(7);
  assert.equal(storyView(g).quiz, 'deposit');
  answer(7,'deposit','存钱');
  assert.equal(g.fund, 0);
  // Level 7 can now arrive before enough shifts to cover the deposit.
  while (spending(g) < 5000) {
    reject('save:5000');
    work();
  }
  run('save:2000');
  run('save:3000');
  claim(7);
  accept(8);
  while (!g.managed) work();
  claim(8);
  accept(9);
  while (spending(g) < 95000 || g.rep < 60) work();
  run('save:95000');
  run('store:bike');
  for (let i = 0; i < 6; i++) run('build:0');
  assert.equal(g.fund, 29000);
  claim(9);
  accept(10);
  if (g.at !== 'store') run('store:bike');
  run('build:0');
  answer(10,'welcome','林奶奶，请坐！');
  reject('dodo:story:answer:10:profit:十五元');
  run('operate');
  const balance = total(g.wallet);
  answer(10,'profit','二十五元');
  reject('dodo:story:answer:10:profit:十五元');
  reject('dodo:story:claim:10:500:570');
  answer(10,'profit','@recall=赚了多少钱');
  answer(10,'profit','十五元');
  assert.equal(g.business.stock, 9);
  assert.equal(g.business.revenue, 350);
  assert.equal(total(g.wallet), balance);
  claim(10);
  assert.equal(storyView(g).status, 'complete');
  assert.equal(g.dodoStory.flower, '百合花');
  assert.equal(g.dodoStory.openingDay, g.day);
  assert.equal(pixel.restartCity(g).dodoStory, undefined);
});

test('Every fruit on the market shelves counts after payment, but old inventory and toothpaste do not', () => {
  const { storyView } = require(root + '../thanh-pho-dodo/windowStory');
  const { goods, stock } = require(root + 'kitchen');
  const names = stock[goods.苹果.section];
  for (let index = 0; index < names.length; index++) {
    let g = cityAtLevel(4);
    g.dodoStory = { claimed: 2, active: false, marks: [], mistakes: 0 };
    g = cityAction(g, 'dodo:story:accept:3:500:570');
    g = cityAction(g, 'market:bike');
    g = cityAction(g, 'hunt:fruit');
    const fruit = Object.fromEntries([0,1,2].map(i => [names[(index + i) % names.length], i + 1]));
    g.fridge = { ...fruit };
    g.cart = { ...fruit, 牙膏: 1 };
    g.list = { ...g.cart };
    assert.equal(storyView(g).found, 1);
    for (const key of ['shop', '收银区', '@bill1000', '付款']) g = cityAction(g, key);
    if (g.bill) g = cityAction(g, g.queue[0].answer);
    assert.deepEqual(g.dodoStory.receipt, fruit);
    assert.equal(storyView(g).found, 2);
    g = cityAction(cityAction(g, 'home:bike'), 'stow:all');
    assert.equal(g.bag.牙膏, 1);
    assert.equal(storyView(g).status, 'ready');
  }
});

test('DoDo veterans retain prior work, paid rent and sales, even after a damaged page', () => {
  const { storyView } = require(root + '../thanh-pho-dodo/windowStory');
  const owner = cityAtLevel(10);
  owner.business = { stage: 7, stock: 9, costs: 71100, revenue: 350, staff: '小美', menu: '拿铁', design: '暖色' };
  owner.career = 6;
  for (const id of [2,8,9,10]) {
    const saved = { ...owner, dodoStory: { claimed: id - 1, marks: null, flower: '向日葵' } };
    const restored = pixel.resumeCity(saved);
    assert.equal(restored.dodoStory.claimed, id - 1);
    assert.equal(restored.dodoStory.active, false);
    assert.equal(restored.dodoStory.flower, '向日葵');
    let g = cityAction(restored, 'dodo:story:accept:' + id + ':500:570');
    if (id === 10) {
      g = cityAction(g, 'dodo:story:answer:10:welcome:林奶奶，请坐！');
      g = cityAction(g, 'dodo:story:answer:10:profit:十五元');
    }
    assert.equal(storyView(g).status, 'ready');
    assert.deepEqual(g.business, owner.business);
    assert.equal(g.fund, 0);
  }
});

test('A new DoDo player starts at level 1 and can reach level 2 without entering locked venues', () => {
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  let g = pixel.startCity();
  assert.equal(g.xp, 0);
  assert.equal(level(g), 1);
  assert.equal(g.at, 'home');
  for (const key of ['enter:cafe:2636:1088', 'enter:market:1628:550', 'market:bike', 'tea:bus', 'invite', 'plan:-1']) {
    assert.equal(pixel.playCity(g, g.rev, key), g, key);
  }
  function complete(id) {
    g = cityAction(g, 'dodo:accept:' + id + ':500:570');
    for (const target of quest(g, id).targets) g = cityAction(g, 'dodo:find:' + id + ':' + target.key);
    g = cityAction(g, 'dodo:claim:' + id + ':500:570');
  }
  for (const id of ['items', 'neighbors', 'places']) complete(id);
  assert.equal(level(g), 2);
  assert.equal(g.xp, 300);
  g = cityAction(cityAction(g, 'sleep'), 'tomorrow');
  assert.equal(g.xp, 300);
  complete('neighbors');
  complete('places');
  assert.equal(level(g), 2);
  assert.equal(cityAction(g, 'enter:cafe:2636:1088').at, 'cafe');
  assert.equal(pixel.playCity(g, g.rev, 'enter:market:1628:550'), g);
  const veteran = cityAction(cityAtLevel(5), 'invite');
  const reloaded = pixel.resumeCity(restore(JSON.stringify(veteran)));
  assert.equal(reloaded.xp, veteran.xp);
  assert.equal(level(reloaded), 5);
});

test('DoDo level thresholds apply to existing XP without resetting saved progress', () => {
  const original = [0, 500, 1500, 3000, 5500, 9000, 14000, 21000, 30000, 45000];
  assert.equal(levels.length, original.length);
  for (let i = 1; i < levels.length; i++) {
    assert(levels[i] < original[i] && levels[i] > levels[i - 1]);
    assert.equal(level({ xp: levels[i] - 1 }), i);
    assert.equal(level({ xp: levels[i] }), i + 1);
  }
  const saved = { ...pixel.startCity(), xp: 1500, work: 800, day: 4, career: 2 };
  const loaded = pixel.resumeCity(restore(JSON.stringify(saved)));
  assert.deepEqual(loaded, saved);
  assert.equal(level(loaded), 4);
});

test('Six daily quests open the market on day one through real actions, paying once per quest', () => {
  const { quest, questIds } = require(root + '../thanh-pho-dodo/quests');
  const { practiceCards } = require(root + '../thanh-pho-dodo/practiceCards');
  const { doors } = require(root + '../thanh-pho-dodo/districts');
  const { lesson } = require(root + '../thanh-pho-dodo/visits');
  const { total } = require(root + 'wallet');
  let g = pixel.startCity();
  const run = key => { g = cityAction(g, key); };
  const refuse = key => assert.equal(pixel.playCity(g, g.rev, key), g, key);
  const study = key => run('dodo:study:' + key);
  const visit = (id, correct) => {
    const task = lesson(id, g.day);
    const answer = correct ? task.answer : task.choices.find(c => c.text !== task.answer).text;
    run(['dodo', 'visit', id, doors[id].x, doors[id].y, answer].join(':'));
  };
  const shops = quest(g, 'shops').targets.map(t => t.key);
  visit(shops[0], true);
  for (const id of questIds) run('dodo:accept:' + id + ':500:570');
  assert.equal(quest(g, 'shops').found, 1);
  for (const id of ['shops', 'dialogue', 'basket']) {
    refuse('dodo:claim:' + id + ':500:570');
    refuse('dodo:find:' + id + ':' + quest(g, id).targets.at(-1).key);
  }
  visit(shops[1], false);
  assert.equal(quest(g, 'shops').found, 1);
  const shop = shops[1];
  run(['dodo', 'visit', shop, doors[shop].x, doors[shop].y, recallKey(lesson(shop, g.day).prompt)].join(':'));
  assert.equal(quest(g, 'shops').found, 1);
  visit(shops[1], true);
  visit(shops[2], true);
  const visitReward = g.xp;
  for (const { key } of quest(g, 'dialogue').targets) {
    const found = quest(g, 'dialogue').found;
    study('open:' + key);
    const card = practiceCards[key - 1][g.dodoStudy.card.variant];
    study('answer:' + card.choices[1].text);
    assert.equal(quest(g, 'dialogue').found, found);
    refuse('dodo:study:answer:' + card.reply.text);
    study('answer:' + recallKey(card.reply));
    assert.equal(quest(g, 'dialogue').found, found);
    study('answer:' + card.reply.text);
    assert.equal(quest(g, 'dialogue').found, found + 1);
  }
  study('basket');
  refuse('dodo:study:open:1');
  for (const [fruit, count] of Object.entries(g.dodoStudy.basket.list)) {
    study('pick:' + fruit);
    study('count:' + (count === 1 ? 2 : 1));
    assert.equal(quest(g, 'basket').status, 'active');
    refuse('dodo:study:count:' + count);
    study('answer:' + recallKey(require(root + '../thanh-pho-dodo/cityStudy').basketRecall(g.dodoStudy.basket)));
    study('count:' + count);
  }
  assert.equal(g.xp, visitReward);
  assert.equal(g.work, 0);
  for (const id of ['items', 'neighbors', 'places']) {
    for (const t of quest(g, id).targets) run('dodo:find:' + id + ':' + t.key);
  }
  for (const id of questIds) {
    const q = quest(g, id);
    assert.equal(q.status, 'ready');
    const prior = g;
    const claim = 'dodo:claim:' + id + ':500:570';
    run(claim);
    assert.equal(g.xp, prior.xp + q.xp);
    assert.equal(g.today.xp, prior.today.xp + q.xp);
    assert.equal(total(g.wallet), total(prior.wallet) + q.coins);
    refuse(claim);
  }
  assert.equal(g.xp - visitReward, 720);
  assert.equal(level(g), 3);
  assert.equal(g.day, 1);
  assert.equal(cityAction(g, 'enter:market:1628:550').at, 'market');
  run('sleep');
  run('tomorrow');
  for (const id of questIds) assert.equal(quest(g, id).status, 'available');
  assert.notDeepEqual(quest(g, 'shops').targets.map(t => t.key), shops);
});

test('Practice objectives resume overnight and repeating a topic cannot fill another slot', () => {
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  const { practiceCards } = require(root + '../thanh-pho-dodo/practiceCards');
  let g = cityAction(pixel.startCity(), 'dodo:accept:dialogue:500:570');
  const targets = quest(g, 'dialogue').targets.map(t => t.key);
  for (const card of practiceCards[targets[0] - 1]) {
    g = cityAction(g, 'dodo:study:open:' + targets[0]);
    g = cityAction(g, 'dodo:study:answer:' + card.reply.text);
  }
  g = cityAction(cityAction(g, 'sleep'), 'tomorrow');
  assert.deepEqual(quest(g, 'dialogue').targets.map(t => t.key), targets);
  assert.equal(quest(g, 'dialogue').found, 1);
  assert.equal(g.xp, 0);
});

test('Four connected districts have 36 distinct doors, reachable residents and continuous sidewalks', () => {
  const { block, cityArea, doors, districtAt, districts, garden, plaza, nearby, sites } = require(root + '../thanh-pho-dodo/districts');
  const { people, meetingPoint } = require(root + '../thanh-pho-dodo/quests');
  const { onPath, routeTo } = cityArea;
  assert.deepEqual(cityArea.bounds, { width: 6144, height: 6144 });
  assert.equal(block.width * block.height, 4 * 1536 * 1024);
  assert.equal(districtAt(plaza), 4);
  assert(!onPath({ x: 3072, y: 3072 }), 'tree / fountain is solid');
  for (const tile of [...districts, garden]) {
    for (const asset of [tile.image, tile.winter]) {
      assert(fs.existsSync(require('node:path').resolve(__dirname, '../public' + asset)), asset);
    }
  }
  assert.equal(sites.length, 36);
  for (const [i, district] of districts.slice(0, 4).entries()) {
    assert.equal(sites.filter(key => districtAt(doors[key]) === i).length, 9);
    assert(!onPath({ x: district.x + 500, y: district.y + 900 }), 'the middle storefront stays solid');
    assert(onPath({ x: district.x + 500, y: district.y + 490 }), 'new front pavement is walkable');
  }
  function verify(start, end) {
    const path = routeTo(start, end);
    assert.deepEqual(path.at(-1), end);
    let p = start;
    for (const q of path) {
      const length = Math.ceil(Math.hypot(q.x - p.x, q.y - p.y));
      for (let n = 1; n < length; n++) {
        assert(onPath({ x: p.x + (q.x - p.x) * n / length, y: p.y + (q.y - p.y) * n / length }));
      }
      p = q;
    }
  }
  for (const key of sites) {
    const door = doors[key];
    assert.equal(nearby(door), key);
    assert(onPath(door));
    verify(door, meetingPoint);
    verify(door, plaza);
    verify(doors.home, door);
    verify(door, doors.candy);
  }
  for (const garden of [{ x: 920, y: 3072 }, { x: 5200, y: 3072 }]) {
    verify(plaza, garden);
    verify(garden, doors.home);
  }
  assert.equal(new Set(people.map(p => p.key)).size, people.length);
  for (const p of people) {
    assert(onPath(p));
    verify(doors.home, { x: p.x - 34, y: p.y });
  }
});

test('The alleys beside the supermarket clear the trees and stay open to the sidewalk', () => {
  const { cityArea: { onPath } } = require(root + '../thanh-pho-dodo/districts');
  for (const x of [1000, 1070, 1136, 2176, 2240]) {
    for (let y = 48; y <= 480; y++) assert(onPath({ x, y }), 'blocked alley at ' + x + ',' + y);
  }
  for (const [x, y] of [[950, 290], [1180, 186], [2100, 80], [1206, 568], [1874, 568]]) {
    assert(!onPath({ x, y }), 'tree inside the walkway at ' + x + ',' + y);
  }
  for (let x = 580; x <= 2616; x++) assert(onPath({ x, y: 464 }));
});

test('Street trees stand outside the lanes, with a continuous path from the tea shop to the bakery', () => {
  withGameComponents(render => {
    const { block, cityArea, districts } = require(root + '../thanh-pho-dodo/districts');
    const { streetTrees } = require(root + '../thanh-pho-dodo/StreetTrees');
    const { DistrictArt } = require(root + '../thanh-pho-dodo/DistrictArt');
    for (const [zone, trees] of streetTrees.entries()) {
      for (const { x, y, size, kind } of trees) {
        const radius = Math.ceil((kind === 'planter' ? 20 : 36) * size);
        for (const dx of [-radius, 0, radius]) {
          const base = { x: districts[zone].x + x + dx, y: districts[zone].y + y };
          assert(!cityArea.onPath(base), 'tree in a walking lane at ' + JSON.stringify(base));
        }
      }
      for (const winter of [true, false]) {
        const html = render(DistrictArt, { zone, winter });
        assert.equal((html.match(/<use href="[^"]+-(?:tree|fir|planter)"/g) ?? []).length, trees.length);
        const firstBuilding = html.indexOf('scale(0.8)');
        assert(html.indexOf('data-trees="back"') >= 0 && html.indexOf('data-trees="back"') < firstBuilding);
        assert(html.indexOf('data-trees="front"') > html.lastIndexOf('scale(0.8)'));
      }
    }
    for (const x of [block.width - 56, block.width, block.width + 56]) {
      for (let y = 48; y <= 612; y++) assert(cityArea.onPath({ x, y }));
    }
  });
});

test('Held arrows and joystick traverse the street joins and both central crossings in either direction', () => {
  const { cityArea, doors, plaza } = require(root + '../thanh-pho-dodo/districts');
  const { onPath, slide, routeTo } = cityArea;
  // A key or joystick sends short repeated steps. A successful automatic route alone
  // does not guarantee that holding one direction can follow an offset sidewalk.
  function hold(start, axis, end, step) {
    let p = start;
    const delta = Math.sign(end - p[axis]) * step;
    for (let n = 0; n < 4000 && (end - p[axis]) * delta > 0; n++) {
      const q = slide(p, axis === 'x' ? delta : 0, axis === 'y' ? delta : 0);
      assert(onPath(q), 'outside pavement at ' + JSON.stringify(q));
      assert(Math.hypot(q.x - p.x, q.y - p.y) <= step + 1e-6, 'unexpected jump');
      assert.notDeepEqual(p, q, 'stuck at ' + JSON.stringify(p) + ' heading to ' + axis + '=' + end);
      p = q;
    }
    assert((end - p[axis]) * delta <= 0, 'cannot finish ' + axis + '=' + end);
  }
  // At the lower edge of the old connector beside the cafe.
  const seam = { x: 2947, y: 1224 };
  assert(onPath(seam));
  for (const step of [3, 1.7]) {
    hold(seam, 'x', 2600, step);
    hold(seam, 'x', 3586, step);
    hold(seam, 'y', 600, step);
    hold(seam, 'y', 2180, step);
    hold({ x: 2600, y: 2032 }, 'x', 3592, step);
    hold({ x: 2636, y: 1032 }, 'x', 3586, step);
    for (const [west, east] of [['home', 'market'], ['market', 'tea'], ['tea', 'bakery'],
      ['cafe', 'fashion'], ['fashion', 'cinema'], ['restaurant', 'bikes'],
      ['stationery', 'buns'], ['clinic', 'gifts'], ['sports', 'fruit']]) {
      hold(doors[west], 'x', doors[east].x, step);
      hold(doors[east], 'x', doors[west].x, step);
    }
    for (const [north, south] of [[600, 2180], [3980, 6020]]) {
      hold({ x: 3072, y: north }, 'y', south, step);
      hold({ x: 3072, y: south }, 'y', north, step);
    }
  }
  for (const target of [doors.cafe, doors.fashion, plaza, { x: 3072, y: 1280 }, { x: 3072, y: 1440 }]) {
    const path = routeTo(seam, target);
    assert.deepEqual(path.at(-1), target);
    assert(path.every(p => p.x > 2450 && p.x < 3700), 'unnecessary detour around the crossing');
  }
  assert(!onPath({ x: 2947, y: 1280 }), 'asphalt beside the crossing stays closed');
  assert(!onPath({ x: 2600, y: 1280 }), 'traffic lane outside the crossing stays closed');
  assert(!onPath({ x: 3500, y: 960 }), 'shop walls stay closed');
});

test('Street lessons rotate, require the right door and reward once even across reloads', () => {
  const { doors, venues } = require(root + '../thanh-pho-dodo/districts');
  const { lesson, visitXp } = require(root + '../thanh-pho-dodo/visits');
  assert.match(lesson('library', 2).prompt.pinyin, /huán shū/);
  assert.equal(word(venues.music.name).pinyin, 'qín háng');
  assert.equal(word(venues.buns.name).pinyin, 'bāo zi pù');
  const play = (g, key) => pixel.playCity(g, g.rev, key);
  for (const id of Object.keys(venues)) {
    const answers = new Set();
    for (const day of [1, 2, 3]) {
      const task = lesson(id, day);
      answers.add(task.answer);
      assert(task.prompt.pinyin && task.prompt.vi && task.prompt.text.includes(task.answer));
      assert.equal(task.choices.length, 3);
      const { x, y } = doors[id];
      const key = 'dodo:visit:' + id + ':' + x + ':' + y + ':';
      let g = { ...pixel.startCity(), day };
      assert.equal(play(g, 'dodo:visit:' + id + ':580:550:' + task.answer), g);
      assert.equal(play(g, key + 'other'), g);
      g = cityAction(g, key + task.choices.find(c => c.text !== task.answer).text);
      assert.equal(g.xp, 0);
      assert.equal(play(g, key + task.answer), g);
      g = cityAction(g, key + recallKey(task.prompt));
      assert.equal(visitXp(g, id), 0);
      g = cityAction(g, key + task.answer);
      assert.equal(g.at, 'home');
      assert.equal(g.queue.length, 0);
      assert.equal(g.words[task.answer].right, 1);
      assert.equal(g.xp, 14);
      assert.equal(visitXp(g, id), g.xp);
      assert.equal(play(g, key + task.answer), g);
    }
    assert.equal(answers.size, 3);
  }
});

test('Dodo sends players beyond the center from day two and keeps old unfinished routes', () => {
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  const day = { ...pixel.startCity(), day: 2 };
  const old = { ...day, dodoQuests: { places: { day: 2, found: ['tea'] } } };
  const legacy = quest(pixel.resumeCity(restore(JSON.stringify(old))), 'places');
  assert.deepEqual(legacy.targets.map(t => t.key), ['tea', 'road', 'restaurant']);
  assert.equal(legacy.found, 1);
  let g = cityAction(day, 'dodo:accept:places:500:570');
  assert.deepEqual(quest(g, 'places').targets.map(t => t.key), ['bakery', 'books', 'florist']);
  for (const id of ['bakery', 'books', 'florist']) g = cityAction(g, 'dodo:find:places:' + id);
  assert.equal(quest(g, 'places').status, 'ready');
});

test('Dạo phố counts passing each assigned door once even when another landmark shares it', () => {
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  const { SITE_ANCHORS: sites, tourStop } = require(root + '../thanh-pho-dodo/newCityLayout');
  for (let day = 1; day <= 10; day++) {
    const start = { ...pixel.startCity(), day };
    assert.equal(tourStop(sites.buns, sites, quest(start, 'places')), undefined);
    let g = cityAction(start, 'dodo:accept:places:500:570');
    g = cityAction(g, 'dodo:accept:shops:500:570');
    const route = () => quest(g, 'places');
    assert.equal(tourStop(sites.home, sites, route()), undefined);
    for (const { key } of route().targets) {
      const site = sites[key];
      const passing = { x: site.doorX - 25, y: site.doorY + 10 };
      assert.equal(tourStop(passing, sites, route()), key);
      const action = 'dodo:find:places:' + key;
      g = cityAction(g, action);
      assert.equal(tourStop(site, sites, route()), undefined);
      assert.equal(pixel.playCity(g, g.rev, action), g);
    }
    assert.equal(route().status, 'ready');
    assert.equal(quest(g, 'shops').found, 0);
    assert.equal(tourStop(sites.buns, sites, route()), undefined);
    g = cityAction(g, 'dodo:claim:places:500:570');
    assert.equal(route().status, 'claimed');
  }
});

test('Dạo phố tracks the tea shop and the inn in the east on foot and directs players back to Dodo at 3/3', () => {
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  const { SITE_ANCHORS: sites, tourStop, isWalkable } = require(root + '../thanh-pho-dodo/newCityLayout');
  const { storyView } = require(root + '../thanh-pho-dodo/windowStory');
  let g = cityAction({ ...pixel.startCity(), day: 4 }, 'dodo:accept:places:500:570');
  const walk = (x, y) => {
    assert(isWalkable(x, y), x + ':' + y);
    const stop = tourStop({ x, y }, sites, quest(g, 'places'));
    if (stop) g = cityAction(g, 'dodo:find:places:' + stop);
  };
  for (let x = 430; x <= 710; x += 8) walk(x, 369);
  assert.deepEqual(g.dodoQuests.places.found, ['teashop']);
  for (let x = 718; x <= 1134; x += 8) walk(x, 400);
  for (let y = 400; y <= 704; y += 8) walk(1134, y);
  for (let x = 1134; x <= 1300; x += 8) walk(x, 704);
  assert.deepEqual(g.dodoQuests.places.found, ['teashop', 'hotel']);
  withGameComponents(render => {
    const { QuestTracker } = require(root + '../thanh-pho-dodo/DodoBoard');
    const tracker = () => render(QuestTracker, { story: storyView(g), pin: 'places', quests: [quest(g, 'places')] });
    assert.match(tracker(), /Dạo phố · Bánh bao.*2\/3/);
    assert.equal(tourStop(sites.restaurant, sites, quest(g, 'places')), undefined);
    const last = tourStop({ x: sites.buns.doorX, y: sites.buns.doorY }, sites, quest(g, 'places'));
    assert.equal(last, 'buns');
    g = cityAction(g, 'dodo:find:places:' + last);
    assert.match(tracker(), /Dạo phố · Gặp Dodo nhận thưởng.*3\/3/);
  });
});

test('Dạo phố follows moved doors and restores missing stops from today’s lessons', () => {
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  const { doors } = require(root + '../thanh-pho-dodo/districts');
  const { lesson } = require(root + '../thanh-pho-dodo/visits');
  const { SITE_ANCHORS: sites, tourStop } = require(root + '../thanh-pho-dodo/newCityLayout');
  const start = { ...pixel.startCity(), day: 2 };
  const accept = g => cityAction(g, 'dodo:accept:places:500:570');
  const { x, y } = doors.florist;
  const visit = g => cityAction(g, ['dodo', 'visit', 'florist', x, y, lesson('florist', g.day).answer].join(':'));
  const moved = { ...sites, florist: { ...sites.florist, x: 130, y: 100, doorX: 140, doorY: 200 } };
  const route = quest(accept(start), 'places');
  assert.equal(tourStop(sites.florist, moved, route), undefined);
  assert.equal(tourStop({ x: 140, y: 220 }, moved, route), 'florist');
  assert.deepEqual(accept(visit(start)).dodoQuests.places.found, ['florist']);
  const old = visit(accept(start));
  assert.deepEqual(old.dodoQuests.places.found, ['florist']);
  old.dodoQuests.places.found = ['books'];
  const resumed = pixel.resumeCity(restore(JSON.stringify(old)));
  assert.deepEqual(resumed.dodoQuests.places.found, ['books', 'florist']);
  assert.equal(pixel.resumeCity(resumed).dodoQuests.places.found.length, 2);
  assert.equal(resumed.xp, old.xp);
});

test('Each resident has their own name, sprite and three distinct bilingual lines', () => {
  const { people, spritePosition } = require(root + '../thanh-pho-dodo/residents');
  const { districtAt } = require(root + '../thanh-pho-dodo/districts');
  assert.equal(people.length, 43);
  for (const getKey of [p => p.name.vi, p => p.name.text, p => spritePosition(p.tile)]) {
    assert.equal(new Set(people.map(getKey)).size, people.length);
  }
  for (let district = 0; district < 4; district++) {
    assert(people.filter(p => districtAt(p) === district).length >= 10);
  }
  const texts = new Set();
  for (const person of people) {
    assert(person.tile >= 1 && person.tile <= 43);
    assert.equal(person.lines.length, 3);
    for (const line of person.lines) {
      assert(line.vi && line.pinyin && line.text);
      assert(!texts.has(line.text), line.text);
      texts.add(line.text);
    }
  }
  assert.match(people[0].lines[2].pinyin, /yǒu kòng/);
  assert.match(people[15].lines[2].pinyin, /huán shū/);
});

test('Neighbor tours cover the roster before repeating and preserve both earlier save formats', () => {
  const { people, quest } = require(root + '../thanh-pho-dodo/quests');
  const targets = g => quest(g, 'neighbors').targets.map(t => t.key);
  const sequence = [];
  for (let day = 1; day <= 15; day++) {
    const g = { ...pixel.startCity(), day };
    const accepted = cityAction(g, 'dodo:accept:neighbors:500:570');
    assert.deepEqual(targets(accepted), targets(g));
    sequence.push(...targets(g));
  }
  assert.equal(new Set(sequence.slice(0, people.length)).size, people.length);
  assert.deepEqual(sequence.slice(people.length), sequence.slice(0, 2));
  // Day 26 wraps around to the first resident in the previous 26-person list.
  for (const [expanded, expected] of [[false, ['633', '1155', '797']], [true, ['2771', '389', '1155']]]) {
    const neighbors = { day: 26, expanded, found: [expected[1]] };
    const g = { ...pixel.startCity(), day: 27, dodoQuests: { neighbors } };
    const resumed = pixel.resumeCity(restore(JSON.stringify(g)));
    assert.deepEqual(targets(resumed), expected);
    assert.equal(quest(resumed, 'neighbors').found, 1);
  }
  const g = cityAction(pixel.startCity(), 'dodo:accept:neighbors:500:570');
  g.dodoQuests.neighbors.residents = ['389', '633', 'missing'];
  assert.equal(pixel.resumeCity(g).dodoQuests.neighbors, undefined);
});

test('Dodo waits beside the front door without taking over the home entrance', () => {
  const { cityArea, doors, nearby } = require(root + '../thanh-pho-dodo/districts');
  const { dodo, meetingPoint, nearDodo } = require(root + '../thanh-pho-dodo/quests');
  assert.equal(nearby(doors.home), 'home');
  assert(!nearDodo(doors.home));
  assert(cityArea.onPath(dodo));
  assert(nearDodo(meetingPoint));
  for (const door of Object.values(doors)) {
    assert.equal(cityArea.routeTo(door, meetingPoint).at(-1), meetingPoint);
  }
});

test('Dodo rewards a quest once, only in person, and does not replace an unfinished quest overnight', () => {
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  const { total } = require(root + 'wallet');
  let g = pixel.startCity();
  const refuse = key => assert.equal(pixel.playCity(g, g.rev, key), g, key);
  const accept = 'dodo:accept:items:500:570', claim = 'dodo:claim:items:500:570';
  const item = key => 'dodo:find:items:' + key;
  refuse('dodo:accept:items:1628:550');
  refuse('dodo:accept:unknown:500:570');
  refuse(item('牙刷'));
  g = cityAction(g, accept);
  const ids = quest(g, 'items').targets.map(t => t.key);
  refuse(accept);
  refuse(claim);
  refuse(item('wrong'));
  g = cityAction(g, item(ids[1]));
  refuse(item(ids[1]));
  g = cityAction(g, 'sleep');
  refuse(item(ids[0]));
  g = cityAction(g, 'tomorrow');
  assert.deepEqual(quest(g, 'items').targets.map(t => t.key), ids);
  assert.equal(quest(g, 'items').found, 1);
  g = cityAction(cityAction(g, item(ids[2])), item(ids[0]));
  const q = quest(g, 'items');
  assert.equal(q.status, 'ready');
  refuse('dodo:claim:items:580:550');
  const prior = g;
  g = cityAction(g, claim);
  assert.equal(quest(g, 'items').status, 'claimed');
  assert.equal(total(g.wallet), total(prior.wallet) + q.coins);
  assert.equal(g.today.plus, prior.today.plus + q.coins);
  assert.equal(g.xp, prior.xp + q.xp);
  assert.equal(g.today.xp, prior.today.xp + q.xp);
  refuse(claim);
  refuse(accept);
  g = cityAction(cityAction(g, 'sleep'), 'tomorrow');
  assert.equal(quest(g, 'items').status, 'available');
  g = cityAction(g, accept);
  assert.equal(quest(g, 'items').found, 0);
  assert.notDeepEqual(quest(g, 'items').targets.map(t => t.key), ids);
});

test('New item hunts grow from three to seven objects, cover every room and preserve accepted lists',()=>{
  const {quest,morningQuests}=require(root+'../thanh-pho-dodo/quests');
  const {furniture}=require(root+'homeMotion');
  const all=new Set();
  for(let day=1;day<=12;day++){
    let g={...pixel.startCity(),day};
    const keys=()=>quest(g,'items').targets.map(t=>t.key);
    const expected=keys();
    const n=day<3?3:day<7?5:7;
    assert.equal(new Set(expected).size,n);
    if(day%2)morningQuests(g);
    else g=cityAction(g,'dodo:accept:items:500:570');
    assert.deepEqual(keys(),expected);
    g=cityAction(g,'dodo:find:items:'+expected[0]);
    g=cityAction(cityAction(g,'sleep'),'tomorrow');
    assert.deepEqual(keys(),expected);
    for(const key of expected.slice(1))g=cityAction(g,'dodo:find:items:'+key);
    assert.equal(quest(g,'items').status,'ready');
    const reward=cityAction(g,'dodo:claim:items:500:570');
    assert.equal(reward.xp-g.xp,80+(n-3)*20);
    assert.equal(total(reward.wallet)-total(g.wallet),50+(n-3)*10);
    expected.forEach(k=>all.add(k));
  }
  assert.deepEqual(all,new Set(furniture.flatMap(f=>f.items.map(i=>i.phrase.text))));
  const old={...pixel.startCity(),day:10,dodoQuests:{items:{day:7,found:['闹钟','牙刷','冰箱']}}};
  assert.equal(quest(pixel.resumeCity(old),'items').status,'ready');
});

test('A damaged Dodo task does not prevent opening a save or discard another objective', () => {
  const g = cityAction(pixel.startCity(), 'dodo:accept:items:500:570');
  g.dodoQuests.neighbors = { day: 0, found: null };
  const restored = pixel.resumeCity(restore(JSON.stringify(g)));
  assert.deepEqual(restored.dodoQuests, { items: { day: 1, found: [] } });
  assert.deepEqual(restored.wallet, g.wallet);
  assert.equal(restored.xp, g.xp);
});

test('Dodo tracks separate objectives for neighbors and destinations without launching a script', () => {
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  let g = cityAtLevel(4);
  for (const id of ['places', 'neighbors']) g = cityAction(g, 'dodo:accept:' + id + ':500:570');
  g = cityAction(g, 'market:bike');
  g = cityAction(g, 'enter:station:476:1088');
  assert.equal(quest(g, 'places').found, 2);
  assert.equal(quest(g, 'neighbors').found, 0);
  g = cityAction(g, 'dodo:find:places:cafe');
  for (const target of quest(g, 'neighbors').targets) {
    g = cityAction(g, 'dodo:find:neighbors:' + target.key);
  }
  assert.equal(quest(g, 'neighbors').status, 'ready');
  assert.equal(quest(g, 'places').status, 'ready');
  assert.equal(g.at, 'station');
  assert.deepEqual(g.queue, []);
});

test('DoDo clears unsupported activities and pending bills without erasing inventory', () => {
  const { locations } = require(root + 'travel');
  for (const at of Object.keys(locations)) {
    const old = { ...cityAtLevel(5), at, unlocked: [1, 20], queue: [legacyStep('pay-tea')],
      bill: { purpose: 'tea', item: '茶', price: 100, tray: { 100: 1 }, offered: 0 } };
    if (at === 'tea') old.teaTable = 1;
    const copy = JSON.stringify(old);
    const clean = pixel.resumeCity(restore(copy));
    assert.equal(JSON.stringify(old), copy);
    for (const key of ['xp','day','at','wallet','list','cart','fridge','fund','business','career','shifts','teaTable']) {
      assert.deepEqual(clean[key], old[key], key + ' at ' + at);
    }
    assert.deepEqual(clean.unlocked, []);
    assert.deepEqual(clean.queue, []);
    assert.equal(clean.route, null);
    assert.equal(clean.bill, null);
  }
});

test('DoDo has direct transit and optional activities. Cancelling a drink never charges the wallet', () => {
  const start = cityAtLevel(5);
  const ride = cityAction(start, 'tea:bus');
  assert.equal(ride.at, 'tea');
  assert.equal(total(ride.wallet), total(start.wallet) - 20);
  assert.deepEqual(ride.queue, []);
  const order = cityAction(cityAction(ride, 'sit:2'), 'order:1');
  assert.equal(order.queue[0].id,'dodo-cash');
  const cancel = cityAction(cityAction(order,'@bill500'),'@leave');
  assert.deepEqual(cancel.wallet, ride.wallet);
  assert.equal(cancel.bill,null);
  const pay = cityAction(cityAction(order,'@bill500'),'付款');
  const paid = cityAction(pay, pay.queue[0].answer);
  assert.equal(total(paid.wallet), total(ride.wallet)-250);
  assert.deepEqual(paid.today.consumed,['珍珠奶茶']);
  assert.equal(cityAction(paid,'home:bike').at,'home');
  assert.equal(pixel.playCity(start, start.rev, 'cafe:walk'), start);
  assert.equal(pixel.playCity(start, start.rev, 'wake'), start);
  const invite = cityAction(start, 'invite');
  assert.equal(invite.today.meeting,true);
  assert.deepEqual(invite.queue,[]);
});

test('Free cart persists across visits, checks stock and charges only on settlement', () => {
  const { missing, goods, stock } = require(root + 'kitchen');
  assert.equal(Object.keys(goods).length, 103);
  assert.equal(new Set(stock.flat()).size, 103);
  const advance = pixel.playCity;
  const act = cityAction;
  let g = cityAtLevel(4);
  assert.equal(advance(g, g.rev, 'cart:+胡萝卜'), g);
  g.at = 'market';
  const cash = total(g.wallet);
  const pay = 'cart:pay:胡萝卜炒饭';
  for (const key of ['cart:pay:', 'cart:+toString', 'cart:-米饭', 'cart:+假货'])
    assert.equal(advance(g, g.rev, key), g);
  g = act(g, 'cart:+胡萝卜');
  assert.equal(advance(g,g.rev,pay),g);
  g = act(g, 'cart:+米饭');
  g = act(g, 'cart:+纸巾');
  g = act(g, 'cart:+纸巾');
  g = act(g, 'cart:-纸巾');
  g = restore(JSON.stringify(g));
  assert.deepEqual(g.cart, { 胡萝卜: 1, 米饭: 1, 纸巾: 1 });
  assert.deepEqual(missing(g, dishes[16][2], g.cart), {});
  for (const state of [
    {...g, wallet:{}}, {...g, bag:{needPaste:1}}, {...g, list:{鸡蛋:1}},
    {...g, cart:{鸡蛋:7}}, {...g, xp:0}, {...g, report:true},
  ]) assert.equal(advance(state,state.rev,pay),state);
  assert.equal(advance(g, g.rev, 'cart:pay:红烧肉'),g);
  const price = cost(g.cart,g);
  g = act(g,pay);
  assert.equal(g.bill.price,price);
  assert.equal(total(g.wallet),cash);
  assert(!g.fridge.胡萝卜);
  assert.equal(advance(g,g.rev,'cart:+牛肉'),g);
  g = act(act(g,'@bill1000'),'付款');
  if (g.bill) g = act(g, g.queue[0].answer);
  assert.equal(total(g.wallet),cash-price);
  assert.equal(g.bag.纸巾,1);
  assert.equal(g.bag.胡萝卜,1);
  assert.equal(g.fridge.胡萝卜,undefined);
  assert.equal(g.fridge.纸巾,undefined);
  assert.equal(advance(g,g.rev,'cart:+米饭'),g);
  assert.equal(advance(g,g.rev,'stow:all'),g);
  g = act(g, 'home:bike');
  assert.equal(g.at,'home');
  assert.deepEqual(missing(g, dishes[16][2]), {});
  g = act(g, 'stow:胡萝卜');
  assert.equal(g.fridge.胡萝卜,1);
  assert.equal(g.bag.胡萝卜,undefined);
  assert.equal(g.bag.米饭,1);
  assert.equal(advance(g,g.rev,'stow:胡萝卜'),g);
  g = act(g,'stow:all');
  assert.equal(g.fridge.米饭,1);
  assert.equal(g.bag.纸巾,1);
  assert.equal(g.fridge.纸巾,undefined);
  assert.equal(advance(g,g.rev,'stow:all'),g);
  assert.equal(total(g.wallet),cash-price);
  g = act(g,'cook');
  g = act(g,g.queue[0].answer);
  assert.equal(g.today.cooking,true);
  assert.equal(g.fridge.胡萝卜,0);
});

test('Old fridge stock remains intact. Only paid food transfers and replanning counts the bag', () => {
  const { bagFood } = require(root + 'kitchen');
  const advance = pixel.playCity;
  const old = cityAtLevel(4);
  old.today.shopping = true;
  old.fridge.鸡蛋 = 7;
  old.bag = { 牙膏: 1, 手机: 1 };
  const home = restore(JSON.stringify(old));
  assert.deepEqual(bagFood(home), []);
  assert.equal(advance(home,home.rev,'stow:all'),home);
  assert.equal(home.fridge.鸡蛋,7);
  home.bag.鸡蛋 = 2;
  home.bag.黄瓜 = 1;
  home.cart = { 胡萝卜: 1 };
  home.today.shopping = false;
  const plan = advance(home,home.rev,'plan:17');
  assert.equal(plan.recipe,'黄瓜炒鸡蛋');
  assert.deepEqual(plan.list,{});
  for (const key of ['牙膏','手机','胡萝卜','toString','']) {
    assert.equal(advance(home,home.rev,'stow:'+key),home);
  }
  const stored = restore(JSON.stringify(advance(home,home.rev,'stow:all')));
  assert.deepEqual(stored.bag,old.bag);
  assert.deepEqual(stored.cart,home.cart);
  assert.equal(stored.fridge.鸡蛋,9);
  assert.equal(stored.fridge.黄瓜,1);
  assert.equal(advance(stored,home.rev,'stow:all'),stored);
  assert.equal(advance(stored,stored.rev,'stow:all'),stored);
});

function withGameComponents(run) {
  const { createElement } = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  const oldStyle = require.extensions['.css'], oldComponent = require.extensions['.tsx'];
  require.extensions['.css'] = m => { m.exports = {}; };
  require.extensions['.tsx'] = require.extensions['.ts'];
  try {
    run((component, props) => renderToStaticMarkup(createElement(component, props)));
  } finally {
    if (oldStyle) require.extensions['.css'] = oldStyle;
    else delete require.extensions['.css'];
    if (oldComponent) require.extensions['.tsx'] = oldComponent;
    else delete require.extensions['.tsx'];
  }
}

test('Dodo uses the street sprite on the map and changes expression for practice and rewards', () => {
  withGameComponents(render => {
    const { QuestBoard, QuestGiver } = require(root + '../thanh-pho-dodo/DodoBoard');
    const { quest } = require(root + '../thanh-pho-dodo/quests');
    const { storyView } = require(root + '../thanh-pho-dodo/windowStory');
    const g = pixel.startCity();
    const items = quest(g, 'items');
    const props = { g, story: storyView(g), pin: 'items', quests: [items], talking: true };
    const sprite = render(QuestGiver, props);
    assert.match(sprite, /data-pose="map"/);
    assert.match(sprite, /game\/anim\/dodo(-winter)?\.webp/);
    assert.match(render(QuestBoard, { ...props, tab: 'daily' }), /data-pose="guide"/);
    assert.match(render(QuestBoard, { ...props, tab: 'study' }), /data-pose="curious"/);
    const ready = { ...items, status: 'ready' };
    assert.match(render(QuestBoard, { ...props, tab: 'daily', quests: [ready] }), /data-pose="happy"/);
  });
});

test('DoDo buildings render at 80% with signs above the same entrances and an unscaled fountain', () => {
  withGameComponents(render => {
    const { districts, districtSites, doors, entranceAt } = require(root + '../thanh-pho-dodo/districts');
    const { lots, DistrictArt } = require(root + '../thanh-pho-dodo/DistrictArt');
    for (let zone = 0; zone < 4; zone++) {
      const district = districts[zone];
      for (const winter of [true, false]) {
        const html = render(DistrictArt, { zone, winter });
        assert(html.includes(winter ? district.winter : district.image));
        for (const id of districtSites[zone]) {
          assert(html.includes('-' + (id === 'fashion' ? 'front' : id) + ')"'), 'missing contour for ' + id);
        }
        assert.equal((html.match(/scale\(0\.8\)/g) ?? []).length, zone === 0 ? 8 : 9);
      }
      for (const id of districtSites[zone]) {
        const lot = lots[id];
        const door = doors[id];
        const center = door.x - district.x;
        assert(Math.abs(lot.left + (center - lot.x) * lot.scale - center) < 0.001);
        assert(lot.label > district.y + lot.top && lot.label < district.y + lot.top + lot.h * lot.scale);
        assert.equal(entranceAt(door), id);
        if (lot.y === 0) assert.equal(entranceAt({ x: door.x, y: district.y + 490 }), id);
      }
    }
    assert.equal(lots.road.scale, 1);
  });
});

test('The dress shop has two complete gardens and a walkable forecourt clear of the road', () => {
  withGameComponents(render => {
    const { cityArea, doors, entranceAt, roads } = require(root + '../thanh-pho-dodo/districts');
    const { DistrictArt, lots } = require(root + '../thanh-pho-dodo/DistrictArt');
    const lot = lots.fashion;
    const edge = lot.top + lot.h * lot.scale;
    assert(roads[0].top - edge >= 80);
    for (const x of [3300, 3860]) {
      assert(!cityArea.onPath({ x, y: edge - 42 }), 'planter must block walking');
      assert(!cityArea.onPath({ x, y: lot.top + 50 }), 'roof must block walking');
    }
    for (let x = 3072; x <= 4000; x += 4) assert(cityArea.onPath({ x, y: edge + 12 }));
    assert.equal(entranceAt({ x: doors.fashion.x, y: edge + 12 }), 'fashion');
    for (const winter of [true, false]) {
      const html = render(DistrictArt, { zone: 1, winter });
      assert(html.includes('translate(1024 0) scale(-1 1)'));
      assert(html.includes('-garden'));
    }
  });
});

test('Each pair of districts shares one continuous road and five walkable crossings in either season', () => {
  withGameComponents(render => {
    const { block, cityArea, districts, roads } = require(root + '../thanh-pho-dodo/districts');
    const { DistrictArt } = require(root + '../thanh-pho-dodo/DistrictArt');
    for (const [index, road] of roads.entries()) {
      const zone = index * 2;
      for (const winter of [true, false]) {
        const html = render(DistrictArt, { zone, winter, paired: true });
        assert(html.includes('viewBox="0 0 6144 2048"'));
        const paving = html.match(/<rect [^>]*fill="url\(#[^"]+-paving\)"[^>]*>/g);
        assert.equal(paving.length, 1);
        assert(paving[0].includes('width="' + 2 * block.width + '"'));
        for (const tile of districts.slice(zone, zone + 2)) assert(html.includes(winter ? tile.winter : tile.image));
        const strips = html.match(/<rect [^>]*fill="url\(#[^"]+-asphalt\)"[^>]*>/g);
        assert.equal(strips.length, 1);
        assert(strips[0].includes('width="' + 2 * block.width + '"'));
        assert(strips[0].includes('height="' + (road.bottom - road.top) + '"'));
      }
      assert.equal(road.crossings.length, 5);
      for (const [left, right] of road.crossings) {
        const x = (left + right) / 2;
        for (let y = road.top - 4; y <= road.bottom + 4; y++) assert(cityArea.onPath({ x, y }));
      }
    }
    // A continuous curbside walk past the cafe, crossing and clothing shop.
    for (let x = 2636; x <= 3586; x++) assert(cityArea.onPath({ x, y: 1224 }));
  });
});

test('Christmas mode switches all city tiles and snowfall without moving residents or modifying progress', () => {
  withGameComponents(render => {
    const { City } = require(root + 'City');
    const { CityMenu } = require(root + '../thanh-pho-dodo/CityMenu');
    const { districts, garden } = require(root + '../thanh-pho-dodo/districts');
    const g = pixel.startCity();
    g.weather = 1;
    const saved = JSON.stringify(g);
    for (const winter of [true, false]) {
      const html = render(City, { g, winter, pin: 'story', muted: true, paused: false });
      const menu = render(CityMenu, { game: g, winter, sync: { status: 'guest' } });
      assert(menu.includes('href="/"') && menu.includes('首页'));
      assert(!menu.includes('Chọn game'));
      for (const tile of [...districts, garden]) {
        assert(html.includes(winter ? tile.winter : tile.image));
        assert(!html.includes(winter ? tile.image : tile.winter));
      }
      assert.equal(html.includes('data-weather="1"'), !winter);
      assert.equal(html.includes('🎄 Cây thông'), winter);
      assert.equal((html.match(/aria-label="Trò chuyện/g) ?? []).length, 43);
      for (const scene of [menu, html]) {
        assert.equal(scene.includes('<canvas'), winter);
        assert(scene.includes('aria-checked="' + winter + '"'));
      }
    }
    assert.equal(JSON.stringify(g), saved);
  });
});

test('Market renders every new illustration and hides the active order until the learner asks for text', () => {
  withGameComponents(render => {
    const { MarketShop } = require(root + 'MarketShop');
    const { Product } = require(root + 'Product');
    const { arrivals, goods } = require(root + 'kitchen');
    const { StoryPanel } = require(root + '../thanh-pho-dodo/StoryBook');
    const { storyView } = require(root + '../thanh-pho-dodo/windowStory');
    const { StudyPanel } = require(root + '../thanh-pho-dodo/StudyPanel');
    const { shoppingRequest } = require(root + '../thanh-pho-dodo/fruitOrder');
    let g = cityAction(cityAtLevel(4), 'market:bike');
    const html = render(MarketShop, { g, shelf: -2, needs: {}, dish: '' });
    assert.equal((html.match(/<article/g) || []).length, 20);
    const art = new Set();
    for (const name of arrivals) {
      const image = render(Product, { name });
      assert(image.includes('<svg') || image.includes('<i '), name);
      art.add(image);
      assert(html.includes(word(goods[name].name).vi));
    }
    assert.equal(art.size, 20);
    g.dodoStory = { claimed: 2, active: true, marks: [], mistakes: 0 };
    g = cityAction(cityAction(g, 'hunt:fruit'), 'dodo:study:mode:listen');
    const story = storyView(g);
    const line = shoppingRequest(g.list).text;
    assert(!render(StoryPanel, { g, story, muted: false }).includes(line));
    assert(render(StoryPanel, { g, story, muted: true }).includes(line));
    g = cityAction(g, 'dodo:study:basket');
    const prompt = shoppingRequest(g.dodoStudy.basket.list).text;
    assert(!render(StudyPanel, { g, muted: false }).includes(prompt));
    assert(render(StudyPanel, { g, muted: true }).includes(prompt));
  });
});

test('20 new products cover all eight aisles and can be paid, reloaded and stored together', () => {
  const { arrivals, goods, stock, orderLine } = require(root + 'kitchen');
  assert.equal(arrivals.length, 20);
  assert.equal(new Set(arrivals.map(k => goods[k].section)).size, 8);
  let g = cityAction(cityAtLevel(4), 'market:bike');
  const before = total(g.wallet);
  for (const k of arrivals) {
    const item = goods[k];
    assert(stock[item.section].includes(k));
    assert(word(item.name).vi && word(item.name).pinyin);
    assert.equal(orderLine(k, 2), '两' + item.unit + k);
    assert(item.price > 0 && item.tile >= 83);
    g = cityAction(g, 'cart:+' + k);
  }
  const price = cost(g.cart, g);
  for (const key of ['cart:pay:', '@bill1000', '付款']) g = cityAction(g, key);
  if (g.bill) g = cityAction(g, g.queue[0].answer);
  assert.equal(total(g.wallet), before - price);
  g = cityAction(cityAction(g, 'home:bike'), 'stow:all');
  for (const k of arrivals) assert.equal((goods[k].section === 6 ? g.bag : g.fridge)[k], 1, k);
});

test('DoDo uses one six-fruit order for both entrances, speech, cart, receipt and partial storage', () => {
  const { fruitNames, shoppingRequest } = require(root + '../thanh-pho-dodo/fruitOrder');
  const { storyView } = require(root + '../thanh-pho-dodo/windowStory');
  const { orderLine, drawFruitOrder } = require(root + 'kitchen');
  const seeds = { seed: 321 };
  const all = new Set();
  for (let i = 0; i < 80; i++) {
    const list = drawFruitOrder(seeds, 6);
    assert.equal(Object.keys(list).length, 6);
    for (const [k, n] of Object.entries(list)) {
      all.add(k);
      assert(n >= 1 && n <= 4);
      assert(shoppingRequest(list).text.includes(orderLine(k, n)));
    }
  }
  assert.deepEqual(all, new Set(fruitNames));
  for (const place of ['home', 'market']) {
    let g = cityAtLevel(4);
    g.dodoStory = { claimed: 2, active: true, marks: [], mistakes: 0 };
    g.bag.needPaste = 1;
    g.at = place;
    g = cityAction(g, place === 'home' ? 'plan:-1' : 'hunt:fruit');
    const list = { ...g.list };
    assert.equal(Object.keys(list).length, 7);
    assert.equal(list.牙膏, 1);
    if (place === 'home') g = cityAction(g, 'market:bike');
    g = cityAction(g, 'shop');
    assert.equal(g.queue[0].prompt.text, shoppingRequest(list).text);
    for (const k of Object.keys(list)) {
      g = cityAction(g, k);
      const correct = g.queue[0].answer;
      if (!Object.keys(g.cart).length) {
        const wrong = g.queue[0].choices.find(c => c.text !== correct).text;
        g = cityAction(g, wrong);
        assert(g.feedback.includes(correct + '，不是' + wrong));
        assert.equal(g.queue[0].value, k);
        assert.deepEqual(g.cart, {});
        assert(g.dodoStudy.pages[2].retry);
        assert.equal(pixel.playCity(g, g.rev, correct), g);
        g = cityAction(g, recallKey(g.queue[0].prompt));
        assert.deepEqual(g.cart, {});
      }
      g = cityAction(g, correct);
    }
    for (const key of ['收银区', '@bill1000', '付款']) g = cityAction(g, key);
    if (g.bill) g = cityAction(g, g.queue[0].answer);
    delete list.牙膏;
    assert.deepEqual(g.dodoStory.receipt, list);
    g = cityAction(g, 'home:bike');
    for (const k of Object.keys(list).slice(0, 5)) g = cityAction(g, 'stow:' + k);
    assert(storyView(g).note.includes('5/6'));
    assert.equal(storyView(g).status, 'active');
    g = cityAction(g, 'stow:all');
    assert.equal(storyView(g).status, 'ready');
    assert.equal(g.bag.牙膏, 1);
  }
});

test('DoDo practice basket works at level one, keeps errors and never touches the city inventory or RNG', () => {
  const { duePages } = require(root + '../thanh-pho-dodo/cityStudy');
  const { fruitNames } = require(root + '../thanh-pho-dodo/fruitOrder');
  const initial = pixel.startCity();
  let g = initial;
  const run = action => { g = cityAction(g, 'dodo:study:' + action); };
  run('mode:listen');
  run('basket');
  const list = g.dodoStudy.basket.list;
  assert.equal(Object.keys(list).length, 6);
  run('pick:' + fruitNames.find(k => !list[k]));
  const reviewItem = () => run('answer:' + recallKey(require(root + '../thanh-pho-dodo/cityStudy').basketRecall(g.dodoStudy.basket)));
  reviewItem();
  for (const [k, n] of Object.entries(list).reverse()) {
    run('heard');
    run('pick:' + k);
    if (!g.dodoStudy.basket.picked.length) {
      run('count:6');
      assert.equal(g.dodoStudy.basket.selected, k);
      reviewItem();
    }
    run('count:' + n);
    assert.equal(pixel.playCity(g, g.rev, 'dodo:study:pick:' + k), g);
  }
  assert.equal(g.dodoStudy.basket.first, 5);
  assert.equal(g.dodoStudy.listen, 5);
  assert.deepEqual(duePages(g), [2, 3]);
  run('basket');
  assert.notDeepEqual(g.dodoStudy.basket.list, list);
  run('back');
  const { rev, dodoStudy, ...world } = g;
  assert.deepEqual({ ...world, rev: initial.rev }, initial);
  assert.equal(pixel.resumeCity({ ...g, dodoStudy: { ...dodoStudy, basket: {} } }).dodoStudy, undefined);
  assert.equal(pixel.restartCity(g).dodoStudy, undefined);
});

test('DoDo distinguishes a wrong amount from a wrong word or classifier in dialogues', () => {
  const cases = [[2, '两杯橙汁', 'word'], [3, '三个苹果', 'number'], [3, '两根苹果', 'unit'],
    [5, '三点在银行见', 'word'], [7, '取五百元', 'word'], [7, '存五十元', 'number'],
    [9, '月租三千元', 'number'], [10, '赚了六十元', 'number']];
  for (const [id, response, type] of cases) {
    let g = cityAction(pixel.startCity(), 'dodo:study:open:' + id);
    g = cityAction(g, 'dodo:study:answer:' + response);
    assert.equal(pixel.playCity(g, g.rev, 'dodo:study:answer:' + response), g);
    assert.equal(g.dodoStudy.errors[type], 1, response);
    assert.equal(g.dodoStudy.pages[id].retry, true);
  }
});

test('Study reviews mistakes without sleeping and awards stamps only for two independent variants', () => {
  const { duePages } = require(root + '../thanh-pho-dodo/cityStudy');
  const { practiceCards } = require(root + '../thanh-pho-dodo/practiceCards');
  let g = pixel.startCity();
  const run = action => { g = cityAction(g, 'dodo:study:' + action); };
  run('open:3');
  run('answer:两根苹果');
  assert.equal(g.dodoStudy.errors.unit, 1);
  run('back');
  run('open:3');
  assert.equal(pixel.playCity(g, g.rev, 'dodo:study:answer:两个苹果'), g);
  run('answer:@recall=两个苹果');
  assert.equal(g.dodoStudy.card.done, false);
  run('answer:两个苹果');
  assert.deepEqual(duePages(g), [3]);
  assert.equal(g.dodoStudy.pages[3].learned, 0);
  run('back');
  run('mode:speak');
  for (let id = 1; id <= 10; id++) {
    for (let turn = 0; turn < 2; turn++) {
      run('open:' + id);
      const q = practiceCards[id - 1][g.dodoStudy.card.variant];
      assert.equal(new Set(q.choices.map(c => c.text)).size, q.choices.length);
      const answer = 'answer:' + q.parts.join('/');
      run(answer);
      assert.equal(pixel.playCity(g, g.rev, 'dodo:study:' + answer), g);
      assert.equal(g.dodoStudy.pages[id].learned === 3, turn === 1);
    }
    run('back');
  }
  assert.deepEqual(duePages(g), []);
  assert.equal(duePages({ ...g, day: g.day + 4 }).length, 3);
  run('open:1');
  run('answer:里/冰箱/在/放');
  assert.equal(g.dodoStudy.errors.order, 1);
  assert.equal(g.xp, 0);
  assert.equal(g.dodoStory, undefined);
});

test('Mixed shopping challenges allow four, six or eight distinct aisles from home or the supermarket',()=>{
  const {goods}=require(root+'kitchen');
  for(const n of [4,6,8])for(const home of [true,false])for(const toothpaste of [true,false]){
    let g=cityAtLevel(4);
    if(toothpaste)g.bag.needPaste=1;
    if(!home)g.at='market';
    const key=home?'plan:'+(-n/2):n===4?'hunt:mixed':'hunt:mixed'+n;
    assert(pixel.cityCommands(g).some(c=>c.key===key && c.label.includes(n+' quầy')));
    g=cityAction(g,key);
    const keys=Object.keys(g.list);
    assert.equal(keys.length,n);
    assert.equal(new Set(keys.map(k=>goods[k].section)).size,n);
    if(toothpaste)assert.equal(g.list.牙膏,1);
    if(home)g=cityAction(g,'market:bike');
    g=cityAction(g,'shop');
    for(const k of keys){
      g=cityAction(g,k);
      g=cityAction(g,g.queue[0].answer);
    }
    assert.deepEqual(g.cart,g.list);
    assert.equal(g.queue[0].answer,'收银区');
  }
});

test('Only the initial basket announces a complete order, never a quantity or a partial basket', () => {
  const { newShoppingOrder, shoppingRequest } = require(root + '../thanh-pho-dodo/fruitOrder');
  for (const task of ['hunt:fruit', 'hunt:mixed']) {
    let g = cityAction(cityAction(cityAction(cityAtLevel(4), 'market:bike'), task), 'shop');
    const first = newShoppingOrder(g, '');
    assert.ok(first);
    assert.equal(g.queue[0].prompt.text, shoppingRequest(g.list).text);
    assert.equal(newShoppingOrder(g, first), undefined);
    const key = Object.keys(g.list).at(-1);
    g = cityAction(g, key);
    assert.equal(newShoppingOrder(g, ''), undefined);
    g = cityAction(g, '@shelf');
    assert.equal(newShoppingOrder(g, first), undefined);
    g = cityAction(g, key);
    g = cityAction(g, g.queue[0].answer);
    assert.equal(newShoppingOrder(g, ''), undefined);
    assert.equal(newShoppingOrder(cityAction(cityAction(g, '@leave'), 'shop'), first), undefined);
  }
});

test('Every crosswalk warns at both curbs and charges only on red entry, using the displayed phase', () => {
  const { signals } = require(root + '../thanh-pho-dodo/districts');
  const { lightPhase, crossingAhead, redEntry, crossingFine } = require(root + '../thanh-pho-dodo/crossings');
  assert.equal(signals.length, 10);
  assert.equal(crossingFine, 50);
  const g = cityAtLevel(2);
  for (const s of signals) {
    const x = (s.left + s.right) / 2;
    for (const [y, dy] of [[s.top, 1], [s.bottom, -1]]) {
      const from = { x, y: y - dy * 3 }, to = { x, y: y + dy * 3 };
      assert.equal(crossingAhead(from), s);
      assert.equal(crossingAhead(to), undefined);
      for (let t = 0; t < 12; t++) {
        const red = lightPhase(t, s.delay) < 5;
        assert.equal(redEntry(from, to, t), red);
        assert(!redEntry(to, from, t));
        assert(!redEntry(to, to, t));
        assert(!redEntry(to, { x, y: to.y + dy }, t));
        const key = ['dodo', 'cross', x, from.y, x, to.y, t].join(':');
        const next = pixel.playCity(g, g.rev, key);
        if (!red) assert.equal(next, g);
        else {
          assert.equal(total(next.wallet), total(g.wallet) - crossingFine);
          assert.equal(next.today.incidents.length, 1);
          assert.equal(pixel.playCity(next, g.rev, key), next);
        }
      }
    }
  }
});

test('Red light debt survives a reload and preserves the planned grocery budget', () => {
  const { receive } = require(root + 'wallet');
  const { top, left } = require(root + '../thanh-pho-dodo/districts').signals[0];
  const g = cityAction(cityAtLevel(4), 'plan:-1');
  const reserved = cost(g.list, g) + g.reserve;
  g.wallet = change(reserved + 15);
  const next = cityAction(g, ['dodo', 'cross', left, top, left, top + 2, 0].join(':'));
  assert.equal(total(next.wallet), reserved);
  assert.equal(next.unpaidFines, 35);
  assert.match(next.feedback, /Vượt đèn đỏ/);
  receive(next, 'Thưởng', 100);
  assert.equal(next.unpaidFines, 0);
  assert.equal(total(next.wallet), reserved + 65);
});

test('The phone announces unlocked errands, the missing cat and the vocabulary shopping trip', () => {
  const { location } = require(root + '../thanh-pho-dodo/cityLife');
  withGameComponents(render => {
    const { Phone, PhoneButton } = require(root + '../thanh-pho-dodo/Phone');
    const g = pixel.startJourneyCity();
    const bell = () => render(PhoneButton,{g, winter:false, atScene:false});
    const inbox = (initial = '', at = 'home') => render(Phone,{g,initial,winter:false,p:location(at).point});
    assert.match(bell(),/面试穿的衣服/);
    assert.doesNotMatch(bell(),/小猫不见了/);
    assert.match(inbox(),/面试穿的衣服/);
    g.day = 2;
    assert.match(bell(),/小猫不见了/);
    assert.match(inbox(),/第2天 · Lv\.1/);
    g.dodoMissions50.completed = [1,2,3,4];
    g.xp = 460;
    assert.match(bell(),/2件物品待购买/);
    assert.match(inbox('#room'),/电饭锅/);
    g.dodoLife.houseWords = { riceCooker: 3 };
    assert.match(inbox('#room'),/Đến cửa hàng điện tử/);
    assert.match(inbox('#room','tech'),/Mua · ¥38/);
  });
});

test('The inbox times the answer at the destination, leaving travel and reviews untimed', () => {
  const { location, currentScene, catalog } = require(root + '../thanh-pho-dodo/cityLife');
  const { sceneSeconds, itinerary } = require(root + '../thanh-pho-dodo/adventures');
  for (const job of catalog.values()) {
    for (const branch of [0, 1]) for (const scene of itinerary(job, branch)) {
      assert.ok(sceneSeconds(scene) >= 20);
      if (scene.mode === 'arrange') assert.ok(sceneSeconds(scene) > 20);
    }
  }
  const g = cityAction(cityAtLevel(1), 'dodo:life:start:story-1:snow');
  const scene = currentScene(g);
  withGameComponents(render => {
    const { Phone } = require(root + '../thanh-pho-dodo/Phone');
    const show = p => render(Phone, { g, initial: 'story-1', winter: true, p });
    assert(!show({ x: 0, y: 0 }).includes('role="timer"'));
    const html = show(location(scene.at).point);
    assert.match(html, /role="timer"/);
    assert.ok(html.includes(sceneSeconds(scene) + 's'));
    assert.ok(html.includes('data-game-repeat'));
    assert.ok(html.includes('data-choice'));
  });
});

test('DoDo fruit hunt is free-order, can be paused and paid once without a scripted conversation', () => {
  let g = cityAction(cityAtLevel(4), 'market:bike');
  g = cityAction(cityAction(g, 'hunt:fruit'), 'shop');
  const list = { ...g.list };
  assert.equal(Object.keys(list).length, 6);
  const due = require(root + 'kitchen').cost(list, g);
  const cash = total(g.wallet);
  assert.equal(g.queue[0].type, 'hunt');
  let count = 0;
  for (const k of Object.keys(list).reverse()) {
    g = cityAction(g, k);
    const quantity = g.queue[0];
    assert.equal(quantity.value, k);
    g = cityAction(g, quantity.answer);
    if (++count === 1) {
      g = cityAction(g,'@leave');
      assert.equal(g.cart[k], list[k]);
      g = cityAction(g,'shop');
    }
  }
  assert.deepEqual(g.cart,list);
  g = cityAction(g,'收银区');
  g = cityAction(cityAction(g,'@bill1000'),'付款');
  if (g.bill) g = cityAction(g,g.queue[0].answer);
  assert.equal(total(g.wallet),cash-due);
  assert(g.today.shopping);
  assert.deepEqual(g.queue,[]);
  assert.equal(pixel.playCity(g,g.rev,'付款'),g);
});

test('DoDo cafe has four seats and clear paths to the counter and exit', () => {
  const { destinations, cafeFloor, seats } = require(root + '../thanh-pho-dodo/cafeMotion');
  assert.equal(seats.length, 4);
  assert(seats.every(table => !cafeFloor.onPath(table)));
  for (const from of destinations) for (const to of destinations) {
    const path = cafeFloor.routeTo(from, to);
    assert.equal(path.at(-1), to);
    let a = from;
    for (const b of path) {
      for (let i = 0; i <= 100; i++) {
        assert(cafeFloor.onPath({ x: a.x + (b.x - a.x) * i / 100, y: a.y + (b.y - a.y) * i / 100 }));
      }
      a = b;
    }
  }
});

test('DoDo cafe orders require a seat and keep the tea date and shift independent', () => {
  let g = cityAction(cityAction(cityAtLevel(5), 'cafe:bike'), 'invite');
  const cash = total(g.wallet);
  assert.equal(pixel.playCity(g, g.rev, 'order:1'), g);
  assert.equal(restore(JSON.stringify({ ...g, cafeTable: 9 })).cafeTable, undefined);
  for (const n of [1, 2, 3, 4]) {
    g = cityAction(g, 'sit:' + n);
    assert.equal(g.cafeTable, n);
    assert.equal(pixel.cityCommands(g).filter(c => c.key.startsWith('order:')).length, 100);
  }
  const order = cityAction(g, 'order:1');
  assert.equal(order.bill.purpose, 'cafe');
  assert.equal(order.bill.item, '拿铁');
  const cancelled = cityAction(cityAction(order, '@bill1000'), '@leave');
  assert.equal(cancelled.bill, null);
  assert.equal(total(cancelled.wallet), cash);
  assert.equal(cancelled.today.coffee, '');
  g = cityAction(cityAction(order, '@bill1000'), '付款');
  if (g.bill) g = cityAction(g, g.queue[0].answer);
  assert.equal(total(g.wallet), cash - order.bill.price);
  assert.equal(g.today.coffee, '拿铁');
  assert.equal(g.cafeTable, 4);
  assert(g.today.meeting && !g.today.tea && !g.today.meal);
  assert.equal(pixel.playCity(g, g.rev, 'order:1'), g);
  assert.equal(cityAction(g, 'stand').cafeTable, undefined);
  assert.equal(cityAction(g, 'home:bike').cafeTable, undefined);
  const shift = cityAction(studyMenu(g), 'shift');
  assert.equal(shift.cafeTable, undefined);
  assert.equal(shift.queue[0].id, 'dodo-customer');
});

test('all 100 cafe items have distinct bilingual names and charge the listed price', () => {
  const { menu, menuGroups, menuItems } = require(root + 'counter');
  const g = cityAction(cityAction(cityAtLevel(5), 'cafe:bike'), 'sit:1');
  assert.equal(menu.length, 100);
  assert.deepEqual(menuItems,menu.map(([name]) => name));
  assert.equal(new Set(menuItems.map(name => word(name).text)).size,100);
  assert.equal(new Set(menuItems.map(name => word(name).vi)).size,100);
  assert.equal(menu.filter(row => row[3] === 'cake').length,20);
  for (const [i, [name, price, tile, group]] of menu.entries()) {
    assert.ok(Object.hasOwn(menuGroups,group));
    assert.ok(Number.isInteger(tile) && tile >= 0 && tile < 8);
    assert.ok(Number.isSafeInteger(price) && price > 0);
    const item = word(name);
    assert.ok(item.text && item.vi && item.pinyin);
    const order = cityAction(g, 'order:' + i);
    assert.equal(order.bill.item,item.text);
    assert.equal(order.bill.price,price);
    assert.equal(order.bill.purpose,'cafe');
  }
  assert.equal(pixel.playCity(g,g.rev,'order:100'),g);
  let paid = cityAction(cityAction(cityAction(g,'order:99'),'@bill1000'),'付款');
  if (paid.bill) paid = cityAction(paid,paid.queue[0].answer);
  assert.equal(paid.today.coffee, '巧克力甜甜圈');
  assert.equal(total(paid.wallet),total(g.wallet)-menu[99][1]);
});

function studyMenu(g) {
  g = cityAction(g, 'menu-lesson');
  while (g.queue.length) {
    assert.equal(g.queue[0].id, 'dodo-menu');
    g = cityAction(g, g.queue[0].answer);
  }
  assert.equal(g.today.service.learned, 5);
  return g;
}

function handleSituation(g) {
  return g.queue[0].id === 'dodo-situation' ? cityAction(g, g.queue[0].answer) : g;
}

test('five untimed words gate clock-in and progress travels from home to the counter', () => {
  let g = cityAtLevel(5);
  const start = g.time;
  g = cityAction(g, 'menu-lesson');
  withGameComponents(render => {
    const { Interaction } = require(root + '../thanh-pho-dodo/Interaction');
    const html = render(Interaction, { session: { visible: g, step: g.queue[0] } });
    for (const term of g.queue[0].choices) {
      assert(html.includes(term.text),term.text);
      assert(!html.includes(term.vi),term.vi);
      assert(!html.includes(term.pinyin),term.pinyin);
      assert.doesNotMatch(html,/Pinyin<\/button>|Nghĩa<\/button>/);
    }
  });
  const item = g.queue[0];
  g = cityAction(g, item.choices.find(c => c.text !== item.answer).text, 99);
  assert.equal(g.today.service.learned, 0);
  assert.equal(pixel.playCity(g, g.rev, '@timeout', 100), g);
  g = cityAction(g, item.answer);
  assert.equal(g.words[item.answer].term.vi, item.prompt.vi);
  assert.equal(g.time, start);
  g = cityAction(cityAction(g, '@leave'), 'cafe:bike');
  assert.equal(g.today.service.learned, 1);
  assert.equal(pixel.playCity(g, g.rev, 'shift'), g);
  const before = g.time;
  g = studyMenu(g);
  assert.equal(g.time, before);
  assert.equal(g.today.fresh, 5);
  assert.equal(g.today.service.guests, 0);
  assert.equal(pixel.playCity(g, g.rev, 'menu-lesson'), g);
  g = cityAction(g, 'shift');
  assert.equal(pixel.playCity(g, g.rev, '@hint'), g);
  assert.equal(pixel.playCity(g, g.rev, 'menu-lesson'), g);
});

test('20 shifts cover 100 dishes, mix in earlier lessons and vary guest requests, then review', () => {
  const { menuGroupsByName } = require(root + 'counter');
  const { lessonItems } = require(root + '../thanh-pho-dodo/cafeLesson');
  const known = new Set();
  for (let shifts = 0; shifts <= 20; shifts++) {
    let g = { ...cityAtLevel(5), at: 'cafe', shifts };
    const lesson = lessonItems(g);
    assert.equal(lesson.length, 5);
    for (const dish of lesson) {
      assert.equal(known.has(dish), shifts === 20);
      known.add(dish);
    }
    g = cityAction(studyMenu(g), 'shift');
    const { guests } = g.today.service;
    assert.equal(guests, Math.min(25, 6 + shifts));
    const formats = new Set();
    let situations = 0;
    for (let i = 0; i < guests; i++) {
      if (i) g = cityAction(g, 'shift');
      if (g.queue[0].id === 'dodo-situation') situations++;
      g = handleSituation(g);
      const order = g.queue[0];
      assert.equal(order.id, 'dodo-customer');
      assert(known.has(order.value));
      const name = word(order.value).text;
      assert(order.prompt.text.includes(name));
      formats.add(order.prompt.text.split(name)[0]);
      const dishes = new Set();
      for (const c of order.choices) {
        assert(c.pinyin);
        if (!shifts) assert(known.has(c.text + '|' + c.vi));
        else {
          assert.equal(/^[一两三四]份/.test(c.text), menuGroupsByName.get(order.value) === 'cake');
          const dish = c.text.split('，')[0].replace(/^[一两三四]份/, '');
          assert([...known].some(k => k.startsWith(dish + '|')));
          dishes.add(dish);
        }
      }
      assert.equal(order.choices.filter(c => c.text === order.answer).length, 1);
      if (shifts && [...known].some(k => k !== order.value && menuGroupsByName.get(k) === menuGroupsByName.get(order.value)))
        assert(dishes.size > 1);
      g = cityAction(g, order.answer, 2);
    }
    assert(situations > 0);
    assert(formats.size >= 4);
    assert.equal(g.queue[0].id, 'dodo-register');
    for (const dish of lesson) assert(g.today.service.orders.includes(dish));
    assert.equal(new Set(g.today.service.orders).size, shifts ? guests : 5);
  }
  assert.equal(known.size,100);
});

test('demanding customers require a reply before ordering, without translation leaks on retries', () => {
  let g = cityAction(studyMenu({ ...cityAtLevel(5), at: 'cafe' }), 'shift');
  function checkChinese() {
    withGameComponents(render => {
      const { Interaction } = require(root + '../thanh-pho-dodo/Interaction');
      const step = g.queue[0];
      const visible = { ...g, attempt: { ...g.attempt, misses: 2, hint: true }, dodoStudy: { mode: 'listen' } };
      const html = render(Interaction, { session: { visible, step, elapsed: 1 } });
      for (const c of [step.prompt, ...step.choices]) {
        assert(html.includes(c.text) && !html.includes(c.pinyin));
        assert(!html.includes(c.vi), c.vi);
      }
    });
  }
  checkChinese();
  while (g.queue[0].id === 'dodo-customer') g = cityAction(cityAction(g, g.queue[0].answer), 'shift');
  const s = g.queue[0];
  assert.equal(s.id, 'dodo-situation');
  checkChinese();
  g = cityAction(cityAction(g,'@leave'),'shift');
  assert.equal(g.queue[0].prompt.text, s.prompt.text);
  assert.equal(pixel.playCity(g, g.rev, s.retryOrder.answer), g);
  g = cityAction(g, s.choices.find(c => c.text !== s.answer).text);
  assert.equal(g.today.service.completed, s.customer - 1);
  assert(needsRecall(g, g.queue[0]));
  g = cityAction(g, recallKey(recallLine(g.queue[0])));
  g = cityAction(g, s.answer);
  assert.equal(g.queue[0].answer, s.retryOrder.answer);
  g = cityAction(cityAction(g,'@leave'),'shift');
  assert.equal(g.queue[0].id,'dodo-customer');
  assert.equal(g.queue[0].answer, s.retryOrder.answer);
  assert.equal(g.today.service.completed, s.customer - 1);
  g = cityAction(g, g.queue[0].choices.find(c => c.text !== g.queue[0].answer).text);
  assert.equal(g.today.service.departed, 1);
  assert.equal(g.today.service.completed, s.customer);
  assert.match(g.feedback, /bỏ đi/);
});

test('DoDo serves one customer at a time and resumes an interrupted shift at the counter', () => {
  let g = cityAction(studyMenu(cityAction(cityAtLevel(4),'cafe:bike')), 'shift');
  assert.equal(g.queue[0].id,'dodo-customer');
  g = cityAction(g, g.queue[0].answer, 2);
  assert(g.today.service.tips > 0);
  assert.deepEqual(g.queue,[]);
  g = cityAction(g,'shift');
  g = cityAction(g,'@leave');
  assert.equal(g.today.service.completed, 1);
  g = handleSituation(cityAction(g,'shift'));
  const wrong = g.queue[0].choices.find(c=>c.text!==g.queue[0].answer).text;
  g = cityAction(g,wrong,4);
  assert.equal(g.queue[0].id,'dodo-apology');
  g = cityAction(g,g.queue[0].answer,2);
  assert.equal(g.attempt.elapsed,4);
  assert.equal(pixel.playCity(g,g.rev,g.queue[0].answer),g);
  g = cityAction(g,recallKey(g.queue[0].prompt));
  assert.equal(g.attempt.elapsed,4);
  g = cityAction(g,g.queue[0].answer,6);
  assert.equal(g.today.service.guests, 6);
  while (!g.queue.length) {
    g = handleSituation(cityAction(g, 'shift'));
    g = cityAction(g, g.queue[0].answer, 2);
  }
  assert.equal(g.queue[0].id,'dodo-register');
  const r = g.queue[0].register;
  const tray = require(root + 'wallet').change(r.paid-r.total);
  for(const [n, count] of Object.entries(tray)) for(let i=0;i<count;i++) g=cityAction(g,'@bill'+n);
  g = cityAction(g,'找零');
  assert.equal(g.today.paid,true);
  assert.equal(g.shifts,1);
  assert.deepEqual(g.queue,[]);
});

test('Daily schedule is stable across saves, breakfast activates only weekday chores, Saturday and Sunday are free', () => {
  const { weekend, schedule } = require(root + 'career');
  const { quest } = require(root + '../thanh-pho-dodo/quests');
  const starts = new Set(), dishes = new Set();
  let g = pixel.startCity();
  for (let day = 1; day <= 15; day++) {
    assert.equal(g.day, day);
    assert.equal(g.time, 390);
    const shift = g.today.shift;
    if (weekend(day)) {
      assert.equal(shift, 0);
      assert(schedule(g).off);
      const visit = { ...g, at: 'cafe', xp: 2500 };
      assert.equal(pixel.playCity(visit, visit.rev, 'shift'), visit);
      assert(!pixel.cityCommands(visit).some(c => c.key === 'shift'));
      assert.equal(cityAction(visit, 'sit:1').cafeTable, 1);
    } else {
      starts.add(shift);
      assert.equal(schedule(g).end - shift, 240);
    }
    const previous = structuredClone(g.dodoQuests);
    g = cityAction(g, 'city-breakfast');
    assert.equal(new Set(g.queue[0].choices.map(c => c.text)).size, 4);
    g.queue[0].choices.forEach(c => dishes.add(c.text));
    g = cityAction(g, g.queue[0].choices[0].text);
    assert.equal(g.today.shift, shift);
    assert.equal(g.time, 405);
    assert(!g.today.lunch);
    if (schedule(g).off) assert.deepEqual(g.dodoQuests, previous);
    else for (const id of ['items', 'neighbors']) assert.equal(quest(g,id).status, 'active');
    g = cityAction(cityAction(g,'sleep'),'tomorrow');
  }
  assert.deepEqual([...starts].sort(), [480,780]);
  assert(dishes.size >= 12);
});

function serveShift(g) {
  const start = g.time;
  const guests = g.today.service.guests;
  assert(guests >= 6 && guests <= 25);
  for (let i = 1; i <= guests; i++) {
    if (i > 1) g = cityAction(g,'shift');
    g = handleSituation(g);
    assert.equal(g.queue[0].customer, i);
    const before = g.time;
    g = cityAction(g,g.queue[0].answer,2);
    assert(g.time >= before && g.time < g.today.shift + 240);
  }
  assert.equal(g.today.clockIn, start);
  const { paid, total: price } = g.queue[0].register;
  for (const [n, count] of Object.entries(change(paid - price)))
    for (let i = 0; i < count; i++) g = cityAction(g, '@bill' + n);
  g = cityAction(g, '找零');
  assert(g.today.paid);
  assert.equal(g.time, g.today.shift + 240);
  assert.equal(g.today.service.completed, guests);
  assert.equal(pixel.playCity(g, g.rev, 'shift'), g);
  return g;
}

test('Morning and afternoon shifts end exactly at noon and 17:00, including early arrival and long retries', () => {
  let g = cityAtLevel(5);
  g.today.shift = 480;
  const missed = { ...g, at: 'cafe', time: 720 };
  assert.equal(pixel.playCity(missed,missed.rev,'shift'),missed);
  g = cityAction(studyMenu(cityAction(g, 'cafe:bike')), 'shift');
  assert.equal(g.time,480);
  assert.equal(g.today.lostXp,0);
  g = cityAction(g,'@timeout',800);
  assert.equal(g.time,480);
  g = serveShift(g);
  assert.equal(g.time,720);
  assert.equal(g.served,6);
  assert.equal(g.accurate,5);
  assert.equal(new Set(g.today.service.orders).size,5);
  g = cityAction(cityAction(cityAction(g,'home:bike'),'sleep'),'tomorrow');
  g.today.shift = 780;
  g = cityAction(g, 'city-breakfast');
  g = cityAction(g, g.queue[0].answer);
  const notFed = cityAction(g,'cafe:bike');
  for (const time of [500,780,840]) {
    const p = { ...notFed, time };
    assert.equal(pixel.playCity(p,p.rev,'shift'),p);
  }
  assert.equal(pixel.playCity(g,g.rev,'simple'),g);
  g = cityAction(g,'wait-lunch');
  assert.equal(g.time,690);
  const cooked = structuredClone(g);
  cooked.fridge = { ...dishes[0][2] };
  const cooking = cityAction(cityAction(cooked,'plan:0'),'cook');
  const lunch = cityAction(cooking,cooking.queue[0].answer);
  assert(lunch.today.lunch && lunch.today.cooking);
  const dining = cityAction(cityAction(g,'restaurant:bike'),'order:0');
  const paidMeal = cityAction(cityAction(dining,'@bill1000'),'付款');
  const restaurant = paidMeal.bill ? cityAction(paidMeal,paidMeal.queue[0].answer) : paidMeal;
  assert(restaurant.today.lunch);
  for (const home of [lunch,restaurant,cityAction(g,'simple')]) {
    const work = cityAction(studyMenu(cityAction(home,'cafe:bike')),'shift');
    assert.equal(work.time,780);
    assert.equal(serveShift(work).time,1020);
  }
});

test('Late penalty is capped, charged once per day and never lets XP fall below zero', () => {
  for (const [time, xp, penalty] of [[480,200,0],[481,240,25],[495,210,25],[496,300,50],[670,420,150],[719,100,100]]) {
    let g = { ...pixel.startCity(), at:'cafe', xp, time };
    g = cityAction(studyMenu(g),'shift');
    assert.equal(g.xp,xp-penalty);
    assert.equal(g.today.xp,0-penalty);
    assert.equal(g.today.lostXp,penalty);
    g = cityAction(g,'@leave');
    for (const key of ['home:bike','dodo:life:evening','sit:1','enter:home:580:550'])
      assert.equal(pixel.playCity(g,g.rev,key),g);
    g = cityAction(g,'shift');
    assert.equal(g.xp,xp-penalty);
    assert.equal(g.today.incidents.length,penalty ? 1 : 0);
    assert.equal(serveShift(g).time,720);
  }
});

test('Older saves keep interrupted shifts, a partially solved ticket, and adopted cats', () => {
  const { schedule } = require(root + 'career');
  const { foodLeft } = require(root + '../thanh-pho-dodo/petCare');
  let g = cityAction(studyMenu(cityAction(cityAtLevel(6), 'cafe:bike')), 'shift');
  const answer = g.queue[0].answer;
  g.day = 6;
  g.time = 570;
  g.today.service.guests = 2;
  g.today.lostXp = 25;
  g.dodoStory = { claimed:5, active:true, marks:['teashop','tea','error'], mistakes:0 };
  g.dodoLife = { runs:{}, points:{}, chats:{}, owned:['cat'], worn:['cat'] };
  for (const field of ['shift','clockIn','catFed','litterClean','lunch']) delete g.today[field];
  delete g.today.service.orders;
  delete g.today.service.seed;
  delete g.today.service.learned;
  g = pixel.resumeCity(restore(JSON.stringify(g)));
  assert.equal(g.queue[0].answer,answer);
  assert.equal(g.today.lostXp,25);
  assert.equal(foodLeft(g),3);
  const { storyView } = require(root + '../thanh-pho-dodo/windowStory');
  g = cityAction(g,answer);
  assert.equal(storyView(g).quiz,'ice');
  g = handleSituation(cityAction(g,'shift'));
  g = cityAction(g,g.queue[0].answer);
  const bill = g.queue[0].register;
  for (const [n,count] of Object.entries(change(bill.paid - bill.total)))
    for (let i=0; i<count; i++) g = cityAction(g,'@bill'+n);
  g = cityAction(g,'找零');
  assert(g.today.paid && schedule(g).off);
  assert.equal(g.today.lostXp,25);
  assert.equal(pixel.playCity(g,g.rev,'shift'),g);
});

test('Schedule and phone show weekend, lunch and evening reminders at the right times', () => {
  withGameComponents(render => {
    const { DayPlan } = require(root + '../thanh-pho-dodo/DayPlan');
    const { Phone } = require(root + '../thanh-pho-dodo/Phone');
    const g = cityAtLevel(4);
    g.today.shift = 780;
    assert.match(render(DayPlan,{g}),/十一点半开始吃午饭/);
    assert.match(render(DayPlan,{g:{...g,day:6}}),/休息日/);
    const show = time => render(Phone,{g:{...g,time},initial:'',winter:false,p:{x:0,y:0}});
    assert(!show(1199).includes('找路回家'));
    assert(show(1200).includes('找路回家'));
  });
});

test('Twenty distinct words, due first, survive reload in a single round and leave remaining words for the next click', () => {
  let g = cityAtLevel(3);
  for (let n=0; n<23; n++) {
    const s = step('lesson-'+n,'词语|Từ vựng','词语'+n+'|Từ '+n,[]);
    reward(g,s,s.answer,1);
    g.words[s.answer].due = n === 22 ? 1 : 4;
  }
  g = cityAction(g,'review');
  const list = g.queue[0].reviewList;
  assert.equal(list.length,20);
  assert.equal(new Set(list).size,20);
  assert.equal(list[0],'词语22');
  withGameComponents(render => {
    const { Interaction } = require(root + '../thanh-pho-dodo/Interaction');
    const html = render(Interaction,{ session:{ visible:g,step:g.queue[0],elapsed:0 } });
    assert.equal(html.match(/<li[ >]/g).length,20);
  });
  for (let i=0; i<20; i++) {
    const s = g.queue[0];
    assert.deepEqual(s.reviewList,list);
    assert.equal(s.answer,list[i]);
    assert.equal(s.speaker,'Ôn từ · '+(i+1)+'/20');
    g = cityAction(g,s.answer,1);
  }
  assert(!g.queue.length);
  g = cityAction(g,'review');
  assert.equal(g.queue[0].reviewList.length,3);
  assert(!g.queue[0].reviewList.some(k => list.includes(k)));
});

test('DoDo leaves retired saves untouched on shared browsers', async t => {
  const { open, cloud, visits } = devices(t);
  const city = pixel.startCity();
  assert.equal(city.day, 1);
  assert.equal(city.queue.length, 0);
  assert.equal(level(city), 1);
  for (const user of ['guest', 'account']) {
    const town = open('laptop', user);
    const before = JSON.stringify(profile(32));
    const key = 'chinese-life:v1:' + user;
    town.local.set(key, before);
    await town.init();
    assert.equal(town.screen.game, undefined);
    await town.save(city);
    assert.equal(town.local.get(key), before);
    assert.equal(JSON.parse(town.local.get('dodo-city:v1:' + user)).xp, city.xp);
    const reopened = open('laptop', user);
    await reopened.init();
    assert.equal(reopened.screen.game.xp, city.xp);
    assert.equal(reopened.screen.sync.status, user === 'guest' ? 'guest' : 'synced');
  }
  const laptop = open('second-device');
  await laptop.init();
  assert.deepEqual(laptop.screen.game, cloud.save.game);
  assert.equal(visits.size, 3);
});

test('Restarting DoDo replaces a pending order and quests with a fresh city, preserving archived data', async t => {
  const { open, cloud } = devices(t);
  let run = { ...cityAtLevel(5), day: 8 };
  for (const key of ['dodo:accept:items:500:570', 'tea:bus', 'sit:2', 'order:1', '@bill500']) {
    run = cityAction(run, key);
  }
  assert(run.dodoQuests.items && run.bill && run.queue.length);
  for (const player of ['guest', 'account']) {
    const town = open('phone', player);
    const otherKey = 'chinese-life:v1:' + player;
    const story = JSON.stringify(profile(32));
    town.local.set(otherKey, story);
    await town.init();
    await town.save(run);
    const fresh = pixel.restartCity(run);
    assert.deepEqual(fresh, { ...pixel.startJourneyCity(), rev: run.rev + 1 });
    assert.equal(pixel.playCity(fresh, run.rev, 'sleep'), fresh);
    await town.save(fresh);
    assert.equal(town.local.get(otherKey), story);
    if (player === 'guest') assert.equal(cloud.save, null);
    const reopened = open(player === 'guest' ? 'phone' : 'laptop', player);
    await reopened.init();
    assert.deepEqual(reopened.screen.game, fresh);
    assert(cityAction(reopened.screen.game, 'dodo:accept:items:500:570').dodoQuests.items);
  }
});

test('Existing DoDo progress moves to the account and resumes on another device, guests remain local', async t => {
  const { open, cloud, visits } = devices(t);
  const game = cityAction(pixel.startCity(), 'city-breakfast');
  const a = open('phone');
  a.local.set('dodo-city:v1:account', JSON.stringify(game));
  await a.init();
  assert.equal(a.screen.sync.status, 'synced');
  assert.deepEqual(cloud.save.game, JSON.parse(JSON.stringify(game)));
  await a.refresh();
  assert.equal(visits.size, 1);
  a.close();

  const guest = open('tablet', 'guest');
  await guest.init();
  await guest.save(pixel.startCity());
  assert.equal(guest.screen.sync.status, 'guest');
  assert.ok(guest.local.has('dodo-city:v1:guest'));
  const b = open('tablet');
  await b.init();
  assert.equal(visits.size, 2);
  assert.deepEqual(b.screen.game, cloud.save.game);
  assert.equal(cloud.writes, 1);
});

test('A stale guest tab cannot replace progress made in a different tab with its clock', async t => {
  const { open } = devices(t);
  const a = open('same', 'guest');
  await a.init();
  const initial = cityAction(pixel.startCity(), 'city-breakfast');
  await a.save(initial);
  const b = open('same', 'guest');
  await b.init();
  const picked = initial.queue[0].choices[0].text;
  const latest = cityAction(initial, picked);
  await b.save(latest);
  await a.save(cityAction(initial, '@checkpoint', 6));
  assert.equal(a.screen.game.today.breakfast, picked);
  assert.equal(JSON.parse(a.local.get('dodo-city:v1:guest')).today.breakfast, picked);
  assert.equal(a.refresh(), false);
});
test('Rapid moves, loss of connectivity and recovery do not drop the last completed turn', async t => {
  const { open, cloud } = devices(t);
  const a = open('phone');
  await a.init();
  const first = pixel.startCity(), second = cityAction(first, 'city-breakfast'), third = cityAction(second, second.queue[0].choices[0].text);
  await Promise.all([a.save(first), a.save(second), a.save(third)]);
  assert.equal(cloud.writes, 2);
  assert.equal(cloud.save.game.rev, third.rev);
  cloud.offline = true;
  const fourth = cityAction(third, 'sleep');
  await a.save(fourth);
  assert.equal(a.screen.sync.status, 'offline');
  a.close();
  cloud.offline = false;
  const reload = open('phone');
  await reload.init();
  assert.equal(reload.screen.sync.status, 'synced');
  assert.equal(cloud.save.game.rev, fourth.rev);
  cloud.status = 403;
  await reload.save(cityAction(fourth, 'tomorrow'));
  assert.equal(reload.screen.sync.status, 'session');
  assert.equal(cloud.save.game.rev, fourth.rev);
});

test('Diverging saves require an explicit choice even at the same turn number', async t => {
  const { open, cloud } = devices(t);
  const phone = open('phone');
  await phone.init();
  const start = seed => ({ ...pixel.startCity(), seed });
  await phone.save(start(1));
  cloud.save = { id: newId(), game: start(2) };
  await phone.save(start(3));
  assert.equal(phone.screen.sync.status, 'conflict');
  assert.equal(cloud.save.game.seed, 2);
  await phone.choose('account');
  assert.equal(phone.screen.game.seed, 2);
  cloud.save = { id: newId(), game: start(4) };
  await phone.save(start(5));
  assert.equal(phone.screen.sync.status, 'conflict');
  await phone.choose('local');
  assert.equal(cloud.save.game.seed, 5);
  assert.equal(phone.screen.sync.status, 'synced');
});
