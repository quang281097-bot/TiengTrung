'use client';

import { memo, useMemo, useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { HeroSprite } from '../life/Sprites';
import { clamp, type Point } from '../life/walkMap';
import { clock, money, type Game } from '../life/model';
import { total } from '../life/wallet';
import type { Phrase } from '../gameWords';
import { FarmPanel } from './FarmPanel';
import { festivalJob } from './lakeFestival';
import { currentFarmWork } from './farmWork';
import type { FarmPage } from './FarmActivities';
import { pressedKey } from '../pressedKey';
import { farmQuestIds, quest, type FarmQuestId } from './quests';
import { cellsOf, farmBasket, farmCare, fieldView, plotView, penView, pens, plots, shop, products, trailStop, type Cell } from './farm';
import { useReading } from './Reading';
import { farmName, farmSize, farmStops, lanes, nearStop, nearestStop, spawn, stops, type FarmStop, type WorkSpot } from './farmLayout';
import s from './Farm.module.css';

const {width,height}=farmSize;
const zero={x:0,y:0};
const shortNames:Partial<Record<FarmStop,string>>={
  barn:'Quầy',coop:'Gà',dairy:'Bò',sty:'Heo',exit:'Về phố',
};
const keys:Record<string,Point>={
  a:{x:-1,y:0}, d:{x:1,y:0}, w:{x:0,y:-1}, s:{x:0,y:1},
  arrowleft:{x:-1,y:0}, arrowright:{x:1,y:0}, arrowup:{x:0,y:-1}, arrowdown:{x:0,y:1},
};

function Tile({id,x,y,flip=false,scale=1,move='',dry=false,dead=false}:{id:number;x:number;y:number;flip?:boolean;scale?:number;move?:string;dry?:boolean;dead?:boolean}){
  return <span aria-hidden className={s.tile} data-wilt={dry} data-dead={dead} style={{left:x-24,top:y-44,transform:'scale('+(flip?-scale:scale)+','+scale+')'}}>
    <i className={move} style={{backgroundPosition:-(id%8)*48+'px '+(-48*Math.floor(id/8))+'px'}}/>
  </span>;
}

function Bandit({x,y}:Point) {
  return <svg className={s.bandit} role="img" aria-label="Kẻ trộm quàng khăn đỏ" viewBox="0 0 22 26"
    shapeRendering="crispEdges" style={{left:x+33,top:y-8}}>
    <path fill="#402234" d="M5 1h8v1h2v2h2v7h-1v3h3v2h2v7h-6v2h-5v-3H8v3H3v-3h1v-3H1v-6h2v-2H2V5h1V3h2z"/>
    <path fill="#485371" d="M6 2h6v1h2v2h2v2H3V5h2V3h1zM5 16h8v4H5z"/>
    <path fill="#818dab" d="M6 3h5v1H6zM4 5h3v1H4zM5 17h7v1H5z"/>
    <path fill="#ffcf95" d="M4 8h11v3H4zM2 16h2v2H2zM13 16h2v2h-2z"/>
    <path fill="#251c32" d="M6 8h2v3H6zM11 8h2v3h-2z"/>
    <path fill="#c7873b" d="M16 16h3v2h1v4h-6v-3h2zM17 12h3v2h-3z"/>
    <path fill="#ffe09b" d="M17 17h2v3h-2z"/>
    <path fill="#ce2f26" d="M3 12h12v3H3zM14 13h3v2h-3zM16 14h3v2h-3z"/>
    <path fill="#ff7850" d="M4 12h8v1H4z"/>
  </svg>;
}

const Scenery=memo(function Scenery({g}:{g:Game}){
  const hen=penView(g,'coop'), fish=penView(g,'pond'), cow=penView(g,'dairy'), pig=penView(g,'sty');
  return <>
    {plots.map(k=>{
      const box=stops[k];
      const tiles=cellsOf(k).map((cell,j)=>({
        cell, crop:fieldView(g,cell),
        x:box.left+55+(j%3-1)*32, y:box.top+37+(Math.floor(j/3)-1)*20,
      }));
      return <div key={k}>
        {tiles.map(({cell,crop,x,y})=>
          <i key={cell} className={s.soil} data-watered={crop?.watered} style={{left:x-16,top:y-10}}/>)}
        {tiles.map(({cell,crop,x,y})=>crop && <Tile key={cell} dry={!!crop.missed} dead={crop.dead} id={shop[crop.seed].sprite-2+crop.stage}
          x={x} y={y+5}/>)}
        {tiles.map(({cell,crop,x,y})=>crop && !crop.dead &&
          <span key={'time-'+cell} className={s.timer} data-ripe={crop.ready} data-dry={!crop.watered}
            style={{left:x,top:y+1}} aria-hidden>
            {crop.timer}
          </span>)}
      </div>;
    })}
    {hen && !hen.dead && <>
      <Tile id={hen.ready||hen.adult?12:13} x={900} y={113} flip move={s.peck}/>
      <Tile id={hen.ready||hen.adult?12:13} x={966} y={120} move={s.strut}/>
      {hen.ready && <Tile id={19} x={850} y={123} scale={1.12}/>}
    </>}
    {fish && !fish.dead && [0,1].map((k)=><Tile key={k} id={k?15:14} x={[808,906][k]} y={[454,476][k]}
      flip={k!==1} scale={fish.ready?1:fish.feeds ? .78 : .59} move={s.swim}/>)}
    {cow && !cow.dead && <Tile id={16} x={773} y={304} move={s.strut} scale={cow.adult||cow.ready?1.12:.79}/>}
    {pig && !pig.dead && <Tile id={17} x={966} y={304} move={s.peck} flip scale={pig.adult||pig.ready?1.05:.76}/>}
    {[[760,452],[898,430],[844,477],[985,466],[268,575],[749,583]].map(([x,y],i)=>
      <i key={x} className={s.wave} style={{left:x,top:y,animationDelay:-.41*i+'s'}}/>)}
    {Array.from({length:18},(_,i)=><i className={s.petal} key={i} style={{left:24+((i*151)%(width-56)),top:(i*91)%443,animationDelay:-.73*i+'s'}}/>)}
  </>;
});

type Props={g:Game; send:(key:string)=>void; say:(line:Phrase)=>void; stopSpeech:()=>void; exit:()=>void; home:()=>void; market:()=>void; meet:(id:FarmQuestId)=>void};
type Mark = {id:FarmStop;page?:FarmPage;cell?:Cell};
function direction(p:Point,goal:Point) {
  const angle=Math.atan2(goal.y-p.y,goal.x-p.x);
  return ['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(angle*4/Math.PI)+8)%8];
}
export function FarmMap({g,send,say,stopSpeech,exit,home,market,meet}:Props){
  const { t:read,short,meaning }=useReading();
  const stopLabel=(id:FarmStop)=>read(farmName(id),stops[id].title,true);
  const modal=useRef<HTMLDialogElement>(null);
  const [spot,setSpot]=useState<WorkSpot|'tasks'|'theft'>();
  const [entry,setEntry]=useState<{cell?:Cell;page?:FarmPage}>({});
  const reward=useMemo(()=>farmQuestIds.some(id=>quest(g,id).status==='ready'),[g]);
  const readyBasket=useMemo(()=>farmBasket(g).ready,[g]);
  const work=currentFarmWork(g);
  const job=useMemo(()=>festivalJob(g),[g]);
  const care=useMemo(()=>farmCare(g),[g]);
  const theft=g.dodoWorld?.farm?.theft;
  const target=theft && trailStop(theft);
  const background=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(background.current)background.current.inert=!!spot;
    if(spot)modal.current?.querySelector<HTMLButtonElement>('section button')?.focus({preventScroll:true});
    else if(modal.current?.open)modal.current.focus({preventScroll:true});
  },[spot]);
  const held=useRef(new Set<string>());
  const stick=useRef(zero);
  const [knob,setKnob]=useState(zero);
  const [viewport,setViewport]=useState({w:960,h:720});
  const controls=useRef<HTMLDivElement>(null);
  const [controlsBottom,setControlsBottom]=useState(0);
  const [atlas,setAtlas]=useState(false);
  const [mark,setMark]=useState<Mark>();
  const [hero,setHero]=useState({...spawn,walking:false,row:0,left:false});
  const position=useRef<Point>(spawn);
  const callbacks=useRef({exit,stopSpeech});
  callbacks.current={exit,stopSpeech};
  const goal=mark?.id;
  const near=goal ? (nearStop(hero,goal) ? goal : undefined) : nearestStop(hero);
  const dest=goal && stops[goal].point;
  const count=products.reduce((n,key)=>n+(g.dodoWorld?.farm?.barn[key]??0),0);
  const scale=atlas ? Math.max(.25,Math.min((viewport.w-12)/width,(viewport.h-132)/height))
    : Math.max(viewport.w/width,viewport.h/height,1.38);
  const pan=(size:number,screen:number,n:number)=>Math.round(atlas?(screen-size*scale)/2:
    clamp(screen/2-n*scale,screen-size*scale,0));
  const dx=pan(width,viewport.w,hero.x),dy=pan(height,viewport.h,hero.y);
  const portraitAtlas=atlas && dy>221;
  const labelSize=clamp(15/scale,8,26);
  // A distant tap only sets a pin. Opening the panel always uses the real
  // player position, shared with the command validator.
  const go=useCallback((id:FarmStop,page?:FarmPage,cell?:Cell)=>{
    const pin = {id,page,cell};
    if (atlas || !nearStop(position.current,id)) {
      setMark(pin);
      setAtlas(false);
      return;
    }
    setMark(undefined);
    if (id==='exit') return callbacks.current.exit();
    const saved = mark?.id===id ? mark : undefined;
    setEntry({page:page ?? saved?.page,cell:cell ?? saved?.cell});
    setSpot(id);
  },[atlas,mark]);
  function tasks(){
    setSpot('tasks');
  }
  function dismiss(){
    callbacks.current.stopSpeech();setSpot(undefined);
  }
  function toggleAtlas(){setAtlas(v=>!v)}
  useEffect(()=>{
    const node=modal.current!;
    node.showModal();
    node.focus({preventScroll:true});
    const bar=controls.current!;
    const size=()=>{
      setViewport({w:node.clientWidth,h:node.clientHeight});
      setControlsBottom(bar.offsetTop+bar.offsetHeight);
    };
    const observer=new ResizeObserver(size);
    observer.observe(node);
    observer.observe(bar);
    size();
    return ()=>{observer.disconnect();node.close();callbacks.current.stopSpeech()};
  },[]);
  useEffect(()=>{
    const buttons=held.current;
    const reset=()=>{
      buttons.clear();stick.current=zero;setKnob(zero);
      setHero(h=>h.walking ? {...h,walking:false} : h);
    };
    if(spot)return;
    if(atlas){
      const closeAtlas=(e:KeyboardEvent)=>{if(!e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey && pressedKey(e)==='m')toggleAtlas()};
      window.addEventListener('keydown',closeAtlas);
      return ()=>window.removeEventListener('keydown',closeAtlas);
    }
    const down=(e:KeyboardEvent)=>{
      if(e.ctrlKey||e.altKey||e.metaKey)return;
      const k=pressedKey(e);
      if(Object.hasOwn(keys,k)){
        buttons.add(k);e.preventDefault();
      }else if(k==='e'&&!e.repeat){
        e.preventDefault();
        const id=goal ?? nearestStop(position.current);
        if(id && nearStop(position.current,id))go(id);
      }else if(k==='m'&&!e.repeat){e.preventDefault();toggleAtlas()}
    };
    const up=(e:KeyboardEvent)=>buttons.delete(pressedKey(e));
    window.addEventListener('keydown',down);
    window.addEventListener('keyup',up);
    window.addEventListener('blur',reset);
    let raf=0,last=performance.now(),walking=false;
    function tick(time:number){
      const step=Math.min(.05,(time-last)/1000)*145;
      last=time;
      let {x,y}=stick.current;
      for(const k of buttons){x+=keys[k].x;y+=keys[k].y}
      const len=Math.hypot(x,y),start=position.current;
      const p=len>.1 ? lanes.slide(start,step*x/Math.max(1,len),step*y/Math.max(1,len)) : start;
      if(p!==start||walking){
        const vx=p.x-start.x,vy=p.y-start.y,side=Math.abs(vx)>Math.abs(vy);
        walking=p!==start;
        position.current=p;
        setHero({...p,walking,row:walking?(side?1:vy<0?0:2):2,left:side&&vx<0});
      }
      raf=requestAnimationFrame(tick);
    }
    raf=requestAnimationFrame(tick);
    return ()=>{cancelAnimationFrame(raf);reset();window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',reset)};
  },[spot,atlas,go,goal]);
  const joystick=(e:PointerEvent<HTMLDivElement>)=>{
    if(!e.currentTarget.hasPointerCapture(e.pointerId))return;
    const b=e.currentTarget.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;
    const d=Math.max(28,Math.hypot(x,y));
    stick.current={x:x/d,y:y/d};setKnob(stick.current);
  };
  return <dialog ref={modal} data-farm-map className={s.map} aria-label="Nông trại ven hồ"
    onCancel={e=>{e.preventDefault();if(spot)dismiss();else if(atlas)toggleAtlas();else exit()}}>
    <div ref={background} className={s.landscape}>
      <div className={s.world} data-atlas={atlas} data-weather={g.time>=1080?'night':g.weather===1?'rain':'fair'}
        style={{width,height,transform:'translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')'}}
        >
        <Scenery g={g}/>
        {!atlas && target && theft?.step===2 && <Bandit {...stops[target].point}/>}
        {farmStops.map(id=>{
          const t=stops[id],pen=pens.find(k=>k===id),plot=plots.find(k=>k===id);
          const field=plot && plotView(g,plot);
          const herd=pen && penView(g,pen);
          const ready=field?.ready || herd?.ready;
          const center=dx+(t.left+t.width/2)*scale;
          const bottom=dy+(t.top+t.height)*scale;
          // Keep the northern shop signs below the controls, including wrapped tasks.
          const north=id==='barn'||id==='coop'||id==='orchard';
          const clearance=!atlas && north && bottom>0 ? (controlsBottom+8-bottom)/scale : undefined;
          const showLabel=atlas || (center>41 && center<viewport.w-41 && (near!==id || goal===id));
          const label=atlas && scale<1.1 ? shortNames[id] ?? t.title :
            plot&&field?.count&&!atlas ? field.count+'/9' : t.title;
          const danger=theft?.animal?.pen===id ? '?' : herd?.dead || field?.dead ? '×' : field?.urgent || herd?.missed===2 ? '!' : '';
          const badge=danger || (ready?'★':herd?.fed||field?.watered?'✓':herd||field?.dry?'!':!herd&&pen?'+':'');
          return <button type="button" key={id} aria-label={t.title} data-ready={ready} data-danger={!!danger}
            className={s.place} data-active={goal===id||near===id} data-plot={!!plot} data-atlas={atlas} data-exit={id==='exit'} data-here={near===id}
            style={{left:t.left,top:t.top,width:t.width,height:t.height}}
            onClick={e=>{
              if (!plot || atlas || !e.detail) return go(id);
              const b=e.currentTarget.getBoundingClientRect();
              const row=clamp(Math.floor(((e.clientY-b.top)/scale-7)/20),0,2);
              const col=clamp(Math.floor(((e.clientX-b.left)/scale-7)/32),0,2);
              go(id,undefined,cellsOf(plot)[row*3+col]);
            }}>
            {showLabel && <span style={{
              fontSize:labelSize,
              pointerEvents:clearance===undefined ? undefined : 'auto',
              transform:clearance===undefined ? undefined : `translateY(max(0px, calc(100% + ${clearance}px)))`,
            }}>
              {badge && <em>{badge}</em>}{plot && field?.count && !atlas ? label : atlas ? short(farmName(id),label) : stopLabel(id)}</span>}
          </button>;
        })}
        {dest&&!near&&<i className={s.target} style={{left:dest.x,top:dest.y}}/>}
        <div className={s.hero} aria-label="Tiểu Tuyết" role="img"
          style={{left:Math.round(hero.x),top:Math.round(hero.y)}}>
          <HeroSprite game={g} row={hero.row} walking={hero.walking} left={hero.left}/>
        </div>
      </div>
      <div className={s.controls} ref={controls}>
        <div className={s.hud}>
          <button type="button" onClick={exit} aria-label="Ra phố">← <span>{short('回城','Ra phố')}</span></button>
          <div><b>{short('湖边农场','Nông trại ven hồ')}</b><small>{short('第'+g.day+'天','Ngày '+g.day)} · {clock(g.time)} · {money(total(g.wallet))}</small></div>
          <button type="button" aria-label="Kho nông sản" onClick={()=>go('barn','sell')}>{short('仓库','Kho')} · {count}</button>
          <button type="button" onClick={toggleAtlas} aria-pressed={atlas}>{atlas?short('返回','Trở lại'):short('地图','Sơ đồ')}</button>
        </div>
        <div className={s.tools}>
          {!atlas && <>
          <button type="button" onClick={()=>go('barn')}>{read('买种子','Mua giống',true)}</button>
          {job && <button type="button" data-ready onClick={()=>go(job.spot)}>★ {short(({pond:'捡铃铛',orchard:'找货车',barn:'装礼篮'} as Record<string,string>)[job.spot],job.label)}</button>}
          {theft && <button type="button" onClick={()=>setSpot('theft')} data-urgent>{short('找小偷','Tìm trộm')} · {theft.step}/2</button>}
          <button type="button" onClick={tasks} data-ready={reward||readyBasket||!!work && work.done===work.count}>
            {work ? short(work.phrase,work.title)+' · '+work.done+'/'+work.count : readyBasket?short('✓ 已装满','✓ Đủ giỏ'):reward?short('★ 领奖','★ Nhận thưởng'):read('任务','Nhiệm vụ',true)}
          </button>
          {(care.hungry>0 || care.dry>0 || care.lost>0) && <button type="button" onClick={tasks} data-urgent={!!care.urgent}>
            {!meaning ? care.urgent?'紧急 · '+care.urgent:'喂食或浇水' : care.urgent ? 'Cần cứu ngay · '+care.urgent :
              [care.hungry && care.hungry+' đàn đói', care.dry && care.dry+' ô khô', care.lost && care.lost+' cần dọn'].filter(Boolean).join(' · ')}
          </button>}
          </>}
        </div>
      </div>
      {atlas ? <>
        <div className={s.legend} style={portraitAtlas ? {top:dy-61,bottom:'auto'} : undefined}>{short('点击标记位置','Chạm để đánh dấu vị trí')}</div>
        {portraitAtlas && <nav className={s.quick} style={{top:dy+height*scale+24}} aria-label="Lối tắt nông trại">
          <button type="button" aria-label="Lối tắt đến vườn quả" onClick={()=>go('orchard')}><i className={s.preview} style={{backgroundPosition:'-192px -96px'}}/>{short('果园','Vườn quả')}</button>
          <button type="button" onClick={()=>go(plots.find(k=>plotView(g,k).ready) ?? plots.find(k=>plotView(g,k).count<9) ?? 'a')}>
            <i className={s.preview} style={{backgroundPosition:'-240px 0'}}/>{short('农田','Ruộng')}</button>
          <button type="button" onClick={()=>go(pens.find(k=>penView(g,k)?.ready) ?? pens.find(k=>!penView(g,k)?.fed) ?? 'coop')}>
            <i className={s.preview} style={{backgroundPosition:'-192px -48px'}}/>{short('动物','Vật nuôi')}</button>
        </nav>}
      </> : <>
        <div className={s.stick} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);joystick(e)}} onPointerMove={joystick}
          onLostPointerCapture={()=>{stick.current=zero;setKnob(zero)}}>
          <i style={{transform:'translate('+knob.x*28+'px,'+knob.y*28+'px)'}}/>
        </div>
        <nav className={s.dock} aria-label="Tương tác trong nông trại">
          {near ? <button type="button" onClick={()=>go(near)}>{near===target ? theft?.step===2?short('抓小偷','Bắt trộm'):short('调查','Điều tra') : stopLabel(near)} · E</button> :
            goal && dest ? <button type="button" aria-label="Bỏ đánh dấu" onClick={()=>setMark(undefined)}>
              {direction(hero,dest)} {stopLabel(goal)} · ✕
            </button> : <span className={s.hint}>{short('摇杆或 WASD 移动','Di chuyển bằng cần hoặc WASD')}</span>}
        </nav>
      </>}
      <button type="button" className={s.home} aria-label="Dẫn đường về nhà" onClick={home}>{read('回家','Về nhà',true)}</button>
    </div>
    {spot&&<FarmPanel key={spot+':'+entry.page} g={g} spot={spot} player={position.current} say={say} send={send}
      cell={entry.cell} page={entry.page} meet={meet} market={market} travel={(id,page)=>{dismiss();go(id,page)}} close={dismiss}/>}
  </dialog>;
}
