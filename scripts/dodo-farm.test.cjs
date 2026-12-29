const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (mod, name) => mod._compile(ts.transpileModule(fs.readFileSync(name, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, name);
const root = '../src/app/game/thanh-pho-dodo/';
const { startJourneyCity, playCity, resumeCity, cityCommands } = require(root+'cityGame');
const { restore } = require(root+'../life/learning');
const { total, receive } = require(root+'../life/wallet');
const { quest } = require(root+'quests');
const { marketSaleKey, farmCare, shop, livestockBudget, cells, plotView, trailStop, pens } = require(root+'farm');
const { waterAfterRain, tripView } = require(root+'openCity');
const { fieldView, penView, farmKey, orderFor, plots, farmReady, seeds, products, produce } = require(root+'farm');

function act(g,key) {
  const next = playCity(g,g.rev,key);
  assert.notEqual(next,g,key);
  const decoded = restore(JSON.stringify(next));
  assert.deepEqual(resumeCity(decoded),decoded,key);
  return decoded;
}
function player() {
  let g = startJourneyCity();
  return {
    get game(){return g;},
    run(...args) {
      const cmd=farmKey(g,...args);
      g=act(g,cmd);
      assert.equal(playCity(g,g.rev,cmd),g,cmd);
    },
    reject(...args){
      const cmd=farmKey(g,...args);
      assert.equal(playCity(g,g.rev,cmd),g,cmd);
    },
    tomorrow() { g=act(act(g,'sleep'),'tomorrow'); },
    other(key) { g=act(g,key); }
  };
}

test('Farm gate validates map, day, revision and player state before purchases',()=>{
  const p=player(),g=p.game;
  const k=farmKey(g,'buy','rice');
  for (const cmd of [k+':x',k.split(':').slice(0,-2).join(':')+':0:0', k.replace(':farm:1:',':farm:2:')])
    assert.equal(playCity(g,g.rev,cmd),g,cmd);
  for(const flag of [{bill:{}},{report:true},{queue:[{}]},{route:{}},{at:'cafe',today:{...g.today,service:{guests:1}}}]) {
    const busy={...g,...flag};
    assert.equal(playCity(busy,g.rev,k),busy);
  }
  p.reject('feed','coop');
  p.reject('raise','goat');
  p.reject('sow','a','eggs');
  p.reject('sow','e','carrot');
  assert.equal(g.dodoWorld,undefined);
  p.reject('raise','pond');
  p.reject('buy','pond');
  p.run('gather','apple');
  p.run('deliver','apple');
  p.run('buy','pond');
  p.run('raise','pond');
  p.reject('raise','pond');
  p.reject('raise','coop','carrot');
});

test('Chicks and fish need two feeds on different days. Hens persist and fry require a new purchase after a catch',()=>{
  const p=player();
  p.other('dodo:world:take:kitchen:0:0');
  receive(p.game,'Ca 1',650);
  const original=tripView(p.game,'kitchen');
  for(const key of ['coop','pond']) {
    p.run('buy',key);
    p.run('raise',key);
    p.run('feed',key);
    p.reject('feed',key);
    p.reject('collect',key);
  }
  p.tomorrow();
  p.tomorrow();
  for(const key of ['coop','pond']) {
    p.reject('collect',key);
    p.run('feed',key);
    p.reject('collect',key);
  }
  assert(!farmReady(p.game));
  p.tomorrow();
  assert(farmReady(p.game));
  const xp=p.game.xp;
  for(const key of ['coop','pond']) {
    p.run('collect',key);
    p.reject('collect',key);
    if(key==='pond') {
      p.reject('feed',key);
      p.reject('raise',key);
      p.run('buy',key);
      p.run('raise',key);
    }
    p.run('feed',key);
  }
  assert.equal(p.game.xp,xp+30);
  assert.deepEqual(p.game.dodoWorld.farm.barn,{eggs:2,fish:2});
  p.tomorrow();
  assert(penView(p.game,'coop').ready);
  assert(!penView(p.game,'pond').ready);
  p.run('collect','coop');
  p.reject('collect','pond');
  assert.equal(p.game.dodoWorld.farm.barn.eggs,4);
  assert.deepEqual(tripView(p.game,'kitchen').steps,original.steps);
});

test('All eight fields are independent from street gardens. Water and rain count once per day',()=>{
  const p=player();
  for (const [i,plot] of plots.entries()) {
    const key=plot+'3';
    p.run('buy',seeds[i%3]);
    p.run('sow',key,seeds[i%3]);
    p.reject('sow',key,'tomato');
    p.reject('pick',key);
  }
  p.run('water','a3');
  p.reject('water','a3');
  const rain=()=>{p.game.weather=1;waterAfterRain(p.game);};
  rain();
  assert.equal(fieldView(p.game,'a3').hours,6);
  assert.equal(fieldView(p.game,'b3').hours,12);
  p.game.time+=360;
  assert(farmReady(p.game));
  p.reject('pick','b3');
  p.run('pick','a3');
  p.reject('pick','a3');
  p.tomorrow();
  assert(farmReady(p.game));
  p.run('pick','d3');
  p.run('pick','b3');
  p.run('pick','c3');
  assert.deepEqual(p.game.dodoWorld.farm.barn,{carrot:2,corn:1,tomato:1});
  assert.equal(p.game.dodoWorld.garden,undefined);
  p.run('buy','corn');
  p.run('sow','a3','corn');
});

test('Daily order gives one bonus, uses real inventory and preserves the rest for market sales',()=>{
  const p=player();
  p.reject('sell','carrot');
  const offered=new Set();
  for(let i=0;i<products.length;i++) {
    p.tomorrow();
    const day=p.game.day;
    const item=orderFor(day);
    offered.add(item);
    const money=total(p.game.wallet),xp=p.game.xp;
    const other=products.find(v=>v!==item);
    p.game.dodoWorld={tracks:{},farm:{fields:{},barn:{[item]:2,[other]:1}}};
    p.reject('deliver',other);
    p.run('deliver',item);
    p.reject('deliver',item);
    p.run('sell',item);
    p.reject('sell',item);
    assert.equal(total(p.game.wallet)-money,10*(produce[item].price*2+15));
    assert.equal(p.game.xp-xp,30);
    assert.equal(p.game.dodoWorld.farm.delivered,day);
    assert.deepEqual(p.game.dodoWorld.farm.barn,{[other]:1});
  }
  assert.equal(offered.size,products.length);
});


test('The bridge and every work site are reachable without walking through a fence or pond',()=>{
  const {stops,lanes,farmStops,spawn,nearestStop}=require(root+'farmLayout');
  for (const from of [spawn,...farmStops.map(k=>stops[k].point)]) {
    for (const id of farmStops) {
      const end=stops[id].point;
      assert.equal(nearestStop(end),id);
      const path=lanes.routeTo(from,end);
      assert.deepEqual(path.at(-1),end,id);
      let p=from;
      for(const q of path){
        const distance=Math.ceil(Math.hypot(q.x-p.x,q.y-p.y));
        for(let n=1;n<distance;n++) {
          const point={x:p.x+(q.x-p.x)*n/distance,y:p.y+(q.y-p.y)*n/distance};
          assert(lanes.onPath(point),id+' '+JSON.stringify(point));
        }
        p=q;
      }
    }
  }
});

test('The orchard gives one basket daily. Gathering, planting and trading require the right location',()=>{
  const {stops,spawn}=require(root+'farmLayout');
  const p=player();
  assert.equal(orderFor(p.game.day),'apple');
  p.reject('gather','apple','-',spawn);
  p.run('buy','tomato');
  p.reject('sow','a1','tomato',stops.b.point);
  p.reject('raise','dairy','-',stops.sty.point);
  p.reject('gather','milk');
  p.run('gather','apple');
  p.reject('gather','orange');
  p.reject('deliver','apple','-',stops.orchard.point);
  p.run('deliver','apple');
  p.tomorrow();
  assert.equal(orderFor(p.game.day),'carrot');
  p.run('gather','orange');
  assert.deepEqual(p.game.dodoWorld.farm.barn,{apple:1,orange:2});
});

test('Rice grows through three stages. A calf and a piglet grow up and produce milk and mushrooms again',()=>{
  const p=player();
  receive(p.game,'Ca 2',750);
  p.run('buy','rice');
  p.run('sow','d9','rice');
  p.run('water','d9');
  assert.equal(fieldView(p.game,'d9').stage,0);
  p.game.time+=360;
  assert.equal(fieldView(p.game,'d9').stage,1);
  for(const key of ['dairy','sty']){
    p.run('buy',key);
    p.run('raise',key);
    p.run('feed',key);
    p.reject('feed',key);
  }
  p.tomorrow();
  assert.equal(fieldView(p.game,'d9').stage,2);
  p.run('pick','d9');
  for(const key of ['dairy','sty']){
    p.run('feed',key);
    p.reject('collect',key);
  }
  p.tomorrow();
  for(const key of ['dairy','sty']){
    p.run('collect',key);
    assert(penView(p.game,key).adult);
    p.run('feed',key);
  }
  p.tomorrow();
  p.run('collect','sty');
  p.run('collect','dairy');
  assert.deepEqual(p.game.dodoWorld.farm.barn,{rice:1,milk:4,mushroom:4});
});

test('A purchase gives exactly one seed unless a nine-pack was paid for. All 72 cells are independent',()=>{
  const p=player();
  const start=total(p.game.wallet);
  const {stops}=require(root+'farmLayout');
  p.reject('buy','carrot','-',stops.a.point);
  p.reject('sow','a1','carrot');
  p.reject('buy','carrot','100');
  p.reject('buy','eggs');
  p.run('buy','carrot');
  assert.equal(total(p.game.wallet),start-20);
  p.reject('sow','a','carrot');
  p.reject('sow','a10','carrot');
  p.reject('sow','a9','corn');
  p.run('sow','a9','carrot');
  assert.deepEqual(Object.keys(p.game.dodoWorld.farm.fields),['a9']);
  p.reject('sow','a8','carrot');
  p.run('buy','corn','9');
  p.reject('sow','a9','corn');
  assert.equal(p.game.dodoWorld.farm.bag.corn,9);
  p.run('sow','a8','corn');
  p.run('water','a8');
  assert(!fieldView(p.game,'a9').watered);
  assert.equal(plotView(p.game,'a').count,2);
  receive(p.game,'Ca 3',2500);
  for(let i=0;i<7;i++)p.run('buy','corn','9');
  assert.equal(cells.length,72);
  for(const cell of cells)if(!fieldView(p.game,cell))p.run('sow',cell,'corn');
  assert.equal(Object.keys(p.game.dodoWorld.farm.fields).length,72);
  assert.equal(p.game.dodoWorld.farm.bag.corn,1);
  assert.equal(fieldView(p.game,'a9').seed,'carrot');
  assert.equal(fieldView(p.game,'a1').seed,'corn');
});

test('Starter allowance cannot pay for animals. Earnings are debited once and cannot be reused',()=>{
  const p=player();
  assert.equal(livestockBudget(p.game),0);
  for(const k of ['coop','pond','sty','dairy']) {
    p.reject('raise',k);
    p.reject('buy',k);
  }
  p.run('gather','apple');p.run('deliver','apple');
  assert.equal(livestockBudget(p.game),190);
  const money=total(p.game.wallet);
  p.reject('buy','coop','9');
  p.run('buy','coop');
  p.reject('buy','coop');
  p.reject('buy','pond');
  assert.equal(total(p.game.wallet),money-shop.coop.price*10);
  assert.equal(livestockBudget(p.game),50);
  p.reject('raise','pond');
  p.run('raise','coop');
  p.reject('buy','coop');
  p.run('sell','apple');
  p.run('buy','pond');
  assert.equal(livestockBudget(p.game),10);
  receive(p.game,'Ca 4',700);
  p.game.reserve=total(p.game.wallet);
  p.reject('buy','dairy');
  p.reject('buy','carrot');
});

function dryMorning(p) {
  // Force a sunny forecast for this check; daily care still goes through sleep and wake.
  const {pick}=require(root+'../life/model');
  let seed=1;
  while(pick({seed},6)===1) seed++;
  p.game.seed=seed;
  p.tomorrow();
  assert.notEqual(p.game.weather,1);
}
function startCare() {
  const p=player();
  p.run('buy','carrot');p.run('sow','a4','carrot');
  p.run('gather','apple');p.run('deliver','apple');
  p.run('buy','coop');p.run('raise','coop');
  return p;
}

test('Three missed days kill livestock and crops, removing their yield until cleared and bought again',()=>{
  const p=startCare();
  assert.deepEqual(farmCare(p.game),{dry:1,hungry:1,urgent:0,lost:0});
  p.reject('clear','a4');p.reject('clear','coop');
  dryMorning(p);
  assert.equal(fieldView(p.game,'a4').minutes,360);
  dryMorning(p);
  assert.equal(farmCare(p.game).urgent,2);
  assert.match(cityCommands(p.game).find(cmd=>cmd.key==='sleep').label,/Sẽ mất cây hoặc vật nuôi/);
  assert.equal(farmCare(resumeCity(restore(JSON.stringify(p.game)))).urgent,2);
  dryMorning(p);
  assert.equal(farmCare(p.game).lost,2);
  assert(!farmReady(p.game));
  p.game.weather=1;waterAfterRain(p.game);
  assert(fieldView(p.game,'a4').dead);
  assert(penView(p.game,'coop').dead);
  p.reject('water','a4');p.reject('pick','a4');p.reject('feed','coop');p.reject('collect','coop');
  p.run('clear','a4');p.run('clear','coop');
  p.reject('clear','a4');p.reject('raise','coop');p.reject('sow','a4','carrot');
  p.run('buy','carrot');p.run('sow','a4','carrot');
  assert(fieldView(p.game,'a4').watered);
  assert.equal(farmCare(p.game).lost,0);
});

test('Rain or last-day care rescues only living crops. Animal care works on a collection day too',()=>{
  const p=startCare();
  dryMorning(p);dryMorning(p);
  p.game.weather=1;waterAfterRain(p.game);
  assert.equal(farmCare(p.game).urgent,1);
  p.run('feed','coop');
  assert.equal(farmCare(p.game).urgent,0);
  assert.equal(cityCommands(p.game).find(cmd=>cmd.key==='sleep').label,'Đi ngủ');
  dryMorning(p);p.run('feed','coop');p.run('water','a4');
  dryMorning(p);assert(penView(p.game,'coop').ready);
  p.run('feed','coop');p.run('collect','coop');p.reject('feed','coop');
  assert(fieldView(p.game,'a4').ready);
  dryMorning(p);assert(penView(p.game,'coop').ready);
  dryMorning(p);dryMorning(p);
  assert.equal(penView(p.game,'coop').missed,2);
  assert(fieldView(p.game,'a4').dead);
  dryMorning(p);
  assert(penView(p.game,'coop').dead);
  assert(!farmReady(p.game));
});

test('Farm objectives start automatically, persist across days and pay only once through Dodo',()=>{
  const p=startCare();
  const ids=['crops','animals'];
  for(const id of ids) {
    assert.equal(quest(p.game,id).status,'active');
    assert.equal(playCity(p.game,p.game.rev,'dodo:find:'+id+':pick'),p.game);
    assert.equal(playCity(p.game,p.game.rev,'dodo:claim:'+id+':500:570'),p.game);
  }
  p.run('water','a4');p.run('feed','coop');
  dryMorning(p);
  p.run('pick','a4');p.run('feed','coop');
  dryMorning(p);
  p.run('collect','coop');
  for(const id of ids) {
    const q=quest(p.game,id);
    assert.equal(q.status,'ready');
    const cmd='dodo:claim:'+id+':500:570';
    const old=p.game;
    p.other(cmd);
    assert.equal(p.game.xp,old.xp+q.xp);
    assert.equal(total(p.game.wallet),total(old.wallet)+q.coins);
    assert.equal(playCity(p.game,p.game.rev,cmd),p.game);
  }
  dryMorning(p);
  for(const id of ids)p.other('dodo:accept:'+id+':500:570');
  p.run('feed','coop');
  assert.equal(quest(p.game,'animals').found,2);
  p.run('buy','corn');p.run('sow','c7','corn');
  assert.equal(quest(p.game,'crops').found,2);
});

test('From the bridge a player can walk left to the eight-bed garden and up to the two barnyards',()=>{
  const {spawn,lanes,nearStop,nearestStop}=require(root+'farmLayout');
  assert.equal(nearestStop(spawn),undefined);
  let pos=spawn;
  for(let i=0;i<504;i++)pos=lanes.slide(pos,-1,0);
  assert.deepEqual(pos,{x:104,y:462});
  assert.equal(nearestStop(pos),'e');
  pos=spawn;
  for(let i=0;i<103;i++)pos=lanes.slide(pos,0,-1);
  for(let i=0;i<154;i++)pos=lanes.slide(pos,1,0);
  assert.equal(nearestStop(pos),'dairy');
  assert(!nearStop(pos,'sty'));
  for(let i=0;i<186;i++)pos=lanes.slide(pos,1,0);
  assert.equal(nearestStop(pos),'sty');
  assert(!nearStop(pos,'dairy'));
});

test('A watered carrot takes exactly six game hours, including after a reload and repeated rain',()=>{
  const p=player();
  p.run('buy','carrot');p.run('sow','a1','carrot');
  p.game.time=535;
  assert.equal(fieldView(p.game,'a1').minutes,360);
  p.run('water','a1');
  assert.equal(p.game.time,540);
  assert.equal(fieldView(p.game,'a1').timer,'6h');
  p.game.time=720;
  p.game.weather=1;
  waterAfterRain(p.game);
  const loaded=resumeCity(restore(JSON.stringify(p.game)));
  assert.equal(fieldView(loaded,'a1').minutes,180);
  assert.equal(fieldView(loaded,'a1').stage,1);
  p.game.time=899;
  assert.equal(fieldView(p.game,'a1').timer,'1p');
  p.reject('pick','a1');
  p.game.time++;
  assert.equal(fieldView(p.game,'a1').timer,'✓');
  p.run('pick','a1');
  p.reject('pick','a1');
  assert.equal(p.game.day,1);
  assert.equal(p.game.dodoWorld.farm.barn.carrot,1);
  p.run('buy','carrot');p.run('sow','a1','carrot');
  assert.equal(fieldView(p.game,'a1').minutes,360);
  assert(fieldView(p.game,'a1').watered);
});

test('Late watering grows through the night, dry soil pauses the timer, and rain resumes it',()=>{
  const p=player();
  p.run('buy','corn');p.run('sow','a1','corn');
  p.game.time=1315;
  p.run('water','a1');
  dryMorning(p);
  assert.equal(fieldView(p.game,'a1').minutes,210);
  p.game.time+=180;
  assert.equal(fieldView(p.game,'a1').minutes,210);
  p.game.weather=1;waterAfterRain(p.game);
  p.game.time+=209;
  p.reject('pick','a1');
  p.game.time++;
  p.run('pick','a1');
});

test('Eight crop timers track game minutes. Dry nights delay harvest and all kinds can go to the supermarket',()=>{
  const p=player();
  receive(p.game,'Ca 1',1500);
  assert.equal(seeds.length,8);
  const group=seeds.map((seed,i)=>({seed,cell:plots[i]+'4',hours:produce[seed].hours}));
  assert.deepEqual(group.map(c=>c.hours),[6,12,18,12,12,18,12,24]);
  for(const {seed,cell,hours} of group) {
    p.run('buy',seed);p.run('sow',cell,seed);
    p.reject('sow','a1',seed);
    const planted=fieldView(p.game,cell);
    assert.equal(planted.minutes,hours*60);
    assert.equal(planted.hours,Math.ceil(planted.minutes/60));
  }
  dryMorning(p);
  for(const {cell,hours} of group) {
    assert.equal(fieldView(p.game,cell).hours,hours);
    p.run('water',cell);
    assert.equal(fieldView(p.game,cell).minutes,hours*60);
  }
  dryMorning(p);
  for(const {cell,hours} of group) {
    if(hours===24) {
      assert.equal(fieldView(p.game,cell).minutes,40);
      p.run('water',cell);
      p.game.time+=40;
    }
    assert.equal(fieldView(p.game,cell).hours,0);
    p.run('pick',cell);
  }
  const balance=total(p.game.wallet);
  for(const seed of seeds)p.other(marketSaleKey(p.game,seed,1,true));
  assert.deepEqual(p.game.dodoWorld.farm.barn,{});
  assert.equal(total(p.game.wallet)-balance,seeds.reduce((a,k)=>a+(produce[k].price+1)*10,0));
});

test('Eggs, milk and fish sell by unit or batch at the supermarket. Both counters share one inventory',()=>{
  const p=player();
  receive(p.game,'Ca 1',850);
  const herd=['coop','dairy','pond'];
  for(const key of herd){p.run('buy',key);p.run('raise',key);p.run('feed',key);}
  p.tomorrow();
  for(const key of herd)p.run('feed',key);
  p.tomorrow();
  for(const key of herd)p.run('collect',key);
  assert.deepEqual(p.game.dodoWorld.farm.barn,{eggs:2,milk:2,fish:2});
  const before=total(p.game.wallet);
  const g=p.game, sale=marketSaleKey(g,'eggs',1,true);
  for(const k of [marketSaleKey(g,'eggs',1),sale+':more',sale.split(':').slice(0,-2).join(':')+':0:0',
    sale.replace(':farmSale:3:',':farmSale:4:'),marketSaleKey(g,'orange',1,true),marketSaleKey(g,'bad',1,true),
    ...[0,-1,1.5,3,NaN,Infinity].map(n=>marketSaleKey(g,'eggs',n,true))])assert.equal(playCity(g,g.rev,k),g);
  for(const flag of [{report:true},{route:{}},{bill:{}},{queue:[{}]}]){
    const busy={...g,...flag};
    assert.equal(playCity(busy,g.rev,sale),busy);
  }
  p.other(sale);
  assert.equal(playCity(p.game,p.game.rev,sale),p.game);
  assert.equal(p.game.dodoWorld.farm.barn.eggs,1);
  p.run('sell','eggs');
  p.other(marketSaleKey(p.game,'milk',2,true));
  p.reject('sell','milk');
  p.game.at='market';
  p.other(marketSaleKey(p.game,'fish',2));
  assert.deepEqual(p.game.dodoWorld.farm.barn,{});
  assert.equal(total(p.game.wallet)-before,10*(8+7+20+28));
  assert.equal(p.game.transactions.at(-1).label,'Siêu thị · Cá × 2');
});

test('Seasonal growing orders cover all eight varieties, keep the requested crop overnight and pay once at Dodo',()=>{
  const {orderSeed}=require(root+'quests');
  for(const [index,seed] of seeds.entries()){
    const p=player(), status=()=>quest(p.game,'harvest');
    for(let n=0;n<index;n++)dryMorning(p);
    receive(p.game,'Ca trưa',900);
    assert.equal(orderSeed(p.game),seed);
    assert.equal(status().status,'available');
    if (index%2) p.other('dodo:accept:harvest:500:570');
    const other=seeds[(index+1)%seeds.length];
    p.run('buy',other);p.run('sow','a1',other);p.run('water','a1');
    assert.equal(status().found,0);
    const fake='dodo:find:harvest:market';
    assert.equal(playCity(p.game,p.game.rev,fake),p.game);
    p.run('buy',seed);
    assert.equal(status().found,1);
    if(index===1)p.game.weather=1;
    for (const cell of ['f1','f2']){
      if(cell==='f2')p.run('buy',seed);
      p.run('sow',cell,seed);
      if(index===4){p.game.weather=1;waterAfterRain(p.game);}
      if(!fieldView(p.game,cell).watered)p.run('water',cell);
    }
    assert.equal(status().found,3);
    for(let i=0;i<2 && !fieldView(p.game,'f2').ready;i++){
      dryMorning(p);
      assert.equal(orderSeed(p.game),seed);
      for(const cell of ['f1','f2'])if(!fieldView(p.game,cell).ready)p.run('water',cell);
    }
    p.run('pick','f1');p.run('pick','f2');
    assert.equal(status().found,4);
    p.run('gather','apple');
    p.other(marketSaleKey(p.game,'apple',2,true));
    if(index%2)p.run('sell',seed);
    assert.equal(status().found,4);
    const claim='dodo:claim:harvest:500:570';
    assert.equal(playCity(p.game,p.game.rev,claim),p.game);
    p.other(marketSaleKey(p.game,seed,index%2 ? 1 : 2,true));
    assert.equal(status().status,'ready');
    dryMorning(p);
    assert.equal(status().status,'ready');
    const before=p.game;
    p.other(claim);
    assert.equal(total(p.game.wallet)-total(before.wallet),100);
    assert.equal(p.game.xp-before.xp,110);
    assert.equal(playCity(p.game,p.game.rev,claim),p.game);
    dryMorning(p);
    assert.equal(status().status,'available');
    assert.equal(status().found,0);
    assert.equal(orderSeed(p.game),seeds[(p.game.day-1)%seeds.length]);
  }
});

test('E on the northern path selects the hens even when directly behind a pig or cattle stall',()=>{
  const {nearestStop,nearStop}=require(root+'farmLayout');
  for(const y of [149,169,184]){
    assert.equal(nearestStop({x:886,y}),'coop');
    assert.equal(nearStop({x:960,y},'sty'),false);
    assert.equal(nearStop({x:770,y},'dairy'),false);
  }
});

test('Damaged farm data is repaired without losing healthy crops or supplies',()=>{
  const g=startJourneyCity();
  g.dodoWorld={tracks:{},farm:{fields:{a:{seed:'carrot',planted:1,watered:true},b:{seed:'unknown',planted:0,watered:false}},
    coop:{adult:false,feeds:3,last:0},pond:{adult:false,feeds:0,last:0},barn:{fish:-1,eggs:2,corn:1e30},delivered:20}};
  assert.deepEqual(resumeCity(g).dodoWorld.farm,{fields:{a5:{seed:'carrot',planted:1,wateredAt:390,grownMinutes:0,missed:0}},pond:{adult:false,feeds:0,last:0,ready:false,missed:0},barn:{eggs:2}});
});

test('Legacy day-based farms retain ripe crops, partial progress and dry soil after migration',()=>{
  const g=startJourneyCity();
  g.day=3;
  g.dodoWorld={tracks:{},farm:{fields:{
    a1:{seed:'carrot',planted:1,watered:false,growth:1,missed:1},
    a2:{seed:'pumpkin',planted:1,watered:false,growth:2,missed:0},
    a3:{seed:'rice',planted:3,wateredAt:9999,grownMinutes:9999,missed:0},
  },barn:{}}};
  const loaded=resumeCity(g);
  assert(fieldView(loaded,'a1').ready);
  assert.equal(fieldView(loaded,'a2').hours,6);
  assert(!fieldView(loaded,'a2').watered);
  assert.equal(fieldView(loaded,'a3').hours,12);
  assert(!fieldView(loaded,'a3').watered);
  assert.deepEqual(resumeCity(restore(JSON.stringify(loaded))),loaded);
});

function farmPlayer(count, barn={}, animals=[]) {
  const p=player();
  const fields=Object.fromEntries(cells.slice(0,count).map(key=>[key,
    {seed:'carrot',planted:1,wateredAt:390,grownMinutes:0,missed:0}]));
  const farm={fields,barn};
  for (const k of animals) farm[k]={adult:true,feeds:1,last:1,ready:false,missed:0};
  p.game.dodoWorld={tracks:{},farm};
  return p;
}

test('Only growing farms attract a thief, with living crops, harvested vegetables or occupied pens',()=>{
  const small=farmPlayer(8,{apple:30},['coop','dairy']);
  small.tomorrow();
  assert(!small.game.dodoWorld.farm.theft);
  const dry=farmPlayer(18);
  for(const f of Object.values(dry.game.dodoWorld.farm.fields))f.wateredAt=null;
  dry.tomorrow();
  assert(!dry.game.dodoWorld.farm.theft);
  const p=farmPlayer(18);
  p.tomorrow();
  const farm=p.game.dodoWorld.farm;
  assert.deepEqual(farm.theft.goods,{item:'carrot',count:1});
  assert(!farm.theft.animal);
  assert.equal(Object.keys(farm.fields).length,17);
  const empty=cells.slice(0,18).find(k=>!farm.fields[k]);
  p.run('buy','rice');p.run('sow',empty,'rice');
  for (const verb of ['trace','trace','catch']) p.run(verb,trailStop(p.game.dodoWorld.farm.theft));
  assert.equal(fieldView(p.game,empty).seed,'rice');
  assert.deepEqual(p.game.dodoWorld.farm.barn,{carrot:1});
  const herd=farmPlayer(0,{},pens);
  herd.tomorrow();
  assert(herd.game.dodoWorld.farm.theft.animal);
  assert(!herd.game.dodoWorld.farm.theft.goods);
});

test('Follow both clues on foot, resume across nights and recover exactly the missing goods and herd once',()=>{
  const {spawn,stops}=require(root+'farmLayout');
  const p=farmPlayer(9,{apple:1},['coop','dairy']);
  receive(p.game,'Ca 1',750);
  p.tomorrow();
  const farm=()=>p.game.dodoWorld.farm;
  const t=farm().theft;
  const {pen,herd}=t.animal;
  assert.match(p.game.feedback,/có trộm/);
  assert.equal(trailStop(t),'barn');
  assert.deepEqual(farm().barn,{});
  assert(!penView(p.game,pen));
  assert(herd.ready);
  assert.equal(farmCare(p.game).hungry,1);
  p.reject('buy',pen);p.reject('raise',pen);p.reject('collect',pen);p.reject('feed',pen);
  p.reject('sell','apple');
  assert.equal(playCity(p.game,p.game.rev,marketSaleKey(p.game,'apple',1,true)),p.game);
  p.reject('catch','barn');p.reject('trace','pond');p.reject('trace','barn','-',spawn);
  p.run('trace','barn');
  p.reject('trace','barn');
  const checkpoint=structuredClone(farm().theft);
  for(let i=0;i<4;i++)p.tomorrow();
  assert.deepEqual(farm().theft,checkpoint);
  p.run('gather','apple');
  const second=trailStop(farm().theft);
  p.reject('catch',second);
  p.run('trace',second,'-',stops[second].point);
  const hideout=trailStop(farm().theft);
  assert.notEqual(second,hideout);
  p.reject('catch',hideout,'-',stops[second].point);
  p.reject('trace',hideout);
  p.run('catch',hideout,'-',stops[hideout].point);
  p.reject('catch',hideout);
  assert(!farm().theft);
  assert.deepEqual(farm()[pen],herd);
  assert.deepEqual(farm().barn,{apple:3});
  p.run('collect',pen);
});

test('All four trails can be completed and farms have seven nights between recovery and the next theft',()=>{
  const routes=new Set();
  for(const seed of [1,300,900,1500,2100]) {
    const p=farmPlayer(0,{corn:18});
    const farm=()=>p.game.dodoWorld.farm;
    p.game.seed=seed;
    p.tomorrow();
    routes.add(farm().theft.route);
    assert.equal(farm().barn.corn,16);
    for (const verb of ['trace','trace','catch']) p.run(verb,trailStop(farm().theft));
    assert.equal(farm().barn.corn,18);
    for(let night=1;night<7;night++){
      p.tomorrow();
      assert(!farm().theft);
    }
    p.tomorrow();
    assert.equal(farm().theft.step,0);
  }
  assert.equal(routes.size,4);
});

test('Invalid theft data cannot create goods, overwrite a herd or reserve an occupied pen',()=>{
  const p=farmPlayer(1,{},['coop']);
  p.tomorrow();
  const farm=p.game.dodoWorld.farm;
  const valid={day:2,route:1,step:0,goods:{item:'corn',count:1}};
  const decoded=theft=>{
    farm.theft=theft;
    return resumeCity(p.game).dodoWorld.farm;
  };
  for (const patch of [{day:3},{route:-1},{step:3},{goods:{item:'corn',count:50}},
    {goods:{item:'unknown',count:1}},{goods:null,animal:{pen:'coop',herd:farm.coop}}])
    assert(!decoded({...valid,...patch}).theft);
  farm.bag={dairy:1};
  const saved=decoded({...valid,animal:{pen:'dairy',herd:farm.coop}});
  assert(!saved.bag);
  assert(saved.theft.animal);
  assert.deepEqual(saved.coop,farm.coop);
});

function farmRenderer() {
  const {createElement}=require('react');
  const {renderToStaticMarkup}=require('react-dom/server');
  require.extensions['.css']=mod=>{mod.exports={};};
  require.extensions['.tsx']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{
    compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.ReactJSX},
  }).outputText,file);
  const {FarmMap}=require(root+'FarmMap');
  const {FarmPanel}=require(root+'FarmPanel');
  const {DayPlan}=require(root+'DayPlan');
  return { FarmMap, FarmPanel, DayPlan, createElement, renderToStaticMarkup };
}

