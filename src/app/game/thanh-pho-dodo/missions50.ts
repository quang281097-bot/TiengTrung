import { assignShift } from '../life/career';
import type { Phrase } from '../gameWords';
import { addTime, journeyLevels, level, word, type Game } from '../life/model';
import { reached } from './cityLife';
import { cleanup, fieldBlock, itinerary50 } from './missionField';
import { receive } from '../life/wallet';

export type Mission50Step = {
  task: string;
  line: Phrase;
  mode: 'answer' | 'arrange' | 'check' | 'number';
  at?: string;
  condition?: string;
  chapter?: number;
  /** Index 0 is always the correct answer for 'answer'; ordered words for 'arrange'. */
  answers: string[];
  hint: string;
};

export type Mission50 = {
  id: number;
  tier: number;
  tierRange: string;
  unlock: string;
  hsk: 'HSK 1' | 'HSK 2' | 'HSK 3' | 'HSK 4' | 'HSK 5' | 'HSK 6';
  milestone: boolean;
  title: string;
  summary: string;
  at: string;
  speaker: string;
  xp: number;
  yuan: number;
  steps: Mission50Step[];
};

export type Missions50State = {
  version?: 2;
  floor?: number;
  paid?: number[];
  completed: number[];
  branch?: { stock: number; revenue: number; costs: number; day: number };
  active?: { id: number; step: number; wrong: number; tidied?: number; inspected?: boolean; planned?: boolean; paid?: boolean; stored?: boolean; cooked?: boolean };
};

export type TierMeta = {
  tier: number;
  range: string;
  from: number;
  to: number;
  hsk: string;
  unlock: string;
};

export const MISSION50_TIERS: TierMeta[] = [
  { tier: 1, range: '1–5', from: 1, to: 5, hsk: 'HSK 1', unlock: 'Làm quen khu phố và sắm đồ gia dụng' },
  { tier: 2, range: '6–10', from: 6, to: 10, hsk: 'HSK 1–2', unlock: 'Công việc có lương' },
  { tier: 3, range: '11–15', from: 11, to: 15, hsk: 'HSK 2', unlock: 'Nhân viên chính thức' },
  { tier: 4, range: '16–20', from: 16, to: 20, hsk: 'HSK 2–3', unlock: 'Barista C3' },
  { tier: 5, range: '21–25', from: 21, to: 25, hsk: 'HSK 3', unlock: 'Barista cao cấp C4 · Điều phối ca' },
  { tier: 6, range: '26–30', from: 26, to: 30, hsk: 'HSK 4', unlock: 'Quản lý C5' },
  { tier: 7, range: '31–35', from: 31, to: 35, hsk: 'HSK 4', unlock: 'Chủ quán C6' },
  { tier: 8, range: '36–40', from: 36, to: 40, hsk: 'HSK 5', unlock: 'Đủ điều kiện mở rộng' },
  { tier: 9, range: '41–45', from: 41, to: 45, hsk: 'HSK 5–6', unlock: 'Hai cửa hàng' },
  { tier: 10, range: '46–50', from: 46, to: 50, hsk: 'HSK 6', unlock: 'Chơi tự do sau cốt truyện' },
];

const q = (
  task: string,
  line: string,
  correct: string,
  wrong1: string,
  wrong2: string,
  hint: string,
): Mission50Step => ({
  task,
  line: word(line),
  mode: 'answer',
  answers: [correct, wrong1, wrong2],
  hint,
});

const say = (task: string, line: string, sentence: string, hint: string): Mission50Step => ({
  task,
  line: word(line),
  mode: 'arrange',
  answers: sentence.split('/'),
  hint,
});

function hskFor(id: number): Mission50['hsk'] {
  if (id <= 8) return 'HSK 1';
  if (id <= 16) return 'HSK 2';
  if (id <= 25) return 'HSK 3';
  if (id <= 35) return 'HSK 4';
  if (id <= 44) return 'HSK 5';
  return 'HSK 6';
}

function m(
  id: number,
  title: string,
  at: string,
  speaker: string,
  summary: string,
  ...steps: Mission50Step[]
): Mission50 {
  const tier = Math.ceil(id / 5);
  const meta = MISSION50_TIERS[tier - 1];
  const milestone = id % 5 === 0;
  return {
    id,
    tier,
    tierRange: meta.range,
    unlock: meta.unlock,
    hsk: hskFor(id),
    milestone,
    title,
    summary,
    at,
    speaker,
    xp: 80 + tier * 35 + (milestone ? 120 : 0),
    yuan: 15 + tier * 8 + (milestone ? 30 : 0),
    steps: itinerary50(id, at, speaker, steps),
  };
}

