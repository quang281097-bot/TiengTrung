import { word } from '../life/model';
import { deliverySite, type FeastMeal } from './lakeFestival';
import type { Mission50Step, Mission50 } from './missions50';

// Calls are generated from the date and chapter, so map movement, hint toggles
// and reloads cannot change a request. Only a new city day changes the facts.
export function phoneCall(id: number, at: string, round: number, day: number): Mission50Step {
  const variant = (id * 17 + day * 7 + round * 23) >>> 0;
  const n = variant % 5 + 3;
  // Always smaller than n, so an order never changes every cup or repeats a table.
  const k = Math.min((variant % 3) + 1, n - 1);
  const total = 30 + n * 5;
  const price = 12 + k * 2;
  const drink = ['美式咖啡','拿铁','红茶','柠檬茶','奶茶'][variant % 5];
  const cold = variant % 2 === 0 ? '冰' : '热';
  const opposite = cold === '热' ? '冰' : '热';
  const size = variant % 2 === 0 ? '大杯' : '小杯';
  const slot = (id + round * 2) % 4;
  const task = (what: string) => 'Cuộc gọi · ' + what;
  const base = { at, call: round };
  function number(what: string, text: string, vi: string, result: number, hint: string): Mission50Step {
    return { ...base, mode:'number', task:task(what), line:word(text+'|'+vi), answers:[String(result)], hint };
  }
  function choose(what: string, text: string, vi: string, options: string[], hint: string): Mission50Step {
    return { ...base, mode:'answer', task:task(what), line:word(text+'|'+vi), answers:options, hint };
  }

  if (id <= 20) {
    if (slot === 0) return number('Còn bao nhiêu ly nóng?',
      '我要'+n+'杯热'+drink+'，其中'+k+'杯改成冰的。',
      'Khách đã đổi một số ly nóng thành đá.', n-k,'其中 là trong số đó. Số ly cả đơn vẫn giữ nguyên.');
    if (slot === 1) return choose('Xác nhận đơn sau khi khách đổi ý',
      '我要一杯'+size+drink+'，不要糖。对了，换成'+cold+'的，糖还是不加。',
      'Chỉ đổi nhiệt độ, giữ nguyên cỡ ly và lượng đường.',
      [size+' · '+cold+' · 无糖',size+' · '+opposite+' · 无糖',size+' · '+cold+' · 少糖'],'少糖 là ít đường, 无糖 là không đường.');
    if (slot === 2) return number('Nhập giờ có mặt theo hệ 24 giờ',
      '明天下午'+n+'点上班，请提前一个小时到店里。','Ngày mai phải đến sớm một tiếng trước ca chiều.',n+11,
      '下午 là buổi chiều. Hãy tính giờ đến, không phải giờ bắt đầu ca.');
    return choose('Ghi đúng ly mang đi',
      '一杯'+drink+'和一杯热牛奶。牛奶在这儿喝，另外那杯带走。',
      'Khách uống sữa tại chỗ và mang ly còn lại đi.',
      [drink+'打包','两杯都打包','热牛奶打包'],'另外那杯 chỉ ly còn lại.');
  }
  if (id <= 30) {
    if (slot === 0) return number('Tính số phút chờ còn lại',
      '前面有'+n+'单，每单要'+(k+2)+'分钟。第一单已经做了两分钟。',
      'Mỗi đơn mất cùng thời gian. Đơn đầu đã làm được hai phút.', n*(k+2)-2,'Tính tổng thời gian của các đơn rồi trừ số phút đã làm.');
    if (slot === 1) return choose('Bàn giao ca thay đồng nghiệp',
      '小周替我上周'+['一','二','三'][k-1]+'的早班，我替他上当天的晚班。',
      'Tiểu Châu đổi ca với người gọi trong cùng một ngày.',
      ['小周上早班，我上晚班','我上早班，小周上晚班','两个人都上晚班'],'A 替 B có nghĩa là A làm thay B.');
    if (slot === 2) return number('Tính số hộp phải đặt thêm',
      '明天需要'+total+'盒牛奶，仓库里还有'+n+'盒，另外有'+k+'盒正在路上。',
      'Lô hàng đang vận chuyển sẽ kịp đến ngày mai.',total-n-k,'Trừ cả hàng trong kho và hàng đang giao.');
    return choose('Chọn cách xử lý được khách đồng ý',
      '我赶时间，不用重做了，麻烦把这'+k+'杯的钱退给我。',
      'Khách đang vội và từ chối chờ pha lại.',
      ['给您退'+k+'杯的钱','马上重做'+k+'杯','给您退'+(k+1)+'杯的钱'],'退款 là hoàn tiền, 重做 là làm lại.');
  }
  if (id <= 40) {
    if (slot === 0) return number('Nhập số tiền tệ phải trả sau ưu đãi',
      '原价'+total*10+'元，打八折后还可以用一张'+price+'元的优惠券。',
      'Cửa hàng cho dùng phiếu sau khi giảm giá.', total*8-price,'八折 là trả 80% giá gốc. Sau đó mới áp dụng phiếu.');
    if (slot === 1) return choose('Chốt lịch giao hàng',
      '原定周二送货，但由于天气原因，改到周'+(k===1?'三':k===2?'四':'五')+'下午，上午不收货。',
      'Nhà cung cấp đổi ngày do thời tiết và chỉ giao buổi chiều.',
      [['周三','周四','周五'][k-1]+'下午','周二下午',['周三','周四','周五'][k-1]+'上午'],'原定 là kế hoạch cũ, 改到 là chuyển sang.');
    if (slot === 2) return number('Đối chiếu lợi nhuận bằng tệ',
      '今天卖出'+total+'杯，每杯售价'+price+'元，成本'+n+'元，另外付了'+price*2+'元运费。',
      'Chi phí vận chuyển chỉ tính một lần.',total*(price-n)-price*2,'Trừ chi phí từng ly trước khi tính tiền vận chuyển.');
    return choose('Xác nhận điều khoản đặt cọc',
      '先付'+n+'百元定金，验收合格以后再付尾款，不用一次付清。',
      'Chỉ thanh toán nốt khi nghiệm thu đạt yêu cầu.',
      ['先付'+n+'百元，验收后结清','先付清，再验收','验收后才付定金'],'定金 là tiền cọc. 尾款 là khoản còn lại.');
  }
  if (id<=45) {
    if (id===45 && round===2) return choose('Nhắn tin cho bà Lâm',
      '种子都在，辛苦大家找了'+n+'个小时。请替我向大家报个平安。','Bà nhờ báo tin cho người đi tìm.',
      ['车和种子都找到了','还差'+n+'箱种子','车找到了，种子还没找到'],'报个平安 là báo tin bình an.');
    if (slot===0) return number('Đếm số phiếu bị ướt',
      '一共收到'+total+'张单据，只有'+n+'张没被淋湿。','Chỉ một phần phiếu còn khô.',total-n,'没被淋湿 nghĩa là không bị ướt.');
    if (slot===1) return choose('Đối chiếu hướng xe chạy',
      '有人说车往北走了，可我在南门看见它拐进了第'+k+'条小巷。','Lời kể trực tiếp khác lời đồn.',
      ['南门第'+k+'条巷子','北门第'+k+'条巷子','南门第'+(k+1)+'条巷子'],'可 ở đây có nghĩa là nhưng.');
    if (slot===2) return number('Tính giờ xe rời bến',
      '车在晚上八点到达，途中用时'+n+'小时。','Xe tới lúc 20 giờ. Nhập giờ khởi hành theo đồng hồ 24 giờ.',20-n,'Lấy giờ đến trừ thời gian đi đường.');
    return choose('Lọc lời khai về dấu bánh xe',
      '湖边的车辙有'+n+'厘米宽，比果园里的窄两厘米。','Hai vệt bánh xe có độ rộng khác nhau.',
      ['果园里的宽'+(n+2)+'厘米','果园里的宽'+(n-2)+'厘米','两处一样宽'],'A 比 B 窄 nghĩa là A hẹp hơn B.');
  }
  if (id===50 && round===2) return choose('Lời nhắn của bà sau bữa tiệc',
    '小雪，你搬来的第一天，我领你找到了十八号。今天，'+total+'位邻居都来接你回家了。','Bà nhắc ngày đầu đến phố và những người đang đợi bạn.',
    ['奶奶，咱们一起回家吧。','我还没找到十八号。','请把包裹退回去。'],'咱们 bao gồm cả người nói và người nghe.');
  if (slot===0) return number('Xếp thêm ghế cho khách',
    '原定'+total+'位客人，临时又来了'+n+'位，已有'+(total-k)+'把椅子。','Khách đến thêm khi chưa đủ ghế.',n+k,'Cộng khách mới trước khi trừ số ghế có sẵn.');
  if (slot===1) return choose('Chuyển món tới đúng bàn',
    '第'+n+'桌换到了第'+(n+k)+'桌，菜还没上，麻烦跟厨房说一声。','Khách đã đổi bàn trước khi phục vụ.',
    ['送到第'+(n+k)+'桌','送到第'+n+'桌','送到第'+k+'桌'],'换到 là chuyển tới.');
  if (slot===2) return number('Tính số hộp còn lại',
    '每篮有'+n+'盒点心，共装了'+(k+2)+'篮，先送出去两盒。','Mỗi giỏ có cùng số hộp bánh.',n*(k+2)-2,'Trừ hai hộp sau khi tính tổng.');
  return choose('Chốt giờ thắp đèn',
    '原定晚上六点亮灯，因雨推迟了'+(k*10)+'分钟。','Lịch thắp đèn lùi lại do mưa.',
    ['18:'+k+'0','17:'+k+'0','18:00'],'推迟 nghĩa là hoãn lại.');
}

export function missionStep(mission: Mission50, step: number, day: number, meal?:FeastMeal) {
  const base = mission.steps[step];
  if (mission.id===48 && base?.at==='school') {
    const at=deliverySite(meal);
    if (at==='clinic' && base.mode==='answer') return {...base,at,
      line:word('这封信是夜班同事一起写的。请亲手交给林奶奶，先别透露我们的名字。|Cả ca trực đêm cùng viết thư. Hãy trao tận tay bà Lâm và giữ kín tên chúng tôi.'),
    };
    return {...base,at};
  }
  return base?.call ? phoneCall(mission.id,base.at!,base.call,day) : base;
}
