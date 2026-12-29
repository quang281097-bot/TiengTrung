import { money, word, type Game } from '../life/model';
import { pages } from './storyPages';
import type { Mission50Step } from './missions50';
import { feastMeals, festivalStops, festivalJob } from './lakeFestival';
import { stops } from './farmLayout';
import { currentFarmWork } from './farmWork';

// A chapter has a single claim in the red book. The journey reads that claim,
// including chapters already finished before the player joined the journey.
export const chapterMissions = [5, 11, 13, 14, 15, 16, 28, 30, 34, 35];

const amounts: Record<number, [string, string, number, string]> = {
  6: ['Ghi giờ vào ca (0–23)', '上午八点上班。|Bắt đầu làm lúc 8 giờ sáng.', 8, '上午 là buổi sáng.'],
  10: ['Điền số ngày làm mỗi tuần', '每周休息两天。|Mỗi tuần nghỉ hai ngày.', 5, 'Lấy 7 trừ số ngày nghỉ.'],
  12: ['Nhập số ly cần bưng cho hai bàn', '三号桌两杯，四号桌三杯。|Bàn ba gọi hai ly, bàn bốn gọi ba ly.', 5, 'Cộng số ly, không cộng số bàn.'],
  13: ['Đong sữa theo ml', '红茶一百五十毫升，茶和奶的比例是一比一。|Có 150 ml trà, tỷ lệ trà và sữa là 1∶1.', 150, 'Lấy lượng sữa bằng lượng trà.'],
  14: ['Nhập tiền thừa bằng tệ', '一共四十六块，收您一百块。|Khách đưa 100 tệ cho hóa đơn 46 tệ.', 54, 'Lấy tiền nhận trừ tổng hóa đơn.'],
  15: ['Kiểm tra tổng lương tháng bằng tệ', '底薪三千元，奖金五百元。|Lương cơ bản 3.000 tệ, thưởng 500 tệ.', 3500, 'Cộng lương cơ bản và tiền thưởng.'],
  19: ['Báo thời gian chờ theo phút', '前面有三单，每单两分钟。|Còn ba đơn, mỗi đơn hai phút.', 6, 'Nhân số đơn với thời gian mỗi đơn.'],
  22: ['Điền số ca còn thiếu', '一共十四个班，已安排十一个。|Có 14 ca, đã phân 11 ca.', 3, 'Lấy tổng số ca trừ số đã xếp.'],
  23: ['Tính số hộp sữa cần đặt thêm', '需要十二盒牛奶，还剩三盒。|Cần 12 hộp sữa, còn 3 hộp.', 9, 'Trừ số tồn kho.'],
  24: ['Lập đơn đặt hàng theo kg', '订五袋咖啡豆，每袋两公斤。|Đặt năm túi hạt cà phê, mỗi túi hai kg.', 10, 'Nhân số túi với khối lượng mỗi túi.'],
  27: ['Chốt lãi trong ngày bằng tệ', '收入两千四百元，成本一千六百元。|Thu 2.400 tệ, chi 1.600 tệ.', 800, 'Lấy doanh thu trừ chi phí.'],
  28: ['Nhập giá sau chiết khấu bằng tệ', '原价一千元，打九折。|Giá gốc 1.000 tệ, thanh toán 90%.', 900, '九折 là trả 90% giá gốc.'],
  31: ['Tính quỹ đệm sau khi đầu tư bằng tệ', '预算一万元，开店花七千一百元。|Có 10.000 tệ, mở quán hết 7.100 tệ.', 2900, 'Trừ tiền thuê, trang trí, thiết bị và hàng hóa.'],
  32: ['Tính số tháng tiền cọc và tiền thuê trả lần đầu', '押二付三。|Cọc hai tháng, trả trước ba tháng.', 5, 'Cộng cả tiền cọc.'],
  37: ['Tính giá ưu đãi cho khách quen bằng tệ', '原价四十元，老顾客打八五折。|Giá gốc 40 tệ, khách quen trả 85%.', 34, '40 × 0,85.'],
  40: ['Tính lãi của ba đơn bằng tệ', '每单净赚十五元。|Lãi 15 tệ mỗi đơn.', 45, 'Nhân lãi mỗi đơn với 3.'],
  44: ['Nhập mã ba chữ số để mở hộp', '绳结、站台、箱号。|Nút thắt, bến, số thùng.', 318, 'Xem lại ba dấu vết trong sổ. Viết liền các chữ số.'],
  49: ['Tính số đèn treo quanh hồ', '四串灯笼，每串十二盏，其中五盏坏了，另留三盏备用。|Bốn dây, mỗi dây 12 đèn. Năm đèn hỏng và ba đèn để dự phòng.', 40, 'Trừ cả đèn hỏng và đèn dự phòng.'],
};

