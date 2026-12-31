import { addTime, word, type Game } from '../life/model';
import { spending } from '../life/payment';
import { debit, receive } from '../life/wallet';
import { location, reached } from './cityLife';
import { enterOnFoot } from '../life/travel';
import { festivalPuzzle, festivalSolved } from './festival';
import { challenge, dailyId, restoreMail, waiting, type Mail } from './letters';
import { boutiqueAction, client, restoreBoutique, type Boutique } from './boutique';

export const seasonNames=['Xuân','Hạ','Thu','Đông'];
export const festivals=['Hội hoa xuân','Chợ cá mùa hè','Đêm đèn trăng','Lửa ấm mùa đông'];
export const fishNames=['Cá lam','Cá vàng','Cá ngọc','Cá đào'];
export const fishWords=['蓝鱼','金鱼','翡翠鱼','桃花鱼'];
export const jobIds=['cafe','market','fashion'] as const;
export type Gig=typeof jobIds[number];
export const shops=[
  {name:'Đèn lồng',price:65},{name:'Chậu hoa',price:90},{name:'Ghế bành',price:180},{name:'Xe đạp',price:360},
];
export const places:Record<string,string>={
  cafe:'Quán cà phê',market:'Siêu thị',fashion:'Tiệm quần áo',home:'Nhà số 18',park:'Công viên',
  florist:'Tiệm hoa',books:'Hiệu sách',bakery:'Tiệm bánh',station:'Bến xe',tea:'Quán trà',plaza:'Quảng trường',
};
export const locals=[
  {id:'1388',name:'Khả Khả',wish:1,birthday:4,sites:['bakery','cafe','tea','books'],text:'我喜欢金鱼。|Mình thích cá vàng.'},
  {id:'633',name:'Tiểu Châu',wish:0,birthday:39,sites:['station','market','bakery','park'],text:'我想养一条蓝鱼。|Mình muốn nuôi một con cá lam.'},
  {id:'1917',name:'Dì Hứa',wish:3,birthday:64,sites:['tea','fashion','florist','station'],text:'桃花鱼的颜色真漂亮！|Màu cá đào đẹp quá!'},
  {id:'606',name:'Tiểu Mẫn',wish:2,birthday:94,sites:['park','florist','books','tea'],text:'翡翠鱼像一块玉。|Cá ngọc trông như một viên ngọc.'},
];
export function localSite(g:Game,index:number) {
  const t=g.time;
  return locals[index].sites[t<480?0:t<720?1:t<1020?2:3];
}
export function calendar(day:number) {
  const yearDay=(day-1)%112+1;
  const index=Math.floor((yearDay-1)/28);
  const date=(yearDay-1)%28+1;
  return {index,name:seasonNames[index],date,yearDay,festival:date%7===0};
}

// Every activity must end before midnight. The board disables what no longer fits.
export const fitsToday=(g:Game,minutes:number)=>g.time+minutes<=1439;

