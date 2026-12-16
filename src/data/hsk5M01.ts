import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M01_EXAM: Hsk5Exam = {
  id: 'hsk5-m01',
  code: 'HSK5-M01',
  title: 'Đề thi thử HSK 5 · Mô phỏng 1 (HSK5-M01)',
  subtitle: 'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 1',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m01.mp3',
  pdfDriveUrl: '',
  mp3DriveUrl: '',
  sectionDurationsSec: {
    listening: 30 * 60,
    reading: 45 * 60,
    writing: 40 * 60,
  },
  listening: {
    totalQuestions: 45,
    groups: [
      {
        id: 'hsk5-m01-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '电影版《神话》',
              B: '电视剧《神话》',
              C: '两个都喜欢看',
              D: '两个都不喜欢',
            },
            answer: 'A',
            transcript: [
              '男：你看电视剧《神话》了吗？',
              '女：看了，我觉得没什么意思，还是电影《神话》好看。',
            ],
            questionPrompt: '问：女的喜欢看什么？',
            explanationVi:
              'Người nữ nói "还是电影《神话》好看" (vẫn là phim điện ảnh 《Thần thoại》 hay hơn), nên cô ấy thích bản điện ảnh → Chọn A.',
          },
          {
            number: 2,
            part: 1,
            options: {
              A: '男的可能负责活动',
              B: '电视台可能负责活动',
              C: '小王可能负责活动',
              D: '女的可能负责活动',
            },
            answer: 'C',
            transcript: [
              '男：这次我们公司的宣传活动规模很大，还要上电视，一定得找一个合适的人负责。',
              '女：小王经验丰富，反应快，您放心吧。',
            ],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi:
              'Người nữ đề cử Tiểu Vương ("小王经验丰富，反应快，您放心吧"), cho thấy Tiểu Vương có khả năng phụ trách hoạt động này → Chọn C.',
          },
          {
            number: 3,
            part: 1,
            options: { A: '银行', B: '电影院', C: '饭店', D: '商场' },
            answer: 'D',
            transcript: [
              '女：这两条裤子我都要了。',
              '男：好的，给您小票。收银台在那边，请您去那儿付款。',
            ],
            questionPrompt: '问：他们最可能在哪儿？',
            explanationVi:
              'Các từ khóa "裤子" (quần), "小票" (hóa đơn), "收银台" (quầy thu ngân), "付款" (thanh toán) cho thấy họ đang ở trung tâm thương mại (商场) → Chọn D.',
          },
          {
            number: 4,
            part: 1,
            options: { A: '会议结束了', B: '没找到会场', C: '会议不开了', D: '不让进会场' },
            answer: 'C',
            transcript: [
              '男：怎么这么快就回来了？',
              '女：我好不容易找到地方，人家却告诉我会议取消了。',
            ],
            questionPrompt: '问：女的为什么回来了？',
            explanationVi:
              'Người nữ nói "人家却告诉我会议取消了" (người ta lại bảo tôi cuộc họp bị hủy rồi), đồng nghĩa với "会议不开了" → Chọn C.',
          },
          {
            number: 5,
            part: 1,
            options: { A: '网上购物被骗', B: '安装不好书柜', C: '看不懂说明书', D: '没按步骤安装' },
            answer: 'B',
            transcript: [
              '女：我在网上买了一个简易书柜，可是怎么都装不好。',
              '男：说明书上写得很清楚，按照上面的步骤来。还不行的话，我明天去帮你。',
            ],
            questionPrompt: '问：女的遇到了什么问题？',
            explanationVi:
              'Người nữ nói "我在网上买了一个简易书柜，可是怎么都装不好" (lắp mãi không được cái tủ sách), nên vấn đề là lắp không được tủ sách → Chọn B.',
          },
          {
            number: 6,
            part: 1,
            options: { A: '河南', B: '昆明', C: '丽江', D: '大理' },
            answer: 'A',
            transcript: [
              '女：小王，你帮我看看这几个旅游路线哪个好。',
              '男：去云南吧，昆明、丽江、大理，够你玩儿一阵子的。',
            ],
            questionPrompt: '问：下面哪个地方男的没有提到？',
            explanationVi:
              'Người nam nhắc đến Vân Nam, Côn Minh (昆明), Lệ Giang (丽江), Đại Lý (大理), không nhắc đến Hà Nam (河南) → Chọn A.',
          },
          {
            number: 7,
            part: 1,
            options: { A: '一个月', B: '半个月', C: '五个月', D: '六个月' },
            answer: 'B',
            transcript: [
              '女：你准备什么时候去旅游？',
              '男：5月中旬，15号左右吧。打算6月1号回来。',
            ],
            questionPrompt: '问：男的准备旅游多长时间？',
            explanationVi:
              'Từ khoảng 15 tháng 5 ("15号左右") đến 1 tháng 6 ("6月1号回来") là khoảng nửa tháng (半个月) → Chọn B.',
          },
          {
            number: 8,
            part: 1,
            options: { A: '一定得付现金', B: '一定得付支票', C: '现金支票都可以', D: '必须货到前付款' },
            answer: 'C',
            transcript: [
              '女：关于付款方式，合同里是怎么规定的？',
              '男：货到付款，支票或现金都行，确认到账后开发票。',
            ],
            questionPrompt: '问：合同规定怎么付款？',
            explanationVi:
              'Người nam nói "支票或现金都行" (séc hay tiền mặt đều được), khớp với đáp án C → Chọn C.',
          },
          {
            number: 9,
            part: 1,
            options: { A: '他参加了面试', B: '他没通过面试', C: '他研究生毕业', D: '他本科毕业' },
            answer: 'D',
            transcript: [
              '女：你去面试了？结果怎么样？',
              '男：我没去，他们只要研究生，我只有本科学历。',
            ],
            questionPrompt: '问：关于男的，可以知道什么？',
            explanationVi:
              'Người nam nói "我只有本科学历" (tôi chỉ có bằng đại học), nên anh ấy tốt nghiệp đại học (本科毕业) → Chọn D.',
          },
          {
            number: 10,
            part: 1,
            options: { A: '不愿意去吃饭', B: '不愿通知其他人', C: '不相信这件事', D: '觉得大家不会去' },
            answer: 'C',
            transcript: [
              '男：小李说周末请大家吃饭，你帮我通知一下其他人。',
              '女：还能有这么好的事儿？',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi:
              'Câu phản vấn "还能有这么好的事儿？" (Làm gì có chuyện tốt thế?) biểu thị sự không tin chuyện này → Chọn C.',
          },
          {
            number: 11,
            part: 1,
            options: { A: '已经写完了', B: '还没写提纲', C: '领导很满意', D: '结构有问题' },
            answer: 'D',
            transcript: [
              '男：你的总结写得怎么样了？',
              '女：才写了个提纲，领导让我再调整一下结构。',
            ],
            questionPrompt: '问：关于女的的总结，可以知道什么？',
            explanationVi:
              'Người nữ nói "领导让我再调整一下结构" (lãnh đạo bảo tôi điều chỉnh lại bố cục), chứng tỏ bố cục có vấn đề → Chọn D.',
          },
          {
            number: 12,
            part: 1,
            options: { A: '高兴', B: '伤心', C: '批评', D: '怀疑' },
            answer: 'C',
            transcript: [
              '女：我手机没电了，充电器借我用用好吗？',
              '男：你自己没有吗？又找不到了吧？东西总是乱放，你这个坏习惯什么时候才能改啊？',
            ],
            questionPrompt: '问：男的是什么语气？',
            explanationVi:
              'Người nam liên tiếp trách móc "东西总是乱放，你这个坏习惯什么时候才能改啊？" với giọng điệu phê bình, trách mắng (批评) → Chọn C.',
          },
          {
            number: 13,
            part: 1,
            options: { A: '找停车位', B: '找地下车库', C: '找修车铺', D: '问路' },
            answer: 'A',
            transcript: [
              '女：师傅，请问这里还有停车位吗？',
              '男：对不起，没有了，不过地下车库还有，下去后向左拐。',
            ],
            questionPrompt: '问：女的在做什么？',
            explanationVi:
              'Người nữ hỏi "请问这里还有停车位吗？" (xin hỏi ở đây còn chỗ đỗ xe không?), nên cô ấy đang tìm chỗ đỗ xe → Chọn A.',
          },
          {
            number: 14,
            part: 1,
            options: { A: '白的', B: '蓝的', C: '紫的', D: '黑的' },
            answer: 'A',
            transcript: [
              '女：我看这件白色的衬衫挺好，比蓝的和黑的都适合你。',
              '男：那就听你的吧。',
            ],
            questionPrompt: '问：男的可能会选什么颜色的衬衫？',
            explanationVi:
              'Người nữ khuyên chọn áo màu trắng ("白色的衬衫挺好"), người nam đồng ý ("那就听你的吧") → Chọn A.',
          },
          {
            number: 15,
            part: 1,
            options: { A: '没安排他做记录', B: '他今天没做记录', C: '他办完事做记录', D: '让我帮他做记录' },
            answer: 'B',
            transcript: [
              '男：小李呢？不是安排他来做会议记录吗？',
              '女：他临时有事，所以就由我来做了。',
            ],
            questionPrompt: '问：关于小李，可以知道什么？',
            explanationVi:
              'Tiểu Lý đột xuất có việc nên người nữ làm thay ("由我来做了"), suy ra hôm nay Tiểu Lý không ghi biên bản → Chọn B.',
          },
          {
            number: 16,
            part: 1,
            options: { A: '医院', B: '商店', C: '学校', D: '邮局' },
            answer: 'A',
            transcript: [
              '男：你的病已经好得差不多了，要注意休息，下个月记得来复查。',
              '女：听你这么一说，我就放心了。',
            ],
            questionPrompt: '问：他们最可能在什么地方？',
            explanationVi:
              'Các từ "病" (bệnh), "好得差不多了" (đỡ gần khỏi rồi), "复查" (tái khám) là ngữ cảnh ở bệnh viện (医院) → Chọn A.',
          },
          {
            number: 17,
            part: 1,
            options: { A: '不爱吃西瓜', B: '不好意思吃', C: '会吃西瓜的', D: '想客气一下' },
            answer: 'C',
            transcript: [
              '男：吃西瓜吧，刚从楼下买的。',
              '女：那我就不客气了。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi:
              'Câu "那我就不客气了" (vậy tôi không khách sáo nữa nhé) nghĩa là nhận lời và sẽ ăn dưa hấu → Chọn C.',
          },
          {
            number: 18,
            part: 1,
            options: { A: '速度越来越慢', B: '又感染病毒了', C: '文件出了问题', D: '没有什么问题' },
            answer: 'A',
            transcript: [
              '男：我的电脑速度越来越慢了，可能又中病毒了。',
              '女：是你电脑里装的东西太多了，把没用的文件删掉就好了。',
            ],
            questionPrompt: '问：男的的电脑怎么了？',
            explanationVi:
              'Người nam nói "我的电脑速度越来越慢了" (máy tính ngày càng chậm), còn người nữ giải thích là do cài quá nhiều thứ chứ không phải dính virus → Chọn A.',
          },
          {
            number: 19,
            part: 1,
            options: { A: '要注意锻炼', B: '要注意休息', C: '要努力工作', D: '要按时吃饭' },
            answer: 'A',
            transcript: [
              '女：平时一定要注意锻炼，别一天到晚光顾着工作。',
              '男：话虽然是这么说，可一忙起来，连吃饭都顾不上，哪还顾得上别的？',
            ],
            questionPrompt: '问：女的对男的提了什么建议？',
            explanationVi:
              'Người nữ khuyên "平时一定要注意锻炼" (bình thường nhất định phải chú ý rèn luyện sức khỏe) → Chọn A.',
          },
          {
            number: 20,
            part: 1,
            options: { A: '最近工作太忙', B: '准备得不充分', C: '网球水平不高', D: '以后还有机会' },
            answer: 'C',
            transcript: [
              '男：你怎么没参加比赛？你网球那么厉害，拿冠军绝对没问题。',
              '女：最近工作忙，准备得不充分。以后还会有机会的。',
            ],
            questionPrompt: '问：下面哪项不是女的没参加比赛的原因？',
            explanationVi:
              'Người nữ nêu 3 lý do A, B, D; còn trình độ tennis của cô ấy rất giỏi ("网球那么厉害"), nên C không phải là lý do → Chọn C.',
          },
        ],
      },
      {
        id: 'hsk5-m01-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: { A: '参加朋友婚礼', B: '参加公司会议', C: '参加招聘会', D: '去女朋友家' },
            answer: 'C',
            transcript: [
              '女：你的简历带了吗？',
              '男：带了。这么重要的东西怎么会忘呢？',
              '女：你怎么不系领带呢？去招聘会得穿正式点儿。',
              '男：那我系这条蓝色的吧。',
            ],
            questionPrompt: '问：男的准备去做什么？',
            explanationVi:
              'Người nữ nhắc mang sơ yếu lý lịch (简历) và thắt cà vạt vì "去招聘会得穿正式点儿" (đi hội chợ việc làm phải ăn mặc trang trọng) → Chọn C.',
          },
          {
            number: 22,
            part: 2,
            options: { A: '不够用', B: '刚够用', C: '正好', D: '很充足' },
            answer: 'D',
            transcript: [
              '女：去机场，师傅！我赶飞机，咱们走高速。',
              '男：好的。您是几点的飞机？',
              '女：九点半的。',
              '男：还有两个小时呢，来得及，不会耽误的。',
            ],
            questionPrompt: '问：男的觉得时间怎么样？',
            explanationVi:
              'Tài xế nói "还有两个小时呢，来得及，不会耽误的" (còn tận 2 tiếng nữa, kịp mà, không trễ đâu), chứng tỏ thời gian rất dư dả (很充足) → Chọn D.',
          },
          {
            number: 23,
            part: 2,
            options: { A: '今天白天', B: '今天晚上', C: '明天', D: '后天' },
            answer: 'D',
            transcript: [
              '男：小赵，报告做出来了没有？',
              '女：还没有呢，今天下班前恐怕做不完。',
              '男：白天干不完晚上干，晚上干不完就明天干，反正我后天要看到报告。',
              '女：是，局长！',
            ],
            questionPrompt: '问：男的什么时候要报告？',
            explanationVi:
              'Người nam nói rõ "反正我后天要看到报告" (dù sao ngày kia tôi phải thấy báo cáo) → Chọn D.',
          },
          {
            number: 24,
            part: 2,
            options: { A: '想在网上买东西', B: '想学习怎么注册', C: '想填写个人资料', D: '对注册感到好奇' },
            answer: 'A',
            transcript: [
              '女：你知道怎么在网上买东西吗？',
              '男：知道，很容易，不过你得先注册成为会员。',
              '女：要填很多个人资料吗？',
              '男：只要填上你的邮箱，设定用户名和密码就可以了。',
              '女：那我现在就注册一个，我想买个随身听。',
            ],
            questionPrompt: '问：女的为什么要在网上注册？',
            explanationVi:
              'Người nữ nói "那我现在就注册一个，我想买个随身听" (tôi muốn mua một máy nghe nhạc cầm tay), nên mục đích đăng ký là để mua đồ trên mạng → Chọn A.',
          },
          {
            number: 25,
            part: 2,
            options: { A: '很好吃', B: '不好吃', C: '不好说', D: '很一般' },
            answer: 'A',
            transcript: [
              '男：晚上我给你做个水煮鱼怎么样？',
              '女：你能做好吗？',
              '男：放心吧，做水煮鱼，我最拿手了。',
              '女：好啊，我这就去买鱼。',
              '男：不过，晚上有没有时间不好说。',
            ],
            questionPrompt: '问：男的水煮鱼做得怎么样？',
            explanationVi:
              '"拿手" nghĩa là rất giỏi, sở trường. Người nam nói "做水煮鱼，我最拿手了" (nấu cá luộc cay là món sở trường nhất của anh), suy ra nấu rất ngon → Chọn A.',
          },
          {
            number: 26,
            part: 2,
            options: { A: '明天上午', B: '明天中午', C: '明天晚上', D: '今天晚上' },
            answer: 'B',
            transcript: [
              '女：出席明天上午会议的人员确定了吗？',
              '男：确定了，21位专家，加上工作人员，一共27人。',
              '女：好。另外，明天中午的宴会定在哪儿了？',
              '男：就在四楼的餐厅。今天晚上我会把日程表拿给您看。',
            ],
            questionPrompt: '问：宴会安排在什么时候？',
            explanationVi:
              'Người nữ hỏi "明天中午的宴会定在哪儿了？" (bữa tiệc trưa mai đặt ở đâu?), nên tiệc được sắp xếp vào trưa mai (明天中午) → Chọn B.',
          },
          {
            number: 27,
            part: 2,
            options: { A: '跟朋友喝酒', B: '去外地出差', C: '回家吃晚饭', D: '开车看朋友' },
            answer: 'A',
            transcript: [
              '男：喂，今晚我不回家吃饭了。',
              '女：怎么了？有事啊？',
              '男：有个好朋友出差来看我，晚上免不了要喝两杯。',
              '女：嗯，打车回来吧，别开车了。',
            ],
            questionPrompt: '问：男的今晚要做什么？',
            explanationVi:
              'Người nam nói có bạn thân đi công tác ghé thăm và "晚上免不了要喝两杯" (tối nay chắc chắn phải uống vài ly), tức là đi uống rượu với bạn → Chọn A.',
          },
          {
            number: 28,
            part: 2,
            options: { A: '今年最受欢迎', B: '修理应去厂家', C: '保修期是两年', D: '下月5号后有优惠' },
            answer: 'A',
            transcript: [
              '女：这款白色洗衣机是今年最受欢迎的，您看看。',
              '男：现在有什么优惠活动吗？',
              '女：从今天起到下个月5号，买洗衣机赠送一个电饭锅。',
              '男：保修期是多长时间？',
              '女：保修期一年，厂家免费上门修理。',
            ],
            questionPrompt: '问：关于这款洗衣机，下列哪项正确？',
            explanationVi:
              'Câu đầu người nữ nói "这款白色洗衣机是今年最受欢迎的" (mẫu máy giặt màu trắng này được ưa chuộng nhất năm nay), khớp chính xác đáp án A → Chọn A.',
          },
          {
            number: 29,
            part: 2,
            options: { A: '相机', B: '摄影', C: '照片效果', D: '相机价格' },
            answer: 'A',
            transcript: [
              '男：你的相机看起来挺不错，新买的？',
              '女：是。我喜欢摄影，买好相机，照出来的效果就是不一样。',
              '男：那是，一分价钱一分货。',
              '女：我看，你的也该换换了。推荐你也买这个牌子的吧。',
            ],
            questionPrompt: '问：他们在谈论什么？',
            explanationVi:
              'Cả đoạn hội thoại xoay quanh chiếc máy ảnh mới mua ("你的相机看起来挺不错", "推荐你也买这个牌子的吧") → Chọn A.',
          },
          {
            number: 30,
            part: 2,
            options: { A: '他也在为找房子发愁', B: '他能帮女的找到房子', C: '后天他有时间帮女的', D: '他现在已经有消息了' },
            answer: 'B',
            transcript: [
              '男：还在为找房子的事发愁啊？',
              '女：是啊，一直没找到合适的。',
              '男：你放心吧，这事包在我身上，后天就给你消息。',
              '女：真的吗？那太好了，谢谢你了。',
            ],
            questionPrompt: '问：男的是什么意思？',
            explanationVi:
              '"这事包在我身上" (việc này cứ để tôi lo) thể hiện sự chắc chắn có thể giúp người nữ tìm được nhà → Chọn B.',
          },
        ],
      },
      {
        id: 'hsk5-m01-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '从前，有兄弟三人经常闹矛盾，天天吵嘴，甚至打架。父亲很为这件事烦恼，有什么好办法可以教育一下他们呢？一天，父亲拿来一把筷子，先给儿子一人一根，让他们把筷子折断，三个儿子很轻松地就将筷子折断了。然后父亲又给每个儿子一大把筷子，还是让他们把筷子折断，可是这次就没那么容易了。父亲说：“你们是否想过，这些筷子就像你们一样，在一起时是一个大集体，力量很强大。然而当你们吵嘴打架时，你们就变成了一根根的筷子，很容易就会被人打败。”',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: { A: '三个儿子关系不好', B: '不知道怎么教育孩子', C: '三个儿子常折断筷子', D: '三个儿子没有力量' },
            answer: 'A',
            questionPrompt: '31. 父亲为什么感到很烦恼？',
            explanationVi:
              'Đoạn văn nêu "兄弟三人经常闹矛盾，天天吵嘴，甚至打架。父亲很为这件事烦恼" (ba anh em hay mâu thuẫn, cãi vã, đánh nhau nên người cha rất phiền lòng) → Chọn A.',
          },
          {
            number: 32,
            part: 2,
            options: { A: '严厉地批评他们', B: '用筷子打了他们', C: '用筷子启发他们', D: '讲了筷子的故事' },
            answer: 'C',
            questionPrompt: '32. 父亲是怎么教育三个儿子的？',
            explanationVi:
              'Người cha không mắng mỏ mà cho các con bẻ từng chiếc đũa rồi bẻ cả bó đũa để gợi mở, giáo dục họ hiểu đạo lý (用筷子启发他们) → Chọn C.',
          },
          {
            number: 33,
            part: 2,
            options: { A: '兄弟之间不应该吵架', B: '教育孩子方法很重要', C: '人和筷子是一样的', D: '团结起来力量大' },
            answer: 'D',
            questionPrompt: '33. 这段话主要说明了什么道理？',
            explanationVi:
              'Người cha ví bó đũa với tập thể: "在一起时是一个大集体，力量很强大" — nhấn mạnh đạo lý đoàn kết tạo nên sức mạnh (团结起来力量大) → Chọn D.',
          },
        ],
      },
      {
        id: 'hsk5-m01-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '医院里住着一个得了重病的病人。他从房间向窗外看去，看到窗外有一棵大树，秋风中叶子一片片地掉落下来。病人的身体状况一天不如一天了。他望着飞舞的落叶，说：“当树叶全部掉光时，我也就死了。”一位画家知道后，偷偷地在病人的窗户外面画了一片绿色的树叶。一天，两天，三天，窗外那片树叶一直挂在树枝上，始终没有掉下来。正是因为窗外的这片绿叶，病人竟然奇迹般地活了下来。这就是欧·亨利著名的小说《最后一片树叶》。',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: { A: '秋天已经到了', B: '秋天快过去了', C: '他快要死了', D: '落叶很漂亮' },
            answer: 'C',
            questionPrompt: '34. 看到落叶，病人是怎么想的？',
            explanationVi:
              'Bệnh nhân nhìn lá rụng và nói "当树叶全部掉光时，我也就死了" (khi lá rụng hết thì tôi cũng sẽ chết) → Chọn C.',
          },
          {
            number: 35,
            part: 2,
            options: { A: '画家帮助了他', B: '他性格很乐观', C: '树叶没有落光', D: '医生创造了奇迹' },
            answer: 'A',
            questionPrompt: '35. 病人为什么能活下来？',
            explanationVi:
              'Một họa sĩ đã lén vẽ một chiếc lá xanh ngoài cửa sổ giúp bệnh nhân giữ niềm tin và sống sót kỳ diệu (画家帮助了他) → Chọn A.',
          },
          {
            number: 36,
            part: 2,
            options: { A: '落叶', B: '生命的奇迹', C: '善良的画家', D: '最后一片树叶' },
            answer: 'D',
            questionPrompt: '36. 这篇小说的名字是什么？',
            explanationVi:
              'Câu cuối nêu rõ: "这就是欧·亨利著名的小说《最后一片树叶》" (Chiếc lá cuối cùng) → Chọn D.',
          },
        ],
      },
      {
        id: 'hsk5-m01-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '《围城》是钱钟书所著的长篇小说。“围城”这个名字据称来自一句法国的谚语：“婚姻就像一座被围困的城堡，城外的人想冲进去，城里的人想逃出来。”这句话曾在小说中出现，也是本书中最为人熟知的一句话。很多人认为这是本书的主题。书中描写了那个年代各种各样的人物，通过细节来表现人物的心理，让你清清楚楚地看到人物性格的各个方面。读者在阅读时，往往会对他们产生熟识的感觉。这部作品还多次被改编成话剧、电影、电视剧。',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: { A: '小说', B: '话剧', C: '电影', D: '电视剧' },
            answer: 'A',
            questionPrompt: '37. 《围城》是一部什么作品？',
            explanationVi:
              'Câu đầu nêu rõ: "《围城》是钱钟书所著的长篇小说" (là tiểu thuyết dài của Tiền Chung Thư) → Chọn A.',
          },
          {
            number: 38,
            part: 2,
            options: { A: '人们熟知的一句话', B: '小说中的一句话', C: '法国的一句谚语', D: '中国的一句谚语' },
            answer: 'C',
            questionPrompt: '38. “围城”这个名字来自哪里？',
            explanationVi:
              'Bài nghe nêu rõ: "‘围城’这个名字据称来自一句法国的谚语" (xuất phát từ một câu tục ngữ Pháp) → Chọn C.',
          },
          {
            number: 39,
            part: 2,
            options: { A: '婚姻', B: '性格', C: '心理', D: '爱情' },
            answer: 'A',
            questionPrompt: '39. “围城”被用来比喻什么？',
            explanationVi:
              'Câu tục ngữ nói "婚姻就像一座被围困的城堡" (Hôn nhân giống như một tòa thành bị bao vây), nên "围城" ví von cho hôn nhân (婚姻) → Chọn A.',
          },
        ],
      },
      {
        id: 'hsk5-m01-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '一位记者去采访一位企业家，主要是为了获得他的一些丑闻资料。这位企业家端起咖啡喝了一口，立即大喊道：“哦，好烫！”咖啡杯随之滚落在地。等服务员收拾好后，企业家又把香烟倒着插入嘴中，记者赶忙提醒他，企业家慌忙将香烟拿正，不料，又将烟灰缸碰翻在地。其实，这整个过程是企业家一手安排的。当人们发现比自己优秀的人也有许多弱点时，对他抱有的对立情绪就会消失，甚至还会产生某种程度的亲切感。',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: { A: '想向他表示敬意', B: '想向他表示同情', C: '想向他进行挑战', D: '想了解他的丑闻' },
            answer: 'D',
            questionPrompt: '40. 记者为什么去采访这位企业家？',
            explanationVi:
              'Bài nghe nêu rõ: "一位记者去采访一位企业家，主要是为了获得他的一些丑闻资料" (chủ yếu để tìm hiểu tin tức bê bối của ông ấy) → Chọn D.',
          },
          {
            number: 41,
            part: 2,
            options: { A: '很慌乱', B: '很亲切', C: '很冷漠', D: '很友好' },
            answer: 'A',
            questionPrompt: '41. 这位企业家在记者面前表现得怎么样？',
            explanationVi:
              'Doanh nhân làm rơi cốc cà phê, ngậm ngược điếu thuốc, làm đổ gạt tàn — tỏ ra rất lúng túng, hoảng loạn (很慌乱) → Chọn A.',
          },
          {
            number: 42,
            part: 2,
            options: { A: '想引起记者的注意', B: '想让记者感到意外', C: '想消除记者的对立情绪', D: '想向记者表现自己的弱点' },
            answer: 'C',
            questionPrompt: '42. 企业家为什么故意这样做？',
            explanationVi:
              'Bài nghe giải thích: "当人们发现比自己优秀的人也有许多弱点时，对他抱有的对立情绪就会消失", mục đích là xóa bỏ tâm lý đối lập của phóng viên → Chọn C.',
          },
        ],
      },
      {
        id: 'hsk5-m01-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '在德国10到13岁的儿童中，一半的人拥有手机。90%的家长表示，为孩子买手机的主要原因是因为他们太忙，没有足够的时间照顾孩子，担心孩子会遇上坏人。他们希望通过手机，随时联系孩子，知道孩子在哪儿。然而，手机信息中的不健康内容，对孩子来说存在着很大的威胁，家长和老师对此也比较担心。',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: { A: '29%', B: '48.8%', C: '50%', D: '90%' },
            answer: 'C',
            questionPrompt: '43. 在德国10到13岁的儿童中，拥有手机的比例是多少？',
            explanationVi:
              'Bài nghe nêu "在德国10到13岁的儿童中，一半的人拥有手机" (một nửa = 50%) → Chọn C.',
          },
          {
            number: 44,
            part: 2,
            options: { A: '没有时间照顾孩子', B: '担心孩子遇到坏人', C: '担心孩子走错地方', D: '想随时与孩子联系' },
            answer: 'C',
            questionPrompt: '44. 下面哪项不是家长为孩子买手机的原因？',
            explanationVi:
              'Phụ huynh nêu các lý do A (không có thời gian chăm sóc), B (sợ gặp người xấu), D (muốn liên lạc bất cứ lúc nào); không nhắc đến C (sợ đi nhầm đường) → Chọn C.',
          },
          {
            number: 45,
            part: 2,
            options: { A: '手机通话费太高', B: '手机信息不健康', C: '手机被坏人抢走', D: '孩子会耽误学习' },
            answer: 'B',
            questionPrompt: '45. 家长和老师比较担心什么？',
            explanationVi:
              'Câu cuối nêu rõ: "手机信息中的不健康内容，对孩子来说存在着很大的威胁，家长和老师对此也比较担心" → Chọn B.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m01-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '有一个人看到一个残疾人摆设的小摊，就随手扔下一百元。但是不久他又回来了，并非常 __46__ 地说：“不好意思，你是一个生意人，我竟然把你当成了乞丐。”过了一段时间，他再次经过这里，那个残疾人在一个商店的门口喊住他：“我一直 __47__ 你的出现，你是第一个把我当成生意人 __48__ 的人。你看，我现在有了自己的商店，已经是一个真正的生意人了。”',
        ],
        questions: [
          {
            number: 46,
            options: { A: '愤怒', B: '喜悦', C: '遗憾', D: '抱歉' },
            answer: 'D',
            explanationVi:
              'Phía sau có câu "不好意思" (ngại quá / xin lỗi), cho thấy người này đang xin lỗi nên dùng "抱歉" (có lỗi, áy náy) → Chọn D.',
          },
          {
            number: 47,
            options: { A: '接受', B: '期待', C: '讨论', D: '鼓励' },
            answer: 'B',
            explanationVi:
              'Người khuyết tật luôn mong chờ sự xuất hiện của người kia để cảm ơn: "期待你的出现" (mong đợi sự xuất hiện của anh) → Chọn B.',
          },
          {
            number: 48,
            options: { A: '看待', B: '等候', C: '认为', D: '分析' },
            answer: 'A',
            explanationVi:
              'Cấu trúc cố định "把……当成……看待" (xem ai/cái gì như là...) → Chọn A.',
          },
        ],
      },
      {
        id: 'hsk5-m01-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '李宁被称为中国的“体操王子”。在第23届奥运会体操单项决赛的前一天，他在练习中不慎将胸大肌拉伤，疼得连手都抬不起来，深夜两三点钟还合不上眼。可是第二天到了决赛场上，李宁 __49__ 拼命一搏，为国争光。让五星红旗高高飘扬在奥运会赛场上的坚定 __50__ 支撑着他。比赛中，他完全忘记了伤痛，__51__ 出一副兴奋积极的样子，动作异常优美。最后他夺得了三枚金牌，让五星红旗三次飘扬在奥运会赛场上。领奖后，李宁在回答记者提问时说：“我们尽了最大努力 __52__，我相信十亿人民会和我们一样欢笑的。”',
        ],
        questions: [
          {
            number: 49,
            options: { A: '知道', B: '分析', C: '决心', D: '考虑' },
            answer: 'C',
            explanationVi:
              'Dù bị chấn thương nhưng ("可是") sang hôm sau Lý Ninh vẫn quyết tâm ("决心") dốc hết sức thi đấu → Chọn C.',
          },
          {
            number: 50,
            options: { A: '理想', B: '信念', C: '标准', D: '发言' },
            answer: 'B',
            explanationVi:
              'Cụm từ cố định "坚定的信念" (niềm tin kiên định) → Chọn B.',
          },
          {
            number: 51,
            options: { A: '反映', B: '观察', C: '显露', D: '表现' },
            answer: 'D',
            explanationVi:
              'Cụm từ cố định "表现出……样子" (thể hiện ra dáng vẻ...) → Chọn D.',
          },
          {
            number: 52,
            options: { A: '学习体育知识', B: '回答这个问题', C: '发挥出最佳水平', D: '支持全国人民' },
            answer: 'C',
            explanationVi:
              'Lời phát biểu sau khi nhận huy chương vàng: "Chúng tôi đã nỗ lực hết mình để phát huy trình độ tốt nhất (发挥出最佳水平)" → Chọn C.',
          },
        ],
      },
      {
        id: 'hsk5-m01-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '有一个农夫养了几头猪，他经常给这些猪喝不太干净的水，结果被动物保护协会罚了一万块钱，__53__ 是他不善待动物。后来农夫改成给猪天天吃好吃的、价钱贵的东西，结果又被动物保护协会罚了一万块钱，这次是说他太 __54__ 食物。有一天，保护协会的人又来 __55__，他们问农夫现在给猪吃些什么东西，农夫说：“我不知道给它们吃什么才好，所以我就每天给它们一百块钱，__56__。”',
        ],
        questions: [
          {
            number: 53,
            options: { A: '区别', B: '道理', C: '决定', D: '理由' },
            answer: 'D',
            explanationVi:
              'Lý do bị phạt là không đối xử tốt với động vật → dùng "理由" (lý do) → Chọn D.',
          },
          {
            number: 54,
            options: { A: '节约', B: '浪费', C: '选择', D: '热爱' },
            answer: 'B',
            explanationVi:
              'Cho lợn ăn đồ ngon và đắt tiền mỗi ngày bị cho là lãng phí (浪费) thức ăn → Chọn B.',
          },
          {
            number: 55,
            options: { A: '考试', B: '检查', C: '研究', D: '提问' },
            answer: 'B',
            explanationVi:
              'Người của hiệp hội bảo vệ động vật lại đến kiểm tra (检查) → Chọn B.',
          },
          {
            number: 56,
            options: { A: '让它们懂得消费观念', B: '让它们高兴一下', C: '让它们自己出去吃', D: '让它们学习营养知识' },
            answer: 'C',
            explanationVi:
              'Câu chuyện hài: không biết cho lợn ăn gì nên đưa mỗi con 100 tệ "让它们自己出去吃" (để chúng tự ra ngoài ăn) → Chọn C.',
          },
        ],
      },
      {
        id: 'hsk5-m01-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '到纽约，不去看看 __57__ 于世界的自然历史博物馆，将会是一件 __58__ 的事。这个由100多个国营、民营基金会，两百多家大公司及50多万会员支持的民营机构，收藏了数十万件价值连城的物品，__59__。其中还 __60__ 在中国周口店发现的史前人类头盖骨。',
        ],
        questions: [
          {
            number: 57,
            options: { A: '闻名', B: '有名', C: '出名', D: '著名' },
            answer: 'A',
            explanationVi:
              'Cụm từ cố định "闻名于世界" (nổi tiếng khắp thế giới) → Chọn A.',
          },
          {
            number: 58,
            options: { A: '容易', B: '新鲜', C: '遗憾', D: '兴奋' },
            answer: 'C',
            explanationVi:
              'Đến New York mà không thăm bảo tàng nổi tiếng này sẽ là một điều đáng tiếc (遗憾) → Chọn C.',
          },
          {
            number: 59,
            options: { A: '价格太高了', B: '真值得好好儿看一看', C: '又美观又大方', D: '世界上珍贵的东西' },
            answer: 'B',
            explanationVi:
              'Phía trước nói bảo tàng lưu giữ hàng trăm nghìn cổ vật vô giá ("价值连城"), nên vế sau kết luận "真值得好好儿看一看" (thật sự đáng xem kỹ) → Chọn B.',
          },
          {
            number: 60,
            options: { A: '登记', B: '概括', C: '保留', D: '包括' },
            answer: 'D',
            explanationVi:
              'Phía trước có "其中" (trong đó), đi với "包括" (bao gồm) là tự nhiên nhất → Chọn D.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '大熊猫的饮食非常特殊，除了食用在高山地区可以找到的各种竹子外，大熊猫也偶尔食肉。大熊猫这种独特的饮食特性使它被当地人称做“竹熊”。',
        options: {
          A: '大熊猫和竹熊是同一种动物',
          B: '大熊猫不吃高山地区的竹子',
          C: '大熊猫因为偶尔吃肉显得很独特',
          D: '大熊猫的饮食习惯和竹熊不一样',
        },
        answer: 'A',
        explanationVi:
          'Đoạn văn nói gấu trúc lớn được người địa phương gọi là "竹熊" (gấu tre), nghĩa là "大熊猫" và "竹熊" là cùng một loài động vật → Chọn A.',
      },
      {
        number: 62,
        passage:
          '20–40岁之间的正常人每分钟眨眼约20次，而在睁眼观看电视或使用电脑时，眨眼次数会减少到每分钟4–5次，所以造成泪液分泌严重不足，出现眼睛干燥酸痛的症状。',
        options: {
          A: '正常人看电视或使用电脑时会分泌眼泪',
          B: '正常人看电视或使用电脑时每分钟眨眼约20次',
          C: '每分钟眨眼4–5次对眼睛有好处',
          D: '看电视或使用电脑时眨眼的次数较少',
        },
        answer: 'D',
        explanationVi:
          'Đoạn văn nêu khi xem TV hoặc dùng máy tính, số lần chớp mắt giảm xuống chỉ còn 4–5 lần/phút (ít hơn bình thường) → Chọn D.',
      },
      {
        number: 63,
        passage:
          '不要怀疑美白产品的功效，因为真正能看出效果的美白保养需要持续两个月。美容院那些所谓的“瞬间美白”的神话，还是不要轻易相信。',
        options: {
          A: '美白产品其实没什么功效',
          B: '“瞬间美白”能在美容院实现',
          C: '可以相信美容院的美容神话',
          D: '美白产品要持续两个月才能见效',
        },
        answer: 'D',
        explanationVi:
          'Câu đầu nêu rõ: "真正能看出效果的美白保养需要持续两个月" (chăm sóc làm trắng thực sự thấy hiệu quả cần duy trì 2 tháng) → Chọn D.',
      },
      {
        number: 64,
        passage:
          '将苹果用水浸湿后，在表皮放一点儿盐，然后双手握着苹果轻轻地来回搓，这样苹果表面的脏东西很快就能搓干净。然后再用水把盐冲干净，这时的苹果才可以放心食用。',
        options: {
          A: '直接用盐搓过苹果就可以放心食用',
          B: '苹果表面的脏东西必须用盐才能搓干净',
          C: '苹果要既用水洗，又用盐搓，才能安全食用',
          D: '没有用盐搓过的苹果不能食用',
        },
        answer: 'C',
        explanationVi:
          'Đoạn văn hướng dẫn làm ướt bằng nước, chà muối, rồi rửa sạch muối bằng nước mới yên tâm ăn — đáp án C khái quát chính xác nhất → Chọn C.',
      },
      {
        number: 65,
        passage:
          '中国书法是一种很独特的视觉艺术，是中国独有的艺术。汉字是中国书法中的重要元素，因为中国书法是在中国文化里产生、发展起来的，而汉字是中国文化的基本要素之一。以汉字为依托，是中国书法区别于其他种类书法的主要标志。',
        options: {
          A: '中国书法是一种很独特的影视艺术',
          B: '中国书法是在中国文化里产生、发展起来的',
          C: '汉字与中国文化没有联系',
          D: '中国书法是中国文化产生的基础',
        },
        answer: 'B',
        explanationVi:
          'Đoạn văn nêu nguyên văn: "因为中国书法是在中国文化里产生、发展起来的" → Chọn B.',
      },
      {
        number: 66,
        passage:
          '面条是一种非常古老的食物，它起源于中国，有着源远流长的历史。中国南方的“面”是以面粉制成的面条，以蛋面为主；北方的“面”则多不用蛋，跟南方相比，北方面条较粗，面质软滑柔韧。',
        options: {
          A: '面条起源于中国的南方',
          B: '南方面条比北方面条粗一些',
          C: '北方面条是用蛋面制成的',
          D: '南方面条以蛋面为主',
        },
        answer: 'D',
        explanationVi:
          'Đoạn văn nêu rõ: "中国南方的‘面’是以面粉制成的面条，以蛋面为主" → Chọn D.',
      },
      {
        number: 67,
        passage:
          '东北虎的毛色非常美丽，额前有一个“王”字形的斑纹，一身淡黄色的长毛上夹杂着黑色条纹，显得十分漂亮。东北虎是肉食性动物，它身上最厉害的武器就是锋利的爪子和牙齿。它的爪子长达十多厘米，伸缩自如，比钢刀还锋利，就是牛皮也禁不住它一抓。',
        options: {
          A: '东北虎的皮毛是黄黑相间的',
          B: '东北虎额头上的“王”字十分漂亮',
          C: '东北虎的爪子抓不透牛皮',
          D: '东北虎的牙齿伸缩自如',
        },
        answer: 'A',
        explanationVi:
          'Đoạn văn miêu tả "一身淡黄色的长毛上夹杂着黑色条纹" (lông vàng nhạt xen lẫn sọc đen), đồng nghĩa với "黄黑相间" → Chọn A.',
      },
      {
        number: 68,
        passage:
          '交警、司机、儿童是汽车尾气最严重的受害者。2008年，深圳交警的体检结果显示，他们体内的铅含量高出常人100多倍。儿童的身高正好处于空气中铅浓度较高的位置，排铅能力又差，所以也是受害者。',
        options: {
          A: '人体内铅含量超标的原因就是汽车尾气',
          B: '交警体内铅含量超标跟他们的工作性质无关',
          C: '司机体内的铅含量高出常人100多倍',
          D: '儿童由于身高的原因恰巧呼吸到空气中较多的铅',
        },
        answer: 'D',
        explanationVi:
          'Đoạn văn nêu rõ: "儿童的身高正好处于空气中铅浓度较高的位置" (chiều cao trẻ em đúng tầm nồng độ chì cao trong không khí) → Chọn D.',
      },
      {
        number: 69,
        passage:
          '男士参加会议的时候，还是穿得正式点儿比较好。单一颜色的西装和同色系的衬衫搭配起来不会出错；领带不要过于鲜艳，最好选择单一颜色来配。细节的修饰也要注意，如果是黑色的皮鞋，千万不能穿白袜子。',
        options: {
          A: '男士参加会议时最好选择鲜艳的领带',
          B: '男士参加会议时西装颜色必须和衬衫一致',
          C: '男士参加会议时黑色皮鞋最好配白色袜子',
          D: '男士参加会议时要注意细节的修饰',
        },
        answer: 'D',
        explanationVi:
          'Đoạn văn nêu rõ: "细节的修饰也要注意" (cũng cần chú ý chăm chút các chi tiết) → Chọn D.',
      },
      {
        number: 70,
        passage:
          '根据一家公司最近公布的一份调查报告显示，2009年中国游客在法国旅游时，所购买的商品远远超过俄罗斯游客，成为法国的旅游消费冠军。',
        options: {
          A: '调查表明中国人的旅游消费世界第一',
          B: '2009年去法国旅游的中国游客人数超过了俄罗斯游客',
          C: '中国人比俄罗斯人更喜欢去法国旅游',
          D: '中国游客去法国旅游时的消费能力超过了俄罗斯游客',
        },
        answer: 'D',
        explanationVi:
          'Đoạn văn nói lượng hàng hóa du khách Trung Quốc mua ở Pháp vượt xa du khách Nga ("所购买的商品远远超过俄罗斯游客"), tức sức chi tiêu vượt qua du khách Nga → Chọn D.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m01-r-p1',
        rangeLabel: 'Câu 71–73',
        paragraphs: [
          '一个人爱好打纸牌赌博，但是一赌就输。他非常生气，发誓再也不赌了。',
          '一天，他上山放牛，将牛拴在树上吃草，自己坐在草丛中想着以前赌博的事，越想越气，越想越不服气。他摸出随身携带的牌，对自己说：“四个人打是输，三个人打也是输，两个人打还是输，我就不信，一个人打也会输？”于是他非常高兴地玩儿了起来。过了一会儿，他听到身后有人高声叫骂，说不知是哪家该死的牛跑进麦地里吃了一大片麦苗，说一定要找主人赔偿。他回头一看，糟了，原来是自己的牛惹的祸。没办法，他只得乖乖掏钱赔给人家。',
          '回家的路上，他垂头丧气，没想到一个人玩牌也会输。',
          '其实，人一旦恶习不改，他的人生就失去了赢的机会。',
        ],
        questions: [
          {
            number: 71,
            prompt: '这个人有什么爱好？',
            options: { A: '放牛', B: '吹牛', C: '赌博', D: '打赌' },
            answer: 'C',
            explanationVi:
              'Câu đầu đoạn 1 nêu rõ: "一个人爱好打纸牌赌博" (một người thích đánh bài cờ bạc) → Chọn C.',
          },
          {
            number: 72,
            prompt: '这个人为什么非常高兴地打起了牌？',
            options: {
              A: '因为他赌博赌赢了',
              B: '因为他相信一个人打牌肯定会赢',
              C: '因为他以为牛不会伤害麦苗',
              D: '因为他以为自己的牛会很听话',
            },
            answer: 'B',
            explanationVi:
              'Đoạn 2: "我就不信，一个人打也会输？" — anh ta tin rằng đánh bài một mình chắc chắn sẽ thắng nên rất vui vẻ chơi → Chọn B.',
          },
          {
            number: 73,
            prompt: '上文告诉我们什么？',
            options: {
              A: '改掉恶习，我们才会赢',
              B: '赌博的害处',
              C: '我们怎么样才能成功',
              D: '几个人打牌才会赢',
            },
            answer: 'A',
            explanationVi:
              'Đoạn cuối kết luận: "人一旦恶习不改，他的人生就失去了赢的机会" (không bỏ thói xấu thì mất cơ hội thắng; sửa được thói xấu mới thắng được) → Chọn A.',
          },
        ],
      },
      {
        id: 'hsk5-m01-r-p2',
        rangeLabel: 'Câu 74–77',
        paragraphs: [
          '当今社会，以茶待客成为人们日常交往和家庭生活中普遍的交往方式。倒茶时我们应该注意，茶不要倒得太满，七八分满最好。喝茶的客人也要以礼还礼，特别是晚辈，应双手把茶接过来，并点头致谢。',
          '在聚会吃饭时，经常会遇到带转盘的圆桌。转转盘也是有学问的，如果饭局上有长辈和儿童，为了表示尊敬，一道菜上来，应先转到主人或长者面前，待其享用之后，其他人再慢转转盘。并且，转盘应顺时针转动，忌讳时而顺时针、时而逆时针转动，或快速旋转转盘。',
          '拜年时用双手拱手行礼，既表达一种尊敬祝福之情，又有一些传统的味道。大多数情况下的拱手礼应该是左手在上右手在下，即左手压住右手。这是因为，人们一般多使用右手来持兵器，用左手压住右手则象征或表达了中国人热爱和平的意愿。当然也有特例，在出席葬礼的时候可是右手压左手，平时可千万不能搞错了。',
        ],
        questions: [
          {
            number: 74,
            prompt: '当主人给你倒茶时，你应该怎么做？',
            options: {
              A: '用双手接过茶杯，点头致谢',
              B: '直接接过茶杯即可',
              C: '一只手接过茶杯，另一只手和主人握手致谢',
              D: '用右手接过茶杯，点头致谢',
            },
            answer: 'A',
            explanationVi:
              'Câu cuối đoạn 1 nêu: "应双手把茶接过来，并点头致谢" (dùng hai tay đón chén trà và gật đầu cảm ơn) → Chọn A.',
          },
          {
            number: 75,
            prompt: '下列哪项不是聚会吃饭时所忌讳的？',
            options: {
              A: '菜应该先转到主人或长辈面前让他们先享用',
              B: '转盘飞速转动',
              C: '顺时针、逆时针交替转动转盘',
              D: '谁点的菜谁先吃',
            },
            answer: 'A',
            explanationVi:
              'Đoạn 2 nói khi món ăn lên phải xoay đến trước chủ nhà hoặc người lớn tuổi trước — đây là phép lịch sự nên làm, KHÔNG phải điều kiêng kỵ → Chọn A.',
          },
          {
            number: 76,
            prompt: '拜年时左手压住右手代表什么？',
            options: {
              A: '对别人的尊敬和祝福',
              B: '行礼人的修养',
              C: '中国人热爱和平的意愿',
              D: '中国人的传统',
            },
            answer: 'C',
            explanationVi:
              'Đoạn 3 nêu rõ: "用左手压住右手则象征或表达了中国人热爱和平的意愿" → Chọn C.',
          },
          {
            number: 77,
            prompt: '下列选项中最适合做上文标题的是：',
            options: {
              A: '酒满敬人，茶满欺人',
              B: '日常生活中的礼仪',
              C: '餐桌上的礼仪',
              D: '拱手拜年的意义',
            },
            answer: 'B',
            explanationVi:
              'Bài viết gồm 3 đoạn: lễ nghi mời trà, lễ nghi bàn ăn và lễ nghi chắp tay chúc Tết — chỉ có B ("日常生活中的礼仪" - Lễ nghi trong đời sống hằng ngày) bao quát đủ cả bài → Chọn B.',
          },
        ],
      },
      {
        id: 'hsk5-m01-r-p3',
        rangeLabel: 'Câu 78–82',
        paragraphs: [
          '朋友从国外回来，想投资开一间法国风味的饭店。',
          '我帮他精心地考察、选址、装修，终于可以开业了。可他还是不放心，让我帮他挑毛病。我说：“挺好的，赶快开业吧，早开一天早赚一天钱。”朋友看着我说：“正式开业还要等一个星期，我不能让客人有任何不满意的地方。所以我要请咨询公司替我找最挑剔的顾客来免费试吃。”',
          '“你也太认真了，先开业，发现问题再改也来得及。”',
          '“不，我不能拿顾客做试验。我作过调查，开业最初10天进店的顾客，基本上就是将来店里的长期顾客。如果你在这10天留不住顾客，你就得关门！”',
          '“为什么？”我有些不解，“一个新开的店，有点儿不足是难免的，客人也会原谅，下次改正就行了。”',
          '“不，没有下次。我刚到国外和当地人交往时，觉得他们很傻，你说什么他们都信，你如果想骗他们其实很容易，但是只要你骗他一次，以后他就永远不会再和你来往了。”',
          '我看着朋友，突然明白了为什么这些天来他如此认真。这既是他的第一个店，也可能是他的最后一个店。人生中的机会不会有很多次，把每一次机会都当做最后一次机会，那么，你就不会永远在等待下一个机会。',
        ],
        questions: [
          {
            number: 78,
            prompt: '朋友不放心什么？',
            options: {
              A: '“我”太粗心了，店里没装修好',
              B: '法国风味的店不赚钱',
              C: '“我”选址选得不好',
              D: '店里还存在一些小毛病',
            },
            answer: 'D',
            explanationVi:
              'Đoạn 2: "可他还是不放心，让我帮他挑毛病" (anh ấy vẫn không yên tâm, bảo tôi giúp tìm lỗi), tức lo trong quán vẫn còn thiếu sót nhỏ → Chọn D.',
          },
          {
            number: 79,
            prompt: '“我”一开始的时候对朋友的态度怎么样？',
            options: { A: '很生气', B: '不理解', C: '很欣赏', D: '很冷淡' },
            answer: 'B',
            explanationVi:
              'Đoạn 5 nêu rõ: "‘为什么？’我有些不解" (tôi có chút không hiểu) → Chọn B.',
          },
          {
            number: 80,
            prompt: '朋友为什么迟迟不开业？',
            options: {
              A: '因为他的店不合格',
              B: '因为没有顾客',
              C: '因为他不想拿顾客做试验',
              D: '因为店里的东西还没购置全',
            },
            answer: 'C',
            explanationVi:
              'Đoạn 4 nêu rõ: "不，我不能拿顾客做试验" (không thể lấy khách hàng ra làm thí nghiệm) → Chọn C.',
          },
          {
            number: 81,
            prompt: '根据上文，下列说法中正确的是：',
            options: {
              A: '朋友要请一些顾客来他的店里免费试吃',
              B: '在国外时当地人不怕被欺骗',
              C: '开业最初10天进店的顾客都是店里的长期顾客',
              D: '在国外时当地人不愿意与外来人交往',
            },
            answer: 'A',
            explanationVi:
              'Đoạn 2 nêu: "所以我要请咨询公司替我找最挑剔的顾客来免费试吃" → Chọn A.',
          },
          {
            number: 82,
            prompt: '“我”明白了什么？',
            options: {
              A: '要把握人生中的每一次机会',
              B: '朋友的店里真的有问题',
              C: '人是不能被骗的',
              D: '开业最初10天对饭店很重要',
            },
            answer: 'A',
            explanationVi:
              'Đoạn cuối rút ra bài học: "人生中的机会不会有很多次，把每一次机会都当做最后一次机会" (cần nắm bắt mọi cơ hội trong đời) → Chọn A.',
          },
        ],
      },
      {
        id: 'hsk5-m01-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '春秋战国时期，秦国的商鞅实行变法，发布了新的政令。为了让老百姓相信自己，商鞅下令在都城南门外竖起一根三丈长的木头，并当众许下诺言，谁能把这根木头搬到北门，赏金10两。大家不相信如此简单的事能得到如此高的奖赏，结果没人肯出来试一试。于是，商鞅将赏金提高到50两。终于有人禁不住奖赏的诱惑，将木头扛到了北门。商鞅立即赏了他50两黄金。商鞅这一举动在百姓心中树立了威信，于是商鞅接下来发布的法令就很快在秦国推广开了。商鞅变法使秦国渐渐强盛，最终统一了中国。',
          '而就在商鞅“立木取信”的地方，在商鞅之前400年，却曾发生过一场令人哭笑不得的闹剧。',
          '周幽王有个美丽的妃子，从来不笑。为了能够让她笑一笑，周幽王下令在都城附近的20多座烽火台上点起烽火——这是边关报警的信号。将士们见到烽火，以为是边关出了问题，于是纷纷赶来，等弄明白这是君王想看妃子的笑容而想到的办法后，都生气地离开了。五年后，周国遭到攻击，幽王再次点起烽火，但是将士们谁也不愿再上当了，结果幽王被逼自杀。',
          '一个“立木取信”，[[u]]一诺千金[[/u]]；一个帝王无信，玩弄将士。可见，“信”对一个国家的兴衰存亡起着非常重要的作用。',
        ],
        questions: [
          {
            number: 83,
            prompt: '商鞅为什么要提高赏金？',
            options: {
              A: '因为没有人去搬木头',
              B: '因为商鞅很有钱',
              C: '因为他想看看人们是否贪财',
              D: '因为人们想看商鞅的笑话',
            },
            answer: 'A',
            explanationVi:
              'Đoạn 1: "结果没人肯出来试一试。于是，商鞅将赏金提高到50两" (vì không ai chịu ra vác gỗ thử) → Chọn A.',
          },
          {
            number: 84,
            prompt: '商鞅“立木取信”后出现了什么结果？',
            options: {
              A: '遭到百姓的辱骂',
              B: '得到百姓的信任',
              C: '被百姓打死了',
              D: '被逼自杀了',
            },
            answer: 'B',
            explanationVi:
              'Đoạn 1: "商鞅这一举动在百姓心中树立了威信" (tạo dựng uy tín, có được sự tin tưởng của dân chúng) → Chọn B.',
          },
          {
            number: 85,
            prompt: '周幽王第一次为什么在烽火台上点起烽火？',
            options: {
              A: '因为有敌人攻击',
              B: '因为他喜欢火',
              C: '因为他想让妃子笑一笑',
              D: '因为他想戏弄将士',
            },
            answer: 'C',
            explanationVi:
              'Đoạn 3: "为了能够让她笑一笑，周幽王下令在都城附近的20多座烽火台上点起烽火" → Chọn C.',
          },
          {
            number: 86,
            prompt: '上文最后一段画线词语“一诺千金”是什么意思？',
            options: {
              A: '一句话卖一千两黄金',
              B: '一千两黄金一个许诺',
              C: '比喻非常讲信用',
              D: '说明信用的重要性',
            },
            answer: 'C',
            explanationVi:
              'Thành ngữ "一诺千金" (một lời hứa đáng giá nghìn vàng) dùng để ví người rất giữ chữ tín (比喻非常讲信用) → Chọn C.',
          },
        ],
      },
      {
        id: 'hsk5-m01-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '“小虎队”是80年代末90年代初中国流行歌坛最走红的演唱组合之一，曾创下了演唱会20多场场场爆满的纪录，震撼了歌坛，成为当时中国最活跃的歌坛新人组合之一。但是“小虎队”成员因为要上学、服兵役等，于1991年宣布解散。',
          '2010年虎年中国中央电视台的春节联欢晚会上，小虎队在观众的欢呼声中进行了解散20年来的第一次集体表演。伴着《爱》的手语舞蹈、《蝴蝶飞呀》的机械舞步，那些平日烂熟于心的旋律、看起来有点儿土的动作，在晚会上竟是那般的美好。最后，《青苹果乐园》的音乐响起，把一代人关于青春、关于童年的美好回忆推向了高潮。“霹雳虎”吴奇隆、“乖乖虎”苏有朋、“小帅虎”陈志朋，当年稚气未脱的十几岁的少年，在漫长的岁月中经历各自的人生起伏，不觉间早已步入人生的[[u]]而立之年[[/u]]，但他们却成为美好青春、年轻朝气的最好象征。而听着那些老歌长大的一代人，也仿佛在熟悉的歌词和旋律中回到了年少时光。',
          '小虎队的表演，赢得了一致好评，不管场内还是场外，观众们都跟随他们唱起那些年轻岁月里耳熟能详的歌曲，每首都让人心潮澎湃。',
        ],
        questions: [
          {
            number: 87,
            prompt: '“小虎队”指的是什么？',
            options: {
              A: '演唱会的名字',
              B: '演唱组合的名字',
              C: '一个歌手的名字',
              D: '一首歌的名字',
            },
            answer: 'B',
            explanationVi:
              'Câu đầu đoạn 1: "‘小虎队’是80年代末90年代初中国流行歌坛最走红的演唱组合之一" (tên một nhóm nhạc) → Chọn B.',
          },
          {
            number: 88,
            prompt: '下列哪项不是“小虎队”在2010年春节联欢晚会上唱的歌曲？',
            options: { A: '爱', B: '蝴蝶飞呀', C: '红蜻蜓', D: '青苹果乐园' },
            answer: 'C',
            explanationVi:
              'Đoạn 2 chỉ nhắc đến 3 bài 《爱》, 《蝴蝶飞呀》 và 《青苹果乐园》; không nhắc đến 《红蜻蜓》 → Chọn C.',
          },
          {
            number: 89,
            prompt: '文中画线词语“而立之年”是指他们现在多大年龄？',
            options: { A: '20多岁', B: '30多岁', C: '40多岁', D: '50多岁' },
            answer: 'B',
            explanationVi:
              '"而立之年" (tuổi tam thập nhi lập) chỉ độ tuổi 30 (30多岁) → Chọn B.',
          },
          {
            number: 90,
            prompt: '“小虎队”有什么象征意义？',
            options: {
              A: '美好的青春，年轻的朝气',
              B: '三只小老虎',
              C: '人生的起伏不定',
              D: '好听的歌曲',
            },
            answer: 'A',
            explanationVi:
              'Đoạn 2 nêu rõ: "但他们却成为美好青春、年轻朝气的最好象征" → Chọn A.',
          },
        ],
      },
    ],
  },
  writing: {
    totalQuestions: 10,
    part1Order: [
      {
        number: 91,
        words: ['计划', '我们的', '活动', '取消了', '原因', '天气的', '因为', '而'],
        acceptedAnswers: ['我们的活动计划因为天气的原因而取消了。'],
        explanationVi:
          'Cấu trúc câu rút gọn nhân quả "因为……而……": Chủ ngữ ("我们的活动计划") đứng đầu câu, tiếp theo là nguyên nhân ("因为天气的原因") rồi đến kết quả ("而取消了").',
      },
      {
        number: 92,
        words: ['翻过', '的', '桌子上', '被', '好像', '人', '东西'],
        acceptedAnswers: ['桌子上的东西好像被人翻过。'],
        explanationVi:
          'Câu chữ 被: Chủ ngữ ("桌子上的东西") + phó từ ("好像") + 被 + tác nhân ("人") + động từ ("翻过").',
      },
      {
        number: 93,
        words: ['你', '可以', '怎么', '计划', '呢', '这项', '破坏'],
        acceptedAnswers: ['你怎么可以破坏这项计划呢？'],
        explanationVi:
          'Câu phản vấn: Chủ ngữ ("你") + "怎么可以" (sao có thể) + động từ ("破坏") + tân ngữ ("这项计划") + trợ từ ngữ khí ("呢？").',
      },
      {
        number: 94,
        words: ['治好', '是', '这位', '老大夫', '我的病', '的'],
        acceptedAnswers: ['是这位老大夫治好我的病的。', '我的病是这位老大夫治好的。'],
        explanationVi:
          'Cấu trúc nhấn mạnh "是……的": nhấn mạnh người thực hiện hành động ("这位老大夫"). Có thể viết "是这位老大夫治好我的病的。" hoặc "我的病是这位老大夫治好的。".',
      },
      {
        number: 95,
        words: ['曾经', '我', '找', '一个', '她', '忙', '我们', '帮'],
        acceptedAnswers: ['我曾经找她帮我们一个忙。'],
        explanationVi:
          'Câu kiêm ngữ: Chủ ngữ ("我") + phó từ thời gian ("曾经") + động từ 1 ("找") + kiêm ngữ ("她") + động từ 2 ("帮我们一个忙" — cụm tách hợp 帮忙).',
      },
      {
        number: 96,
        words: ['知道', '该', '我', '听', '谁的', '不', '好'],
        acceptedAnswers: ['我不知道该听谁的好。'],
        explanationVi:
          'Cấu trúc "不知道该……好" (không biết nên làm thế nào cho phải): 我不知道 + 该听谁的 + 好。',
      },
      {
        number: 97,
        words: ['不', '我', '忙', '过来', '了', '实在'],
        acceptedAnswers: ['我实在忙不过来了。'],
        explanationVi:
          'Bổ ngữ khả năng dạng phủ định "忙不过来" (bận không xuể), đi kèm phó từ mức độ "实在" (thật sự) và trợ từ "了".',
      },
      {
        number: 98,
        words: ['我', '随便', '别人', '相信', '的', '话', '从不'],
        acceptedAnswers: ['我从不随便相信别人的话。'],
        explanationVi:
          'Chủ ngữ ("我") + phó từ phủ định ("从不" - chưa bao giờ) + trạng ngữ ("随便" - tùy tiện) + động từ ("相信") + tân ngữ ("别人的话").',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。',
      keywords: ['回国', '帮助', '不得不', '遗憾', '祝福'],
      sampleEssay:
        '下个月，我的好朋友就要回国了。以前她常常帮助我，虽然我不想让她离开，但这次却不得不跟她说“再见”了。我们在一起学习的时间很短，有些遗憾，但我还是祝福她以后生活幸福，一切顺利。',
      sampleTranslationVi:
        'Tháng sau, bạn thân của tôi sắp về nước rồi. Trước đây cô ấy thường xuyên giúp đỡ tôi, tuy tôi không muốn để cô ấy rời đi, nhưng lần này đành phải nói lời "tạm biệt" với cô ấy. Thời gian chúng tôi học cùng nhau rất ngắn, có chút tiếc nuối, nhưng tôi vẫn chúc phúc cho cô ấy sau này cuộc sống hạnh phúc, mọi việc thuận lợi.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m01-q100.webp',
      imageAlt: 'Một người mặc vest đang cầm và đếm xấp tiền mặt 100 tệ',
      sceneHintVi:
        'Ảnh minh họa một người mặc vest đang đếm xấp tiền mặt mệnh giá 100 nhân dân tệ. Có thể viết về thu nhập tăng lên, quan niệm tiêu dùng và đầu tư của người trẻ hiện nay.',
      sampleEssay:
        '现在，中国人手里的钱越来越多了，消费观念也发生了改变。尤其是年轻人，他们不愿像父母那样，把钱存在银行里，而是更愿意把钱投资在股票上、商业上。他们善于抓住机会，实现理想。',
      sampleTranslationVi:
        'Hiện nay, tiền trong tay người Trung Quốc ngày càng nhiều, quan niệm tiêu dùng cũng đã thay đổi. Đặc biệt là giới trẻ, họ không muốn giống như cha mẹ chỉ gửi tiền vào ngân hàng, mà sẵn sàng đem tiền đầu tư vào cổ phiếu, kinh doanh hơn. Họ giỏi nắm bắt cơ hội để thực hiện lý tưởng.',
    },
  },
};
