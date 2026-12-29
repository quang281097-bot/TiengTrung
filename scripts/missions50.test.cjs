const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, filename);
const city = '../src/app/game/thanh-pho-dodo/';
const { startJourneyCity, resumeCity, playCity, cityCommands, restartCity } = require(city + 'cityGame');
const { MISSIONS_50, mission50Status, nextMission50, journeyMissions, retailShift } = require(city + 'missions50');
const { missionStep } = require(city + 'careerCalls');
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
  const explorer = { ...fresh, xp: 30000 };
  assert.ok(level(explorer) > 50);
  assert.equal(mission50Status(explorer, 2), 'locked');
  assert.equal(schedule(explorer).waiting, true);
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

test('Old finale saves keep completed missions and do not pay for a branch or skip the new farm step',()=>{
  const g=startJourneyCity();
  g.dodoMissions50={version:2,completed:Array.from({length:45},(_,i)=>i+1),branch:{stock:10,revenue:0,costs:1000,day:0},
    active:{id:46,step:3,wrong:0}};
  const saved=resumeCity(g);
  assert.equal(saved.dodoMissions50.completed.length,45);
  assert.equal(saved.dodoMissions50.active.step,0);
  assert.equal(saved.dodoMissions50.branch,undefined);
  assert.equal(saved.fund,g.fund);
  assert.equal(nextMission50(saved).id,46);
  saved.dodoMissions50.active.step=4;
  assert.equal(resumeCity(saved).dodoMissions50.active.step,1);
});

test('The first festival meal fixes the destination, including after sleep and reload',()=>{
  const {target50}=require(city+'missions50');
  const {dishes}=require(city+'../life/kitchen');
  for(const [index,dest,other] of [[25,'school','clinic'],[26,'clinic','school']]){
    let g=startJourneyCity();
    g.xp=30000;
    g.dodoMissions50.completed=Array.from({length:46},(_,i)=>i+1);
    const act=key=>{
      const next=playCity(g,g.rev,key);
      assert.notEqual(next,g,key);
      g=next;
    };
    const cook=i=>{
      g.fridge={...dishes[i][2]};
      act('plan:'+i);act('cook');act(g.queue[0].answer);
    };
    act('dodo:m50:start:47');
    cook(1);
    assert(!g.dodoMissions50.meal);
    act('sleep');act('tomorrow');
    cook(index);
    act('sleep');act('tomorrow');
    cook(index===25?26:25);
    g=resumeCity(restore(JSON.stringify(g)));
    assert.equal(g.dodoMissions50.meal,dishes[index][1].split('|')[0]);
    for(const m of MISSIONS_50.slice(46,48)){
      if(m.id===48)act('dodo:m50:start:48');
      for(const i of m.steps.keys()){
        const s=missionStep(m,i,g.day,g.dodoMissions50.meal);
        const {x,y}=location(s.at).point;
        const prefix='dodo:m50:solve:'+m.id+':'+i+':';
        if(s.condition==='letter'){
          assert.equal(target50(g,m),dest);
          const wrong=location(other).point;
          assert.equal(playCity(g,g.rev,prefix+wrong.x+':'+wrong.y+':confirm'),g);
        }
        const answer=s.mode==='check'?'confirm':s.mode==='number'?s.answers[0]:s.mode==='answer'?'0':s.answers.map((_,j)=>j).join(',');
        act(prefix+x+':'+y+':'+answer);
      }
    }
    assert.equal(nextMission50(g).id,49);
  }
});

