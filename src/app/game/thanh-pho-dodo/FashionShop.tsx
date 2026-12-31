'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { clock, money, word, type Game } from '../life/model';
import { spending } from '../life/payment';
import type { Phrase } from '../gameWords';
import { useReading } from './Reading';
import { calendar, fitsToday, seasonKey, seasons, type Seasons } from './seasons';
import { CatLook, Doll } from './Doll';
import { dollStyle } from './avatar';
import { HeroSprite } from '../life/Sprites';
import { Chibi } from './Chibi';
import {
  basics, boutiqueRank, brands, client, clients, collection, departments, editPrice, jobIndex, jobs, label,
  offers, patterns, price, prices, questions, quote, rack, ranks, restoreBoutique, runwayScore, runwayTheme,
  samples, sizes, sku, themes, weekend, weekOf, type Boutique as Store, type Look,
} from './boutique';
import s from './Boutique.module.css';

type Props={g:Game;send:(key:string)=>void;close:()=>void;quick:()=>void;back:()=>void;home:boolean;muted:boolean;say:(p:Phrase)=>void;fashionLesson?:()=>void};
const tabs={hall:'Trong tiệm',sale:'Tư vấn',style:'Phối đồ',closet:'Tủ đồ',sew:'Bàn may',stock:'Quản lý',show:'Sàn diễn'};
type Tab=keyof typeof tabs;
type Shop=Props & {
  b:Store;state:Seasons;go:(tab:Tab)=>void;act:(op:string,...args:number[])=>void;
  line:(pair:string)=>ReactNode;voice:(pair:string)=>ReactNode;
};

export default function FashionShop(props:Props){
  const {home,g,send,quick,close,back,say}=props;
  const [tab,setTab]=useState<Tab>(home?'closet':'hall');
  const [last,setLast]=useState<number>();
  const modal=useRef<HTMLDialogElement>(null);
  const area=useRef<HTMLElement>(null);
  const {t}=useReading();
  const state=seasons(g),b=state.boutique??restoreBoutique(undefined,g.day);
  const c=client(g,state);
  useEffect(()=>{modal.current?.showModal()},[]);
  useEffect(()=>{area.current?.scrollTo(0,0)},[tab,g.rev]);
  function line(pair:string){
    const [zh,vi]=pair.split('|');
    return t(zh,vi);
  }
  function voice(pair:string){
    return <button className={s.speech} onClick={()=>say(word(pair))}>{line(pair)}<span aria-hidden>♫</span></button>;
  }
  function act(op:string,...args:number[]){
    setLast(g.rev+1);
    send(seasonKey(g,'boutique',home?'home':'fashion',[op,...args].join('.')));
  }
  function go(id:Tab){setLast(undefined);setTab(id)}
  const shop={...props,b,state,line,voice,act,go};
  return <dialog ref={modal} className={s.shop} aria-label={home?'Tủ đồ cá nhân':'Tiệm thời trang'} onCancel={close}>
    <header><button onClick={back} aria-label="Quay lại">‹</button>
      <div><strong>{home?'Tủ đồ của Tiểu Tuyết':label(brands[b.brand])}</strong>
        <small>Ngày {g.day} · {clock(g.time)} · Có thể chi {money(spending(g))}</small></div>
      <span>{ranks[boutiqueRank(g,b)]}<small>Uy tín {b.reputation}/100</small></span>
      <button onClick={close} aria-label="Ra khỏi tiệm">×</button>
    </header>
    {!home&&<nav>{(Object.keys(tabs) as Tab[]).map(id=><button key={id} aria-pressed={id===tab} onClick={()=>go(id)}>{tabs[id]}</button>)}</nav>}
    <section ref={area}>
      {last===g.rev&&state.message&&<div role="status" className={s.notice}>{state.message}</div>}
      {tab==='hall'&&<Hall {...shop}/>}
      <div hidden={tab!=='sale'}>{c.slot===3||!fitsToday(g,30)?<div className={s.card}>
        <h3>{c.slot===3?'Đã phục vụ đủ ba lượt hôm nay':'Đã muộn, cần 30 phút để tư vấn'}</h3>
        <p>Ngày mai sẽ có khách mới. Bạn vẫn có thể thử đồ và lưu mẫu trưng bày.</p>
        <button onClick={()=>go('style')}>Phối đồ tự do</button></div>:!home&&<Sale key={g.day+'-'+c.slot} {...shop}/>}</div>
      {tab==='sale'&&!c.exchange&&c.slot<3&&fitsToday(g,30)&&
        <button className={s.quick} onClick={quick}>Chuyển sang ca đổi cỡ nhanh · dùng chung 3 lượt</button>}
      {(tab==='style'||tab==='closet'||tab==='show')&&<Studio key={tab} {...shop} mode={tab}/>}
      {tab==='sew'&&<Workshop {...shop}/>}
      {tab==='stock'&&<Management {...shop}/>}
    </section>
  </dialog>;
}