export const MISSIONS_50: Mission50[] = [
  // ==================== CHẶNG 1: CẤP 1–5 (HSK 1) ====================
  m(1, 'Chào mừng đến phố DoDo', 'home', '389', 'Tiểu Tuyết và mèo Mướp vừa đến phố DoDo. Chào bà Lâm và hỏi đường đến nhà số 18.',
    q('Chào bà Lâm và giới thiệu mình', '欢迎来到多多街！你叫什么名字？|Chào mừng đến phố DoDo! Cháu tên là gì?',
      '林奶奶好，我叫小雪。', '我家有一只猫。', '我住在这里。', '我叫… dùng để giới thiệu tên.'),
    say('Hỏi bà Lâm có biết nhà số 18 ở đâu không', '小雪，你找哪一家？|Tiểu Tuyết, cháu tìm nhà nào?',
      '请问/您/知道/十八号/在哪儿/吗', '请问，您知道十八号在哪儿吗？'),
    q('Đi cùng bà Lâm đến số 18 rồi hẹn ngày sang chơi', '到了，这就是十八号。以后常来我家玩啊！|Đến rồi, đây là nhà số 18. Sau này thường sang nhà bà chơi nhé!',
      '谢谢林奶奶，我会常去的！', '我不去，我要找十八号。', '我不认识您。', '常去 nghĩa là thường xuyên ghé qua.')),

  m(2, 'Dọn nhà mới', 'home', '389', 'Vào nhà, tìm bát, gối và khăn để sai chỗ. Cất từng món rồi quét sàn.',
    q('Chọn chỗ cất bát', '碗应该放在哪儿？|Bát nên đặt ở đâu?',
      '厨房', '卧室', '卫生间', '厨房 là nhà bếp.'),
    say('Nói với bà Lâm mình sẽ làm gì', '家里有点儿乱。|Trong nhà hơi bừa bộn.',
      '我/先/收拾东西/再/扫地', '先…再… nghĩa là trước tiên… rồi mới…')),

  m(3, 'Mua thực phẩm', 'market', '633', 'Kiểm tra tủ lạnh, lập danh sách mì trứng, mua nguyên liệu còn thiếu và cất vào tủ.',
    q('Hỏi giá rau tại quầy siêu thị', '青菜八块钱一斤。|Rau xanh tám tệ một cân Trung Quốc.',
      '¥8 / 500 g', '¥18 / 500 g', '¥8 / bó', '八块钱一斤 = 8 tệ một cân (500 g).'),
    say('Nói món bạn muốn mua', '请问您要买什么？|Xin hỏi bạn muốn mua gì?',
      '我/想买/鸡蛋/和/青菜', '我想买鸡蛋和青菜 = Tôi muốn mua trứng gà và rau xanh.')),

  m(4, 'Nấu bữa đầu', 'home', '389', 'Về nhà nấu món đã giao · 鸡蛋面 (mì trứng) với trứng, mì và rau xanh.',
    q('Kiểm tra bước chuẩn bị nguyên liệu', '先洗菜，再做饭。|Rửa rau trước, rồi mới nấu cơm.',
      'Rửa rau trước', 'Nấu cơm trước', 'Ăn xong mới rửa', '先…再… = làm việc gì trước, rồi mới làm việc sau.'),
    say('Mời bà Lâm thưởng thức bữa cơm', '饭做好了吗？|Cơm nấu xong chưa cháu?',
      '饭/做好了/请/吃饭', '饭做好了，请吃饭 = Cơm xong rồi, mời ăn cơm.')),

  m(5, 'Dạo phố làm quen', 'station', '797', 'Gặp bác Trần ở bến xe, chào Khả Khả tại quán cà phê và Tiểu Châu ở siêu thị.',
    q('Nghe bác Trần chỉ hướng đi', '往前走，左转就是咖啡店。|Đi thẳng, rẽ trái là tới quán cà phê.',
      'Đi thẳng rồi rẽ trái', 'Đi thẳng rồi rẽ phải', 'Quay lại phía sau', '往前走 = đi thẳng, 左转 = rẽ trái.'),
    say('Hỏi đường đến siêu thị thật lịch sự', '你要去哪儿？|Cháu muốn đi đâu?',
      '请问/超市/在/哪儿', '请问超市在哪儿 = Xin hỏi siêu thị ở đâu?')),

  // ==================== CHẶNG 2: CẤP 6–10 (HSK 1–2) ====================
  m(6, 'Đọc tin tuyển dụng', 'cafe', '1388', 'Đọc bảng tuyển dụng dán trước cửa quán cà phê trên phố DoDo.',
    q('Xác nhận ca làm việc trong thông báo', '招聘兼职店员，上午八点上班。|Tuyển nhân viên bán thời gian, vào ca lúc 8 giờ sáng.',
      '8:00 sáng', '8:00 tối', '10:00 sáng', '上午八点 = 8 giờ sáng.'),
    say('Hỏi quán còn tuyển người không', '欢迎光临！|Chào mừng quý khách!',
      '请问/这里/还/招人吗', '请问这里还招人吗 = Xin hỏi ở đây còn tuyển người không?')),

  m(7, 'Viết hồ sơ', 'books', '2180', 'Ghé hiệu sách mua sổ giấy và hoàn thiện hồ sơ xin việc bằng tiếng Trung.',
    q('Chọn mục thông tin cần điền vào hồ sơ', '请写下你的姓名和电话号码。|Hãy ghi họ tên và số điện thoại của bạn.',
      'Họ tên và số điện thoại', 'Địa chỉ quê quán', 'Món ăn yêu thích', '姓名 = họ tên, 电话号码 = số điện thoại.'),
    say('Viết câu tự giới thiệu khả năng', '你会说什么语言？|Bạn biết nói ngôn ngữ nào?',
      '我/会说/汉语/和/越南语', '我会说汉语和越南语 = Tôi biết nói tiếng Trung và tiếng Việt.')),

  m(8, 'Phỏng vấn', 'cafe', '797', 'Tham gia buổi phỏng vấn ngắn với bác Trần tại quán cà phê để mở ca làm hằng ngày.',
    q('Hiểu câu hỏi phỏng vấn của quản lý', '你以前在咖啡店工作过吗？|Trước đây cháu từng làm việc ở quán cà phê chưa?',
      'Hỏi về kinh nghiệm làm quán cà phê', 'Hỏi cháu thích uống trà gì', 'Hỏi nhà cháu có xa không', '以前…工作过吗 = trước đây từng làm việc chưa.'),
    say('Thể hiện tinh thần sẵn sàng học hỏi', '这份工作有时很忙。|Công việc này đôi lúc rất bận.',
      '没关系/我/很/愿意/学习', '没关系，我很愿意学习 = Không sao, cháu rất sẵn lòng học hỏi.')),

  m(9, 'Thử việc', 'cafe', '1388', 'Ngày thử việc đầu tiên: làm quen quầy pha chế và lời chào đón khách.',
    q('Nhận hướng dẫn chào khách vào quán', '客人进来时，要笑着说欢迎光临。|Khi khách bước vào, hãy mỉm cười nói chào mừng quý khách.',
      'Mỉm cười nói 欢迎光临', 'Đợi khách gọi mới ra', 'Đưa ngay hóa đơn', '笑着说 = mỉm cười nói.'),
    say('Mời khách xem thực đơn', '有菜单吗？|Có thực đơn không?',
      '请/看/一下/菜单', '请看一下菜单 = Mời quý khách xem qua thực đơn.')),

  m(10, 'Ký hợp đồng lao động', 'cafe', '797', 'Thử thách mốc cấp 10: Xác nhận kỳ trả lương, ngày nghỉ và ký hợp đồng sau thời gian thử việc.',
    q('Kiểm tra điều khoản nghỉ trong tuần', '每周休息两天，月底发工资。|Mỗi tuần nghỉ hai ngày, cuối tháng phát lương.',
      'Nghỉ 2 ngày/tuần, trả lương cuối tháng', 'Nghỉ 1 ngày/tuần, trả theo ngày', 'Không nghỉ cuối tuần', '月底发工资 = cuối tháng phát lương.'),
    say('Xác nhận đồng ý ký hợp đồng', '如果没有问题，请在这里签名。|Nếu không có thắc mắc, mời ký tên ở đây.',
      '没问题/我/现在/签名', '没问题，我现在签名 = Không vấn đề gì, tôi ký ngay bây giờ.')),

  // ==================== CHẶNG 3: CẤP 11–15 (HSK 2) ====================
  m(11, 'Ghi đơn', 'cafe', '1388', 'Lắng nghe yêu cầu đồ uống, mức đường và lượng đá của khách.',
    q('Ghi đúng yêu cầu đồ uống', '我要一杯热拿铁，不要糖。|Cho tôi một ly latte nóng, không đường.',
      'Latte nóng · không đường', 'Latte đá · ít đường', 'Trà sữa nóng · nửa đường', '热 = nóng, 不要糖 = không đường.'),
    say('Hỏi khách dùng tại quán hay mang đi', '我要一杯美式咖啡。|Cho tôi một ly Americano.',
      '您/在这里喝/还是/带走', '您在这里喝还是带走 = Quý khách dùng ở đây hay mang đi?')),

  m(12, 'Phục vụ đúng bàn', 'cafe', '1388', 'Bưng đồ uống đến đúng số bàn và nhắc khách cẩn thận đồ nóng.',
    q('Xác định đúng số bàn cần mang đồ tới', '三号桌点了两杯绿茶。|Bàn số ba gọi hai ly trà xanh.',
      'Bàn số 3 · 2 ly trà xanh', 'Bàn số 2 · 3 ly trà xanh', 'Bàn số 3 · 2 ly hồng trà', '三号桌 = bàn số 3.'),
    say('Nhắc khách cẩn thận ly trà nóng', '谢谢你！|Cảm ơn bạn!',
      '请/慢用/小心/烫', '请慢用，小心烫 = Mời quý khách dùng ngon miệng, cẩn thận nóng.')),

  m(13, 'Pha chế', 'tea', '1155', 'Ghé tiệm trà học kỹ thuật ủ trà và tỷ lệ pha sữa chuẩn vị.',
    q('Nắm đúng tỷ lệ sữa và trà', '红茶和牛奶的比例是一比一。|Hồng trà và sữa pha theo tỷ lệ 1∶1.',
      '1 phần hồng trà : 1 phần sữa', '2 phần hồng trà : 1 phần sữa', '1 phần trà xanh : 2 phần sữa', '一比一 = 1 : 1.'),
    say('Nêu thứ tự pha một ly trà sữa', '先放茶叶还是先倒热水？|Cho lá trà trước hay rót nước nóng trước?',
      '先/放茶叶/再/倒热水', '先放茶叶，再倒热水 = Cho lá trà trước, rồi rót nước nóng.')),

  m(14, 'Trả tiền thừa', 'cafe', '1388', 'Tính tổng hóa đơn nhanh và trả tiền thừa chính xác cho khách.',
    q('Tính tiền thừa khi khách trả ¥50', '一共三十二块，收您五十块。|Tổng cộng 32 tệ, nhận của quý khách 50 tệ.',
      'Trả lại ¥18', 'Trả lại ¥28', 'Trả lại ¥12', '50 - 32 = 18 tệ (十八块).'),
    say('Gửi lại tiền thừa cho khách', '给您五十块，请问找我多少钱？|Tôi gửi 50 tệ, xin hỏi sẽ được trả lại bao nhiêu?',
      '找您/十八块钱/请/拿好', '找您十八块钱，请拿好 = Gửi lại quý khách 18 tệ, xin cầm cẩn thận.')),

  m(15, 'Nhận bảng lương', 'cafe', '797', 'Thử thách mốc cấp 15: Đối chiếu lương cơ bản, tiền thưởng và nhận thông báo trở thành nhân viên chính thức.',
    q('Đọc bảng lương cuối tháng', '基本工资三千元，奖金五百元。|Lương cơ bản 3.000 tệ, tiền thưởng 500 tệ.',
      'Tổng cộng ¥3.500', 'Tổng cộng ¥2.500', 'Tổng cộng ¥3.050', '基本工资 + 奖金 = 3.500 tệ.'),
    say('Cảm ơn quản lý khi nhận lương chính thức', '恭喜你转正了！|Chúc mừng cháu đã lên nhân viên chính thức!',
      '谢谢/店长/我会/继续/努力', '谢谢店长，我会继续努力 = Cảm ơn quản lý, cháu sẽ tiếp tục cố gắng.')),

  // ==================== CHẶNG 4: CẤP 16–20 (HSK 2–3) ====================
  m(16, 'Sửa đơn', 'cafe', '1388', 'Xử lý kịp thời khi khách muốn đổi món hoặc chỉnh lượng đường trước khi pha.',
    q('Xác nhận thay đổi của khách', '不好意思，把冰美式换成热红茶吧。|Xin lỗi, đổi Americano đá sang hồng trà nóng giúp tôi nhé.',
      'Đổi sang hồng trà nóng', 'Thêm đá vào Americano', 'Gọi thêm một ly hồng trà', '把 A 换成 B = đổi A thành B.'),
    say('Xác nhận đã sửa đơn cho khách', '来得及改单吗？|Còn kịp đổi đơn không?',
      '来得及/我/马上/帮您/改', '来得及，我马上帮您改 = Kịp ạ, tôi sửa giúp quý khách ngay.')),

  m(17, 'Giải quyết phàn nàn', 'cafe', '797', 'Giữ bình tĩnh và xử lý khéo léo khi khách phản ánh đồ uống chưa đúng ý.',
    q('Hiểu rõ điều khách đang không hài lòng', '这杯奶茶太甜了，我点的是三分糖。|Ly trà sữa này ngọt quá, tôi gọi 30% đường mà.',
      'Ly trà quá ngọt so với mức 30% đường', 'Ly trà bị nguội', 'Giao nhầm kích cỡ ly', '太甜了 = ngọt quá, 三分糖 = 30% đường.'),
    say('Xin lỗi và làm lại ly mới ngay cho khách', '你们怎么搞错了？|Sao các bạn lại làm nhầm thế?',
      '非常抱歉/我/立刻/给您/重做', '非常抱歉，我立刻给您重做 = Thành thật xin lỗi, tôi làm lại ngay cho quý khách.')),

  m(18, 'Giao hàng', 'bakery', '1906', 'Phối hợp cùng tiệm bánh giao đơn combo bánh ngọt và cà phê đúng giờ.',
    q('Kiểm tra địa chỉ và thời gian giao', '请十二点前送到书店门口。|Vui lòng giao đến trước cửa hiệu sách trước 12 giờ.',
      'Trước 12:00 tại cửa hiệu sách', 'Sau 12:00 tại công viên', 'Trước 12:00 tại siêu thị', '十二点前 = trước 12 giờ, 书店门口 = cửa hiệu sách.'),
    say('Gọi xác nhận khi đã đến nơi giao hàng', '喂，请问是外卖吗？|Alo, xin hỏi có phải giao hàng không?',
      '您好/您的/外卖/已经/到了', '您好，您的外卖已经到了 = Xin chào, đơn giao hàng của quý khách đã tới rồi.')),

  m(19, 'Ca cao điểm', 'cafe', '1388', 'Giữ nhịp phục vụ bình tĩnh khi khách xếp hàng đông vào giờ cao điểm.',
    q('Sắp xếp thứ tự ưu tiên phục vụ', '请大家排队点单，大约等五分钟。|Mời mọi người xếp hàng gọi món, chờ khoảng năm phút.',
      'Xếp hàng theo thứ tự, chờ ~5 phút', 'Chỉ nhận đơn mang đi', 'Đóng quầy 15 phút', '排队 = xếp hàng, 大约 = khoảng.'),
    say('Nhắn khách đợi thêm một chút thật nhẹ nhàng', '我的咖啡还要多久？|Cà phê của tôi còn lâu nữa không?',
      '请/稍等/两分钟/马上就好', '请稍等两分钟，马上就好 = Xin vui lòng đợi hai phút, sắp xong ngay ạ.')),

  m(20, 'Thi tay nghề', 'cafe', '797', 'Thử thách mốc cấp 20: Vượt qua kỳ thi tay nghề để trở thành Barista C3.',
    q('Trả lời câu hỏi quy chuẩn pha chế', '打奶泡时，温度不能超过六十五度。|Khi đánh bọt sữa, nhiệt độ không được vượt quá 65 độ.',
      'Không vượt quá 65°C', 'Phải đun sôi 100°C', 'Dưới 20°C', '不能超过 = không được vượt quá.'),
    say('Cam kết giữ chuẩn chất lượng phục vụ', '你觉得好服务的标准是什么？|Theo cháu tiêu chuẩn phục vụ tốt là gì?',
      '服务要/又快又准/而且/态度要热情', '服务要又快又准，而且态度要热情 = Nhanh, chính xác và thái độ nhiệt tình.')),

  // ==================== CHẶNG 5: CẤP 21–25 (HSK 3) ====================
  m(21, 'Hướng dẫn người mới', 'cafe', '1388', 'Kèm cặp nhân viên mới vào làm quen quy trình mở ca buổi sáng.',
    q('Truyền đạt việc cần làm đầu tiên khi mở quán', '开店前要先检查机器，再擦干净桌子。|Trước khi mở quán phải kiểm tra máy trước, rồi lau sạch bàn.',
      'Kiểm tra máy trước rồi lau bàn', 'Lau bàn xong mới bật điện', 'Chỉ cần pha trà sẵn', '开店前 = trước khi mở quán.'),
    say('Động viên đồng nghiệp mới khi làm chậm', '不好意思，我做得太慢了。|Xin lỗi, mình làm chậm quá.',
      '别着急/慢慢来/熟能生巧', '别着急，慢慢来，熟能生巧 = Đừng vội, cứ từ từ, quen tay sẽ giỏi.')),

  m(22, 'Xếp ca', 'cafe', '797', 'Lập bảng phân ca sáng – chiều cân đối để không bị thiếu người giờ cao điểm.',
    q('Phân ca theo lịch rảnh của nhân viên', '小周周六上午有课，只能排下午班。|Tiểu Châu sáng thứ Bảy có lớp, chỉ xếp được ca chiều.',
      'Xếp Tiểu Châu làm ca chiều thứ Bảy', 'Xếp Tiểu Châu làm ca sáng thứ Bảy', 'Cho Tiểu Châu nghỉ cả tuần', '只能排下午班 = chỉ có thể xếp ca chiều.'),
    say('Hỏi đồng nghiệp có thể đổi ca không', '周末店里人特别多。|Cuối tuần trong quán cực kỳ đông khách.',
      '你/星期天/能/帮我/换班吗', '你星期天能帮我换班吗 = Chủ nhật bạn có thể đổi ca giúp mình không?')),

  m(23, 'Kiểm kho', 'market', '633', 'Kiểm tra số lượng sữa tươi, hạt cà phê và cốc giấy cuối ngày.',
    q('Đọc báo cáo tồn kho cần nhập gấp', '牛奶只剩下三盒，明天肯定不够用。|Sữa tươi chỉ còn 3 hộp, ngày mai chắc chắn không đủ dùng.',
      'Cần nhập gấp sữa tươi (còn 3 hộp)', 'Sữa tươi còn dư nhiều', 'Đợi tuần sau mới mua', '只剩下 = chỉ còn lại, 不够用 = không đủ dùng.'),
    say('Ghi chú số lượng còn lại vào sổ kho', '纸杯还有多少箱？|Cốc giấy còn bao nhiêu thùng?',
      '仓库里/只/剩下/两箱/纸杯', '仓库里只剩下两箱纸杯 = Trong kho chỉ còn lại hai thùng cốc giấy.')),

  m(24, 'Liên hệ nhà cung cấp', 'market', '633', 'Gọi điện đặt lô nguyên liệu mới và xác nhận khung giờ giao hàng.',
    q('Xác nhận điều kiện giao hàng sáng sớm', '如果今天下午五点前下单，明早七点送到。|Nếu đặt trước 5 giờ chiều nay, 7 giờ sáng mai giao tới.',
      'Đặt trước 17:00 để nhận lúc 07:00 mai', 'Đặt lúc 20:00 vẫn nhận 07:00 mai', 'Hai ngày sau mới giao', '五点前下单 = đặt đơn trước 5 giờ.'),
    say('Đặt thêm năm túi hạt cà phê mới', '请问这次需要订多少货？|Xin hỏi lần này cần đặt bao nhiêu hàng?',
      '请/明早/送来/五袋/咖啡豆', '请明早送来五袋咖啡豆 = Vui lòng sáng mai giao tới năm túi hạt cà phê.')),

  m(25, 'Thi trưởng nhóm', 'cafe', '797', 'Thử thách mốc cấp 25: Hoàn thành bài thi trưởng nhóm để mở quyền điều phối nhân viên.',
    q('Xử lý tình huống nhân viên xin nghỉ đột xuất', '如果同事临时生病请假，你应该先调配人手。|Nếu đồng nghiệp đột ngột ốm xin nghỉ, cháu nên điều phối nhân sự trước.',
      'Chủ động sắp xếp người thay ca trước', 'Đóng cửa quán ngay lập tức', 'Để một người tự xoay xở', '调配人手 = điều phối nhân sự.'),
    say('Tóm tắt vai trò của người trưởng nhóm', '作为组长，最重要的事是什么？|Làm trưởng nhóm, điều quan trọng nhất là gì?',
      '带领/团队/顺利/完成/每个班次', '带领团队顺利完成每个班次 = Dẫn dắt đội nhóm hoàn thành suôn sẻ mỗi ca làm.')),

  // ==================== CHẶNG 6: CẤP 26–30 (HSK 4) ====================
  m(26, 'Xử lý thiếu hàng', 'market', '633', 'Xử lý nhanh khi món bán chạy hết nguyên liệu giữa ca.',
    q('Đưa ra phương án thay thế hợp lý cho khách', '芒果卖完了，我们可以推荐口味相近的百香果茶。|Xoài hết rồi, ta có thể gợi ý trà chanh dây vị tương đồng.',
      'Gợi ý món thay thế có hương vị gần giống', 'Nói thẳng quán hết hết đồ', 'Tự ý pha món khác không báo khách', '推荐 = gợi ý, giới thiệu.'),
    say('Báo khéo cho khách và đề xuất món khác', '我想点一杯芒果冰沙。|Tôi muốn gọi một ly sinh tố xoài.',
      '实在抱歉/芒果/刚好/卖完了', '实在抱歉，芒果刚好卖完了 = Thật xin lỗi, xoài vừa hay bán hết mất rồi.')),

  m(27, 'Báo cáo thu chi', 'books', '2180', 'Tổng hợp doanh thu, giá vốn và lãi ròng cuối ngày một cách minh bạch.',
    q('Tính lợi nhuận ròng theo số liệu báo cáo', '今日营业额两千四百元，各项成本一千六百元。|Doanh thu hôm nay 2.400 tệ, các khoản chi phí 1.600 tệ.',
      'Lợi nhuận ¥800', 'Lợi nhuận ¥1.200', 'Lợi nhuận ¥4.000', '营业额 - 成本 = 2.400 - 1.600 = 800 tệ.'),
    say('Trình bày xu hướng doanh thu tuần này', '这周的账目整理好了吗？|Sổ sách tuần này đã tổng hợp xong chưa?',
      '本周/营业额/比/上周/增长了', '本周营业额比上周增长了 = Doanh thu tuần này tăng hơn so với tuần trước.')),

  m(28, 'Đàm phán giá', 'market', '2419', 'Thương lượng mức chiết khấu hợp lý khi nhập hàng đều đặn mỗi tuần.',
    q('Hiểu đề nghị chiết khấu của đối tác', '如果每月订满五十公斤，可以给您打九折。|Nếu mỗi tháng đặt đủ 50 kg, có thể giảm 10% (tính 90%) cho bạn.',
      'Giảm 10% khi đặt đủ 50 kg/tháng', 'Giảm 90% cho mọi đơn', 'Tặng 9 kg miễn phí', '打九折 = giảm 10% (trả 90% giá gốc).'),
    say('Đề xuất hợp tác lâu dài để có giá tốt hơn', '这个批发价已经很低了。|Giá sỉ này đã thấp lắm rồi.',
      '如果我们/长期合作/能/优惠/一点吗', '如果我们长期合作，能优惠一点吗 = Nếu chúng tôi hợp tác lâu dài, có thể ưu đãi thêm chút không?')),

  m(29, 'Thi quản lý', 'cafe', '797', 'Kỳ thi năng lực quản lý cửa hàng: cân bằng chất lượng, nhân sự và chi phí.',
    q('Chọn nguyên tắc kiểm soát chi phí hợp lý', '降低损耗率，同时不能降低原料品质。|Giảm tỷ lệ hao hụt, đồng thời không được giảm chất lượng nguyên liệu.',
      'Giảm hao hụt nhưng giữ nguyên chất lượng', 'Dùng nguyên liệu rẻ hơn để tăng lãi', 'Tăng giá gấp đôi ngay lập tức', '降低损耗率 = giảm tỷ lệ hao hụt.'),
    say('Nêu mục tiêu khi lên vị trí quản lý', '当上店长后，你的目标是什么？|Sau khi làm quản lý, mục tiêu của cháu là gì?',
      '保证/品质/并/提升/顾客满意度', '保证品质并提升顾客满意度 = Đảm bảo chất lượng và nâng cao sự hài lòng của khách.')),

  m(30, 'Hoàn thành ca quản lý', 'cafe', '797', 'Thử thách mốc cấp 30: Hoàn thành trọn vẹn một ca ở chức vụ Quản lý C5.',
    q('Đánh giá kết quả ca trực quản lý', '今天零差评，翻台率也提高了百分之二十。|Hôm nay không có đánh giá xấu, tốc độ quay vòng bàn tăng 20%.',
      '0 đánh giá xấu, hiệu suất bàn tăng 20%', 'Bị 2 đánh giá xấu giờ trưa', 'Doanh thu giảm 20%', '零差评 = không có đánh giá tiêu cực.'),
    say('Tổng kết ca trực và cảm ơn cả đội', '今天的营业圆满结束了！|Ca bán hôm nay kết thúc mỹ mãn rồi!',
      '大家/今天/辛苦了/表现/真棒', '大家今天辛苦了，表现真棒 = Hôm nay mọi người vất vả rồi, thể hiện tuyệt lắm.')),

  // ==================== CHẶNG 7: CẤP 31–35 (HSK 4 — MỞ QUÁN C6) ====================
  m(31, 'Lập kế hoạch vốn', 'bank', '903', 'Gặp An Na phân bổ ¥10.000 vốn khởi nghiệp: thuê, trang trí, thiết bị, nguyên liệu và quỹ đệm.',
    q('Kiểm tra khoản quỹ dự phòng an toàn', '总预算一万元，其中两千九百元留作备用金。|Tổng ngân sách 10.000 tệ, trong đó 2.900 tệ giữ làm quỹ đệm.',
      'Giữ ¥2.900 làm quỹ dự phòng', 'Dùng hết ¥10.000 để sửa quán', 'Chỉ cần ¥2.900 là đủ mở quán', '备用金 = quỹ dự phòng / quỹ đệm.'),
    say('Trình bày kế hoạch tài chính rõ ràng', '你的开店预算打算怎么分配？|Ngân sách mở quán bạn định phân bổ thế nào?',
      '我/已经/做好了/详细的/资金计划', '我已经做好了详细的资金计划 = Tôi đã lập xong kế hoạch vốn chi tiết.')),

  m(32, 'Thuê mặt bằng', 'store', '2419', 'Xem mặt bằng ngay cạnh tiệm trà trên phố DoDo và đàm phán hợp đồng thuê.',
    q('Kiểm tra điều khoản tiền cọc và hạn thuê', '押二付三，合同先签两年。|Đặt cọc 2 tháng, trả 3 tháng một lần, trước mắt ký hợp đồng hai năm.',
      'Cọc 2 tháng, đóng 3 tháng/lần, hạn 2 năm', 'Cọc 3 tháng, đóng 2 tháng/lần, hạn 1 năm', 'Không cần đặt cọc', '押二付三 = cọc 2 tháng trả 3 tháng.'),
    say('Thương lượng thời gian miễn thuê để sửa quán', '这个地段人流量很大。|Vị trí này lượng người qua lại rất đông.',
      '装修期间/可以/免半个月/房租吗', '装修期间可以免半个月房租吗 = Thời gian sửa sang có thể miễn nửa tháng tiền thuê không?')),

  m(33, 'Trang trí và thiết bị', 'store', '2419', 'Bố trí quầy pha chế, máy cà phê, ánh sáng ấm và đặt riêng chiếc bàn số 1 sát cửa sổ.',
    q('Chốt vị trí chiếc bàn đặc biệt nhất trong quán', '靠窗的位置采光最好，一定要留给林奶奶。|Vị trí sát cửa sổ đón sáng đẹp nhất, nhất định phải để dành cho bà Lâm.',
      'Đặt bàn đẹp nhất ngay sát cửa sổ cho bà Lâm', 'Đặt kho hàng sát cửa sổ', 'Bịt kín cửa sổ cho tối', '采光最好 = đón ánh sáng tốt nhất.'),
    say('Xác nhận lắp đặt quầy và thiết bị', '咖啡机和冰箱今天能送来吗？|Máy pha cà phê và tủ lạnh hôm nay có giao tới được không?',
      '设备/已经/调试/好了', '设备已经调试好了 = Thiết bị đã được lắp đặt và căn chỉnh xong rồi.')),

  m(34, 'Lập thực đơn và nhập hàng', 'tea', '2933', 'Cùng Thanh Nguyệt chốt thực đơn món đặc trưng và nhập lô nguyên liệu khai trương.',
    q('Chọn chiến lược thực đơn khai trương', '先推出六款招牌饮品，保证每一杯都稳定。|Trước tiên ra mắt 6 món đặc trưng, đảm bảo ly nào cũng chuẩn vị.',
      'Tập trung 6 món chủ đạo thật chuẩn vị', 'Làm 50 món ngay ngày đầu', 'Không ghi giá lên thực đơn', '招牌饮品 = thức uống đặc trưng / bán chạy.'),
    say('Chốt đơn nhập hàng cho ngày khai trương', '开业需要的茶叶和鲜奶准备好了吗？|Trà và sữa tươi cho ngày khai trương chuẩn bị xong chưa?',
      '开业/原料/已经/全部/入库', '开业原料已经全部入库 = Nguyên liệu khai trương đã nhập kho đầy đủ.')),

  m(35, 'Đón bà Lâm, bán đơn đầu', 'store', '389', 'Thử thách mốc cấp 35 (Chủ quán C6): Giữ trọn lời hứa khi đi dạo phố ở cấp 5 — đón bà Lâm ngồi bàn cạnh cửa sổ và bán đơn đầu tiên!',
    q('Nghe lời chúc xúc động của bà Lâm ngày khai trương', '小雪，你真的把靠窗的座位留给我了！祝你生意兴隆！|Tiểu Tuyết, cháu thật sự giữ chỗ cạnh cửa sổ cho bà rồi! Chúc cháu làm ăn phát đạt!',
      'Bà chúc Tiểu Tuyết buôn bán phát đạt', 'Bà muốn đổi sang ngồi góc trong', 'Bà hỏi quán mấy giờ đóng cửa', '生意兴隆 = làm ăn phát đạt / hồng phát.'),
    say('Mời bà Lâm thưởng thức ly trà đầu tiên', '奶奶想先尝尝你的招牌茶。|Bà muốn thử trước món trà đặc trưng của cháu.',
      '林奶奶/请/品尝/第一杯/招牌茶', '林奶奶，请品尝第一杯招牌茶 = Bà Lâm ơi, mời bà thưởng thức ly trà đặc trưng đầu tiên.')),

  // ==================== CHẶNG 8: CẤP 36–40 (HSK 5) ====================
  m(36, 'Tuyển nhân viên', 'store', '1388', 'Tuyển nhân viên đầu tiên cho cửa hàng riêng và xây dựng văn hóa phục vụ tận tâm.',
    q('Xác định tiêu chí quan trọng nhất khi tuyển dụng', '相比工作经验，我们更看重责任心和沟通能力。|So với kinh nghiệm, ta coi trọng tinh thần trách nhiệm và kỹ năng giao tiếp hơn.',
      'Ưu tiên tinh thần trách nhiệm và giao tiếp', 'Chỉ tuyển người có 10 năm kinh nghiệm', 'Không cần biết giao tiếp', '更看重 = coi trọng hơn.'),
    say('Thông báo trúng tuyển cho ứng viên', '请问我什么时候可以来上班？|Xin hỏi khi nào tôi có thể bắt đầu đi làm?',
      '恭喜/你/通过面试/下周一/报到', '恭喜你通过面试，下周一报到 = Chúc mừng bạn đậu phỏng vấn, thứ Hai tuần sau nhận việc.')),

  m(37, 'Khuyến mãi', 'florist', '2703', 'Kết hợp cùng tiệm hoa của Tiểu Lan tung chương trình ưu đãi tuần lễ khai trương.',
    q('Hiểu rõ thể lệ chương trình ưu đãi', '消费满三十元赠送一朵向日葵，老顾客享八五折。|Hóa đơn từ 30 tệ tặng một bông hướng dương, khách quen giảm 15%.',
      'Từ ¥30 tặng hướng dương, khách quen giảm 15%', 'Giảm 85% cho tất cả đơn hàng', 'Mua hoa mới được uống trà', '八五折 = trả 85% (tức giảm 15%).'),
    say('Quảng bá combo trà và hoa trên bảng tin', '这次活动怎么吸引新顾客？|Đợt này làm sao thu hút khách mới?',
      '欢迎/参与/本周/限时/优惠活动', '欢迎参与本周限时优惠活动 = Chào mừng tham gia chương trình ưu đãi có hạn tuần này.')),

  m(38, 'Phản hồi đánh giá', 'store', '2180', 'Đọc nhận xét của khách trên mạng và viết phản hồi cầu thị, chuyên nghiệp.',
    q('Chọn cách phản hồi nhận xét góp ý', '感谢您的宝贵建议，我们已调整饮品甜度并改进排队流程。|Cảm ơn góp ý quý báu của bạn, chúng tôi đã điều chỉnh độ ngọt và cải thiện quy trình xếp hàng.',
      'Cảm ơn chân thành và nêu rõ cải tiến cụ thể', 'Tranh cãi lại với khách', 'Xóa đánh giá và im lặng', '宝贵建议 = góp ý quý báu.'),
    say('Mời khách quay lại trải nghiệm cải tiến mới', '希望下次来不用等那么久。|Mong lần sau tới không phải chờ lâu như vậy.',
      '期待/您/再次光临/检验/我们的改进', '期待您再次光临，检验我们的改进 = Rất mong quý khách quay lại kiểm chứng sự cải thiện của quán.')),

  m(39, 'Cạnh tranh', 'cafe', '2419', 'Giữ vững bản sắc chất lượng riêng thay vì chạy đua giảm giá khi có đối thủ mới.',
    q('Chọn chiến lược cạnh tranh bền vững', '与其打价格战，不如专注原叶现泡和舒适体验。|Thay vì đấu giá rẻ, hãy tập trung trà nguyên lá pha mới và trải nghiệm dễ chịu.',
      'Tập trung chất lượng sản phẩm và trải nghiệm', 'Giảm giá lỗ vốn để kéo khách', 'Sao chép y hệt thực đơn đối thủ', '与其…不如… = thay vì… thà rằng….'),
    say('Khẳng định giá trị cốt lõi của quán DoDo', '对面新店半价促销，我们怎么办？|Quán đối diện giảm nửa giá, mình làm sao đây?',
      '我们/靠/稳定品质/留住/回头客', '我们靠稳定品质留住回头客 = Chúng ta giữ khách quen bằng chất lượng ổn định.')),

  m(40, 'Đạt lợi nhuận mục tiêu', 'bank', '903', 'Thử thách mốc cấp 40: Bán ba đơn, kiểm tra tiền lãi và chuẩn bị mở rộng.',
    q('Đọc báo cáo tài chính quý đầu tiên', '连续三个月实现盈利，现金流充足，具备扩张条件。|Ba tháng liên tiếp có lãi, dòng tiền dồi dào, đủ điều kiện mở rộng.',
      'Lãi 3 tháng liên tiếp, đủ điều kiện mở rộng', 'Còn đang lỗ nhẹ tháng thứ ba', 'Chưa đủ dòng tiền trả lương', '连续 = liên tiếp, 现金流 = dòng tiền.'),
    say('Chia sẻ tin vui đạt mốc lợi nhuận cùng cả nhóm', '这个季度的净利率达标了吗？|Tỷ suất lợi nhuận ròng quý này đạt chỉ tiêu chưa?',
      '我们已经/顺利/达成/季度/盈利目标', '我们已经顺利达成季度盈利目标 = Chúng ta đã hoàn thành suôn sẻ mục tiêu lợi nhuận quý.')),

  // ==================== CHẶNG 9: CẤP 41–45 (HSK 5 — HAI CỬA HÀNG) ====================
  m(41, 'Khảo sát thị trường', 'park', '606', 'Khảo sát cư dân quanh công viên để chọn vị trí mở cửa hàng thứ hai.',
    q('Rút ra kết luận từ phiếu khảo sát', '超过七成受访者希望公园附近有安静的茶饮空间。|Hơn 70% người được hỏi mong gần công viên có không gian trà yên tĩnh.',
      'Hơn 70% muốn quán trà yên tĩnh gần công viên', 'Khách chỉ muốn quán mở lúc nửa đêm', 'Không ai uống trà quanh công viên', '超过七成 = hơn 70% (7 phần 10).'),
    say('Hỏi ý kiến cư dân về mức giá mong muốn', '您平时在公园散步后会买饮料吗？|Bình thường đi dạo công viên xong bạn có mua đồ uống không?',
      '请问/您/最看重/饮品的/哪些特点', '请问您最看重饮品的哪些特点 = Xin hỏi bạn coi trọng đặc điểm nào nhất của đồ uống?')),

  m(42, 'Đăng ký thương hiệu', 'bank', '903', 'Hoàn tất thủ tục đăng ký tên thương hiệu và bộ nhận diện quán DoDo.',
    q('Hiểu mục đích của việc đăng ký nhãn hiệu', '完成商标注册后，品牌名称和标识将受到法律保护。|Sau khi đăng ký nhãn hiệu, tên thương hiệu và biểu trưng sẽ được pháp luật bảo hộ.',
      'Tên và logo thương hiệu được pháp luật bảo hộ', 'Được miễn toàn bộ tiền thuê nhà', 'Không cần đóng thuế kinh doanh', '商标注册 = đăng ký nhãn hiệu.'),
    say('Xác nhận đã nộp đủ hồ sơ đăng ký', '品牌标识和申请材料都带齐了吗？|Logo thương hiệu và hồ sơ đăng ký mang đủ hết chưa?',
      '商标/注册/材料/已经/提交完毕', '商标注册材料已经提交完毕 = Hồ sơ đăng ký nhãn hiệu đã được nộp hoàn tất.')),

  m(43, 'Chọn đối tác', 'tea', '2933', 'Lựa chọn đối tác cung ứng trà hữu cơ và bánh tươi đồng hành cho hai cửa hàng.',
    q('Đánh giá tiêu chí chọn đối tác cung ứng', '供应商必须提供质检报告，并保证旺季不断货。|Nhà cung ứng phải cung cấp giấy kiểm định chất lượng và đảm bảo mùa cao điểm không đứt hàng.',
      'Có kiểm định chất lượng và không đứt hàng mùa cao điểm', 'Chỉ cần giao giá rẻ nhất', 'Chỉ giao vào ngày mưa', '不断货 = không bị đứt hàng.'),
    say('Đề xuất thử nghiệm giao hàng trong một tháng', '我们非常期待与贵店合作。|Chúng tôi rất mong được hợp tác với quý tiệm.',
      '我们可以/先/试合作/一个月/看看', '我们可以先试合作一个月看看 = Chúng ta có thể hợp tác thử một tháng xem sao.')),

  m(44, 'Ký hợp đồng hợp tác', 'store', '2419', 'Rà soát kỹ quyền lợi, trách nhiệm và điều khoản chấm dứt hợp đồng trước khi đặt bút ký.',
    q('Kiểm tra điều khoản quan trọng trong hợp đồng', '双方须明确违约责任、保密义务以及收益分配比例。|Hai bên cần nêu rõ trách nhiệm vi phạm, nghĩa vụ bảo mật và tỷ lệ chia lợi nhuận.',
      'Rõ ràng về vi phạm, bảo mật và chia lợi nhuận', 'Chỉ cần thỏa thuận miệng không cần giấy tờ', 'Bỏ qua phần trách nhiệm hai bên', '违约责任 = trách nhiệm vi phạm hợp đồng.'),
    say('Chốt ký kết hợp đồng hợp tác chính thức', '所有条款双方都核对无误了。|Tất cả điều khoản hai bên đều đã đối chiếu chính xác.',
      '祝我们/合作愉快/共创/双赢', '祝我们合作愉快，共创双赢 = Chúc chúng ta hợp tác vui vẻ, cùng tạo thành công đôi bên.')),

  m(45, 'Mở chi nhánh', 'store', '2703', 'Thử thách mốc cấp 45: Khai trương cửa hàng thứ hai và chính thức vận hành mô hình hai cửa hàng!',
    q('Phân biệt doanh thu từng cửa hàng', '总店与分店独立核算，便于精准分析各自的客单价。|Cửa hàng chính và chi nhánh hạch toán riêng để phân tích chính xác giá trị đơn từng nơi.',
      'Hạch toán tách biệt từng quán để theo dõi hiệu quả', 'Gộp chung không cần biết quán nào lãi', 'Chỉ tính doanh thu quán mới', '独立核算 = hạch toán độc lập.'),
    say('Tuyên bố khai trương cửa hàng thứ hai', '分店今天正式剪彩开业啦！|Chi nhánh hôm nay chính thức cắt băng khai trương rồi!',
      '欢迎/光临/多多茶馆的/第二家/店', '欢迎光临多多茶馆的第二家店 = Chào mừng đến với cửa hàng thứ hai của Tiệm trà DoDo!')),

  // ==================== CHẶNG 10: CẤP 46–50 (HSK 6 — THƯƠNG HIỆU THÀNH PHỐ) ====================
  m(46, 'Tuyển quản lý', 'store', '797', 'Đào tạo và trao quyền cho quản lý chi nhánh để bạn tập trung chiến lược dài hạn.',
    q('Xác định năng lực cốt lõi của quản lý chi nhánh', '优秀的分店经理既要统筹日常运营，又要具备危机预判意识。|Quản lý chi nhánh giỏi vừa điều phối vận hành hằng ngày vừa có tư duy dự báo rủi ro.',
      'Vừa vận hành tốt vừa biết dự báo rủi ro', 'Chỉ cần biết pha một loại trà', 'Không cần báo cáo định kỳ', '统筹 = điều phối tổng thể, 预判 = dự báo trước.'),
    say('Trao quyền quản lý chi nhánh cho cộng sự tin cậy', '谢谢老板信任，我一定不负所托。|Cảm ơn chị chủ tin tưởng, em nhất định không phụ kỳ vọng.',
      '从今天起/分店的/日常运营/交给你了', '从今天起，分店的日常运营交给你了 = Từ hôm nay, việc vận hành hằng ngày của chi nhánh giao cho bạn.')),

  m(47, 'Xử lý khủng hoảng', 'store', '1155', 'Bình tĩnh xử lý tin đồn thất thiệt về nguyên liệu bằng sự minh bạch và kiểm định rõ ràng.',
    q('Chọn bước ứng phó khủng hoảng truyền thông chuẩn mực', '第一时间公布检测报告并开放透明厨房，用事实消除公众疑虑。|Công bố báo cáo kiểm định ngay lập tức và mở khu pha chế minh bạch để xóa tan nghi ngờ bằng sự thật.',
      'Công khai kiểm định & khu pha chế minh bạch ngay lập tức', 'Đóng tài khoản và chờ dư luận quên', 'Đổ lỗi cho khách hàng', '消除疑虑 = xóa tan nghi ngờ.'),
    say('Gửi thông cáo minh bạch tới toàn thể khách hàng', '顾客都在询问原料是否安全。|Khách hàng đang hỏi liệu nguyên liệu có an toàn không.',
      '我们/郑重承诺/所有原料/均可溯源', '我们郑重承诺，所有原料均可溯源 = Chúng tôi trịnh trọng cam kết toàn bộ nguyên liệu đều truy xuất được.')),

  m(48, 'Dự hội chợ', 'park', '2421', 'Đại diện thương hiệu DoDo tham dự hội chợ ẩm thực và văn hóa lớn nhất thành phố.',
    q('Hiểu nội dung lời mời từ ban tổ chức hội chợ', '组委会诚邀贵品牌在主舞台分享社区茶饮的创业故事。|Ban tổ chức trân trọng mời thương hiệu chia sẻ câu chuyện khởi nghiệp trà cộng đồng trên sân khấu chính.',
      'Mời chia sẻ hành trình khởi nghiệp trên sân khấu chính', 'Mời đến dọn dẹp gian hàng', 'Chỉ gửi tờ rơi không cần thuyết trình', '诚邀 = trân trọng kính mời.'),
    say('Giới thiệu triết lý thương hiệu trước khán giả hội chợ', '请问多多品牌最打动人心的是什么？|Xin hỏi điều lay động lòng người nhất ở thương hiệu DoDo là gì?',
      '我们/始终/以诚待客/用心/做好每杯茶', '我们始终以诚待客，用心做好每杯茶 = Chúng tôi luôn đãi khách bằng sự chân thành, tận tâm làm tốt từng ly trà.')),

  m(49, 'Mở rộng chuỗi', 'bank', '903', 'Chuẩn hóa công thức, đào tạo và chuỗi cung ứng để sẵn sàng nhân rộng thành chuỗi thương hiệu.',
    q('Nhận diện yếu tố quyết định khi nhân rộng chuỗi', '只有将配方、培训与品控彻底标准化，连锁扩张才能行稳致远。|Chỉ khi chuẩn hóa triệt để công thức, đào tạo và kiểm soát chất lượng thì mở rộng chuỗi mới bền vững lâu dài.',
      'Chuẩn hóa triệt để công thức, đào tạo và kiểm soát chất lượng', 'Mỗi chi nhánh tự pha theo ý thích', 'Mở thật nhanh rồi sửa chất lượng sau', '标准化 = chuẩn hóa, 行稳致远 = đi vững tiến xa.'),
    say('Phê duyệt bộ quy chuẩn vận hành chuỗi DoDo', '连锁门店的运营手册已经定稿。|Sổ tay vận hành chuỗi cửa hàng đã hoàn thiện bản cuối.',
      '标准/已定/让我们/稳步/迈向新阶段', '标准已定，让我们稳步迈向新阶段 = Tiêu chuẩn đã định, hãy cùng vững bước sang giai đoạn mới.')),

  m(50, 'Nhận danh hiệu thành phố', 'park', '389', 'Thử thách mốc cấp 50: Vinh danh Thương hiệu tiêu biểu Thành phố DoDo cùng bà Lâm và toàn thể cư dân — mở chế độ chơi tự do!',
    q('Nghe lời vinh danh tại lễ trao giải thành phố', '谨授予多多茶馆“城市温度品牌”称号，感谢你们凝聚邻里温情。|Trân trọng trao danh hiệu “Thương hiệu Ấm áp Thành phố” cho Tiệm trà DoDo, cảm ơn các bạn đã gắn kết tình làng nghĩa xóm.',
      'Vinh danh thương hiệu gắn kết tình cảm cộng đồng', 'Trao giải thi chạy công viên', 'Thông báo đổi tên đường phố', '谨授予 = trân trọng trao tặng, 凝聚 = gắn kết.'),
    say('Phát biểu nhận giải và tri ân cả khu phố DoDo', '请您发表获奖感言！|Xin mời bạn phát biểu cảm nghĩ khi nhận giải!',
      '这份荣誉/属于/一路/陪伴我的/每个人', '这份荣誉属于一路陪伴我的每个人 = Vinh dự này thuộc về tất cả mọi người đã đồng hành cùng tôi suốt chặng đường.')),
];

