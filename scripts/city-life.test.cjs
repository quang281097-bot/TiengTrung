// Run against the actual city reducer, with a save and resume between actions.
const { test } = require('node:test');
const { strict: assert } = require('node:assert');
const fs = require('node:fs');
const ts = require('typescript');

require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, f);

const base = '../src/app/game/thanh-pho-dodo/';
const { startCity, playCity, resumeCity } = require(base + 'cityGame');
const { currentScene, catalog, directory, dailyJobs, friendship, location, reached, todayIncidents, locked } = require(base + 'cityLife');
const { itinerary } = require(base + 'adventures');
const { cityArea, doors, entranceAt, districtAt } = require(base + 'districts');
const { personAt, residentByKey, townVisitors } = require(base + 'residents');
const { residentReplies } = require(base + 'residentReplies');
const { distance, mapPreview } = require(base + '../life/walkMap');
const { meetingPoint } = require(base + 'quests');
const { houseArea, foyer, doorstep, homeRooms } = require(base + '../life/homeMotion');
const { restore } = require(base + '../life/learning');
const { word } = require(base + '../life/model');
const { recallKey } = require(base + '../life/recall');
const { total } = require(base + '../life/wallet');
const play = (g, action) => playCity(g, g.rev, 'dodo:life:' + action);
const refuse = (g, action) => assert.equal(play(g, action), g, action);

test('Every resident has two bilingual conversation branches, including when visiting town', () => {
  for (const person of residentByKey.values()) {
    const choices = residentReplies(person);
    assert.equal(new Set(choices.map(c => c.player.text)).size, 2, person.key);
    assert.deepEqual(choices.map(c => c.reply), person.lines.slice(1), person.key);
    for (const { player } of choices) {
      assert(player.text && player.pinyin && player.vi, person.key);
    }
  }
  for (const visitor of townVisitors.values()) {
    assert.deepEqual(residentReplies(visitor), residentReplies(residentByKey.get(visitor.resident)));
  }
});

function action(g, key) {
  const next = play(g, key);
  assert.notEqual(next, g, key);
  assert.equal(next.rev, g.rev + 1);
  const loaded = restore(JSON.stringify(next));
  assert.equal(resumeCity(loaded), loaded, 'resume changed valid state: ' + key);
  return loaded;
}
function answer(g, pick) {
  const job = catalog.get(g.dodoLife.pin);
  const step = currentScene(g);
  const { x, y } = location(step.at).point;
  const choice = pick ?? (step.puzzle === 'coffee' || step.puzzle === 'lock' ? step.answers[0] :
    step.mode === 'arrange' ? step.answers.map((_, i) => i).join(',') : '0');
  return ['solve', job.id, g.dodoLife.runs[job.id].step, x, y, choice].join(':');
}

function finish(g, job, branch = 0, winter = true) {
  if (job.shift) {
    // A caller can pin an order in the street, but can answer only at the counter.
    g = structuredClone(g);
    g.at = 'cafe';
    g.today.service.guests = 6;
    g.time = g.today.clockIn = g.today.shift = 480;
  }
  const before = g;
  const start = 'start:' + job.id + (winter ? ':snow' : ':regular');
  g = action(g, start);
  refuse(g, start);
  const steps = itinerary(job, branch);
  for (const step of steps) {
    assert.equal(currentScene(g), step);
    const key = answer(g, step.paths ? String(branch) : undefined);
    g = action(g, key);
    refuse(g, key);
  }
  assert.equal(g.dodoLife.runs[job.id].claimed, g.day);
  if (job.shift) {
    g.at = 'home';
    g.today.service.guests = 0;
  }
  assert.equal(g.xp, before.xp + job.xp);
  assert.equal(g.today.xp, before.today.xp + job.xp);
  assert.equal(total(g.wallet), total(before.wallet) + job.yuan * 10);
  assert.equal(g.work, before.work);
  refuse(g, start);
  return g;
}

