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
const { SITE_ANCHORS, isWalkable, spawnFor, sidewalks } = require(root+'newCityLayout');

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

test('Six gardens persist across rain; harvest once and replant only at the actual plot',()=>{
  const { beds, growing, waterAfterRain }=require(root+'openCity');
  let g=startJourneyCity();
  const visit=(at,verb,num)=>{
    const {x,y}=location(at).point;
    return ['dodo','world',verb,at,num,x,y].join(':');
  };
  reject(g,'dodo:world:plant:home:1:0:0');
  reject(g,visit('home','plant',99));
  reject(g,visit('home','plant',1)+':invalid');
  for(const [i,bed] of beds.entries()) {
    g=act(g,visit(bed,'plant',i%3));
    reject(g,visit(bed,'plant',0));
    reject(g,visit(bed,'harvest',1));
  }
  const water=visit('home','water',1);
  g=act(g,water);
  reject(g,water);
  assert.equal(growing(g,'home').left,1);
  g.weather=1;
  waterAfterRain(g);
  assert.equal(growing(g,'cafe').left,3);
  g=act(act(g,'sleep'),'tomorrow');
  const before=total(g.wallet);
  const xp=g.xp;
  g.energy=20;
  const harvest=visit('home','harvest',1);
  g=act(g,harvest);
  assert.equal(g.energy,35);
  assert.equal(total(g.wallet)-before,90);
  assert.equal(g.xp-xp,20);
  reject(g,harvest);
  reject(g,visit('cafe','harvest',1));
  g=act(g,visit('home','plant',2));
  reject(g,harvest);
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
