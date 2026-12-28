const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, filename);
const city = '../src/app/game/thanh-pho-dodo/';
const { startJourneyCity, resumeCity, playCity, cityCommands, restartCity } = require(city + 'cityGame');
const { MISSIONS_50, mission50Status, nextMission50 } = require(city + 'missions50');
const { fieldBlock } = require(city + 'missionField');
const { location } = require(city + 'cityLife');
const { level, journeyLevels } = require(city + '../life/model');
const { restore } = require(city + '../life/learning');
const { change, total } = require(city + '../life/wallet');
const { spending } = require(city + '../life/payment');
const { schedule } = require(city + '../life/career');
const { doors } = require(city + 'districts');
const { storyView } = require(city + 'windowStory');
const { lesson } = require(city + 'visits');

test('Two errors lose one guest, preserve the XP floor and never pay a tip or count a sale', () => {
  const { recallKey, recallLine, needsRecall } = require(city + '../life/recall');
  let g = startJourneyCity();
  g.dodoMissions50.completed = [1,2,3,4,5,6,7,8];
  g.xp = 950;
  g.at = 'cafe';
  g.today.shift = 480;
  g.today.service.learned = 5;
  const run = key => {
    const next = playCity(g,g.rev,key);
    assert.notEqual(next,g,key);
    g = resumeCity(restore(JSON.stringify(next)));
  };
  const wrong = () => run(g.queue[0].choices.find(c => c.text !== g.queue[0].answer).text);
  run('shift');
  if (g.queue[0].id === 'dodo-situation') run(g.queue[0].answer);
  const xp = g.xp, today = g.today.xp;
  wrong();
  assert.equal(g.xp,xp);
  assert.equal(g.queue[0].id,'dodo-apology');
  run('@leave');
  run('shift');
  if (needsRecall(g,g.queue[0])) run(recallKey(recallLine(g.queue[0])));
  wrong();
  assert.equal(g.xp,xp-25);
  assert.equal(g.today.xp,today-25);
  assert.equal(g.today.service.departed,1);
  assert.equal(g.today.service.completed,1);
  assert.deepEqual(g.today.service.orders,[]);
  assert.equal(g.today.service.tips,0);
  assert.equal(g.today.service.mistaken,false);
  assert.equal(g.queue.length,0);
  g.xp = 12;
  run('shift');
  if (g.queue[0].id === 'dodo-situation') run(g.queue[0].answer);
  wrong();
  assert.equal(g.today.service.departed,1);
  wrong();
  assert.equal(g.xp,0);
  assert.equal(g.today.service.departed,2);
  run('shift');
  assert.equal(g.queue[0].customer,3);
  assert(!needsRecall(g,g.queue[0]));
});

test('XP alone cannot skip a mission. Non-contiguous receipts never pay twice', () => {
  const fresh = startJourneyCity();
  assert.equal(level({ ...fresh, xp: 30000 }), 1);
  const old = resumeCity({ ...fresh, dodoMissions50: { completed: [4,4,0,51], active: { id:7, step:1, wrong:0 } } });
  assert.deepEqual(old.dodoMissions50.completed, []);
  assert.deepEqual(old.dodoMissions50.paid, [4]);
  assert.equal(mission50Status(old,7), 'locked');
  const g = { ...old, xp: 330, dodoMissions50: { ...old.dodoMissions50, completed: [1,2,3],
    active: { id:4, step:3, wrong:0, cooked:true } } };
  const { x,y } = location('home').point;
  const result = playCity(g,g.rev,'dodo:m50:solve:4:3:'+x+':'+y+':0,1,2,3');
  assert.deepEqual(result.dodoMissions50.completed,[1,2,3,4]);
  assert.equal(result.xp,g.xp);
  assert.deepEqual(result.wallet,g.wallet);
  assert.equal(mission50Status(result,5),'locked');
  assert.equal(playCity(result,result.rev,'dodo:m50:start:5'),result);
  assert.deepEqual(restartCity(result).dodoMissions50, fresh.dodoMissions50);
});

