import { goods, orderLine } from '../life/kitchen';
import { word } from '../life/model';
import { shuffled } from '../life/recall';
import { farmWork } from './farmWork';
import { professions, tradeStages, type Trade } from './professions';
import type { Mission50, Mission50Step } from './missions50';

type Retail = Exclude<Trade,'farm'>;
export type StockLine = { key:string; label:string; price:number; count:number };
const markets=[
  'Quầy trái cây','Kệ rau buổi sớm','Sữa cho khách quen','Giỏ đồ gia dụng','Bữa sáng của bà Lâm',
  'Đơn mì trứng','Túi đồ dã ngoại','Giỏ nước ép','Hộp quà nhiệt đới','Đơn cho bếp trường',
  'Tính tiền quầy bánh','Khách mua gia vị','Đơn hàng đông lạnh','Quầy đồ uống','Đối soát cuối ca',
  'Kiểm kho gạo','Lô hàng vệ sinh','Nhận rau củ','Kệ dầu ăn','Sắp hàng theo phiếu',
  'Đổi nước trái cây','Bổ sung đồ thiếu','Giỏ bánh cuối tuần','Thay món trong đơn','Quà cho khách quen',
  'Bếp ăn trường học','Ca trực đêm','Đơn cho tiệm bánh','Tiệc sinh nhật','Đơn cho đoàn thể thao',
  'Lập kệ điểm tâm','Quà cho hàng xóm','Dự trữ ngày mưa','Chợ rau cuối tuần','Quản lý phiên chợ hồ',
];
const assortments=[
  '苹果 梨 桃子 芒果 蓝莓 猕猴桃','青菜 西红柿 黄瓜 胡萝卜 茄子 玉米','牛奶 酸奶 鸡蛋 奶酪 黄油 豆浆',
  '牙膏 毛巾 牙刷 洗发水 纸巾 肥皂','面包 鸡蛋 牛奶 吐司 苹果 酸奶',
  '面条 鸡蛋 青菜 葱 西红柿 盐','矿泉水 饼干 面包 苹果 纸巾 橙汁','葡萄汁 橙汁 苹果汁 西瓜汁 椰子水 柠檬水',
  '火龙果 芒果 菠萝 椰子 石榴 猕猴桃','米饭 西兰花 鸡胸肉 鸡蛋 胡萝卜 牛奶',
  '饼干 面包 吐司 牛奶 黄油 奶酪','糖 盐 醋 生抽 香油 黑胡椒','虾 三文鱼 鸡腿 鸡翅 鱼 螃蟹',
  '绿茶 奶茶 咖啡 矿泉水 椰子水 橙汁','油 大米 鸡蛋 牙膏 苹果 牛奶',
  '大米 米粉 米饭 面粉 面条 燕麦片','洗手液 洗衣液 洗洁精 肥皂 纸巾 洗发水',
  '土豆 胡萝卜 西兰花 茄子 白菜 青椒','油 香油 生抽 醋 辣椒酱 盐','豆腐 蘑菇 牛肉 青菜 调味料 面条',
  '苹果汁 葡萄汁 橙汁 西瓜汁 柠檬水 水','鸡蛋 鸡腿 黄瓜 西红柿 豆浆 吐司','黄油 饼干 蜂蜜 面包 蓝莓 牛奶',
  '牛肉 青椒 土豆 鸡蛋 油 盐','蜂蜜 绿茶 咖啡 梨 桃子 饼干',
  '大米 牛肉 鸡蛋 西兰花 玉米 白菜','咖啡 牛奶 面包 鸡蛋 苹果 纸巾','面粉 鸡蛋 牛奶 奶油 黄油 糖',
  '奶油 蓝莓 樱桃 蜂蜜 面粉 鸡蛋','矿泉水 椰子水 鸡胸肉 牛奶 面包 鸡蛋',
  '燕麦片 酸奶 牛奶 奶酪 鸡蛋 吐司','苹果 蜂蜜 饼干 绿茶 梨 橙汁','雨伞 纸巾 面条 水 大米 饼干',
  '黄瓜 西红柿 西兰花 胡萝卜 青菜 玉米','大米 鸡蛋 鱼 蘑菇 牛奶 苹果',
];
const fashion=[
  'Kệ áo thun','Quần dài đầu mùa','Áo khoác cho dì Hứa','Váy đi học','Đồng phục đầu tiên',
  'Đọc nhãn cỡ áo','Chọn quần đúng cỡ','Đồng phục thể thao','Tìm váy cho Tiểu Lan','Gói đơn theo cỡ',
  'Phối sơ mi trắng','Góc đồ xanh biển','Trang phục dạo phố','Áo khoác mùa thu','Phối đồ dự tiệc',
  'Đổi áo chật','Đổi quần dài','Đổi màu áo khoác','Đổi váy đồng phục','Đối chiếu phiếu đổi',
  'Tủ đồ mùa xuân','Đồ hè ven hồ','Kệ len cuối thu','Kho áo mùa đông','Chốt kho cuối mùa',
  'Thử đồ cho đội múa','Trang phục người dẫn','Đồng phục hậu trường','Áo diễn đôi','Buổi tổng duyệt',
  'Áo thun ngày hội','Bộ sưu tập mùa mưa','Tuần lễ áo len','Váy bên hồ','Gian hàng thời trang DoDo',
];
const garments=['T恤|Áo thun','长裤|Quần dài','外套|Áo khoác','连衣裙|Váy liền','衬衫|Sơ mi','毛衣|Áo len','短裤|Quần đùi','半身裙|Chân váy'];
const collections=[0,1,2,3,4,0,1,6,3,4,4,0,1,2,3,0,1,2,7,4,4,6,5,2,1,7,4,1,0,3,0,2,5,3,4];
const colors=['白色|Trắng','蓝色|Xanh dương','红色|Đỏ','黑色|Đen','绿色|Xanh lá','黄色|Vàng'];
const sizes=['S','M','L','XL'];

