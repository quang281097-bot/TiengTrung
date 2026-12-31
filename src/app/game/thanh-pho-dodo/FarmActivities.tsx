import { useState } from 'react';
import { clock, money, wakeTime, word, type Game } from '../life/model';
import { spending } from '../life/payment';
import { buyProblem, cellsOf, farmBasket, fieldView, livestockBudget, pens, penView, plotView, plots, produce, seeds, shop,
  type Cell, type Plot, type Seed, type Supply } from './farm';
import { useReading } from './Reading';
import { farmName, stops, type WorkSpot } from './farmLayout';
import { farmQuestIds, orderSeed, quest, type FarmQuestId } from './quests';
import s from './Farm.module.css';

export type FarmPage = 'seeds' | 'animals' | 'sell' | 'basket';
type Travel = (to: WorkSpot, page?: FarmPage) => void;
type Props = {
  g: Game;
  act: (verb:string, key:string, message:string, seed?:string)=>void;
  action: (text:string)=>JSX.Element;
  travel: Travel;
};
const plant = (key: Seed) => key==='rice' ? '水稻|Lúa' : produce[key].name;

function timeLeft(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && hours+' giờ', rest && rest+' phút'].filter(Boolean).join(' ');
}

function harvestHint(g: Game, minutes: number) {
  const target = g.time + minutes;
  if (target < 1440) return 'Có thể thu lúc '+clock(target)+' hôm nay.';
  if (target <= 1440 + wakeTime) return 'Cây chín qua đêm. Thu khi thức dậy lúc '+clock(wakeTime)+' ngày mai.';
  return 'Dự kiến chín lúc '+clock(target-1440)+' ngày mai nếu đất đủ ẩm từ lúc thức dậy.';
}

function harvestTime(g: Game, minutes: number) {
  const target=g.time+minutes;
  if (target < 1440) return '今天 '+clock(target)+' 可以收获。';
  if (target <= 1440+wakeTime) return '夜里成熟，明早 '+clock(wakeTime)+' 起床后收获。';
  return '明早浇足水，预计明天 '+clock(target-1440)+' 成熟。';
}

const problems:Record<string,string>={'Bị trộm':'被偷了','Đang nuôi':'饲养中','Đã mua':'已购买','Sai số lượng':'数量有误','Túi đầy':'背包已满','Chưa đủ':'收入不足','Thiếu tiền':'余额不足'};

function Sprite({id}:{id:number}) {
  return <i aria-hidden className={s.preview}
    style={{backgroundPosition:-(id%8)*48+'px '+(-48*Math.floor(id/8))+'px'}}/>;
}