const procedures: Record<number, [string, string]> = {
  2: ['Sắp xếp các bước dọn nhà', 'Nhặt đồ để sai chỗ/Cất đồ vào đúng phòng/Quét sàn'],
  7: ['Nộp hồ sơ tại quán', 'Ghi họ tên/Điền số điện thoại/Ký tên/Nộp hồ sơ'],
  8: ['Thực hành một buổi phỏng vấn', '打招呼/自我介绍/回答问题/道谢'],
  9: ['Tập đón khách ở quầy', '欢迎光临/请看菜单/请问您要喝什么'],
  17: ['Xử lý đồ uống sai mức đường', 'Xin lỗi/Xác nhận lại mức đường/Pha lại/Giao ly mới'],
  18: ['Giao hàng tại cửa hiệu sách', 'Kiểm tra địa chỉ/Gọi người nhận/Trao đơn/Xác nhận đã giao'],
  20: ['Thi tay nghề pha cà phê sữa', 'Xay hạt/Chiết xuất cà phê/Rót sữa vào cà phê/Phục vụ'],
  21: ['Hướng dẫn chuẩn bị mở cửa', '检查机器/擦桌子/开门营业'],
  25: ['Điều phối ca thiếu người', 'Xác nhận người nghỉ/Tìm người thay/Thông báo lịch mới'],
  26: ['Xử lý món hết hàng', 'Báo hết xoài/Gợi ý trà chanh dây/Chờ khách đồng ý/Đổi đơn'],
  29: ['Thi quản lý kiểm soát hao hụt', 'Kiểm kê/Đối chiếu sổ kho/Tìm nguyên nhân/Điều chỉnh định mức'],
  36: ['Tiếp nhận nhân viên mới', 'Đọc hồ sơ/Phỏng vấn/Gửi thư nhận việc/Hướng dẫn ngày đầu'],
  38: ['Phản hồi khách chờ lâu', 'Cảm ơn góp ý/Xác nhận vấn đề/Nêu cách khắc phục/Mời khách trở lại'],
  39: ['Thử công thức trà mới', 'Chọn lá trà/Pha thử/Mời khách nếm/Ghi nhận phản hồi'],
  42: ['Lần theo vé gửi hàng tới bưu điện', '出示车票/核对日期/查找签名/抄下地址'],
  43: ['Chép lại con dấu ở thư viện', '铺上薄纸/用铅笔轻擦/揭下薄纸/比对图案'],
  48: ['Gửi lời nhắn về quán', '核对收件人/交出餐盒/收下信封/回复可可'],
  50: ['Chụp ảnh bằng chế độ hẹn giờ', '架好相机/设定倒计时/坐到奶奶身边/看着镜头微笑'],
};

// Standing points in the house, in walking order. The items disappear as they are put away.
export const cleanup = [
  { x: 410, y: 345, icon: '🥣', name: '碗 · Bát ở phòng ngủ', done: 'Đã cất bát vào bếp' },
  { x: 1030, y: 350, icon: '🛏️', name: '枕头 · Gối ở phòng tắm', done: 'Đã đặt gối lên giường' },
  { x: 960, y: 837, icon: '🧺', name: '毛巾 · Khăn ở nhà bếp', done: 'Đã treo khăn trong phòng tắm' },
  { x: 565, y: 807, icon: '🧹', name: '扫地 · Quét sàn phòng khách', done: 'Nhà sạch rồi!' },
];

function check(at: string, task: string, condition: string, chapter?: number): Mission50Step {
  return { at, task, mode: 'check', condition, chapter, answers: [], hint: '', line: word('完成任务|Hoàn thành nhiệm vụ') };
}