export function retailOrder(trade:Retail,index:number,day=0) {
  const seed=index+day;
  const required=Math.min(5,2+Math.floor(index/10));
  const stock:StockLine[]=[];
  const request:string[]=[];
  for(let i=0;i<6;i++){
    const count=i<required ? 1+(i+seed)%3 : 0;
    const price=5+((seed*7+i*3)%15);
    if(trade==='market'){
      const key=assortments[index].split(' ')[(i+day)%6];
      stock.push({key,label:goods[key].name,price:Math.ceil(goods[key].price/10),count});
      if(count)request.push(orderLine(key,count));
    }else{
      const [zh,vi]=garments[collections[index]].split('|');
      const [color,tint]=colors[((i%3)+day+(index===10?0:index===11?1:index))%6].split('|');
      const size=sizes[(seed+Math.floor(i/2))%4];
      const key=color+zh+' '+size;
      stock.push({key,label:key+'|'+vi+' '+tint.toLowerCase()+' · '+size,price:price*5,count});
      if(count)request.push(['','一','两','三'][count]+([1,3,6,7].includes(collections[index])?'条':'件')+size+'码的'+color+zh);
    }
  }
  const lines=shuffled(stock,seed+1);
  const text=(trade==='market'?'请按清单备货：':'请按颜色和尺码配齐：')+request.join('、')+'。';
  const vi=stock.filter(l=>l.count).map(l=>l.count+' × '+l.label.split('|')[1]).join(', ');
  return {lines,line:word(text+'|'+vi),total:stock.reduce((n,l)=>n+l.price*l.count,0)};
}
export function correctPack(lines:StockLine[], input:string) {
  return input===lines.map(l=>l.count).join(',');
}

