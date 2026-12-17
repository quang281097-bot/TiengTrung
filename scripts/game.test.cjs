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
const { profile, level, levels, limit, word } = require(root + 'model'),
  { morning, start } = require(root + 'home'),
  { restore, miss, reward } = require(root + 'learning');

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
  const g = start(42);
  g.queue[0].prompt = { text: '店长', vi: 'Quản lý', pinyin: 'diàn cháng' };
  assert.equal(restore(JSON.stringify(g)).queue[0].prompt.pinyin, 'diàn zhǎng');
});

test('Morning, retries, timeout, combo, duplicate reward, adaptive recall and resume', () => {
  const g = start(42),
    s = g.queue[0];
  assert.equal(g.time, 390);
  assert.deepEqual(
    s.choices.map((c) => c.text),
    ['睡觉', '起床', '吃饭', '洗脸'],
  );
  assert.equal(limit(g, s), 15);
  assert(g.queue.length >= 10);
  miss(g, s, '睡觉', 4);
  miss(g, s, '@timeout', 15);
  reward(g, s, s.answer, 3);
  assert.equal(g.xp, 17);
  reward(g, s, s.answer, 2);
  assert.equal(g.xp, 17);
  for (const q of g.queue.slice(1)) reward(g, q, q.answer, 1);
  assert(level(g) >= 2);
  assert.equal(JSON.stringify(restore(JSON.stringify(g))), JSON.stringify(g));
  for (let day = 2; day < 14; day++) {
    g.day = day;
    morning(g);
    const q = g.queue[0];
    reward(g, q, q.answer, 1);
  }
  assert.equal(g.words['起床'].stage, 8);
});

const { depart, move, board, busChoice, recover, locations } = require(root + 'travel'),
  { shift, finishShift } = require(root + 'career'),
  { total, change, notes } = require(root + 'wallet');
test('Walk, wrong turn, recovery, bus overshoot and getting off early', () => {
  const g = profile(2);
  g.xp = 6000;
  depart(g, 'cafe', 'walk');
  const q = g.queue.shift();
  move(g, q.choices.find((x) => x.text !== q.answer).text, false);
  assert.notEqual(g.at, 'home');
  assert(g.route.lost);
  g.queue.shift();
  recover(g, '掉头');
  assert.equal(g.at, 'home');
  for (const from in locations)
    for (const to in locations)
      if (from !== to) {
        const h = profile(2);
        h.xp = 45000;
        h.at = from;
        depart(h, to, 'walk');
        for (let i = 0; i < 6 && h.route; i++) move(h, h.queue.shift().answer, true);
        assert.equal(h.at, to);
      }
  for (const dest of ['market', 'cafe']) {
    const b = profile(1);
    b.xp = 5600;
    depart(b, dest, 'bus');
    b.queue = [];
    board(b);
    assert.equal(b.at, 'market');
    busChoice(b, dest === 'market' ? '@timeout' : '下车');
    assert.equal(b.at, dest === 'market' ? 'road' : 'market');
    assert(b.route.lost);
  }
});
test('Wages once, all five career levels', () => {
  for (let c = 1; c <= 5; c++) {
    const g = profile(c);
    g.xp = 45000;
    g.career = c;
    g.at = 'cafe';
    assert.equal(total(g.wallet), 2000);
    shift(g);
    assert(g.queue.length >= 7);
    for (const s of g.queue) reward(g, s, s.answer, 2);
    finishShift(g);
    const cash = total(g.wallet);
    assert(cash > 2000);
    finishShift(g);
    assert.equal(total(g.wallet), cash);
    assert.equal(g.shifts, 1);
  }
});

const { plan, cook, eat, dishes, cost, shop } = require(root + 'kitchen'),
  { deposit, charge, tender, settle, validTray, spending } = require(root + 'payment');
test('Missing stock, list vs fridge, underpayment and change, checkout idempotence', () => {
  const g = profile(11);
  g.xp = 3500;
  g.cooking = 3;
  plan(g, 2);
  assert.deepEqual(g.list, { 西红柿: 2, 鸡蛋: 2, 葱: 1 });
  cook(g);
  assert.equal(g.queue.length, 0);
  eat(g);
  assert.equal(g.fridge.鸡蛋, 1);
  g.at = 'market';
  shop(g);
  assert(g.queue.length >= 10);
  g.queue = [];
  g.cart = { ...g.list };
  const sum = cost(g.cart);
  charge(g, 'groceries', sum, 'Đi chợ');
  deposit(g, 10);
  tender(g);
  assert.equal(total(g.wallet), 2000);
  assert.equal(g.bill.tray[10], 1);
  deposit(g, 100);
  deposit(g, 100);
  assert.equal(g.bill.tray[100], 1);
  assert(validTray(g));
  tender(g);
  assert.equal(total(g.wallet), 2000);
  settle(g);
  settle(g);
  assert.equal(total(g.wallet), 2000 - sum);
  assert.equal(g.fridge.鸡蛋, 1);
  assert.equal(g.bag.鸡蛋, 2);
  g.at = 'home';
  g.queue = [];
  cook(g);
  assert(g.queue.length > 12);
  eat(g);
  eat(g);
  assert.equal(g.fridge.鸡蛋, 0);
  assert.equal(g.bag.鸡蛋, undefined);
});
test('Every recipe, all bill sizes, bogus cash and budget', () => {
  for (const [i, d] of dishes.entries()) {
    const g = profile(1);
    g.xp = 5000;
    g.cooking = 24;
    g.fridge = { ...d[2] };
    plan(g, i);
    cook(g);
    assert(g.queue.length > 3);
    eat(g);
    assert(Object.values(g.fridge).every((q) => q === 0));
  }
  const g = profile(7);
  charge(g, 'tea', 1001, 'x');
  assert(!g.bill);
  charge(g, 'food', 380, 'food');
  g.bill.tray = { 1000: 2 };
  settle(g);
  assert.equal(total(g.wallet), 2000);
  g.bill.tray = { 500: 1 };
  tender(g);
  assert.equal(g.bill.offered, 120);
  settle(g);
  assert.equal(total(g.wallet), 1620);
});

const { invite, answerInvite, order, respond } = require(root + 'social');
test('Friend reacts to unfinished shift and committed funds limit nonessential orders', () => {
  const g = profile(5);
  g.xp = 6500;
  invite(g);
  assert(!g.queue[0].choices.some((c) => c.text.startsWith('好啊')));
  g.queue = [];
  answerInvite(g, '还没下班。');
  assert(!g.today.invited);
  g.today.paid = true;
  invite(g);
  assert(g.queue[0].choices.some((c) => c.text.startsWith('好啊')));
  g.queue = [];
  g.at = 'tea';
  g.wallet = { 1000: 1, 100: 1, 50: 1 };
  order(g, 1);
  assert.equal(g.queue.length, 0);
  g.list = { 鸡蛋: 1 };
  order(g, 0);
  assert.equal(g.queue.length, 0);
  g.list = {};
  order(g, 0);
  assert(g.queue.length > 0);
  assert(!g.queue.find((q) => q.effect === 'size').choices.some((c) => c.text === '大杯'));
});

const { gate, required, exam, startup, launchStep, operate, sale } = require(root + 'business');
test('Promotion checks, capital and real store activity', () => {
  const g = profile(9);
  g.at = 'cafe';
  exam(g);
  assert.equal(g.queue.length, 0);
  g.career = 5;
  g.xp = 45000;
  g.at = 'store';
  g.fund = 100000;
  startup(g);
  assert.equal(g.queue.length, 0);
  g.managed = true;
  g.rep = 65;
  assert(gate(g));
  for (const k of required) g.words[k] = { stage: 3 };
  assert.equal(gate(g), '');
  for (let i = 0; i < 7; i++) {
    startup(g);
    const q = g.queue.shift();
    launchStep(g, q, q.answer);
    launchStep(g, q, q.answer);
    assert.equal(g.business.stage, i + 1);
  }
  assert.equal(g.career, 6);
  assert.equal(g.fund, 29000);
  assert.equal(g.business.revenue, 0);
  operate(g);
  assert(g.queue.length > 3);
  sale(g);
  sale(g);
  assert.equal(g.business.stock, 9);
  assert.equal(total(g.wallet), 2250);
});

