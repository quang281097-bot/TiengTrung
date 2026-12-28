import { arrange, ask, type Adventure, type Condition, type Kind } from './adventures';
import { venues } from './districts';
import { residentByKey } from './residents';

// Each entry contains a resident, destination, request, evidence, distractors and an answer to assemble.
function jobs(kind: Exclude<Kind, 'story' | 'favor'>, lines: string): Adventure[] {
  return lines.trim().split(/\r?\n/).map((line, i) => {
    const [person, at, title, chinese, vi, answer, b, c, response, weather] = line.split('|');
    const resident = residentByKey.get(person)!;
    const shift = at === 'cafe';
    const destination = shift ? ['咖啡店'] : venues[at].name.split('|');
    const location = ask(person, 'Nghe lời nhắn và chọn nơi cần đến', chinese + '|' + vi, destination[0],
      ...alternatives(at, i));
    const investigate = ask(at, 'Chọn chi tiết khớp với lời nhắn', chinese + '|' + vi, answer, b, c, answer);
    // Reply by phone at the destination instead of repeating a trip across town.
    const reply = arrange(at, 'Ghép lời đáp cho ' + resident.name.vi,
      chinese + '|' + vi, response);
    const scenes = kind === 'daily' || kind === 'event' ? [investigate, reply] : [location, investigate, reply];
    const [xp, yuan] = { daily: [80, 6], event: [95, 8], secret: [200, 20] }[kind];
    return {
      id: kind + '-' + (i + 1), kind, person, title, intro: vi,
      finish: resident.name.vi + ' đã nhận được lời đáp của bạn. “' + response.replaceAll('/', '') + '”',
      scenes, xp, yuan, shift, condition: weather as Condition | undefined,
    };
  });
}

function alternatives(at: string, index: number): [string, string] {
  const other = Object.keys(venues).filter(k => k !== at);
  const label = (offset: number) => venues[other[(index + offset) % other.length]].name.split('|')[0];
  return [label(4), label(13)];
}