test('The seed shop and field panel show game hours, minutes and the actual same-day harvest',()=>{
  const {FarmPanel, createElement, renderToStaticMarkup}=farmRenderer();
  const p=player();
  const panel=spot=>renderToStaticMarkup(createElement(FarmPanel,{g:p.game,spot,cell:'a1'}));
  assert.match(panel('barn'),/6 giờ · Túi 0/);
  p.run('buy','carrot');p.run('sow','a1','carrot');
  assert.match(panel('a'),/Đất khô/);
  p.game.time=535;
  p.run('water','a1');
  assert.match(panel('a'),/Có thể thu lúc 15:00 hôm nay/);
  p.game.time=895;
  assert.match(panel('a'),/Còn 5 phút/);
  assert.doesNotMatch(panel('a'),/Thu hoạch cà rốt/);
  p.run('buy','carrot');
  assert.match(panel('a').replace(/<[^>]+>/g,''),/Thu hoạch cà rốt/);
});

test('The farm shows only the current clue, then reveals the thief and clears the alert on recovery',()=>{
  const {FarmMap, FarmPanel, DayPlan, createElement, renderToStaticMarkup}=farmRenderer();
  const p=farmPlayer(9,{apple:1},['coop','dairy']);
  const render=(component,spot)=>renderToStaticMarkup(createElement(component,{g:p.game,spot}));
  p.tomorrow();
  const theft=()=>p.game.dodoWorld.farm.theft;
  assert.match(render(DayPlan),/Có trộm!/);
  assert.match(render(FarmPanel,'theft'),/Táo × 1/);
  assert.match(render(FarmPanel,theft().animal.pen),/Đang giữ chỗ/);
  for(const action of ['Xem dấu giày','Tìm quanh đây','Bắt trộm và lấy lại đồ']){
    const id=trailStop(theft());
    const map=render(FarmMap);
    const clue=render(FarmPanel,'theft');
    const here=render(FarmPanel,id);
    assert.match(map,/Tìm trộm/);
    assert.equal(map.includes('Kẻ trộm quàng khăn đỏ'),theft().step===2);
    assert.match(clue,/Gợi ý · Đánh dấu/);
    assert(!clue.includes(action));
    assert(here.includes(action));
    p.run(theft().step===2?'catch':'trace',id);
  }
  assert.doesNotMatch(render(FarmMap),/Tìm trộm|Kẻ trộm quàng khăn đỏ/);
  assert.doesNotMatch(render(DayPlan),/Có trộm!/);
});