const { play, commands } = require(root + 'engine'),
  { rehearsal } = require(root + 'scenes');

test('Every home object is reachable through doorways, with the full 37-word vocabulary', () => {
  const { houseArea, furniture, foyer, doorstep, homeRooms, roomAt, closestStation } = require(root + 'homeMotion');
  const { rooms } = require(root + 'home');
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

test('DoDo never imports the old campaign, its scripts or its renderer at runtime', () => {
  const path = require('node:path');
  const visited = new Set();
  const visit = file => {
    if (visited.has(file)) return;
    visited.add(file);
    const code = fs.readFileSync(file, 'utf8');
    const js = ts.transpileModule(code, { fileName: file, compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022,
    }}).outputText;
    for (const [,dep] of js.matchAll(/from ['"](\.[^'"]+)['"]/g)) {
      const full = path.resolve(path.dirname(file), dep);
      if (!full.startsWith(path.resolve(root, '..'))) continue;
      const child = ['.ts','.tsx'].map(ext => full + ext).find(f => fs.existsSync(f));
      if (child) visit(child);
    }
  };
  visit(path.resolve(root, '../thanh-pho-dodo/DoDoGame.tsx'));
  const names = [...visited].map(file => path.basename(file));
  assert(names.includes('cityGame.ts'));
  for (const file of ['Campaign.tsx','LifeGame.tsx','Scene.tsx','JourneyPanels.tsx','story.ts','engine.ts','scenes.ts','home.ts']) {
    assert(!names.includes(file), 'Unexpected dependency ' + file);
  }
});

test('The walkable city connects every entrance without walking through shops or the fountain', () => {
  const { doors, distance, nearby, onPath, routeTo, slide } = require(root + 'cityMotion');
  const { locations } = require(root + 'travel');
  assert.deepEqual(Object.keys(doors), Object.keys(locations));
  for (const [from, start] of Object.entries(doors)) {
    assert(onPath(start));
    assert.equal(nearby(start), from);
    for (const [to, end] of Object.entries(doors)) {
      if (from === to) continue;
      const path = routeTo(start, end);
      const trip = from + ' → ' + to;
      assert.deepEqual(path.at(-1), end, trip);
      let p = start;
      for (const q of path) {
        const steps = Math.ceil(distance(p, q));
        for (let n = 1; n <= steps; n++) {
          const x = p.x + (q.x - p.x) * n / steps;
          const y = p.y + (q.y - p.y) * n / steps;
          assert(onPath({ x, y }), trip + ' at ' + x + ',' + y);
        }
        p = q;
      }
    }
  }
  for (const obstacle of [{ x: 768, y: 460 }, { x: 1276, y: 445 }, { x: 805, y: 655 }]) {
    assert(!onPath(obstacle));
    assert(onPath(routeTo(doors.home, obstacle).at(-1)));
  }
  assert.deepEqual(slide({ x: 320, y: 329 }, 2, 2), { x: 322, y: 329 });
  let corner = { x: 454, y: 329 };
  for (let i = 0; i < 6; i++) corner = slide(corner, 0, 2);
  assert.deepEqual(corner, { x: 462, y: 333 });
  assert.deepEqual(slide({ x: 304, y: 329 }, 0, 3), { x: 304, y: 329 });
});

test('Free roaming allows uninterrupted manual and automatic travel across both crosswalks', () => {
  const { crossings, routeTo, slide } = require(root + 'cityMotion');
  for (const x of crossings) {
    for (const [from, to] of [[615, 688], [688, 615]]) {
      let p = { x, y: from };
      const goal = { x, y: to };
      assert.deepEqual(routeTo(p, goal), [goal]);
      const dy = Math.sign(to - from);
      for (let y = from; y !== to; y += dy) {
        p = slide(p, 0, dy);
        assert.deepEqual(p, { x, y: y + dy });
      }
    }
  }
});

test('Walking to a door respects unlocks, preserves shopping tasks and charges exactly once', () => {
  const { cityPractice } = require(root + 'scenes');
  const { doors } = require(root + 'cityMotion');
  const enter = (k) => ['enter', k, doors[k].x, doors[k].y].join(':');
  const locked = profile(1);
  locked.xp = 500;
  assert.equal(level(locked), 2);
  assert.equal(play(locked, locked.rev, enter('market')), locked);
  const g = cityPractice();
  for (const action of ['enter:cafe:304:293', 'enter:home:304:293', 'enter:missing:NaN:0', 'enter:cafe:1276:618']) {
    assert.equal(play(g, g.rev, action), g);
  }
  const busy = rehearsal(2);
  assert.equal(play(busy, busy.rev, enter('cafe')), busy);
  const cafe = choose(g, enter('cafe'));
  assert.equal(cafe.at, 'cafe');
  assert.equal(cafe.time, g.time + 27);
  assert.equal(cafe.energy, g.energy - 6);
  assert.equal(cafe.xp, g.xp);
  assert.equal(play(cafe, cafe.rev, enter('cafe')), cafe);
  const list = choose(g, 'plan:-1');
  const market = choose(list, enter('market'));
  assert.deepEqual(market.list, list.list);
  assert.equal(market.at, 'market');
  assert(choose(market, 'shop').queue.length);
});

function choose(g, key) {
  const p = play(g, g.rev, key, 2);
  assert.notEqual(g, p, key + ' invalid at ' + g.at + ' ' + (g.queue[0]?.id || g.xp));
  return restore(JSON.stringify(p));
}
function fillTill(g) {
  const { total: price, paid } = g.queue[0].register;
  const bills = change(paid - price);
  for (const n of notes)
    for (let j = 0; j < bills[n]; j++) g = choose(g, '@bill' + n);
  return g;
}
function finish(g) {
  let i = 0;
  while (g.queue.length) {
    assert(i++ < 120, 'stuck at ' + g.queue[0].id);
    const q = g.queue[0];
    if (q.effect === 'till') g = fillTill(g);
    if (q.effect === 'pay') {
      for (const n of [1000, 500, 200, 100, 50, 10, 5, 1]) {
        while (total(g.bill.tray) < g.bill.price && (g.bill.tray[n] || 0) < g.wallet[n])
          g = choose(g, '@bill' + n);
      }
    }
    assert.equal(new Set(q.choices.map((c) => c.text)).size, q.choices.length, q.id);
    g = choose(g, q.answer);
  }
  assert(!g.bill);
  assert(!g.route);
  return g;
}
test('20 practice scenes play independently to completion', () => {
  for (let i = 1; i <= 20; i++) finish(rehearsal(i));
});
test('Save/resume each step across several days and reject stale actions', () => {
  let g = start(1);
  assert.equal(play(g, 42, '起床'), g);
  assert.equal(play(g, 0, 'shift'), g);
  g = finish(g);
  assert(level(g) >= 2);
  g = finish(choose(g, 'cafe:walk'));
  assert.equal(g.at, 'cafe');
  g = finish(choose(g, 'shift'));
  assert.equal(play(g, g.rev, 'shift'), g);
  g = finish(choose(g, 'home:walk'));
  g = finish(choose(g, 'sleep'));
  assert(g.report);
  g = finish(choose(g, 'tomorrow'));
  assert.equal(g.day, 2);
  g = choose(g, 'plan:-1');
  const list = { ...g.list };
  g = finish(choose(g, 'market:walk'));
  g = finish(choose(g, 'shop'));
  assert(g.today.shopping);
  for (const k in list) assert.equal(g.bag[k], list[k]);
  g = finish(choose(g, 'home:walk'));
  g = choose(g, 'stow:all');
  for (const k in list) assert.equal((k === '牙膏' ? g.bag : g.fridge)[k], list[k]);
  assert(level(g) >= 4);
  g = finish(choose(g, 'sleep'));
  g = finish(choose(g, 'tomorrow'));
  g = choose(g, 'plan:0');
  g = finish(choose(g, 'cook'));
  assert.equal(g.today.rating, 5);
  g = finish(choose(g, 'cafe:bike'));
  g = finish(choose(g, 'shift'));
  g = finish(choose(g, 'exam'));
  assert.equal(g.career, 2);
  g = finish(choose(g, 'home:bus'));
  assert.equal(g.at, 'home');
  g = finish(choose(g, 'invite'));
  assert(g.today.meeting);
  g = finish(choose(g, 'tea:walk'));
  g = finish(choose(g, 'order:1'));
  assert(g.today.tea);
  assert(g.friends['小美']);
});

test('Full career campaign from day 1 without admin or seeded stats', () => {
  let g = finish(start(5));
  const run = (key) => {
    g = finish(choose(g, key));
  };
  for (let day = 1; day <= 45; day++) {
    run('cafe:walk');
    run('shift');
    if (commands(g).find((c) => c.key === 'exam' && !c.disabled)) run('exam');
    if (level(g) >= 7) {
      while (spending(g) >= 10000 && g.fund < 100000) run('save:10000');
      while (spending(g) >= 1000 && g.fund < 100000) run('save:1000');
    }
    if (!gate(g)) break;
    run('home:walk');
    run('sleep');
    run('tomorrow');
  }
  assert.equal(g.career, 5);
  assert.equal(gate(g), '');
  run('store:walk');
  for (let i = 0; i < 7; i++) run('startup');
  assert.equal(g.career, 6);
  run('operate');
  assert.equal(g.business.revenue, 350);
  assert.equal(g.business.stock, 9);
});

test('Exact payment and both corrections use the real price, never the mistaken refund', () => {
  for (const [seed, offered] of [
    [1, 100],
    [500, 120],
    [1500, 150],
  ]) {
    const g = profile(seed);
    g.xp = 12000;
    charge(g, 'food', 380, 'meal');
    let p = choose(g, '@bill500');
    p = choose(p, '付款');
    assert.equal(p.bill.offered, offered);
    assert.equal(total(p.wallet), 2000);
    const wrong = p.queue[0].choices.find((c) => c.text !== p.queue[0].answer);
    const before = p;
    p = choose(p, wrong.text);
    assert.equal(total(p.wallet), 2000);
    assert.equal(p.queue[0].id, before.queue[0].id);
    p = finish(p);
    assert.equal(total(p.wallet), 1620);
    assert.equal(p.transactions.length, 1);
    assert.equal(p.rep, offered > 120 ? 2 : 0);
  }
  const g = profile(1);
  charge(g, 'tea', 150, 'tea');
  deposit(g, 100);
  deposit(g, 50);
  const p = choose(g, '付款');
  assert(!p.bill);
  assert.equal(total(p.wallet), 1850);
});
test('Cashier change comes from the shop, stays separate from the personal wallet', () => {
  let g = rehearsal(11);
  const money = total(g.wallet);
  g = choose(g, g.queue[0].answer);
  g = choose(g, '@bill1000');
  g = choose(g, '找钱');
  assert.equal(g.queue[0].id, 'till');
  assert.equal(total(g.wallet), money);
  g = choose(g, '@clear');
  g = fillTill(g);
  g = choose(g, '找钱');
  assert.equal(g.queue[0].id, 'refund');
  assert.equal(total(g.wallet), money);
});
test('All menu choices are unique across all recipes and ingredient preparation is saved', () => {
  for (const [i, d] of dishes.entries()) {
    const g = profile(i);
    g.cooking = 30;
    g.xp = 7000;
    g.fridge = { ...d[2] };
    plan(g, i);
    cook(g);
    const p = finish(g);
    assert(p.today.cooking);
    assert.equal(p.today.rating, 5);
  }
});

const act = (g, key, seconds) => restore(JSON.stringify(play(g, g.rev, key, seconds)));
const wrongOption = g => g.queue[0].choices.find(c => c.text !== g.queue[0].answer).text;
function until(g, matches) {
  for (let i = 0; i < 120 && g.queue.length; i++) {
    if (matches(g.queue[0])) return g;
    if (g.queue[0].effect === 'till') g = fillTill(g);
    g = choose(g, g.queue[0].answer);
  }
  assert.fail('Could not reach ' + matches);
}
test('Retries preserve the countdown, timeout is charged once and only new seconds are measured', () => {
  let g = start(123);
  g = act(g, '睡觉', 4);
  assert.equal(g.attempt.elapsed, 4);
  assert.equal(g.attempt.budget, 15);
  g = act(g, '洗脸', 8);
  assert.equal(g.time, 390 + 10 + 16);
  assert.equal(g.words.起床.elapsed, 8);
  g = act(g, '@timeout', 15);
  assert.equal(play(g, g.rev, '@timeout', 17), g);
  assert.equal(g.today.late, 1);
  g = act(g, '起床', 19);
  assert.equal(g.words.起床.elapsed, 19);
  assert.equal(g.today.delay, 15 + 38);
  assert.equal(g.attempt.elapsed, 0);
  assert.equal(g.attempt.late, false);
  const legacy = JSON.parse(JSON.stringify(g));
  delete legacy.today.service;
  delete legacy.attempt.elapsed;
  assert.equal(restore(JSON.stringify(legacy)).today.service.completed, 0);
  assert.equal(restore(JSON.stringify(legacy)).attempt.elapsed, 0);
});
test('Menu and reload keep the clock without charging a retry twice', () => {
  const { elapsedTime } = require(root + 'model');
  let g = act(start(16), '睡觉', 2);
  const delay = g.today.delay;
  const notice = g.feedback;
  g = act(g, '@checkpoint', 6);
  assert.equal(elapsedTime(g), 6);
  assert.equal(g.today.delay, delay);
  assert.equal(g.feedback, notice);
  assert.equal(play(g, g.rev, '@checkpoint', 6), g);
  g = act(g, '@hint', 8);
  assert.equal(elapsedTime(g), 8);
  assert.equal(g.words.起床.elapsed, 2);
  const next = act(g, '起床', 9);
  assert.equal(next.today.delay, 5 + 2 * 9);
  assert.equal(next.words.起床.elapsed, 9);
  assert.equal(elapsedTime(next), 0);
  const bill = act(choose(rehearsal(11), rehearsal(11).queue[0].answer), '@bill10', 11);
  assert.equal(elapsedTime(bill), 11);
  assert.equal(elapsedTime(act(bill, '@clear', 12)), 12);
});
test('Reopening a fast order cannot reset its tip deadline', () => {
  let g = until(rehearsal(3), s => s.ticket);
  g = act(g, '@checkpoint', 12);
  const after = choose(g, g.queue[0].answer);
  assert.equal(after.today.service.tips, 0);
  assert.equal(after.today.service.completed, 1);
});
test('Route recovery displays a map for the next direction and no longer after that turn', () => {
  let g = rehearsal(2);
  g = choose(g, wrongOption(g));
  assert(g.route.lost);
  g = choose(g, '查看地图');
  assert.equal(g.queue[0].showMap, true);
  assert.equal(g.queue[0].effect, 'move');
  g = choose(g, g.queue[0].answer);
  assert(!g.queue[0]?.showMap);
  assert.equal(finish(g).at, 'cafe');
});
test('An early arrival starts at 09:30 and complaint practice actually starts with a complaint', () => {
  const g = rehearsal(3);
  assert.equal(g.time, 570);
  assert.equal(g.today.lostXp, 0);
  const angry = rehearsal(13);
  assert.equal(angry.queue[0].effect, 'complaint');
  const corrected = choose(angry, angry.queue[0].answer);
  assert.equal(corrected.queue[0].effect, 'counter');
  assert.equal(finish(corrected).today.service.tips, 0);
});
test('A solo lunch cannot consume the appointment with Xiao Mei at the tea shop', () => {
  let g = profile(11);
  Object.assign(g, { at: 'restaurant', xp: 6000 });
  g.today.meeting = true;
  g = choose(g, 'order:0');
  assert.equal(g.queue[0].answer, '一位。');
  assert(!g.queue.some(s => s.effect === 'meet'));
  g = finish(g);
  assert(g.today.meeting);
  assert(!g.metDay);
  g = finish(choose(g, 'tea:walk'));
  g = finish(choose(g, 'order:2'));
  assert(!g.today.meeting);
  assert.equal(g.metDay, g.day);
  assert.equal(g.favorite, '柠檬茶');
});
test('Delay from retries affects shift time, XP penalty only once and none at 09:30', () => {
  const onTime = profile(1);
  onTime.at = 'cafe';
  onTime.xp = 3000;
  onTime.time = 570;
  assert.equal(choose(onTime, 'shift').xp, 3000);
  let g = start(12);
  g = act(g, '睡觉', 4);
  g = act(g, '@timeout', 15);
  g = finish(act(g, '起床', 80));
  g = finish(choose(g, 'cafe:walk'));
  assert(g.time > 570);
  const before = g.xp;
  g = choose(g, 'shift');
  assert(g.today.lostXp > 0);
  assert.equal(before - g.xp, g.today.lostXp);
  assert.equal(g.queue[1].id, 'late');
  assert.equal(play(g, g.rev, 'shift'), g);
});
test('Traffic tickets debit once per violation, never on a wrong direction or timeout', () => {
  let g = rehearsal(6);
  const cash = total(g.wallet);
  g = act(g, '@timeout', 12);
  assert.equal(total(g.wallet), cash);
  g = choose(g, wrongOption(g));
  assert.match(g.feedback, /Biên bản/);
  g = choose(g, wrongOption(g));
  assert.equal(total(g.wallet), cash - 200);
  g = choose(g, '停车');
  assert.equal(g.queue[0].id, 'green');
  assert.equal(g.at, 'home');
  g = choose(g, '安全通过');
  g = choose(g, wrongOption(g));
  assert.equal(total(g.wallet), cash - 300);
  g = choose(g, '减速');
  g = choose(g, wrongOption(g));
  assert.equal(total(g.wallet), cash - 300);
  g = until(g, s => s.id === 'park');
  g = choose(g, wrongOption(g));
  assert.equal(g.today.incidents.length, 3);
  assert.equal(total(g.wallet), cash - 400);
  g = until(rehearsal(2), s => s.id === 'crossing');
  g.wallet = { 10: 1 };
  g = choose(g, wrongOption(g));
  assert.equal(total(g.wallet), 0);
  assert.equal(g.unpaidFines, 40);
  g = finish(choose(finish(g), 'shift'));
  assert.equal(g.unpaidFines, 0);
  assert.equal(total(g.wallet), 4500 + g.today.service.tips - 40);
});
test('Door and bike locks warn before a single theft, without negative balances', () => {
  for (let g of [until(start(4), s => s.id === 'lock'), until(rehearsal(6), s => s.id === 'lock-bike')]) {
    const cash = total(g.wallet);
    for (let i = 0; i < 2; i++) g = choose(g, wrongOption(g));
    assert.equal(total(g.wallet), cash);
    assert.match(g.feedback, /mất trộm/);
    g = choose(g, wrongOption(g));
    const after = total(g.wallet);
    assert(after < cash && after >= 0);
    g = choose(g, wrongOption(g));
    assert.equal(total(g.wallet), after);
    assert.equal(g.today.incidents.length, 1);
    assert.equal(g.transactions.length, 1);
  }
});
test('Breakfast is a real choice, advanced home and kitchen steps use clickable objects', () => {
  const g = until(start(7), s => s.effect === 'breakfast');
  for (const { text } of g.queue[0].choices) {
    const p = choose(g, text);
    assert.equal(p.today.breakfast, text);
    assert.equal(p.today.wrong, 0);
    assert.equal(p.fullness, 100);
  }
  const p = profile(21);
  p.xp = 5000;
  morning(p);
  assert(p.queue.filter(s => s.spots).length >= 3);
  assert(rehearsal(5).queue.some(s => s.spots && s.id.startsWith('tool-')));
});
test('Pick up both dental items before brushing, including the memory round', () => {
  for (const stage of [1, 8]) {
    const g = start(51);
    reward(g, g.queue[0], '起床', 1);
    g.words['起床'].stage = stage;
    morning(g);
    const bath = g.queue.filter(s => s.room === 'bathroom');
    assert.deepEqual(bath.slice(0,4).map(s => s.answer), ['牙刷', '牙膏', '刷牙', '洗脸']);
    assert.equal(bath[0].choices.length, 11);
    assert.equal(bath[1].spots, true);
    assert.equal(bath[2].cue === 'memory', stage === 8);
  }
});
test('Review three distinct words from yesterday before starting the next morning', () => {
  let g = finish(start(11));
  const seen = Object.keys(g.words);
  g = finish(choose(g, 'sleep'));
  g = choose(g, 'tomorrow');
  assert.equal(g.queue[3].id, 'wake');
  const quiz = g.queue.slice(0,3);
  assert.equal(new Set(quiz.map(q => q.answer)).size,3);
  for (const q of quiz) {
    assert(q.id.startsWith('quiz-'));
    assert(seen.includes(q.answer) || q.answer === '睡觉');
    assert(q.prompt.vi.includes(g.words[q.answer].term.vi));
    g = choose(g, wrongOption(g));
    assert.equal(g.queue[0].answer,q.answer);
    assert.equal(play(g,g.rev,'shift'),g);
    g = choose(g,q.answer);
  }
  assert.equal(g.queue[0].id, 'wake');
});
test('Promotion requires 2/4/6/8 familiar terms and a job scenario, errors fail the whole exam', () => {
  for(let career=1; career<=4; career++) {
    const g = rehearsal(14);
    g.career=career;
    g.queue=[];
    g.today.exam=false;
    exam(g);
    assert.equal(g.queue.length,career*2+1);
    assert.equal(g.queue.at(-1).effect,'exam');
    for(const q of g.queue.slice(0,-1)) {
      assert(q.id.startsWith('exam-word-'));
      assert(q.choices.every(c => g.words[c.text]));
    }
    assert.equal(finish(g).career,career+1);
    assert.equal(finish(choose(g,wrongOption(g))).career,career);
  }
});
test('Tea tables allow free seating, keep the order at its table and clear on departure', () => {
  const { doors } = require(root + 'cityMotion');
  const enter = (k) => ['enter', k, doors[k].x, doors[k].y].join(':');
  let g = cityAtLevel(5);
  assert.equal(play(g, g.rev, 'sit:1'), g);
  g = choose(g, enter('tea'));
  const cash = total(g.wallet), time = g.time;
  assert.equal(play(g, g.rev, 'sit:5'), g);
  assert.equal(restore(JSON.stringify({ ...g, teaTable: 5 })).teaTable, undefined);
  assert.equal(play(g, g.rev, 'stand'), g);
  for (const n of [1, 2, 3, 4]) {
    g = choose(g, 'sit:' + n);
    assert.equal(g.teaTable, n);
    assert.equal(g.queue.length, 0);
    assert.equal(g.time, time);
    assert.equal(total(g.wallet), cash);
  }
  assert.equal(choose(g, 'stand').teaTable, undefined);
  g = choose(g, 'order:2');
  assert.equal(g.queue[0].id, 'order-out');
  assert.equal(g.teaTable, 4);
  assert.equal(play(g, g.rev, 'sit:1'), g);
  assert.equal(play(g, g.rev, 'stand'), g);
  const legacy = { ...g, teaTable: undefined };
  assert.equal(restore(JSON.stringify(legacy)).teaTable, 1);
  g = finish(g);
  assert.equal(g.teaTable, 4);
  assert.equal(total(g.wallet), cash - 120);
  assert.equal(choose(g, enter('home')).teaTable, undefined);
  assert.equal(choose(g, 'home:walk').teaTable, undefined);
});
test('Tea menu tracks paid drinks individually across reloads and resets the next day', () => {
  let g = profile(12);
  g.at='tea';
  g.xp=6500;
  const orders = g => commands(g).filter(c => c.key.startsWith('order:'));
  const used = g => orders(g).filter(c => c.disabled === 'Đã dùng hôm nay').map(c=>c.key);
  g=finish(choose(g,'order:1'));
  assert.deepEqual(used(g), ['order:1']);
  assert.equal(play(g,g.rev,'order:1'),g);
  // Existing users only have the last purchased drink.
  delete g.today.consumed;
  g=restore(JSON.stringify(g));
  assert.deepEqual(used(g), ['order:1']);
  g=finish(choose(g,'order:0'));
  assert.deepEqual(used(g), ['order:0','order:1']);
  g=finish(choose(g,'order:2'));
  assert.deepEqual(used(g), ['order:0','order:1','order:2']);
  g.day++;
  morning(g);
  assert.deepEqual(used(finish(g)), []);
});
test('A pedestrian must see green before the next direction becomes available', () => {
  let g=until(rehearsal(2),s=>s.id==='crossing');
  const at=g.at;
  g=choose(g,'等绿灯');
  assert.equal(g.queue[0].id,'green');
  assert.equal(g.at,at);
  g=choose(g,wrongOption(g));
  assert.equal(g.queue[0].id,'green');
  assert.equal(g.at,at);
  g=choose(g,'安全通过');
  assert.equal(g.queue[0].effect,'move');
});
test('Cafe orders grow daily, pay for speed, and wrong items require an apology and correction', () => {
  let g = until(rehearsal(3), s => s.ticket);
  const original = g.queue[0];
  const before = total(g.wallet);
  assert.equal(g.today.service.guests, 2);
  assert(original.ticket.last && original.answer.includes('蛋糕'));
  const slow = act(g, original.answer, 11);
  assert.equal(slow.today.service.tips, 0);
  assert.equal(slow.today.service.first, 1);
  const prompt = act(g, wrongOption(g), 4);
  assert.equal(prompt.queue[0].effect, 'complaint');
  assert.equal(prompt.queue[1].id, original.id);
  g = choose(prompt, wrongOption(prompt));
  assert.equal(g.queue[0].effect, 'complaint');
  g = choose(g, g.queue[0].answer);
  assert.equal(g.attempt.elapsed, 4);
  g = act(g, original.answer, 5);
  assert.equal(g.today.service.tips, 0);
  assert.equal(g.today.service.complaints, 1);
  assert.equal(g.queue[0].answer, '拿铁');
  g = choose(g, '拿铁');
  const tips = g.today.service.tips;
  assert(tips > 0);
  assert.equal(total(g.wallet), before + tips);
  g = finish(g);
  assert.equal(total(g.wallet), before + 1000 + tips);
  assert.equal(g.today.service.completed, 2);
  assert.equal(g.today.service.first, 1);
  assert.match(g.history.at(-1), /2 khách/);
  for (const [day, fields] of [[2, ['item','topping']], [3, ['item','topping','sugar','ice']], [4,['item','cups','topping','sugar','ice']]]) {
    const p = profile(45);
    Object.assign(p, { at: 'cafe', xp: 6000, day, shifts: day - 1 });
    let h = until(choose(p,'shift'), s => s.customer === day + 1);
    assert.deepEqual(h.queue.filter(s=>s.ticket).map(s=>s.ticket.field),fields);
    if(day > 2) {
      h = until(h, s=>s.ticket?.field === 'sugar');
      h = choose(h,wrongOption(h));
      assert.equal(h.queue[0].effect,'complaint');
      assert.match(h.queue[0].prompt.text,/甜度/);
    }
    assert.equal(finish(h).today.service.completed,day + 1);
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

test('Shopping trip asks for help, collects six eggs and requires a visit to the cashier', () => {
  let g = rehearsal(4, 17);
  const budget = total(g.wallet);
  const price = cost(g.list, g);
  const eggs = g.fridge['鸡蛋'] || 0;
  assert.equal(g.queue[0].id, 'ask-staff');
  assert.equal(g.queue[0].answer, '我想找西红柿。');
  g = act(g, wrongOption(g), 3);
  assert.equal(g.today.shoppingSeconds, 3);
  g = act(g, '@checkpoint', 5);
  g = act(g, g.queue[0].answer, 7);
  assert.equal(g.today.shoppingSeconds, 7);
  g = until(g, s => s.id === 'qty-鸡蛋');
  assert.equal(g.queue[0].answer, '六个');
  g = choose(g, '四个');
  assert(!g.cart['鸡蛋']);
  g = choose(g, '六个');
  assert.equal(g.cart['鸡蛋'], 6);
  g = until(g, s => s.id === 'aisle-checkout');
  assert.deepEqual(g.cart, g.list);
  g = choose(g, '蔬菜区');
  assert.equal(g.queue[0].id, 'aisle-checkout');
  assert.equal(total(g.wallet), budget);
  g = choose(g, '收银区');
  assert.equal(g.queue[0].effect, 'checkout');
  const paid = finish(g);
  assert(paid.today.shopping);
  assert.equal(total(paid.wallet), budget - price);
  assert.equal(paid.fridge['鸡蛋'], eggs);
  assert.equal(paid.bag['鸡蛋'], 6);
  assert.equal(play(paid, paid.rev, 'stow:all'), paid);
});

test('An old supermarket save retains the original shelf choices and starts with a valid clock', () => {
  let g = profile(22);
  g.at = 'market';
  g.list = { 盐: 1 };
  shop(g);
  g = until(g, s => s.id.startsWith('aisle-'));
  delete g.today.shoppingSeconds;
  const aisle = g.queue[0];
  aisle.choices = aisle.choices.filter(c => c.text !== '调味品区');
  aisle.shelf = 2;
  aisle.answer = '粮油区';
  g.queue[1].shelf = g.queue[2].shelf = 2;
  g = restore(JSON.stringify(g));
  assert.equal(g.today.shoppingSeconds, 0);
  assert.equal(g.queue[0].choices.length, 7);
  assert(finish(g).today.shopping);
});

test('Supermarket shelves carry only matching goods, wrong quantity cannot stock the fridge', () => {
  const { goods } = require(root+'kitchen');
  for (const [key,item] of Object.entries(goods)) {
    const g = profile(3);
    g.at='market';
    g.xp=6000;
    g.list = { [key]: 3 };
    shop(g);
    let h=until(g,s=>s.id.startsWith('aisle-'));
    assert.equal(h.queue[0].choices.length,8);
    h=choose(h,h.queue[0].answer);
    assert(h.queue[0].choices.every(c=>goods[c.text].section===item.section));
    h=choose(h,key);
    h=choose(h,wrongOption(h));
    assert.deepEqual(h.cart,{});
    h=choose(h,h.queue[0].answer);
    assert.equal(h.cart[key],3);
    assert.deepEqual(h.fridge,g.fridge);
  }
});
test('Fruit hunt accepts any order, preserves the rack on reload and never adds a wrong pick', () => {
  const { stock, goods, orderLine } = require(root + 'kitchen');
  assert.equal(stock.length, 8);
  assert(stock.every(items => items.length >= 10 && items.length <= 20));
  assert.equal(stock[5].length, 18);
  assert.equal(orderLine('葡萄', 2), '两串葡萄');
  assert.equal(orderLine('香蕉', 1), '一根香蕉');
  let g = rehearsal(4, 8903, 'fruit');
  const items = Object.keys(g.list);
  assert.equal(items.length, 3);
  assert(items.every(k => goods[k].section === 5));
  const totalBefore = total(g.wallet);
  const price = cost(g.list, g);
  g = choose(g, g.queue[0].answer);
  assert.equal(g.queue[0].type, 'hunt');
  const rack = g.queue[0].choices;
  assert.deepEqual(new Set(rack.map(c => c.text)), new Set(Object.keys(goods)));
  for (const key of items) assert(g.queue[0].prompt.text.includes(orderLine(key, g.list[key])));
  const wrong = stock[5].find(k => !items.includes(k));
  g = act(g, wrong, 5);
  assert(g.feedback.includes(wrong));
  assert(g.feedback.includes(word(goods[wrong].name).vi));
  assert.equal(g.attempt.elapsed, 5);
  g = act(g, '@hint', 8);
  assert.equal(g.attempt.checkpoint, 8);
  assert.equal(g.today.wrong, 1);
  assert.deepEqual(g.cart, {});
  assert.equal(play(g, g.rev, '收银区'), g);
  for (const key of items.reverse()) {
    assert.deepEqual(g.queue[0].choices, rack);
    g = choose(g, key);
    assert.equal(g.queue[0].id, 'qty-' + key);
    assert.equal(g.words[key].right, 1);
    g = choose(g, wrongOption(g));
    assert(!g.cart[key]);
    g = choose(g, g.queue[0].answer);
    assert.equal(g.cart[key], g.list[key]);
    if (g.queue[0].type === 'hunt') {
      assert.equal(play(g, g.rev, key), g);
      assert(!g.queue[0].prompt.text.includes(key));
    }
  }
  assert.deepEqual(g.cart, g.list);
  assert.equal(total(g.wallet), totalBefore);
  const paid = finish(g);
  assert.equal(total(paid.wallet), totalBefore - price);
  for (const key of items) assert.equal(paid.bag[key], g.list[key]);
});

test('Four-aisle hunt accounts for toothpaste, household stock, price and replanning', () => {
  const { goods } = require(root + 'kitchen');
  const all = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    let g = profile(seed * 928561);
    g.xp = 1500;
    if (seed % 2) g.bag.needPaste = 1;
    g = choose(g, 'plan:-2');
    const list = { ...g.list };
    assert.equal(Object.keys(list).length, 4);
    const aisles = new Set(Object.keys(list).map(k => goods[k].section));
    assert.equal(aisles.size, 4);
    for (const a of aisles) all.add(a);
    if (seed % 2) assert.equal(list.牙膏, 1);
    const other = choose(g, 'plan:0');
    assert.equal(other.marketTask, undefined);
    assert.equal(other.recipe, '煎鸡蛋');
    g.at = 'market';
    const after = finish(choose(g, 'shop'));
    assert(after.today.shopping);
    assert.equal(after.marketTask, undefined);
    assert.equal(total(after.wallet), total(g.wallet) - cost(list, g));
    for (const k in list) assert.equal(after.bag[k], (g.bag[k] || 0) + list[k]);
    const stored = choose({...after, at: 'home'}, 'stow:all');
    for (const k in list) {
      const where = goods[k].section === 6 ? 'bag' : 'fridge';
      assert.equal(stored[where][k], (g[where][k] || 0) + list[k]);
    }
  }
  assert.equal(all.size, 8);
});

test('Starting at the supermarket respects unlocks, existing plans, stock and daily limits', () => {
  const g = profile(210);
  g.at = 'market';
  assert.equal(play(g, g.rev, 'hunt:fruit'), g);
  g.xp = 1500;
  const fruit = choose(g, 'hunt:fruit');
  assert.equal(fruit.marketTask, 'fruit');
  assert.equal(play(fruit, fruit.rev, 'hunt:mixed'), fruit);
  const paid = finish(choose(fruit, 'shop'));
  assert.equal(play(paid, paid.rev, 'hunt:fruit'), paid);
  g.recipe = '煎鸡蛋';
  assert.equal(play(g, g.rev, 'hunt:mixed'), g);
});

test('Daily price variation stays consistent between shopping list, budget and final checkout', () => {
  const sums = new Set();
  for (let day = 2; day < 9; day++) {
    const g = profile(day);
    g.day = day;
    g.xp = 6000;
    morning(g);
    g.queue = [];
    g.list = { 鸡蛋: 3, 青椒: 2 };
    const quote = cost(g.list, g);
    sums.add(quote);
    assert.equal(spending(g), total(g.wallet) - g.reserve - quote);
    g.at = 'market';
    shop(g);
    const after = finish(g);
    assert.equal(total(after.wallet), total(g.wallet) - quote);
    assert.equal(after.bag.青椒, 2);
  }
  assert(sums.size > 1);
});
test('Untimed practice does not charge for reading time or give automatic tips', () => {
  const p = start(2);
  assert.equal(play(p, p.rev, '@timeout', 90, false), p);
  assert.equal(play(p, p.rev, '睡觉', 60, false).today.delay, 5);
  const g = until(rehearsal(3), s => s.ticket);
  assert.equal(play(g, g.rev, g.queue[0].answer, 35, false).today.service.tips, 0);
});
test('Custom savings respect committed purchases and reserves including the last jiao', () => {
  const g=rehearsal(17);
  g.list={鸡蛋:2};
  for(const bad of ['save:0','save:-100','save:0.1','save:Infinity','save:1e3','save:'+(spending(g)+1)])
    assert.equal(play(g,g.rev,bad),g);
  const h=choose(g,'save:2355');
  assert.equal(h.fund,2355);
  const p=choose(h,'save:'+spending(h));
  assert.equal(p.fund,spending(g));
  assert.equal(total(p.wallet),g.reserve+cost(g.list));
  assert.equal(p.transactions.length,2);
  g.xp=0;
  assert.equal(play(g,g.rev,'save:1'),g);
});
test('Cash register varies amounts, saves exact change and never debits the player', () => {
  const pairs = new Set();
  for(let seed=10;seed<25;seed++){
    let g=rehearsal(11,seed);
    const cash=total(g.wallet), {total:price,paid}=g.queue[0].register;
    assert.equal(g.queue[0].answer,price/10+'元');
    pairs.add([price,paid].join('/'));
    g=choose(g,g.queue[0].answer);
    g=fillTill(g);
    assert.equal(total(g.today.till),paid-price);
    g=choose(g,'找钱');
    assert.equal(g.queue[0].answer,'找您'+(paid-price)/10+'元。');
    assert.equal(total(g.wallet),cash);
  }
  assert(pairs.size>5);
});

const { createProgress, newId } = require(root + 'progress');
const { randomUUID } = require('node:crypto');

// Each device has its own browser storage. The fake service enforces the same save ID check as PostgreSQL.
function devices(t) {
  const sessions = [], visits = new Set(), storage = new Map();
  const cloud = { writes: 0, offline: false, save: null, status: 200 };
  const dodo = { writes: 0, offline: false, save: null, status: 200 };
  const cityVisits = new Set();
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const originalFetch = globalThis.fetch;
  t.after(() => {
    sessions.forEach(s => s.close());
    globalThis.fetch = originalFetch;
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  });
  globalThis.fetch = async (url, { method, body }) => {
    assert(['/api/game/progress', '/api/game/dodo/progress'].includes(url));
    const city = url === '/api/game/dodo/progress';
    const remote = city ? dodo : cloud;
    const history = city ? cityVisits : visits;
    if (remote.offline) throw new Error('offline');
    if (remote.status !== 200) return Response.json({}, { status: remote.status });
    const { id, player, visitId, base, game } = JSON.parse(body);
    assert.equal(player, 'account');
    if (method === 'POST') {
      history.add(visitId);
      return Response.json({ visits: [...history], save: remote.save });
    }
    if (base !== (remote.save?.id ?? null)) {
      return Response.json({ ok: false, save: remote.save }, { status: 409 });
    }
    remote.save = { game, id };
    remote.writes++;
    return Response.json({ ok: true });
  };

  function open(name, player = 'account', gameId = 'life') {
    const local = storage.get(name) ?? new Map();
    storage.set(name, local);
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
      getItem: key => local.get(key) ?? null,
      setItem: (key, value) => local.set(key, value),
    } });
    const screen = {};
    const store = createProgress(player, randomUUID(), g => screen.game = g, s => screen.sync = s, gameId);
    sessions.push(store);
    return { ...store, screen, local };
  }
  return { open, cloud, visits, dodo, cityVisits };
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
  const fed = step(breakfast, '饺子');
  assert.equal(fed.today.breakfast, '饺子');
  assert.equal(step(fed, 'city-breakfast'), fed);
  assert.deepEqual(fed.queue, []);
  assert.deepEqual(fed.unlocked, day.unlocked);
  assert.equal(step(step(fed, 'sleep'), 'tomorrow').day, 3);
  assert.equal(home.report, false);
  assert.equal(home.rev, 0);
});