test('Map hints draw from the current position without moving the player or changing the active quest', () => {
  const game = action(startCity(), 'start:story-1:snow');
  const saved = structuredClone(game);
  const player = Object.freeze({ x: doors.home.x, y: doors.home.y });
  const resident = location(currentScene(game).at).point;
  const preview = mapPreview(cityArea, player, resident);
  assert.equal(preview.direction, 'sang phải');
  assert.equal(mapPreview(cityArea, player, meetingPoint).direction, 'sang trái');
  assert.equal(mapPreview(cityArea, player, player).direction, '');
  assert.equal(mapPreview(cityArea, doors.candy, resident).direction, 'sang trái');
  for (const [area, start, dest] of [[cityArea, player, doors.candy], [cityArea, player, resident],
    [houseArea, foyer, homeRooms.kitchen], [houseArea, foyer, doorstep]]) {
    const { points } = mapPreview(area, Object.freeze({ ...start }), dest);
    const path = points.split(' ');
    assert.equal(path[0], start.x + ',' + start.y);
    assert.equal(path.at(-1), dest.x + ',' + dest.y);
  }
  assert.deepEqual(game, saved);
});

test('The baker and florist stand beside their quest pins and can be approached from either side', () => {
  for (const [shop, id] of [['bakery', '1906'], ['florist', '2703']]) {
    const person = residentByKey.get(id);
    const pin = location(shop).point;
    assert.equal(person.shop, shop);
    assert(location(shop).name.vi.includes(person.name.vi));
    assert.deepEqual(location(id).point, pin);
    assert(distance(person, doors[shop]) < 65);
    assert(distance(person, pin) >= 34 && distance(person, pin) <= 52);
    assert.equal(entranceAt(pin), shop);
    for (const at of [id, shop]) {
      assert(reached(at, pin));
      assert(reached(at, doors[shop]));
      assert(reached(at, { x: person.x - 50, y: person.y }));
      assert(reached(at, { x: person.x + 50, y: person.y }));
      assert(!reached(at, { x: person.x - 210, y: person.y }));
    }
  }
});

test('The regular florist still accepts visitors across its full entrance', () => {
  for (const y of [480, 488, 490, 550, 612, 660]) {
    const point = { x: doors.florist.x, y };
    assert.equal(entranceAt(point), 'florist');
    assert(reached('florist', point));
  }
});

test('The kitten quest meets the visiting florist on the walk from home to the supermarket', () => {
  let g = action(startCity(), 'start:story-1:snow');
  g = action(g, answer(g));
  g = action(g, answer(g));
  const scene = currentScene(g);
  assert.equal(scene.at, 'flowerCart');
  const orange = scene.answers.indexOf('橙色');
  const solve = (p, pick = orange) => ['solve', 'story-1', 2, p.x, p.y, pick].join(':');
  let p = doors.home;
  const lan = townVisitors.get(scene.at);
  for (let i = 0; i < 220 && p.x < lan.x; i++) p = cityArea.slide(p, 3, 0);
  assert(reached(scene.at, p), 'walking east from home must reach the florist');
  assert.equal(lan.resident, '2703');
  for (const point of [p, location(scene.at).point, {x: lan.x - 50, y: lan.y}, {x: lan.x + 50, y: lan.y}]) {
    assert(reached(scene.at, point));
    const next = action(g, solve(point));
    assert.equal(next.dodoLife.runs['story-1'].step, 3);
    assert.equal(next.dodoLife.runs['story-1'].wrong, 0);
    assert.equal(currentScene(next).at, '633');
    refuse(next, solve(point));
  }
  for (const wrongPlace of [doors.home, doors.florist, doors.market, { x: lan.x - 80, y: lan.y }]) {
    assert(!reached(scene.at, wrongPlace));
    refuse(g, solve(wrongPlace));
  }
  const retry = action(g, solve(p, scene.answers.indexOf('黑色')));
  assert.equal(currentScene(retry).at, 'flowerCart');
  refuse(retry, solve(p));
  const recall = recallKey(word(scene.line));
  const ready = action(retry, solve(p, recall));
  assert.equal(currentScene(action(ready, solve(p))).at, '633');
});

