const {test}=require('node:test');
const assert=require('node:assert/strict');
const ts=require('typescript');
const fs=require('node:fs');
require.extensions['.ts']=(mod,name)=>mod._compile(ts.transpileModule(fs.readFileSync(name,'utf8'),{
  compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS},
}).outputText,name);
const root='../src/app/game/thanh-pho-dodo/';
const {startJourneyCity,playCity,resumeCity}=require(root+'cityGame');
const {restore}=require(root+'../life/learning');
const {total}=require(root+'../life/wallet');
const {seasons,seasonKey,ticket}=require(root+'seasons');
const {client,restoreBoutique,quote,samples,runwayTheme,collection,runwayScore,jobIndex,boutiqueRank}=require(root+'boutique');
const start=(day=1)=>({...startJourneyCity(),day});
const key=(g,args,site='fashion')=>seasonKey(g,'boutique',site,args.join('.'));
function act(g,args,site){
  const k=key(g,args,site),next=playCity(g,g.rev,k);
  assert.notEqual(next,g,'rejected '+k);
  assert.equal(playCity(next,next.rev,k),next,'duplicate '+k);
  const saved=resumeCity(restore(JSON.stringify(next)));
  assert.deepEqual(saved.dodoSeasons,next.dodoSeasons);
  return saved;
}
function reject(g,args,site){
  const before=JSON.stringify(g);
  assert.equal(playCity(g,g.rev,key(g,args,site)),g);
  assert.equal(JSON.stringify(g),before);
}
const sale=['sale',0,0,0,0,1,0,10];
test('First fitting, till, rush stock and quick shifts share the day limit',()=>{
  let g=start(),cash=total(g.wallet);
  const c=client(g,seasons(g));
  assert.deepEqual([c.budget,c.regular,c.size],[200,0,1]);
  reject(g,['sale',0,0,0,0,1,0,9]);
  reject(g,['sale',0,0,0,4,1,0,30]);
  reject(g,['sale',9,0,0,0,1,0,10]);
  reject(g,sale,'home');
  reject({...g,time:1410},sale);
  g=act(g,sale);
  assert.equal(total(g.wallet),cash+360);
  assert.equal(g.dodoSeasons.boutique.takings,190);
  assert.equal(g.dodoSeasons.boutique.stock[0],1);
  assert.equal(g.time,start().time+30);
  for(let n=1;n<=2;n++){
    const t=ticket(g,'fashion');
    assert.equal(t.round,n);
    g=playCity(g,g.rev,seasonKey(g,'work','fashion',t.target.join(',')));
  }
  assert.equal(seasons(g).shifts[2],3);
  reject(g,sale);
});
test('A tight sale promises a free replacement, even after skipped days',()=>{
  let g=act(start(),['sale',0,0,0,0,0,0,10]);
  assert.equal(g.dodoSeasons.boutique.reputation,42);
  g={...g,day:3};
  const c=client(g,seasons(g));
  assert.equal(c.exchange.day,1);
  assert.equal(c.size,1);
  assert.equal(playCity(g,g.rev,seasonKey(g,'work','fashion',ticket(g,'fashion').target.join(','))),g);
  reject(g,sale);
  reject(g,['sale',0,0,0,1,1,0,0]);
  g=act(g,['sale',0,0,0,0,1,0,0]);
  const b=g.dodoSeasons.boutique;
  assert.deepEqual([b.reputation,b.takings,b.stock[0],b.resolved],[48,190,1,1]);
  g.day++;
  assert.equal(client(g,seasons(g)).exchange,undefined);
});
test('Every order over a full year is payable and the runway can reach 100',()=>{
  for(let day=1;day<=112;day++)for(const weather of [0,1]){
    const g={...start(day),weather},state=seasons(g),b=restoreBoutique(undefined,day);
    b.stock.fill(0);
    for(let n=0;n<3;n++){
      state.shifts[2]=n;
      const c=client(g,state);
      const q=quote(c,c.required,c.size,c.bargain?1:0,b);
      assert.equal(q.issue,'');
      assert.equal(q.rush,true);
      assert.equal(q.paid+q.due,q.cash);
    }
    const theme=runwayTheme(day),look=[...samples[theme]];
    look[2]=samples[weather?4:collection(day)][2];
    assert.deepEqual(runwayScore(g,look,theme),[30,20,15,15,20]);
  }
});
test('Weekend prize, paid wardrobe, pet ownership and home restrictions',()=>{
  let g={...start(6),weather:0};
  const show=['show',0,0,1,1,0];
  reject(start(),show);
  reject(g,['buy',0,7]);
  reject(g,['wear',7,1,1,0]);
  g=act(g,show);
  assert.equal(g.dodoSeasons.boutique.score,100);
  reject({...g,day:7},show);
  reject(g,['buy',3,1],'home');
  g=act(g,['buy',3,1]);
  reject(g,['buy',3,1]);
  g=act(g,['wear',7,1,1,1],'home');
  assert.deepEqual(g.dodoSeasons.boutique.wearing,[7,1,1,1]);
  g=act(g,['pet',1]);
  const after=total(g.wallet);
  g=act(g,['pet',0],'home');
  g=act(g,['pet',1],'home');
  assert.equal(total(g.wallet),after);
  assert.equal(act(g,['reset'],'home').dodoSeasons.boutique.wearing,undefined);
});
test('Daily workshop, event, stock, rank and store management',()=>{
  let g=start();
  reject(g,['staff']);
  reject(g,['brand',1]);
  reject(g,['job',jobIndex(g),1]);
  g=act(g,['job',jobIndex(g),0]);
  reject(g,['job',jobIndex(g),0]);
  reject(g,['sew',0,1,2,2]);
  g=act(g,['sew',0,1,3,2]);
  reject(g,['sew',0,1,3,2]);
  g=act(g,['stock',0]);
  assert.equal(g.dodoSeasons.boutique.stock[0],4);
  g.day=7;
  g.dodoSeasons.boutique.sold=18;
  assert.equal(boutiqueRank(g,g.dodoSeasons.boutique),6);
  g=act(g,['staff']);
  reject(g,['staff']);
  g=act(g,['brand',2]);
  for(let i=0;i<6;i++)g=act(g,['design',i,0,0,1]);
  assert.equal(g.dodoSeasons.boutique.designs.length,4);
  reject(g,['design',0,0,0,5]);
  reject(g,['buy',0,6]);
});
test('Old and malformed saves cannot equip missing items or inject sprite indices',()=>{
  assert.equal(seasons(start()).boutique,undefined);
  const bad=restoreBoutique({owned:[88],stock:[-1,13],history:[null],designs:[[55,0,0,0]],pet:-2,wearing:[7,1,1,0]},1);
  assert.deepEqual([bad.wearing,bad.stock[0],bad.stock[1],bad.pet,bad.history,bad.designs],[undefined,0,0,0,[],[]]);
});
