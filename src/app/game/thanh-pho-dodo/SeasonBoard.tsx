'use client';

import Image from 'next/image';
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
import { useReading } from './Reading';
import { Mannequin, Scanner } from './ShopGames';
import { ideas } from './today';
import Boutique from './FashionShop';
import { client, weekend } from './boutique';
import { challenge, dailyId, due, errand, memory, sequels, waiting } from './letters';
import { festivalPuzzle, festivalSolved, lights } from './festival';
import s from './SeasonBoard.module.css';

const siteZh:Record<string,string> = {cafe:'咖啡店',market:'超市',fashion:'服装店',home:'十八号',park:'公园',
  florist:'花店',books:'书店',bakery:'面包店',station:'车站',tea:'茶馆',plaza:'广场'};
const eventsZh = ['湖边的钱包','模糊的明信片','红围巾','奇怪的铃声','雨中送货','没有署名的花束'];
const fairsZh = ['春日花会','夏日鱼市','月下灯会','冬日篝火'];
const stockZh = ['咖啡豆','绿茶','牛奶','冰块','苹果','面包','鸡蛋','胡萝卜','粉色','蓝色','黄色','紫色'];
export type SeasonPage='today'|'journal'|'friends'|'bag'|'lake'|'home'|'closet'|'quickFashion'|'case'|'festival'|'mail'|`letter-${number}`|Gig;
type Props={
  fashionLesson?:()=>void;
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
  const { pinyin,meaning }=useReading();
  const speaker=useRef({say,muted,line});
  speaker.current={say,muted,line};
  useEffect(()=>{
    const timer=window.setTimeout(()=>{const r=speaker.current;if(!r.muted && !document.hidden)r.say(r.line)},220);
    return ()=>window.clearTimeout(timer);
  },[line.text]);
  return <div className={s.request}>
    <button type="button" onClick={()=>say(line)}><b>♫</b> <strong lang="zh-CN">{line.text}</strong></button>
    {pinyin && <small lang="zh-Latn">{line.pinyin}</small>}
    {meaning && <p lang="vi">{line.vi}</p>}
  </div>;
}
function Mailbox(props:Props){
  const {g,page,change,near,travel,send,say}=props;
  const {t,short}=useReading();
  const {mail}=seasons(g);
  const [miss,setMiss]=useState(false);
  const label=(pair:string)=>{const line=word(pair);return t(line.text,line.vi)};
  const name=(id:string)=>{const p=residentByKey.get(id)!;return t(p.name.text,p.name.vi)};
  if(page==='mail'){
    const pending=waiting(mail,g.day);
    const finished=sequels.map((_,i)=>i).filter(i=>mail.completed[i]).sort((a,b)=>mail.completed[b]-mail.completed[a]);
    return <>
      <h3>{t('今天的惊喜','Bất ngờ hôm nay')}</h3>
      {[dailyId,...pending].map(id=>{
        const daily=id===dailyId;
        const entry=daily?errand(g):sequels[id];
        return <button className={s.letter} key={id} onClick={()=>change(`letter-${id}`)}>
          <Face id={entry.person}/><span><strong>{label(entry.title)}</strong>
            <small>{name(entry.person)} · {daily?mail.dailyDone?'✓':short('仅限今天','Chỉ hôm nay'):short('等你回复','Chờ bạn trả lời')}</small>
          </span>→
        </button>;
      })}
      <h3>{t('共同的回忆','Kỷ niệm cùng nhau')} · {finished.length}/{sequels.length}</h3>
      {!finished.length && !pending.length && <p>{t('完成街坊故事，朋友会在一到三天后给你写信。','Hoàn thành Chuyện phố để nhận thư sau 1–3 ngày. Thư của bạn bè không hết hạn.')}</p>}
      {sequels.map((entry,i)=>mail.opened[i]>0 && due(mail.opened[i],i)>g.day &&
        <small key={i}>{name(entry.person)} · {short('第'+due(mail.opened[i],i)+'天来信','Gửi thư vào ngày '+due(mail.opened[i],i))}</small>)}
      {finished.map(id=><button key={id} onClick={()=>change(`letter-${id}`)}>✓ {label(sequels[id].title)} · {short('第'+mail.completed[id]+'天','Ngày '+mail.completed[id])}</button>)}
      <button onClick={()=>change('journal')}>{t('查看街坊故事','Mở Chuyện phố')}</button>
    </>;
  }
  const id=Number(page.slice(7));
  const daily=id===dailyId;
  const done=daily?mail.dailyDone:!!mail.completed[id];
  const entry=challenge(g,id);
  return <>
    <div className={s.row}><Face id={entry.person}/><div><h3>{label(entry.title)}</h3>
      <small>{name(entry.person)} · {done?'✓':short('15分钟','15 phút')+(daily?' · +¥15 · +20 XP':' · +¥30 · +45 XP')}</small></div></div>
    {done?<article>
      <button className={s.voice} onClick={()=>say(word(entry.prompt))}>♫ {label(entry.prompt)}</button>
      <b>✓ {label(entry.options[0])}</b>
      <Request {...props} line={word(entry.reply)}/>
    </article>:<>
      <Request {...props} line={word(entry.prompt)}/>
      {!fitsToday(g,15)?<p>{t('太晚了，先休息吧。','Đã khuya, về nhà nghỉ nhé.')}</p>:!near(entry.at)?
        <button className={s.main} onClick={()=>travel(entry.at,page)}>{t('去'+siteZh[entry.at],'Tới '+places[entry.at])}</button>:<>
        {entry.choices.map((option,i)=><button key={option} onClick={()=>{
          if(i!==entry.answer){setMiss(true);if(!props.muted)say(word(entry.prompt));return}
          send(seasonKey(g,'letter',entry.at,id+'.'+i));
        }}>{label(option)}</button>)}
        {miss && <small role="alert">{t('再听一次，找出信里的关键词。','Nghe lại và tìm từ khóa trong thư. Bạn được thử lại miễn phí.')}</small>}
      </>}
    </>}
    <button onClick={()=>change('mail')}>{t('返回信箱','Về hộp thư')}</button>
  </>;
}
function Counter({job,...p}:Props & {job:Gig}){
  const {g,send}=p;
  const {t,short,meaning,pinyin}=useReading();
  const product=(i:number)=>t(stockZh[i],stockNames[i],true);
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
    <div className={s.row}><Neighbor index={order.slot}/><div><b>{t(siteZh[job],places[job])} · {short('订单','Đơn')} {order.round+1}/3</b><small>{short('30分钟','30 phút')} · +¥{order.price} · +35 XP</small></div></div>
    <Request {...p} line={order.line}/>
    {job==='market'?<Scanner counts={chosen} update={put} pinyin={pinyin} meaning={meaning}
      lines={stockZh.slice(4,8).map((key,i)=>({key,label:key+'|'+stockNames[4+i],price:0,count:order.target[i]}))}/>:job==='fashion' ? <>
      <div className={s.mix}>
        {chosen[0]>=0 && <Mannequin garment="T恤" color={stockZh[8+chosen[0]]} size={sizes[chosen[1]]??''}/>}
        <b>{chosen[0]<0?short('先选颜色','Chọn màu để thử áo'):product(8+chosen[0])} · {sizes[chosen[1]]??short('选尺码','Chọn cỡ')}</b>
      </div>
      <p>{t("换一件同色的衣服，只换一个尺码。","Chọn áo thay thế. Giữ màu và đổi đúng một cỡ.")}</p>
      <div className={s.shelf}>{sizes.map((size,i)=><button key={size} aria-pressed={chosen[0]===i} onClick={()=>put(0,i)}>
        <Pixel id={8+i}/>{product(8+i)}</button>)}</div>
      <div className={s.shelf}>{sizes.map((size,i)=><button key={size} aria-pressed={chosen[1]===i} onClick={()=>put(1,i)}>{size}</button>)}</div>
    </> : <>
      {job==='cafe' && <div className={s.mix}>
        <span className={s.cup} aria-label="Cốc pha chế">
          {chosen.map((count,i)=>count>0 && <i key={i} style={{height:count*16+'%',background:['#804124','#6d9745','#fff9d9','#8bdaf5'][i]}}/>)}
        </span>
        <small>{t("先选基底，再加牛奶和冰。少冰是一份冰，正常冰是两份。","Chọn một loại nước nền, thêm sữa và đá. 少冰 là một phần đá, 正常冰 là hai phần.")}</small>
      </div>}
      <div className={s.shelf}>{chosen.map((count,i)=>{
        const id=order.slot*4+i;
        return <button key={i} disabled={count===(i<2?1:2)} onClick={()=>put(i,count+1)}><Pixel id={id}/>{product(id)}</button>;
      })}</div>
      <div className={s.basket}>{!ready && short('杯子是空的','Cốc đang trống')}
        {chosen.map((count,i)=>count>0 && <button key={i} onClick={()=>put(i,count-1)}>− {product(order.slot*4+i)} × {count}</button>)}
      </div>
    </>}
    {attempt && <small>{t("订单不对，请修改后再试。","Đơn chưa đúng. Bạn có thể sửa từng món rồi giao lại.")}</small>}
    <button className={s.main} disabled={!ready} onClick={()=>{
      setAttempt(true);send(seasonKey(g,'work',job,chosen.join(',')));
    }}>{job==='cafe'?t('请品尝','Mời khách uống'):job==='market'?t('交给顾客','Giao giỏ hàng'):t('请试穿','Đưa khách thử áo')}</button>
  </>;
}
function Lake({g,send,change}:Props){
  const {t,short}=useReading();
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
    <div className={s.pond}><span className={s.ripple}/><Pixel id={12+f.type}/><b>{f.rare?short('有动静','Nước động'):short('水面平静','Nước lặng')} · {f.count}/4</b></div>
    {f.count===4?<p>{t("今天钓完了。把鱼送给朋友，或去超市卖掉。","Đã hết lượt hôm nay. Mang cá tặng bạn hoặc bán tại siêu thị.")}</p>:
      !fitsToday(g,15)?<p>Khuya rồi, cá đã ngủ. Mai quay lại nhé.</p>:<>
      <p>{t("白线进入绿色区域时提竿。每钓一条鱼需要十五分钟。","Kéo cần khi vạch trắng chạm vùng xanh lá. Mỗi lần câu thành công tốn 15 phút.")}</p>
      <div ref={bar} className={s.track}>
        <i style={{left:(f.center-f.tolerance)+'%',width:2*f.tolerance+'%'}}/>
        <b ref={marker} data-cast={cast} style={{animationDuration:slow?'3.6s':'1.55s'}}/>
      </div>
      <button className={s.main} onClick={()=>cast?reel():(setMiss(false),setCast(true))}>{cast?t('提竿！','Kéo cần!'):miss?t('鱼跑了，再试一次','Cá tuột rồi · Thả lại'):t('抛竿','Thả câu')}</button>
      <label><input type="checkbox" checked={slow} onChange={e=>setSlow(e.target.checked)}/> {short('慢速','Tốc độ chậm')}</label>
    </>}
    <button onClick={()=>change('bag')}>Xem giỏ cá và bộ sưu tập</button>
  </>;
}
function FestivalGame({g,say,send,muted}:Props){
  const {meaning,pinyin}=useReading();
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
    {meaning && <p lang="vi">{p.vi}</p>}
    {p.kind==='fire' && <small>Còn {limit-input.length} lượt chạm · Có thể thử lại</small>}
    {p.kind==='moon' && <small>Chạm các mảnh theo thứ tự để ghép câu tiếng Trung.</small>}
    <button onClick={()=>say(word(p.zh+'|'+p.vi))}>♫ {p.kind==='moon' && !hint && !muted && !pinyin && !meaning?'Nghe câu mẫu':p.zh}
      {pinyin && <small lang="zh-Latn">{word(p.zh).pinyin}</small>}</button>
    {p.kind==='flowers' && <button aria-pressed={hint} onClick={()=>setHint(!hint)}>
      {hint?Array.from(p.recipe,n=>colors[+n]).join(' → '):'Gợi ý màu sắc'}</button>}
    {p.kind==='moon' && !muted && !pinyin && !meaning && <button onClick={()=>setHint(!hint)}>{hint?'Ẩn câu mẫu':'Xem câu mẫu'}</button>}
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
  const home=props.page==='closet';
  if(home&&props.near('home')||props.page==='fashion'&&props.near('fashion')){
    return <Boutique {...props} home={home} back={()=>props.change(home?'home':'today')} quick={()=>props.change('quickFashion')}/>;
  }
  return <SeasonPanel {...props}/>;
}
function SeasonPanel(props:Props){
  const {g,page,change,near,travel,farm,close,send,say,sleep,world}=props;
  const modal=useRef<HTMLDialogElement>(null);
  const previous=useRef({page,rev:g.rev});
  const [notice,setNotice]=useState<SeasonPage>();
  const [copy,setCopy]=useState('');
  const [confirm,setConfirm]=useState(false);
  const [wrong,setWrong]=useState('');
  const state=seasons(g),cal=calendar(g.day),event=incident(g);
  const pending=waiting(state.mail,g.day);
  const ending=event.index*2+(state.story===4?1:0);
  const site=event.sites[state.story];
  const work=page==='quickFashion'?'fashion':jobIds.find(job=>page===job);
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
  const {t,short,meaning}=useReading();
  const placeName=(site:string)=>t(siteZh[site],places[site],true);
  const festivalZh=fairsZh[cal.index];
  const personZh=(id:string)=>residentByKey.get(id)?.name.text ?? '邻居';
  function ideaLabel(idea:ReturnType<typeof ideas>[number]){
    const name=personZh(idea.face??'');
    const shop=idea.at ? siteZh[idea.at] : '';
    const fish=fishing(g);
    switch(idea.id){
      case 'letter': return [word(sequels[pending[0]].title).text,name+'给你写了信'];
      case 'story': return [eventsZh[event.index],state.story?'已找到 '+state.story+'/2 条线索':name+'需要你的帮助'];
      case 'job': {
        const job=idea.at as Gig;
        const number=state.shifts[jobIds.indexOf(job)]+1;
        return [state.review?'重做订单':'兼职 · '+shop,(state.review?shop+' · ':'')+'订单 '+number+'/3 · +¥'+ticket(g,job).price];
      }
      case 'lake': return ['去公园钓鱼','还可以钓 '+(4-fish.count)+' 次'+(fish.rare?' · 水面有动静':'')];
      case 'farm': return g.dodoWorld?.farm?.theft?['农场有小偷','去农场找线索']:farmCare(g).urgent?['快去农场','作物或动物需要照料']:['农场大丰收','该收获了'];
      case 'postcard': return ['寻找今天的明信片','听谜语，在街上找一找 · +40 XP'];
      case 'festival': return [festivalZh,idea.at?'去广场参加活动 · +¥100':'完成街坊故事，再钓一条鱼'];
      case 'birthday': return [name+'的生日','送一条鱼，获得三倍好感度'];
      default:return ['继续旅程','去找'+name];
    }
  }
  const eventPage=page==='journal'||page==='case';
  const entries:[SeasonPage,string][]=[['today','Hôm nay'],['journal','Chuyện phố'],['friends','Bạn bè'],['bag','Giỏ đồ']];
  const care=farmCare(g);
  return <dialog ref={modal} className={s.panel} onCancel={close} aria-label="Hôm nay ở phố DoDo" data-season={cal.index}>
    <header><i aria-hidden className={s.emblem} style={{backgroundPosition:cal.index*100/3+'% 0%'}}/><div><small>{short('第'+g.day+'天','Ngày '+g.day)} · {clock(g.time)} · {money(total(g.wallet))}</small>
      <h2>{short('春夏秋冬'[cal.index]+'天','Mùa '+cal.name)} · {cal.date}/28</h2></div>
      <button onClick={close} aria-label="Đóng bảng Hôm nay">×</button></header>
    <nav>{entries.map(([id,label])=><button key={id} aria-pressed={id===page || id==='journal' && eventPage} onClick={()=>change(id)}>{short(({today:'今天',journal:'故事',friends:'朋友',bag:'背包'} as Record<string,string>)[id],label)}</button>)}</nav>
    <section>
      {notice===page && state.message && <div className={s.notice} role="status" key={g.rev}>{state.message}</div>}
      {page==='today' && <>
        <h3>{t("今天做什么？","Gợi ý cho hôm nay")}</h3>
        {ideas(g).map(idea=>{const [title,note]=ideaLabel(idea);return <button className={s.letter} key={idea.id} onClick={()=>
          idea.world?world(idea.world):!idea.page?farm():idea.at?guide(idea.at,idea.page):change(idea.page)}>
          {idea.face?<Face id={idea.face}/>:<Pixel id={idea.icon??0}/>}
          <span><strong>{t(title,idea.title)}</strong><small>{t(note,idea.note,true)}</small></span>
          <b aria-hidden>→</b>
        </button>})}
        <button className={s.letter} onClick={()=>change('mail')}>
          <Image width={52} height={52} src="/game/seasons/mail.png" unoptimized alt=""/>
          <span><strong>{t('信箱','Hộp thư')} · {pending.length+Number(!state.mail.dailyDone)}</strong>
            <small>{state.mail.dailyDone?t('今天的委托已完成','Đã xong việc hôm nay'):t(word(errand(g).title).text,word(errand(g).title).vi)}</small>
          </span>→
        </button>
        <button className={s.letter} onClick={()=>guide('fashion','fashion')}>
          <Image width={60} height={40} src="/game/boutique/atelier.webp" unoptimized alt=""/>
          <span><strong>{t('服装店','Tiệm thời trang')}</strong>
            <small>{client(g,state).exchange?'Khách đang đợi đổi cỡ':weekend(g.day)?'Sàn diễn cuối tuần':'Tư vấn · Thử đồ · May áo'} · {state.shifts[2]}/3</small>
          </span>→
        </button>
        <details className={s.all}>
          <summary>{t("查看全部活动","Tất cả việc trong phố")}</summary>
          <div className={s.grid}>{jobIds.map((job,i)=><button key={job} onClick={()=>guide(job,job)}>
            <Pixel id={[0,4,8][i]}/><span>{placeName(job)}<small>{state.shifts[i]}/3 · Lv.{ticket(g,job).level+1}</small></span>
          </button>)}
          <button onClick={farm}><Pixel id={7}/><span>{t('农场','Nông trại')}<small>{g.dodoWorld?.farm?.theft?short('有小偷！','Có trộm!'):care.urgent?short('快来帮忙','Cần cứu ngay'):short('种菜、养鱼','Trồng cây, nuôi cá')}</small></span></button>
          <button onClick={()=>guide('park','lake')}><Pixel id={12}/><span>{t('钓鱼','Câu cá')}<small>{state.catches}/4</small></span></button>
          <button onClick={()=>guide('home','home')}><Pixel id={18}/><span>{t('十八号','Nhà số 18')}<small>{short('布置 · 休息','Trang trí · Nghỉ')}</small></span></button>
          <button onClick={()=>cal.festival && !medal && ready?guide('plaza','festival'):change('festival')}>
            <Pixel id={16}/><span>{t(festivalZh,festivals[cal.index])}<small>{!meaning ? medal?'已领取徽章':cal.festival?'今天在广场举行':'还有'+(7-cal.date%7)+'天' : medal?'Đã nhận huy hiệu':cal.festival?'Hôm nay ở quảng trường':'Còn '+(7-cal.date%7)+' ngày đến hội'}</small></span>
          </button>
          <button onClick={()=>world('square')}><Pixel id={17}/><span>{t('自由探索','Phố tự do')}<small>{short('三段旅程 · 明信片','Ba chuyến giúp phố · Bưu thiếp')}</small></span></button></div>
          <small>{t("先做哪件事都行。时间和钱包与主线任务共用。","Làm việc nào trước cũng được. Thời gian và tiền dùng chung với Hành trình 50 cấp.")}</small>
        </details>
      </>}
      {work && (near(work)?<Counter {...props} job={work} key={work+state.shifts[jobIds.indexOf(work)]}/>:<button onClick={()=>travel(work,work)}>Đi tới {places[work]}</button>)}
      {page==='lake' && (near('park')?<Lake key={state.catches} {...props}/>:<button onClick={()=>travel('park','lake')}>{t("去湖边钓鱼","Ra hồ câu")}</button>)}
      {(page==='mail'||page.startsWith('letter-')) && <Mailbox key={page} {...props}/>}
      {eventPage && <>
        <h3>{t(eventsZh[event.index],event.title)}</h3>
        {event.clues.map((line,i)=>state.story>i && <div key={line}><b>Dấu vết {i+1} · {places[event.sites[i]]}</b>
          <Request {...props} line={word(line)}/></div>)}
        {state.story===0 && <p>{t(personZh(event.person)+'请你今天去'+siteZh[site]+'找第一条线索。',locals.find(p=>p.id===event.person)?.name+' nhờ bạn ghé '+places[site].toLowerCase()+' tìm dấu vết đầu tiên trước khi sang ngày mới.')}</p>}
        {state.story<3 && !near(site) && (state.story===0?<button className={s.main} onClick={()=>travel(site,'case')}>{t('去'+siteZh[site],'Tới '+places[site])}</button>:<>
          <p>{t("听最新的线索。你想去哪儿？","Nghe manh mối gần nhất. Bạn muốn đến đâu?")}</p>
          <div className={s.grid}>{[site,'station','books','park','market'].filter((v,i,a)=>a.indexOf(v)===i).slice(0,3).sort().map(at=>
            <button key={at} onClick={()=>at===site?travel(site,'case'):setWrong('Chưa đúng địa điểm. Nghe lại manh mối nhé.')}>{placeName(at)}</button>)}</div>
          {wrong && <p role="alert">{wrong}</p>}
        </>)}
        {state.story<3 && near(site) && !fitsToday(g,state.story<2?10:15) && <p role="status">Khuya quá rồi, không kịp làm tiếp trong hôm nay. Hãy về nhà nghỉ.</p>}
        {state.story<2 && near(site) && <button className={s.main} disabled={!fitsToday(g,10)} onClick={()=>doIt('case',site,'look')}>{t('在'+siteZh[site]+'找线索','Tìm dấu vết tại '+places[site])}</button>}
        {state.story===2 && near(site) && <>
          <p>{event.end}</p>
          <button disabled={!fitsToday(g,15)} onClick={()=>doIt('case',site,'pay')}>{event.paid} · +¥65</button>
          <button disabled={!fitsToday(g,15)} onClick={()=>doIt('case',site,'help')}>{event.friend} · +15 thân thiết</button>
        </>}
        {state.story>=3 && <>
          <p className={s.note}>✓ {event.end} Bạn đã chọn “{state.story===4?event.friend:event.paid}”.</p>
          <button onClick={()=>change('mail')}>{t('查看信箱','Mở hộp thư')} · {state.mail.completed[ending]?short('查看回忆','Xem kỷ niệm'):
            pending.includes(ending)?short('收到来信','Thư đã đến'):short('等待来信','Chờ thư trong 1–3 ngày')}</button>
        </>}
        <small>Đã khám phá {state.finales.filter(Boolean).length}/6 câu chuyện. Lựa chọn của bạn được lưu trong quan hệ với cư dân.</small>
      </>}
      {page==='friends' && <>
        <p>{t("按时间找朋友，送他们喜欢的鱼。生日礼物有三倍好感度。","Tìm bạn theo giờ, mang cá họ thích đến tặng. Quà sinh nhật được gấp ba điểm.")}</p>
        {locals.map((person,i)=>{
          const at=localSite(g,i);
          const bond=friendship(g,person.id);
          const remembered=memory(g,person.id);
          const today=state.gifts[i]===g.day;
          const gift=state.bag[person.wish]>0;
          const late=!fitsToday(g,gift?10:15);
          return <article key={person.id}>
            <div className={s.row}><Neighbor index={i}/><div><b>{t(personZh(person.id),person.name)}{meaning && ' · '+bond.title} ♥ {bond.points}</b>
            <small>{placeName(at)} · {!meaning ? cal.yearDay===person.birthday?'今天生日！':'生日：'+('春夏秋冬'[calendar(person.birthday).index])+'季第'+calendar(person.birthday).date+'天' : cal.yearDay===person.birthday?'Sinh nhật hôm nay!':'Sinh nhật ngày '+calendar(person.birthday).date+' mùa '+calendar(person.birthday).name}</small></div></div>
            <button className={s.voice} onClick={()=>say(word(person.text))}>♫ {t(word(person.text).text,word(person.text).vi)}</button>
            {remembered && <button className={s.voice} onClick={()=>say(word(remembered))}>♫ {t(word(remembered).text,word(remembered).vi)}</button>}
            <small>{!meaning ? person.sites.map((key,j)=>['清晨','08h','12h','17h'][j]+' · '+siteZh[key]).join(' → ') : <>{state.gifts[i]?'Vẫn nhớ món quà ngày '+state.gifts[i]+' của bạn. ':''}{person.sites.map((key,j)=>['Sáng sớm','08h','12h','17h'][j]+' · '+places[key]).join(' → ')}</>}</small>
            <button disabled={today||late} onClick={()=>!gift?guide('park','lake'):near(at)?doIt('gift',at,i):travel(at,'friends')}>
              {!meaning ? today?'今天已送礼':late?'明天见':!gift?'去钓鱼':near(at)?'送'+fishWords[person.wish]:'去找'+personZh(person.id) : today?'Đã tặng hôm nay':late?'Khuya rồi · Mai gặp nhé':!gift?'Đi câu cá':near(at)?'Tặng '+fishNames[person.wish]:'Tìm '+person.name}</button>
          </article>;
        })}
      </>}
      {page==='bag' && <>
        <h3>{short('鱼类图鉴','Sổ cá')} · {count}/4</h3>
        <div className={s.grid}>{fishNames.map((name,i)=><button key={name} onClick={()=>say(word(fishWords[i]+'|'+name))}>
          <Pixel id={12+i}/><span>{t(fishWords[i],name)} × {state.bag[i]}<small>{short('已钓到','Từng câu')} {state.album[i]}</small></span>
        </button>)}</div>
        {state.bag.some(Boolean) && (near('market') ? fishNames.map((name,i)=>state.bag[i]>0 &&
          <button key={name} disabled={!fitsToday(g,5)} onClick={()=>doIt('sell','market',i)}>{fitsToday(g,5)?'Bán 1 '+name.toLowerCase()+' · ¥'+(15+i*5):'Khuya rồi · Mai bán '+name.toLowerCase()}</button>):
          <button onClick={()=>travel('market','bag')}>Bán cá tại siêu thị →</button>)}
        <button onClick={()=>guide('park','lake')}>{t("去湖边钓鱼","Ra bờ hồ câu cá")}</button>
        <button onClick={()=>guide('home','home')}>{t("装饰品和自行车","Đồ trang trí và xe đạp")}</button>
        <button className={s.main} onClick={share}>{t("分享收藏，邀请朋友","Chia sẻ bộ sưu tập · Mời bạn chơi")}</button>
        {copy && (copy.startsWith('http')?<label>Chọn và sao chép đường dẫn mời bạn
          <input style={{display:'block',width:'100%',fontSize:16}} readOnly value={copy} onFocus={e=>e.currentTarget.select()}/>
        </label>:<small role="status">{copy}</small>)}
      </>}
      {page==='quickFashion' && <button onClick={()=>change('fashion')}>Về tiệm thời trang</button>}
      {page==='home' && near('home') && <>
        <h3>Góc nhỏ của Tiểu Tuyết</h3>
        <button onClick={()=>change('closet')}>{t('打开衣橱','Mở tủ đồ cá nhân')}</button>
        <small>Được chi {money(spending(g))} sau khi giữ tiền dự phòng. Đồ đã mua có thể đặt trong nhà hoặc cất đi.</small>
        {shops.map((item,i)=>{
          const owned=state.decor[i];
          return <div className={s.row} key={item.name}><Pixel id={16+i}/><span>{item.name}
            <small>{!owned?'¥'+item.price:i===3?state.bike?'Đang đi xe · Nhanh hơn 45%':'Đã cất xe':['','Phòng khách','Phòng ngủ','Trong kho'][owned]}</small></span>
            <button disabled={!owned&&spending(g)<item.price*10} onClick={()=>doIt(owned?'move':'buy','home',i)}>
              {!owned?'Mua':i===3?state.bike?'Cất xe':'Đi xe':'Đổi chỗ'}</button></div>;
        })}
        <button aria-pressed={state.assisted} onClick={()=>doIt('assist','home',state.assisted?'off':'on')}>
          {state.assisted?'Câu cá dễ · Chuyển sang khó':'Câu cá khó · Chuyển sang dễ'}</button>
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