test('All 50 missions from a new player with actual purchases, shifts, chapters, opening and branch sales', () => {
  let g = startJourneyCity();
  function run(key) {
    const n = playCity(g,g.rev,key);
    assert.notEqual(n,g,'Rejected at mission ' + nextMission50(g)?.id + ', day ' + g.day + ': ' + key +
      ' ' + (cityCommands(g).find(c=>c.key===key)?.disabled || ''));
    if (!key.startsWith('dodo:') && n.queue.length) { g = n; return; }
    const saved = restore(JSON.stringify(n));
    g = resumeCity(saved);
    assert.deepEqual(g.dodoMissions50,n.dodoMissions50);
  }
  const reject = key => assert.ok(playCity(g,g.rev,key) === g, 'Unexpected acceptance: ' + key);
  const enter = id => { if (id !== g.at) run(['enter',id,doors[id].x,doors[id].y].join(':')); };
  const visit = id => run(['dodo','visit',id,doors[id].x,doors[id].y,lesson(id,g.day).answer].join(':'));
  const sleep = () => { enter('home'); run('sleep'); run('tomorrow'); assert(g.day < 90); };
  const pay = () => { run('@bill1000'); run('付款'); if (g.bill) run(g.queue[0].answer); };
  const shop = () => {
    enter('market');
    run('shop');
    for (const k of Object.keys(g.list)) { run(k); run(g.queue[0].answer); }
    run('收银区');
    pay();
    enter('home');
    run('stow:all');
  };
  const menu = () => {
    if (g.today.service.learned === 5) return;
    run('menu-lesson');
    while (g.queue.length) run(g.queue[0].answer);
  };
  function work() {
    while (g.today.paid || schedule(g).off || schedule(g).missed) sleep();
    if (schedule(g).needsLunch) {
      enter('home');
      if (g.time < 690) run('wait-lunch');
      run('simple');
    }
    enter('cafe');
    menu();
    while (!g.today.paid) {
      if (storyView(g).quiz === 'error') {
        run('dodo:story:answer:6:error:去冰');
        run('dodo:story:answer:6:ice:少冰');
        run('dodo:story:answer:6:confirm:确认订单');
      }
      if (!g.queue.length) run('shift');
      const bill = g.queue[0].register;
      if (bill) for (const [note,n] of Object.entries(change(bill.paid-bill.total)))
        for (let i=0;i<n;i++) run('@bill'+note);
      run(g.queue[0].answer);
    }
  }
  function chapter(id) {
    run('dodo:story:accept:'+id+':500:570');
    if (id===1) {
      run('dodo:find:neighbors:389');
      run('dodo:story:answer:1:greet:早上好！');
      run('dodo:find:items:冰箱');
      run('dodo:find:places:cafe');
    }
    if (id===2 || id===6 || id===8) work();
    if (id===3) { sleep(); run('plan:-1'); shop(); }
    if (id===4) {
      run('cafe:bike'); run('dodo:find:neighbors:2703'); run('dodo:story:answer:4:gift:送给林奶奶。');
      visit('florist'); run('dodo:story:answer:4:flower:百合花');
    }
    if (id===5) {
      run('invite'); run('dodo:story:answer:5:meet:饮品店见！'); enter('tea'); run('sit:1'); run('order:1'); pay();
    }
    if (id===7) { visit('bank'); run('dodo:story:answer:7:deposit:存钱'); run('save:5000'); }
    if (id===9) for (let i=0;i<3;i++) run('build:0');
    if (id===10) {
      run('build:0'); run('dodo:story:answer:10:welcome:林奶奶，请坐！');
      run('operate'); run('dodo:story:answer:10:profit:十五元');
    }
    assert.equal(storyView(g).status,'ready');
    run('dodo:story:claim:'+id+':500:570');
  }
  assert.equal(MISSIONS_50.length,50);
  for (const m of MISSIONS_50) {
    assert.equal(m.id,nextMission50(g).id);
    if (m.id <= 8) {
      assert(schedule(g).waiting);
      reject('menu-lesson');
      reject('shift');
    }
    if (m.id === 9) assert(!schedule(g).waiting && !schedule(g).off);
    if (m.id === 3 || m.id === 4) reject('plan:0');
    assert.equal(level(g),m.id);
    assert(g.xp>=journeyLevels[m.id-1]);
    assert(m.steps.length>=3 && m.steps.length<=7);
    reject('dodo:m50:start:'+(m.id+1));
    run('dodo:m50:start:'+m.id);
    reject('dodo:m50:start:'+m.id);
    for (const [i,s] of m.steps.entries()) {
      const point = location(s.at).point;
      const prefix = ['dodo','m50','solve',m.id,i].join(':')+':';
      const cmd = prefix+point.x+':'+point.y+':';
      const answer = s.mode==='check'?'confirm':s.mode==='number'?s.answers[0]:s.mode==='answer'?'0':s.answers.map((_,i)=>i).join(',');
      reject(prefix+answer);
      reject(prefix+'0:0:'+answer);
      if (s.mode==='check' && fieldBlock(g,s)) reject(cmd+answer);
      if (s.mode!=='check') {
        const { xp, time, wallet } = g;
        run(cmd+(s.mode==='answer'?'1':s.mode==='number'?'99999':s.answers.map((_,i)=>i).reverse().join(',')));
        assert.equal(g.dodoMissions50.active.step,i);
        assert.equal(g.xp,xp); assert.equal(g.time,time); assert.deepEqual(g.wallet,wallet);
      }
      switch(s.condition) {
        case 'tidy': {
          const { cleanup } = require(city + 'missionField');
          const { houseArea, foyer } = require(city + '../life/homeMotion');
          let previous = foyer;
          for (const [index, target] of cleanup.entries()) {
            const { x, y } = target;
            assert.deepEqual(houseArea.routeTo(previous, {x,y}).at(-1), {x,y});
            const tidy = 'dodo:m50:tidy:2:' + index + ':';
            reject(tidy + '0:0');
            run(tidy + x + ':' + y);
            reject(tidy + x + ':' + y);
            previous = {x,y};
          }
          break;
        }
        case 'chapter': chapter(s.chapter); break;
        case 'plan':
          run('plan:1');
          reject(cmd+answer);
          run('dodo:m50:fridge:3');
          reject('dodo:m50:fridge:3');
          run('plan:1');
          break;
        case 'paid': shop(); break;
        case 'cook': run('cook'); run(g.queue[0].answer); break;
        case 'menu': sleep(); enter('cafe'); menu();
          assert(cityCommands(g).some(c => c.key === 'shift')); break;
        case 'shifts': while(fieldBlock(g,s)) work(); break;
        case 'fund': while(spending(g)<95000) work(); run('save:95000'); break;
        case 'rent': enter('store'); run('build:0'); reject('build:0'); break;
        case 'design': run('build:0'); run('build:0'); reject('build:0'); break;
        case 'profit': while(fieldBlock(g,s)) { sleep(); enter('store'); run('operate'); } break;
        case 'branch': run('branch-sale'); reject('branch-sale'); break;
      }
      const {xp, wallet} = g;
      run(cmd+answer);
      reject(cmd+answer);
      const final = i===m.steps.length-1;
      assert.equal(g.xp-xp,final?m.xp:0);
      assert.equal(total(g.wallet)-total(wallet),final?m.yuan*10:0);
    }
    assert.equal(mission50Status(g,m.id),'done');
    reject('dodo:m50:start:'+m.id);
    if (m.id===25) {
      do { sleep(); } while (schedule(g).off);
      const start = g.today.shift;
      run('change-shift');
      assert.notEqual(g.today.shift,start);
    }
    if (m.id===31) { enter('store'); reject('build:0'); }
  }
  assert.equal(level(g),50);
  assert.equal(g.career,6);
  assert.equal(g.dodoStory.claimed,10);
  assert.equal(g.business.stage,7);
  assert.equal(g.business.revenue,1050);
  assert.equal(g.dodoMissions50.branch.revenue,350);
  assert.equal(g.dodoMissions50.branch.stock,9);
  assert.equal(g.fund,28000);
  assert(g.history.some(h=>h.includes('Thương hiệu Ấm áp')));
  assert.equal(nextMission50(g),undefined);
});