// Keep existing receipt IDs even when the recommended order changes.
// Resident, destination, title, prompt, meaning, three choices, acceptance, request, closing.
const favorLines = `
389|pets|Bát ăn bé xíu|雪球需要一个小猫碗。|Tuyết Cầu cần một bát ăn nhỏ cho mèo.|小猫碗|大狗碗|鱼缸|我给小猫挑个小碗吧。|请给我一个#。|小猫碗买好了。
633|fruit|Nước ép buổi sáng|榨橙汁要四个橙子。|Cần bốn quả cam để ép nước.|四个橙子|四个苹果|两个橙子|好，我去买四个橙子。|麻烦给我#。|四个橙子都买好了。
1155|fashion|Chiếc áo đi phỏng vấn|你可以帮我找找一件白衬衫吗？|Em tìm giúp chị một chiếc sơ mi trắng để đi phỏng vấn được không?|白衬衫|黑衬衫|白裙子|当然可以，我去服装店看看。|请帮我拿一件#，好吗？|方姐，这件白衬衫很适合您。
182|sports|Đội bóng thiếu người|我们缺一个足球。|Đội mình còn thiếu một quả bóng đá.|足球|篮球|网球|我去找个足球，等我一下。|请问有#吗？|我把足球带来了。
797|bakery|Bữa sáng cho hai người|请帮我买两片吐司。|Mua giúp bác hai lát bánh mì gối.|两片吐司|两袋吐司|一片吐司|好的，我去买两片吐司。|我要#，谢谢。|两片吐司，咱们一人一片。
1388|gifts|Lời nhắn phương xa|我要寄一张有风景的明信片。|Mình muốn gửi một bưu thiếp phong cảnh.|风景明信片|信封|地图|我去挑一张风景明信片吧。|请问有#吗？|你看，这张明信片上的风景真美。
606|school|Buổi học đầu|新生在二楼教室集合。|Học sinh mới tập trung ở lớp trên tầng hai.|二楼教室|一楼食堂|三楼教室|我去问问二楼教室在哪儿。|请问#怎么走？|我们去二楼的教室集合吧。
1180|bikes|Một chiếc khóa dự phòng|自行车锁的钥匙丢了。|Chú mất chìa khóa xe đạp rồi.|车锁钥匙|汽车钥匙|门票|别着急，我去问问能不能配钥匙。|请问能配#吗？|我给您配了一把车锁钥匙。
1906|hotel|Căn phòng yên tĩnh|我想住不靠马路的房间。|Bác muốn phòng nghỉ không sát đường.|背街的房间|临街的房间|大堂|好的，我帮您订一间安静的房间。|请问还有#吗？|订好了，房间不靠马路。
2180|books|Tra chữ lạ|我想买一本汉语词典。|Mình muốn mua một quyển từ điển tiếng Trung.|汉语词典|英语词典|汉语小说|我去书店找找汉语词典。|请问#在哪儿？|我买到汉语词典了。
2703|florist|Lời xin lỗi màu hồng|请帮我包三朵粉色玫瑰。|Gói giúp mình ba bông hồng phấn.|三朵粉玫瑰|三朵红玫瑰|两朵粉玫瑰|好，我去买三朵粉玫瑰。|请帮我包#。|三朵粉玫瑰，送给你。
1917|bakery|Ổ bánh không nhân|我想要没有馅儿的面包。|Dì muốn một ổ bánh mì không nhân.|原味面包|奶油蛋糕|豆沙面包|我帮您看看有没有不带馅儿的。|麻烦给我一个#。|这个面包没有馅儿。
2431|cinema|Bộ phim hoạt hình|我要两张儿童电影票。|Em muốn hai vé xem phim trẻ em.|两张儿童票|两张成人票|一张儿童票|我去买两张儿童票，等我一下。|请给我#。|两张儿童票都买到了。
2709|tech|Pin đỏ|手机没电了，我得买充电器。|Điện thoại hết pin rồi, mình phải mua sạc.|手机充电器|耳机|手机壳|我帮你找个手机充电器。|请问有#吗？|充电器在包里，快给手机充电吧。
379|stationery|Tờ giấy thi|请买两支黑色铅笔。|Mua giúp hai bút chì đen.|两支黑铅笔|两支红铅笔|两块橡皮|我去买两支黑铅笔。|我要#，谢谢。|两支黑铅笔都准备好了。
625|park|Chỗ ngồi ngắm cá|想在公园的池塘边坐坐。|Ông muốn ngồi bên ao trong công viên.|池塘边|山顶|公园门外|我去池塘边帮您找个座位。|请问怎么去#？|池塘边有座位，可以坐着看鱼。
1367|library|Sách sắp quá hạn|这本图书今天必须还。|Quyển sách thư viện này phải trả hôm nay.|还书|借书|买书|放心，我今天就去还书。|请问在哪儿可以#？|我已经把书还了。
171|post|Bưu kiện dễ vỡ|这个包裹里是玻璃杯。|Trong bưu kiện này có cốc thủy tinh.|易碎|食品|衣服|我会提醒他们小心轻放。|请帮我贴上“#”的标签。|包裹上已经贴了易碎标签。
903|bank|Tiền lẻ du lịch|我想换十张十元的人民币。|Mình muốn đổi mười tờ 10 tệ.|一百元|十元|一千元|我去银行换十张十元的吧。|我想换#的零钱。|换好了，一共十张，每张十元。
657|clinic|Tìm đúng phòng khám|医生让我去二号诊室。|Bác sĩ dặn em tới phòng khám số 2.|二号诊室|一号诊室|三号诊室|我带你去找二号诊室。|请问#在哪边？|我找到二号诊室了，跟我来吧。
1677|buns|Bữa sáng phố cổ|来五个豆沙包。|Mua năm bánh bao nhân đậu đỏ.|五个豆沙包|五个肉包子|三个豆沙包|好，我去买五个豆沙包。|请帮我打包#。|五个豆沙包还热着呢。
2419|pottery|Bình trà mới|我想换一把陶瓷茶壶。|Tôi muốn đổi một ấm trà bằng gốm.|陶瓷茶壶|玻璃杯|瓷碗|我去问问能不能换一把陶瓷茶壶。|请问可以换成#吗？|换好了，您看看这把陶瓷茶壶。
2933|teashop|Mẻ trà đầu mùa|我要今年的新绿茶。|Mình cần trà xanh mới của năm nay.|新绿茶|陈年绿茶|新红茶|我帮你看看今年的新茶到了没有。|请问有#吗？|这是今年的绿茶，闻起来很香。
1898|fashion|Thay gấu váy|裙子太长，想改短一点。|Váy dài quá, mình muốn sửa ngắn đi một chút.|改短|加长|加宽|我去问问能不能把裙子改短。|麻烦把裙子#一点。|裙子已经改短了，试试看吧。
2165|museum|Đoàn tham quan nhỏ|博物馆里有十二位游客。|Trong bảo tàng có mười hai du khách.|十二位|二十位|二十二位|我去给这十二位游客安排讲解。|请给#游客安排讲解。|十二位游客都到齐了，可以出发了。
2771|candy|Hai xiên kẹo|我想吃两串糖葫芦。|Em muốn ăn hai xiên kẹo hồ lô.|两串糖葫芦|两块糖|一串糖葫芦|好，我们一人一串吧。|请给我#。|两串糖葫芦，我们一人一串。
159|post|Chuyến giao cuối|最后一封信要挂号。|Lá thư cuối cùng phải gửi bảo đảm.|挂号信|普通信|明信片|我会把最后一封信寄成挂号信。|请问这里能寄#吗？|最后一封信已经挂号寄出了。
919|park|Ảnh hoàng hôn|在公园桥上拍日落吧。|Hãy chụp hoàng hôn trên cầu trong công viên.|桥上|桥下|门口|好，我先去桥上看看。|请问在#能拍到日落吗？|桥上的光线正好，快来看镜头！
155|park|Dọn lá mùa thu|公园长椅下面都是落叶。|Dưới ghế dài trong công viên đầy lá rụng.|长椅下面|长椅上面|池塘里|我去借把扫帚，把落叶扫干净。|请借我一把扫帚，我想清理#的落叶。|长椅下面的落叶已经扫干净了。
2940|ice|Ba viên kem|两个草莓球，一个芒果球。|Hai viên kem dâu và một viên xoài.|三个球|两个球|四个球|没问题，一共三个球。|请给我#，其中两个要草莓味的。|两个草莓球和一个芒果球，快吃吧！
1681|bikes|Bánh xe xẹp|自行车后轮没气了。|Bánh sau xe đạp hết hơi.|后轮|前轮|车把|我帮你给后轮打气。|麻烦给自行车的#打气。|后轮已经打好气了，可以骑了。
2426|pets|Ngôi nhà cho cá|小鱼需要一个大鱼缸。|Cá con cần một bể cá lớn.|大鱼缸|小碗|猫窝|我去挑一个大一点儿的鱼缸。|请问有#吗？|我把大鱼缸带回来了。
1684|fashion|Chiếc áo tím|想试试那件紫色外套。|Tôi muốn thử chiếc áo khoác tím kia.|紫色外套|红色外套|紫色裙子|我请店员把那件紫色外套拿下来。|请把那件#拿下来，好吗？|您试试这件紫色外套吧。
1169|clinic|Lịch khám buổi sáng|上午九点开始挂号。|Chín giờ sáng bắt đầu đăng ký khám.|上午九点|晚上七点|上午九点半|我去确认一下挂号时间。|请问是#开始挂号吗？|我问过了，上午九点开始挂号。
376|music|Buổi tập đầu tiên|我想租一把吉他。|Mình muốn thuê một cây ghi ta.|租吉他|买吉他|租钢琴|我帮你问问租吉他的事。|请问这里可以#吗？|吉他租到了，可以开始练习了。
1165|sports|Trận bóng chiều nay|篮球队需要一只新篮球。|Đội bóng rổ cần một quả bóng mới.|篮球|足球|排球|我去挑一个适合比赛的篮球。|麻烦帮我挑一个#。|新篮球买好了，下午一起打球吧。
898|stationery|Màu của bầu trời|请买蓝色和白色的颜料。|Mua giúp màu vẽ xanh lam và trắng.|蓝色和白色|绿色和白色|蓝色和黄色|我记住了，蓝色和白色各一种。|我想买#的颜料。|蓝色和白色的颜料都放在桌上了。
1389|sports|Vợt đôi|我们要两副羽毛球拍。|Chúng mình cần hai bộ vợt cầu lông.|两副球拍|两只球|一副球拍|我帮你们选两副轻一点儿的球拍。|麻烦给我们拿#。|两副羽毛球拍都很轻。
882|park|Con đường cũ|公园西门离桥最近。|Cổng tây công viên gần cầu nhất.|西门|北门|东门|我去问问走西门是不是最近。|请问从#走到桥边最近吗？|走西门吧，那条路离桥最近。
2938|pottery|Gói bình hoa|请用纸包好这个花瓶。|Bọc chiếc bình hoa gốm bằng giấy nhé.|包装纸|玻璃|水|我会请店员用纸把花瓶包好。|请用#把花瓶包好。|花瓶已经用纸包好了。
1914|fruit|Dưa hấu chín|请挑一个大西瓜。|Hãy chọn một quả dưa hấu lớn.|大西瓜|小西瓜|大橙子|我去挑个又大又甜的西瓜。|请帮我挑一个熟透的#。|这个大西瓜又熟又甜。
2421|opera|Tấm vé hàng ba|想看今晚第三排的京剧。|Mình muốn xem Kinh kịch tối nay ở hàng ba.|第三排|第二排|第五排|我去看看今晚第三排还有没有票。|请问今晚的京剧还有#的票吗？|票订好了，座位在第三排。
1689|stationery|Nghiên mực cạn|写毛笔字还差一瓶墨水。|Viết thư pháp còn thiếu một lọ mực.|墨水|白纸|铅笔|我去买一瓶墨水，您稍等。|请问这里有#吗？|墨水拿来了，您可以练字了。
389|florist|Loài hoa trên bậu cửa|白百合能让奶奶想起家乡。|Hoa ly trắng làm bà nhớ quê nhà.|白百合|红玫瑰|黄菊花|我去花店看看有没有白百合。|麻烦帮我挑一束#。|林奶奶，这束白百合送给您。
2703|cinema|Hai chỗ cạnh nhau|电影票要两张连座的。|Vé phim cần hai ghế liền nhau.|五号和六号|三号和九号|一号和八号|我会问问还有没有两个挨着的座位。|请给我#的两张票。|买到连座了，我们可以坐在一起。
797|teashop|Ca sớm thơm trà|今天不喝咖啡，想试试乌龙茶。|Hôm nay bác muốn thử ô long thay cà phê.|乌龙茶|绿茶|红茶|我去给您泡杯乌龙茶。|请给我泡一杯#。|请尝尝这杯乌龙茶，趁热喝吧。
2933|gifts|Chiếc quạt kỷ niệm|我想带一把画着山的扇子。|Mình muốn mang về quạt lưu niệm có hình núi.|山水扇|花扇|灯笼|我去找一把画着山的扇子。|请问还有#吗？|你看，扇子上画着远山。
376|opera|Ghế đầu buổi diễn|我给你留了戏院第一排的票。|Mình để dành vé hàng đầu nhà hát cho bạn.|第一排|最后一排|第三排|谢谢，我这就去取票。|我来取预订的#的票。|谢谢你给我留票，第一排看得很清楚。
2426|pets|Bạn mới của Tuyết Cầu|小狗想要一根磨牙棒。|Cún con muốn một que gặm.|磨牙棒|猫砂|鱼食|我去给小狗挑根磨牙棒。|请帮我挑一根#。|磨牙棒买好了，我们去看小狗吧。
919|tech|Bản sao bức ảnh|请用读卡器复制照片。|Hãy dùng đầu đọc thẻ để sao chép ảnh.|读卡器|耳机|鼠标|我去借个读卡器，把照片复制一份。|麻烦用#帮我复制照片。|照片已经复制好了，请确认一下。
`.trim().split(/\r?\n/).map(line => line.split('|'));