export const MISSION50_BY_ID = new Map(MISSIONS_50.map((item) => [item.id, item]));

// Only a contiguous prefix unlocks missions. Keep receipts beyond a gap
// separately so repairing an old save cannot pay for the same work twice.
export function restoreMissions50(g: Game): Game {
  const raw = g.dodoMissions50;
  if (raw === undefined) return g;
  const list = (v: unknown) => Array.isArray(v) ? v.filter(n => Number.isInteger(n) && n >= 1 && n <= 50) as number[] : [];
  const completed = [...new Set(list(raw?.completed))].sort((a, b) => a - b);
  const gap = completed.findIndex((id, i) => id !== i + 1);
  const paid = [...new Set([...list(raw?.paid), ...(gap < 0 ? [] : completed.splice(gap))])].filter(id => id > completed.length);
  const clean: Missions50State = { version: 2, completed };
  if (paid.length) clean.paid = paid;
  const floor = raw?.version === 2 ? raw.floor : Math.max(level(g), completed.length);
  if (floor && Number.isInteger(floor) && floor >= 1 && floor <= 50) clean.floor = floor;
  const a = raw?.active;
  if (a && a.id === completed.length + 1 && a.id <= 50 && Number.isSafeInteger(a.wrong) && a.wrong >= 0 &&
      Number.isInteger(a.step) && a.step >= 0 && a.step < (raw.version === 2 ? MISSIONS_50[a.id - 1].steps.length : 2)) {
    // The earlier two-question format did not record any map interaction.
    clean.active = { id: a.id, step: raw.version === 2 ? a.step : 0, wrong: a.wrong };
    if (a.id === 2 && a.tidied !== cleanup.length) clean.active.step = 0;
    if (a.id === 2 && a.tidied && Number.isInteger(a.tidied) && a.tidied <= cleanup.length && a.tidied > 0)
      clean.active.tidied = a.tidied;
    if (a.id === 3 && a.inspected === true) clean.active.inspected = true;
    if (a.id === 3 && a.planned === true && clean.active.inspected) {
      clean.active.planned = true;
      if (a.paid) clean.active.paid = true;
      if (a.paid && a.stored) clean.active.stored = true;
    }
    if (a.id === 4 && a.cooked) clean.active.cooked = true;
    // Earlier saves asked the dinner question before the actual cooking step.
    if (a.id === 4 && !a.cooked && clean.active.step === 3) clean.active.step = 2;
  }
  const branch = raw?.branch;
  if (completed.length >= 45 && g.business.stage >= 7) {
    if (branch && [branch.stock, branch.revenue, branch.costs, branch.day].every(n => Number.isSafeInteger(n) && n >= 0)
        && branch.day <= g.day && branch.stock <= 10) clean.branch = branch;
    else clean.branch = { stock: 0, revenue: 0, costs: 0, day: 0 };
  }
  return JSON.stringify(clean) === JSON.stringify(raw) ? g : { ...g, dodoMissions50: clean };
}

