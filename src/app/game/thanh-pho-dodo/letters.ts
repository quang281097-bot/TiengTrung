import type { Game } from '../life/model';
import { shuffled } from '../life/recall';

// Stable pairs match the six street stories, fee first, then helping out.
// Only dates are saved. Text, routes and answers always come from this catalog.
type Letter = {
  person:string; at:string; title:string; prompt:string; options:string[]; reply:string;
};
function letter(person:string,at:string,title:string,prompt:string,options:string[],reply:string):Letter {
  return {person,at,title,prompt,options,reply};
}
export const sequels = [
  letter('606','cafe','遗失的车票|Vé xe thất lạc',
    '你领过谢礼了吧？失主又来电话了。请找找小票下面的车票。|Bạn nhận tiền cảm ơn rồi nhỉ? Chủ ví vừa gọi. Tìm vé xe dưới hóa đơn nhé.',
    ['车票|Vé xe','钱包|Ví tiền','钥匙|Chìa khóa'],'车票找到了，他赶上车了！|Tìm thấy vé rồi, bác ấy đã kịp chuyến xe!'),
  letter('606','park','远方的来信|Lá thư phương xa',
    '还记得我们送上车的爷爷吗？他寄来了家乡的照片。请把照片放在长椅上。|Nhớ bác mình đưa lên xe không? Bác gửi ảnh quê nhà. Đặt ảnh lên ghế dài nhé.',
    ['长椅|Ghế dài','树下|Dưới cây','桥上|Trên cầu'],'爷爷说下次要带我们去看海。|Bác bảo lần sau sẽ dẫn chúng mình đi ngắm biển.'),
  letter('633','station','第二封信|Lá thư thứ hai',
    '上次你收了送信费，这次也帮忙吧。请把信交给穿蓝衣服的司机。|Lần trước bạn nhận phí đưa thư, lần này giúp tiếp nhé. Giao thư cho tài xế mặc áo xanh dương.',
    ['蓝衣服|Áo xanh dương','白衣服|Áo trắng','黄衣服|Áo vàng'],'司机收到信了，他说你送得真快！|Bác tài nhận thư rồi, bác khen bạn nhanh thật!'),
  letter('633','florist','回信里的花|Hoa trong thư hồi âm',
    '我们一起写的明信片有回信了！对方想要两朵白花。|Tấm thiệp mình viết chung có hồi âm rồi! Người ấy muốn hai bông hoa trắng.',
    ['两朵白花|Hai hoa trắng','两朵红花|Hai hoa đỏ','一朵白花|Một hoa trắng'],'白花已经夹在书里了，谢谢你。|Mình đã ép hoa trắng vào sách, cảm ơn bạn.'),
  letter('1917','bakery','面包店的小客人|Vị khách nhỏ ở tiệm bánh',
    '还记得给你奖金的面包师吗？他想给小猫准备一碗水。|Nhớ bác thợ bánh đã thưởng cho bạn không? Bác muốn chuẩn bị một bát nước cho mèo con.',
    ['一碗水|Một bát nước','一杯茶|Một ly trà','一碗饭|Một bát cơm'],'现在小猫每天都来店门口喝水。|Giờ ngày nào mèo con cũng tới cửa tiệm uống nước.'),
  letter('1917','fashion','猫窝的新主人|Chủ mới của ổ mèo',
    '我们缝的猫窝住满了！再找一块柔软的黄布吧。|Ổ mèo mình may đầy rồi! Tìm thêm một mảnh vải vàng mềm nhé.',
    ['软黄布|Vải vàng mềm','硬黄布|Vải vàng cứng','软红布|Vải đỏ mềm'],'小猫在新窝里睡着了。|Mèo con ngủ trong ổ mới rồi.'),
  letter('1388','books','铃声的秘密|Bí mật tiếng chuông',
    '你拿到找铃铛的奖金了吧？店主想知道哪本书介绍风铃。|Bạn nhận thưởng tìm chuông rồi nhỉ? Chủ tiệm muốn biết sách nào giới thiệu chuông gió.',
    ['《风铃的故事》|Chuyện chuông gió','《雨声》|Tiếng mưa','《小鸟》|Chim nhỏ'],'原来奶奶的风铃是手工做的！|Hóa ra chuông gió của bà làm bằng tay!'),
  letter('1388','tea','风铃下的茶会|Tiệc trà dưới chuông gió',
    '我们挂的风铃响了！奶奶请你喝茶，帮我摆三个杯子吧。|Chuông gió mình treo reo rồi! Bà mời bạn uống trà, giúp mình bày ba cái cốc nhé.',
    ['三个杯子|Ba cốc','两把茶壶|Hai ấm trà','四个杯子|Bốn cốc'],'奶奶给你留了窗边的座位。|Bà dành cho bạn chỗ ngồi bên cửa sổ.'),
  letter('633','market','少了一箱|Thiếu một thùng',
    '上次的运费已经结清了。这次订了五箱雨衣，只来了三箱。还差几箱？|Tiền công chuyến trước đã trả đủ. Lần này đặt năm thùng áo mưa, mới có ba. Thiếu mấy thùng?',
    ['两箱|Hai thùng','三箱|Ba thùng','八箱|Tám thùng'],'两箱都补上了，账对了！|Đã giao bù hai thùng, sổ sách khớp rồi!'),
  letter('633','station','雨后的彩虹|Cầu vồng sau mưa',
    '那天你帮忙发雨衣，孩子们画了彩虹送给你。去取绿色的信封吧！|Hôm ấy bạn giúp phát áo mưa, lũ trẻ vẽ cầu vồng tặng bạn. Lấy phong bì xanh lá nhé!',
    ['绿色|Xanh lá','蓝色|Xanh dương','红色|Đỏ'],'看，彩虹下面穿雨衣的人就是你！|Nhìn kìa, người mặc áo mưa dưới cầu vồng là bạn đấy!'),
  letter('606','florist','花店的新订单|Đơn mới của tiệm hoa',
    '你上次送花很准时。今天请先包玫瑰，再包百合。先包什么？|Lần trước bạn giao hoa rất đúng giờ. Hôm nay gói hồng rồi đến ly. Gói hoa nào trước?',
    ['玫瑰|Hoa hồng','百合|Hoa ly','菊花|Hoa cúc'],'这束玫瑰是送给你的。|Bó hồng này dành tặng bạn.'),
  letter('606','bakery','生日合照|Ảnh tiệc sinh nhật',
    '你留下来参加了生日会，还记得吗？请找出我们一起切蛋糕的照片。|Bạn đã ở lại dự sinh nhật, còn nhớ chứ? Hãy tìm ảnh mình cùng cắt bánh.',
    ['切蛋糕|Cắt bánh','吹蜡烛|Thổi nến','拆礼物|Mở quà'],'我把我们的合照贴在墙上了！|Mình đã dán ảnh của chúng mình lên tường!'),
];