const stops:[Tab,string,number,number][]=[
  ['stock','Kho áo',16,47],['sale','Đón khách',46,43],['closet','Phòng thử',82,37],
  ['sew','Bàn may',14,79],['style','Phối đồ',86,81],
];
function Hall({g,b,go,state,line,voice,act,say,muted,fashionLesson}:Shop){
  const [pos,move]=useState([50,83,0]);
  const [walking,walk]=useState(false);
  const [wrong,miss]=useState(false);
  const [x,y,view]=pos;
  const distance=([id,,left]:typeof stops[number])=>Math.hypot(x-left,y-(id==='sew'||id==='style'?88:59));
  const nearest=stops.reduce((a,k)=>distance(k)<distance(a)?k:a);
  const c=client(g,state),j=jobIndex(g),event=jobs[j];
  useEffect(()=>{
    const timer=window.setTimeout(()=>walk(false),300);
    return ()=>window.clearTimeout(timer);
  },[pos]);
  function step(nx:number,ny:number){
    walk(true);
    move([Math.max(29,Math.min(71,nx)),Math.max(62,Math.min(91,ny)),nx>x?1:nx<x?3:ny<y?2:0]);
  }
  return <div className={s.split}>
    <div>
      <div className={s.room} tabIndex={0} role="group" aria-label="Di chuyển trong tiệm bằng phím mũi tên, E để tương tác"
        onClick={e=>{
          const r=e.currentTarget.getBoundingClientRect();
          step(100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height);
        }}
        onKeyDown={e=>{
          const key=e.key.toLowerCase();
          const dir=['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'].indexOf(key);
          if(dir!==-1){e.preventDefault();step(x+[-5,5,0,0][dir%4],y+[0,0,-5,5][dir%4])}
          if(key==='e')go(nearest[0]);
        }}>
        <div className={s.display}><Doll look={b.designs[0]??samples[2]} styleId={2}/></div>
        <div className={s.walker} style={{left:x+'%',top:y+'%'}}><HeroSprite game={g} row={[2,1,0,1][view]} left={view===3} walking={walking}/></div>
        {stops.map(([id,name,left,top])=><button key={id} style={{left:left+'%',top:top+'%'}} data-near={id===nearest[0]}
          onClick={e=>{e.stopPropagation();go(id)}}>{name}</button>)}
      </div>
      <small>Chạm vào quầy để mở hoặc chọn sàn tiệm, di chuyển bằng mũi tên rồi nhấn E.</small>
      <div className={s.row}>
        <button onClick={()=>go('show')}>{weekend(g.day)?'Thi cuối tuần':'Tập diễn'} · {line(themes[runwayTheme(g.day)])}</button>
        <button onClick={()=>go('style')}>Mùa {calendar(g.day).name} · {line(rack[0][collection(g.day)])}</button>
      </div>
      {fashionLesson&&<button className={s.quick} onClick={fashionLesson}>Luyện từ vựng · Ghé tiệm quần áo</button>}
    </div>
    <aside>
      <div className={s.card}>
        <small>{ranks[boutiqueRank(g,b)]} · Uy tín {b.reputation} · Đã phục vụ {c.slot}/3</small>
        {c.slot<3?<><div className={s.row}><Doll width={72} styleId={1+c.guest%3} look={c.prior?.look??basics}/>
          <div><h3>{line(clients[c.guest])}</h3>{c.exchange?'Đợi đổi cỡ':c.vip?'Khách VIP':c.prior?'Khách quen':'Khách mới'}</div></div>
          {voice(c.intro)}
          <button className={s.primary} onClick={()=>go('sale')}>{c.exchange?'Đổi cỡ cho khách':'Bắt đầu tư vấn'} · 30 phút</button>
        </>:<h3>Hẹn gặp khách mới ngày mai!</h3>}
      </div>
      <div className={s.card}><h3>Chuyện trong tiệm</h3>
        {b.jobDay===g.day?voice(event[3]):<>
          {voice(event[0])}
          {[(j+g.day+Math.floor(g.day/5))%2,1-(j+g.day+Math.floor(g.day/5))%2].map(i=><button key={i}
            disabled={!fitsToday(g,10)} onClick={()=>{if(!muted)say(word(event[i+1]));if(i)miss(true);else act('job',j,i)}}>{line(event[i+1])}</button>)}
          <small>{wrong?'Chưa hợp lý, thử cách khác nhé.':!fitsToday(g,10)?'Đã muộn.':'10 phút · +¥12 · +15 XP'}</small>
        </>}
      </div>
    </aside>
  </div>;
}