export function nextMission50(g: Game): Mission50 | undefined {
  const done = new Set(g.dodoMissions50?.completed ?? []);
  return MISSIONS_50.find(item => !done.has(item.id));
}

export function mission50Status(g: Game, id: number): 'done' | 'active' | 'available' | 'locked' {
  const next = nextMission50(g);
  if (!next || id < next.id) return 'done';
  if (id !== next.id) return 'locked';
  if (g.dodoMissions50?.active?.id === id) return 'active';
  return g.xp >= journeyLevels[id - 1] ? 'available' : 'locked';
}

export function target50(g: Game, mission: Mission50) {
  const active = g.dodoMissions50?.active;
  return mission.steps[active?.id === mission.id ? active.step : 0].at ?? mission.at;
}

function finishMission(g: Game, state: Missions50State, mission: Mission50) {
  const { id, title, xp, yuan } = mission;
  state.completed.push(id);
  if (id === 8 && !g.today.service.guests) assignShift(g);
  delete state.active;
  if (state.paid?.includes(id)) {
    state.paid = state.paid.filter(n => n !== id);
    if (!state.paid.length) delete state.paid;
  } else {
    g.xp += xp;
    g.today.xp += xp;
    receive(g, 'NV #' + id + ' · ' + title, yuan * 10);
  }
  const promotion: Record<number, number> = { 15: 2, 20: 3, 25: 4, 29: 5 };
  g.career = Math.max(g.career, promotion[id] ?? 1);
  if (id === 45 && !state.branch) {
    g.fund -= 1000;
    state.branch = { stock: 10, revenue: 0, costs: 1000, day: 0 };
  }
  if (mission.milestone) g.history.push('Ngày ' + g.day + ' · Mốc ' + id + ' · ' + mission.unlock);
  if (id === 50) g.history.push('Thương hiệu Ấm áp Thành phố · 多多茶馆');
}