export function FarmGrid({g,plot,cell,action,act,travel}:Props & {plot:Plot;cell?:Cell}) {
  const {t,short}=useReading();
  const [selected,select]=useState(cell ?? plotView(g,plot).next);
  const field=fieldView(g,selected);
  const bag=g.dodoWorld?.farm?.bag;
  const owned=seeds.filter(k=>bag?.[k]);
  const pos=Number(selected[1]);
  const minutes=field?.minutes ?? 0;
  return <>
    <div className={s.status}>
      <h3>{short(farmName(plot)+' · 第'+pos+'格',stops[plot].title+' · Ô '+pos)}</h3>
      {action(field ? plant(field.seed) : '播种|Gieo hạt')}
    </div>
    <div className={s.grid} role="group" aria-label="Chọn ô đất">
      {cellsOf(plot).map((key,i)=>{
        const f=fieldView(g,key);
        const info=f ? word(plant(f.seed)).vi+' · '+(f.dead?'Đã chết':f.ready?'Đã chín':f.watered?'Đã tưới':f.missed?'Đang héo':'Có thể tưới') : 'Đất trống';
        return <button type="button" key={key} aria-label={'Ô '+(i+1)+' · '+info+(f?.minutes?' · còn '+timeLeft(f.minutes):'')}
          data-watered={f?.watered} data-dry={!!f?.missed} data-dead={f?.dead} aria-pressed={selected===key} onClick={()=>select(key)}>
          <b>{i+1}</b>
          {f ? <Sprite id={shop[f.seed].sprite-2+f.stage}/> : <span>+</span>}
          {f?.dead ? <em>×</em> : f && <time data-dry={!f.watered} data-ripe={f.ready}>{f.timer}</time>}
        </button>;
      })}
    </div>
    {!field ? <>
      <b>{t('第'+pos+'格是空的，每格种一粒种子。','Ô '+pos+' còn trống · Mỗi hạt trồng một cây')}</b>
      {owned.length>0 && <div className={s.seedChoices}>{owned.map(k=>
        <button type="button" className={s.main} key={k}
          onClick={()=>act('sow',selected,'Đã gieo 1 hạt vào ô '+pos+' · Còn '+((bag?.[k]??0)-1)+' hạt',k)}>
          {t('种'+word(plant(k)).text+' · '+produce[k].hours+'小时','Gieo '+word(plant(k)).vi.toLowerCase()+' · '+produce[k].hours+' giờ')} · ×{bag?.[k]}
        </button>)}</div>}
      {!owned.length && <small>{t("没有种子了。去商店买种子，再回来选地。","Túi đã hết hạt. Đến quầy giống, mua hạt rồi quay lại chọn ô.")}</small>}
      <button type="button" onClick={()=>travel('barn','seeds')}>{t("去买种子","Đi mua hạt giống")}</button>
    </> : field.dead ? <>
      <strong className={s.alert}>{t("连续三天没浇水，作物枯死了。","Cây đã chết vì thiếu nước 3 ngày liên tiếp.")}</strong>
      <button type="button" onClick={()=>act('clear',selected,'Đã dọn ô '+pos+'. Bạn có thể gieo hạt mới.')}>{t('清理第'+pos+'格','Dọn cây chết · Ô '+pos)}</button>
    </> : <>
      <strong>{t(word(plant(field.seed)).text,word(plant(field.seed)).vi)} · {field.ready ? short('已成熟','Đã chín') : short('还剩'+timeLeft(minutes).replace(' giờ','小时').replace(' phút','分钟'),'Còn '+timeLeft(minutes))}</strong>
      {!field.ready && <small>{field.watered ? t(harvestTime(g,minutes),harvestHint(g,minutes)) : t('土干了，浇水后作物才能生长。','Đất khô. Tưới nước để cây lớn theo giờ trong game.')}</small>}
      {!!field.missed && <p className={s.alert}>{t(field.missed===2?'快枯死了！请浇水或收获。':'缺水了，快浇水！',field.missed===2 ? 'Cây sắp chết! Hãy tưới ngay hoặc thu hoạch nếu đã chín.' : 'Cây đang héo vì thiếu nước.')}</p>}
      {field.ready && <button className={s.main} type="button"
        onClick={()=>act('pick',selected,'Đã cất 1 '+word(produce[field.seed].name).vi.toLowerCase()+' vào kho · +5 XP')}>
        {t('收获'+word(plant(field.seed)).text+' · 第'+pos+'格','Thu hoạch '+word(plant(field.seed)).vi.toLowerCase()+' · Ô '+pos)}
      </button>}
      {field.watered ? <small>{t("土壤已经湿润了，可以种下一格了。","Đất đã đủ ẩm. Chọn ô khác để trồng tiếp.")}</small> :
        <button type="button" className={s.main} onClick={()=>act('water',selected,'Đã tưới ô '+pos+'. Đất đã đủ ẩm.')}>
          {t('给第'+pos+'格浇水','Tưới nước ô '+pos)}
        </button>}
    </>}
  </>;
}