type OutfitProps={look:Look;set:(look:Look)=>void;shop:Shop;personal?:boolean};
function Rack({look,set,shop,personal}:OutfitProps){
  const [part,choose]=useState(0);
  const {line,b,home,say,muted}=shop;
  return <div>
    <div className={s.row}>{departments.map((dept,i)=><button key={dept} aria-pressed={i===part} onClick={()=>choose(i)}>{line(dept)}</button>)}</div>
    <div className={s.items}>{rack[part].map((item,i)=>{
      const owned=b.owned.includes(sku(part,i));
      if(home&&!owned)return null;
      const trial:Look=[...look];trial[part]=i;
      return <button key={item} aria-pressed={look[part]===i} onClick={()=>{set(trial);if(!muted)say(word(item))}}>
        {personal ? <span style={{width:48}}><Chibi styleId={dollStyle(shop.g)} look={trial} view={0} walking={false} still/></span>
          : <Doll look={trial} width={48}/>}
        <div>{line(item)}<small>{personal&&owned?'Đã có':personal&&!part&&i===7?'Giải sàn diễn':'¥'+prices[part][i]}{!personal&&!part?' · Kho '+b.stock[i]:''}</small></div>
      </button>;
    })}</div>
  </div>;
}
function Mirror({look,styleId=0,mood=0,children,personal}:{look:Look;styleId?:number;mood?:number;children?:ReactNode;personal?:boolean}){
  const [view,turn]=useState(0);
  return <div className={s.mirror}>
    <div className={s.turn}>
      <button aria-label="Xoay trái" onClick={()=>turn((view+3)%4)}>‹</button>
      {personal ? <span style={{width:'min(65%, 240px)'}}><Chibi styleId={styleId} look={look} view={view} walking={false}/></span>
        : <Doll look={look} styleId={styleId} mood={mood} view={view} width="min(55%, 210px)"/>}
      <button aria-label="Xoay phải" onClick={()=>turn((view+1)%4)}>›</button>
    </div>
    {children}
  </div>;
}