test('Mướp arrives, goes missing on day two, and returns once the search is completed', () => {
  const { currentScene, directory, locked } = require(city + 'cityLife');
  const { hasCat, catFollows } = require(city + 'petCare');
  let g = startJourneyCity();
  const send = key => {
    const next = playCity(g,g.rev,key);
    assert.notEqual(next,g,key);
    g = resumeCity(restore(JSON.stringify(next)));
  };
  assert(hasCat(g) && catFollows(g));
  const start = 'dodo:life:start:story-1:regular';
  assert.equal(playCity(g,g.rev,start),g);
  send('sleep'); send('tomorrow');
  assert(!hasCat(g) && !catFollows(g));
  assert.equal(playCity(g,g.rev,'feed-cat'),g);
  assert.equal(playCity(g,g.rev,'dodo:life:shop:cat:toggle'),g);
  send(start);
  while (currentScene(g)) {
    const s = currentScene(g), {x,y} = location(s.at).point;
    const n = g.dodoLife.runs['story-1'].step;
    const answer = s.mode === 'arrange' ? s.answers.map((_,i)=>i).join(',') : 0;
    send(['dodo','life','solve','story-1',n,x,y,answer].join(':'));
  }
  assert(hasCat(g) && catFollows(g));
  assert.equal(g.catFood,3);
  assert.equal(playCity(g,g.rev,start),g);
  assert.match(locked(g,directory.story[1],false),/ngày 3/);
  send('sleep'); send('tomorrow');
  assert.match(locked(g,directory.story[1],false),/cấp 2/);
  g.dodoMissions50.completed = [1];
  assert.equal(locked(g,directory.story[1],false),'');
  assert(directory.story.every((job,i)=>job.day===i+2));
});