export function FarmShop({g,act,travel,action,page}:Props & {page:FarmPage}) {
  const {t,short}=useReading();
  const [bulk,setBulk]=useState(false);
  const order=quest(g,'harvest');
  const requested=order.status==='active' || order.status==='available' ? orderSeed(g) : undefined;
  const [batch,setBatch]=useState(0);
  const isSeed=page==='seeds';
  const amount=isSeed && bulk ? 9 : 1;
  const farm=g.dodoWorld?.farm;
  const items:readonly Supply[]=isSeed ? seeds.slice(batch*4,batch*4+4) : pens;
  const planted=plots.map(p=>plotView(g,p));
  const empty=plots.find((_,i)=>planted[i].count<9);
  return <>
    <div className={s.status}>
      <small>{isSeed?short('可用余额','Có thể chi'):short('剩余收入','Tiền kiếm được còn lại')} <b>{money(isSeed ? spending(g) : livestockBudget(g))}</b></small>
      {isSeed && <div className={s.amount}>
        {[1,9].map(n=><button key={n} type="button" aria-pressed={amount===n}
          onClick={()=>setBulk(n===9)}>{n}{short('粒',' hạt')}</button>)}
      </div>}
    </div>
    {!isSeed && <div className={s.help}>{t('请用工资、奖金或卖农产品赚的钱。初始资金只能买种子。','Dùng tiền công, tiền thưởng hoặc tiền bán nông sản. Tiền ban đầu chỉ dùng được cho hạt giống.')}
      {livestockBudget(g)<280 && <button type="button" className={s.link}
        onClick={()=>farm?.gathered===g.day?travel('barn','sell'):travel('orchard')}>
        {farm?.gathered===g.day?short('去卖东西','Đến quầy bán hàng'):short('去果园','Chỉ vị trí vườn quả')}</button>}
    </div>}
    {isSeed && <div className={s.tabs} role="group" aria-label="Chọn nhóm hạt giống">
      {['Rau & lúa','Giống mới'].map((label,i)=><button type="button" key={label} aria-pressed={batch===i}
        onClick={()=>setBatch(i)}>{short(i?'新品种':'蔬菜和水稻',label)}{requested && Math.floor(seeds.indexOf(requested)/4)===i && <span aria-hidden> ★</span>}</button>)}
    </div>}
    <div className={s.catalog}>
      {items.map(k=>{
        const article=shop[k];
        const title=word(article.name).vi;
        const price=article.price*amount;
        const problem=buyProblem(g,k,amount);
        const pen=pens.find(id=>id===k);
        const seed=seeds.find(id=>id===k);
        const n=farm?.bag?.[k]??0;
        return <div key={k}>
          <Sprite id={article.sprite}/>
          <div>{k===requested && <span aria-hidden> ★</span>}{action(article.name)}
            <small>{seed ? produce[seed].hours+short('小时 · 背包 ',' giờ · Túi ')+n : pen && short(farmName(pen),stops[pen].title)}</small>
          </div>
          {pen && (n || farm?.[pen]) ?
            <button type="button" onClick={()=>travel(pen)}>{n?short('已购买','Đã mua'):penView(g,pen)?.dead?short('请清理','Cần dọn'):short('饲养中','Đang nuôi')}<br/>{short('标记','Chỉ vị trí')}</button> :
            <button type="button" className={s.main} disabled={!!problem}
              aria-label={'Mua '+title.toLowerCase()+(seed?' × '+amount:'')+' · ¥'+price}
              onClick={()=>act('buy',k,'Đã mua '+(seed ? amount+' hạt '+word(plant(seed)).vi.toLowerCase() : title.toLowerCase())+' · −¥'+price,amount===9?'9':undefined)}>
              {problem?short(problems[problem],problem):t('买','Mua',true)}<br/>¥{price}
            </button>}
        </div>;
      })}
    </div>
    {isSeed && seeds.some(k=>farm?.bag?.[k]) && <button className={s.main} type="button"
      onClick={()=>travel(empty ?? 'a')}>{empty ? t('标记'+farmName(empty),'Đánh dấu luống '+(plots.indexOf(empty)+1)) : t('查看农田','Xem ruộng')}</button>}
    <small>{t(isSeed?'每格种一粒种子，土壤湿润时作物才会生长。下雨会自动浇水。连续三天缺水，作物会枯死。':'商店会替你保管幼崽。领回后每天喂食，连续三天不喂会饿死。',isSeed ? 'Mỗi ô gieo một hạt. Cây lớn theo giờ trong game khi đất đủ ẩm. Mưa tự tưới. Thiếu nước 3 ngày liên tiếp, cây sẽ chết.' :
      'Quầy giữ hộ đến khi bạn đưa về chuồng hoặc ao. Hãy cho ăn mỗi ngày. Vật nuôi sẽ chết sau 3 ngày liên tiếp bị bỏ đói.')}</small>
  </>;
}