export const favors: Adventure[] = favorLines.map((line, i): Adventure => {
  const [person, at, title, zh, vi, answer, b, c, accept, request, result] = line;
  const id = i + 1;
  const friend = residentByKey.get(person)!.name.vi;
  const name = venues[at].name.split('|')[1];
  const shirt = id === 3;
  const say = (item: string) => request.replace('#', item);
  const wrong = (offset: number, column: 8 | 10) => favorLines[(i + offset) % favorLines.length][column];
  const scenes = [
    ask(person, 'Nhận lời giúp ' + friend, zh + '|' + vi, accept,
      shirt ? '你要一条白裙子吗？' : wrong(1, 8), shirt ? '好，我去买一件黑衬衫。' : wrong(4, 8)),
    ask(at, 'Đến ' + name + ' · Chọn câu nói với nhân viên', '您好，有什么可以帮您的吗？|Xin chào, tôi có thể giúp gì cho bạn?',
      say(answer), say(b), say(c), answer),
    ask(person, 'Quay lại báo tin cho ' + friend, shirt ? '你觉得这件衬衫怎么样？|Em thấy chiếc sơ mi này thế nào?'
      : '怎么样？事情办好了吗？|Sao rồi, xong chưa?', result,
      shirt ? '这件衬衫不适合您。' : wrong(2, 10), shirt ? '我没找到白衬衫。' : wrong(5, 10)),
  ];
  return { id: 'favor-' + id, kind: 'favor', title, person, intro: vi, scenes,
    level: [1, 2, 3, 4, 5, 7, 9, 12, 15, 18][Math.floor(i / 5)],
    finish: friend + ' đã nhận được lời nhắn của bạn. “' + result + '”',
    xp: 125, yuan: 12, bond: i >= 43 ? 10 : undefined };
});
favors.unshift(...favors.splice(2, 1));