function Sale(shop:Shop){
  const {g,b,state,line,voice,act,say,muted}=shop;
  const c=client(g,state);
  const [look,dress]=useState<Look>(c.exchange?.look??basics);
  const [size,select]=useState(c.exchange?.size??0);
  const [offer,deal]=useState(0);
  const [step,stage]=useState(0);
  const panel=useRef<HTMLDivElement>(null);
  useEffect(()=>{panel.current?.closest('section')?.scrollTo(0,0)},[step]);
  const [asked,ask]=useState<number[]>([]);
  const [cash,input]=useState('');
  const [tried,check]=useState(false);
  const q=quote(c,look,size,offer,b);
  const complaint=q.deferred?'有点紧，能换大一号吗？|Hơi chật, đổi giúp mình lên một cỡ được không?':
    size!==c.size?'尺码不合适。|Cỡ này chưa vừa.':q.paid>c.budget?'太贵了！|Đắt quá!':
    q.issue?'这不是我想要的款式。|Đây chưa phải mẫu mình muốn.':'很合适，我就要这套！|Vừa lắm, mình lấy bộ này!';
  const order=<div className={s.order}>{look.map((id,i)=><div key={i}>{line(rack[i][id])}<b>¥{prices[i][id]}</b></div>)}</div>;
  return <div ref={panel} className={s.split} data-fitting={step===1}>
    <aside>
      <Mirror look={look} styleId={1+c.guest%3} mood={step&&tried?q.deferred||q.issue?2:1:0}>
        <h3>{line(clients[c.guest])} · {c.exchange?'Đổi hàng':c.vip?'VIP':c.prior?'Khách quen':'Khách mới'}</h3>
        <small>Lượt {c.slot+1}/3 · {c.prior?'Lần trước mặc '+sizes[c.prior.size]+' · Ngày '+c.prior.day:'30 phút'}</small>
      </Mirror>
      {!step&&voice(c.intro)}
      {step===1&&<div className={s.card}>
        <strong>{sizes[size]} · {c.exchange?'Đổi miễn phí':'¥'+q.paid+' / ¥'+c.budget}</strong>
        {tried&&voice(complaint)}
        {tried&&q.issue&&<p role="alert">{q.issue}</p>}
        {q.rush&&<small>Áo hết kho. Giao gấp sẽ trừ ¥18 tiền công.</small>}
        <details open><summary>Lời khách</summary>{asked.map(i=><div key={i}>{voice(c.answers[i])}</div>)}</details>
      </div>}
    </aside>
    <div className={s.card} key={step}>
      <small>Bước {step+1}/3 · {['Trò chuyện','Thử tại gương','Thu ngân'][step]}</small>
      {step===0&&<>
        <h3>Hỏi khách về bộ đồ</h3>
        {asked.map(i=><div key={i}><div className={s.question}>{voice(questions[i])}</div>{voice(c.answers[i])}</div>)}
        {questions.map((pair,i)=>asked.includes(i)?null:<button key={i} onClick={()=>{
          ask([...asked,i]);if(i===1&&!c.exchange)select(c.regular);if(!muted)say(word(c.answers[i]));
        }}>{line(pair)} →</button>)}
        <button className={s.primary} disabled={asked.length!==3} onClick={()=>stage(1)}>
          {asked.length===3?'Đến phòng thử →':'Còn '+(3-asked.length)+' câu hỏi'}</button>
      </>}
      {step===1&&<>
        {!c.exchange&&<Rack shop={shop} look={look} set={next=>{dress(next);check(false)}}/>}
        <h3>Chọn cỡ</h3>
        <div className={s.row}>{sizes.map((x,i)=><button key={x} aria-pressed={size===i} onClick={()=>{select(i);check(false)}}>{x}</button>)}</div>
        {!c.exchange&&<div className={s.row}>{offers.map((x,i)=><button key={x} aria-pressed={offer===i} onClick={()=>{deal(i);check(false)}}>{line(x)}</button>)}</div>}
        {tried&&<div className={s.mobile}>{voice(complaint)}</div>}
        {tried&&q.issue&&<p role="alert">{q.issue}</p>}
        {tried&&q.deferred&&<><p>Hơi chật. Nếu giao luôn, ngày mai khách sẽ quay lại đổi hàng và tiệm mất 8 uy tín.</p>
          <button onClick={()=>{select(size+1);check(false)}}>Đổi lên {sizes[size+1]}</button></>}
        <button className={s.primary} onClick={()=>{
          if(!tried||q.issue){check(true);if(!muted)say(word(complaint))}
          else {stage(2);input('')}
        }}>{!tried||q.issue?'Hỏi khách mặc có vừa không':q.deferred?'Vẫn giao và hẹn đổi ngày mai':'Đến quầy thanh toán →'}</button>
      </>}
      {step===2&&<>
        <h3>Phiếu {c.exchange?'đổi':'bán'} hàng · Cỡ {sizes[size]}</h3>
        {order}
        {c.exchange?<p>Đổi cỡ miễn phí · Uy tín +6</p>:<>
          <p>Giảm ¥{offer*10} · Tổng cộng <strong>¥{q.paid}</strong></p>
          {voice('给您'+q.cash+'元。|Mình gửi bạn ¥'+q.cash+'.')}
          <label>Trả lại khách bao nhiêu?
            <input value={cash} inputMode="numeric" maxLength={3} placeholder="¥" onChange={e=>input(e.target.value.replace(/\D/g,''))}/>
          </label>
          {cash&&Number(cash)!==q.due&&<small role="alert">Đếm lại tiền thừa · ¥{q.cash} − ¥{q.paid}</small>}
        </>}
        {q.deferred&&<small>Giao đồ chật · Ngày mai cần đổi cỡ · −8 uy tín</small>}
        <button className={s.primary} disabled={!c.exchange&&(!cash||Number(cash)!==q.due)}
          onClick={()=>act('sale',...look,size,offer,Number(cash))}>{c.exchange?'Xác nhận đổi cỡ':'Giao hàng và nhận tiền công'}</button>
        <button onClick={()=>stage(1)}>Quay lại phòng thử</button>
      </>}
    </div>
  </div>;
}