test('DoDo migrates interrupted bedtime and morning saves without modifying the original game', () => {
  const { resumeCity, playCity } = require(root + '../thanh-pho-dodo/cityGame');
  const home = cityAtLevel(5);
  const legacy = choose(home, 'sleep');
  assert.equal(legacy.queue[0].effect, 'sleep');
  assert.equal(legacy.report, false);
  const city = resumeCity(restore(JSON.stringify(legacy)));
  assert.equal(city.report, true);
  assert.deepEqual(city.queue, []);
  const oldDay = choose(finish(legacy), 'tomorrow');
  assert(oldDay.queue.some(s => s.id === 'wake'));
  assert(oldDay.queue.some(s => s.id === 'lock'));
  const upgraded = resumeCity(oldDay);
  assert.deepEqual(upgraded.queue, []);
  assert.deepEqual(upgraded.words, oldDay.words);
  assert.equal(upgraded.xp, oldDay.xp);
  assert.equal(upgraded.day, oldDay.day);
  assert.equal(playCity(upgraded, upgraded.rev, 'enter:market:1628:550').at, 'market');
  assert.equal(legacy.queue[0].effect, 'sleep');
  assert(oldDay.queue.length > 10);
  const going = choose(home, 'cafe:bike');
  assert.equal(resumeCity(going).route, null);
  assert.deepEqual(resumeCity(going).queue, []);
  const invitation = choose(home, 'invite');
  assert.deepEqual(resumeCity(invitation).queue, []);
});