export const deliveries = jobs('daily', `
389|bakery|Bánh tặng hàng xóm|给邻居买一个小面包。|Mua cho hàng xóm một ổ bánh nhỏ.|小面包|大面包|大蛋糕|面包/送到/了
2703|florist|Lọ hoa ngày mới|今天花瓶里放两朵百合。|Hôm nay đặt hai bông ly vào lọ.|两朵百合|三朵百合|两朵玫瑰|花/插好/了
797|cafe|Pha trà cho khách|客人只喝红茶。|Khách chỉ uống hồng trà.|红茶|绿茶|咖啡|您的/红茶/来了
376|music|Buổi tập lúc bốn giờ|四点用钢琴排练。|Bốn giờ tập với đàn piano.|钢琴|小提琴|吉他|四点/开始/排练
625|park|Đếm cá chép|池塘里有七条红鱼。|Trong ao có bảy con cá đỏ.|七条|七只|十条|我/看见了/七条鱼
633|fruit|Chọn nho|要一斤紫葡萄。|Lấy nửa ký nho tím.|紫葡萄|青葡萄|葡萄干|这串/葡萄/多重
1906|hotel|Trả chìa khóa|房号是一零三。|Số phòng là 103.|103|130|301|我/来/退房
1389|sports|Tập cuối tuần|今天改打乒乓球。|Hôm nay chuyển sang bóng bàn.|乒乓球|羽毛球|排球|我们/开始/比赛/吧
1689|stationery|Mua giấy viết|我要十张白纸。|Tôi cần mười tờ giấy trắng.|十张|十本|十四张|请/给我/白纸
1917|buns|Phần ăn mang đi|三个肉包子带走。|Ba bánh bao thịt mang đi.|三个肉包子|三个菜包子|四个肉包子|请/装进/袋子里
1155|fashion|Lấy đồ đã sửa|取一条黑裤子。|Lấy chiếc quần dài màu đen.|黑裤子|黑裙子|白裤子|裤子/正/合适
2165|museum|Hướng dẫn tham quan|请往右走看雕塑。|Rẽ phải để xem điêu khắc.|右边|左边|后面|请/跟我/来
657|clinic|Lấy số thứ tự|下一个是十五号。|Lượt tiếp theo là số 15.|十五|五十|十四|轮到/我们/了
2938|pottery|Đếm bát|四个碗打破了一个。|Bốn chiếc bát vỡ mất một, còn mấy chiếc?|三个|四个|五个|还剩/三个/碗
2421|opera|Đổi ghế xem hát|换到第六排吧。|Chuyển sang hàng sáu nhé.|第六排|第九排|四号门|我们/换个/座位/吧
159|post|Gửi thư nhanh|这封信明天必须到。|Lá thư này nhất định phải đến ngày mai.|次日达|七天后|下个月|请/寄/快件
1367|library|Tìm sách ở kệ|小说在最上面。|Tiểu thuyết nằm trên cùng.|上层|中层|下层|我/找到了/小说
903|bank|Đổi tiền xu|一元换两个五角。|Một tệ đổi hai đồng năm hào.|两个五角|三个五角|五个五角|请/换成/硬币
2709|tech|Tai nghe mới|我要没有线的耳机。|Mình cần tai nghe không dây.|无线耳机|有线耳机|音箱|可以/试试/吗
1914|fruit|Chia táo|八个苹果分给四个人。|Chia đều tám quả táo cho bốn người.|每人两个|每人四个|每人三个|大家/都有/苹果
155|park|Nhặt rác đúng chỗ|空瓶可以回收。|Vỏ chai rỗng có thể tái chế.|可回收物|厨余垃圾|落叶|请/把瓶子/放进去
2426|pets|Đến giờ cho cá ăn|每天喂鱼两次。|Mỗi ngày cho cá ăn hai lần.|两次|三次|一次|我/喂过/鱼了
182|bikes|Đội mũ trước khi đi|骑车要戴头盔。|Đạp xe cần đội mũ bảo hiểm.|头盔|围巾|手表|我/戴好/头盔了
2940|ice|Kẹp kem|我要一个巧克力味的。|Mình muốn một chiếc vị sô cô la.|巧克力|草莓|香蕉|请/慢慢/吃
2771|candy|Kẹo cho hai bạn|一人三块，两个人。|Mỗi người ba viên, có hai người.|六块|三块|五块|糖/分好/了
2180|books|Sách bìa xanh|找一本绿色封面的书。|Tìm sách bìa xanh lá.|绿书皮|蓝书皮|红书皮|这本/就是/我要的
379|school|Chuông vào lớp|还有一刻钟上课。|Còn một khắc nữa vào lớp.|15 phút|45 phút|1 phút|快/回/教室
2431|cinema|Cửa rạp số mấy|二号厅在左边。|Phòng chiếu số hai nằm bên trái.|左边|右边|楼上|电影/快/开始了
1388|gifts|Dải ruy băng|请用金色的带子。|Làm ơn dùng ruy băng màu vàng kim.|金色|银色|粉色|礼物/包好/了
1681|bikes|Chuông xe hỏng|车铃不响了。|Chuông xe không kêu nữa.|车铃|车胎|车座|请/检查/车铃
`);