test('Household vocabulary requires both translations, a trip to the shop and one payment', () => {
  const { appliances, availableAppliances } = require(city + 'household');
  let g = startJourneyCity();
  const prefix = 'dodo:life:house:riceCooker:';
  const act = action => playCity(g,g.rev,prefix+action);
  const run = action => {
    const next = act(action);
    assert.notEqual(next,g,action);
    g = resumeCity(restore(JSON.stringify(next)));
  };
  const { x,y } = location('tech').point;
  const buy = 'buy:'+x+':'+y;
  assert.equal(act('0:study'),g);
  g.dodoMissions50.completed = [1,2,3,4];
  g.xp = journeyLevels[4];
  assert.equal(availableAppliances(g).length,2);
  assert.equal(act(buy),g);
  run('0:study');
  run('1:kettle');
  assert.equal(act('2:riceCooker'),g);
  run('0:study');
  run('1:riceCooker');
  assert.equal(act(buy),g);
  run('2:riceCooker');
  assert.equal(act('buy:0:0'),g);
  const balance = total(g.wallet);
  run(buy);
  assert.equal(total(g.wallet), balance-appliances[0].price*10);
  assert(g.dodoLife.worn.includes('riceCooker'));
  assert.equal(act(buy),g);
  assert.equal(availableAppliances(g).length,1);
});

test('All 50 favors follow the resident, destination, resident sequence with level requirements', () => {
  const { directory, locked } = require(city + 'cityLife');
  const g = startJourneyCity();
  const first = directory.favor[0];
  assert.equal(first.person,'1155');
  assert.equal(first.scenes[1].at,'fashion');
  assert.match(first.scenes[0].line,/你可以帮我找找一件白衬衫吗/);
  assert.match(first.scenes[2].answers[0],/很适合您/);
  assert.equal(locked(g,first,false),'');
  assert.match(locked(g,directory.favor[5],false),/cấp 2/);
  for (const job of directory.favor) {
    assert.equal(job.scenes[0].at,job.person);
    assert.equal(job.scenes[2].at,job.person);
    assert(job.scenes.every(s => s.mode==='answer' && s.answers.length===3));
  }
});

test('Every mission stop has a reachable point on the default map and a valid city position', () => {
  const { sidewalks, isWalkable, spawnFor, SITE_ANCHORS, CORE_RESIDENT_SPOTS, DYNAMIC_RESIDENT_SLOTS } = require(city + 'newCityLayout');
  const { reached } = require(city + 'cityLife');
  const { residentByKey } = require(city + 'residents');
  let from = spawnFor('home');
  for (const s of MISSIONS_50.flatMap(m => m.steps)) {
    assert.ok(reached(s.at,location(s.at).point),s.at);
    const door = SITE_ANCHORS[s.at];
    const target = door ? {x:door.doorX,y:door.doorY} : CORE_RESIDENT_SPOTS[s.at];
    if (!target) assert.ok(residentByKey.has(s.at),s.at);
    const destinations = target ? [target] : DYNAMIC_RESIDENT_SLOTS;
    for (const dest of destinations) {
      const path = sidewalks.routeTo(from,dest);
      assert.deepEqual(path.at(-1),dest,s.at);
      let last = from;
      for (const p of path) {
        const count = Math.ceil(Math.hypot(p.x-last.x,p.y-last.y));
        for (let i=1;i<=count;i++)
          assert.ok(isWalkable(last.x+(p.x-last.x)*i/count,last.y+(p.y-last.y)*i/count),s.at);
        last = p;
      }
    }
    from = destinations[0];
  }
});

test('The board only displays questions at the current stop, including number and chapter controls', () => {
  const { createElement } = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  require.extensions['.css'] = mod => { mod.exports = {}; };
  require.extensions['.tsx'] = (mod, file) => mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX },
  }).outputText, file);
  const { Missions50Panel } = require(city+'Missions50Panel');
  const g = startJourneyCity();
  for (const m of MISSIONS_50) {
    for (const [step,s] of m.steps.entries()) {
      g.dodoMissions50.active = { id:m.id,step,wrong:0 };
      const props = { g, muted:true, initialMissionId:m.id };
      const html = renderToStaticMarkup(createElement(Missions50Panel,{ ...props,point:location(s.at).point }));
      if (s.mode==='number') assert.match(html,/inputMode="numeric"/i);
      if (s.chapter) assert.match(html,/Mở Câu chuyện/);
      if (s.mode!=='check') {
        assert.ok(html.includes(s.line.text),s.task);
        const away = renderToStaticMarkup(createElement(Missions50Panel,props));
        assert.ok(!away.includes(s.line.text),s.task);
        assert.match(away,/Dẫn đường tới/);
      }
    }
    g.dodoMissions50.completed.push(m.id);
  }
});