function nextTask(g: Game,id: FarmQuestId):{label:string;to?:WorkSpot;page?:FarmPage;market?:boolean} {
  if (id==='harvest') {
    const seed=orderSeed(g), farm=g.dodoWorld?.farm;
    const name=word(plant(seed)).vi.toLowerCase();
    const step=quest(g,id).targets.find(t=>!t.done)?.key;
    if (step==='market' && farm?.barn[seed])
      return {label:'Ra phố · Bán '+word(produce[seed].name).vi.toLowerCase()+' ở siêu thị',market:true};
    if (step==='market' && farm?.theft?.goods?.item===seed)
      return {label:'Tìm trộm để lấy lại hàng rồi đem ra siêu thị.'};
    const beds=step==='seed' || step==='sow' ? [] : plots.flatMap(plot=>cellsOf(plot).map(key=>({plot,field:fieldView(g,key)})))
      .filter(({field})=>field?.seed===seed && !field.dead);
    const ripe=beds.find(v=>v.field?.ready);
    if (ripe) return {label:'Thu hoạch '+name+' ở '+stops[ripe.plot].title,to:ripe.plot};
    const dry=beds.find(v=>!v.field?.watered);
    if (dry) return {label:'Tưới '+name+' ở '+stops[dry.plot].title,to:dry.plot};
    if (beds.length) {
      const earliest = Math.min(...beds.map(b => b.field?.minutes ?? Infinity));
      return {label:word(plant(seed)).vi+' đang lớn. '+harvestHint(g,earliest)};
    }
    const free=plots.find(k=>plotView(g,k).count<9);
    if (!free) return {label:'Ruộng đã đầy. Thu hoạch hoặc dọn cây chết để có ô trống.'};
    if (farm?.bag?.[seed]) return {label:'Gieo '+name+' ở '+stops[free].title,to:free};
    return {label:'Mua hạt '+name+' ★',to:'barn',page:'seeds'};
  }
  const bag=g.dodoWorld?.farm?.bag;
  if (id==='crops') {
    const urgent=plots.find(k=>plotView(g,k).urgent);
    if (urgent) return {label:'Cứu cây ở '+stops[urgent].title,to:urgent};
    const ripe=plots.find(k=>plotView(g,k).ready);
    if (ripe) return {label:'Đến '+stops[ripe].title+' thu hoạch',to:ripe};
    const dry=plots.find(k=>plotView(g,k).dry);
    if (dry) return {label:'Đến '+stops[dry].title+' tưới nước',to:dry};
    const dead=plots.find(k=>plotView(g,k).dead);
    if (dead) return {label:'Dọn cây chết ở '+stops[dead].title,to:dead};
    const free=plots.find(k=>plotView(g,k).count<9);
    if (free && seeds.some(k=>bag?.[k])) return {label:'Đến '+stops[free].title+' gieo hạt',to:free};
    if (!free || quest(g,id).targets.find(t=>t.key==='sow')?.done && plots.some(k=>plotView(g,k).count))
      return {label:'Cây đang lớn. Chọn ô đất để xem giờ thu hoạch.'};
    return {label:'Đi mua hạt giống',to:'barn',page:'seeds'};
  }
  const urgent=pens.find(k=>penView(g,k)?.missed===2);
  if (urgent) return {label:'Cho ăn ngay · '+stops[urgent].title,to:urgent};
  const ready=pens.find(k=>penView(g,k)?.ready);
  if (ready) return {label:'Đến '+stops[ready].title+' thu hoạch',to:ready};
  const young=pens.find(k=>bag?.[k]);
  if (young) return {label:'Đưa con giống đến '+stops[young].title,to:young};
  const hungry=pens.find(k=>penView(g,k)?.fed===false);
  if (hungry) return {label:'Đến '+stops[hungry].title+' cho ăn',to:hungry};
  const dead=pens.find(k=>penView(g,k)?.dead);
  if (dead) return {label:'Dọn '+stops[dead].title,to:dead};
  if (pens.some(k=>penView(g,k))) return {label:'Đã cho ăn hôm nay. Mai quay lại nhé!'};
  if (g.dodoWorld?.farm?.theft?.animal) return {label:'Tìm trộm để đưa vật nuôi về.'};
  return {label:'Đi mua con giống',to:'barn',page:'animals'};
}