function Workshop({g,b,act,line,voice}:Shop){
  const [id,pick]=useState(0);
  const [pieces,cut]=useState([0,0,0]);
  const target=[id+1,3-id,2];
  const top=[0,4,5][id];
  const complete=pieces.every((n,i)=>n===target[i]);
  const why=b.taskDay===g.day?'Đã may một áo hôm nay':!fitsToday(g,15)?'Đã muộn':b.stock[top]>=12?'Kho đã đầy':'';
  return <div className={s.split}>
    <Mirror look={[top,1,1,0]}><h3>{line(patterns[id])} · Kho {b.stock[top]}/12</h3></Mirror>
    <div className={s.card}>
      <h3>May áo theo rập</h3>
      <div className={s.row}>{patterns.map((p,i)=><button key={p} aria-pressed={id===i} onClick={()=>{pick(i);cut([0,0,0])}}>{line(p)}</button>)}</div>
      {voice('衣身用'+target[0]+'米，袖子用'+target[1]+'米，准备两颗扣子。|Thân áo '+target[0]+' m, tay áo '+target[1]+' m, chuẩn bị hai cúc.')}
      {['Thân áo (m)','Tay áo (m)','Cúc áo'].map((x,i)=><div key={i} className={s.row}><strong>{x}</strong>
        {[1,2,3].map(n=><button key={n} aria-pressed={pieces[i]===n} onClick={()=>cut(pieces.map((v,k)=>k===i?n:v))}>{n}</button>)}</div>)}
      {!complete&&!pieces.includes(0)&&<p>Chưa khớp với rập, nghe lại lời Dì Hứa nhé.</p>}
      <button className={s.primary} disabled={!complete||!!why} onClick={()=>act('sew',id,...pieces)}>{why||'May và nhập kho · 15 phút'}</button>
    </div>
  </div>;
}

function Management({b,g,act,line}:Shop){
  const rank=boutiqueRank(g,b);
  return <div className={s.split}>
    <div className={s.card}>
      <h3>Kho áo · {fitsToday(g,5)?'5 phút mỗi lần nhập':'Đã muộn'}</h3>
      <small>Hết áo sẽ phải giao gấp, giảm ¥18 tiền công. Bàn may bổ sung miễn phí một áo mỗi ngày.</small>
      {rack[0].map((x,i)=><div key={x} className={s.stock}>
        <Doll look={[i,1,1,0]} width={40}/><span>{line(x)}<small>Còn {b.stock[i]}/12</small></span>
        <button disabled={b.stock[i]>=12||spending(g)<10*editPrice(i)||!fitsToday(g,5)} onClick={()=>act('stock',i)}>+1 · ¥{editPrice(i)}</button>
      </div>)}
    </div>
    <aside>
      <div className={s.card}>
        <h3>{ranks[rank]} · Uy tín {b.reputation}/100</h3>
        <p>{b.sold} lượt · Doanh thu ¥{b.takings} · Chi phí kho và trợ lý ¥{b.costs}</p>
        {rank<6&&<small>Mốc tiếp theo · {ranks[rank+1]} ở lượt {(rank+1)*3} hoặc nhiệm vụ {(rank+1)*5+5} nghề thời trang.</small>}
        <small>Uy tín từ 65 cộng ¥5 mỗi đơn. Chủ thương hiệu nhận thêm ¥10.</small>
        <button disabled={rank<4||b.helper||spending(g)<800} onClick={()=>act('staff')}>{b.helper?'Đã thuê trợ lý · +¥5/đơn':rank<4?'Lên Quản lý để thuê trợ lý':'Thuê trợ lý · ¥80 một lần · +¥5/đơn'}</button>
        {rank>=5?<div className={s.row}>{brands.map((x,i)=><button key={i} aria-pressed={b.brand===i} onClick={()=>act('brand',i)}>{line(x)}</button>)}</div>:<small>Mở đổi tên tiệm ở bậc Nhà thiết kế.</small>}
      </div>
      <div className={s.card}>
        <h3>12 lượt gần nhất</h3>
        {!b.history.length&&<p>Đón khách đầu tiên ở quầy tư vấn.</p>}
        {b.history.map((r,i)=><div key={i} className={s.stock}>
          <Doll look={r.look} width={50} styleId={1+r.guest%3}/><div>{line(clients[r.guest])} · {sizes[r.size]}
          <small>Ngày {r.day} · {r.paid?'¥'+r.paid+' · Trả ¥'+r.change:'Đổi cỡ'}{r.exchange?' · Hẹn đổi':''}</small></div>
          <b>+¥{r.profit}</b>
        </div>)}
      </div>
    </aside>
  </div>;
}