export const incidents = jobs('event', `
1180|park|Ví rơi bên hồ|钱包里有一张学生证。|Trong ví có một thẻ học sinh. Tìm người có thẻ khớp.|学生|司机|厨师|请/核对/姓名
1917|school|Một em bé lạc đường|我在校门口等妈妈。|Em đang chờ mẹ ở cổng trường.|校门口|后山|车站|我们/去找/老师
797|bakery|Khách bỏ quên ô|客人忘了一把长柄伞。|Khách quên chiếc ô cán dài.|长柄伞|帽子|雨衣|您/忘了/拿伞
2703|florist|Hoa bị giao nhầm|卡片上写着小兰。|Trên thiệp ghi Tiểu Lan.|小兰|小美|小雨|花/送错/了
155|park|Trú mưa dưới mái đình|前面有个亭子。|Phía trước có một cái đình.|亭子|水池|大树|我们/去/避雨/吧|rain
919|tech|Máy ảnh dính mưa|相机要放进防水袋。|Cần bỏ máy ảnh vào túi chống nước.|防水袋|纸盒|网袋|袋子/在/这里|rain
389|fashion|Chiếc khăn mùa tuyết|雪天要戴厚围巾。|Ngày tuyết cần khăn quàng dày.|厚围巾|薄手套|短袖|奶奶/戴上/围巾/吧|snow
2426|pets|Dấu chân trên tuyết|脚印一直通到猫窝。|Dấu chân dẫn thẳng tới ổ mèo.|猫窝|鱼缸|鸟笼|小猫/回来/了|snow
2421|opera|Rèm sân khấu bị kẹt|右边的绳子断了。|Dây bên phải bị đứt.|右边|左边|中间|快/叫/师傅|night
376|music|Bản nhạc lúc khuya|请把声音调小。|Hãy giảm âm lượng xuống.|调小|调大|加速|小声/一点/吧|night
159|post|Địa chỉ bị mờ|门牌号最后一位是九。|Chữ số cuối của địa chỉ là 9.|109|190|901|地址/确认/好了
1155|fashion|Khuy áo thất lạc|外套少了一颗纽扣。|Áo khoác mất một chiếc cúc.|纽扣|袖子|口袋|我/帮你/缝上
1906|hotel|Phòng bị trùng|三零二已经有人住。|Phòng 302 đã có khách. Phòng nào cần đổi?|302|320|203|请/帮我/换房间
1367|library|Thẻ nằm trong sách|借书证夹在第五页。|Thẻ mượn sách kẹp ở trang năm.|第五页|第十页|封面|借书证/找到了
2938|pottery|Kiện gốm kêu lạ|箱子里有两块碎片。|Trong thùng có hai mảnh vỡ.|两块|一块|三片|请/打开/箱子
1389|sports|Mưa làm hủy trận|比赛推迟到下周。|Trận đấu dời sang tuần sau.|下周|昨天|今天|下周/再/比赛|rain
182|bikes|Người đi xe cần giúp|车链掉了。|Xích xe tuột rồi.|车链|车灯|车锁|我/去找/修车师傅
903|bank|Nhầm tiền thối|应找十元，只找了六元。|Đáng lẽ thối 10 tệ nhưng chỉ trả 6. Thiếu bao nhiêu?|四元|六元|十六元|还/差/四元
657|clinic|Tìm người nhà|陪同的家属在一楼等。|Người nhà đi cùng đang chờ ở tầng một.|一楼|三楼|楼顶|请/在这里/等一下
2709|tech|Điện thoại đổ chuông|失主穿蓝衣服。|Chủ điện thoại mặc áo xanh lam.|蓝衣服|红衣服|白衣服|这是/你的/手机/吗
2940|ice|Kem sắp tan|先送最近的一份。|Giao phần gần nhất trước.|50 m|200 m|500 m|我/马上/送到
2165|museum|Đoàn khách đi lạc|集合地点改到南门。|Điểm tập trung chuyển sang cổng nam.|南门|东门|北门|大家/请/跟我走
1914|fruit|Thùng cam lăn xuống|十个橙子滚走两个。|Mười quả cam lăn mất hai, trong thùng còn mấy quả?|八个|两个|十二个|我/捡到/两个橙子
1689|stationery|Mực đổ lên bàn|请拿一块干布来。|Làm ơn lấy một miếng vải khô.|干布|湿纸|墨水|我/来/擦桌子
2771|candy|Mất chiếc găng tay|我掉了右手的手套。|Em đánh rơi găng tay phải.|右手套|左手套|袜子|给你/戴上/吧|snow
633|gifts|Đèn lồng tắt|街口有三盏灯没亮。|Đầu phố có ba chiếc đèn chưa sáng.|三盏|四盏|五盏|我/去/告诉管理员|night
2180|books|Bỏ quên kính|眼镜在字典旁边。|Kính ở cạnh từ điển.|字典旁|门外|窗下|眼镜/还给/您
625|park|Cây cầu đóng cửa|小桥封了，请走北门。|Cầu đóng rồi, xin đi cổng bắc.|北门|南门|桥上|我们/绕过去/吧
1677|buns|Đơn ăn bị thiếu|要六个，只给了四个。|Đặt sáu bánh, mới nhận bốn. Còn thiếu mấy bánh?|两个|十个|四个|请/再给我/两个
2431|cinema|Đổi phòng chiếu|影片改在七号厅播放。|Phim đổi sang phòng chiếu số bảy.|七号厅|一号厅|九号厅|我们/走错/了
`);