test('Both paths through the first ten phone quests stay in the home district from a new save', () => {
  for (const branch of [0, 1]) {
    let g = startCity(), last = doors.home, walker = doors.home, length = 0;
    for (const job of directory.story.slice(0, 10)) {
      for (const scene of itinerary(job, branch)) {
        const goal = location(scene.at).point;
        assert.equal(districtAt(goal), 0, job.title);
        for (const point of cityArea.routeTo(last, goal)) {
          assert.equal(districtAt(point), 0, scene.at);
          length += distance(last, point);
          last = point;
        }
        assert(reached(scene.at, last), scene.at);
        // A new player can follow this street with just left and right.
        const target = personAt(scene.at) ?? goal;
        for (let i = 0; i < 500 && Math.abs(walker.x - target.x) > 3; i++) {
          walker = cityArea.slide(walker, 3 * Math.sign(target.x - walker.x), 0);
        }
        assert(reached(scene.at, walker), job.id + ' · ' + scene.at);
      }
      g = finish(g, job, branch, !!branch);
    }
    assert(length < 10000, 'unexpected detour: ' + length);
  }
});

test('Existing street saves keep their step, choice and rewards when meeting places change', () => {
  const sizes = [9, 4, 3, 5, 3, 3, 4, 3, 3, 4];
  const forks = { 1: 5, 2: 1, 4: 2 };
  for (const [index, count] of sizes.entries()) {
    const id = 'story-' + (index + 1);
    const fork = forks[index + 1];
    for (let step = 0; step <= count; step++) {
      const g = startCity();
      const run = { day: 1, step, wrong: 0 };
      if (fork !== undefined && step > fork) run.branch = 1;
      if (step === count) run.claimed = 1;
      g.dodoLife = { runs: { [id]: run }, points: {}, chats: {}, owned: [], worn: [] };
      if (!run.claimed) g.dodoLife.pin = id;
      const saved = resumeCity(restore(JSON.stringify(g)));
      assert.deepEqual(saved.dodoLife.runs[id], run, id + ' step ' + step);
      if (run.claimed) refuse(saved, 'start:' + id + ':regular');
      else assert.equal(districtAt(location(currentScene(saved).at).point), 0);
    }
  }
});

// Dodo's café chapters start only after today's five menu questions.
function learnCafeMenu(g) {
  const { lessonSize, menuReady } = require(base + 'cafeLesson');
  g = playCity(g, g.rev, 'menu-lesson');
  for (let n = 0; n < lessonSize; n++) {
    assert.equal(g.queue[0]?.id, 'dodo-menu');
    g = resumeCity(restore(JSON.stringify(playCity(g, g.rev, g.queue[0].answer))));
  }
  assert.ok(menuReady(g));
  return g;
}

test('All Dodo objectives have local destinations and chapters 4 and 7 use nearby residents while 6 stays at the counter', () => {
  const { storyView } = require(base + 'windowStory');
  const { lesson } = require(base + 'visits');
  for (let id = 1; id <= 10; id++) {
    let g = startCity();
    g.xp = 30000;
    g.dodoStory = { claimed: id - 1, active: true, marks: [], mistakes: 0 };
    const run = key => {
      const next = playCity(g, g.rev, key);
      assert.notEqual(next, g, key);
      g = resumeCity(JSON.parse(JSON.stringify(next)));
    };
    for (const {target} of storyView(g).tasks) {
      if (!target) continue;
      const point = location(target === 'bike' ? 'cafe' : target).point;
      assert.equal(districtAt(point), 0, target);
      assert(cityArea.onPath(point), target);
    }
    if (id === 6) {
      assert.equal(storyView(g).next.target, 'cafe');
      assert(!storyView(g).quiz);
      run('cafe:bike');
      assert(!storyView(g).quiz);
      g = learnCafeMenu(g);
      assert(!storyView(g).quiz);
      run('shift');
      run(g.queue[0].answer);
      assert.equal(storyView(g).quiz, 'error');
      continue;
    }
    if (![4, 7].includes(id)) continue;
    if (id === 4) {
      run('cafe:bike');
      assert.equal(storyView(g).conversation.key, 'flowerCart');
      run('dodo:find:neighbors:flowerCart');
      run('dodo:story:answer:4:gift:送给林奶奶。');
    }
    const { lessonAt, venue, conversation } = storyView(g);
    assert(!conversation);
    assert(lessonAt);
    const pos = location(lessonAt.key).point;
    const visit = (p, shop = venue) => ['dodo','visit',shop,p.x,p.y,lesson(shop, g.day).answer].join(':');
    for (const key of [visit(doors.home), visit(pos, 'bakery')]) assert.equal(playCity(g, g.rev, key), g);
    run(visit(pos));
    assert(!storyView(g).lessonAt);
    assert.equal(playCity(g, g.rev, visit(pos)), g);
    assert.equal(storyView(g).quiz, {4:'flower', 7:'deposit'}[id]);
  }
});