export function itinerary50(id: number, at: string, speaker: string, questions: Mission50Step[]) {
  if (id === 1) return [
    check(speaker, 'Chào mừng Tiểu Tuyết và Mướp! Hãy gặp bà Lâm.', 'meet'),
    { ...questions[0], at: speaker }, { ...questions[1], at: speaker },
    check('home', '我带你去，跟我来吧！ · Bà biết đường, đi theo bà nhé!', 'arrive'),
    { ...questions[2], at: 'home' },
  ];
  if (id === 4) return [
    check('home', 'Về nhà chuẩn bị mì trứng', 'arrive'),
    { ...questions[0], at: 'home' },
    check('home', 'Vào bếp nấu mì trứng · 鸡蛋面', 'cook'),
    { ...questions[1], at: 'home' },
  ];
  const steps = id === 2 ? [check('home', 'Vào nhà tìm đồ sai chỗ và quét sàn', 'tidy')]
    : [check(speaker, 'Gặp người giao nhiệm vụ', 'meet')];
  if (id === 3) steps.unshift(check('home', 'Tại nhà, mở Tủ lạnh rồi lập danh sách Mì trứng', 'plan'));
  if (id === 3) steps.push({
    at: 'market', mode: 'answer', task: 'Hỏi Tiểu Châu vị trí quầy rau',
    line: word('请问青菜在哪儿？往前走，左边就是蔬菜区。|Xin hỏi rau xanh ở đâu? Đi thẳng, quầy rau ở bên trái.'),
    answers: ['Đi thẳng, quầy bên trái', 'Rẽ phải ở cửa ra', 'Đến quầy thu ngân'], hint: '左边 là bên trái.',
  });
  if (id===41 || id===45 || id===46)
    steps.push(check('farm','Vào nông trại · '+festivalStops[id].label,'lake'));
  if (id===48) steps.push(check('school','Giao hộp bánh và nhận thư gửi bà Lâm','letter'));
  const speakAfterNumber = id===44 || id===49;
  steps.push(...(speakAfterNumber ? questions.slice(0,1) : questions).map(q => ({ ...q, at })));
  const amount = amounts[id], procedure = procedures[id];
  if (amount) {
    const [task, line, result, hint] = amount;
    steps.push({ mode: 'number', at, task, line: word(line), answers: [String(result)], hint });
  }
  if (procedure) {
    const [task, sequence] = procedure;
    const destination:Record<number,string>={7:'cafe',18:'books',42:'post',43:'library',48:'store'};
    steps.push({ mode: 'arrange', at: destination[id] ?? at, task,
      line: word('请按顺序完成。|Sắp xếp các thao tác theo thứ tự.'), answers: sequence.split('/'), hint: task });
  }
  if (id === 3) steps.push(check('market', 'Vào siêu thị, lấy đúng nguyên liệu và thanh toán', 'paid'),
    check('home', 'Về nhà, mở Tủ lạnh và cất nguyên liệu', 'stored'));
  if (id === 5) steps.push(
    { at: 'cafe', mode: 'answer', task: 'Làm quen với Khả Khả ở quán cà phê',
      line: word('你好，我是可可。你是新来的邻居吗？|Chào bạn, mình là Khả Khả. Bạn mới chuyển tới à?'),
      answers: ['对，我叫小雪，很高兴认识你。', '我想去车站。', '我要买菜。'], hint: '很高兴认识你 là rất vui được làm quen.' },
    { at: 'market', mode: 'answer', task: 'Chào Tiểu Châu và hỏi giờ mở cửa siêu thị',
      line: word('小雪，又见面了！|Tiểu Tuyết, lại gặp nhau rồi!'),
      answers: ['小周你好，超市几点开门？', '请问你叫什么名字？', '咖啡店在哪儿？'], hint: '几点开门 dùng để hỏi mấy giờ mở cửa.' });
  if (id === 9) steps.push(check('cafe', 'Học đủ năm món trước ca tại quầy', 'menu'));
  if ([12, 15, 20, 25, 29].includes(id)) steps.push(check('cafe', 'Hoàn thành các ca phục vụ tại quán', 'shifts'));
  if (id === 31) steps.push(check('bank', 'Gửi đủ vốn mở quán vào quỹ rồi đến ngân hàng', 'fund'));
  if (id === 32) steps.push(check('store', 'Vào mặt bằng và ký hợp đồng thuê', 'rent'));
  if (id === 33) steps.push(check('store', 'Trang trí và mua thiết bị cho quán', 'design'));
  if (id === 40) steps.push(check('store', 'Mở bán đủ ba đơn tại quán của bạn', 'profit'));
  if (speakAfterNumber) steps.push({...questions[1],at:id===49?'park':at});
  if (id===47) steps.push(check('home','Nấu một trong hai món để chọn nơi giao','meal'));
  const chapter = chapterMissions.indexOf(id) + 1;
  if (chapter) steps.push(check(at, 'Chương ' + chapter + ' · ' + pages[chapter - 1].title, 'chapter', chapter));
  return steps;
}

