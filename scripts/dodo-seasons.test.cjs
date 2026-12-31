const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (mod, name) => mod._compile(ts.transpileModule(fs.readFileSync(name, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, name);
const root = '../src/app/game/thanh-pho-dodo/';
const { startJourneyCity, playCity, resumeCity } = require(root + 'cityGame');
const { restore } = require(root + '../life/learning');
const { total, change } = require(root + '../life/wallet');
const { spending } = require(root + '../life/payment');
const { friendship, location, reached } = require(root + 'cityLife');
const { calendar, fishing, incident, jobIds, localSite, locals, places, seasonKey, seasons, shops, sizes,
  stockNames, ticket } = require(root + 'seasons');
const { retailShift } = require(root + 'missions50');
const { festivalPuzzle, festivalSolved, lights } = require(root + 'festival');
const { challenge, dailyId, due, errand, memory, sequels, waiting } = require(root + 'letters');
const { ideas } = require(root + 'today');

const reload = g => resumeCity(restore(JSON.stringify(g)));
// Every accepted action must survive a save, and must not run twice.
function act(g, key) {
  const next = playCity(g, g.rev, key);
  assert.notEqual(next, g, 'rejected ' + key);
  assert.equal(playCity(next, next.rev, key), next, 'replayed ' + key);
  const saved = restore(JSON.stringify(next));
  assert.deepEqual(resumeCity(saved), saved, 'save changed after ' + key);
  return saved;
}
function player(change = {}) {
  let g = { ...startJourneyCity(), ...change };
  return {
    get g() { return g; },
    set(patch) { g = { ...g, ...patch }; },
    run(action, site, value) { g = act(g, seasonKey(g, action, site, value)); },
    reject(action, site, value) {
      const key = seasonKey(g, action, site, value);
      assert.equal(playCity(g, g.rev, key), g, 'accepted ' + key);
    },
    key(key) { g = act(g, key); },
    tomorrow() { g = act(act(g, 'sleep'), 'tomorrow'); },
  };
}
const catchFish = p => p.run('catch', 'park', fishing(p.g).center);
const yuan = g => total(g.wallet) / 10;

test('All twelve choices lead to distinct persistent mail, memories and one payout after sleeping', () => {
  const seen = new Set();
  for(let day=1;day<=6;day++) for(const ending of ['pay','help']){
    const p=player({day});
    const event=incident(p.g);
    const id=event.index*2+Number(ending==='help');
    for(const [i,site] of event.sites.entries())p.run('case',site,i===2?ending:'look');
    assert.equal(sequels[id].person,event.person);
    assert.equal(p.g.dodoSeasons.mail.opened[id],day);
    assert.ok(memory(p.g,event.person));
    while(p.g.day<due(day,id)){
      const task=challenge(p.g,id);
      p.reject('letter',task.at,id+'.'+task.answer);
      p.tomorrow();
    }
    assert.deepEqual(waiting(p.g.dodoSeasons.mail,p.g.day),[id]);
    assert.ok(p.g.today.incidents.some(x=>x.includes('Hộp thư')));
    assert.equal(memory(p.g,event.person),sequels[id].prompt);
    if(p.g.day%7)assert.ok(ideas(p.g).some(x=>x.page==='letter-'+id));
    p.tomorrow();
    const task=challenge(p.g,id);
    seen.add(task.title);
    assert.ok(places[task.at]);
    assert.equal(task.choices[task.answer],task.options[0]);
    const value=id+'.'+task.answer;
    p.reject('letter','home',value);
    p.reject('letter',task.at,id+'.'+((task.answer+1)%3));
    p.reject('letter',task.at,(id^1)+'.'+task.answer);
    const before=p.g;
    p.run('letter',task.at,value);
    assert.equal(memory(p.g,event.person),task.reply);
    assert.equal(p.g.xp,before.xp+45);
    assert.equal(yuan(p.g),yuan(before)+30);
    assert.equal(friendship(p.g,event.person).points,friendship(before,event.person).points+8);
    p.reject('letter',task.at,value);
    p.tomorrow();
    assert.deepEqual(waiting(p.g.dodoSeasons.mail,p.g.day),[]);
    assert.equal(memory(p.g,event.person),task.reply);
  }
  assert.equal(seen.size,12);
});

test('Daily requests rotate, stay fixed on reload and reject wrong, late and duplicate replies',()=>{
  const p=player();
  const titles=new Set();
  for(let i=0;i<8;i++){
    const task=challenge(p.g,dailyId);
    titles.add(task.title);
    assert.deepEqual(errand(reload(p.g)),errand(p.g));
    assert.ok(task.prompt.includes(task.options[0].split('|')[0]));
    assert.ok(places[task.at]);
    const value=dailyId+'.'+task.answer;
    p.reject('letter',task.at,'99.0');
    p.reject('letter',task.at,dailyId+'.'+((task.answer+1)%3));
    p.set({time:1425});
    p.reject('letter',task.at,value);
    p.set({time:800});
    p.run('letter',task.at,value);
    p.reject('letter',task.at,value);
    assert.equal(p.g.dodoSeasons.mail.dailyDone,true);
    p.tomorrow();
    assert.equal(p.g.dodoSeasons.mail.dailyDone,false);
  }
  assert.equal(titles.size,8);
});

test('Pre-mail saves and malformed dates cannot create a completed sequel',()=>{
  const g=startJourneyCity();
  const old=seasons(g);
  delete old.mail;
  const legacy=reload({...g,dodoSeasons:{...old,finales:[2,1,0,0,0,0]}});
  assert.deepEqual(legacy.dodoSeasons.mail.opened.slice(0,4),[0,g.day,g.day,0]);
  assert.deepEqual(reload(legacy),legacy);
  assert.deepEqual(legacy.wallet,g.wallet);
  assert.equal(legacy.xp,g.xp);
  for(const mail of [undefined,null,{opened:[-1,2,'x',1],completed:[1,2,1,1],dailyDone:'yes'}]){
    const clean=reload({...g,dodoSeasons:{...old,mail}});
    assert.deepEqual(reload(clean),clean);
    assert.equal(clean.dodoSeasons.mail.completed.some(Boolean),false);
    assert.equal(clean.dodoSeasons.mail.dailyDone,false);
  }
});

test('The calendar covers four 28-day seasons, repeats yearly and holds a festival every week', () => {
  assert.deepEqual(calendar(1), { index: 0, name: 'Xuân', date: 1, yearDay: 1, festival: false });
  assert.deepEqual([28, 29, 57, 85, 112, 113].map(d => calendar(d).index), [0, 1, 2, 3, 3, 0]);
  for (let day = 1; day <= 224; day++) assert.equal(calendar(day).festival, day % 7 === 0);
  for (const { birthday } of locals) assert(birthday >= 1 && birthday <= 112);
});

test('Every place used by a story, a job or a resident can be reached on the map', () => {
  for (const site of Object.keys(places)) assert(reached(site, location(site).point), site);
  const g = startJourneyCity();
  for (let i = 0; i < locals.length; i++)
    for (const time of [390, 480, 720, 1020, 1439]) assert(places[localSite({ ...g, time }, i)]);
});

test('Every order for a year can be filled from its counter and is described by its spoken line', () => {
  const base = startJourneyCity();
  const digits = { 一: 1, 两: 2, 三: 3 };
  for (let day = 1; day <= 112; day++) for (const job of jobIds) for (let round = 0; round < 3; round++)
    for (const skill of [0, 3, 6, 9]) {
      const slot = jobIds.indexOf(job);
      const only = n => [0, 1, 2].map(i => i === slot ? n : 0);
      const g = { ...base, day, dodoSeasons: { ...seasons(base), day, shifts: only(round), experience: only(skill) } };
      const { target, line, price } = ticket(g, job);
      const id = [day, job, round, skill].join('/');
      assert(price > 0, id);
      assert(line.text && line.vi && line.pinyin, id);
      if (job === 'cafe') {
        assert.equal(target[0] + target[1], 1, id);
        assert(target[2] <= 2 && target[3] <= 2, id);
        assert.equal(line.text.includes('咖啡'), target[0] === 1, id);
        assert(line.text.includes(['不加奶', '加一份奶', '加两份奶'][target[2]]), id);
        assert(line.text.includes(['去冰', '少冰', '正常冰'][target[3]]), id);
      } else if (job === 'market') {
        const heard = ['个苹果', '条面包', '个鸡蛋', '根胡萝卜'].map(noun => {
          const at = line.text.indexOf(noun);
          return at < 0 ? 0 : digits[line.text[at - 1]];
        });
        assert.deepEqual(heard, target, id);
        assert(target.some(n => n > 0) && target.every(n => n <= 3), id);
      } else {
        const [, color, from, bigger] = line.text.match(/^这件(..)的(S|M|L|XL)码太(小|大)了/);
        assert.equal(color, ['粉色', '蓝色', '黄色', '紫色'][target[0]], id);
        assert.equal(target[1], sizes.indexOf(from) + (bigger === '小' ? 1 : -1), id);
        assert(target[1] >= 0 && target[1] < sizes.length, id);
      }
    }
  assert.equal(stockNames.length, 12);
});

test('A shop takes three orders a day, forgives mistakes and pays only for the right basket', () => {
  for (const job of jobIds) {
    const p = player();
    const order = ticket(p.g, job);
    const wrong = [...order.target];
    wrong[wrong.length - 1] = (wrong.at(-1) + 1) % 4;
    const before = p.g;
    p.run('work', job, wrong.join(','));
    assert.deepEqual([p.g.time, p.g.xp, yuan(p.g)], [before.time, before.xp, yuan(before)]);
    assert.equal(p.g.dodoSeasons.review, order.slot + 1);
    p.reject('work', job, '9,9');
    p.reject('work', job, order.target.slice(1).join(','));
    p.reject('work', 'park', order.target.join(','));
    let paid = 0;
    for (let i = 0; i < 3; i++) {
      const { target, price } = ticket(p.g, job);
      p.run('work', job, target.join(','));
      paid += price;
    }
    assert.equal(p.g.dodoSeasons.review, 0);
    assert.equal(p.g.time, before.time + 90);
    assert.equal(p.g.xp, before.xp + 105);
    assert.equal(yuan(p.g), yuan(before) + paid);
    p.reject('work', job, ticket(p.g, job).target.join(','));
    // Another employer still accepts work on the same day.
    const other = jobIds.find(j => j !== job);
    p.run('work', other, ticket(p.g, other).target.join(','));
    p.tomorrow();
    assert.deepEqual(p.g.dodoSeasons.shifts, [0, 0, 0]);
    assert.equal(p.g.dodoSeasons.experience[order.slot], 3);
    assert.equal(ticket(p.g, job).level, 1);
  }
});

test('Fishing needs an accurate pull, stops after four fish and shares one bag with sales and gifts', () => {
  const p = player();
  const f = fishing(p.g);
  p.reject('catch', 'park', f.center + f.tolerance + 1);
  p.reject('catch', 'market', f.center);
  p.reject('sell', 'market', 0);
  for (let i = 0; i < 4; i++) catchFish(p);
  p.reject('catch', 'park', fishing(p.g).center);
  assert.deepEqual(p.g.dodoSeasons.album, [1, 1, 1, 1]);
  const before = yuan(p.g);
  p.run('sell', 'market', 0);
  assert.equal(yuan(p.g), before + 15);
  p.reject('sell', 'market', 0);
  // Tiểu Châu wants exactly the fish that was just sold.
  p.reject('gift', localSite(p.g, 1), 1);
  const at = localSite(p.g, 0);
  const points = friendship(p.g, locals[0].id).points;
  p.reject('gift', Object.keys(places).find(site => site !== at), 0);
  p.run('gift', at, 0);
  assert.equal(friendship(p.g, locals[0].id).points, points + 10);
  p.reject('gift', localSite(p.g, 0), 0);
  p.tomorrow();
  assert.equal(p.g.dodoSeasons.catches, 0);
  assert.deepEqual(p.g.dodoSeasons.bag, [0, 0, 1, 1]);
  assert.deepEqual(p.g.dodoSeasons.album, [1, 1, 1, 1]);
});

test('A birthday gift is worth three normal gifts', () => {
  locals.forEach((person, i) => {
    const base = startJourneyCity();
    const bag = [0, 1, 2, 3].map(n => n === person.wish ? 1 : 0);
    const p = player({ day: person.birthday, dodoSeasons: { ...seasons(base), day: person.birthday, bag, album: bag } });
    p.run('gift', localSite(p.g, i), i);
    assert.equal(friendship(p.g, person.id).points, 30, person.name);
  });
});

test('All six stories can be finished in order with either ending, once a day', () => {
  const seen = new Set();
  for (let day = 1; day <= 12; day++) for (const ending of ['pay', 'help']) {
    const p = player({ day });
    const event = incident(p.g);
    seen.add(event.index);
    assert(locals.some(person => person.id === event.person));
    const before = p.g;
    p.reject('case', event.sites[1], 'look');
    p.reject('case', event.sites[0], ending);
    p.run('case', event.sites[0], 'look');
    p.run('case', event.sites[1], 'look');
    p.reject('case', event.sites[2], 'look');
    p.run('case', event.sites[2], ending);
    p.reject('case', event.sites[2], 'pay');
    assert.equal(yuan(p.g), yuan(before) + (ending === 'pay' ? 65 : 0));
    assert.equal(friendship(p.g, event.person).points, ending === 'pay' ? 3 : 15);
    assert.equal(p.g.dodoSeasons.finales[event.index], ending === 'pay' ? 1 : 2);
  }
  assert.equal(seen.size, 6);
});

test('Each of the 16 fairs has a playable challenge and pays once after a story and a catch', () => {
  const solutions = [
    ['021','132','310','203'], ['001','011','012','022'],
    ['1302','2130','3021','3102'],
  ];
  for (let day=7; day<=112; day+=7) {
    const puzzle=festivalPuzzle(day);
    const {index,date}=calendar(day);
    assert.deepEqual(puzzle,festivalPuzzle(day+112));
    const answer=index===3
      ? Array.from({length:16},(_,mask)=>[0,1,2,3].filter(n=>mask&(1<<n)).join('')).find(s=>lights(puzzle.start,s)===15)
      : solutions[index][date/7-1];
    assert.ok(answer && festivalSolved(puzzle,answer),'day '+day);
    for (const invalid of ['','join','333','0000000000000','x','-1','42']) assert.equal(festivalSolved(puzzle,invalid),false);
    const early = player({ day: day - 1 });
    early.set({dodoSeasons:{...seasons(early.g),story:3,catches:1}});
    early.reject('festival', 'plaza', answer);
    const p = player({ day });
    p.reject('festival', 'plaza', answer);
    for (const [i, site] of incident(p.g).sites.entries()) p.run('case', site, i < 2 ? 'look' : 'help');
    p.reject('festival', 'plaza', answer);
    catchFish(p);
    p.reject('festival', 'park', answer);
    p.reject('festival', 'plaza', 'join');
    p.reject('festival', 'plaza', '000');
    const late=player({...p.g,time:1410});
    late.reject('festival', 'plaza', answer);
    const before = yuan(p.g);
    const xp=p.g.xp;
    p.run('festival', 'plaza', answer);
    assert.equal(p.g.xp,xp+90);
    assert.equal(yuan(p.g), before + 100);
    assert.equal(p.g.dodoSeasons.medals[calendar(day).index], day);
    p.reject('festival', 'plaza', answer);
  }
});

test('The moon festival accepts every natural word order and nothing else', () => {
  const right = [['今晚我们一起赏月。', '我们今晚一起赏月。'], ['小猫在树下睡觉。'], ['月亮照亮了小路。'], ['奶奶给我做了月饼。']];
  right.forEach((lines, week) => {
    const p = festivalPuzzle(63 + week * 7);
    const found = [];
    for (let n = 0; n < 256; n++) {
      const input = n.toString(4).padStart(4, '0');
      if (festivalSolved(p, input)) found.push(Array.from(input, i => p.tiles[+i]).join('') + '。');
    }
    assert.deepEqual(found.sort(), lines.sort());
  });
});

test('The board and the rules agree on what still fits before midnight', () => {
  const { fitsToday } = require(root + 'seasons');
  const base = { ...seasons(player().g), story: 2, bag: [1, 1, 1, 1] };
  for (let time = 1405; time <= 1439; time++) {
    const p = player({ time, dodoSeasons: base });
    const at = incident(p.g).sites[2];
    for (const [minutes, action, site, value] of [[5, 'sell', 'market', 0], [10, 'gift', localSite(p.g, 1), 1],
      [15, 'case', at, 'pay'], [15, 'catch', 'park', fishing(p.g).center]]) {
      const next = playCity(p.g, p.g.rev, seasonKey(p.g, action, site, value));
      assert.equal(next !== p.g, fitsToday(p.g, minutes), action + ' at ' + time);
    }
  }
});

test('The house uses three detailed 120 by 144 cells separate from shop icons', () => {
  const png=fs.readFileSync(path.join(__dirname,'../public/game/seasons/furnishings.png'));
  assert.equal(png.readUInt32BE(16),3*120);
  assert.equal(png.readUInt32BE(20),144);
  assert.equal(png[25],6,'transparent RGBA sprites');
});

test('The festival sheet has 4 seasons, 4 street scenes and 4 flower colors', () => {
  const png=fs.readFileSync(path.join(__dirname,'../public/game/seasons/fair.png'));
  assert.equal(png.readUInt32BE(16),80);
  assert.equal(png.readUInt32BE(20),60);
});

test('Home items cost real money once, keep the reserve and can be moved', () => {
  const p = player();
  p.set({ wallet: change(p.g.reserve + shops[0].price * 10 - 1) });
  p.reject('buy', 'home', 0);
  p.reject('move', 'home', 0);
  p.set({ wallet: change(p.g.reserve + 10000) });
  shops.forEach((item, i) => {
    const before = spending(p.g);
    p.run('buy', 'home', i);
    assert.equal(spending(p.g), before - item.price * 10);
    p.reject('buy', 'home', i);
  });
  assert.equal(p.g.dodoSeasons.bike, true);
  p.run('move', 'home', 3);
  assert.equal(p.g.dodoSeasons.bike, false);
  for (const place of [2, 3, 1]) {
    p.run('move', 'home', 0);
    assert.equal(p.g.dodoSeasons.decor[0], place);
  }
  p.run('assist', 'home', 'off');
  p.reject('assist', 'home', 'off');
  p.tomorrow();
  assert.equal(p.g.dodoSeasons.assisted, false);
  assert.deepEqual(p.g.dodoSeasons.decor, [1, 1, 1, 1]);
});

test('Timed activities cannot run past midnight and leave the player unchanged when refused', () => {
  const p = player({ time: 1410 });
  p.reject('work', 'cafe', ticket(p.g, 'cafe').target.join(','));
  p.set({ time: 1409 });
  p.run('work', 'cafe', ticket(p.g, 'cafe').target.join(','));
  assert.equal(p.g.time, 1439);
  p.reject('catch', 'park', fishing(p.g).center);
  p.tomorrow();
  assert.equal(p.g.day, 2);
});

test('Forged, stale and interrupted commands are ignored', () => {
  const { g } = player();
  const key = seasonKey(g, 'case', incident(g).sites[0], 'look');
  const parts = key.split(':');
  const forge = (i, value) => parts.map((v, j) => i === j ? value : v).join(':');
  for (const bad of [key + ':x', forge(2, '2'), forge(3, String(g.rev + 1)), forge(4, 'gold'), forge(5, 'constructor'),
    forge(6, '0'), forge(6, ''), forge(8, '')]) assert.equal(playCity(g, g.rev, bad), g, bad);
  for (const flag of [{ bill: {} }, { report: true }, { queue: [{}] }, { route: {} },
    { at: 'cafe', today: { ...g.today, service: { guests: 1 } } }]) {
    const busy = { ...g, ...flag };
    assert.equal(playCity(busy, g.rev, key), busy, JSON.stringify(flag));
  }
});

test('Saves made before Four Seasons load unchanged and damaged season data is repaired', () => {
  const old = startJourneyCity();
  assert.equal(old.dodoSeasons, undefined);
  assert.equal('dodoSeasons' in reload(old), false);
  for (const broken of [null, 5, 'x', [], {}, { day: 1, shifts: 'x', bag: [-1, 1.5, 1e9, null], decor: [9], bike: true,
    story: 99, medals: [500], gifts: [7], finales: [3], message: {}, assisted: 'no' }]) {
    const g = reload({ ...old, dodoSeasons: broken });
    assert.deepEqual(reload(g), g);
    const s = g.dodoSeasons;
    assert.deepEqual([s.bag, s.decor, s.medals, s.gifts, s.story, s.bike, s.message],
      [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], 0, false, '']);
    assert.equal(g.xp, old.xp);
    assert.deepEqual(g.wallet, old.wallet);
    playCity(g, g.rev, seasonKey(g, 'case', incident(g).sites[0], 'look'));
  }
});

const upTo = n => Array.from({ length: n }, (_, i) => i + 1);
const career = (count, patch = {}) => {
  const g = startJourneyCity();
  return player({ dodoMissions50: { ...g.dodoMissions50, completed: upTo(count), ...patch } });
};

test('Switching careers keeps separate progress and never moves money or XP', () => {
  const p = career(12, { path: 'market' });
  const { xp, wallet } = p.g;
  p.key('dodo:m50:switch:farm');
  assert.deepEqual(p.g.dodoMissions50.completed, upTo(5));
  assert.deepEqual(p.g.dodoMissions50.pausedCareers, { market: 12 });
  p.key('dodo:m50:choose:fashion');
  p.key('dodo:m50:choose:market');
  assert.deepEqual(p.g.dodoMissions50.completed, upTo(12));
  assert.equal(p.g.dodoMissions50.pausedCareers, undefined);
  assert.equal(p.g.xp, xp);
  assert.deepEqual(p.g.wallet, wallet);
});

test('A save without a chosen path counts as the café, and the last common chapter locks the career', () => {
  const p = career(9);
  assert.equal(p.g.dodoMissions50.path, undefined);
  const same = 'dodo:m50:switch:cafe';
  assert.equal(playCity(p.g, p.g.rev, same), p.g);
  p.key('dodo:m50:switch:market');
  assert.deepEqual(p.g.dodoMissions50.pausedCareers, { cafe: 9 });
  p.key('dodo:m50:choose:cafe');
  assert.deepEqual(p.g.dodoMissions50.completed, upTo(9));
  for (const [count, allowed] of [[4, false], [40, true], [41, false], [50, false]]) {
    const { g } = career(count, count > 5 ? { path: 'farm' } : {});
    assert.equal(playCity(g, g.rev, 'dodo:m50:switch:fashion') !== g, allowed, 'at ' + count);
  }
});

test('Switching careers does not reopen a paid retail shift', () => {
  const p = career(10, { path: 'market' });
  p.set({ dodoMissions50: { ...p.g.dodoMissions50, workDay: p.g.day, pausedCareers: { fashion: 9 } } });
  p.key('dodo:m50:switch:fashion');
  assert.equal(p.g.dodoMissions50.workDay, p.g.day);
  assert(!retailShift(p.g));
});

test('The item atlas keeps the 4 by 5 layout used by the board', () => {
  const png = fs.readFileSync(path.join(__dirname, '../public/game/seasons/items.png'));
  assert.equal(png.toString('latin1', 1, 4), 'PNG');
  assert.equal(png.readUInt32BE(16) * 5, png.readUInt32BE(20) * 4);
});