test('155 distinct routes have real contacts, reachable scenes, Chinese lines and complete choices', () => {
  assert.deepEqual(Object.values(directory).map(v => v.length), [30, 50, 30, 30, 15]);
  assert.equal(catalog.size, 155);
  assert.equal(new Set([...catalog.values()].map(j => j.title)).size, 155);
  assert.equal(new Set(directory.favor.map(j => j.person)).size, residentByKey.size);
  for (const job of catalog.values()) {
    assert(residentByKey.has(job.person));
    for (const branch of [0,1]) {
      let last = doors.home;
      for (const step of itinerary(job, branch)) {
        const goal = location(step.at).point;
        assert(cityArea.onPath(goal), step.at);
        if (goal.x !== last.x || goal.y !== last.y) assert.deepEqual(cityArea.routeTo(last, goal).at(-1), goal, job.id);
        last = goal;
        assert(step.line.split('|').every(Boolean) && step.line.includes('|'));
        assert(step.answers.length > 1 && step.answers.every(Boolean));
        if (step.mode !== 'arrange') assert.equal(new Set(step.answers).size, step.answers.length);
      }
    }
  }
});

test('Complete all 30 story missions on both paths, respecting level gates, then open the ten keepsakes', () => {
  for (const branch of [0,1]) {
    let g = startCity();
    refuse(g, 'start:story-2:snow');
    refuse(g, 'start:story-4:snow');
    refuse(g, 'start:secret-1:snow');
    for (const job of directory.story) {
      assert(!locked(g, job, true), job.title);
      g = finish(g, job, branch);
      if (job.id === 'story-1') {
        assert.equal(g.xp, 350);
        assert.equal(friendship(g, '389').points, 10);
        assert.equal(g.dodoLife.runs[job.id].branch, branch);
      }
      // Simulate existing city activities between story arcs.
      if (Number(job.id.split('-')[1]) % 3 === 0) g.xp += 2500;
    }
    assert(g.dodoLife.worn.includes('photo'));
    for (const job of directory.secret.slice(0,10)) g = finish(g, job);
    g = finish(g, directory.secret[14]);
    assert.equal(g.dodoStory, undefined);
  }
});

test('Route position, response validation, retry, pausing, game day and legacy saves', () => {
  const initial = startCity();
  assert.equal(resumeCity(initial), initial);
  let g = action(initial, 'start:story-1:snow');
  refuse(g, 'solve:story-1:0:0:0:0');
  refuse(g, answer(g, '0,0'));
  g = action(g, answer(g, '1'));
  assert(g.dodoLife.runs['story-1'].retry && !g.xp);
  g = action(action(g, 'pause:story-1'), 'start:story-1:snow');
  for (const pick of ['0', '1', '2', '@recall=错']) refuse(g, answer(g, pick));
  const review = answer(g, recallKey(word(currentScene(g).line)));
  g = action(g, review);
  refuse(g, review);
  assert.equal(g.dodoLife.runs['story-1'].step, 0);
  assert.equal(g.dodoLife.runs['story-1'].wrong, 1);
  assert.equal(g.xp, 0);
  g = action(g, answer(g));
  assert.equal(g.dodoLife.runs['story-1'].step, 1);
  g = action(g, 'pause:story-1');
  g = action(g, 'start:daily-1:regular');
  g = playCity(g, g.rev, 'sleep');
  refuse(g, 'start:story-1:snow');
  g = playCity(g, g.rev, 'tomorrow');
  g = action(g, 'start:story-1:snow');
  assert.equal(currentScene(g).at, 'breadCart');
  assert.equal(g.dodoLife.runs['daily-1'].day, 1);
  g.dodoLife.runs['daily-1'].step = 30;
  const fixed = resumeCity(g);
  assert(!fixed.dodoLife.runs['daily-1']);
  assert.equal(currentScene(fixed).at, 'breadCart');
  assert.equal(resumeCity({ ...initial, dodoLife: null }).xp, 0);
});

