import type { Game } from '../life/model';
import { tradeOf } from './professions';
import { produce } from './farmProduce';

// Only completed operations count. Inventory and livestock stay in the
// existing farm so one harvest can also serve a seasonal order.
type Task = [title:string, instruction:string, phrase:string, action:string, count:number];
export const farmWork:Task[] = [
  ['Vườn quả đón khách','Hái một giỏ táo hoặc cam ở vườn quả.','摘一篮水果','gather',1],
  ['Hai hàng cà rốt','Mua hạt ở quầy rồi gieo cà rốt vào hai ô riêng.','种两根胡萝卜','sow:carrot',2],
  ['Thu hoạch đầu tay',`Tưới hai ô cà rốt. Mỗi củ chín sau ${produce.carrot.hours} giờ trong game. Thu cả hai củ.`,'收两根胡萝卜','pick:carrot',2],
  ['Gửi rau đến siêu thị','Mang cà rốt đến cửa siêu thị và bán ít nhất một củ.','把胡萝卜卖给超市','market:carrot',1],
  ['Quầy hàng ven hồ','Bán lẻ hai sản phẩm tại quầy trong trại. Có thể hái thêm trái cây.','在农场卖两件农产品','sell',2],
  ['Thả cá giống','Mua cá giống rồi thả xuống ao. Nếu đã có cá, hãy cho cá ăn hoặc thu lứa cũ.','去池塘放鱼苗','pond',1],
  ['Bữa ăn của cá','Cho cá ăn. Nếu vừa thu cá, thả lứa mới trước.','给鱼喂食','feed:pond',1],
  ['Kéo lưới','Cho cá ăn đủ hai ngày, sáng hôm sau thu một lứa cá.','把养大的鱼捞上来','collect:pond',1],
  ['Cá tươi cho phố','Bán hai con cá ở siêu thị, cùng lúc hoặc chia lượt.','给超市送两条鱼','market:fish',2],
  ['Lứa cá thứ hai','Thả cá, chăm đến khi lớn rồi thu thêm một lứa.','再收一批鱼','collect:pond',1],
  ['Chuồng gà mới','Đưa gà vào chuồng, cho đàn cũ ăn hoặc nhặt trứng.','照顾鸡舍里的小鸡','coop',1],
  ['Nhặt trứng sớm','Cho gà ăn đủ bữa rồi nhặt một ổ trứng.','早上去鸡舍捡鸡蛋','collect:coop',1],
  ['Ngô cho ngày nắng','Gieo ba hạt ngô ở ba ô đất.','种下三粒玉米种子','sow:corn',3],
  ['Bắp ngọt đầu mùa',`Tưới ngô rồi thu ba bắp sau ${produce.corn.hours} giờ đủ nước.`,'收获三根玉米','pick:corn',3],
  ['Trứng sạch lên kệ','Bán hai quả trứng cho siêu thị.','把两个鸡蛋送到超市','market:eggs',2],
  ['Gieo mạ','Gieo lúa vào ba ô và nhớ tưới.','在三块地里播种水稻','sow:rice',3],
  ['Gạo mới','Chăm lúa rồi thu ba phần gạo.','收获三份大米','pick:rice',3],
  ['Luống dâu đỏ','Gieo ba hạt dâu tây.','种下三粒草莓种子','sow:strawberry',3],
  ['Dâu tây chín',`Thu ba quả dâu tây sau ${produce.strawberry.hours} giờ đủ nước.`,'采摘三颗成熟的草莓','pick:strawberry',3],
  ['Đơn gạo ở chợ','Bán ba phần gạo tại siêu thị.','向超市出售三份大米','market:rice',3],
  ['Đón bê về trại','Đưa bê vào chuồng, cho bò ăn hoặc vắt sữa.','照料奶牛','dairy',1],
  ['Chai sữa buổi sáng','Chăm bò rồi vắt sữa một lần.','清晨去牛棚挤奶','collect:dairy',1],
  ['Heo con tìm nấm','Đưa heo vào nuôi, cho ăn hoặc thu nấm.','照顾会找蘑菇的小猪','sty',1],
  ['Nấm sau vườn','Cho heo ăn đủ bữa rồi nhặt nấm một lần.','收起小猪找到的蘑菇','collect:sty',1],
  ['Chuyến sữa đầu ngày','Giao hai chai sữa cho siêu thị.','给超市送两瓶鲜奶','market:milk',2],
  ['Vườn cà chua','Trồng và thu ba quả cà chua.','采摘三个西红柿','pick:tomato',3],
  ['Mùa bí đỏ','Trồng và thu hai quả bí đỏ.','收获两个南瓜','pick:pumpkin',2],
  ['Luống cà tím','Trồng và thu ba quả cà tím.','摘下三根茄子','pick:eggplant',3],
  ['Dưa hấu mùa hè','Trồng và thu hai quả dưa hấu.','摘两个成熟的西瓜','pick:watermelon',2],
  ['Giỏ hàng hỗn hợp','Mở Đơn giỏ tại quầy và giao trọn một giỏ.','备齐清单上的全部农产品','basket',1],
  ['Nhà cung cấp cá','Nuôi và thu hai lứa cá mới.','连续收获两批鱼','collect:pond',2],
  ['Đơn cá số lượng lớn','Bán bốn con cá cho siêu thị.','向超市交付四条鱼','market:fish',4],
  ['Ngày thu hoạch','Thu sáu cây chín bất kỳ trên ruộng.','收获六株成熟的作物','pick',6],
  ['Phiên chợ đông khách','Bán tám sản phẩm bất kỳ ở siêu thị.','向超市供应八件农产品','market',8],
  ['Chủ trại ven hồ','Giao hai đơn giỏ tại quầy trong hai ngày khác nhau.','分两天交付两篮农产品','basket',2],
];

export function currentFarmWork(g:Game) {
  const run=g.dodoMissions50?.active;
  if (!run || tradeOf(g)!=='farm') return;
  const task=farmWork[run.id-6];
  if (!task) return;
  const [title,instruction,phrase,action,count]=task;
  return {title,instruction,phrase,action,count,done:run.units ?? 0};
}
export function recordFarmWork(g:Game,verb:string,item:string,count=1) {
  const task=currentFarmWork(g);
  if (!task || task.done>=task.count) return;
  if (task.action!==verb && task.action!==verb+':'+item &&
      !(task.action===item && ['raise','feed','collect'].includes(verb))) return;
  g.dodoMissions50!.active!.units=Math.min(task.count,task.done+count);
}