export const secrets = jobs('secret', `
389|pets|Chiếc chuông thứ hai|小猫的铃铛上刻着一个月字。|Chuông mèo có khắc chữ trăng.|月|日|星|原来/它们/是/一家人
2703|gifts|Tấm thiệp chưa mở|生日卡背面有个星星。|Mặt sau tấm thiệp sinh nhật có ngôi sao.|星星|月亮|太阳|这张卡/是/给你的
1914|fruit|Hạt giống mùa sau|西瓜里藏着一颗白籽。|Trong dưa hấu có một hạt màu trắng.|白籽|黑籽|红籽|明年/一起/种西瓜
1689|museum|Con dấu bị đảo|画展的印章要倒过来看。|Con dấu ở triển lãm cần lật ngược lại xem.|倒过来|盖住|撕掉|我/看懂/这幅画/了
159|post|Lá thư đi mười năm|邮戳是十年前的。|Dấu bưu điện có từ mười năm trước.|十年|十天|十个月|信/终于/寄到了
797|teashop|Công thức của bác Trần|秘密是茶里加一点盐。|Bí quyết là thêm chút muối vào trà.|盐|糖|油|我/会/保密
2938|pottery|Dòng chữ dưới đáy bình|花瓶底下写着平安。|Dưới đáy bình gốm có hai chữ bình an.|平安|平常|平时|祝/大家/平安
2933|bakery|Bánh vị ký ức|老面包店的招牌是茶味蛋糕。|Đặc sản tiệm bánh cũ là bánh kem vị trà.|茶味蛋糕|草莓派|牛角包|还是/以前/的味道
2419|bank|Sổ tiết kiệm cộng đồng|银行里有一笔匿名捐款。|Trong ngân hàng có một khoản quyên góp ẩn danh.|匿名|实名|欠款|谢谢/这位/好心人
2421|opera|Bài hát sau màn nhung|戏院最后一场不卖票。|Suất diễn cuối ở nhà hát không bán vé.|免费演出|半价票|全价票|请/大家/入场
919|park|Bóng người trên cầu|公园照片里有两个倒影。|Trong ảnh công viên có hai hình phản chiếu.|两个|三个|一个|原来/你/也在这里
376|music|Nốt nhạc bỏ quên|琴行墙上画着七个音符。|Tường tiệm nhạc có bảy nốt nhạc.|七个|八个|九个|我/记住/旋律了
898|library|Cuốn sách không tên|图书馆里有一本没有书名的书。|Thư viện có một quyển sách không có tựa.|无名书|词典|地图|请/翻到/最后一页
2426|pets|Người giữ chìa khóa|宠物店的钥匙在猫窝后面。|Chìa khóa tiệm thú cưng ở phía sau ổ mèo.|猫窝后面|猫窝里面|猫窝前面|门/打开/了
882|museum|Ký ức của thành phố|博物馆里最老的照片是黑白的。|Tấm ảnh xưa nhất trong bảo tàng là ảnh đen trắng.|黑白照片|彩色照片|明信片|这就是/我们/的/家
`);