export function BasketOrder({g,travel,action,act}:Pick<Props,'g'|'travel'|'action'> & {act?:Props['act']}) {
  const {t,short}=useReading();
  const basket=farmBasket(g);
  const {lines,payout,xp,title,ready,delivered}=basket;
  const missing=lines.filter(line=>line.have<line.count);
  const label='Đơn giỏ · '+title;
  return <div className={s.task}>
    <div className={s.status}><b>{t(delivered?'明天的订单':'今日礼篮',delivered?'Giỏ ngày mai · '+title:label)}</b>
      <small>¥{payout} · +{xp} XP</small>
    </div>
    {lines.map(({item,have,count})=><div className={s.status} key={item}>
      {action(produce[item].name)}
      <span data-done={have>=count}>{have}/{count} {have>=count?'✓':short('· 缺 ','· thiếu ')+(count-have)}</span>
    </div>)}
    {delivered ? <strong>{t("今天的礼篮已交货，可以准备下一篮了。","Đã giao giỏ hôm nay. Bạn có thể chuẩn bị giỏ tiếp theo.")}</strong> :
      !act ? <button type="button" className={s.main} onClick={()=>travel('barn','basket')}>
        {ready?t('去商店交货','Đủ hàng · Đến quầy giao giỏ'):t('查看订单','Xem đơn tại quầy')} · {lines.length-missing.length}/{lines.length}
      </button> : ready ? <button type="button" className={s.main}
        onClick={()=>act('basket','barn','Đã giao giỏ “'+title+'” · +¥'+payout+' · +'+xp+' XP')}>{short('交货','Giao cả giỏ')} · ¥{payout}</button> :
      <small>{t("订单可以保留到明天。备齐后再来交货。","Đơn được giữ qua ngày. Hãy để đủ hàng trong kho rồi quay lại giao cả giỏ.")}</small>}
  </div>;
}

export function FarmTasks({g,travel,meet,market,action}:Pick<Props,'g'|'travel'|'action'> & {market:()=>void;meet:(id:FarmQuestId)=>void}) {
  const {t,short}=useReading();
  return <>
    <h3>{t("农场任务","Nhiệm vụ nông trại")}</h3>
    <BasketOrder g={g} travel={travel} action={action}/>
    {farmQuestIds.map(id=>{
      const q=quest(g,id);
      const {to,label,page,market:toMarket}=nextTask(g,id);
      return <div className={s.task} key={id}>
        <div className={s.status}><b>{t(({harvest:'超市订单',crops:'种植',animals:'养殖'} as Record<string,string>)[id] ?? '养殖',q.name)} · {q.found}/{q.targets.length}</b>
          <small>+{q.xp} XP · +{money(q.coins)}</small></div>
        {q.targets.map(item=><span key={item.key} data-done={item.done}>{item.done?'✓':'○'} {t(item.phrase.text,item.phrase.vi)}</span>)}
        {q.status==='claimed' && <strong>{t("今天已领奖","Đã nhận thưởng hôm nay")}</strong>}
        {q.status==='ready' && <button type="button" className={s.main} onClick={()=>meet(id)}>{t("找多多领奖","Gặp Dodo nhận thưởng")}</button>}
        {(q.status==='active' || q.status==='available') && (toMarket ?
          <button type="button" className={s.main} onClick={market}>{t('去超市卖农产品',label)}</button> :
          to ? <button type="button" className={s.main} onClick={()=>travel(to,page)}>{t('去'+farmName(to),label)}</button> : <small>{short(g.dodoWorld?.farm?.theft?'寻找小偷':'查看生长情况，稍后再来。',label)}</small>)}
      </div>;
    })}
    <small>{t("进度会保留到明天。完成后回城找多多领奖。","Tiến độ được lưu qua ngày. Hoàn thành rồi về phố gặp Dodo nhận thưởng.")}</small>
  </>;
}
