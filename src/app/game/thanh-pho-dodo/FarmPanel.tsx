import { useState } from 'react';
import type { Phrase } from '../gameWords';
import { clock, money, word, type Game } from '../life/model';
import { total } from '../life/wallet';
import { farmKey, missingStock, trailStop, orderFor, pens, penView, plots, produce, products, type Cell,
  livestock, type Product } from './farm';
import { BasketOrder, FarmGrid, FarmShop, FarmTasks, type FarmPage } from './FarmActivities';
import { currentFarmWork } from './farmWork';
import type { FarmQuestId } from './quests';
import { journeyText, useReading } from './Reading';
import { farmName, stops, type WorkSpot } from './farmLayout';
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
const animalWords = {
  coop:['小鸡','母鸡','把两只小鸡放进鸡舍','捡两个鸡蛋','鸡窝里有鸡蛋了。'],
  pond:['鱼苗','鱼','放鱼苗','收两条鱼','鱼长大了。收获后记得再买鱼苗。'],
  dairy:['小牛','奶牛','把小牛带进牛棚','挤两瓶牛奶','可以挤奶了。'],
  sty:['小猪','寻菇猪','把小猪带进猪圈','捡两个蘑菇','猪在果园后面找到了蘑菇。'],
};
const activities = {
  pond:['捡铃铛','池塘边有一个车铃，蓝绳上还有三个结。'],
  orchard:['找货车','棚下的货车上有一根断掉的蓝绳。八号箱的树叶封条还在。'],
  barn:['装礼篮','从仓库里取出六件农产品，给奶奶准备宴会礼篮。'],
};
export function FarmPanel({g, say, send, player, spot, close, cell, page, travel, meet, market}: Props) {
  const {t,short}=useReading();
  const work=currentFarmWork(g);
  const farm = g.dodoWorld?.farm;
  const [hint, setHint] = useState(false);
  const [notice,setNotice] = useState({rev:-1,text:'',zh:''});
  const [wrong,setWrong] = useState(false);
  const crop = plots.find(k=>k===spot);
  const [tab,setTab]=useState<FarmPage>(page ?? 'seeds');
  const pen = pens.find(k=>k===spot);
  const animal = pen && penView(g,pen);
  const theft = farm?.theft;
  const job=festivalJob(g);
  const lost=theft && [
    theft.goods && name(theft.goods.item).text+' × '+theft.goods.count,
    theft.animal && animalWords[theft.animal.pen][theft.animal.herd.ready || theft.animal.herd.adult ? 1 : 0]+' × '+(['coop','pond'].includes(theft.animal.pen)?2:1)
  ].filter(Boolean).join(' · ');
  const receipts:Record<string,string>={
    buy:'购买成功', deliver:'已交货', sell:'已售出', basket:'礼篮已交货', sow:'播种成功', water:'已浇水', pick:'收获成功',
    gather:'已摘两份水果', raise:'开始饲养，记得喂食。', clear:'已清理', collect:'已收获两份农产品', feed:'今天已喂食',
    catch:'抓到小偷了！已找回 '+lost, trace:theft?.step===0?'脚印从柜台延伸出去。':'找到一块红头巾！', festival:'任务完成，请回城打开旅程。',
  };
  const target = theft && trailStop(theft);
  const missing = pen && theft?.animal?.pen===pen;
  const [investigating,investigate] = useState(false);
  const spec = pen && livestock[pen];
  const customer = orderFor(g.day);
  const delivered = farm?.delivered === g.day;
  const items = products.filter(k=>farm?.barn[k]);
  function act(verb:string, key:string, message:string, seed?:string) {
    setWrong(false);
    const reward=message.match(/ · [−+]([¥\d]).*$/)?.[0] ?? '';
    setNotice({rev:g.rev+1,text:message,zh:receipts[verb]+reward});
    send(farmKey(g,verb,key,seed,player));
  }
  function deliver(key:Product) {
    if (key !== customer) {
      setNotice({rev:-1,text:'',zh:''});
      setWrong(true);
      return;
    }
    act('deliver',key,'Đã giao đúng hàng · +¥'+(produce[key].price+15)+' · +30 XP');
  }
  const action = (text:string) => <button type="button" className={s.listen} onClick={()=>say(word(text))}>
    {t(word(text).text,word(text).vi,true)} ♫
  </button>;
  return <div className={s.shade} onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <section className={s.panel} aria-label={spot==='theft'?'Tìm trộm':spot==='tasks'?'Nhiệm vụ nông trại':stops[spot].title}>
      <div className={s.status}>
        <b>{short('第'+g.day+'天','Ngày '+g.day)} · {clock(g.time)} · {money(total(g.wallet))}</b>
        <button type="button" onClick={close} aria-label="Đóng hoạt động">✕</button>
      </div>
      {notice.text && notice.rev===g.rev && <p role="status" className={s.receipt}>{t(notice.zh,notice.text)}</p>}
      {work && spot==='tasks' && <div className={s.caseFile}>
        <b>{t(work.phrase,work.title)} · {work.done}/{work.count}</b>
        {work.done===work.count ? <p>{t('完成了！回城打开旅程，向小敏汇报。','Đã đủ. Ra phố và mở Hành trình để báo lại cho Tiểu Mẫn.')}</p> : <p>{t(journeyText(work.instruction),work.instruction)}</p>}
        {work.action.startsWith('market') && <button type="button" onClick={market}>{t("去超市","Đến siêu thị")}</button>}
      </div>}
      {job && (spot===job.spot || spot==='tasks') && <div className={s.caseFile}>
        <strong>{short('旅程','Hành trình')} {job.id} · {t(activities[job.spot][0],job.label)}</strong>
        <p>{t(activities[job.spot][1],job.detail)}</p>
        {job.goods.map(line=><span key={line.item}>{short(name(line.item).text,line.name)} · {line.have}/{line.count}
          {line.have>=line.count?' ✓':short(' · 缺 ',' · thiếu ')+(line.count-line.have)}</span>)}
        {!job.ready && <small>{t("分两天摘苹果和橙子，种胡萝卜和玉米，浇水后收获。卖掉或被偷的东西不算。","Hái táo và cam vào hai ngày khác nhau. Gieo, tưới rồi thu hoạch cà rốt và ngô. Đồ đã bán hoặc bị trộm sẽ không tính.")}</small>}
        {spot==='tasks' ? <button type="button" onClick={()=>travel(job.spot)}>{t('去'+farmName(job.spot),'Chỉ vị trí · '+stops[job.spot].title)}</button> :
          job.ready && <button type="button" className={s.main} onClick={()=>act('festival',job.spot,
            job.receipt+' Ra phố và mở Hành trình để tiếp tục.')}>{t(activities[job.spot][0],job.label)}</button>}
      </div>}
      {theft && target && (spot==='theft' || spot==='tasks' || spot===target || missing || investigating) &&
        <div className={s.caseFile}>
          <div className={s.status}>
            <strong>{t('找小偷 · 第'+theft.day+'天','Tìm trộm · Ngày '+theft.day)}</strong>
            <b>{theft.step}/2 {short('线索','manh mối')}</b>
          </div>
          <p className={s.alert}>{short('丢失物品 · '+lost,'Bị lấy mất · '+missingStock(theft))}</p>
          {spot===target && theft.step===2 ? <>
            <p>{t("戴红头巾的人躲在篱笆后面。袋子上有我们农场的标记！","Kẻ quàng khăn đỏ đang nấp sau hàng rào. Trên chiếc bao có dấu của trại mình!")}</p>
            {action('站住！把东西还给我！|Đứng lại! Trả đồ cho tôi!')}
            <button className={s.main} type="button" onClick={()=>act('catch',target,
              'Đã bắt được trộm! Lấy lại '+missingStock(theft)+'. '+(theft.animal?'Vật nuôi đã về '+stops[theft.animal.pen].title.toLowerCase()+'.':''))}>
              {t('抓住小偷，拿回东西','Bắt trộm và lấy lại đồ')}
            </button>
          </> : <>
            {theft.step===2 && <p>{t('一个戴红头巾的人跑过去了。','Một bóng người quàng khăn đỏ chạy qua.')}</p>}
            {action(tracks[target])}
            {spot===target ?
              <button type="button" className={s.main} onClick={()=>{
                investigate(true);
                act('trace',target,theft.step===0?'Dấu giày dẫn ra khỏi quầy.':'Tìm thấy mảnh khăn đỏ!');
              }}>{theft.step===0?t('查看脚印','Xem dấu giày'):t('在附近找找','Tìm quanh đây')}</button> :
              <button type="button" onClick={()=>travel(target)}>{t("在地图上标记线索","Gợi ý · Đánh dấu trên bản đồ")}</button>}
          </>}
          {spot!==target && <small>{t("到达后按 E 或点击地点。明天也可以继续找。","Đi đến nơi rồi bấm E hoặc chạm vào địa điểm. Có thể tìm tiếp vào hôm sau.")}</small>}
        </div>}
      {spot==='orchard' && <>
        <div className={s.status}><h3>{t("果园","Vườn quả")}</h3>{action('摘水果|Hái trái cây')}</div>
        {farm?.gathered===g.day ? <p>{t("今天已经摘过水果了，明天再来吧！","Hôm nay đã hái quả. Mai quay lại chọn một giỏ khác nhé!")}</p> : <>
          <p>{t("每天可以摘一篮水果，拿到商店或超市卖。","Mỗi ngày bạn được chọn một giỏ trái cây để bán tại quầy hoặc siêu thị.")}</p>
          <div className={s.seedList}>{(['apple','orange'] as const).map((k,i)=><div key={k}>
            <i className={s.preview} style={{backgroundPosition:((i+4)*-48)+'px -96px'}}/>
            {action(produce[k].name)}
            <button type="button" onClick={()=>act('gather',k,'Đã cất 2 '+name(k).vi.toLowerCase()+' vào kho · +15 XP')}>{t('摘'+name(k).text,'Hái '+name(k).vi.toLowerCase())}</button>
          </div>)}</div>
        </>}
      </>}
      {spot==='tasks' && <FarmTasks g={g} travel={travel} meet={meet} market={market} action={action}/>}
      {crop && <FarmGrid g={g} plot={crop} cell={cell} action={action} act={act} travel={travel}/>}
      {pen && spec && <>
        <div className={s.status}>
          <h3>{short(farmName(pen),stops[pen].title)}</h3>{action(spec.word)}
        </div>
        {missing ? <p>{t("这里给被偷的动物留着位置。寻找期间不计算饥饿天数。","Đang giữ chỗ cho vật nuôi bị trộm. Trong lúc bạn đi tìm, vật nuôi không bị tính thêm ngày đói.")}</p> : !animal ? <>
          <p>{t('每天喂一次，喂两天后，第三天来收'+name(spec.item).text+'。','Cho ăn mỗi ngày. Sau hai bữa ở hai ngày khác nhau, quay lại vào hôm sau để lấy '+name(spec.item).vi.toLowerCase()+'.')}</p>
          {farm?.bag?.[pen] ? <button type="button" className={s.main} onClick={()=>act('raise',pen,'Đã đưa con giống vào nuôi. Bạn có thể cho ăn ngay.')}>
            {t(animalWords[pen][2],spec.adopt)}
          </button> : <>
            <small>{t("还没有幼崽，去果园旁的商店看看吧。","Chưa có con giống. Ghé quầy giống bên cạnh vườn quả.")}</small>
            <button type="button" className={s.main} onClick={()=>travel('barn','animals')}>{t("标记商店","Chỉ vị trí mua con giống")}</button>
          </>}
        </> : animal.dead ? <>
          <p className={s.alert}>{t(animalWords[pen][animal.adult?1:0]+'连续三天没有吃东西，饿死了。',(animal.adult ? spec.adult : spec.young)+' đã chết sau 3 ngày liên tiếp không được cho ăn.')}</p>
          <button type="button" onClick={()=>act('clear',pen,'Đã dọn xong. Hãy mua con giống mới tại quầy.')}>
            {pen==='pond'?t('清理鱼塘','Dọn ao'):t('清理圈舍','Dọn chuồng')}
          </button>
        </> : <>
          <p>{t(animalWords[pen][animal.adult?1:0],animal.adult ? spec.adult : spec.young)} · {animal.feeds}/{animal.need} {short('顿','bữa')}</p>
          {animal.ready && <>
            <p>{t(animalWords[pen][4],spec.result)}</p>
            <button type="button" className={s.main} onClick={()=>act('collect',pen,'Đã cất 2 '+name(spec.item).vi.toLowerCase()+' vào kho · +15 XP')}>
              {t(animalWords[pen][3],spec.harvest)}
            </button>
          </>}
          {animal.fed ? <strong>{!animal.ready && animal.feeds===animal.need?t('明天就能收获了！','Ngày mai có thể thu hoạch!'):t('今天已经喂过了。','Đã cho ăn hôm nay.')}</strong>
            : <>
              <strong className={animal.missed?s.alert:undefined}>
                {t(animal.missed===2?'快饿死了！睡前一定要喂食。':animal.missed?'昨天没吃，饿坏了。':'今天还没吃东西。',animal.missed===2?'Sắp chết đói! Hãy cho ăn trước khi ngủ.':animal.missed?'Rất đói · Hôm qua chưa được ăn':'Đang đói · Hôm nay chưa ăn')}
              </strong>
              <button type="button" className={s.main} onClick={()=>act('feed',pen,'Đã cho ăn hôm nay.')}>{t(word(spec.word).text,spec.feed)}</button>
            </>}
          <small>{t("每天都要喂食，连续三天不喂会饿死。","Cho ăn mỗi ngày. Bỏ đói 3 ngày liên tiếp, vật nuôi sẽ chết.")}</small>
        </>}
      </>}
      {spot==='barn' && <>
        <div className={s.tabs} role="group" aria-label="Quầy giống và nông sản">
          {([['seeds','Hạt giống'],['animals','Con giống'],['sell','Bán hàng'],['basket','Đơn giỏ']] as const).map(([id,label])=>
            <button key={id} type="button" aria-pressed={tab===id}
              onClick={()=>{setTab(id);setNotice({rev:-1,text:'',zh:''})}}>{short({seeds:'种子',animals:'幼崽',sell:'出售',basket:'礼篮'}[id],label)}</button>)}
        </div>
        {tab==='basket' ? <BasketOrder g={g} travel={travel} action={action} act={act}/> :
        tab!=='sell' ? <FarmShop g={g} action={action} act={act} page={tab} travel={travel}/> : <>
        <h3>{t("农产品柜台","Quầy nông sản")}</h3>
        <small>{t("超市每件多付一元，也能整批收购。回城打开地图，选择超市出售农产品。","Siêu thị trả thêm ¥1 mỗi món và nhận cả lô. Ra phố, mở Bản đồ rồi chọn “Siêu thị · Bán nông sản”.")}</small>
        {delivered ? <strong>{t("今天已交货。明天会有新客人。","Đã giao đơn lẻ hôm nay. Ngày mai sẽ có khách mới.")}</strong> : <>
          <small>{t("选对商品，额外获得 ¥15 和 30 XP。","Chọn đúng món khách đặt để nhận thêm ¥15 và 30 XP.")}</small>
          {action(produce[customer].order+'|Khách muốn mua '+name(customer).vi.toLowerCase()+'.')}
          <button type="button" className={s.link} onClick={()=>setHint(!hint)}>{hint?'Khách đặt '+name(customer).vi.toLowerCase()+' · Ẩn gợi ý':short('看提示','Xem gợi ý')}</button>
          {wrong && <p role="alert">{t("选错了，商品还在仓库。再听一次吧。","Chưa đúng món. Hàng vẫn ở trong kho, bạn nghe lại nhé.")}</p>}
        </>}
        {!items.length && <p>{t("仓库是空的。去果园、农田或圈舍收获吧。","Kho còn trống. Ghé vườn quả, ruộng hoặc chuồng để lấy hàng.")}</p>}
        {items.map(k=><div key={k} className={s.stock}>
          <div>{action(produce[k].name)}<small>{short(name(k).text,name(k).vi)} × {farm?.barn[k]}</small></div>
          {!delivered && <button type="button" className={s.main} onClick={()=>deliver(k)}>{t("交一份","Giao 1")}</button>}
          <button type="button" onClick={()=>act('sell',k,'Đã bán 1 '+name(k).vi.toLowerCase()+' · +¥'+produce[k].price)}>{short('卖一份','Bán 1')} · ¥{produce[k].price}</button>
        </div>)}
        </>}
      </>}
      {!crop && <button type="button" className={s.resume} onClick={close}>{t("继续走走","Tiếp tục đi dạo")}</button>}
    </section>
  </div>;
}
