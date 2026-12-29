'use client';

import { useEffect, useRef, useState } from 'react';
import { clock, money, word, type Game } from '../life/model';
import type { Phrase } from '../gameWords';
import { spending } from '../life/payment';
import { total } from '../life/wallet';
import { friendship } from './cityLife';
import { residentByKey, spritePosition } from './residents';
import { calendar, festivals, fishing, fishNames, fitsToday, fishWords, incident, jobIds, localSite, locals, places,
  seasonKey, seasons, shops, sizes, stockNames, ticket, type Gig } from './seasons';
import { farmCare } from './farm';
import type { WorldTab } from './OpenCityPanel';
import { ideas } from './today';
import { festivalPuzzle, festivalSolved, lights } from './festival';
import s from './SeasonBoard.module.css';

export type SeasonPage='today'|'journal'|'friends'|'bag'|'lake'|'home'|'case'|'festival'|Gig;
type Props={
  g:Game; page:SeasonPage; change:(p:SeasonPage)=>void; near:(site:string)=>boolean;
  travel:(site:string,p:SeasonPage)=>void; farm:()=>void; close:()=>void; send:(key:string)=>void;
  muted:boolean; say:(p:Phrase)=>void; sleep:()=>void; world:(tab:WorldTab)=>void;
};
export function Pixel({id}:{id:number}){
  return <i className={s.item} aria-hidden style={{backgroundPosition:(id%4)*100/3+'% '+Math.floor(id/4)*25+'%'}}/>;
}
function Face({id}:{id:string}){
  return <i className={s.avatar} aria-hidden style={{backgroundPosition:spritePosition(residentByKey.get(id)!.tile)}}/>;
}
const Neighbor=({index}:{index:number})=><Face id={locals[index].id}/>;
function Request({line,g,say,muted}:Pick<Props,'g'|'say'|'muted'> & {line:Phrase}){
  const [hint,setHint]=useState(false);
  const support=seasons(g).assisted;
  const speaker=useRef({say,muted,line});
  speaker.current={say,muted,line};
  useEffect(()=>{
    const timer=window.setTimeout(()=>{const r=speaker.current;if(!r.muted && !document.hidden)r.say(r.line)},220);
    return ()=>window.clearTimeout(timer);
  },[line.text]);
  return <div className={s.request}>
    <button type="button" onClick={()=>say(line)}><b>♫</b> <strong lang="zh-CN">{support||hint||muted ? line.text : 'Nghe lại lời khách'}</strong></button>
    {(hint||support) && <small>{line.pinyin}</small>}
    {hint && <p>{line.vi}</p>}
    <button type="button" onClick={()=>setHint(!hint)}>{hint?'Ẩn nghĩa':'Xem nghĩa tiếng Việt'}</button>
  </div>;
}
function Counter({job,...p}:Props & {job:Gig}){
  const {g,send}=p;
  const order=ticket(g,job);
  const [chosen,setChosen]=useState(job==='fashion'?[-1,-1]:[0,0,0,0]);
  const [attempt,setAttempt]=useState(false);
  const full=order.round>=3;
  const ready=job==='fashion'?chosen.every(n=>n>=0):chosen.some(n=>n>0);
  function put(i:number,n:number) {
    setChosen(prev=>prev.map((value,j)=>i===j?n:value));
  }
  if(full)return <p className={s.note}>Hôm nay đã xong 3 đơn ở đây. Bạn có thể nhận việc tại tiệm khác ngay.</p>;
  if(g.time>1409)return <p>Muộn rồi, hãy về nhà nghỉ trước khi nhận thêm đơn.</p>;
  return <>
    <div className={s.row}><Neighbor index={order.slot}/><div><b>{places[job]} · Đơn {order.round+1}/3</b><small>30 phút · +¥{order.price} · +35 XP</small></div></div>
    <Request {...p} line={order.line}/>
    {job==='fashion' ? <>
      <p>Chọn áo thay thế. Giữ màu và đổi đúng một cỡ.</p>
      <div className={s.shelf}>{sizes.map((size,i)=><button key={size} aria-pressed={chosen[0]===i} onClick={()=>put(0,i)}>
        <Pixel id={8+i}/>{stockNames[8+i]}</button>)}</div>
      <div className={s.shelf}>{sizes.map((size,i)=><button key={size} aria-pressed={chosen[1]===i} onClick={()=>put(1,i)}>{size}</button>)}</div>
    </> : <>
      {job==='cafe' && <div className={s.mix}>
        <span className={s.cup} aria-label="Cốc pha chế">
          {chosen.map((count,i)=>count>0 && <i key={i} style={{height:count*16+'%',background:['#804124','#6d9745','#fff9d9','#8bdaf5'][i]}}/>)}
        </span>
        <small>Chọn một loại nước nền, thêm sữa và đá. 少冰 là một phần đá, 正常冰 là hai phần.</small>
      </div>}
      {job==='market' && <p>Nhặt hàng trên kệ. Bấm vào món đã lấy để bớt một.</p>}
      <div className={s.shelf}>{chosen.map((count,i)=>{
        const id=order.slot*4+i;
        return <button key={i} disabled={count===(job==='market'?3:i<2?1:2)} onClick={()=>put(i,count+1)}><Pixel id={id}/>{stockNames[id]}</button>;
      })}</div>
      <div className={s.basket}>{!ready && (job==='market'?'Giỏ đang trống':'Cốc đang trống')}
        {chosen.map((count,i)=>count>0 && <button key={i} onClick={()=>put(i,count-1)}>− {stockNames[order.slot*4+i]} × {count}</button>)}
      </div>
    </>}
    {attempt && <small>Đơn chưa đúng. Bạn có thể sửa từng món rồi giao lại.</small>}
    <button className={s.main} disabled={!ready} onClick={()=>{
      setAttempt(true);send(seasonKey(g,'work',job,chosen.join(',')));
    }}>{job==='cafe'?'Mời khách uống':job==='market'?'Giao giỏ hàng':'Đưa khách thử áo'}</button>
  </>;
}
function Lake({g,send,change}:Props){
  const f=fishing(g);
  const [cast,setCast]=useState(false);
  const [miss,setMiss]=useState(false);
  const bar=useRef<HTMLDivElement>(null);
  const marker=useRef<HTMLElement>(null);
  const [slow,setSlow]=useState(false);
  function reel(){
    const track=bar.current!.getBoundingClientRect();
    const position=Math.round(100*(marker.current!.getBoundingClientRect().left-track.left)/track.width);
    if(Math.abs(position-f.center)>f.tolerance){setCast(false);setMiss(true);return}
    send(seasonKey(g,'catch','park',position));
  }
  return <>
    <div className={s.pond}><span className={s.ripple}/><Pixel id={12+f.type}/><b>{f.rare?'Nước động':'Nước lặng'} · {f.count}/4</b></div>
    {f.count===4?<p>Đã hết lượt hôm nay. Mang cá tặng bạn hoặc bán tại siêu thị.</p>:
      !fitsToday(g,15)?<p>Khuya rồi, cá đã ngủ. Mai quay lại nhé.</p>:<>
      <p>Kéo cần khi vạch trắng chạm vùng xanh lá. Mỗi lần câu thành công tốn 15 phút.</p>
      <div ref={bar} className={s.track}>
        <i style={{left:(f.center-f.tolerance)+'%',width:2*f.tolerance+'%'}}/>
        <b ref={marker} data-cast={cast} style={{animationDuration:slow?'3.6s':'1.55s'}}/>
      </div>
      <button className={s.main} onClick={()=>cast?reel():(setMiss(false),setCast(true))}>{cast?'Kéo cần!':miss?'Cá tuột rồi · Thả lại':'Thả câu'}</button>
      <label><input type="checkbox" checked={slow} onChange={e=>setSlow(e.target.checked)}/> Tốc độ chậm</label>
    </>}
    <button onClick={()=>change('bag')}>Xem giỏ cá và bộ sưu tập</button>
  </>;
}
function FestivalGame({g,say,send,muted}:Props){
  const p=festivalPuzzle(g.day);
  const [input,setInput]=useState('');
  const [hint,setHint]=useState(false);
  const [failed,setFailed]=useState(false);
  const limit=p.kind==='fire'?12:p.kind==='moon'?4:3;
  const colors=['Hồng','Xanh','Vàng','Tím'];
  const labels=p.kind==='flowers'?colors:p.kind==='fish'?['1 kg','2 kg','3 kg']:
    p.kind==='moon'?p.tiles:['1','2','3','4'];
  const add=(next:string)=>{setInput(next);setFailed(false)};
  const bulbs=p.kind==='fire'?lights(p.start,input):0;
  const solved=festivalSolved(p,input);
  return <div className={s.puzzle}>
    <b>{p.kind==='flowers'?'Giỏ hoa của bà Lâm':p.kind==='fish'?'Bàn cân của Tiểu Mẫn':
      p.kind==='moon'?'Ghép câu dưới trăng':'Dãy đèn bên hồ'}</b>
    <p>{p.vi}</p>
    {p.kind==='fire' && <small>Còn {limit-input.length} lượt chạm · Có thể thử lại</small>}
    {p.kind==='moon' && <small>Chạm các mảnh theo thứ tự để ghép câu tiếng Trung.</small>}
    <button onClick={()=>say(word(p.zh+'|'+p.vi))}>♫ {p.kind==='moon' && !hint && !muted?'Nghe câu mẫu':p.zh}</button>
    {p.kind==='flowers' && <button aria-pressed={hint} onClick={()=>setHint(!hint)}>
      {hint?Array.from(p.recipe,n=>colors[+n]).join(' → '):'Gợi ý màu sắc'}</button>}
    {p.kind==='moon' && !muted && <button onClick={()=>setHint(!hint)}>{hint?'Ẩn câu mẫu':'Xem câu mẫu'}</button>}
    <div className={s.shelf}>{labels.map((label,i)=>{
      const lit=!!(bulbs & (1<<i));
      return <button key={i} disabled={input.length>=limit || (p.kind==='moon' && input.includes(String(i)))}
        aria-pressed={p.kind==='fire'?lit:undefined} onClick={()=>add(input+i)}>
        {p.kind==='flowers' && <i className={s.bloom} style={{backgroundPosition:i*100/3+'% 100%'}}/>}
        {p.kind==='fish' && <Pixel id={12+i}/>}
        {p.kind==='fire'?<><span style={{filter:lit?'none':'grayscale(1)'}}><Pixel id={16}/></span>{label} · {lit?'Sáng':'Tắt'}</>:label}
      </button>;
    })}</div>
    <div className={s.basket} role="status">
      {p.kind==='fire'?'Đã bật '+labels.filter((_,i)=>bulbs&(1<<i)).length+'/4 đèn':
        Array.from(input,n=>labels[+n]).join(p.kind==='moon'?'':' · ') || 'Chọn từ hàng trên'}
      {p.kind==='fish' && input && ' = '+Array.from(input,n=>+n+1).reduce((a,b)=>a+b,0)+' kg'}
    </div>
    <div className={s.grid}><button disabled={!input} onClick={()=>add(input.slice(0,-1))}>Lùi một bước</button>
      <button disabled={!input} onClick={()=>add('')}>Làm lại</button></div>
    {failed && <small role="alert">Chưa đúng rồi. Bạn có thể sửa lại miễn phí.</small>}
    {p.kind==='fire' && input.length===limit && !solved && <small role="alert">Đã hết 12 lượt chạm. Lùi một bước hoặc làm lại nhé.</small>}
    <button className={s.main} disabled={p.kind==='fire'?!solved:input.length!==limit}
      onClick={()=>solved?send(seasonKey(g,'festival','plaza',input)):setFailed(true)}>
      {p.kind==='fire' && !solved?'Thắp đủ bốn đèn':'Kiểm tra và nhận thưởng'}</button>
  </div>;
}