test('DoDo starts each day in free movement and offers previous-day review on demand', () => {
  const { resumeCity, playCity } = require(root + '../thanh-pho-dodo/cityGame');
  let city = cityAtLevel(2);
  for (const s of start(21).queue.slice(0, 4)) reward(city, s, s.answer, 2);
  city = playCity(city, city.rev, 'sleep');
  city = playCity(city, city.rev, 'tomorrow');
  assert.deepEqual(city.queue, []);
  city = playCity(city, city.rev, 'review');
  for (let i = 0; i < 3; i++) {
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

const pixel = require(root + '../thanh-pho-dodo/cityGame');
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
  const { quest, questIds } = require(root + '../thanh-pho-dodo/quests');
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
  const work = () => {
    if (g.today.paid) {
      enter('home');
      run('sleep');
      run('tomorrow');
    }
    enter('cafe');
    while (!g.today.paid) {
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
  for (const key of questIds) run('dodo:accept:' + key + ':500:570');
  reject('dodo:story:answer:1:greet:早上好！');
  run('dodo:find:neighbors:389');
  assert.equal(quest(g,'neighbors').found, 1);
  answer(1,'greet','晚安！');
  assert.equal(g.dodoStory.mistakes, 1);
  assert.equal(storyView(g).found, 0);
  answer(1,'greet','早上好！');
  run('dodo:find:items:冰箱');
  assert.equal(quest(g,'items').found, 1);
  run('dodo:find:places:cafe');
  assert.equal(quest(g,'places').found, 1);
  claim(1);
  for (const key of questIds) {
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
  visit('teashop');
  run('dodo:find:neighbors:2933');
  reject('dodo:story:answer:6:ice:少冰');
  answer(6,'error','去冰');
  answer(6,'ice','少冰');
  answer(6,'confirm','确认订单');
  claim(6);
  while (level(g) < 7) work();
  visit('bank');
  accept(7);
  assert.equal(storyView(g).quiz, 'deposit');
  answer(7,'deposit','存钱');
  assert.equal(g.fund, 0);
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
  const { quest, questIds } = require(root + '../thanh-pho-dodo/quests');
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
  for (const id of questIds) complete(id);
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

test('All old activities are retired from DoDo saves at every location, including a checkout', () => {
  const { rehearsal } = require(root + 'scenes');
  for (let n = 1; n <= 20; n++) {
    const old = rehearsal(n, 17);
    const copy = JSON.stringify(old);
    const fresh = pixel.resumeCity(restore(copy));
    assert.equal(JSON.stringify(old), copy);
    for (const key of ['xp','day','at','wallet','list','cart','fridge','fund','business','career','shifts']) {
      assert.deepEqual(fresh[key], old[key], key + ' in scene ' + n);
    }
    assert.deepEqual(fresh.unlocked, []);
    assert.deepEqual(fresh.queue, []);
    assert.equal(fresh.route, null);
    assert.equal(fresh.bill, null);
  }
  const start = cityAtLevel(5);
  const tea = { ...start, at: 'tea', teaTable: 1 };
  const billing = choose(tea, 'order:1');
  const clean = pixel.resumeCity(billing);
  assert.deepEqual(clean.queue, []);
  assert.equal(clean.teaTable, 1);
  assert.deepEqual(clean.wallet, start.wallet);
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

test('Free cart persists across visits, checks stock and charges only on settlement in both games', () => {
  const { missing, goods, stock } = require(root + 'kitchen');
  assert.equal(Object.keys(goods).length, 103);
  assert.equal(new Set(stock.flat()).size, 103);
  for (const city of [true, false]) {
    const advance = city ? pixel.playCity : play;
    const act = city ? cityAction : choose;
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
    if (city) {
      g = act(act(g,'@bill1000'),'付款');
      if (g.bill) g = act(g, g.queue[0].answer);
    } else g = finish(g);
    assert.equal(total(g.wallet),cash-price);
    assert.equal(g.bag.纸巾,1);
    assert.equal(g.bag.胡萝卜,1);
    assert.equal(g.fridge.胡萝卜,undefined);
    assert.equal(g.fridge.纸巾,undefined);
    assert.equal(advance(g,g.rev,'cart:+米饭'),g);
    assert.equal(advance(g,g.rev,'stow:all'),g);
    g = city ? act(g, 'home:bike') : finish(act(g, 'home:bike'));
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
    g = city ? act(g,g.queue[0].answer) : finish(g);
    assert.equal(g.today.cooking,true);
    assert.equal(g.fridge.胡萝卜,0);
  }
});

test('Old fridge stock remains intact. Only paid food transfers and replanning counts the bag', () => {
  const { bagFood } = require(root + 'kitchen');
  for (const advance of [play, pixel.playCity]) {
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
  }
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
  for (const [k, n] of Object.entries(list).reverse()) {
    run('heard');
    run('pick:' + k);
    if (!g.dodoStudy.basket.picked.length) {
      run('count:6');
      assert.equal(g.dodoStudy.basket.selected, k);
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
    for (let i = 0; i < 2; i++) g = cityAction(g, 'dodo:study:answer:' + response);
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
    assert.equal(pixel.cityCommands(g).filter(c => c.key.startsWith('order:')).length, 8);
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
  const shift = cityAction(g, 'shift');
  assert.equal(shift.cafeTable, undefined);
  assert.equal(shift.queue[0].id, 'dodo-customer');
});

test('DoDo serves one customer at a time and resumes an interrupted shift at the counter', () => {
  let g = cityAction(cityAction(cityAtLevel(4),'cafe:bike'), 'shift');
  assert.equal(g.queue[0].id,'dodo-customer');
  g = cityAction(g, g.queue[0].answer, 2);
  assert(g.today.service.tips > 0);
  assert.deepEqual(g.queue,[]);
  g = cityAction(g,'shift');
  g = cityAction(g,'@leave');
  assert.equal(g.today.service.completed, 1);
  g = cityAction(g,'shift');
  const wrong = g.queue[0].choices.find(c=>c.text!==g.queue[0].answer).text;
  g = cityAction(g,wrong,4);
  assert.equal(g.queue[0].id,'dodo-apology');
  g = cityAction(g,g.queue[0].answer,2);
  assert.equal(g.attempt.elapsed,4);
  g = cityAction(g,g.queue[0].answer,6);
  assert.equal(g.queue[0].id,'dodo-register');
  const r = g.queue[0].register;
  const tray = require(root + 'wallet').change(r.paid-r.total);
  for(const [n, count] of Object.entries(tray)) for(let i=0;i<count;i++) g=cityAction(g,'@bill'+n);
  g = cityAction(g,'找零');
  assert.equal(g.today.paid,true);
  assert.equal(g.shifts,1);
  assert.deepEqual(g.queue,[]);
});

test('DoDo and the original journey have separate saves and history on a shared browser and another device', async t => {
  const { open, cloud, dodo, visits, cityVisits } = devices(t);
  const story = start(32);
  const city = require(root + '../thanh-pho-dodo/cityGame').startCity();
  assert.equal(city.day, 1);
  assert.equal(city.queue.length, 0);
  assert.equal(level(city), 1);
  for (const user of ['guest', 'account']) {
    const life = open('laptop', user);
    life.local.set('chinese-life:v1:' + user, JSON.stringify(story));
    await life.init();
    const before = life.local.get('chinese-life:v1:' + user);
    const town = open('laptop', user, 'dodo');
    await town.init();
    assert.equal(town.screen.game, undefined);
    await town.save(city);
    assert.equal(life.local.get('chinese-life:v1:' + user), before);
    assert.equal(JSON.parse(town.local.get('dodo-city:v1:' + user)).xp, city.xp);
    await life.refresh();
    assert.equal(life.screen.game.queue[0].id, 'wake');
    const reopened = open('laptop', user, 'dodo');
    await reopened.init();
    assert.equal(reopened.screen.game.xp, city.xp);
    assert.equal(reopened.screen.sync.status, user === 'guest' ? 'guest' : 'synced');
  }
  const laptop = open('second-device', 'account', 'dodo');
  await laptop.init();
  assert.deepEqual(laptop.screen.game, dodo.save.game);
  assert.equal(cloud.save.game.queue[0].id, 'wake');
  assert.equal(visits.size, 1);
  assert.equal(cityVisits.size, 3);
});

test('Restarting DoDo replaces a pending order and quests with a fresh city, preserving the other game', async t => {
  const { open, dodo } = devices(t);
  let run = { ...cityAtLevel(5), day: 8 };
  for (const key of ['dodo:accept:items:500:570', 'tea:bus', 'sit:2', 'order:1', '@bill500']) {
    run = cityAction(run, key);
  }
  assert(run.dodoQuests.items && run.bill && run.queue.length);
  for (const player of ['guest', 'account']) {
    const town = open('phone', player, 'dodo');
    const otherKey = 'chinese-life:v1:' + player;
    const story = JSON.stringify(start(32));
    town.local.set(otherKey, story);
    await town.init();
    await town.save(run);
    const fresh = pixel.restartCity(run);
    assert.deepEqual(fresh, { ...pixel.startCity(), rev: run.rev + 1 });
    assert.equal(pixel.playCity(fresh, run.rev, 'sleep'), fresh);
    await town.save(fresh);
    assert.equal(town.local.get(otherKey), story);
    if (player === 'guest') assert.equal(dodo.save, null);
    const reopened = open(player === 'guest' ? 'phone' : 'laptop', player, 'dodo');
    await reopened.init();
    assert.deepEqual(reopened.screen.game, fresh);
    assert(cityAction(reopened.screen.game, 'dodo:accept:items:500:570').dodoQuests.items);
  }
});

test('Existing journey moves to the account and resumes on another device, guests remain local', async t => {
  const { open, cloud, visits } = devices(t);
  const game = start(11);
  const a = open('phone');
  a.local.set('chinese-life:v1:account', JSON.stringify(game));
  await a.init();
  assert.equal(a.screen.sync.status, 'synced');
  assert.deepEqual(cloud.save.game, JSON.parse(JSON.stringify(game)));
  await a.refresh();
  assert.equal(visits.size, 1);
  a.close();

  const guest = open('tablet', 'guest');
  await guest.init();
  await guest.save(start(28));
  assert.equal(guest.screen.sync.status, 'guest');
  assert.ok(guest.local.has('chinese-life:v1:guest'));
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
  const initial = start(1);
  await a.save(initial);
  const b = open('same', 'guest');
  await b.init();
  const latest = choose(initial, '起床');
  await b.save(latest);
  await a.save(act(initial, '@checkpoint', 6));
  assert.equal(a.screen.game.queue[0].id, 'alarm');
  assert.equal(JSON.parse(a.local.get('chinese-life:v1:guest')).queue[0].id, 'alarm');
  assert.equal(a.refresh(), false);
});
test('Rapid moves, loss of connectivity and recovery do not drop the last completed turn', async t => {
  const { open, cloud } = devices(t);
  const a = open('phone');
  await a.init();
  const first = start(10), second = choose(first, first.queue[0].answer), third = choose(second, second.queue[0].answer);
  await Promise.all([a.save(first), a.save(second), a.save(third)]);
  assert.equal(cloud.writes, 2);
  assert.equal(cloud.save.game.rev, third.rev);
  cloud.offline = true;
  const fourth = choose(third, third.queue[0].answer);
  await a.save(fourth);
  assert.equal(a.screen.sync.status, 'offline');
  a.close();
  cloud.offline = false;
  const reload = open('phone');
  await reload.init();
  assert.equal(reload.screen.sync.status, 'synced');
  assert.equal(cloud.save.game.rev, fourth.rev);
  cloud.status = 403;
  await reload.save(choose(fourth, fourth.queue[0].answer));
  assert.equal(reload.screen.sync.status, 'session');
  assert.equal(cloud.save.game.rev, fourth.rev);
});

test('Diverging saves require an explicit choice even at the same turn number', async t => {
  const { open, cloud } = devices(t);
  const phone = open('phone');
  await phone.init();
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