// Every career starts with the same five missions and household inventory.
// Keep the earned XP, grocery receipt, time of day and daily limits at the fork.
function playJourney(path) {
  let g = startJourneyCity();
  function run(key) {
    const n = playCity(g,g.rev,key);
    assert.notEqual(n,g,'Rejected at mission ' + nextMission50(g)?.id + ', day ' + g.day + ': ' + key +
      ' ' + (cityCommands(g).find(c=>c.key===key)?.disabled || ''));
    if (!key.startsWith('dodo:') && n.queue.length) { g = n; return g; }
    const saved = restore(JSON.stringify(n));
    g = resumeCity(saved);
    assert.deepEqual(g.dodoMissions50,n.dodoMissions50);
    return g;
  }
  const reject = key => assert.ok(playCity(g,g.rev,key) === g, 'Unexpected acceptance: ' + key);
  const {farmKey,fieldView}=require(city+'farm');
  const farm=(...args)=>run(farmKey(g,...args));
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
    return run('stow:all');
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
    if (m.id===6) {
      if (path!=='cafe') return finishTradeJourney(path,run,reject,shop);
      run('dodo:m50:choose:cafe');
    }
    assert.equal(m.id,nextMission50(g).id);
    if (m.id <= 8) {
      assert(schedule(g).waiting);
      reject('menu-lesson');
      reject('shift');
    }
    if (m.id === 9) assert(!schedule(g).waiting && !schedule(g).off);
    if (m.id === 3 || m.id === 4) reject('plan:0');
    assert.ok(level(g) >= m.id);
    assert(g.xp>=journeyLevels[m.id-1]);
    assert(m.steps.length>=3 && m.steps.length<=9);
    reject('dodo:m50:start:'+(m.id+1));
    run('dodo:m50:start:'+m.id);
    reject('dodo:m50:start:'+m.id);
    for (const i of m.steps.keys()) {
      const s = missionStep(m,i,g.day);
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
        case 'lake': {
          const spot={41:'pond',45:'orchard',46:'barn'}[m.id];
          reject(farmKey(g,'festival',spot,'-',{x:608,y:462}));
          reject(farmKey(g,'festival',spot==='barn'?'pond':'barn'));
          if (m.id===46) {
            reject(farmKey(g,'festival','barn'));
            farm('gather','apple');
            const cells=['a1','a2','a3','a4'];
            for(const [i,cell] of cells.entries()){
              const seed=i<2?'carrot':'corn';
              farm('buy',seed);farm('sow',cell,seed);
              if (!fieldView(g,cell).watered) farm('water',cell);
            }
            sleep();
            farm('gather','orange');
            if (cells.some(cell=>!fieldView(g,cell).ready)) {
              for (const cell of cells) if (!fieldView(g,cell).watered) farm('water',cell);
              sleep();
            }
            farm('pick','a1');
            farm('pick','a2');
            farm('pick','a3');
            reject(farmKey(g,'festival','barn'));
            farm('pick','a4');
          }
          farm('festival',spot);
          reject(farmKey(g,'festival',spot));
          if(m.id===46)assert.deepEqual(g.dodoWorld.farm.barn,{apple:1,orange:1});
          break;
        }
        case 'meal': {
          enter('home');
          run('plan:25');shop();
          reject(cmd+answer);
          run('cook');run(g.queue[0].answer);
          assert.equal(g.dodoMissions50.meal,'玉米鸡蛋饼');
          sleep();
          break;
        }
      }
      if (s.condition==='plan' || s.condition==='paid') {
        assert.equal(g.dodoMissions50.active.step,i+1);
        reject(cmd+answer);
        continue;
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
  assert.ok(level(g) >= 50);
  assert.equal(g.career,6);
  assert.equal(g.dodoStory.claimed,10);
  assert.equal(g.business.stage,7);
  assert.equal(g.business.revenue,1050);
  assert.equal(g.dodoMissions50.branch,undefined);
  assert.equal(g.fund,29000);
  assert(g.history.some(h=>h.includes('Người giữ lửa bên hồ')));
  assert.equal(nextMission50(g),undefined);
}

for (const path of ['cafe','market','fashion','farm'])
  test(path+' completes all 50 missions from a new save through shopping, cooking and the lakeside festival',()=>playJourney(path));

test('NV 03 restores old shopping receipts without skipping questions or paying twice',()=>{
  const {target50}=require(city+'missions50');
  const mission=MISSIONS_50[2];
  const step=condition=>mission.steps.findIndex(s=>s.condition===condition);
  const g=startJourneyCity();
  g.dodoMissions50.completed=[1,2];
  g.xp=journeyLevels[2];
  const load=(index,flags={})=>{
    g.dodoMissions50.active={id:3,step:index,wrong:0,inspected:true,planned:true,...flags};
    const saved=resumeCity(restore(JSON.stringify(g)));
    assert.deepEqual(saved.wallet,g.wallet);
    assert.equal(saved.xp,g.xp);
    assert.deepEqual(resumeCity(restore(JSON.stringify(saved))),saved);
    return saved;
  };
  assert.equal(target50(load(step('plan')),mission),mission.speaker);
  assert.equal(load(step('plan'),{planned:false}).dodoMissions50.active.step,step('plan'));
  assert.equal(target50(load(step('paid')),mission),'market');
  const receipt={paid:true,stored:true};
  const saved=load(step('paid'),receipt);
  assert.equal(target50(saved,mission),'home');
  assert.equal(saved.dodoMissions50.active.step,step('stored'));
  const early=load(step('paid')-1,receipt);
  const s=mission.steps[early.dodoMissions50.active.step];
  assert.equal(s.mode,'arrange');
  const {x,y}=location(s.at).point;
  const answer=s.answers.map((_,i)=>i).join(',');
  const solve=['dodo','m50','solve',3,step('paid')-1,x,y,answer].join(':');
  const next=playCity(early,early.rev,solve);
  assert.equal(next.dodoMissions50.active.step,step('stored'));
  const home=location('home').point;
  const claim=['dodo','m50','solve',3,step('stored'),home.x,home.y,'confirm'].join(':');
  const done=playCity(next,next.rev,claim);
  assert.equal(done.xp-g.xp,mission.xp);
  assert.equal(total(done.wallet)-total(g.wallet),mission.yuan*10);
  assert.equal(playCity(done,done.rev,claim),done);
  assert.equal(nextMission50(done).id,4);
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
  assert.match(locked({...g,xp:0},directory.story[1],false),/cấp 2/);
  assert.equal(g.dodoMissions50.completed.length,0);
  assert.ok(level(g) >= 2, 'rescuing Mướp can level up independently of the career');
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
  const extra=['market','fashion','farm'].flatMap(path=>journeyMissions({dodoMissions50:{path}}).slice(5));
  for (const s of [...MISSIONS_50,...extra].flatMap(m => m.steps)) {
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

test('A new player chooses after the introduction. Old cafe runs keep their next step',()=>{
  let g=startJourneyCity();
  const choose=path=>playCity(g,g.rev,'dodo:m50:choose:'+path);
  assert.equal(choose('farm'),g);
  g.dodoMissions50.completed=[1,2,3,4,5];
  g.xp=journeyLevels[5];
  assert.equal(playCity(g,g.rev,'dodo:m50:start:6'),g);
  assert.equal(choose('invalid'),g);
  g=choose('farm');
  assert.equal(nextMission50(g).at,'farm');
  g=choose('market');
  assert.equal(nextMission50(g).at,'market');
  g=choose('cafe');
  g=playCity(g,g.rev,'dodo:m50:start:6');
  delete g.dodoMissions50.path;
  g=resumeCity(restore(JSON.stringify(g)));
  assert.equal(g.dodoMissions50.active.id,6);
  assert.equal(choose('fashion'),g);
  assert.equal(nextMission50(g),MISSIONS_50[5]);
});

function finishTradeJourney(path,act,reject,shop){
  let g=act('dodo:m50:choose:'+path);
  function run(key){g=act(key)}
  assert.equal(retailShift(g),undefined);
  const {farmKey,marketSaleKey,fieldView,penView,pens,cells,trailStop}=require(city+'farm');
  const farm=(...args)=>run(farmKey(g,...args));
  const sell=(item,n)=>run(marketSaleKey(g,item,n,true));
  function sleep(){
    for(const k of pens) if(penView(g,k) && !penView(g,k).fed) farm('feed',k);
    for(const k of cells) if(fieldView(g,k) && !fieldView(g,k).watered) farm('water',k);
    run('sleep'); run('tomorrow');
    assert(g.day<70);
    if(g.dodoWorld?.farm?.theft)
      for(const verb of ['trace','trace','catch'])farm(verb,trailStop(g.dodoWorld.farm.theft));
    assert.equal(g.today.shift,0);
  }
  function sow(item,n){
    for(const cell of cells.slice(0,n)){farm('buy',item);farm('sow',cell,item)}
  }
  function harvest(n){
    while(cells.slice(0,n).some(k=>!fieldView(g,k).ready)) sleep();
    for(const cell of cells.slice(0,n))farm('pick',cell);
  }
  const raise=k=>{farm('buy',k);farm('raise',k)};
  function collect(k){
    while(!penView(g,k).ready) sleep();
    farm('collect',k);
  }
  const fish=()=>{raise('pond');collect('pond')};
  const grow=(k,n)=>{sow(k,n);harvest(n)};
  const tasks=[
    ()=>farm('gather','apple'),()=>sow('carrot',2),()=>harvest(2),()=>sell('carrot',1),
    ()=>{farm('sell','apple');farm('sell','carrot')},
    ()=>raise('pond'),()=>farm('feed','pond'),()=>collect('pond'),()=>sell('fish',2),fish,
    ()=>raise('coop'),()=>collect('coop'),()=>sow('corn',3),()=>harvest(3),()=>sell('eggs',2),
    ()=>sow('rice',3),()=>harvest(3),()=>sow('strawberry',3),()=>harvest(3),()=>sell('rice',3),
    ()=>raise('dairy'),()=>collect('dairy'),()=>raise('sty'),()=>collect('sty'),()=>sell('milk',2),
    ()=>grow('tomato',3),()=>grow('pumpkin',2),()=>grow('eggplant',3),()=>grow('watermelon',2),
    ()=>{grow('carrot',2);farm('basket','barn')},
    ()=>{fish();fish()},()=>sell('fish',4),()=>grow('carrot',6),
    ()=>{sell('carrot',5);sell('strawberry',3)},
    ()=>{farm('gather','orange');collect('coop');farm('basket','barn');grow('rice',2);farm('basket','barn')},
  ];
  const route=journeyMissions(g);
  assert.equal(route.length,50);
  assert(!route.slice(5).some(m=>m.steps.some(s=>['cafe','store'].includes(s.at))));
  assert(!JSON.stringify(route).includes('undefined'));
  assert.equal(new Set(route.map(m=>m.title)).size,50);
  for(const m of route.slice(5)){
    assert.equal(nextMission50(g),m);
    assert.equal(mission50Status(g,m.id),'available');
    assert(schedule(g).off && !schedule(g).missed && !schedule(g).waiting);
    run('dodo:m50:start:'+m.id);
    reject('dodo:m50:choose:cafe');
    for(const index of m.steps.keys()){
      const s=missionStep(m,index,g.day,g.dodoMissions50.meal);
      assert(!['cafe','store'].includes(s.at));
      const {x,y}=location(s.at).point;
      const solve=input=>['dodo','m50','solve',m.id,index,x,y,input].join(':');
      if(s.condition==='farmWork'){
        reject(solve('confirm'));
        tasks[m.id-6]();
        assert.equal(fieldBlock(g,s),'');
      }
      if(s.condition==='lake'){
        if(m.id===46){
          grow('carrot',2);
          farm('gather','apple');
          grow('corn',2);
          farm('gather','orange');
        }
        farm('festival',{41:'pond',45:'orchard',46:'barn'}[m.id]);
      }
      if(s.condition==='meal'){
        const dish=path==='fashion'?26:25;
        if(g.today.shopping || g.today.cooking)sleep();
        run('plan:'+dish);
        g=shop();
        run('cook');
        run(g.queue[0].answer);
      }
      if(s.mode==='pack'){
        assert.equal(new Set(s.stock.map(l=>l.key)).size,6);
        run(solve('0,0,0,0,0,0'));
        assert.equal(g.dodoMissions50.active.step,index);
      }
      run(solve(s.mode==='check'?'confirm':s.mode==='pack'?s.stock.map(l=>l.count).join(','):
        s.mode==='number'?s.answers[0]:s.mode==='answer'?'0':s.answers.map((_,i)=>i).join(',')));
    }
    if(m.id===8 && path!=='farm'){
      const {trade,order,yuan}=retailShift(g);
      const {x,y}=location(trade).point;
      const work=(a,b,input)=>['dodo','m50','work',g.day,g.rev,a,b,input].join(':');
      const input=order.lines.map(l=>l.count).join(',');
      reject(work(0,0,input));
      reject(work(x,y,'0,0,0,0,0,0'));
      const before=total(g.wallet);
      run(work(x,y,input));
      assert.equal(total(g.wallet)-before,yuan*10);
      reject(work(x,y,input));
      assert.equal(retailShift(g),undefined);
      sleep();
      assert.equal(retailShift(g).trade,path);
    }
    if(g.time>=1100)sleep();
  }
  assert.equal(g.career,1);
  assert.equal(g.shifts,0);
  assert.equal(g.dodoMissions50.completed.length,50);
  assert.equal(nextMission50(g),undefined);
  assert.equal(g.dodoMissions50.path,path);
  assert.equal(g.dodoMissions50.meal,path==='fashion'?'奶酪鸡蛋吐司':'玉米鸡蛋饼');
}

test('The board only displays questions at the current stop, including number and chapter controls', () => {
  const { createElement } = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  require.extensions['.css'] = mod => { mod.exports = {}; };
  require.extensions['.tsx'] = (mod, file) => mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX },
  }).outputText, file);
  const { Missions50Panel } = require(city+'Missions50Panel');
  const intro=startJourneyCity();
  intro.dodoMissions50.completed=[1,2,3,4,5];
  const board=()=>renderToStaticMarkup(createElement(Missions50Panel,{g:intro,muted:true,point:location('market').point}));
  const choice=board();
  for(const title of ['Quán cà phê','Siêu thị','Tiệm quần áo','Nông trại'])assert(choice.includes(title));
  for(const path of ['market','fashion']){
    intro.dodoMissions50.path=path;
    intro.dodoMissions50.active={id:6,step:1,wrong:0};
    assert.match(board(),/Giao đơn/);
    intro.dodoMissions50.active.step=2;
    assert.match(board(),/Phiếu hàng/);
  }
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
  delete g.dodoMissions50.active;
  for(const [meal,source] of [['玉米鸡蛋饼','lớp học bên hồ'],['奶酪鸡蛋吐司','ca trực đêm ở phòng khám']]){
    g.dodoMissions50.meal=meal;
    const html=renderToStaticMarkup(createElement(Missions50Panel,{g,muted:true,initialMissionId:50}));
    assert.match(html,/Người giữ lửa bên hồ/);
    assert(html.includes(source));
    assert.match(html,/Nghe lời bà Lâm/);
  }
});
