const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (mod, name) => mod._compile(ts.transpileModule(fs.readFileSync(name, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, name);

const root = '../src/app/game/thanh-pho-dodo/';
const { startJourneyCity, playCity, resumeCity } = require(root+'cityGame');
const { level, levelXP, journeyLevels, levelTitle } = require(root+'../life/model');
const { restore } = require(root+'../life/learning');
const { schedule } = require(root+'../life/career');
const { total } = require(root+'../life/wallet');
const { trails, tripView, stageOf, postcard, postcards } = require(root+'openCity');
const { location, reached } = require(root+'cityLife');
const { SITE_ANCHORS, PRIMARY_SITE_IDS, EAST_SITE_IDS, CORE_RESIDENT_SPOTS, isWalkable, spawnFor, sidewalks } = require(root+'newCityLayout');
const { arrangePins } = require(root+'miniMapPins');
const { venues } = require(root+'districts');
const { locations } = require(root+'../life/travel');

test('mini map keeps the bus stop, adjacent shops and goal labels separately clickable', () => {
  const { NEW_MAP_W, NEW_MAP_H } = require(root+'newCityLayout');
  // Phones, the desktop dialog, then a size where nothing needs to move.
  for (const width of [290, 340, 580, 2400]) {
    const height = width * NEW_MAP_H / NEW_MAP_W;
    const sites = [...PRIMARY_SITE_IDS, ...EAST_SITE_IDS, 'farm', 'pets'];
    // 10 px characters, the button's padding and a star on current goals.
    const nameOf = id => id === 'farm' ? location(id).name.text : (venues[id]?.name ?? locations[id][2]).split('|')[0];
    const pins = sites.map((id, i) => ({
      x: SITE_ANCHORS[id].x * width / NEW_MAP_W,
      y: SITE_ANCHORS[id].y * height / NEW_MAP_H,
      width: 10 + 10 * nameOf(id).length + (i % 5 ? 0 : 10), height: 24,
    }));
    const placed = arrangePins(pins, width, height);
    assert.equal(placed.length, sites.length);
    if (width === 2400) assert.deepEqual(placed, pins);
    placed.forEach((p,i) => {
      assert.ok(p.x >= p.width / 2 && p.x <= width - p.width / 2);
      assert.ok(p.y >= p.height / 2 && p.y <= height - p.height / 2);
      for (const q of placed.slice(0,i)) {
        assert.ok(Math.abs(p.x - q.x) >= (p.width + q.width) / 2 ||
          Math.abs(p.y - q.y) >= (p.height + q.height) / 2, sites[i]);
      }
    });
  }
});

test('the farm gate covers the west steps, separate from fishing and meeting Tieu Man in the park', () => {
  const { farmGate } = require(root+'farm');
  const { professions } = require(root+'professions');
  const { MISSIONS_50 } = require(root+'missions50');
  const gate = SITE_ANCHORS[farmGate];
  const goal = { x: gate.doorX, y: gate.doorY };
  assert.equal(goal.x, 378);
  assert.ok(goal.y >= 1220 && goal.y <= 1334);
  assert.equal(professions.farm.site, farmGate);
  for (const x of [340, 416]) for (const y of [1224, 1334]) {
    assert.ok(isWalkable(x, y) && Math.hypot(x-goal.x, y-goal.y) <= gate.radius);
  }
  for (const start of [spawnFor('home'), spawnFor('market'), spawnFor('park'), CORE_RESIDENT_SPOTS['606']]) {
    assert.ok(Math.hypot(start.x-goal.x, start.y-goal.y) > gate.radius);
    assert.deepEqual(sidewalks.routeTo(start, goal).at(-1), goal);
  }
  assert.ok(reached(farmGate, location(farmGate).point));
  assert.ok(!reached(farmGate, location('park').point));
  assert.ok(!reached('park', location(farmGate).point));
  for (const id of [41,45,46]) {
    assert.equal(MISSIONS_50[id-1].steps.find(step => step.condition === 'lake').at, farmGate);
  }
});

test('the twelve eastern buildings have their own doors on one connected street network', () => {
  const doors = EAST_SITE_IDS.map(id => SITE_ANCHORS[id]);
  assert.equal(EAST_SITE_IDS.length, 12);
  assert.equal(new Set(doors.map(d => d.doorX + ':' + d.doorY)).size, 12);
  const home = spawnFor('home');
  const targets = [...doors.map(d => [d.id, { x: d.doorX, y: d.doorY }]), ...Object.entries(CORE_RESIDENT_SPOTS)];
  for (const [id, p] of targets) {
    assert.ok(isWalkable(p.x, p.y), id);
    for (const [from, to] of [[home, p], [p, home]]) {
      let last = from;
      const route = sidewalks.routeTo(from, to);
      assert.deepEqual(route.at(-1), to, id);
      for (const next of route) {
        for (let n = 0; n <= 200; n++) {
          assert.ok(isWalkable(last.x + (next.x-last.x)*n/200, last.y + (next.y-last.y)*n/200), id);
        }
        last = next;
      }
    }
  }
  for (const d of doors) {
    assert.ok(d.x > 756, d.id);
    // Residents within 56 px answer the action key before the doorway does.
    for (const [key, p] of Object.entries(CORE_RESIDENT_SPOTS)) {
      assert.ok(Math.hypot(p.x - d.doorX, p.y - d.doorY) > 58, d.id + ' ' + key);
    }
    assert.ok(Math.hypot(d.x - d.doorX, d.y - d.doorY) < d.radius, d.id);
    // No other door is closer, so the prompt always names this building.
    for (const other of Object.values(SITE_ANCHORS)) {
      if (other.id !== d.id) assert.ok(Math.hypot(other.x - d.doorX, other.y - d.doorY) > d.radius, d.id + ' ' + other.id);
    }
  }
});

function act(g, key) {
  const next = playCity(g,g.rev,key);
  assert.notEqual(g,next,key);
  const raw = restore(JSON.stringify(next));
  assert.deepEqual(resumeCity(raw),raw,key);
  return raw;
}
function reject(g,key) {
  assert.equal(playCity(g,g.rev,key),g,key);
}
function accept(g,id,route=0) {
  return act(g,['dodo','world','take',id,tripView(g,id).track.count,route].join(':'));
}
function command(g,id,wrong=false) {
  const t = tripView(g,id);
  const s = t.steps[t.run.step];
  const {x,y} = location(s.at).point;
  const answer = s.mode==='number' ? wrong?'99999':s.result :
    s.mode==='tiles' ? s.parts.map((_,i)=>wrong?s.parts.length-1-i:i).join(',') :
    s.mode==='basket' ? wrong?'0,0,0':s.amounts.join(',') : wrong?'1':'0';
  return ['dodo','world','solve',id,t.track.count,t.run.step,x,y,answer].join(':');
}

test('Independent invitations survive changing day, weather, level and retry; no shift before interview',()=>{
  let g=startJourneyCity();
  for(const id of trails) g=accept(g,id);
  reject(g,'dodo:world:take:kitchen:0:1');
  const previous=tripView(g,'detective');
  const right=command(g,'detective');
  reject(g,right.split(':').slice(0,6).join(':')+':0:0:0');
  reject(g,right+':extra');
  reject(g,right.slice(0,-1)+'81');
  g=act(g,command(g,'detective',true));
  assert.equal(tripView(g,'detective').run.misses,1);
  g=act(g,right);
  reject(g,right);
  const before=tripView(g,'kitchen');
  g=act(act(g,'sleep'),'tomorrow');
  g.xp=journeyLevels[49]+700;
  assert.equal(level(g),51);
  assert.equal(levelXP(g,52),journeyLevels[49]+1400);
  assert.match(levelTitle(g,level(g)),/Ngôi sao/);
  assert.deepEqual(before.steps,tripView(g,'kitchen').steps);
  assert.deepEqual(previous.steps,tripView(g,'detective').steps);
  assert.equal(tripView(g,'detective').run.step,1);
  assert(schedule(g).waiting);
  assert.equal(g.dodoMissions50.completed.length,0);
  for(const flag of [{bill:{}},{report:true},{queue:[{}]},{route:{}},{at:'cafe',today:{...g.today,service:{guests:1}}}])
    reject({...g,...flag},command(g,'kitchen'));
});

test('All routes are reachable, pay once, reshape three landmarks and adapt beyond 50',()=>{
  const stops=new Set();
  for(const id of trails) {
    let g=startJourneyCity();
    const titles=new Set(),ranks=new Set();
    for(let i=0;i<18;i++) {
      const route=i%2;
      const options=[tripView(g,id,0),tripView(g,id,1)];
      assert.notEqual(options[0].finale,options[1].finale);
      const xp=g.xp, money=total(g.wallet);
      g=accept(g,id,route);
      const t=tripView(g,id);
      titles.add(t.title);ranks.add(t.run.rank);
      const points=g.dodoLife.points[t.host.key]??0;
      for(const s of t.steps) {
        stops.add(s.at);
        assert.ok(reached(s.at,location(s.at).point),s.at);
        if(s.mode==='choose') assert.equal(new Set(s.options).size,s.options.length);
        const cmd=command(g,id);
        g=act(g,cmd);
        reject(g,cmd);
      }
      assert.equal(g.xp-xp,t.xp);
      assert.equal(total(g.wallet)-money,t.yuan*10);
      assert.equal(g.dodoLife.points[t.host.key]-points,t.hearts);
      assert.equal(g.dodoWorld.tracks[id].count,i+1);
      assert.equal(g.dodoWorld.tracks[id].stars,t.track.stars+t.stars);
      assert.equal(g.dodoWorld.tracks[id].trip,undefined);
    }
    assert.equal(stageOf(g.dodoWorld.tracks[id]),3);
    assert.equal(ranks.size,4);
    assert.equal(titles.size,6);
  }
  for(const stop of stops) {
    const s=SITE_ANCHORS[stop], p={x:s.doorX,y:s.doorY};
    assert(isWalkable(p.x,p.y),stop);
    assert.deepEqual(sidewalks.routeTo(spawnFor('home'),p).at(-1),p,stop);
  }
});

test('A trip every day covers a complete journal before any repeat, including after reload',()=>{
  let g=startJourneyCity(), last;
  for(let cycle=0;cycle<2;cycle++) {
    const seen = new Set();
    for(let i=0;i<6;i++) {
      g=accept(g,'detective',i%2);
      const trip=tripView(g,'detective');
      assert.notEqual(trip.title,last);
      assert.equal(trip.titles[trip.index],trip.title);
      seen.add(trip.title);
      last=trip.title;
      for(const step of trip.steps) g=act(g,command(g,trip.id));
      assert.equal(g.dodoWorld.tracks.detective.journal.length,i+1);
      g=act(act(g,'sleep'),'tomorrow');
    }
    assert.equal(seen.size,6);
  }
  g.dodoWorld.tracks.detective.journal=[2,2,9];
  assert.equal(resumeCity(g).dodoWorld.tracks.detective.journal,undefined);
});

test('Postcards have a full cycle, require arrival, and cannot be claimed twice',()=>{
  let g=startJourneyCity();
  for(let i=0;i<postcards.length+1;i++){
    const card=postcard(g), {x,y}=location(card.at).point;
    const cmd='dodo:world:stamp:'+g.day+':'+x+':'+y;
    reject(g,'dodo:world:stamp:'+g.day+':0:0');
    const xp=g.xp;
    g=act(g,cmd); reject(g,cmd);
    assert.equal(g.xp-xp,i+1>=postcards.length?90:40);
    assert.equal(g.dodoWorld.stamps.length,Math.min(i+1,postcards.length));
    g=act(act(g,'sleep'),'tomorrow');
    reject(g,cmd);
  }
});

test('Bad exploration records never discard valid saves or allow duplicate rewards',()=>{
  const g=accept(startJourneyCity(),'festival');
  const damaged=structuredClone(g);
  damaged.dodoWorld.tracks.festival.trip.step=55;
  damaged.dodoWorld.tracks.kitchen={stars:-1,skill:Infinity};
  damaged.dodoWorld.stamps=[1,1,-1,'bad',45];
  const restored=resumeCity(damaged);
  assert.equal(restored.dodoWorld.tracks.festival.trip,undefined);
  assert.equal(restored.dodoWorld.tracks.kitchen,undefined);
  assert.deepEqual(restored.dodoWorld.stamps,[1]);
  assert.deepEqual(restored.dodoLife,g.dodoLife);
  assert.deepEqual(restored.dodoMissions50,g.dodoMissions50);
  assert.deepEqual(restored.wallet,g.wallet);
});

test('Retired roadside plots stay in old saves and cannot award products or bonuses',()=>{
  const g=startJourneyCity();
  g.day=4;
  const garden={home:{crop:0,day:1,watered:true}};
  g.dodoWorld={tracks:{},garden};
  const saved=resumeCity(restore(JSON.stringify(g)));
  assert.deepEqual(saved.dodoWorld.garden,garden);
  const {x,y}=location('home').point;
  for (const verb of ['plant','water','harvest'])
    reject(saved,['dodo','world',verb,'home',1,x,y].join(':'));
  assert.deepEqual(act(act(saved,'sleep'),'tomorrow').dodoWorld.garden,garden);
});

test('Phố tự do keeps trips, farm and postcards without showing roadside plots in new or old saves',()=>{
  const {createElement}=require('react');
  const {renderToStaticMarkup}=require('react-dom/server');
  require.extensions['.css']=mod=>{mod.exports={};};
  require.extensions['.tsx']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{
    compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.ReactJSX},
  }).outputText,file);
  const { OpenCityPanel }=require(root+'OpenCityPanel');
  const square=g=>renderToStaticMarkup(createElement(OpenCityPanel,{g,tab:'square',near:()=>false}));
  const g=startJourneyCity();
  const fresh=square(g);
  assert.doesNotMatch(fresh,/Vườn nhỏ|Trồng cây/);
  assert.match(fresh,/Nông trại ven hồ/);
  assert.match(fresh,/Bưu thiếp giấu trong phố/);
  for (const id of trails) assert.ok(fresh.includes(tripView(g,id).project.title));
  g.dodoWorld={tracks:{},garden:{home:{crop:1,day:1,watered:true}}};
  assert.equal(square(resumeCity(restore(JSON.stringify(g)))),fresh);
});

test('Every career chapter from 10 has changing calls, while existing progress retains its indices',()=>{
  const { MISSIONS_50 }=require(root+'missions50');
  const { missionStep }=require(root+'careerCalls');
  for (const m of MISSIONS_50) {
    const calls=m.steps.filter(s=>s.call);
    assert.equal(calls.length,m.id<10?0:m.id%5===0?2:1);
    for(const base of calls) {
      const i=m.steps.indexOf(base);
      const variants=new Set();
      for(let day=1;day<=10;day++){
        const s=missionStep(m,i,day);
        variants.add(s.line.text);
        assert.equal(s.at,base.at);
        assert.ok(s.line.pinyin && s.line.vi);
        if (s.mode==='number') assert.match(s.answers[0],/^\d+$/);
        else assert.equal(new Set(s.answers).size,3);
      }
      assert.ok(variants.size>1);
    }
  }
});