test('All 50 favors, ten daily rotations and weather events can be played without repeat payouts', () => {
  let g = startCity();
  for (const job of directory.favor) g = finish(g, job);
  const played = new Set();
  for (let day = 1; day <= 10; day++) {
    g.day = day;
    for (const job of dailyJobs(day)) {
      g = finish(g, job);
      played.add(job.id);
    }
  }
  assert.equal(played.size, 30);
  g.day++;
  assert.equal(dailyJobs(g.day)[0].id, 'daily-1');
  g = finish(g, dailyJobs(g.day)[0]);
  g.weather = 1;
  g.time = 1100;
  const eligible = todayIncidents(g, false);
  assert(eligible.some(job => job.condition === 'rain'));
  assert(!eligible.some(job => job.condition === 'night'));
  g = action(g,'evening');
  refuse(g,'evening');
  assert(todayIncidents(g, true).some(job => job.condition === 'night'));
  assert(todayIncidents(g, true).some(job => job.condition === 'snow'));
  assert(!todayIncidents(g, true).some(job => job.condition === 'rain'));
  for (let d = 0; d < 35; d++) {
    g.day++;
    const winter = d % 2 === 0;
    for (const job of todayIncidents(g, winter)) {
      g = finish(g,job,0,winter);
    }
  }
  for (const job of directory.event) assert(g.dodoLife.runs[job.id]?.claimed, job.title);
  g = finish(g, directory.secret[10]);
  g = finish(g, directory.secret[11]);
});

test('Every café request stays at the counter, including both refund and takeaway routes', () => {
  const orders = [...catalog.values()].filter(job => job.shift);
  assert.deepEqual(orders.map(j => j.id), ['story-16','story-17','daily-3']);
  for (const job of orders) {
    for (const branch of [0,1]) {
      let g = { ...startCity(), xp: 4000 };
      if (job.after) g.dodoLife = {
        runs: { [job.after]: { day:1, wrong:0, step:itinerary(catalog.get(job.after),0).length, branch:0, claimed:1 } },
        points:{}, chats:{}, owned:[], worn:[],
      };
      g = action(g,'start:'+job.id+':regular');
      refuse(g,answer(g));
      g = playCity(g,g.rev,'cafe:bike');
      refuse(g,answer(g));
      g = learnCafeMenu(g);
      g = playCity(g,g.rev,'shift');
      assert.equal(g.queue[0].id,'dodo-customer');
      g = playCity(g,g.rev,g.queue[0].answer,1);
      const time = g.time;
      for (const scene of itinerary(job,branch)) {
        assert.equal(scene.at,'cafe');
        assert.equal(currentScene(g),scene);
        g = action(g,answer(g,scene.paths ? String(branch) : undefined));
        assert.equal(g.time,time);
      }
      assert.equal(g.dodoLife.runs[job.id].claimed,g.day);
      assert.equal(g.today.service.completed,1);
      assert.equal(playCity(g,g.rev,'shift').queue[0].customer,2);
    }
  }
});

test('Cat care survives reload, uses one portion daily and requires a paid refill at a real shop', () => {
  let g = startCity();
  const run = key => {
    const next = playCity(g,g.rev,key);
    assert.notEqual(next,g,key);
    g = resumeCity(restore(JSON.stringify(next)));
  };
  const reject = key => assert.equal(playCity(g,g.rev,key),g,key);
  for (const cmd of ['feed-cat','clean-litter','cat-food']) reject(cmd);
  g = finish(g,directory.story[0],0);
  g = action(g,'shop:cat:buy');
  assert.equal(g.catFood,3);
  for (let n=2; n>=0; n--) {
    assert(!g.today.catFed && !g.today.litterClean);
    run('feed-cat');
    run('clean-litter');
    assert(g.today.catFed && g.today.litterClean);
    assert.equal(g.catFood,n);
    reject('feed-cat');
    reject('clean-litter');
    run('sleep');
    run('tomorrow');
  }
  reject('feed-cat');
  reject('cat-food');
  refuse(g,'food:pets:'+doors.home.x+':'+doors.home.y);
  const atShop = 'food:pets:'+doors.pets.x+':'+doors.pets.y;
  refuse({...g, wallet:{1000:1}},atShop);
  const before = total(g.wallet);
  g = action(g,atShop);
  assert.equal(total(g.wallet),before-100);
  assert.equal(g.catFood,5);
  run('feed-cat');
  assert.equal(g.catFood,4);
  g.xp=1200;
  run('market:bike');
  g.today.shopping = true;
  run('cat-food');
  assert.equal(g.catFood,9);
  assert.equal(total(g.wallet),before-200);
  assert(g.today.shopping);
  reject('clean-litter');
});