// A fresh date only clears daily limits. The collection and contacts persist.
export type Seasons={
  boutique?:Boutique;
  mail:Mail;
  day:number; shifts:number[]; experience:number[]; catches:number; bag:number[]; album:number[];
  decor:number[]; bike:boolean; gifts:number[]; story:number; finales:number[]; medals:number[];
  retries:number; review:number; assisted:boolean; message:string;
};
function fit(value:unknown,max:number) {
  return typeof value==='number' && Number.isSafeInteger(value) && value>=0 && value<=max ? value : 0;
}
export function seasons(g:Game):Seasons {
  const raw=g.dodoSeasons;
  const today=raw?.day===g.day;
  const list=(data:unknown,n:number,max:number)=>Array.from({length:n},(_,i)=>fit(Array.isArray(data)?data[i]:0,max));
  const finales=list(raw?.finales,stories.length,2);
  const mail=restoreMail(raw?.mail,g.day,today);
  // Legacy saves kept the most recent choice but no date. Start its wait on upgrade.
  if(raw && raw.mail===undefined)finales.forEach((choice,i)=>{
    if(choice)mail.opened[2*i+choice-1]=g.day;
  });
  return {
    mail,
    ...(raw?.boutique?{boutique:restoreBoutique(raw.boutique,g.day)}:{}),
    day:g.day,shifts:list(today && raw?.shifts,3,3),experience:list(raw?.experience,3,g.day*3),
    catches:today?fit(raw?.catches,4):0,bag:list(raw?.bag,4,g.day*4),album:list(raw?.album,4,g.day*4),
    decor:list(raw?.decor,4,3),bike:raw?.bike===true && raw.decor?.[3]===1,
    gifts:list(raw?.gifts,4,g.day),story:today?fit(raw?.story,4):0,finales,
    medals:list(raw?.medals,4,g.day),retries:today?fit(raw?.retries,1000):0,review:fit(raw?.review,3),
    assisted:raw?.assisted!==false,
    message:today && typeof raw?.message==='string'?raw.message.slice(0,200):'',
  };
}
export function restoreSeasons(g:Game) {
  if(g.dodoSeasons===undefined)return g;
  const clean=seasons(g);
  return JSON.stringify(clean)===JSON.stringify(g.dodoSeasons)?g:{...g,dodoSeasons:clean};
}
const stories=[
  ['Ví tiền bên hồ','606','park','长椅上有一个钱包，里面有一张咖啡店的小票。|Trên ghế có chiếc ví kẹp hóa đơn quán cà phê.',
    'cafe','失主正在车站等车。|Người mất ví đang chờ xe ở bến.','station','Chủ ví muốn cảm ơn bạn.','Nhận tiền cảm ơn','Cùng Tiểu Mẫn đưa bác lên xe'],
  ['Bưu thiếp bị nhòe','633','market','明信片上画着一束花。|Trên thiệp có vẽ một bó hoa.',
    'florist','收信人每天都去书店。|Người nhận ngày nào cũng đến hiệu sách.','books','Tiểu Châu tìm được người nhận thư.','Nhận phí giao thư','Cùng viết thiệp trả lời'],
  ['Chiếc khăn màu đỏ','1917','fashion','小猫叼着围巾跑去了公园。|Một chú mèo tha khăn chạy ra công viên.',
    'park','树下有面包屑。|Có vụn bánh mì dưới gốc cây.','bakery','Chú mèo đang ủ ấm đàn con bằng khăn.','Nhận tiền thưởng từ bác chủ lò','Cùng dì Hứa may ổ mèo'],
  ['Tiếng chuông lạc nhịp','1388','cafe','铃声是从书店传来的。|Tiếng chuông vọng từ hiệu sách.',
    'books','有人把铃铛挂在茶馆门口了。|Có người treo chuông trước quán trà.','tea','Khả Khả nhận ra chuông gió của bà.','Nhận thưởng tìm đồ','Giúp treo lại chuông cùng Khả Khả'],
  ['Chuyến hàng dưới mưa','633','station','纸箱上写着服装店。|Trên thùng có ghi tiệm quần áo.',
    'fashion','雨衣要送去超市。|Áo mưa phải chuyển tới siêu thị.','market','Kịp chuyến hàng trước cơn mưa.','Lấy tiền công','Ở lại giúp phát áo mưa'],
  ['Bó hoa không tên','606','florist','纸条上有茶叶的香味。|Tờ giấy thoang thoảng mùi lá trà.',
    'tea','今天有人在公园过生日。|Hôm nay có người tổ chức sinh nhật trong công viên.','park','Đã tìm được chủ nhân bó hoa.','Nhận tiền giao hoa','Ở lại dự tiệc cùng Tiểu Mẫn'],
];
export function incident(g:Game) {
  const index=(g.day-1+Math.floor((g.day-1)/6))%stories.length;
  const [title,person,a,lineA,b,lineB,c,end,paid,friend]=stories[index];
  const progress=seasons(g).story;
  return {index,title,person,progress,sites:[a,b,c],clues:[lineA,lineB],end,paid,friend};
}
export const stockNames=['Hạt cà phê','Trà xanh','Sữa','Đá','Táo','Bánh mì','Trứng','Cà rốt','Hồng','Xanh','Vàng','Tím'];
const colors=['粉色','蓝色','黄色','紫色'];
const nouns=['个苹果','条面包','个鸡蛋','根胡萝卜'];
const units=['','一','两','三'];
export const sizes=['S','M','L','XL'];
export function ticket(g:Game,job:Gig) {
  const s=seasons(g);
  const slot=jobIds.indexOf(job);
  const round=s.shifts[slot];
  const n=(g.day-1)*7+round*5+slot*3;
  const level=Math.min(3,Math.floor(s.experience[slot]/3));
  const price=28+level*12+round*5;
  let target:number[],text:string,vi:string;
  if(job==='cafe'){
    const coffee=n%2===0;
    const milk=(n+1)%3,ice=(Math.floor(n/2)+1)%3;
    target=[coffee?1:0,coffee?0:1,milk,ice];
    text='我要一杯'+(coffee?'咖啡':'绿茶')+'，'+['不加奶','加一份奶','加两份奶'][milk]+'，'+['去冰','少冰','正常冰'][ice]+'。';
    vi=(coffee?'Cà phê':'Trà xanh')+' · '+milk+' phần sữa · '+ice+' phần đá.';
  }else if(job==='market'){
    target=[0,0,0,0];
    for(let j=0;j<Math.min(4,2+level+round);j++)target[(n+j)%4]=1+(j+n)%3;
    text='请给我'+target.map((q,i)=>q?units[q]+nouns[i]:'').filter(Boolean).join('、')+'。';
    vi=target.map((q,i)=>q?q+' × '+stockNames[i+4]:'').filter(Boolean).join(' · ');
  }else{
    const color=n%4;
    const from=1+(Math.floor(n/2)%2);
    const bigger=n%3!==1;
    const size=from+(bigger?1:-1);
    target=[color,size];
    text='这件'+colors[color]+'的'+sizes[from]+'码太'+(bigger?'小':'大')+'了，换'+(bigger?'大':'小')+'一号吧。';
    vi='Giữ màu '+stockNames[8+color].toLowerCase()+', đổi cỡ '+sizes[from]+(bigger?' lên':' xuống')+' một cỡ.';
  }
  return {slot,round,level,price,target,line:word(text+'|'+vi)};
}
export function fishing(g:Game){
  const count=seasons(g).catches;
  const {index}=calendar(g.day);
  const rare=g.time>=1080 || g.weather===1;
  const type=(index+count+(rare?1:0))%4;
  const center=22+((g.day*17+count*13)%57);
  const tolerance=seasons(g).assisted?16:10;
  return {type,center,tolerance,rare,count};
}
export function seasonKey(g:Game,action:string,site:string,value:string|number) {
  const p=location(site).point;
  return ['dodo','season',g.day,g.rev,action,site,p.x,p.y,value].join(':');
}
export function seasonAction(g:Game,key:string) {
  const [,,day,rev,action,site,x,y,v,...extra]=key.split(':');
  if (g.queue.length || g.report || g.route || g.bill || day!==String(g.day) || rev!==String(g.rev-1) ||
      extra.length || !v || !x || !y || !Object.hasOwn(places,site) || !reached(site,{x:+x,y:+y})) return false;
  const state=seasons(g);
  const cal=calendar(g.day);
  function finish(message:string,minutes=0,xp=0,yuan=0) {
    if(minutes && !fitsToday(g,minutes))return false;
    addTime(g,minutes);
    if(yuan)receive(g,message,yuan*10);
    g.xp+=xp;g.today.xp+=xp;
    state.message=message+(yuan?' · +¥'+yuan:'')+(xp?' · +'+xp+' XP':'');
    g.feedback=state.message;
    g.dodoSeasons=state;
    return true;
  }
  function bond(id:string,n:number) {
    const life=g.dodoLife??={runs:{},points:{},chats:{},owned:[],worn:[]};
    life.points[id]=(life.points[id]??0)+n;
  }
  if(action==='boutique')return boutiqueAction(g,state,site,v,finish,bond);
  const job=jobIds.find(j=>j===site);
  if(action==='sleep' && site==='home' && v==='confirm'){
    if(g.at!=='home' && !enterOnFoot(g,'home'))return false;
    delete g.cafeTable;
    g.time=Math.max(1320,g.time);
    g.report=true;
    return true;
  }
  if(action==='work' && job){
    if(job==='fashion'&&client(g,state).exchange)return false;
    const order=ticket(g,job);
    if(order.round>=3 || !/^[0-3](,[0-3])+$/.test(v) || v.split(',').length!==order.target.length)return false;
    if(v!==order.target.join(',')){
      state.retries=Math.min(1000,state.retries+1);
      state.review=order.slot+1;
      const i=order.target.findIndex((n,i)=>n!==Number(v.split(',')[i]));
      return finish('Khách nhắc bạn kiểm tra lại '+(job==='fashion'?(i?'cỡ áo':'màu áo'):stockNames[order.slot*4+i].toLowerCase())+'. Thử lại miễn phí nhé.');
    }
    state.shifts[order.slot]++;
    state.experience[order.slot]++;
    if(state.review===order.slot+1)state.review=0;
    g.work+=35;g.today.work+=35;g.chinese+=35;
    bond(locals[order.slot].id,2);
    return finish('Giao đúng đơn · +2 thân thiết',30,35,order.price);
  }
  if(action==='catch' && site==='park' && /^(\d|[1-9]\d|100)$/.test(v)){
    const f=fishing(g);
    if(f.count>=4 || Math.abs(+v-f.center)>f.tolerance)return false;
    state.catches++;state.bag[f.type]++;state.album[f.type]++;
    return finish('Câu được '+fishNames[f.type]+' · Đã cất vào giỏ',15,20);
  }
  const i=Number(v);
  if(action==='sell' && site==='market' && /^[0-3]$/.test(v) && state.bag[i]){
    state.bag[i]--;
    return finish('Bán '+fishNames[i],5,5,15+5*i);
  }
  if(action==='gift' && /^[0-3]$/.test(v) && localSite(g,i)===site && state.gifts[i]!==g.day){
    const person=locals[i];
    if (!state.bag[person.wish])return false;
    state.bag[person.wish]--;state.gifts[i]=g.day;
    const points=cal.yearDay===person.birthday?30:10;
    bond(person.id,points);
    return finish(person.name+' nhận quà · +'+points+' thân thiết',10,20);
  }
  if(action==='letter'){
    if(!/^(0|[1-9]\d?)\.[0-2]$/.test(v) || !fitsToday(g,15))return false;
    const [id,choice]=v.split('.').map(Number);
    const daily=id===dailyId;
    if(daily ? state.mail.dailyDone : !waiting(state.mail,g.day).includes(id))return false;
    const task=challenge(g,id);
    if(site!==task.at || choice!==task.answer)return false;
    if(daily)state.mail.dailyDone=true;
    else state.mail.completed[id]=g.day;
    const points=daily?3:8;
    bond(task.person,points);
    return finish(word(task.title).vi+' · +'+points+' thân thiết',15,daily?20:45,daily?15:30);
  }
  if(action==='case'){
    const event=incident(g);
    const step=state.story;
    if(event.sites[step]!==site)return false;
    if(step<2 && v==='look'){
      state.story++;
      return finish('Đã ghi manh mối '+(step+1)+'/2 vào sổ.',10,10);
    }
    if(step!==2 || !['pay','help'].includes(v))return false;
    const help=v==='help';
    state.story=help?4:3;state.finales[event.index]=help?2:1;
    const id=event.index*2+(help?1:0);
    state.mail.opened[id] ||= g.day;
    bond(event.person,help?15:3);
    return finish(event.title+(help?' · +15 thân thiết':' · +3 thân thiết'),15,50,help?0:65);
  }
  if(action==='festival' && site==='plaza' && cal.festival && state.medals[cal.index]!==g.day &&
      state.story>=3 && state.catches>0 && festivalSolved(festivalPuzzle(g.day),v)){
    state.medals[cal.index]=g.day;
    return finish('Huy hiệu · '+festivals[cal.index],30,90,100);
  }
  if(action==='buy' && site==='home' && /^[0-3]$/.test(v) && !state.decor[i]){
    const item=shops[i];
    if(spending(g)<item.price*10)return false;
    debit(g,item.name,item.price*10);
    state.decor[i]=1;
    if(i===3)state.bike=true;
    return finish('Đã mua '+item.name+' · −¥'+item.price);
  }
  if(action==='move' && site==='home' && /^[0-3]$/.test(v) && state.decor[i]){
    if(i===3){state.bike=!state.bike;return finish(state.bike?'Đã lên xe đạp':'Đã cất xe đạp')}
    state.decor[i]=state.decor[i]%3+1;
    return finish(shops[i].name+' · '+['','Phòng khách','Phòng ngủ','Cất trong kho'][state.decor[i]]);
  }
  if(action==='assist' && site==='home' && (v==='on'||v==='off') && state.assisted!==(v==='on')){
    state.assisted=v==='on';
    return finish(state.assisted?'Câu cá · Dễ':'Câu cá · Khó');
  }
  return false;
}
