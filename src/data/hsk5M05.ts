import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M05_EXAM: Hsk5Exam = {
  id: 'hsk5-m05',
  code: 'HSK5-M05',
  title: 'Đề thi thử HSK 5 · Mô phỏng 5 (HSK5-M05)',
  subtitle:
    'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 5',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m05.mp3',
  pdfDriveUrl: '',
  mp3DriveUrl: '',
  sectionDurationsSec: {
    listening: 30 * 60 + 15,
    reading: 45 * 60,
    writing: 40 * 60,
  },
  listening: {
    totalQuestions: 45,
    groups: [
      {
        id: 'hsk5-m05-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '坐飞机',
              B: '坐轮船',
              C: '坐火车',
              D: '坐地铁',
            },
            answer: 'B',
            transcript: [
              '男：听说你下周要去日本旅行，飞机票买好了吗？',
              '女：这次时间比较充足，我觉得坐船去更便宜一些。',
            ],
            questionPrompt: '问：女的可能怎么去日本？',
            explanationVi: '“我觉得坐船去更便宜一些” — Cô chọn đi tàu thủy vì giá rẻ hơn.',
          },
          {
            number: 2,
            part: 1,
            options: {
              A: '抱歉',
              B: '生气',
              C: '高兴',
              D: '难过',
            },
            answer: 'A',
            transcript: ['男：你能陪我看会儿电视吗？', '女：不好意思，我太忙了，都把你忘了。'],
            questionPrompt: '问：女的是什么态度？',
            explanationVi: '“不好意思” ở đây là lời xin lỗi vì gây bất tiện.',
          },
          {
            number: 3,
            part: 1,
            options: {
              A: '喜欢的颜色',
              B: '流行的衣服',
              C: '喜欢的衣服',
              D: '流行的颜色',
            },
            answer: 'D',
            transcript: [
              '女：这两件看上去都不错，你帮我挑一下吧。',
              '男：你要是赶时髦就买这件大红色的，现在大街上的人都穿这种颜色的。',
            ],
            questionPrompt: '问：他们在谈论什么？',
            explanationVi:
              '“现在大街上的人都穿这种颜色的” — Người trên phố đều mặc đỏ tươi, chứng tỏ màu này đang thịnh hành.',
          },
          {
            number: 4,
            part: 1,
            options: {
              A: '女的昨天来上课了',
              B: '男的昨天去医院了',
              C: '男的昨天没来上课',
              D: '女的有昨天的笔记',
            },
            answer: 'C',
            transcript: [
              '男：我昨天没来上课，能借我看一下你的笔记吗？',
              '女：太不巧了，昨天我去医院了，也没来上课，你问一下莉莎吧。',
            ],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi:
              '“我昨天没来上课，能借我看一下你的笔记吗” — Anh phải mượn vở ghi vì hôm qua vắng mặt trên lớp.',
          },
          {
            number: 5,
            part: 1,
            options: {
              A: '老谷的车坏了',
              B: '老谷辞职了',
              C: '老谷去世了',
              D: '老谷会开车',
            },
            answer: 'C',
            transcript: [
              '男：最近怎么总也看不见老谷呢？',
              '女：你还不知道吗？上个星期他出了车祸，说走就走了。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi: '“走了” trong lời tiếc thương là cách nói giảm chỉ việc qua đời.',
          },
          {
            number: 6,
            part: 1,
            options: {
              A: '上课',
              B: '等人',
              C: '找人',
              D: '休息',
            },
            answer: 'A',
            transcript: [
              '男：打扰了，请问这是张老师的办公室吗？',
              '女：是的，不过他现在正上课呢，你先坐这儿等一会儿吧。',
            ],
            questionPrompt: '问：张老师在干什么？',
            explanationVi: 'Từ “正” cho biết giờ học đang diễn ra.',
          },
          {
            number: 7,
            part: 1,
            options: {
              A: '男的给她打折卡了',
              B: '新世界在打折促销',
              C: '新世界东西很便宜',
              D: '女的有新世界打折卡',
            },
            answer: 'D',
            transcript: [
              '男：你最近怎么总去新世界买东西啊？那儿的东西多贵呀。',
              '女：我朋友给了我几张新世界的打折卡。',
            ],
            questionPrompt: '问：女的最近为什么总去新世界买东西？',
            explanationVi:
              '“我朋友给了我几张新世界的打折卡” — Bạn cô đã tặng mấy thẻ giảm giá của Tân Thế Giới.',
          },
          {
            number: 8,
            part: 1,
            options: {
              A: '丁瑞有很多问题',
              B: '丁瑞不愿意说话',
              C: '丁瑞不愿意帮别人',
              D: '丁瑞的汉语很好',
            },
            answer: 'D',
            transcript: ['男：咱们班新来的丁瑞汉语怎么样？', '女：没的说，有什么问题你尽管问他。'],
            questionPrompt: '问：关于丁瑞，可以知道什么？',
            explanationVi: '“没的说” là lời khen trình độ tiếng Trung của Đinh Thụy rất tốt.',
          },
          {
            number: 9,
            part: 1,
            options: {
              A: '朋友',
              B: '夫妻',
              C: '同事',
              D: '父女',
            },
            answer: 'B',
            transcript: [
              '女：亲爱的，咱家的热水器又坏了，你能过来修一下吗？',
              '男：都用了这么多年了，明天咱们去买台新的吧。',
            ],
            questionPrompt: '问：根据对话，两个人的关系最可能是：',
            explanationVi:
              '“亲爱的，咱家的热水器又坏了” — Cách gọi thân mật và việc nói về bình nước nóng nhà mình gợi quan hệ vợ chồng.',
          },
          {
            number: 10,
            part: 1,
            options: {
              A: '找人',
              B: '买手机',
              C: '打电话',
              D: '问路',
            },
            answer: 'C',
            transcript: ['男：喂，你好！麻烦找一下王老师。', '女：好的，请稍等！王老师，你的电话。'],
            questionPrompt: '问：他们在做什么？',
            explanationVi:
              '“好的，请稍等！王老师，你的电话” — Lời chào qua máy và lời nhờ chờ để chuyển cho thầy Vương cho thấy đây là cuộc gọi.',
          },
          {
            number: 11,
            part: 1,
            options: {
              A: '小王昨晚参加了聚会',
              B: '小王昨晚没睡好',
              C: '女的不愿意提起男的',
              D: '邻居没有精神',
            },
            answer: 'B',
            transcript: [
              '男：小王，你怎么了？看起来这么没精神呢。',
              '女：别提了，我家邻居昨晚搞聚会，我也跟着一宿没睡。',
            ],
            questionPrompt: '问：根据对话，下列说法哪项是正确的？',
            explanationVi: '“我也跟着一宿没睡” — “Một đêm không ngủ” giải thích vì sao Tiểu Vương thiếu ngủ.',
          },
          {
            number: 12,
            part: 1,
            options: {
              A: '游客',
              B: '导游',
              C: '记者',
              D: '学生',
            },
            answer: 'B',
            transcript: ['女：各位游客早上好，我们今天行程的第一站是都江堰。', '男：那儿离青城山远吗？'],
            questionPrompt: '问：女的可能是做什么的？',
            explanationVi:
              '“各位游客早上好” — Lời chào cả đoàn du khách là cách hướng dẫn viên mở đầu buổi tham quan.',
          },
          {
            number: 13,
            part: 1,
            options: {
              A: '父女',
              B: '夫妻',
              C: '恋人',
              D: '母子',
            },
            answer: 'A',
            transcript: ['男：宝贝，都11点了，快睡吧。', '女：不行啊，爸爸，我的作业还没做完呢。'],
            questionPrompt: '问：他们是什么关系？',
            explanationVi: '“宝贝” — Một người gọi bố, người kia âu yếm gọi con là cục cưng.',
          },
          {
            number: 14,
            part: 1,
            options: {
              A: '喝了很多酒',
              B: '昨晚加班了',
              C: '想去医院',
              D: '喜欢喝茶',
            },
            answer: 'A',
            transcript: [
              '男：我昨天晚上酒喝多了，到现在还头疼呢。',
              '女：快喝点儿茶水吧，好好儿休息一下，要不怎么上班啊？',
            ],
            questionPrompt: '问：关于男的，可以知道什么？',
            explanationVi: '“我昨天晚上酒喝多了” — Anh thừa nhận tối qua mình đã uống quá chén.',
          },
          {
            number: 15,
            part: 1,
            options: {
              A: '上午',
              B: '下午',
              C: '中午',
              D: '晚上',
            },
            answer: 'C',
            transcript: [
              '男：你今天晚上去参加方宇的生日宴会吗？',
              '女：哪能不去啊？我上了一上午的课，刚下课，正准备去吃饭呢。',
            ],
            questionPrompt: '问：对话最可能发生在什么时候？',
            explanationVi:
              '“我上了一上午的课，刚下课，正准备去吃饭呢” — Vừa hết buổi học sáng và sắp ăn cơm nên lúc đó là buổi trưa.',
          },
          {
            number: 16,
            part: 1,
            options: {
              A: '去北京旅游',
              B: '去韩国旅游',
              C: '去北京买充电器',
              D: '去北京学习英语',
            },
            answer: 'D',
            transcript: [
              '男：下周就要放假了，这个假期还打算去韩国旅游吗？',
              '女：我的英语成绩太差了，想去北京学学英语，给自己充充电。',
            ],
            questionPrompt: '问：女的假期想干什么？',
            explanationVi: '“想去北京学学英语” — Cô muốn đến Bắc Kinh để học thêm tiếng Anh.',
          },
          {
            number: 17,
            part: 1,
            options: {
              A: '商场',
              B: '家里',
              C: '网上',
              D: '超市',
            },
            answer: 'C',
            transcript: [
              '女：这件衬衫真好看，可是价钱太贵了。',
              '男：是有点儿贵，我们回家上网看看，网上肯定比商场便宜。',
            ],
            questionPrompt: '问：男的准备在哪儿买衬衫？',
            explanationVi:
              '“我们回家上网看看，网上肯定比商场便宜” — Hai người định về tra trên mạng vì nghĩ giá thấp hơn ở cửa hàng.',
          },
          {
            number: 18,
            part: 1,
            options: {
              A: '叫女的别睡了',
              B: '刘星不可能请客',
              C: '想坐飞机',
              D: '想吃肯德基',
            },
            answer: 'B',
            transcript: [
              '女：刘星说如果他这次考了全班第一，他就请大家吃肯德基。',
              '男：别做梦了，要想吃刘星的东西可比登天还难。',
            ],
            questionPrompt: '问：男的是什么意思？',
            explanationVi:
              '“别做梦了，要想吃刘星的东西可比登天还难” — So với lên trời còn khó hơn là cách nói Lưu Tinh khó lòng mời ăn.',
          },
          {
            number: 19,
            part: 1,
            options: {
              A: '30岁',
              B: '28岁',
              C: '32岁',
              D: '29岁',
            },
            answer: 'B',
            transcript: [
              '男：你女儿不小了吧？怎么还没结婚呢？',
              '女：都30了，比你儿子还大两岁呢。看你多好，孙子都1岁了。',
            ],
            questionPrompt: '问：男的的儿子今年多大？',
            explanationVi:
              '“都30了，比你儿子还大两岁呢” — Con gái cô 30 tuổi và hơn con trai anh hai tuổi, nên cậu 28.',
          },
          {
            number: 20,
            part: 1,
            options: {
              A: '男的和女的是夫妻',
              B: '男的每天在家吃饭',
              C: '女的的丈夫很少做饭',
              D: '女的让她哥哥去做饭',
            },
            answer: 'C',
            transcript: ['男：你们家每天谁做饭？', '女：你说呢？你哥哥从来都是一到家就吃饭。'],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi:
              '“你哥哥从来都是一到家就吃饭” — Chồng cô luôn về là có cơm ăn ngay nên ít khi tự nấu.',
          },
        ],
      },
      {
        id: 'hsk5-m05-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: {
              A: '小张想买一件大衣',
              B: '女的要去英国留学',
              C: '他们要为小张选礼物',
              D: '男的喜欢逛商场',
            },
            answer: 'C',
            transcript: [
              '女：小张要去英国留学了，咱们送他份礼物吧。',
              '男：好啊，送他一件大衣怎么样？英国的天气特别冷，刚去肯定不适应。',
              '女：好吧。到时你帮我选选款式和颜色，给点儿意见吧。',
              '男：没问题。等哪天你有时间告诉我，咱俩一块儿去商场看看。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              '“咱们送他份礼物吧” — Họ đề nghị tặng Tiểu Trương một món quà nên cần cùng chọn quà.',
          },
          {
            number: 22,
            part: 2,
            options: {
              A: '拉肚子',
              B: '感冒了',
              C: '吃了不干净的东西',
              D: '减肥药吃多了',
            },
            answer: 'B',
            transcript: [
              '女：早就告诉你哈尔滨比沈阳冷多了，你要是多穿点儿就不会感冒了。',
              '男：当初听你的就好了，现在说这些也没用了啊！',
              '女：我最近也不太舒服，不知道是不是吃了不干净的东西，这几天一直拉肚子。',
              '男：我看是因为你吃了减肥药吧？',
            ],
            questionPrompt: '问：男的怎么了？',
            explanationVi:
              '“你要是多穿点儿就不会感冒了” — Lời trách giá như mặc thêm áo cho thấy người kia đã bị cảm.',
          },
          {
            number: 23,
            part: 2,
            options: {
              A: '不耐烦',
              B: '高兴',
              C: '体贴',
              D: '伤心',
            },
            answer: 'A',
            transcript: [
              '女：快睡觉吧，都12点了，明天还得上班呢。',
              '男：我才想起来这份报告明天必须交。这几天一直在看足球比赛，把这事儿都忘了。',
              '女：你都这么大的人了，还总是让我操心。',
              '男：别唠叨了，你先睡吧，不用等我了。',
            ],
            questionPrompt: '问：男的是什么态度？',
            explanationVi: '“别唠叨了” — Câu bảo đừng cằn nhằn và cứ ngủ trước bộc lộ sự mất kiên nhẫn.',
          },
          {
            number: 24,
            part: 2,
            options: {
              A: '买房子',
              B: '去幼儿园',
              C: '租房子',
              D: '去医院',
            },
            answer: 'C',
            transcript: [
              '女：我们这儿交通特别方便，附近还有银行、幼儿园、医院、超市，您选择这套房子一定不会错。',
              '男：就是房租有点儿贵，你能不能和房东再商量商量？',
              '女：您放心吧，我们的租金绝对合理。再说，您送孩子去幼儿园还能省下打车钱呢。',
              '男：那倒也是，那我后天就搬进来吧。',
            ],
            questionPrompt: '问：男的打算做什么？',
            explanationVi: '“房租” — Các từ về tiền thuê và giá thuê cho thấy họ đang bàn chuyện thuê nhà.',
          },
          {
            number: 25,
            part: 2,
            options: {
              A: '最近生病了',
              B: '考试通过了',
              C: '最近家里有事',
              D: '最近没来上课',
            },
            answer: 'D',
            transcript: [
              '女：昨天的考试成绩公布了，你知道吗？李明居然没通过！',
              '男：是挺奇怪的，以前他的成绩可不错啊，但最近他一直没来上课。',
              '女：他不会生病了吧？',
              '男：不知道，他很少缺课，可能是家里有什么事吧。',
            ],
            questionPrompt: '问：关于李明，可以知道什么？',
            explanationVi: 'Cụm “一直没来上课” cho biết gần đây người đó liên tục vắng học.',
          },
          {
            number: 26,
            part: 2,
            options: {
              A: '旅游去了',
              B: '常锻炼身体',
              C: '身体不太好',
              D: '最近比较忙',
            },
            answer: 'C',
            transcript: [
              '男：你们家老张最近忙什么呢？是不是旅游去了？',
              '女：哪儿啊！他每天就在家躺着，而且年纪大了，老毛病还不少。',
              '男：这老年人啊，上了岁数就应该多到外面锻炼锻炼，要不然很多病都会找上门来的。',
              '女：说的就是啊。回头你帮我劝劝他。',
            ],
            questionPrompt: '问：关于老张，下列说法哪项正确？',
            explanationVi:
              '“他每天就在家躺着，而且年纪大了，老毛病还不少” — Ông lớn tuổi, hay nằm ở nhà và có nhiều bệnh cũ.',
          },
          {
            number: 27,
            part: 2,
            options: {
              A: '朝阳体育场',
              B: '五里河体育场',
              C: '公园',
              D: '车站',
            },
            answer: 'A',
            transcript: [
              '女：请问，去体育场怎么走？',
              '男：你说的是哪个体育场？五里河体育场还是朝阳体育场？',
              '女：我只知道那儿的附近有个公园。',
              '男：哦，那是朝阳体育场。你一直往前走，坐15路公共汽车，到终点站下车就行了。',
            ],
            questionPrompt: '问：女的想去哪里？',
            explanationVi:
              '“那是朝阳体育场” — Người trả lời xác định nơi đang nói tới là sân vận động Triều Dương.',
          },
          {
            number: 28,
            part: 2,
            options: {
              A: '孩子的学习',
              B: '小宋的年龄',
              C: '出国留学',
              D: '留学时间',
            },
            answer: 'C',
            transcript: [
              '男：小宋昨天辞职了，真让我们大吃一惊。他可真是想干什么就干什么呀！',
              '女：这你就不懂了，人家想趁年轻出国学习，丰富自己的知识，多见见世面。',
              '男：可是他这一走，父母、爱人、孩子怎么办呢？',
              '女：又不是一辈子都不回来了，只不过几年的时间，就克服一下呗！',
            ],
            questionPrompt: '问：他们在谈论什么？',
            explanationVi: '“人家想趁年轻出国学习” — Hai bên cân nhắc có nên ra nước ngoài học hay không.',
          },
          {
            number: 29,
            part: 2,
            options: {
              A: '女的要去新加坡度蜜月',
              B: '女的打算10月去日本',
              C: '女的结婚5年了',
              D: '女的打算7月结婚',
            },
            answer: 'A',
            transcript: [
              '女：今年7月我和张明打算去日本旅行。',
              '男：你和张明恋爱快5年了吧，打算什么时候结婚啊？这次日本旅行是不是就是蜜月旅行啊？',
              '女：想哪儿去了！我们今年的确打算结婚，不过是在10月，到时候去新加坡旅行。',
              '男：原来是这样啊。那我就提前祝你们新婚愉快！',
            ],
            questionPrompt: '问：根据对话，下列说法哪项正确？',
            explanationVi:
              '“到时候去新加坡旅行” — Cô nói đến kế hoạch kết hôn rồi đi Singapore du lịch cùng nhau.',
          },
          {
            number: 30,
            part: 2,
            options: {
              A: '很差',
              B: '一般',
              C: '很好',
              D: '比厨师好',
            },
            answer: 'C',
            transcript: [
              '女：快尝尝我做的菜味道怎么样，给评价一下。',
              '男：我看厨师做的也就是这个水平。',
              '女：你呀，就知道哄我开心，我刚学做饭，还不知道自己是什么水平吗？',
              '男：真的很好，刚学会就做成这样已经很不错了，我还不如你呢。',
            ],
            questionPrompt: '问：男的认为女的做饭怎么样？',
            explanationVi:
              '“真的很好，刚学会就做成这样已经很不错了” — Lời khen mới học đã làm được như vậy cho thấy đánh giá rất tốt.',
          },
        ],
      },
      {
        id: 'hsk5-m05-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '《论语》流传了2500多年，影响了世世代代的中国人。几乎每一个中国人都能说出几句《论语》中的经典语句。《论语》的真谛就是告诉大家怎么样才能过上我们心灵所向往的那种快乐的生活。北京师范大学于丹教授紧扣21世纪人类面临的心灵困惑，结合其深厚的文学修养，运用女性特有的情感，从中国人的理想和人生观等七个方面，以独特的个性视角解读了《论语》，从而著成了《论语心得》一书。全书以白话解释经典，以经典解释智慧，以智慧解释人生，是一本可以了解中国文化的好书。',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: {
              A: '2000多年',
              B: '3000多年',
              C: '2500多年',
              D: '3500多年',
            },
            answer: 'C',
            questionPrompt: '31. 《论语》流传了多少年了？',
            explanationVi:
              '“《论语》流传了2500多年” — Mốc nêu trong bài là hơn 2.500 năm lưu truyền của Luận ngữ.',
          },
          {
            number: 32,
            part: 2,
            options: {
              A: '写了《论语》',
              B: '写了《论语心得》',
              C: '是一个书商',
              D: '是北京大学教授',
            },
            answer: 'B',
            questionPrompt: '32. 根据上文，于丹教授：',
            explanationVi:
              '“著成了《论语心得》一书” — Vu Đan viết cuốn cảm nhận sau khi diễn giải Luận ngữ từ góc nhìn riêng.',
          },
          {
            number: 33,
            part: 2,
            options: {
              A: '《论语》',
              B: '《论语心得》',
              C: 'A和B',
              D: 'A、B都不是',
            },
            answer: 'B',
            questionPrompt: '33. 上文是关于哪本书的介绍？',
            explanationVi:
              '“《论语心得》” — Bài giới thiệu cách cuốn Luận ngữ tâm đắc dùng lời hiện đại để giải thích kinh điển.',
          },
        ],
      },
      {
        id: 'hsk5-m05-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '美国人口普查局周四公布的最新报告显示，美国九大都会圈人口超过了500万。该报告统计了自2000年4月1日以来美国361个大都会地区的居民人口。其中排名前九位的大都会地区人口均超过500万。排名前三的大都会圈分别为大纽约地区（1880多万），大洛杉矶地区（约1290多万）以及芝加哥地区（950多万）。报告同时指出，移民人口成为美国大都市圈的重要支撑。如果没有移民的大量迁入，全美像纽约、洛杉矶和波士顿等主要大都会圈的居民人口都将大幅度缩水。',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: {
              A: '5个',
              B: '4个',
              C: '6个',
              D: '9个',
            },
            answer: 'D',
            questionPrompt: '34. 美国有多少个大都会圈人口超过了500万？',
            explanationVi:
              '“九大都会圈人口超过了500万” — Báo cáo đếm được chín vùng đô thị có trên năm triệu dân.',
          },
          {
            number: 35,
            part: 2,
            options: {
              A: '大纽约地区',
              B: '大洛杉矶地区',
              C: '芝加哥地区',
              D: '波士顿地区',
            },
            answer: 'D',
            questionPrompt: '35. 下列哪项不属于美国排名前三的大都会圈？',
            explanationVi:
              '“排名前三的大都会圈” — Ba vị trí đầu là New York, Los Angeles và Chicago nên loại Boston.',
          },
          {
            number: 36,
            part: 2,
            options: {
              A: '移民',
              B: '农民',
              C: '印第安人',
              D: '新生儿',
            },
            answer: 'A',
            questionPrompt: '36. 根据上文，下列哪项是美国大都会圈的支撑？',
            explanationVi:
              '“报告同时指出，移民人口成为美国大都市圈的重要支撑” — Báo cáo cho biết thiếu dân nhập cư thì dân số nhiều đô thị sẽ giảm mạnh.',
          },
        ],
      },
      {
        id: 'hsk5-m05-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '我和他是在网上认识的。那时候，我还是个大学生。第一次去聊天室，就认识了他。我们聊得不错，几个月后便交换了电话号码。他是一个军人，而那时的我正是疯狂迷恋军人的年龄。而正因为他是军人，我才会跟他聊天儿。后来我们恋爱了，他问我到底是爱他还是爱他的军装，我告诉他，尽管是他身上的军装吸引了我，但是现在，我更爱他。如今，我们仍然不能常常见面，只是靠短信联系，但是距离不会影响我们的感情。',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: {
              A: '发短信',
              B: '上网聊天儿',
              C: '打电话',
              D: '别人介绍',
            },
            answer: 'B',
            questionPrompt: '37. 文中的“我们”是怎么认识的？',
            explanationVi: '“我和他是在网上认识的” — Hai người làm quen qua trò chuyện trên mạng.',
          },
          {
            number: 38,
            part: 2,
            options: {
              A: '学生',
              B: '军人',
              C: '售货员',
              D: '教师',
            },
            answer: 'A',
            questionPrompt: '38. 文中的“我们”刚认识的时候，“我”是做什么的？',
            explanationVi: '“那时候，我还是个大学生” — Khi mới quen anh, người kể vẫn là sinh viên đại học.',
          },
          {
            number: 39,
            part: 2,
            options: {
              A: '他送给“我”一部手机',
              B: '“我”爱他胜过他的军装',
              C: '“我”关心军人的年龄',
              D: '“我”爱穿军装',
            },
            answer: 'B',
            questionPrompt: '39. 根据上文，下列说法哪项正确？',
            explanationVi:
              '“尽管是他身上的军装吸引了我，但是现在，我更爱他” — Ban đầu quân phục thu hút cô, về sau cô yêu chính anh hơn.',
          },
        ],
      },
      {
        id: 'hsk5-m05-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '老板在一次培训课上用图画解释了人生的意义。他首先在黑板上画了一幅图：在一个圆中间站着一个人。接着，他在圆的里面加上了一座房子、一辆汽车、一些朋友。老板说：“这是你的舒服区。这个圆里面的东西对你很重要：你的住房、你的家庭、你的朋友，还有你的工作。在这个圆里面，人们会觉得自在、安全。而当你跳出这个圆，你会从错误中学到东西。你增加了自己的见识，所以你进步了。”他再次转向黑板，在原来那个圆之外画了个更大的圆，还加上了些新的东西，如更多的朋友、一座更大的房子，等等。',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: {
              A: '圆',
              B: '人',
              C: '房子',
              D: '自行车',
            },
            answer: 'D',
            questionPrompt: '40. 下列哪项是图画中没有的？',
            explanationVi:
              '“他在圆的里面加上了一座房子、一辆汽车、一些朋友” — Trong hình có nhà, ô tô và bạn bè, không có xe đạp.',
          },
          {
            number: 41,
            part: 2,
            options: {
              A: '很爱画画儿',
              B: '有一座房子',
              C: '对人生很有见解',
              D: '生活在舒服区里',
            },
            answer: 'C',
            questionPrompt: '41. 关于老板，可以知道什么？',
            explanationVi:
              '“用图画解释了人生的意义” — Ông chủ dùng một hình vẽ để giải thích một bài học sâu sắc về cuộc sống.',
          },
          {
            number: 42,
            part: 2,
            options: {
              A: '拘束',
              B: '悲伤',
              C: '安全',
              D: '难过',
            },
            answer: 'C',
            questionPrompt: '42. 在圆里面的人们会觉得怎么样？',
            explanationVi:
              '“在这个圆里面，人们会觉得自在、安全” — Vòng tròn tượng trưng cho nơi người ta thấy thoải mái và an toàn.',
          },
        ],
      },
      {
        id: 'hsk5-m05-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '带孩子是件辛苦的事。有时候，对着不会说话的宝宝，年轻妈妈会感到很寂寞，而电视、手机的确能给这段时光增加一点儿乐趣。最近的一项试验发现，类似电视、手机这样的东西很容易吸引母亲的视线，因而在喂奶时，就会造成妈妈看电视玩手机、孩子自己喝奶的情况。一旦孩子习惯了这种没有交流的世界，就会出现即使身边没人孩子也不哭的现象，这会影响到孩子的语言发育，日后还可能影响母子关系。因此，在给孩子喂奶或者哄孩子睡觉的时候，年轻妈妈应该随时注意孩子的情况，即使孩子不会说话，也要学会用眼神去和孩子交流。',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: {
              A: '害怕',
              B: '寂寞',
              C: '痛苦',
              D: '高兴',
            },
            answer: 'B',
            questionPrompt: '43. 面对不会说话的宝宝，年轻妈妈会有什么感觉？',
            explanationVi: '“寂寞” — Em bé chưa biết trò chuyện khiến người mẹ trẻ thấy cô đơn.',
          },
          {
            number: 44,
            part: 2,
            options: {
              A: '手机会吸引妈妈',
              B: '妈妈不能看电视',
              C: '孩子自己会喝奶',
              D: '妈妈不能用手机',
            },
            answer: 'A',
            questionPrompt: '44. 最近的一项试验发现了什么？',
            explanationVi:
              '“最近的一项试验发现，类似电视、手机这样的东西很容易吸引母亲的视线” — Thí nghiệm cho thấy điện thoại dễ thu hút ánh nhìn của mẹ.',
          },
          {
            number: 45,
            part: 2,
            options: {
              A: '孩子不会说话',
              B: '影响母子关系',
              C: '孩子很不听话',
              D: '孩子不愿与人交流',
            },
            answer: 'B',
            questionPrompt: '45. 身边没人孩子也不哭，这种现象的后果是什么？',
            explanationVi:
              '“这会影响到孩子的语言发育，日后还可能影响母子关系” — Ít tương tác có thể ảnh hưởng ngôn ngữ rồi cả quan hệ mẹ con.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m05-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '一个女孩走过一片草地，看见一只蝴蝶被刺弄伤了。她小心地为它 __46__ 掉刺，让它飞向大自然。后来蝴蝶为了报恩，变成了一位仙女。仙女对小女孩说：“因为你很 __47__，请你许个愿，我可以帮助你实现愿望。”小女孩想了想说：“我想要快乐。”于是仙女在她耳边悄悄地说了一句话，然后就走了。',
          '小女孩真的快乐地度过了一生。她年老时，有人问她：“请 __48__ 我们，仙女到底说了什么？”她笑着说：“她告诉我，周围的每个人都需要我的关怀。”',
        ],
        questions: [
          {
            number: 46,
            options: {
              A: '拔',
              B: '插',
              C: '打',
              D: '钉',
            },
            answer: 'A',
            explanationVi: 'Vật làm bướm bị thương là gai nên cần động từ nhổ ra, nên chọn “拔”.',
          },
          {
            number: 47,
            options: {
              A: '快乐',
              B: '孤独',
              C: '善良',
              D: '漂亮',
            },
            answer: 'C',
            explanationVi: 'Cô bé nhẹ tay giúp bướm, thể hiện lòng tốt, nên chọn “善良”.',
          },
          {
            number: 48,
            options: {
              A: '告诉',
              B: '通知',
              C: '理解',
              D: '需要',
            },
            answer: 'A',
            explanationVi: 'Người ta xin bà kể cho họ nghe lời tiên nữ đã nói, nên chọn “告诉”.',
          },
        ],
      },
      {
        id: 'hsk5-m05-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '有一天，少年时代的邓小平和村里的一群小伙伴在玩儿，看着巨大的石乌龟，他便对小伙伴们说：“我们爬到乌龟背上去玩儿好不好？”“我们可 __49__，听大人们讲，这是不能 __50__ 的，碰了它，会生病的。”可邓小平却不相信，他说：“一个石头做的乌龟有那么神奇吗？我不信，你们不敢爬，我去爬。”果然，邓小平在小伙伴们 __51__ 的眼神中爬了上去，高兴地对站在下面的小伙伴们说：“ __52__。”后来小伙伴们看邓小平也没有得什么病，也纷纷壮着胆子，爬上去玩耍。',
        ],
        questions: [
          {
            number: 49,
            options: {
              A: '不信',
              B: '不敢',
              C: '不听',
              D: '不拿',
            },
            answer: 'B',
            explanationVi: 'Lũ trẻ sợ bị bệnh nên không dám trèo lên rùa đá, nên chọn “不敢”.',
          },
          {
            number: 50,
            options: {
              A: '摸',
              B: '说',
              C: '喝',
              D: '打',
            },
            answer: 'A',
            explanationVi: '“碰” ở sau cũng có nghĩa chạm, ứng với hành động sờ vào đá, nên chọn “摸”.',
          },
          {
            number: 51,
            options: {
              A: '欢喜',
              B: '高兴',
              C: '悲伤',
              D: '吃惊',
            },
            answer: 'D',
            explanationVi:
              'Các bạn nhìn đầy kinh ngạc vì cậu dám trèo lên vật bị coi là cấm kỵ, nên chọn “吃惊”.',
          },
          {
            number: 52,
            options: {
              A: '我真的很害怕',
              B: '太好玩儿了',
              C: '乌龟真好吃',
              D: '我生病了',
            },
            answer: 'B',
            explanationVi: 'Cậu vui vẻ gọi xuống và sau đó các bạn đều leo lên chơi, nên chọn “太好玩儿了”.',
          },
        ],
      },
      {
        id: 'hsk5-m05-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '冬季运动会就要开始了，小鸟正在 __53__：“为了锻炼身体，请朋友们积极报名参加比赛。”小狗、小兔、小马等都报名参加了比赛。',
          '“砰”的一声，裁判手中的枪响了。运动员飞快地跑了出去。小马跑在最 __54__，小狗在它后面，小兔跑在最后面。',
          '小鸟大声地说：“现在跑在第一位的是小马。”这时候，小兔一着急，便摔倒了。大家都很 __55__，不知道小兔伤得怎样。这时，小马突然转头向小兔跑去，背起小兔就往医务室里跑，而这个时候，小狗已经跑到了终点。',
          '当裁判把奖杯发给小狗时，小狗却捧着奖杯来到小马面前说：“ __56__”',
        ],
        questions: [
          {
            number: 53,
            options: {
              A: '演讲',
              B: '苦恼',
              C: '广播',
              D: '唱歌',
            },
            answer: 'C',
            explanationVi: 'Chim nhỏ thông báo rộng rãi để các bạn đăng ký dự thi, nên chọn “广播”.',
          },
          {
            number: 54,
            options: {
              A: '前面',
              B: '后面',
              C: '左面',
              D: '右面',
            },
            answer: 'A',
            explanationVi: 'Chó ở sau ngựa và thỏ ở cuối nên ngựa chạy đầu, nên chọn “前面”.',
          },
          {
            number: 55,
            options: {
              A: '害羞',
              B: '担心',
              C: '高兴',
              D: '伤心',
            },
            answer: 'B',
            explanationVi: 'Thỏ ngã mà chưa rõ bị thương thế nào khiến mọi người lo lắng, nên chọn “担心”.',
          },
          {
            number: 56,
            options: {
              A: '小兔怎么样了？',
              B: '我得了第一名！',
              C: '真正的冠军应该是你！',
              D: '裁判出错了！',
            },
            answer: 'C',
            explanationVi:
              'Ngựa bỏ cơ hội thắng để cứu thỏ nên chó coi ngựa mới xứng đáng vô địch, nên chọn “真正的冠军应该是你！”.',
          },
        ],
      },
      {
        id: 'hsk5-m05-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '早茶是中国广东文化中很重要的一部分。 __57__，茶水便自然是广东早茶中不可缺少的一部分。早茶的茶水以红茶为主， __58__ 乌龙茶、铁观音、普洱茶，也有人喜欢喝菊花茶。除了茶水外，早茶中还有茶点。茶点分为 __59__ 两种：干点有饺子、包子、酥点等，湿点则有粥类、肉类、豆腐花等。其中又以干点做得最为精致，卖得 __60__。吃早茶，成了广东人日常生活中不可缺少的一部分。',
        ],
        questions: [
          {
            number: 57,
            options: {
              A: '什么是早茶',
              B: '早茶有什么',
              C: '既然称做“茶”',
              D: '早茶中有茶水',
            },
            answer: 'C',
            explanationVi:
              'Cặp “既然……便……” giải thích đã gọi là trà thì phải có nước trà, nên chọn “既然称做“茶””.',
          },
          {
            number: 58,
            options: {
              A: '还有',
              B: '没有',
              C: '并且',
              D: '而且',
            },
            answer: 'A',
            explanationVi: 'Sau loại chính là hồng trà, tác giả liệt kê thêm các loại khác, nên chọn “还有”.',
          },
          {
            number: 59,
            options: {
              A: '干湿',
              B: '荤素',
              C: '咸淡',
              D: '冷热',
            },
            answer: 'A',
            explanationVi: 'Hai nhóm được giải thích ngay sau đó là món khô và món ướt, nên chọn “干湿”.',
          },
          {
            number: 60,
            options: {
              A: '最好',
              B: '最差',
              C: '最香',
              D: '最冷',
            },
            answer: 'A',
            explanationVi:
              'Món khô làm tinh tế nhất nên bán chạy nhất, cần bổ ngữ sau “得”, nên chọn “最好”.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '从科学的角度分析，应该每隔48小时练习一次热瑜伽，即两天一次。一周一次或一天一次都不是最好的选择。如果每天练习，身体得不到休息，还容易对身体造成伤害；而一周一次的热瑜伽往往达不到预期的效果。',
        options: {
          A: '热瑜伽应该每两天练习一次',
          B: '一周练一次热瑜伽容易受伤',
          C: '每天练习热瑜伽有利于休息',
          D: '两天一次的热瑜伽没有效果',
        },
        answer: 'A',
        explanationVi: 'Khoảng cách 48 giờ tương đương hai ngày giữa hai buổi tập.',
      },
      {
        number: 62,
        passage:
          '随意在公共场合打骂孩子，哪怕是很轻微地打，对孩子的自信心也可能是一种致命的打击。有的家长认为只要孩子的身体健康就可以了，其实，对孩子的保护不仅仅要在身体上，更要在心灵上。这样，你的孩子才能够真正健康快乐地成长。',
        options: {
          A: '在公共场合打骂孩子是违法的',
          B: '轻微地打骂对孩子没有影响',
          C: '孩子的自信要建立在打击上',
          D: '保护孩子的心灵更加重要',
        },
        answer: 'D',
        explanationVi: 'Từ “更” nhấn mạnh cần đặc biệt bảo vệ tâm hồn trẻ.',
      },
      {
        number: 63,
        passage:
          '扫墓是表达对已故亲人的怀念。专家建议市民采取文明的悼念方式，如以送鲜花、植树等方式来表达对死去的人的悼念。这种方式不仅可以保护环境，还可以发扬中华民族的优秀传统。',
        options: {
          A: '扫墓是中华民族的传统',
          B: '为已故亲人扫墓不文明',
          C: '植树是文明的悼念方式',
          D: '送鲜花的扫墓方式不太礼貌',
        },
        answer: 'C',
        explanationVi: 'Trồng cây khi viếng mộ nằm trong các cách tưởng niệm văn minh được khuyên dùng.',
      },
      {
        number: 64,
        passage:
          '常去饭店吃饭的客人如果注意就会发现，茅台、五粮液、外国酒在上桌的时候，基本上都是开好的，客人都见不到瓶盖。喝完白酒，瓶子没人会带走。这样做的目的只有一个，就是最大可能地将瓶子回收，毕竟这些都是可以换钱的。',
        options: {
          A: '茅台、五粮液都没有瓶盖',
          B: '外国酒的瓶子会被人带走',
          C: '好酒的瓶盖是看不见的',
          D: '好酒的瓶子可以回收',
        },
        answer: 'D',
        explanationVi: 'Vỏ chai rượu ngon có thể thu hồi để đổi lấy tiền.',
      },
      {
        number: 65,
        passage:
          '剪纸在中国是一种很流行的民间艺术，千百年来受到人们的喜爱。它大多是贴在窗户上的，所以又叫做“窗花”。窗花以其特有的夸张手法充分地表达了人们的美好愿望。',
        options: {
          A: '剪纸只能贴在窗户上',
          B: '窗花是在过节时使用的',
          C: '窗花有特有的夸张制作手法',
          D: '人们在节日时贴窗花来纪念这种民间艺术',
        },
        answer: 'C',
        explanationVi: 'Lối phóng đại đặc trưng của tranh cắt giấy cửa sổ thể hiện ước nguyện.',
      },
      {
        number: 66,
        passage:
          '中国人在春节包饺子时，常常将糖、花生、枣和栗子等包进馅儿里，以表达人们对新一年的美好愿望。吃到糖的人，新一年的日子会更加甜美；吃到花生的人将会健康长寿；吃到枣和栗子的人将会生一个健康的孩子。',
        options: {
          A: '在饺子里包东西表达了人们的新年愿望',
          B: '糖、花生等使饺子的味道更加甜美',
          C: '花生可以使人健康长寿',
          D: '枣和栗子可以让人快点儿怀孕',
        },
        answer: 'A',
        explanationVi: 'Vật gói trong sủi cảo mang ý nghĩa gửi gắm mong ước năm mới.',
      },
      {
        number: 67,
        passage:
          '什么样的环境会让人吃得更多？科学家发现，使用漂亮的餐具，有利于提高吃的兴趣；改变厨房和饭厅的光线，可以让食物看起来更加有食欲；而避免混乱的背景声音，也有利于吃饭时的好心情。',
        options: {
          A: '良好的环境会让人吃饭更加有胃口',
          B: '漂亮的餐具会让人舍不得吃饭',
          C: '厨房和饭厅的光线会影响做饭的心情',
          D: '混乱的背景声音让吃饭的人心情更好',
        },
        answer: 'A',
        explanationVi: 'Cách bày bàn, ánh sáng và âm thanh đều có thể giúp ăn ngon miệng.',
      },
      {
        number: 68,
        passage:
          '保健品可能有助于满足某些特定的需要，但是并不能保证充足的营养。而且，保健品中的营养成分的量不一定是足够的，所以不能用吃保健品的方式来补充人体所必需的营养。可以说，保健品就只起个心理安慰作用。',
        options: {
          A: '保健品并不能保证人体充足的营养',
          B: '人体需要的营养成分要靠保健品来补充',
          C: '保健品里营养成分的量是足够多的',
          D: '保健品可以用来治疗心理疾病',
        },
        answer: 'A',
        explanationVi: 'Bài chỉ ra dùng thực phẩm bổ sung vẫn có thể thiếu dinh dưỡng.',
      },
      {
        number: 69,
        passage:
          '因为环境原因而禁止燃放鞭炮是没有道理的。但是作为普通人，在过年过节燃放鞭炮时，也要考虑到环境，能不放的时候就不放，能少放的时候就少放。况且现在还有电子鞭炮，不但不会产生各种有害气体和垃圾，而且还可以重复利用。使用这种鞭炮，既经济又环保。',
        options: {
          A: '为了保护环境，应该禁止放鞭炮',
          B: '普通人应该尽量少放或者不放鞭炮',
          C: '电子鞭炮会产生有害气体和固体垃圾',
          D: '电子鞭炮是一次性使用的',
        },
        answer: 'B',
        explanationVi: 'Tác giả khuyên hạn chế tối đa và tránh đốt pháo khi có thể.',
      },
      {
        number: 70,
        passage:
          '麻将可以作为赌具，但它绝对不是效率最高的赌具。人们选择麻将或喜欢麻将，很多时候不在于赌，而在于每一局，在于每局人与人之间的相互关系，在于打麻将时的合作和竞争。',
        options: {
          A: '麻将是效率最高的赌具',
          B: '麻将会使人沉迷其中',
          C: '打麻将需要合作和竞争',
          D: '打麻将时竞争一定会输',
        },
        answer: 'C',
        explanationVi: 'Sự hấp dẫn của mạt chược đến từ cả hợp tác lẫn cạnh tranh.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m05-r-p1',
        rangeLabel: 'Câu 71–74',
        paragraphs: [
          '有个叫理查的赛车运动员，当他第一天赛完车后，非常高兴地向母亲报告比赛的结果。“妈妈！”他冲进家门叫道，“有35辆赛车参加了比赛，我得了第二名！”“你输了！”他的妈妈冷冷地回答道。“妈妈！”理查抗议道，“有这么多的车参加比赛，我第一次跑就得了第二名，这样的成绩难道不是很好吗？”',
          '“理查！”母亲严厉地说道，“相信自己，你不应该跑在任何人的后面！”',
          '在接下来的20年中，理查一直在努力，终于成为了赛车界的冠军。他也成为赛车运动史上赢得奖金最多的赛车手，他创造的多项纪录至今还无人打破。',
          '“理查，相信自己，你不应该跑在任何人的后面”，这句话一直激励着理查跑在最前面。如果你渴望更大的成功，那么就应该相信自己，相信自己是独一无二的，没有什么高不可攀，没有什么不可超越。',
        ],
        questions: [
          {
            number: 71,
            prompt: '妈妈为什么说理查输了？',
            options: {
              A: '因为妈妈一向对儿子非常严厉',
              B: '因为妈妈认为儿子有能力拿第一名',
              C: '因为妈妈认为儿子错失了第一名',
              D: '因为儿子的成绩确实不好',
            },
            answer: 'B',
            explanationVi: 'Mẹ tin con đủ sức về nhất nên coi việc về sau người khác là thua.',
          },
          {
            number: 72,
            prompt: '理查后来怎么样？',
            options: {
              A: '成为了赛车界的冠军',
              B: '从来没有得过第一名',
              C: '每次比赛都得第一名',
              D: '受到了很大的打击',
            },
            answer: 'A',
            explanationVi: 'Sau hai mươi năm nỗ lực, Richard đã vô địch đua xe.',
          },
          {
            number: 73,
            prompt: '理查取得成功的原因是什么？',
            options: {
              A: '妈妈的激励',
              B: '伙伴的嘲笑',
              C: '奖金的诱惑',
              D: '破纪录的兴奋',
            },
            answer: 'A',
            explanationVi: 'Chính lời động viên của mẹ đã thúc đẩy Richard tiếp tục cố gắng.',
          },
          {
            number: 74,
            prompt: '上文告诉我们什么？',
            options: {
              A: '相信自己，没有什么不可能',
              B: '我们不应该落在别人后面',
              C: '我们任何比赛都不能得第二名',
              D: '相信妈妈的话，你就能成功',
            },
            answer: 'A',
            explanationVi: 'Câu kết liên hệ niềm tin vào bản thân với khả năng vượt mọi giới hạn.',
          },
        ],
      },
      {
        id: 'hsk5-m05-r-p2',
        rangeLabel: 'Câu 75–78',
        paragraphs: [
          '“时间就是生命”，这是我们在生活中经常能够听到的话。在家中，父母经常说；在学校，老师经常说。可是，有多少人能够真正地去重视、去珍惜，像对待生命一样对待时间呢？',
          '在校园里，一位同学得了感冒，心里非常着急，连课都没上就去医院打针。为什么？因为他很珍惜生命。可是在身体康复之后，他却在课堂上看小说。这难道是珍惜时间吗？',
          '一个人要想获得事业上的成功，必须珍惜时间。只有珍惜时间，才能走向成功。假如人生以70为限，那么三分之一的时间在睡觉，再除去幼年一段时间，学习工作的时间只有35年左右，也就是一万多天。虚度一日就等于浪费生命的万分之一。',
          '聪明的人，利用时间；愚昧的人，等待时间；有志向的人，赢得时间；没有志向的人，放弃时间。愿我们都做一个“聪明的人”、“有志向的人”！',
        ],
        questions: [
          {
            number: 75,
            prompt: '“时间就是生命”这句话告诉我们什么？',
            options: {
              A: '要珍惜生命',
              B: '要珍惜时间',
              C: '生命就像时间',
              D: '生命很短暂',
            },
            answer: 'B',
            explanationVi: 'Ví thời gian như sinh mệnh là lời nhắc phải quý từng phút.',
          },
          {
            number: 76,
            prompt: '上文第二段那位同学的故事说明了什么？',
            options: {
              A: '我们不懂得珍惜时间',
              B: '我们很珍惜生命',
              C: '我们很会利用时间',
              D: '我们应该注意身体',
            },
            answer: 'A',
            explanationVi: 'Khỏi bệnh rồi lại đọc tiểu thuyết trong lớp cho thấy bạn ấy phí thời gian.',
          },
          {
            number: 77,
            prompt: '通过上文可知，成功的一个很重要的条件是什么？',
            options: {
              A: '注意身体',
              B: '珍惜生命',
              C: '珍惜时间',
              D: '等待时间',
            },
            answer: 'C',
            explanationVi: 'Tác giả xem quý trọng thời gian là điều kiện cần để thành công.',
          },
          {
            number: 78,
            prompt: '什么样的人会利用时间？',
            options: {
              A: '聪明的人',
              B: '愚昧的人',
              C: '有志向的人',
              D: '没有志向的人',
            },
            answer: 'A',
            explanationVi: 'Đoạn cuối gọi người biết tận dụng thời gian là người thông minh.',
          },
        ],
      },
      {
        id: 'hsk5-m05-r-p3',
        rangeLabel: 'Câu 79–82',
        paragraphs: [
          '东东有个神奇的体温表，它不仅可以测到体温，还可以测到心情。',
          '东东最怕数学考试，体温表知道他没有准备好不想去参加考试，就把温度升上去很多，东东因此可以请病假而不用去考试了。东东发烧的时候，非常想出去玩儿，体温表得知了他的心情，就把体温的数字降低到正常，东东就高兴地去玩儿了，结果回家后病情更加严重了。',
          '时间一长，东东发现了是体温表的问题，生气地对它说：“你为什么要自作聪明啊？你就是一个体温表而已，明明白白告诉我事实的真相就好了，你有什么资格随意改变温度？”这时候体温表委屈地说：“我死去的哥哥就是因为每次都告诉了你事实真相，结果就被你给摔碎了啊……”',
          '很多人在该做自己的事情的时候，却超越了自己应该负责的职责。本来自己只要做一些小事情就好了，却偏偏想到许多离自己职责很远的事情。这样的出发点也许是好的，但具体的工作并不需要每个人都成为政治家。如果过了的话，那么每个人实际上都没有把自己应该做的工作做好，那才是最没有职业道德的！',
        ],
        questions: [
          {
            number: 79,
            prompt: '东东害怕数学考试，体温表是怎么做的？',
            options: {
              A: '代替他去考试',
              B: '把温度升上去很多',
              C: '让老师取消考试',
              D: '提醒他复习功课',
            },
            answer: 'B',
            explanationVi: 'Biết Đông Đông muốn trốn thi nên nhiệt kế cố tình nâng số đo.',
          },
          {
            number: 80,
            prompt: '体温表为什么觉得自己很委屈？',
            options: {
              A: '因为它觉得自己做得正确',
              B: '因为它的哥哥被摔碎了',
              C: '因为它哥哥做得不好',
              D: '因为真相东东自己知道',
            },
            answer: 'A',
            explanationVi: 'Nhiệt kế nghĩ mình đã giúp đúng nên thấy oan khi bị trách.',
          },
          {
            number: 81,
            prompt: '人们在工作时经常犯什么错误？',
            options: {
              A: '自己的工作做不好',
              B: '只做一些小事情',
              C: '都想成为政治家',
              D: '做超越自己职责的事情',
            },
            answer: 'D',
            explanationVi: 'Nhiều người có ý tốt nhưng làm vượt phận sự và bỏ bê việc chính.',
          },
          {
            number: 82,
            prompt: '上文告诉我们什么？',
            options: {
              A: '把应该做的工作做好',
              B: '不要做不好的事情',
              C: '做事情出发点一定要好',
              D: '我们不需要太多的政治家',
            },
            answer: 'A',
            explanationVi: 'Câu chuyện nhắc mỗi người làm đúng và tốt phần việc của mình.',
          },
        ],
      },
      {
        id: 'hsk5-m05-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '张海迪出生在济南，5岁的时候得了脊髓病，胸部以下全部失去知觉。',
          '在残酷的命运面前，张海迪没有沮丧和怨恨，而是以坚强的毅力和恒心与疾病作斗争，经受了严峻的考验。她虽然没有机会走进校门，但却发愤学习，学完了小学、中学的全部课程，自学了英语、日语、德语和世界语，并攻读了大学本科和硕士研究生的课程。15岁时，海迪跟随父母，给农村孩子当起了老师。',
          '为了对社会作出更大的贡献，她先后自学了十几种医学名著，同时向有经验的医生请教，学会了针灸等医术，为群众免费治疗达1万多次。',
          '张海迪怀着“活着就要做个对社会有益的人”的信念，勇于把自己的光和热献给人民。她以自己的言行，为广大青年作出了一个很好的榜样，告诉我们什么样的人生才是无悔的人生。',
        ],
        questions: [
          {
            number: 83,
            prompt: '关于张海迪，下列说法正确的是：',
            options: {
              A: '一直在济南生活',
              B: '是一名残疾人',
              C: '没有当过教师',
              D: '掌握三门外语',
            },
            answer: 'B',
            explanationVi: 'Bệnh từ năm lên năm khiến Trương Hải Địch mất cảm giác từ ngực trở xuống.',
          },
          {
            number: 84,
            prompt: '张海迪是怎样面对自己的命运的？',
            options: {
              A: '沮丧怨恨',
              B: '顽强斗争',
              C: '服从顺从',
              D: '顺其自然',
            },
            answer: 'B',
            explanationVi: 'Cô kiên trì chống chọi bệnh tật bằng ý chí mạnh mẽ.',
          },
          {
            number: 85,
            prompt: '关于张海迪，下列说法错误的是：',
            options: {
              A: '她对人生充满了信心',
              B: '她没有去过学校',
              C: '她学过研究生课程',
              D: '她为社会作出了很大贡献',
            },
            answer: 'B',
            explanationVi: 'Nhận định chưa từng đến trường trái với chi tiết cô từng dạy trẻ nông thôn.',
          },
          {
            number: 86,
            prompt: '张海迪的故事告诉我们什么？',
            options: {
              A: '人生不能有悔恨',
              B: '什么是为人民服务',
              C: '我的青春我做主',
              D: '什么是无悔的人生',
            },
            answer: 'D',
            explanationVi: 'Câu kết dùng cuộc đời cô để minh họa cách sống không hối tiếc.',
          },
        ],
      },
      {
        id: 'hsk5-m05-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '只要人能正确地认识自己，能全面地看待他人和自己，就会感觉自己没那么差，只不过有时候可能自己的状态不是最佳或自己太在乎他人的看法。他人的看法或想法往往存在[[u]]片面性[[/u]]，会引起你不必要的伤心或哀愁。你只要将做不好的事反反复复多做几次，就会慢慢熟悉，事情就能完成得很好。要多给自己一些鼓励，要相信自己有这个能力。',
          '人不能一遇到困难就退缩，虽然你努力过，但是人的一生中要遇到许多困难，你必须想尽办法去克服这些困难，才能获得胜利。要多多学习别人的工作经验，学习别人的长处，观察别人的不足。在这方面下工夫，你就能胜过他们。因此，你要打起精神再次努力奋斗，相信自己的能力一定能战胜困难，因为人定胜天！多给自己一些鼓励，让大家一起为你鼓劲儿，就能让你振作精神，努力奋斗。',
        ],
        questions: [
          {
            number: 87,
            prompt: '什么时候我们会感觉自己并没有那么差？',
            options: {
              A: '能正确认识自己的时候',
              B: '不在乎别人想法的时候',
              C: '自己状态不好的时候',
              D: '别人比自己差的时候',
            },
            answer: 'A',
            explanationVi: 'Đánh giá toàn diện cả mình lẫn người khác giúp ta bớt tự ti.',
          },
          {
            number: 88,
            prompt: '关于文中第一段画线词语“片面性”，下列解释恰当的是：',
            options: {
              A: '想法或看法不全面',
              B: '只想到一个方面',
              C: '什么都没有想到',
              D: '想法或看法不正确',
            },
            answer: 'A',
            explanationVi: 'Từ được hỏi chỉ cách nhìn chỉ thấy một mặt, thiếu toàn diện.',
          },
          {
            number: 89,
            prompt: '我们应该怎样面对人生中的困难？',
            options: {
              A: '退缩',
              B: '征服',
              C: '克服',
              D: '逃离',
            },
            answer: 'C',
            explanationVi: 'Bài khuyên tìm mọi cách vượt qua khó khăn để giành thắng lợi.',
          },
          {
            number: 90,
            prompt: '下列说法错误的是：',
            options: {
              A: '应该多学习别人的长处',
              B: '我们要相信自己的能力',
              C: '要获得胜利必须观察别人的不足',
              D: '我们应该振作精神努力奋斗',
            },
            answer: 'C',
            explanationVi: 'Bài không coi việc quan sát thiếu sót của người khác là điều kiện bắt buộc.',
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
        words: ['说的', '好', '那个地方', '你', '不太', '找'],
        acceptedAnswers: ['你说的那个地方不太好找。'],
        explanationVi:
          '“你说的” bổ nghĩa cho “那个地方”. “不太好找” nghĩa là không dễ tìm lắm, với “好” đứng trước động từ “找”.',
      },
      {
        number: 92,
        words: ['舞蹈', '她', '去', '马上', '就', '学习'],
        acceptedAnswers: ['她马上就去学习舞蹈。'],
        explanationVi:
          '“马上就” nhấn mạnh hành động sắp diễn ra. “去” đứng trước “学习舞蹈” để dẫn mục đích của chuyến đi.',
      },
      {
        number: 93,
        words: ['事情', '能', '做完', '把', '你', '都', '吗'],
        acceptedAnswers: ['你能把事情都做完吗？'],
        explanationVi:
          'Đặt “能” trước cụm “把事情都做完”. “都” chỉ toàn bộ công việc còn “吗” ở cuối biến câu thành câu hỏi.',
      },
      {
        number: 94,
        words: ['打招呼', '不', '不礼貌', '走', '就', '是', '的'],
        acceptedAnswers: ['不打招呼就走是不礼貌的。'],
        explanationVi:
          '“不打招呼就走” là hành vi rời đi mà chưa chào. Cả cụm làm chủ ngữ cho phần nhận xét “是不礼貌的”.',
      },
      {
        number: 95,
        words: ['不', '食堂', '我', '吃饭', '去'],
        acceptedAnswers: ['我不去食堂吃饭。'],
        explanationVi:
          '“不” đứng trước “去” để phủ định việc đi. Sau “去” lần lượt là nơi đến “食堂” và mục đích “吃饭”.',
      },
      {
        number: 96,
        words: ['努力', '她', '那么', '可不'],
        acceptedAnswers: ['她可不那么努力。'],
        explanationVi:
          '“可不” nhấn mạnh ý phủ định. “那么” chỉ mức độ, đặt ngay trước “努力” để nói cô ấy không cố gắng đến thế.',
      },
      {
        number: 97,
        words: ['玻璃', '被', '划', '门口的人', '伤', '了'],
        acceptedAnswers: ['门口的人被玻璃划伤了。'],
        explanationVi:
          'Trong câu bị động, người bị thương đứng trước “被”, tác nhân đứng sau. Ghép “划伤” để nêu kết quả bị cứa bị thương.',
      },
      {
        number: 98,
        words: ['这个', '得', '只', '坐', '下', '小电影院', '一百人'],
        acceptedAnswers: ['这个小电影院只坐得下一百人。'],
        explanationVi:
          '“坐得下” là bổ ngữ khả năng chỉ sức chứa. “只” giới hạn số chỗ, còn “一百人” ở cuối nêu sức chứa cụ thể.',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。',
      keywords: ['年轻', '运动', '设施', '使', '精彩'],
      sampleEssay:
        '中国人有早睡早起的习惯，尤其是老年人。现在公园里的运动设施很齐全，老年人起床后，经常去那里锻炼身体。运动使他们看起来更年轻、更健康，也使他们的生活更加精彩。',
      sampleTranslationVi:
        'Người Trung Quốc có thói quen ngủ sớm dậy sớm, nhất là người cao tuổi. Hiện nay các công viên có đầy đủ dụng cụ tập luyện nên các cụ thường đến đó tập thể dục sau khi thức dậy. Vận động giúp họ trông trẻ trung, khỏe mạnh hơn và khiến cuộc sống thêm nhiều màu sắc.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m05-q100.webp',
      imageAlt: 'Cận cảnh mặt đồng hồ với các kim và số chín.',
      sceneHintVi:
        'Có thể kể về một lần suýt trễ hẹn hoặc cách bạn sắp xếp thời gian để làm điều mình yêu thích.',
      sampleEssay:
        '我们都要珍惜时间，浪费时间就是浪费生命。有时我们感觉时间不够用，其实是自己没抓紧。你不能让时间停止，只能让自己更珍惜它；一旦失去了时间，就永远找不回来了。',
      sampleTranslationVi:
        'Ai cũng cần quý trọng thời gian. Lãng phí thời gian chính là lãng phí cuộc đời. Có lúc chúng ta cảm thấy thiếu thời gian, thực ra vì chưa biết tận dụng. Bạn không thể khiến thời gian ngừng trôi, chỉ có thể trân trọng nó hơn. Thời gian một khi đã mất thì không bao giờ lấy lại được.',
    },
  },
};