test('Friendship, secret invitations, pet adoption, wallet protection and restart', () => {
  let g = startCity();
  refuse(g,'shop:cat:buy');
  refuse(g,'shop:photo:buy');
  refuse(g,'shop:unknown:buy');
  refuse(g,'shop:chair:toggle');
  refuse(g,'chat:unknown:call');
  refuse(g,'chat:389:gift');
  refuse(g,'start:favor-44:regular');
  g = finish(g, directory.story[0], 1);
  g = action(g, 'shop:cat:buy');
  g = finish(g,directory.secret[13]);
  refuse(g, 'shop:cat:buy');
  g = action(g, 'shop:cat:toggle');
  assert(!g.dodoLife.worn.includes('cat'));
  const before = total(g.wallet);
  g = action(g, 'shop:plant:buy');
  refuse(g, 'shop:plant:buy');
  g = action(g, 'shop:plant:toggle');
  assert.equal(total(g.wallet), before - 120);
  refuse({ ...g, reserve: total(g.wallet) }, 'shop:chair:buy');
  for (let day = 1; day <= 4; day++) {
    g.day = day;
    g = action(g,'chat:389:gift');
    refuse(g, 'chat:389:call');
    assert.equal(friendship(g,'389').rank, [3,3,4,5][day - 1]);
  }
  g = finish(g,directory.secret[12]);
  const reset = require(base + 'cityGame').restartCity(g);
  assert.deepEqual(reset.dodoLife.runs,{});
  assert.deepEqual(reset.dodoLife.worn,['cat']);
  assert.equal(reset.xp,0);
});

test('Outings unlock three venues and check position and prior gifts or calls', () => {
  for (const [points, at] of [[20, 'park'],[35,'teashop'],[50,'opera']]) {
    let g = action(startCity(), 'chat:389:call');
    g.day = 2;
    g.dodoLife.points['389'] = points;
    const before = g.mood;
    const p = location(at).point;
    refuse(g, 'meet:389:' + at + ':580:550');
    const key = ['meet','389',at,p.x,p.y].join(':');
    g = action(g, key);
    assert.equal(g.mood,before + 5);
    assert.equal(friendship(g, '389').points,points+10);
    refuse(g,key);
    refuse(g,'chat:389:gift');
  }
});

test('The chest and coffee puzzles validate numeric inputs before awarding prizes', () => {
  for (const [id, index, bad, good] of [['story-21',2,'580','508'], ['story-22',0,'3','2']]) {
    let g = { ...startCity(), xp: 22500 };
    const job = catalog.get(id);
    g.dodoLife = { runs: { [id]: {day: 1, step: index, wrong:0} }, points:{}, chats:{}, owned:[], worn:[], pin:id };
    refuse(g, answer(g,'-1'));
    g = action(g, answer(g,bad));
    assert.equal(g.dodoLife.runs[id].step,index);
    assert.equal(g.dodoLife.runs[id].wrong,1);
    assert.equal(g.today.xp,0);
    refuse(g, answer(g,good));
    g = action(g, answer(g,recallKey(word(currentScene(g).line))));
    assert.equal(g.today.xp,0);
    g = action(g, answer(g,good));
    assert.equal(g.dodoLife.runs[id].step,index+1);
    assert.equal(g.today.xp,id==='story-21'?job.xp:0);
  }
});