function atShop(trade:Retail,index:number):Mission50Step[] {
  const at=professions[trade].site;
  const order=retailOrder(trade,index);
  const count=order.lines.reduce((n,l)=>n+l.count,0);
  const cash=Math.ceil((order.total+1)/100)*100;
  const stage=Math.floor(index/5);
  const stock=count+4+index%7;
  const batch=2+index%4;
  const coupon=Math.min(10,Math.floor(order.total/3));
  const cases:[string,string,number][]=[
    ['Đếm sản phẩm trên phiếu','这批货一共有多少件？|Đếm tất cả sản phẩm.',count],
    ['Tính tổng tiền hàng (¥)','这些商品一共多少钱？|Cộng tiền tất cả các món.',order.total],
    ['Trả lại bao nhiêu tệ?','顾客付了'+cash+'元，应该找回多少钱？|Khách đưa ¥'+cash+'. Tính tiền thừa.',cash-order.total],
    ['Kiểm kê sau khi xuất kho','仓库原有'+stock+'件，发出这批货后还剩几件？|Kho có '+stock+' sản phẩm. Xuất đơn này xong còn mấy sản phẩm?',stock-count],
    ['Áp mã giảm giá','顾客有一张'+coupon+'元的优惠券，实付多少钱？|Khách có phiếu giảm ¥'+coupon+'. Tính số tiền cần trả.',order.total-coupon],
    ['Chia đơn cho cả đoàn','每组都需要这样一份，一共'+batch+'组。需要备多少件？|Mỗi nhóm cần một đơn như thế này. Tính số sản phẩm cho '+batch+' nhóm.',count*batch],
    ['Đối soát doanh thu','今天已收了'+stock+'元，算上这一单，一共收了多少钱？|Đã thu ¥'+stock+'. Cộng đơn này vào doanh thu hôm nay.',stock+order.total],
  ];
  const [task,question,result]=cases[trade==='fashion' ? [0,1,2,4,3,5,6][stage] : stage];
  const receipt=(language:0|1)=>order.lines.filter(l=>l.count).map(l=>l.label.split('|')[language]+' × '+l.count+' · ¥'+l.price).join(' / ');
  const steps:Mission50Step[]=[
    {at,mode:'pack',task:trade==='market'?'Soạn hàng theo phiếu':'Chọn đúng màu, cỡ và số lượng',line:order.line,stock:order.lines,
      answers:[],hint:trade==='market'?'Chọn món và quét mã từng lần. Chạm vào phiếu để bớt.':'Chọn màu, cỡ rồi gói từng chiếc. Chạm vào món đã gói để bớt.'},
    {at,mode:'number',task,line:word(question),receipt:receipt(1),receiptZh:receipt(0),answers:[String(result)],
      hint:'Phiếu ghi số lượng và đơn giá của từng mặt hàng.'},
  ];
  const item=order.lines.find(l=>l.count)!;
  if(trade==='fashion' && stage>=1){
    const [garment,size]=item.key.split(' ');
    const larger=size==='S' || (size!=='XL' && index%2===0);
    const wanted=sizes[sizes.indexOf(size)+(larger?1:-1)];
    const other=order.lines.find(l=>l.key.split(' ')[0]!==garment)!;
    steps.splice(1,0,{at,mode:'answer',task:'Tìm món thay thế cho khách thử',
      line:word('这款'+garment+'的'+size+'码太'+(larger?'小':'大')+'了。能换'+(larger?'大':'小')+'一号的吗？|Khách muốn thử '+item.label.split('|')[1]+(larger?' lớn':' nhỏ')+' hơn một cỡ.'),
      answers:[garment+' '+wanted,garment+' '+size,other.key.split(' ')[0]+' '+wanted],hint:'Giữ nguyên màu và kiểu. Thứ tự cỡ từ nhỏ đến lớn là S → M → L → XL.'});
  }
  if(trade==='market' && stage>=3){
    const missing=1+index%2;
    const arrived=Math.max(missing+1,item.count+index%2);
    const short=index%3===0;
    const recorded=short ? arrived+missing : index%3===1 ? arrived : arrived-missing;
    const extra='多了'+orderLine(item.key,missing);
    const deficit='少了'+orderLine(item.key,missing);
    const exact='数量正确';
    steps.splice(1,0,{at,mode:'answer',task:'Đối chiếu số hàng thực nhận',
      line:word('送货单上写着'+orderLine(item.key,recorded)+'，实际收到了'+orderLine(item.key,arrived)+'。|Đối chiếu phiếu giao hàng với số '+item.label.split('|')[1].toLowerCase()+' vừa nhận.'),
      answers:short?[deficit,extra,exact]:recorded===arrived?[exact,extra,deficit]:[extra,deficit,exact],hint:'少 là thiếu, 多 là thừa. So sánh số nhận được với số ghi trên phiếu.'});
  }
  return steps;
}