test('Farm baskets use live stock, persist overnight, pay once and rotate through all products',()=>{
  const {farmBasket}=require(root+'farm');
  const {spawn}=require(root+'farmLayout');
  const p=farmPlayer(0,{apple:2,carrot:1});
  const basket=()=>farmBasket(p.game);
  const first=basket();
  p.reject('basket','barn');
  p.run('deliver','apple');
  p.tomorrow();
  assert.equal(basket().title,first.title);
  p.game.dodoWorld.farm.barn.carrot++;
  assert(basket().ready);
  p.reject('basket','barn','-',spawn);
  p.reject('basket','coop');
  p.run('sell','carrot');
  p.reject('basket','barn');
  assert.deepEqual(p.game.dodoWorld.farm.barn,{apple:1,carrot:1});
  const seen=new Set(),types=new Set();
  for(let i=0;i<8;i++) {
    const order=basket();
    seen.add(order.title);
    assert.equal(order.lines.length,[2,3,4,4,5,5,5,5][i]);
    for(const {item,count} of order.lines) {
      types.add(item);
      p.game.dodoWorld.farm.barn[item]=count;
    }
    const before=total(p.game.wallet),xp=p.game.xp;
    p.run('basket','barn');
    assert.equal(total(p.game.wallet)-before,order.payout*10);
    assert.equal(p.game.xp-xp,order.xp);
    assert.deepEqual(p.game.dodoWorld.farm.barn,{});
    assert(basket().delivered);
    for(const {item,count} of basket().lines)p.game.dodoWorld.farm.barn[item]=count;
    p.reject('basket','barn');
    p.tomorrow();
    assert(basket().ready);
  }
  assert.equal(seen.size,8);
  assert.deepEqual(types,new Set(products));
  assert.equal(basket().title,[...seen][2]);
});
