import type { Game } from '../life/model';
import { spending } from '../life/payment';
import { debit } from '../life/wallet';
import type { Seasons } from './seasons';

export type Look = [number,number,number,number];
export const basics:Look=[0,1,1,0];
export const departments=['上衣|Áo','下装|Quần, váy','鞋子|Giày','配饰|Phụ kiện'];
export const rack=[
  ['白衬衫|Sơ mi trắng','蓝衬衫|Sơ mi xanh','粉色花衫|Áo hoa hồng','红色唐装|Áo Đường đỏ','绿色外套|Áo khoác xanh','紫色毛衣|Len tím','金色礼服|Áo tiệc vàng','梅花上衣|Áo hoa mai'],
  ['黑色长裤|Quần tây đen','牛仔裤|Quần bò','粉色短裙|Váy hồng','绿色短裙|Váy xanh','酒红色裙子|Váy đỏ rượu'],
  ['黑皮鞋|Giày da đen','白球鞋|Giày thể thao','短靴|Bốt nâu','红皮鞋|Giày đỏ'],
  ['不戴配饰|Không đeo','眼镜|Kính tròn','草帽|Mũ cói','围巾|Khăn quàng','挎包|Túi đeo'],
];
export const prices=[[65,55,50,85,75,70,90,95],[80,55,40,45,65],[45,35,60,50],[0,15,20,25,30]];
export const sizes=['S','M','L','XL'];
export const themes=['职场面试|Phỏng vấn','校园生活|Đến trường','春日约会|Hẹn hò','新春聚会|Đón Tết','雨中旅行|Du lịch ngày mưa','冬日散步|Dạo phố mùa đông','湖畔晚会|Dạ tiệc bên hồ','参加婚礼|Dự đám cưới','圣诞派对|Tiệc Giáng sinh'];
// Each row is also a sample look for the runway. A client specifies three pieces and a price ceiling.
export const samples:Look[]=[[0,0,0,1],[1,1,1,4],[2,2,1,2],[3,4,3,4],[4,1,2,4],[5,0,2,3],[6,4,3,1],[2,3,0,4],[3,3,3,3]];
export const clients=['小林|Tiểu Lâm','安安|An An','美美|Mỹ Mỹ','丽丽|Lệ Lệ','小夏|Tiểu Hạ','冬梅|Đông Mai','乐乐|Lạc Lạc','小兰|Tiểu Lan','阿雪|A Tuyết'];
const openings=[
  '我明天要去面试。|Mai mình đi phỏng vấn.',
  '开学了，我想买一套上学穿的衣服。|Năm học mới rồi, mình muốn mua đồ đi học.',
  '周末我要去约会。|Cuối tuần mình có hẹn.',
  '过年了，想穿得喜庆一点。|Mình muốn mặc thật rực rỡ đón Tết.',
  '下雨了，我还要去旅行。|Trời mưa mà mình vẫn phải đi du lịch.',
  '天气很冷，我想去散步。|Trời lạnh, mình muốn đi dạo.',
  '今晚我要参加湖边的晚会。|Mình có tiệc bên hồ tối nay.',
  '明天是姐姐的婚礼，我想穿裙子。|Mai chị mình cưới, mình muốn mặc váy.',
  '圣诞派对快开始了！|Tiệc Giáng sinh sắp bắt đầu rồi!',
];
export const ranks=['Học việc','Bán hàng','Tư vấn phối đồ','Thợ may','Quản lý','Nhà thiết kế','Chủ thương hiệu'];
export const questions=['您想穿什么？|Bạn muốn mặc gì?','您平时穿多大码？|Bạn thường mặc cỡ nào?','您的预算是多少？|Ngân sách của bạn là bao nhiêu?'];
export const patterns=['白衬衫|Sơ mi trắng','绿色外套|Áo khoác xanh','紫色毛衣|Áo len tím'];
export const label=(s:string)=>s.split('|')[1];
export const price=(look:Look)=>look.reduce((sum,id,i)=>sum+prices[i][id],0);
export type Receipt={day:number; guest:number; look:Look; size:number; paid:number; profit:number; change:number; exchange:boolean};
export type Boutique={
  stock:number[]; owned:number[]; wearing?:Look; pet:number; designs:Look[]; reputation:number;
  history:Receipt[]; sold:number; takings:number; costs:number; showWeek:number; score:number;
  brand:number; helper:boolean; jobDay:number; promised:number; resolved:number; taskDay:number; petOwned:number[];
};
const num=(v:unknown,max:number)=>typeof v==='number' && Number.isSafeInteger(v) && v>=0 && v<=max;
export const sku=(i:number,id:number)=>i*10+id;
export function validLook(v:unknown):v is Look {
  return Array.isArray(v)&&v.length===4&&rack.every((items,i)=>num(v[i],items.length-1));
}
const starter=basics.map((id,i)=>sku(i,id));
export const weekOf=(day:number)=>Math.ceil(day/7);
export function restoreBoutique(raw:Boutique|undefined,day:number):Boutique {
  const n=(v:unknown,limit=100000000)=>num(v,limit)?Number(v):0;
  const owned=new Set(starter);
  if(Array.isArray(raw?.owned))for(const x of raw.owned){
    if(num(x,39)&&rack[Math.floor(x/10)]?.[x%10])owned.add(x);
  }
  const wearing=raw?.wearing;
  return {
    stock:rack[0].map((_,i)=>raw ? n(raw.stock?.[i],12) : 2),
    owned:[...owned],...(validLook(wearing)&&wearing.every((id,i)=>owned.has(sku(i,id)))?{wearing}:{}),
    pet:n(raw?.pet,2),petOwned:[0,1,2].filter(i=>!i||raw?.pet===i||Array.isArray(raw?.petOwned)&&raw.petOwned.includes(i)),
    designs:Array.isArray(raw?.designs)?raw.designs.filter(validLook).slice(0,4):[],
    reputation:raw? n(raw.reputation,100):50,
    history:Array.isArray(raw?.history)?raw.history.filter(r=>r&&num(r.day,day)&&r.day>0&&num(r.guest,clients.length-1)&&validLook(r.look)
      &&num(r.size,r.exchange?2:3)&&num(r.paid,500)&&num(r.change,500)&&num(r.profit,160)&&typeof r.exchange==='boolean').slice(0,12):[],
    sold:n(raw?.sold,day*3),takings:n(raw?.takings),costs:n(raw?.costs),
    showWeek:n(raw?.showWeek,weekOf(day)),score:n(raw?.score,100),brand:n(raw?.brand,2),helper:raw?.helper===true,
    jobDay:n(raw?.jobDay,day),promised:n(raw?.promised,day),resolved:n(raw?.resolved,day),taskDay:n(raw?.taskDay,day),
  };
}
export function boutiqueRank(g:Game,b:Boutique) {
  const m=g.dodoMissions50;
  const count=m?.path==='fashion'?m.completed.length:m?.pausedCareers?.fashion??0;
  return Math.min(6,Math.max(0,Math.floor((count-5)/5),Math.floor(b.sold/3)));
}
export const weekend=(day:number)=>day%7===6||day%7===0;
export const runwayTheme=(day:number)=>weekOf(day)%16===0?8:weekOf(day)%16===2?3:(weekOf(day)-1)%8;
export const collection=(day:number)=>[2,1,4,5][Math.floor((day-1)/28)%4];
export const editPrice=(id:number)=>6+Math.floor(prices[0][id]/10);
export const offers=['按原价|Giá niêm yết','减十元|Giảm ¥10','减二十元|Giảm ¥20'];
export const phrase=(part:number,id:number)=>rack[part][id].split('|')[0];
export function client(g:Game,state:Seasons) {
  const slot=state.shifts[2];
  const b=state.boutique??restoreBoutique(undefined,g.day);
  const exchange=b.promised>0&&b.promised<g.day&&b.resolved<b.promised&&slot===0
    ?b.history.find(r=>r.day===b.promised&&r.exchange):undefined;
  const day=g.day-1;
  const festival=day%112>=105?8:day%112<7?3:undefined;
  const guest=exchange?.guest??(slot===0&&day===0?0:slot===1&&g.weather===1?4:
    slot===2&&day%2===1?festival??collection(g.day):(day*3+slot)%8);
  const sample=samples[guest];
  const size=exchange ? (exchange.size+1) : 1+(guest%3);
  const prior=b.history.find(r=>r.guest===guest);
  const tight=!exchange&&slot===0;
  const bargain=!exchange&&slot===1;
  const vip=!exchange&&slot===2;
  // A repeat visit after the first week can call for a different colour.
  const alternate=day>=7&&Math.floor(day/7)%2===1;
  const required:Look=exchange?.look??[alternate?[1,0,5,3,4,4,7,6,3][guest]:sample[0],
    sample[1],sample[2],vip?sample[3]:0];
  const budget=guest===0&&slot===0&&!exchange?200:price(required)+(bargain?-10:vip?0:10);
  const want=required.map((v,i)=>i===3&&!v?'':phrase(i,v)).filter(Boolean).join('、');
  const names=required.map((v,i)=>i===3&&!v?'':label(rack[i][v])).filter(Boolean).join(', ');
  const regular=tight?size-1:size;
  const answers=[
    '我想试试'+want+'。|Mình muốn thử '+names.toLowerCase()+'.',
    '我穿'+sizes[regular]+'码。|Mình mặc cỡ '+sizes[regular]+'.',
    '预算是'+budget+'元。'+(bargain?'能便宜一点吗？':'')+'|Mình có ¥'+budget+(bargain?', có thể giảm giá không?':'.'),
  ];
  const intro=exchange?'上次买的衣服太紧了，能换大一号吗？|Bộ lần trước chật quá, đổi giúp mình lên một cỡ nhé?':
    prior?'我又来了！'+openings[guest].replace('|','|Mình lại ghé đây! '):openings[guest];
  if(exchange)answers[2]='只换尺码，不用补钱吧？|Chỉ đổi cỡ, không cần bù tiền phải không?';
  return {guest,slot,answers,intro,prior,required,budget,tight,bargain,vip,size,regular,exchange};
}
export type Client=ReturnType<typeof client>;
export function quote(c:Client,look:Look,size:number,offer:number,b:Boutique) {
  const paid=price(look)-10*offer;
  const cash=Math.ceil((paid+1)/50)*50;
  const missing=c.required.findIndex((v,i)=>(i<3||v!==0||c.exchange)&&v!==look[i]);
  const exchange=!!c.exchange;
  const due=exchange?0:cash-paid;
  const rush=!b.stock[look[0]]&&!exchange;
  const deferred=c.tight&&size===c.regular;
  const issue=missing!==-1?'Kiểm tra lại '+label(departments[missing]).toLowerCase()+' theo lời khách.':
    paid>c.budget?'Vượt ngân sách. Thử bớt phụ kiện hoặc giảm giá.':
    size!==c.size&&!deferred?'Chưa vừa. Thử cỡ '+sizes[c.size]+'.':'';
  return {issue,paid,cash,due,rush,deferred};
}
export function runwayScore(g:Game,look:Look,answer:number) {
  const theme=runwayTheme(g.day);
  const example=samples[theme];
  const weather=g.weather===1?4:collection(g.day);
  return [look[0]===example[0]||look[0]===7?30:0,look[1]===example[1]?20:0,
    look[2]===samples[weather][2]?15:0,look[3]===example[3]?15:0,answer===theme?20:0];
}
export const jobs=[
 ['客人把包忘在店里了。|Khách quên túi. Chọn cách xử lý.','联系失主|Liên hệ chủ túi','自己留下|Giữ lại','谢谢你帮我找到包！|Cảm ơn bạn đã tìm lại túi!'],
 ['裙子破了。|Váy bị rách. Cần dụng cụ gì?','针和线|Kim và chỉ','卷尺|Thước dây','补好了，谢谢！|Váy được vá xong rồi!'],
 ['校队要订十二件队服，每包三件。|Đội trường đặt 12 áo, mỗi gói 3 chiếc.','四包|Bốn gói','三包|Ba gói','明天就来取货。|Ngày mai đội sẽ đến lấy.'],
 ['两位客人想买最后一件外套。|Hai khách muốn mua chiếc áo khoác cuối cùng.','帮另一位预订|Đặt trước cho khách còn lại','卖给两个人|Bán cùng một chiếc cho cả hai','我愿意等。|Tôi sẵn lòng đợi.'],
 ['这件衣服太贵了。|Giá cao quá. Khách muốn mặc cả.','我给您打九折。|Tôi giảm 10% cho bạn.','我给您加价。|Tôi tăng giá cho bạn.','谢谢，下次还来！|Cảm ơn, lần sau mình lại ghé!'],
 ['今天下雨，哪种衣服好卖？|Ngày mưa, món nào dễ bán?','防水外套|Áo khoác chống nước','草帽|Mũ cói','外套很快就卖完了。|Áo khoác đã bán rất nhanh.'],
];
export const jobIndex=(g:Game)=>g.weather===1?5:(g.day-1)%5;
export const brands=['多多衣橱|Tủ đồ DoDo','湖边裁缝店|Nhà may bên hồ','小雪设计|Thiết kế Tiểu Tuyết'];
type Finish=(message:string,minutes?:number,xp?:number,yuan?:number)=>boolean;
export function boutiqueAction(g:Game,state:Seasons,site:string,v:string,finish:Finish,bond:(id:string,n:number)=>void) {
  const b=state.boutique=restoreBoutique(state.boutique,g.day);
  const [op,...parts]=v.split('.');
  if(parts.some(n=>! /^(0|[1-9]\d{0,3})$/.test(n)))return false;
  const a=parts.map(Number);
  const [id]=a;
  const outfit=a.slice(0,4);
  const rank=boutiqueRank(g,b);
  function pay(yuan:number,title:string){
    if(spending(g)<yuan*10)return false;
    debit(g,title,yuan*10);
    return true;
  }
  function reputation(delta:number){b.reputation=Math.max(0,Math.min(100,b.reputation+delta))}
  if(site!=='fashion'&&site!=='home')return false;
  if(op==='wear'&&a.length===4&&validLook(outfit)&&outfit.every((x,i)=>b.owned.includes(sku(i,x)))){
    b.wearing=outfit;
    return finish('Đã thay đồ cho Tiểu Tuyết.');
  }
  if(op==='reset'&&!a.length){delete b.wearing;return finish('Đã mặc lại đồ ban đầu.')}
  if(op==='pet'&&a.length===1&&num(id,2)){
    if(!b.petOwned.includes(id)){
      if(site==='home'||!pay(8,'Phụ kiện Mướp'))return false;
      b.petOwned.push(id);
    }
    b.pet=id;
    return finish('Đã đổi phụ kiện cho Mướp.');
  }
  if(site!=='fashion')return false;
  if(op==='buy'&&a.length===2&&rack[id]?.[a[1]]){
    const key=sku(id,a[1]);
    if(b.owned.includes(key)||(id===0&&a[1]===7)||!pay(prices[id][a[1]],'Tủ đồ cá nhân'))return false;
    b.owned.push(key);
    return finish('Đã thêm '+label(rack[id][a[1]])+' vào tủ đồ.');
  }
  if(op==='stock'&&a.length===1&&rack[0][id]&&b.stock[id]<12&&pay(editPrice(id),'Nhập áo')){
    b.stock[id]++;b.costs+=editPrice(id);
    return finish('Đã nhập thêm một áo.',5);
  }
  if(op==='design'&&a.length===4&&validLook(outfit)){
    b.designs=[outfit,...b.designs.filter(x=>x.join()!==outfit.join())].slice(0,4);
    return finish('Đã trưng bày mẫu trên ma-nơ-canh.');
  }
  if(op==='brand'&&a.length===1&&brands[id]&&rank>=5){
    b.brand=id;return finish('Đã thay biển hiệu.');
  }
  if(op==='staff'&&rank>=4&&!b.helper&&!a.length&&pay(80,'Thuê trợ lý')){
    b.helper=true;b.costs+=80;
    return finish('Trợ lý sẽ hỗ trợ quầy mỗi ngày.');
  }
  if(op==='job'&&a.length===2&&id===jobIndex(g)&&a[1]===0&&b.jobDay!==g.day){
    b.jobDay=g.day;reputation(3);
    return finish(label(jobs[id][3]),10,15,12);
  }
  if(op==='sew'&&a.length===4&&num(id,2)&&a[1]===id+1&&a[2]===3-id&&a[3]===2&&b.taskDay!==g.day&&b.stock[[0,4,5][id]]<12){
    b.taskDay=g.day;
    const item=[0,4,5][id];b.stock[item]=Math.min(12,b.stock[item]+1);
    return finish('May xong '+label(patterns[id])+' · +1 vào kho',15,20);
  }
  if(op==='show'&&a.length===5&&validLook(outfit)&&num(a[4],themes.length-1)&&weekend(g.day)&&b.showWeek!==weekOf(g.day)){
    const score=runwayScore(g,outfit,a[4]).reduce((sum,n)=>sum+n,0);
    b.showWeek=weekOf(g.day);b.score=score;
    if(score>=85&&!b.owned.includes(7))b.owned.push(7);
    reputation(Math.floor(score/10));
    return finish('Sàn diễn · '+score+'/100'+(score>=85?' · Áo hoa mai':''),30,score,Math.floor(score/2));
  }
  if(op!=='sale'||a.length!==7||!validLook(outfit)||!num(a[4],3)||!num(a[5],2)||state.shifts[2]>=3)return false;
  const customer=client(g,state);
  const [size,offer,change]=a.slice(4);
  const q=quote(customer,outfit,size,offer,b);
  if(q.issue||q.due!==change||customer.exchange&&offer!==0)return false;
  const replacement=!!customer.exchange;
  if(!replacement&&b.stock[id])b.stock[id]--;
  if(q.deferred)b.promised=g.day;
  if(replacement)b.resolved=b.promised;
  const bonus=(customer.vip?8:0)+(b.helper?5:0)+(b.reputation>=65?5:0)+(rank===6?10:rank);
  const profit=replacement?15:Math.max(5,36+bonus+customer.slot*5-10*offer-(q.rush?18:0)-(q.deferred?12:0));
  reputation(q.deferred?-8:replacement?6:4);
  b.sold++;
  const paid=replacement?0:q.paid;
  b.takings+=paid;
  b.history.unshift({day:g.day,guest:customer.guest,look:outfit,size,paid,profit,change,exchange:q.deferred});
  b.history=b.history.slice(0,12);
  state.shifts[2]++;state.experience[2]++;
  if(state.review===3)state.review=0;
  g.work+=35;g.today.work+=35;g.chinese+=35;
  bond('1917',2);
  return finish(q.deferred?'Khách sẽ quay lại đổi cỡ ngày mai · −8 uy tín':replacement?'Đã đổi đúng cỡ · +6 uy tín':'Khách hài lòng · +4 uy tín',30,35,profit);
}
