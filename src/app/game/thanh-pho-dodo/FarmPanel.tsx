import { useState } from 'react';
import type { Phrase } from '../gameWords';
import { clock, money, word, type Game } from '../life/model';
import { total } from '../life/wallet';
import { farmKey, missingStock, trailStop, orderFor, pens, penView, plots, produce, products, type Cell,
  livestock, type Product } from './farm';
import { BasketOrder, FarmGrid, FarmShop, FarmTasks, type FarmPage } from './FarmActivities';
import { currentFarmWork } from './farmWork';
import type { FarmQuestId } from './quests';
import { stops, type WorkSpot } from './farmLayout';
import { festivalJob } from './lakeFestival';
import type { Point } from '../life/walkMap';
import s from './Farm.module.css';

type Props = {
  g:Game; say:(line:Phrase)=>void; send:(key:string)=>void;
  spot:WorkSpot|'tasks'|'theft'; player:Point; close:()=>void;
  cell?:Cell; page?:FarmPage; travel:(spot:WorkSpot,page?:FarmPage)=>void; market:()=>void; meet:(id:FarmQuestId)=>void;
};
const name = (key: Product) => word(produce[key].name);
const tracks = {
  barn: '柜台旁边有脚印。|Có dấu giày dính bùn cạnh quầy bán hạt giống.',
  orchard: '树下有一只手套。|Một chiếc găng tay rơi dưới gốc cây ăn quả.',
  coop: '鸡舍门口有脚印。|Dấu giày in trên đất ngay trước cửa chuồng gà.',
  pond: '水边有脚印。|Dấu giày lún sâu bên mép nước, sát ao cá.',
  sty: '猪圈旁边有一根绳子。|Một đoạn dây thừng mắc vào hàng rào chuồng heo.',
};
export function FarmPanel({g, say, send, player, spot, close, cell, page, travel, meet, market}: Props) {
  const work=currentFarmWork(g);
  const farm = g.dodoWorld?.farm;
  const [hint, setHint] = useState(false);
  const [notice,setNotice] = useState({rev:-1,text:''});
  const [wrong,setWrong] = useState(false);
  const crop = plots.find(k=>k===spot);
  const [tab,setTab]=useState<FarmPage>(page ?? 'seeds');
  const pen = pens.find(k=>k===spot);
  const animal = pen && penView(g,pen);
  const theft = farm?.theft;
  const job=festivalJob(g);
  const target = theft && trailStop(theft);
  const missing = pen && theft?.animal?.pen===pen;
  const [investigating,investigate] = useState(false);
  const spec = pen && livestock[pen];
  const customer = orderFor(g.day);
  const delivered = farm?.delivered === g.day;
  const items = products.filter(k=>farm?.barn[k]);
  function act(verb:string, key:string, message:string, seed?:string) {
    setWrong(false);
    setNotice({rev:g.rev+1,text:message});
    send(farmKey(g,verb,key,seed,player));
  }
  function deliver(key:Product) {
    if (key !== customer) {
      setNotice({rev:-1,text:''});
      setWrong(true);
      return;
    }
    act('deliver',key,'Đã giao đúng hàng · +¥'+(produce[key].price+15)+' · +30 XP');
  }
  const action = (text:string) => <button type="button" className={s.listen} onClick={()=>say(word(text))}>
    <span lang="zh-CN">{word(text).text}</span> ♫
  </button>;
  return <div className={s.shade} onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <section className={s.panel} aria-label={spot==='theft'?'Tìm trộm':spot==='tasks'?'Nhiệm vụ nông trại':stops[spot].title}>
      <div className={s.status}>
        <b>Ngày {g.day} · {clock(g.time)} · {money(total(g.wallet))}</b>
        <button type="button" onClick={close} aria-label="Đóng hoạt động">✕</button>
      </div>
      {notice.text && notice.rev===g.rev && <p role="status" className={s.receipt}>{notice.text}</p>}
      {work && spot==='tasks' && <div className={s.caseFile}>
        <b>{work.title} · {work.done}/{work.count}</b>
        <p>{work.done===work.count ? 'Đã đủ. Ra phố và mở Hành trình để báo lại cho Tiểu Mẫn.' : work.instruction}</p>
        {work.action.startsWith('market') && <button type="button" onClick={market}>Đến siêu thị</button>}
      </div>}
      {job && (spot===job.spot || spot==='tasks') && <div className={s.caseFile}>
        <strong>Hành trình {job.id} · {job.label}</strong>
        <p>{job.detail}</p>
        {job.goods.map(line=><span key={line.item}>{line.name} · {line.have}/{line.count}
          {line.have>=line.count?' ✓':' · thiếu '+(line.count-line.have)}</span>)}
        {!job.ready && <small>Hái táo và cam vào hai ngày khác nhau. Gieo, tưới rồi thu hoạch cà rốt và ngô. Đồ đã bán hoặc bị trộm sẽ không tính.</small>}
        {spot==='tasks' ? <button type="button" onClick={()=>travel(job.spot)}>Chỉ vị trí · {stops[job.spot].title}</button> :
          job.ready && <button type="button" className={s.main} onClick={()=>act('festival',job.spot,
            job.receipt+' Ra phố và mở Hành trình để tiếp tục.')}>{job.label}</button>}
      </div>}
      {theft && target && (spot==='theft' || spot==='tasks' || spot===target || missing || investigating) &&
        <div className={s.caseFile}>
          <div className={s.status}>
            <strong>Tìm trộm · Ngày {theft.day}</strong>
            <b>{theft.step}/2 manh mối</b>
          </div>
          <p className={s.alert}>Bị lấy mất · {missingStock(theft)}</p>
          {spot===target && theft.step===2 ? <>
            <p>Kẻ quàng khăn đỏ đang nấp sau hàng rào. Trên chiếc bao có dấu của trại mình!</p>
            {action('站住！把东西还给我！|Đứng lại! Trả đồ cho tôi!')}
            <button className={s.main} type="button" onClick={()=>act('catch',target,
              'Đã bắt được trộm! Lấy lại '+missingStock(theft)+'. '+(theft.animal?'Vật nuôi đã về '+stops[theft.animal.pen].title.toLowerCase()+'.':''))}>
              Bắt trộm và lấy lại đồ
            </button>
          </> : <>
            <p>{theft.step===2 ? 'Một bóng người quàng khăn đỏ chạy qua. ' : ''}{word(tracks[target]).vi}</p>
            {action(tracks[target])}
            {spot===target ?
              <button type="button" className={s.main} onClick={()=>{
                investigate(true);
                act('trace',target,theft.step===0?'Dấu giày dẫn ra khỏi quầy.':'Tìm thấy mảnh khăn đỏ!');
              }}>{theft.step===0?'Xem dấu giày':'Tìm quanh đây'}</button> :
              <button type="button" onClick={()=>travel(target)}>Gợi ý · Đánh dấu trên bản đồ</button>}
          </>}
          {spot!==target && <small>Đi đến nơi rồi bấm E hoặc chạm vào địa điểm. Có thể tìm tiếp vào hôm sau.</small>}
        </div>}
      {spot==='orchard' && <>
        <div className={s.status}><h3>Vườn quả</h3>{action('摘水果|Hái trái cây')}</div>
        {farm?.gathered===g.day ? <p>Hôm nay đã hái quả. Mai quay lại chọn một giỏ khác nhé!</p> : <>
          <p>Mỗi ngày bạn được chọn một giỏ trái cây để bán tại quầy hoặc siêu thị.</p>
          <div className={s.seedList}>{(['apple','orange'] as const).map((k,i)=><div key={k}>
            <i className={s.preview} style={{backgroundPosition:((i+4)*-48)+'px -96px'}}/>
            {action(produce[k].name)}
            <button type="button" onClick={()=>act('gather',k,'Đã cất 2 '+name(k).vi.toLowerCase()+' vào kho · +15 XP')}>Hái {name(k).vi.toLowerCase()}</button>
          </div>)}</div>
        </>}
      </>}
      {spot==='tasks' && <FarmTasks g={g} travel={travel} meet={meet} market={market} action={action}/>}
      {crop && <FarmGrid g={g} plot={crop} cell={cell} action={action} act={act} travel={travel}/>}
      {pen && spec && <>
        <div className={s.status}>
          <h3>{stops[pen].title}</h3>{action(spec.word)}
        </div>
        {missing ? <p>Đang giữ chỗ cho vật nuôi bị trộm. Trong lúc bạn đi tìm, vật nuôi không bị tính thêm ngày đói.</p> : !animal ? <>
          <p>Cho ăn mỗi ngày. Sau hai bữa ở hai ngày khác nhau, quay lại vào hôm sau để lấy {name(spec.item).vi.toLowerCase()}.</p>
          {farm?.bag?.[pen] ? <button type="button" className={s.main} onClick={()=>act('raise',pen,'Đã đưa con giống vào nuôi. Bạn có thể cho ăn ngay.')}>
            {spec.adopt}
          </button> : <>
            <small>Chưa có con giống. Ghé quầy giống bên cạnh vườn quả.</small>
            <button type="button" className={s.main} onClick={()=>travel('barn','animals')}>Chỉ vị trí mua con giống</button>
          </>}
        </> : animal.dead ? <>
          <p className={s.alert}>{animal.adult ? spec.adult : spec.young} đã chết sau 3 ngày liên tiếp không được cho ăn.</p>
          <button type="button" onClick={()=>act('clear',pen,'Đã dọn xong. Hãy mua con giống mới tại quầy.')}>
            {pen==='pond'?'Dọn ao':'Dọn chuồng'}
          </button>
        </> : <>
          <p>{animal.adult ? spec.adult : spec.young} · {animal.feeds}/{animal.need} bữa</p>
          {animal.ready && <>
            <p>{spec.result}</p>
            <button type="button" className={s.main} onClick={()=>act('collect',pen,'Đã cất 2 '+name(spec.item).vi.toLowerCase()+' vào kho · +15 XP')}>
              {spec.harvest}
            </button>
          </>}
          {animal.fed ? <strong>{!animal.ready && animal.feeds===animal.need?'Ngày mai có thể thu hoạch!':'Đã cho ăn hôm nay.'}</strong>
            : <>
              <strong className={animal.missed?s.alert:undefined}>
                {animal.missed===2?'Sắp chết đói! Hãy cho ăn trước khi ngủ.':animal.missed?'Rất đói · Hôm qua chưa được ăn':'Đang đói · Hôm nay chưa ăn'}
              </strong>
              <button type="button" className={s.main} onClick={()=>act('feed',pen,'Đã cho ăn hôm nay.')}>{spec.feed}</button>
            </>}
          <small>Cho ăn mỗi ngày. Bỏ đói 3 ngày liên tiếp, vật nuôi sẽ chết.</small>
        </>}
      </>}
      {spot==='barn' && <>
        <div className={s.tabs} role="group" aria-label="Quầy giống và nông sản">
          {([['seeds','Hạt giống'],['animals','Con giống'],['sell','Bán hàng'],['basket','Đơn giỏ']] as const).map(([id,label])=>
            <button key={id} type="button" aria-pressed={tab===id}
              onClick={()=>{setTab(id);setNotice({rev:-1,text:''})}}>{label}</button>)}
        </div>
        {tab==='basket' ? <BasketOrder g={g} travel={travel} action={action} act={act}/> :
        tab!=='sell' ? <FarmShop g={g} action={action} act={act} page={tab} travel={travel}/> : <>
        <h3>Quầy nông sản</h3>
        <small>Siêu thị trả thêm ¥1 mỗi món và nhận cả lô. Ra phố, mở Bản đồ rồi chọn “Siêu thị · Bán nông sản”.</small>
        {delivered ? <strong>Đã giao đơn lẻ hôm nay. Ngày mai sẽ có khách mới.</strong> : <>
          <small>Chọn đúng món khách đặt để nhận thêm ¥15 và 30 XP.</small>
          {action(produce[customer].order+'|Khách muốn mua '+name(customer).vi.toLowerCase()+'.')}
          <button type="button" className={s.link} onClick={()=>setHint(!hint)}>{hint?'Khách đặt '+name(customer).vi.toLowerCase()+' · Ẩn gợi ý':'Xem gợi ý'}</button>
          {wrong && <p role="alert">Chưa đúng món. Hàng vẫn ở trong kho, bạn nghe lại nhé.</p>}
        </>}
        {!items.length && <p>Kho còn trống. Ghé vườn quả, ruộng hoặc chuồng để lấy hàng.</p>}
        {items.map(k=><div key={k} className={s.stock}>
          <div>{action(produce[k].name)}<small>{name(k).vi} × {farm?.barn[k]}</small></div>
          {!delivered && <button type="button" className={s.main} onClick={()=>deliver(k)}>Giao 1</button>}
          <button type="button" onClick={()=>act('sell',k,'Đã bán 1 '+name(k).vi.toLowerCase()+' · +¥'+produce[k].price)}>Bán 1 · ¥{produce[k].price}</button>
        </div>)}
        </>}
      </>}
      {!crop && <button type="button" className={s.resume} onClick={close}>Tiếp tục đi dạo</button>}
    </section>
  </div>;
}