const pitches=[
  '这套衣服很适合面试。|Bộ này hợp đi phỏng vấn.',
  '穿着它去上学又轻松又方便。|Mặc đi học nhẹ nhàng, tiện lợi.',
  '这条裙子很适合约会。|Chiếc váy này hợp đi hẹn hò.',
  '穿红色过年很喜庆。|Mặc đỏ đón Tết thật vui tươi.',
  '下雨天穿这双靴子去旅行吧。|Đi du lịch ngày mưa hãy mang đôi bốt này.',
  '冬天散步要戴围巾。|Đi dạo mùa đông cần quàng khăn.',
  '这套礼服适合参加晚会。|Bộ lễ phục này hợp dự tiệc tối.',
  '穿这条裙子去参加婚礼吧。|Hãy mặc váy này đi dự đám cưới.',
  '红色和绿色很适合圣诞派对。|Đỏ và xanh lá rất hợp cho tiệc Giáng sinh.',
];
function Catwalk({look,score,again,theme,pitch}:{
  look:Look;score:number[];again:()=>void;theme:ReactNode;pitch:ReactNode;
}){
  const [turn,pose]=useState(0);
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){pose(5);return}
    const timers=[2100,2500,3000,3500,4000].map((ms,i)=>window.setTimeout(()=>pose(i+1),ms));
    return ()=>timers.forEach(window.clearTimeout);
  },[]);
  const total=score.reduce((sum,n)=>sum+n,0);
  return <div className={s.split}>
    <div className={s.runway}><div><Doll look={look} mood={1} walking={!turn} view={[0,0,1,2,3,0][turn]}/></div></div>
    <div className={s.card}>
      <h3>{theme} · {total}/100</h3>
      {pitch}
      <div className={s.order}>{['Áo','Quần hoặc váy','Giày theo thời tiết','Phụ kiện','Tiếng Trung'].map((item,i)=>
        <div key={item}>{item}<b>{score[i]}/{[30,20,15,15,20][i]}</b></div>)}</div>
      <button className={s.primary} onClick={again}>Quay lại phòng phối đồ</button>
    </div>
  </div>;
}
function Studio({mode,...shop}:Shop & {mode:'style'|'closet'|'show'}){
  const {g,b,act,line,home,say,muted}=shop;
  const personal=mode==='closet',show=mode==='show';
  const [look,dress]=useState<Look>(personal?b.wearing??basics:b.designs[0]??basics);
  const [answer,choose]=useState(-1);
  const [score,result]=useState<number[]>();
  const theme=runwayTheme(g.day);
  const weather=g.weather===1?4:collection(g.day);
  const missing=look.map((id,i)=>b.owned.includes(sku(i,id))?-1:i).filter(i=>i>=0);
  const taken=weekOf(g.day)===b.showWeek;
  const live=weekend(g.day)&&!taken;
  const options=[theme,(theme+2)%themes.length,(theme+5)%themes.length].sort((a,b)=>a-b);
  const panel=useRef<HTMLDivElement>(null);
  useEffect(()=>{panel.current?.closest('section')?.scrollTo(0,0)},[score]);
  if(score)return <div ref={panel}><Catwalk look={look} score={score} again={()=>result(undefined)}
    theme={line(themes[theme])} pitch={shop.voice(pitches[answer])}/></div>;
  return <div ref={panel} className={s.split} data-fitting>
    <aside>
      <Mirror look={look} personal={personal} styleId={personal ? dollStyle(g) : 0}><h3>{show?line(themes[theme]):personal?'Tiểu Tuyết':'Mẫu trưng bày'} · ¥{price(look)}</h3></Mirror>
      {show&&<div className={s.card}>
        <strong>{live?'Thi chính thức · Một lần trong tuần':taken?'Tuần này đạt '+b.score+'/100':'Tập miễn phí · Thi ngày '+(weekOf(g.day)*7-1)+' và '+weekOf(g.day)*7}</strong>
        <p>Phối theo chủ đề. Chọn giày cho {g.weather===1?'ngày mưa':'mùa '+calendar(g.day).name} và giới thiệu bằng tiếng Trung.</p>
        <details><summary>Gợi ý của Dì Hứa</summary>
          {samples[theme].map((id,i)=><div key={i}>{line(rack[i][i===2?samples[weather][2]:id])}</div>)}
        </details>
        <small>Từ 85 điểm khi thi sẽ nhận áo hoa mai.</small>
      </div>}
      {!personal&&<div className={s.card}>
        <h3>Bộ sưu tập · {b.designs.length}/4</h3>
        <div className={s.row}>{b.designs.map((outfit,i)=><button key={outfit.join()} onClick={()=>{dress(outfit);result(undefined)}}>
          <Doll look={outfit} width={52}/>{i?'Mẫu '+(i+1):'Đang bày'}</button>)}</div>
        {!show&&<button onClick={()=>act('design',...look)}>Trưng bày · Giữ 4 mẫu mới nhất</button>}
      </div>}
      {personal&&<div className={s.card}>
        <h3>Phụ kiện cho Mướp</h3><div className={s.row}>{['Tháo','Nơ đỏ','Vòng cổ'].map((name,i)=>
          home&&!b.petOwned.includes(i)?null:<button key={i} aria-pressed={b.pet===i} disabled={!b.petOwned.includes(i)&&spending(g)<80}
          onClick={()=>act('pet',i)}><CatLook item={i} width={52}/>{name}{!b.petOwned.includes(i)&&' · ¥8'}</button>)}</div>
      </div>}
    </aside>
    <div className={s.card}>
      <h3>{personal?home?'Đồ đã sở hữu':'Thử và mua cho mình':show?'Chuẩn bị lên sàn':'Tạo một bộ mới'}</h3>
      <Rack look={look} set={next=>{dress(next);result(undefined)}} shop={shop} personal={personal}/>
      {personal&&<>
        {missing.map(i=>i===0&&look[i]===7?<p key={i}>Áo hoa mai là phần thưởng sàn diễn.</p>:
          <button key={i} disabled={spending(g)<10*prices[i][look[i]]} onClick={()=>act('buy',i,look[i])}>Mua {line(rack[i][look[i]])} · ¥{prices[i][look[i]]}</button>)}
        <button className={s.primary} disabled={!!missing.length} onClick={()=>act('wear',...look)}>Mặc bộ này ra phố</button>
        {b.wearing&&<button onClick={()=>{act('reset');dress(basics)}}>Mặc lại đồ ban đầu</button>}
      </>}
      {show&&<>
        <h3>Lời giới thiệu</h3>
        {options.map(i=><button key={i} aria-pressed={answer===i} onClick={()=>{choose(i);result(undefined);if(!muted)say(word(pitches[i]))}}>{line(pitches[i])}</button>)}
        <button className={s.primary} disabled={answer<0||live&&!fitsToday(g,30)} onClick={()=>{
          result(runwayScore(g,look,answer));if(live)act('show',...look,answer);
        }}>{live?!fitsToday(g,30)?'Đã muộn':'Thi chính thức · 30 phút':'Diễn thử và xem điểm'}</button>
      </>}
    </div>
  </div>;
}