const phrases={
  market:['请问/您需要/几个/购物袋','我会/按照清单/把货/备齐','这是/您的小票/请/收好','请先/核对数量/再/签收','请出示/原来的小票/我们/帮您换货','我们会/分批打包/按时/送达','这批商品/已经核对完毕/可以/上架了'],
  fashion:['您/想/试穿/一下吗','请问/您平时/穿/多大码','这种颜色/和您的鞋子/很/相配','我帮您/换/大一号的/好吗','请根据/颜色和尺码/分类/存放','演出之前/请大家/再试穿/一次','这一季的设计/灵感/来自/湖边的风景'],
};
const responses={
  market:['Hỏi khách cần mấy túi đựng hàng','Xác nhận sẽ soạn đủ theo danh sách','Nhắc khách giữ hóa đơn','Đề nghị kiểm đếm trước khi ký nhận','Xin hóa đơn cũ để đổi hàng','Hẹn giao hàng đúng giờ theo từng đợt','Xác nhận lô hàng đã sẵn sàng lên kệ'],
  fashion:['Mời khách thử đồ','Hỏi cỡ thường mặc','Nhận xét màu hợp với giày','Đề nghị đổi cỡ lớn hơn','Hướng dẫn phân loại theo màu và cỡ','Nhắc mọi người thử đồ trước buổi diễn','Giới thiệu cảm hứng thiết kế từ phong cảnh bên hồ'],
};

export function tradeMission(base:Mission50,trade:Trade):Mission50 {
  const index=base.id-6;
  const stage=Math.floor(index/5);
  const {site,mentor}=professions[trade];
  const farm=trade==='farm';
  const task=farmWork[index];
  const at=farm && task[3].startsWith('market')?'market':site;
  const title=farm?task[0]:(trade==='market'?markets:fashion)[index];
  const summary=farm?task[1]:tradeStages[trade][stage]+' · '+(trade==='market'?'Soạn đúng mặt hàng và số lượng':'Tìm đúng màu, cỡ và số lượng')+', kiểm tra phiếu rồi trả lời khách.';
  const steps:Mission50Step[]=[];
  if(base.id===6 || base.milestone) steps.push({mode:'check',at:mentor,task:'Gặp người hướng dẫn',condition:'meet',answers:[],line:word('你好|Xin chào'),hint:''});
  if(farm){
    const phrase=word(task[2]+'|'+task[1]);
    const choices=[0,1,3].map(n=>farmWork[(index+n)%farmWork.length][1]);
    steps.push({mode:'answer',task:'Nghe yêu cầu của Tiểu Mẫn',at:site,line:phrase,answers:choices,hint:'Chú ý tên cây, con vật và số lượng.'},
      {mode:'check',task:title,condition:'farmWork',at,line:phrase,answers:[],hint:summary},
      {mode:'arrange',task:'Báo lại công việc đã làm',at,line:word('你完成了什么任务？|Bạn đã làm xong việc gì?'),
        answers:['我','已经','完成了','“'+task[2]+'”','这项任务'],hint:'我已经完成了…这项任务。'});
  }else{
    steps.push(...atShop(trade,index),{mode:'arrange',at,task:responses[trade][stage],line:word('你会怎么说？|Bạn sẽ nói thế nào?'),
      answers:phrases[trade][stage].split('/'),hint:responses[trade][stage]});
    const deliveries:Record<number,string>={15:'school',30:'post',35:trade==='market'?'school':'park',40:'park'};
    const stop=deliveries[base.id];
    if(stop) steps.push({mode:'check',at:stop,condition:'arrive',task:stop==='post'?'Gửi kiện đổi trả ở bưu điện':
      stop==='school'?'Giao đơn cho nhà trường':trade==='fashion'?'Mang trang phục đến sân khấu bên hồ':'Bàn giao gian hàng bên hồ',
      line:word('请签收。|Mời ký nhận.'),answers:[],hint:''});
  }
  return {...base,title,at,speaker:mentor,summary,steps,unlock:tradeStages[trade][stage],xp:base.xp+160};
}