export default function SeasonBoard(props:Props){
  const {g,page,change,near,travel,farm,close,send,say,sleep,world}=props;
  const modal=useRef<HTMLDialogElement>(null);
  const previous=useRef({page,rev:g.rev});
  const [notice,setNotice]=useState<SeasonPage>();
  const [copy,setCopy]=useState('');
  const [confirm,setConfirm]=useState(false);
  const [wrong,setWrong]=useState('');
  const state=seasons(g),cal=calendar(g.day),event=incident(g);
  const site=event.sites[state.story];
  const work=jobIds.find(job=>page===job);
  const medal=state.medals[cal.index]===g.day;
  const ready=state.story>=3 && state.catches>0;
  const guide=(at:string,p:SeasonPage)=>near(at)?change(p):travel(at,p);
  const doIt=(verb:string,at:string,v:string|number)=>send(seasonKey(g,verb,at,v));
  const count=state.album.filter(n=>n>0).length;
  useEffect(()=>{modal.current?.showModal()},[]);
  useEffect(()=>{
    const fresh=previous.current.page===page && previous.current.rev!==g.rev;
    previous.current={page,rev:g.rev};
    setNotice(fresh?page:undefined);
    if(fresh){
      const timer=window.setTimeout(()=>setNotice(undefined),5000);
      return ()=>window.clearTimeout(timer);
    }
  },[g.rev,page]);
  useEffect(()=>{modal.current?.scrollTo(0,0);setConfirm(false);setWrong('')},[page]);
  async function share(){
    const url=location.origin+'/game/thanh-pho-dodo#bon-mua';
    const text='Mình đã tìm được '+count+'/4 loài cá ở DoDo. Cùng thử một ngày ở phố Bốn mùa nhé!';
    try{
      if(navigator.share){await navigator.share({title:'DoDo · Bốn mùa',text,url});setCopy('')}
      else {await navigator.clipboard.writeText(text+' '+url);setCopy('Đã sao chép lời mời.')}
    }catch(error){setCopy((error as Error).name==='AbortError'?'':url)}
  }
  const eventPage=page==='journal'||page==='case';
  const entries:[SeasonPage,string][]=[['today','Hôm nay'],['journal','Chuyện phố'],['friends','Bạn bè'],['bag','Giỏ đồ']];
  const care=farmCare(g);
  return <dialog ref={modal} className={s.panel} onCancel={close} aria-label="Hôm nay ở phố DoDo" data-season={cal.index}>
    <header><i aria-hidden className={s.emblem} style={{backgroundPosition:cal.index*100/3+'% 0%'}}/><div><small>NGÀY {g.day} · {clock(g.time)} · {money(total(g.wallet))}</small>
      <h2>Mùa {cal.name} · {cal.date}/28</h2></div>
      <button onClick={close} aria-label="Đóng bảng Hôm nay">×</button></header>
    <nav>{entries.map(([id,label])=><button key={id} aria-pressed={id===page || id==='journal' && eventPage} onClick={()=>change(id)}>{label}</button>)}</nav>
    <section>
      {notice===page && state.message && <div className={s.notice} role="status" key={g.rev}>{state.message}</div>}
      {page==='today' && <>
        <h3>Gợi ý cho hôm nay</h3>
        {ideas(g).map(idea=><button className={s.letter} key={idea.id} onClick={()=>
          idea.world?world(idea.world):!idea.page?farm():idea.at?guide(idea.at,idea.page):change(idea.page)}>
          {idea.face?<Face id={idea.face}/>:<Pixel id={idea.icon??0}/>}
          <span><strong>{idea.title}</strong><small>{idea.note}</small></span>
          <b aria-hidden>→</b>
        </button>)}
        <details className={s.all}>
          <summary>Tất cả việc trong phố</summary>
          <div className={s.grid}>{jobIds.map((job,i)=><button key={job} onClick={()=>guide(job,job)}>
            <Pixel id={[0,4,8][i]}/><span>{places[job]}<small>{state.shifts[i]}/3 đơn · Bậc {ticket(g,job).level+1}</small></span>
          </button>)}
          <button onClick={farm}><Pixel id={7}/><span>Nông trại<small>{g.dodoWorld?.farm?.theft?'Có trộm!':care.urgent?'Cần cứu ngay':'Trồng cây, nuôi cá'}</small></span></button>
          <button onClick={()=>guide('park','lake')}><Pixel id={12}/><span>Câu cá<small>{state.catches}/4 hôm nay</small></span></button>
          <button onClick={()=>guide('home','home')}><Pixel id={18}/><span>Nhà số 18<small>Trang trí · Nghỉ</small></span></button>
          <button onClick={()=>cal.festival && !medal && ready?guide('plaza','festival'):change('festival')}>
            <Pixel id={16}/><span>{festivals[cal.index]}<small>{medal?'Đã nhận huy hiệu':cal.festival?'Hôm nay ở quảng trường':'Còn '+(7-cal.date%7)+' ngày đến hội'}</small></span>
          </button>
          <button onClick={()=>world('square')}><Pixel id={17}/><span>Phố tự do<small>Ba chuyến giúp phố · Bưu thiếp</small></span></button></div>
          <small>Làm việc nào trước cũng được. Thời gian và tiền dùng chung với Hành trình 50 cấp.</small>
        </details>
      </>}
      {work && (near(work)?<Counter {...props} job={work} key={work+state.shifts[jobIds.indexOf(work)]}/>:<button onClick={()=>travel(work,work)}>Đi tới {places[work]}</button>)}
      {page==='lake' && (near('park')?<Lake key={state.catches} {...props}/>:<button onClick={()=>travel('park','lake')}>Ra hồ câu</button>)}
      {eventPage && <>
        <h3>{event.title}</h3>
        {event.clues.map((line,i)=>state.story>i && <div key={line}><b>Dấu vết {i+1} · {places[event.sites[i]]}</b>
          <Request {...props} line={word(line)}/></div>)}
        {state.story===0 && <p>{locals.find(p=>p.id===event.person)?.name} nhờ bạn ghé {places[site].toLowerCase()} tìm dấu vết đầu tiên trước khi sang ngày mới.</p>}
        {state.story<3 && !near(site) && (state.story===0?<button className={s.main} onClick={()=>travel(site,'case')}>Tới {places[site]}</button>:<>
          <p>Nghe manh mối gần nhất. Bạn muốn đến đâu?</p>
          <div className={s.grid}>{[site,'station','books','park','market'].filter((v,i,a)=>a.indexOf(v)===i).slice(0,3).sort().map(at=>
            <button key={at} onClick={()=>at===site?travel(site,'case'):setWrong('Chưa đúng địa điểm. Nghe lại hoặc xem nghĩa nhé.')}>{places[at]}</button>)}</div>
          {wrong && <p role="alert">{wrong}</p>}
        </>)}
        {state.story<3 && near(site) && !fitsToday(g,state.story<2?10:15) && <p role="status">Khuya quá rồi, không kịp làm tiếp trong hôm nay. Hãy về nhà nghỉ.</p>}
        {state.story<2 && near(site) && <button className={s.main} disabled={!fitsToday(g,10)} onClick={()=>doIt('case',site,'look')}>Tìm dấu vết tại {places[site]}</button>}
        {state.story===2 && near(site) && <>
          <p>{event.end}</p>
          <button disabled={!fitsToday(g,15)} onClick={()=>doIt('case',site,'pay')}>{event.paid} · +¥65</button>
          <button disabled={!fitsToday(g,15)} onClick={()=>doIt('case',site,'help')}>{event.friend} · +15 thân thiết</button>
        </>}
        {state.story>=3 && <p className={s.note}>✓ {event.end} Bạn đã chọn “{state.story===4?event.friend:event.paid}”. Hẹn ngày mai!</p>}
        <small>Đã khám phá {state.finales.filter(Boolean).length}/6 câu chuyện. Lựa chọn của bạn được lưu trong quan hệ với cư dân.</small>
      </>}
      {page==='friends' && <>
        <p>Tìm bạn theo giờ, mang cá họ thích đến tặng. Quà sinh nhật được gấp ba điểm.</p>
        {locals.map((person,i)=>{
          const at=localSite(g,i);
          const bond=friendship(g,person.id);
          const today=state.gifts[i]===g.day;
          const gift=state.bag[person.wish]>0;
          const late=!fitsToday(g,gift?10:15);
          return <article key={person.id}>
            <div className={s.row}><Neighbor index={i}/><div><b>{person.name} · {bond.title} ♥ {bond.points}</b>
            <small>{places[at]} · {cal.yearDay===person.birthday?'Sinh nhật hôm nay!':'Sinh nhật ngày '+calendar(person.birthday).date+' mùa '+calendar(person.birthday).name}</small></div></div>
            <button className={s.voice} onClick={()=>say(word(person.text))}>♫ {word(person.text).text} · {fishNames[person.wish]}</button>
            <small>{state.gifts[i]?'Vẫn nhớ món quà ngày '+state.gifts[i]+' của bạn. ':''}{person.sites.map((key,j)=>['Sáng sớm','08h','12h','17h'][j]+' · '+places[key]).join(' → ')}</small>
            <button disabled={today||late} onClick={()=>!gift?guide('park','lake'):near(at)?doIt('gift',at,i):travel(at,'friends')}>
              {today?'Đã tặng hôm nay':late?'Khuya rồi · Mai gặp nhé':!gift?'Đi câu cá':near(at)?'Tặng '+fishNames[person.wish]:'Tìm '+person.name}</button>
          </article>;
        })}
      </>}
      {page==='bag' && <>
        <h3>Sổ cá · {count}/4 loài</h3>
        <div className={s.grid}>{fishNames.map((name,i)=><button key={name} onClick={()=>say(word(fishWords[i]+'|'+name))}>
          <Pixel id={12+i}/><span>{name} × {state.bag[i]}<small>{fishWords[i]} · Từng câu {state.album[i]}</small></span>
        </button>)}</div>
        {state.bag.some(Boolean) && (near('market') ? fishNames.map((name,i)=>state.bag[i]>0 &&
          <button key={name} disabled={!fitsToday(g,5)} onClick={()=>doIt('sell','market',i)}>{fitsToday(g,5)?'Bán 1 '+name.toLowerCase()+' · ¥'+(15+i*5):'Khuya rồi · Mai bán '+name.toLowerCase()}</button>):
          <button onClick={()=>travel('market','bag')}>Bán cá tại siêu thị →</button>)}
        <button onClick={()=>guide('park','lake')}>Ra bờ hồ câu cá</button>
        <button onClick={()=>guide('home','home')}>Đồ trang trí và xe đạp</button>
        <button className={s.main} onClick={share}>Chia sẻ bộ sưu tập · Mời bạn chơi</button>
        {copy && (copy.startsWith('http')?<label>Chọn và sao chép đường dẫn mời bạn
          <input style={{display:'block',width:'100%',fontSize:16}} readOnly value={copy} onFocus={e=>e.currentTarget.select()}/>
        </label>:<small role="status">{copy}</small>)}
      </>}
      {page==='home' && near('home') && <>
        <h3>Góc nhỏ của Tiểu Tuyết</h3>
        <small>Được chi {money(spending(g))} sau khi giữ tiền dự phòng. Đồ đã mua có thể đặt trong nhà hoặc cất đi.</small>
        {shops.map((item,i)=>{
          const owned=state.decor[i];
          return <div className={s.row} key={item.name}><Pixel id={16+i}/><span>{item.name}
            <small>{!owned?'¥'+item.price:i===3?state.bike?'Đang đi xe · Nhanh hơn 45%':'Đã cất xe':['','Phòng khách','Phòng ngủ','Trong kho'][owned]}</small></span>
            <button disabled={!owned&&spending(g)<item.price*10} onClick={()=>doIt(owned?'move':'buy','home',i)}>
              {!owned?'Mua':i===3?state.bike?'Cất xe':'Đi xe':'Đổi chỗ'}</button></div>;
        })}
        <button aria-pressed={state.assisted} onClick={()=>doIt('assist','home',state.assisted?'off':'on')}>
          {state.assisted?'Có Pinyin · Đổi sang luyện nghe':'Luyện nghe · Bật lại Pinyin'}</button>
        {confirm && <p role="alert">Sang ngày mới sẽ khép lại chuyện hôm nay. {care.urgent>0?'Cảnh báo! Có cây hoặc vật nuôi sẽ mất nếu không được chăm.':''}</p>}
        <button className={s.main} onClick={()=>confirm?sleep():setConfirm(true)}>{confirm?'Xác nhận về nhà ngủ':'Nghỉ đến sáng mai'}</button>
      </>}
      {page==='festival' && <>
        <h3>{festivals[cal.index]}</h3>
        {cal.festival && ready ? <small>✓ Chuyện phố · ✓ Câu cá · ¥100 và 90 XP</small> : <>
          <p>Ngày 7, 14, 21 và 28 trong mùa, khép lại chuyện phố và câu cá trong ngày. Vượt thử thách ở quảng trường để nhận huy hiệu, ¥100 và 90 XP.</p>
          <p>{state.story>=3?'✓':'○'} Chuyện phố · {state.catches?'✓':'○'} Câu cá</p>
        </>}
        {medal && <b>Đã nhận thưởng hôm nay. Hẹn gặp lại ở kỳ hội tới!</b>}
        {cal.festival && ready && !medal && (g.time>1409?<p>Đã quá muộn để dự hội. Hãy về nhà nghỉ.</p>:
          near('plaza')?<FestivalGame key={g.day} {...props}/>:<button className={s.main} onClick={()=>travel('plaza','festival')}>Tới quảng trường</button>)}
        {festivals.map((title,i)=><div className={s.row} key={title}><Pixel id={[17,12,16,0][i]}/>{title} · {state.medals[i]?'Đã nhận ✓':'Chưa có'}</div>)}
      </>}
      {g.time>=1410 && page!=='home' && <button onClick={()=>guide('home','home')}>Đã khuya · Về nhà nghỉ</button>}
    </section>
  </dialog>;
}