export function fieldBlock(g: Game, step: Mission50Step) {
  const run = g.dodoMissions50?.active;
  const b = g.business;
  switch (step.condition) {
    case 'farmWork': {
      const work=currentFarmWork(g);
      if (!work) return 'Nhận nhiệm vụ nông trại trước.';
      return work.done===work.count ? '' : work.done+'/'+work.count+' · '+work.instruction;
    }
    case 'tidy': return cleanup[run?.tidied ?? 0] ? 'Vào nhà · ' + (run?.tidied ?? 0) + '/4 · ' + cleanup[run?.tidied ?? 0].name : '';
    case 'chapter': return (g.dodoStory?.claimed ?? 0) >= step.chapter! ? '' : 'Mở Câu chuyện, hoàn thành chương và gặp Dodo nhận thưởng.';
    case 'plan': return !run?.inspected ? 'Về nhà và mở Tủ lạnh để kiểm tra nguyên liệu trước.'
      : run.planned ? '' : 'Chọn Lập danh sách → Mì trứng. Nếu đã đi chợ hôm nay, hãy ngủ một đêm.';
    case 'paid': return run?.paid ? '' : 'Mua theo danh sách Mì trứng và trả tiền tại quầy thu ngân.';
    case 'stored': return run?.stored ? '' : 'Mở Tủ lạnh → Cất tất cả sau khi thanh toán.';
    case 'cook': return run?.cooked ? '' : 'Vào bếp nấu đúng mì trứng (鸡蛋面). Nếu đã nấu hôm nay, hãy ngủ một đêm.';
    case 'menu': return g.today.service.learned >= 5 || g.shifts > 0 ? '' : 'Học thực đơn tại nhà hoặc ở quầy vào ngày làm việc.';
    case 'shifts': {
      const required: Record<number, number> = { 12: 1, 15: 2, 20: 4, 25: 7, 29: 10 };
      const count = required[run!.id];
      if (g.career === 6) return '';
      if (g.shifts < count) return 'Đã làm ' + g.shifts + '/' + count + ' ca. Nhận ca tại quầy cà phê.';
      if (run!.id === 29 && g.rep < 60) return 'Uy tín ' + g.rep + '/60. Tiếp tục phục vụ khách tại quán.';
      return '';
    }
    case 'fund': return b.stage || g.fund >= 100000 ? '' : 'Quỹ ' + money(g.fund) + '/¥10.000. Nhận thêm ca và chọn Gửi tiết kiệm tại nhà.';
    case 'rent': return b.stage >= 1 ? '' : 'Thuê mặt bằng tại cửa hàng. Giữ đủ tiền dự phòng trong ví.';
    case 'design': return b.stage >= 3 ? '' : 'Vào mặt bằng, chọn phong cách và sắm thiết bị.';
    case 'profit': return b.revenue >= 1050 ? '' : 'Đã bán ' + Math.floor(b.revenue / 350) + '/3 đơn. Mỗi ngày bán một đơn.';
    case 'lake': {
      const job=festivalJob(g);
      if (run?.collected) return '';
      if (!job) return 'Hãy nhận nhiệm vụ trước.';
      const stock=job.goods.map(l=>l.name+' '+l.have+'/'+l.count).join(' · ');
      return 'Vào trại → '+stops[job.spot].title+' → '+job.label+'. '+stock;
    }
    case 'meal': return g.dodoMissions50?.meal ? '' : 'Vào nhà → Lập danh sách → Bánh trứng ngô hoặc Bánh mì nướng trứng phô mai. Mua đủ nguyên liệu rồi về bếp nấu. Nếu đã nấu hôm nay, hãy ngủ một đêm.';
    default: return '';
  }
}

// Record actual inventory and payment transitions, not visits to a menu.
export function observeField(before: Game, g: Game, key: string) {
  const run = g.dodoMissions50?.active;
  if (run?.id === 3) {
    if (key === 'plan:1' && run.inspected && g.recipe === '鸡蛋面' && !run.paid) {
      run.planned = true;
      // Include a fresh bunch even if the fridge already contains every ingredient.
      if (!['鸡蛋', '面条', '青菜'].some(k => g.list[k])) g.list.青菜 = 1;
    }
    if (run.planned && before.recipe === '鸡蛋面' && before.bill?.purpose === 'groceries' &&
        !before.today.shopping && g.today.shopping) run.paid = true;
    if (run.paid && key.startsWith('stow:') && ['鸡蛋', '面条', '青菜'].every(k => g.fridge[k] > 0)) run.stored = true;
  }
  if (run?.id === 4 && before.recipe === '鸡蛋面' && !before.today.cooking && g.today.cooking) run.cooked = true;
  if (run?.id===47 && !before.today.cooking && g.today.cooking && !g.dodoMissions50?.meal) {
    const meal=feastMeals.find(name=>name===before.recipe);
    if (meal) g.dodoMissions50!.meal=meal;
  }
}