export function mission50Action(g: Game, key: string): boolean {
  if (g.queue.length || g.route || g.report || g.bill) return false;
  const parts = key.split(':');
  const [, , action, idStr, stepStr, x, y, input] = parts;
  const id = Number(idStr);
  const mission = MISSION50_BY_ID.get(id);
  if (!mission || idStr !== String(id) || nextMission50(g)?.id !== id) return false;
  if (action === 'tidy') {
    const run = g.dodoMissions50?.active;
    if (parts.length !== 7 || id !== 2 || run?.id !== 2 || g.at !== 'home') return false;
    const index = run.tidied ?? 0;
    const target = cleanup[index];
    if (!target || stepStr !== String(index) || !x || !y || !(Math.hypot(+x - target.x, +y - target.y) <= 65)) return false;
    run.tidied = index + 1;
    addTime(g, 3);
    g.feedback = target.done;
    return true;
  }
  if (action === 'fridge') {
    const run = g.dodoMissions50?.active;
    if (parts.length !== 4 || id !== 3 || run?.id !== id || run.inspected || g.at !== 'home') return false;
    run.inspected = true;
    return true;
  }
  if (action === 'start') {
    if (parts.length !== 4 || mission50Status(g, id) !== 'available' || g.dodoMissions50?.active) return false;
    const state: Missions50State = g.dodoMissions50 ??= { version: 2, completed: [], ...(level(g) > 1 ? { floor: level(g) } : {}) };
    state.active = { id, step: 0, wrong: 0 };
    return true;
  }
  const state = g.dodoMissions50;
  const run = state?.active;
  if (action !== 'solve' || parts.length !== 8 || !state || !run || run.id !== id || String(run.step) !== stepStr ||
      !input || !x || !y || !Number.isFinite(+x) || !Number.isFinite(+y)) return false;
  const step = mission.steps[run.step];
  if (id === 4 && run.step === 3 && !run.cooked) return false;
  if (!step || !reached(step.at ?? mission.at, { x: +x, y: +y })) return false;
  let solved: boolean;
  if (step.mode === 'check') {
    if (input !== 'confirm' || fieldBlock(g, step)) return false;
    solved = true;
  } else if (step.mode === 'number') {
    if (!/^(0|[1-9]\d{0,5})$/.test(input)) return false;
    solved = input === step.answers[0];
  } else if (step.mode === 'answer') {
    if (!/^[012]$/.test(input)) return false;
    solved = input === '0';
  } else {
    const parts = input.split(',');
    const picks = parts.map(Number);
    if (picks.length !== step.answers.length || new Set(picks).size !== picks.length ||
        picks.some((n, i) => !Number.isInteger(n) || String(n) !== parts[i] || n < 0 || n >= step.answers.length)) return false;
    solved = picks.every((n, i) => step.answers[n] === step.answers[i]);
  }
  if (!solved) {
    run.wrong++;
    return true;
  }
  addTime(g, step.mode === 'check' ? 1 : 4);
  run.step++;
  if (run.step === mission.steps.length) finishMission(g, state, mission);
  return true;
}
