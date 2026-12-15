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
const { profile, level, limit } = require(root + 'model'),
  { morning, start } = require(root + 'home'),
  { restore, miss, reward } = require(root + 'learning');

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
  { total } = require(root + 'wallet');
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
  assert.equal(g.fridge.鸡蛋, 3);
  g.at = 'home';
  g.queue = [];
  cook(g);
  assert(g.queue.length > 12);
  eat(g);
  eat(g);
  assert.equal(g.fridge.鸡蛋, 0);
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
function choose(g, key) {
  const p = play(g, g.rev, key, 2);
  assert.notEqual(g, p, key + ' invalid at ' + g.at + ' ' + (g.queue[0]?.id || g.xp));
  return restore(JSON.stringify(p));
}
function finish(g) {
  let i = 0;
  while (g.queue.length) {
    assert(i++ < 120, 'stuck at ' + g.queue[0].id);
    const q = g.queue[0];
    if (q.effect === 'till') for (const n of [200, 100, 50, 10, 10, 10]) g = choose(g, '@bill' + n);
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
  for (const k in list) assert.equal((k === '牙膏' ? g.bag : g.fridge)[k], list[k]);
  g = finish(choose(g, 'home:walk'));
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
  g = choose(g, '@bill500');
  g = choose(g, '找钱');
  assert.equal(g.queue[0].id, 'till');
  assert.equal(total(g.wallet), money);
  g = choose(g, '@clear');
  for (const n of [200, 100, 50, 10, 10, 10]) g = choose(g, '@bill' + n);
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
  globalThis.fetch = async (_, { method, body }) => {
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