export type Mail = { opened:number[]; completed:number[]; dailyDone:boolean };
export function restoreMail(raw:Mail|undefined,day:number,today:boolean):Mail {
  const dates=(values:unknown)=>sequels.map((_,i)=>{
    const n=Array.isArray(values)?values[i]:0;
    return Number.isSafeInteger(n) && n>0 && n<=day ? n : 0;
  });
  const opened=dates(raw?.opened);
  const completed=dates(raw?.completed).map((n,i)=>opened[i] && n>=due(opened[i],i)?n:0);
  return {opened,completed,dailyDone:today && raw?.dailyDone===true};
}
export const due=(day:number,id:number)=>day+1+Math.floor(id/2)%3;
export function waiting(mail:Mail,day:number) {
  return sequels.map((_,i)=>i).filter(i=>mail.opened[i] && !mail.completed[i] && due(mail.opened[i],i)<=day)
    .sort((a,b)=>mail.opened[a]-mail.opened[b]);
}

// Two different sets alternate so yesterday's errand can't appear again.
// Vary the requested object as well as the position of the answer.
const errands=[
  ['1388','cafe','客人改了主意|Khách đổi ý','客人刚打来电话，改成|Khách vừa gọi điện, đổi sang','热茶|Trà nóng','冰咖啡|Cà phê đá','牛奶|Sữa'],
  ['633','market','临时补货|Bổ sung hàng gấp','货架空了，快补上|Kệ trống rồi, bổ sung ngay','苹果|Táo','面包|Bánh mì','鸡蛋|Trứng'],
  ['1917','fashion','演出前十分钟|Mười phút trước giờ diễn','演员忘带了|Diễn viên quên mang','红裙子|Váy đỏ','白衬衫|Sơ mi trắng','黑裤子|Quần đen'],
  ['606','park','湖边的脚印|Dấu chân bên hồ','我在湖边发现了脚印，像是|Mình thấy dấu chân bên hồ, hình như là','小猫|Mèo con','小狗|Chó con','鸭子|Vịt'],
  ['1388','tea','茶馆猜谜|Đố vui ở quán trà','听声音，窗外传来的是|Nghe kìa, ngoài cửa sổ là','雨声|Tiếng mưa','鸟叫声|Tiếng chim','风铃声|Tiếng chuông gió'],
  ['633','station','最后一班车|Chuyến xe cuối','车换站台了，快去|Xe đổi bến rồi, đến ngay','一号站台|Bến số 1','二号站台|Bến số 2','三号站台|Bến số 3'],
  ['1917','books','书里的秘密|Bí mật trong sách','我在书里藏了|Mình giấu trong sách','一张照片|Một tấm ảnh','一片树叶|Một chiếc lá','一封信|Một lá thư'],
  ['606','bakery','神秘的早餐|Bữa sáng bí mật','今天的秘密食材是|Nguyên liệu bí mật hôm nay là','草莓|Dâu tây','南瓜|Bí đỏ','玉米|Ngô'],
];
export function errand({day,weather}:Pick<Game,'day'|'weather'>) {
  const n=Math.floor((day-1)/2);
  const slot=shuffled([0,1,2,3],Math.floor(n/4)+17)[n%4]*2+(day-1)%2;
  const [person,at,title,intro,...items]=errands[slot];
  const options=shuffled(items,day*37+weather+1);
  const [zh,vi]=intro.split('|'),[item,label]=options[0].split('|');
  return letter(person,at,title,zh+item+'。|'+vi+' '+label.toLowerCase()+'.',options,'你来得正好！谢谢！|Bạn đến đúng lúc quá! Cảm ơn nhé!');
}
export const dailyId=sequels.length;
export function challenge(g:Game,id:number) {
  const entry=id===dailyId?errand(g):sequels[id];
  const choices=shuffled(entry.options,g.day*19+id+1);
  return {...entry,choices,answer:choices.indexOf(entry.options[0])};
}
export function memory(g:Game,person:string) {
  const mail=g.dodoSeasons?.mail;
  if(!mail)return;
  let recent=0, line:string|undefined;
  sequels.forEach((entry,i)=>{
    const day=mail.completed[i] || mail.opened[i];
    if(entry.person!==person || !day || day<recent)return;
    recent=day;
    line=mail.completed[i]?entry.reply:g.day>=due(day,i)?entry.prompt:
      i%2?'谢谢你留下来帮我，过几天给你写信。|Cảm ơn bạn đã ở lại giúp mình. Mình sẽ gửi thư sớm nhé.':
      '上次的报酬收到了吧？有新工作我会写信给你。|Bạn nhận được tiền công rồi nhỉ? Có việc mới mình sẽ viết thư nhé.';
  });
  return line;
}
