import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M04_EXAM: Hsk5Exam = {
  id: 'hsk5-m04',
  code: 'HSK5-M04',
  title: 'Đề thi thử HSK 5 · Mô phỏng 4 (HSK5-M04)',
  subtitle:
    'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 4',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m04.mp3',
  pdfDriveUrl: '',
  mp3DriveUrl: '',
  sectionDurationsSec: {
    listening: 30 * 60 + 78,
    reading: 45 * 60,
    writing: 40 * 60,
  },
  listening: {
    totalQuestions: 45,
    groups: [
      {
        id: 'hsk5-m04-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '找人',
              B: '买东西',
              C: '问路',
              D: '求教',
            },
            answer: 'C',
            transcript: [
              '女：师傅，157路公交车的车站在哪里？',
              '男：就在前面，沿着这条路一直往前走，十字路口左拐就是。',
            ],
            questionPrompt: '问：女的在做什么？',
            explanationVi:
              '“师傅，157路公交车的车站在哪里” — Cô hỏi trạm xe 157 ở đâu, anh chỉ cách đi đến đó.',
          },
          {
            number: 2,
            part: 1,
            options: {
              A: '男的经常去游泳',
              B: '女的会打乒乓球',
              C: '女的不喜欢游泳',
              D: '男的不会打乒乓球',
            },
            answer: 'B',
            transcript: ['男：你现在还经常去游泳吗？', '女：是的，除了游泳，偶尔也会打乒乓球。'],
            questionPrompt: '问：下列说法哪项是正确的？',
            explanationVi: '“除了游泳，偶尔也会打乒乓球” — Ngoài bơi, thỉnh thoảng cô còn chơi bóng bàn.',
          },
          {
            number: 3,
            part: 1,
            options: {
              A: '教师',
              B: '学生',
              C: '医生',
              D: '护士',
            },
            answer: 'A',
            transcript: [
              '男：天气预报说明天有大暴雨，你哪儿也别去了。',
              '女：那哪行啊！学生还等着我上课呢，就是生病也得去啊。',
            ],
            questionPrompt: '问：女的是做什么的？',
            explanationVi: '“学生还等着我上课呢” — Cô phải lên lớp vì học sinh đang chờ mình.',
          },
          {
            number: 4,
            part: 1,
            options: {
              A: '责怪',
              B: '道歉',
              C: '惊讶',
              D: '抱歉',
            },
            answer: 'A',
            transcript: [
              '男：我今天给你打了一天电话也没人接，你干什么去了？',
              '女：你没收到吗？我给你发短信了呀。',
            ],
            questionPrompt: '问：男的是什么语气？',
            explanationVi:
              '“我今天给你打了一天电话也没人接，你干什么去了” — Anh hỏi dồn vì gọi suốt ngày mà chẳng ai nghe máy.',
          },
          {
            number: 5,
            part: 1,
            options: {
              A: '认为不会收到花',
              B: '不喜欢别人送花',
              C: '在跟男的开玩笑',
              D: '相信男的说的话',
            },
            answer: 'A',
            transcript: ['男：小李，刚才有人来给你送花了。', '女：别和我开玩笑了，怎么可能呢？'],
            questionPrompt: '问：关于女的，可以知道什么？',
            explanationVi:
              '“别和我开玩笑了，怎么可能呢” — Cô tưởng người báo tin nói đùa vì không tin ai sẽ gửi hoa.',
          },
          {
            number: 6,
            part: 1,
            options: {
              A: '商店',
              B: '饭店',
              C: '宾馆',
              D: '医院',
            },
            answer: 'B',
            transcript: ['男：小姐，请问您有预订吗？', '女：包间还需要预订呀？那我们在大厅吃吧。'],
            questionPrompt: '问：对话可能发生在什么地方？',
            explanationVi: '“那我们在大厅吃吧” — Họ hỏi đặt phòng riêng rồi quyết định ăn ở sảnh chung.',
          },
          {
            number: 7,
            part: 1,
            options: {
              A: '高兴',
              B: '害怕',
              C: '得意',
              D: '谦虚',
            },
            answer: 'D',
            transcript: [
              '男：小白，没看出来你乒乓球打得这么好啊！什么时候咱们一起练练？',
              '女：不敢当，不敢当，我还得向您请教呢。',
            ],
            questionPrompt: '问：女的是什么语气？',
            explanationVi: '“不敢当” là lời khiêm nhường khi được khen chơi giỏi.',
          },
          {
            number: 8,
            part: 1,
            options: {
              A: '不让女的洗脸',
              B: '认为洗面奶不该换',
              C: '认为女的没有精力',
              D: '认为女的应该好好学习',
            },
            answer: 'D',
            transcript: [
              '女：你帮我上网看看什么牌子的洗面奶比较好，我想换一个。',
              '男：你整天把精力都用在这上怎么行？还是想想怎么写论文吧。',
            ],
            questionPrompt: '问：男的是什么意思？',
            explanationVi:
              '“还是想想怎么写论文吧” — Anh khuyên cô tập trung viết luận văn thay vì chọn sữa rửa mặt.',
          },
          {
            number: 9,
            part: 1,
            options: {
              A: '商店',
              B: '电影院',
              C: '医院',
              D: '邮局',
            },
            answer: 'A',
            transcript: ['男：这双有点儿小，有大一号的吗？', '女：对不起，没有了，这已经是最大号的了。'],
            questionPrompt: '问：他们最可能在什么地方？',
            explanationVi: '“大一号的” — Khách hỏi đổi đôi đang thử lấy cỡ lớn hơn.',
          },
          {
            number: 10,
            part: 1,
            options: {
              A: '6点',
              B: '6点半',
              C: '5点半',
              D: '5点',
            },
            answer: 'C',
            transcript: ['男：你快点儿呀，还有半个小时就6点了。', '女：着什么急，不是7点才上课吗？'],
            questionPrompt: '问：现在几点了？',
            explanationVi: '“还有半个小时就6点了” — Còn nửa giờ nữa đến sáu giờ nên hiện là năm giờ rưỡi.',
          },
          {
            number: 11,
            part: 1,
            options: {
              A: '想跟男的结婚',
              B: '想要男的买房',
              C: '十分爱男的',
              D: '让男的说爱她',
            },
            answer: 'B',
            transcript: [
              '男：你就知道房子，没有房子我们就不能结婚吗？',
              '女：我需要的是一个温暖的家，不是一句简单的“我爱你”。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi:
              '“我需要的是一个温暖的家” — Cô muốn có mái ấm và đặt vấn đề mua nhà trước khi cưới.',
          },
          {
            number: 12,
            part: 1,
            options: {
              A: '学生',
              B: '教师',
              C: '老板',
              D: '职员',
            },
            answer: 'A',
            transcript: ['女：你白天上课晚上打工是不是太辛苦了？', '男：没关系，还有四个月就毕业了。'],
            questionPrompt: '问：男的是什么职业？',
            explanationVi:
              '“没关系，还有四个月就毕业了” — Ban ngày anh đi học và bốn tháng nữa mới tốt nghiệp.',
          },
          {
            number: 13,
            part: 1,
            options: {
              A: '母子',
              B: '夫妻',
              C: '婆媳',
              D: '父女',
            },
            answer: 'B',
            transcript: [
              '女：难道你忘了今天是什么日子？',
              '男：我怎么会忘呢？十年前的今天我的妈妈有了个孝顺的儿媳妇。',
            ],
            questionPrompt: '问：他们是什么关系？',
            explanationVi:
              '“十年前的今天我的妈妈有了个孝顺的儿媳妇” — Mười năm trước mẹ anh có con dâu, tức hôm nay là kỷ niệm cưới.',
          },
          {
            number: 14,
            part: 1,
            options: {
              A: '两个',
              B: '三个',
              C: '四个',
              D: '五个',
            },
            answer: 'C',
            transcript: [
              '男：办公室里现在都有谁？我想找个人帮帮忙。',
              '女：现在大家都很忙，小张和小胡出差了，就剩老赵和老杨。',
            ],
            questionPrompt: '问：办公室一共有几个人？',
            explanationVi:
              '“小张和小胡出差了，就剩老赵和老杨” — Hai người đi công tác cộng với hai người ở lại là bốn.',
          },
          {
            number: 15,
            part: 1,
            options: {
              A: '男的想进去借书',
              B: '女的不让男的进去',
              C: '对话发生在图书馆',
              D: '男的的校园卡丢了',
            },
            answer: 'C',
            transcript: [
              '男：老师，不好意思，我的校园卡忘在宿舍了，我想进去还一本书。',
              '女：你的校园卡号是多少？什么专业的？',
            ],
            questionPrompt: '问：下面说法哪项正确？',
            explanationVi: '“校园卡” — Anh muốn vào trả sách nhưng quên thẻ sinh viên.',
          },
          {
            number: 16,
            part: 1,
            options: {
              A: '贪财的人',
              B: '孝顺的人',
              C: '热心的人',
              D: '自私的人',
            },
            answer: 'B',
            transcript: ['男：听说小明的妈妈病了。', '女：是啊，为了给他妈妈治病，他甚至连房子都卖了。'],
            questionPrompt: '问：小明是一个什么样的人？',
            explanationVi:
              '“为了给他妈妈治病，他甚至连房子都卖了” — Tiểu Minh bán cả nhà để chữa bệnh cho mẹ, cho thấy lòng hiếu thảo.',
          },
          {
            number: 17,
            part: 1,
            options: {
              A: '在小路上走',
              B: '看报纸',
              C: '看电视新闻',
              D: '给汽车加油',
            },
            answer: 'B',
            transcript: [
              '男：你看，这上面说油价下个月还会涨。',
              '女：我从来不信这些小道消息，除非电视新闻报道出来。',
            ],
            questionPrompt: '问：男的可能在干什么？',
            explanationVi:
              '“小道消息” — Anh chỉ vào tin giá dầu trên trang đang đọc, còn cô muốn đợi bản tin tivi.',
          },
          {
            number: 18,
            part: 1,
            options: {
              A: '三层',
              B: '四层',
              C: '五层',
              D: '六层',
            },
            answer: 'B',
            transcript: ['男：麻烦问下，几层卖儿童服装？', '女：五层，你再上一层左拐就是。'],
            questionPrompt: '问：他们现在在几层？',
            explanationVi:
              '“五层，你再上一层左拐就是” — Lên thêm một tầng sẽ tới tầng năm, vậy họ ở tầng bốn.',
          },
          {
            number: 19,
            part: 1,
            options: {
              A: '打电话',
              B: '聊天儿',
              C: '工作',
              D: '买东西',
            },
            answer: 'A',
            transcript: [
              '男：您好！我是106号话务员。请问您需要什么帮助？',
              '女：你好！我想查下我手机的积分和话费。',
            ],
            questionPrompt: '问：女的在干什么？',
            explanationVi: '“话务员” — Nhân viên tổng đài xưng số hiệu và tiếp nhận yêu cầu tra cước.',
          },
          {
            number: 20,
            part: 1,
            options: {
              A: '女的的',
              B: '姐姐的',
              C: '杨华的',
              D: '男的的',
            },
            answer: 'A',
            transcript: [
              '男：最近怎么样？还是很忙吗？',
              '女：可不是，姐姐给我寄的包裹都是杨华去邮局替我取来的。',
            ],
            questionPrompt: '问：包裹是谁的？',
            explanationVi: '“姐姐给我寄的包裹” — Chị gửi bưu kiện cho cô, Dương Hoa chỉ đi nhận hộ.',
          },
        ],
      },
      {
        id: 'hsk5-m04-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: {
              A: '办公室',
              B: '药店',
              C: '医院',
              D: '家里',
            },
            answer: 'D',
            transcript: [
              '女：最近天气越来越冷了，很多人都得了感冒。你也得注意点儿啊！',
              '男：是啊。我打了一天喷嚏，刚把感冒药买回来。',
              '女：我看看。这个药的效果不错，我们办公室的同事吃完以后感冒很快就好了。',
              '男：今天正好在家，不用上班，我得赶紧把药吃了，等感冒严重了再吃就来不及了。',
            ],
            questionPrompt: '问：对话可能发生在什么地方？',
            explanationVi: '“今天正好在家，不用上班” — Anh nói hôm nay ở nhà nghỉ làm và vừa mua thuốc về.',
          },
          {
            number: 22,
            part: 2,
            options: {
              A: '老张和刘老师感情好',
              B: '刘老师不太喜欢买菜',
              C: '对话中的男女是邻居',
              D: '老张想送刘老师礼物',
            },
            answer: 'A',
            transcript: [
              '女：哎，老张和他老伴结婚已经30年了吧？',
              '男：是啊。听说他和刘老师从来没红过脸，让人好不羡慕啊！看，那不是老张吗？',
              '女：今天怎么就老张一个人出来买菜呀？他们是不是吵架了？',
              '男：别胡说！你以为人家像咱俩呢？可能是老张想给刘老师一个惊喜吧。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi: '“从来没红过脸” — Ba mươi năm chung sống họ chưa từng đỏ mặt cãi nhau.',
          },
          {
            number: 23,
            part: 2,
            options: {
              A: '2005年',
              B: '2010年',
              C: '2008年',
              D: '2009年',
            },
            answer: 'B',
            transcript: [
              '女：过几天刘明就要从英国回来了。我还真有点儿想他了，记得那年他是刚过完中秋节走的。',
              '男：可不是嘛！自从我去日本留学，就再也没见过他，算一算都五年了。',
              '女：从2000年我们在学校第一次见面到现在已经快十年了。我还真想看看刘明变成什么样了！',
              '男：你还别说，刘明肯定跟英国绅士一样，也许还能带回来一个英国女朋友呢。',
            ],
            questionPrompt: '问：现在大概是哪一年？',
            explanationVi:
              '“从2000年我们在学校第一次见面到现在已经快十年了” — Hai người gặp nhau năm 2000, tính đến nay gần mười năm.',
          },
          {
            number: 24,
            part: 2,
            options: {
              A: '男的没有做饭',
              B: '男的不知道女的吃什么',
              C: '男的做菜做咸了',
              D: '男的不请女的吃饭',
            },
            answer: 'C',
            transcript: [
              '女：告诉你做菜时少放点儿盐，你就是不听，这菜怎么吃啊？',
              '男：我已经比平时少放了，没想到你的口味这么轻。',
              '女：你就是只顾自己，不考虑我和孩子。',
              '男：好了，别生气了。不就是一顿饭么？咱们今天出去吃。',
              '女：这还差不多，不过钱得从你的零花钱里面扣啊！',
            ],
            questionPrompt: '问：女的为什么生气？',
            explanationVi:
              '“告诉你做菜时少放点儿盐，你就是不听，这菜怎么吃啊” — Cô phàn nàn anh vẫn cho nhiều muối dù đã được nhắc.',
          },
          {
            number: 25,
            part: 2,
            options: {
              A: '这位老师英语教得很好',
              B: '玛丽和飞龙没通过考试',
              C: '男的给飞龙介绍老师',
              D: '玛丽和飞龙吵架了',
            },
            answer: 'C',
            transcript: [
              '男：玛丽，怎么啦？是这次HSK考试没通过，还是又跟飞龙吵架了？',
              '女：唉！别提了。刚才我和飞龙逛街时才知道他没通过考试。现在他的心情非常不好，我又不知道怎么劝他。',
              '男：你是他的女朋友，这时候应该多陪陪他。我给你们介绍一位老师吧，他汉语教得可好了，保证飞龙下次一定能通过考试。',
              '女：太好了，那我先谢谢你了。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              '“我给你们介绍一位老师吧” — Anh đề nghị giới thiệu thầy dạy tiếng Trung giúp Phi Long thi lại.',
          },
          {
            number: 26,
            part: 2,
            options: {
              A: '很英俊',
              B: '很漂亮',
              C: '很糟糕',
              D: '很有趣',
            },
            answer: 'B',
            transcript: [
              '男：来北京这么长时间，你都去哪玩儿了？',
              '女：天安门、故宫、香山大多数景点我都去了。',
              '男：是吗？还真玩儿得差不多了。',
              '女：我再也没看过比香山更美的风景了，我永远也忘不了那儿的红叶。',
            ],
            questionPrompt: '问：香山的风景怎么样？',
            explanationVi:
              '“再也没看过比香山更美的风景了” — Cô chưa thấy nơi nào đẹp hơn Hương Sơn và nhớ mãi lá đỏ.',
          },
          {
            number: 27,
            part: 2,
            options: {
              A: '同学',
              B: '恋人',
              C: '夫妻',
              D: '朋友',
            },
            answer: 'B',
            transcript: [
              '男：最近怎么没看见小张？听说他当上你们公司的经理了？',
              '女：是啊。他都把公司当成家了。我们一星期才能见上一面。这样也好，省得吵架了。',
              '男：这可就是你的不对啦，你应该多关心关心他。听说小李和小王下个月就结婚了，你们什么时候有消息啊？',
              '女：唉！这是很遥远的事情啊。现在工作最重要，其他的事以后再说吧。',
            ],
            questionPrompt: '问：女的和小张是什么关系？',
            explanationVi:
              '“你们什么时候有消息啊” — Người nói hỏi bao giờ hai người báo tin cưới, cho thấy họ đang yêu.',
          },
          {
            number: 28,
            part: 2,
            options: {
              A: '女的是张主任家的保姆',
              B: '上周日张主任去北京了',
              C: '张主任有很重要的事',
              D: '对话发生在张主任家',
            },
            answer: 'D',
            transcript: [
              '男：你好！请问张主任在吗？我有事想和他谈一谈。',
              '女：对不起，他不在家。他先去北京出差，然后去哈尔滨开会，大概周末能回来。',
              '男：可是我有很重要的事想和张主任谈谈，最早什么时候能见到他？',
              '女：那你就周一下午到单位找他吧，他那时候一定在。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi: '“他不在家” — Cô báo chủ nhiệm Trương vắng nhà rồi hẹn khách đến cơ quan sau.',
          },
          {
            number: 29,
            part: 2,
            options: {
              A: '天气太热了',
              B: '商场没有空调',
              C: '售货员态度差',
              D: '男的没有陪她',
            },
            answer: 'C',
            transcript: [
              '女：昨天去逛街真是什么事都不顺！',
              '男：那么热的天你还去逛街？但是商场里应该有空调啊，是谁惹你生气了？',
              '女：唉！温度是降下来了，可是心里的火却上来了，售货员的态度就像我欠她钱似的。',
              '男：算了，咱是为了买衣服，为了她生气不值得。快给我看看你昨天买的新衣服。',
              '女：我要是买到了就好了，下回再也不去那家商店了。',
            ],
            questionPrompt: '问：什么事让女的最生气？',
            explanationVi:
              '“售货员的态度就像我欠她钱似的” — Cô bực vì nhân viên cư xử như thể cô đang nợ tiền.',
          },
          {
            number: 30,
            part: 2,
            options: {
              A: '邻居',
              B: '同事',
              C: '房子',
              D: '上班',
            },
            answer: 'A',
            transcript: [
              '女：你最近好像没什么精神，是不是病了？',
              '男：别提了。我家楼上刚搬来一位新邻居，每天晚上总是很晚才回家，而且走路的声音特别大。',
              '女：怪不得这几天总看见你趴在桌子上睡觉呢！晚上休息不好，第二天上班怎么能有精神呢？',
              '男：我最近正忙着搬家，看来邻居比房子更重要。真让人头疼啊！',
              '女：找房子我比你有经验，我陪你一起找吧！',
            ],
            questionPrompt: '问：男的认为什么更重要？',
            explanationVi:
              '“看来邻居比房子更重要” — Hàng xóm tầng trên đi lại ồn ào ban đêm làm anh mất ngủ.',
          },
        ],
      },
      {
        id: 'hsk5-m04-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '王珞丹是中国内地的女演员，因出演电视剧《奋斗》中的“米莱”受到大家的喜爱。从内蒙古赤峰独自来北京闯荡娱乐圈，并非轻而易举。她没有米莱优越的家庭背景，而是靠自己的努力获得了成功。当初接第一部戏时，王珞丹的片酬低得可怜，出去吃喝花的钱都远远超过她的片酬，可她却接受了，并从中学到了很多东西。就这样，凭借日益成熟的演技和坚持不懈的精神，王珞丹如今已成为中国演艺界的“新四小旦”之一，是众多80后乃至90后心中的偶像。',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: {
              A: '歌手',
              B: '演员',
              C: '导演',
              D: '学生',
            },
            answer: 'B',
            questionPrompt: '31. 王珞丹的职业是什么？',
            explanationVi:
              '“王珞丹是中国内地的女演员” — Câu giới thiệu xác định Vương Lạc Đan là nữ diễn viên Trung Quốc.',
          },
          {
            number: 32,
            part: 2,
            options: {
              A: '坚持不懈的努力',
              B: '漂亮出众的外表',
              C: '优越的家庭背景',
              D: '独特的生活经历',
            },
            answer: 'A',
            questionPrompt: '32. 王珞丹能够取得成功靠的是什么？',
            explanationVi: '“靠自己的努力获得了成功” — Thành công của cô đến từ nỗ lực bền bỉ của bản thân.',
          },
          {
            number: 33,
            part: 2,
            options: {
              A: '她需要钱',
              B: '喜欢戏里的角色',
              C: '可以学到东西',
              D: '剧组没有钱',
            },
            answer: 'C',
            questionPrompt: '33. 当初为什么片酬很低王珞丹也要出演？',
            explanationVi:
              '“可她却接受了，并从中学到了很多东西” — Cô nhận vai thù lao thấp vì có thể học được nhiều điều.',
          },
        ],
      },
      {
        id: 'hsk5-m04-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '我的父亲很爱我，但却不像母亲那样细心地照顾我生活中的每一件事。我去北京学习时，父亲没来送我，只有母亲来了。看到别的同学都有父母陪着，我觉得父亲一定很讨厌我，否则他不会这样做。在去北京的路上，我想父亲现在一定在家里庆祝吧，庆祝我终于离开他了。可是，从北京回来的那一天，母亲告诉我：“知道吗？你父亲舍不得你，一直在家里说着你，他怕去送你会让他更难过……”',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: {
              A: '父母',
              B: '母亲',
              C: '父亲',
              D: '同学',
            },
            answer: 'B',
            questionPrompt: '34. 去北京学习的时候，谁送“我”了？',
            explanationVi:
              '“我去北京学习时，父亲没来送我，只有母亲来了” — Chỉ có mẹ đến tiễn người kể đi Bắc Kinh học.',
          },
          {
            number: 35,
            part: 2,
            options: {
              A: '很爱我',
              B: '很热情',
              C: '讨厌我',
              D: '很冷淡',
            },
            answer: 'C',
            questionPrompt: '35. 去北京学习时，“我”认为父亲对“我”的态度怎么样？',
            explanationVi:
              '“我觉得父亲一定很讨厌我，否则他不会这样做” — Lúc đầu người kể tưởng cha ghét mình vì không đến tiễn.',
          },
          {
            number: 36,
            part: 2,
            options: {
              A: '父亲很爱我',
              B: '父亲很爱说',
              C: '父亲很伤心',
              D: '父亲讨厌我',
            },
            answer: 'A',
            questionPrompt: '36. 母亲的话说明了什么？',
            explanationVi:
              '“你父亲舍不得你” — Mẹ giải thích cha sợ chia tay càng buồn, cho thấy ông rất thương con.',
          },
        ],
      },
      {
        id: 'hsk5-m04-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '如今出门真怕见到熟人。碰到多年不见的熟人，他们总要问你：“现在在哪儿发财？”碰到多日不见的熟人，他们大多也要问你这么一句：“你们单位经济效益如何？”你回答一句还不够，他们还想知道更多，比如你具体的工资、奖金等。其实，在国外，人们是不随便打听别人的经济状况的，因为这是个人的私事。我不是害怕别人问这方面的情况，我只是觉得，人与人之间见了面只问这个，实在有点儿不是味道。说真的，还真是怀念过去“吃了吗”这三个字。',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: {
              A: '多年不见生疏了',
              B: '大家总喜欢谈钱',
              C: '他们想知道很多事',
              D: '见面要说很多话',
            },
            answer: 'B',
            questionPrompt: '37. 作者为什么说如今出门怕见到熟人？',
            explanationVi: '“现在在哪儿发财” — Người quen lâu ngày gặp lại cứ hỏi chuyện kiếm tiền.',
          },
          {
            number: 38,
            part: 2,
            options: {
              A: '这是个人的私事',
              B: '害怕别人知道',
              C: '问这个不是味道',
              D: '不是熟人',
            },
            answer: 'A',
            questionPrompt: '38. 为什么在国外人们不随便打听别人的经济状况？',
            explanationVi:
              '“在国外，人们是不随便打听别人的经济状况的，因为这是个人的私事” — Ở nước ngoài tình hình tài chính được coi là chuyện riêng.',
          },
          {
            number: 39,
            part: 2,
            options: {
              A: '反感',
              B: '高兴',
              C: '伤心',
              D: '无所谓',
            },
            answer: 'A',
            questionPrompt: '39. 作者对“在哪儿发财”这句话的态度是什么？',
            explanationVi:
              '“实在有点儿不是味道” — Tác giả thấy khó chịu và nhớ lời chào hỏi ăn cơm chưa ngày trước.',
          },
        ],
      },
      {
        id: 'hsk5-m04-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '结婚七年，日子越来越没有意思。向妻子提出离婚后，妻子建议我们去云南。在船上一边欣赏表演，一边品尝着云南人的三杯茶。第一杯喝起来很甜，妻子说：“第一杯是甜茶。所有的婚姻都有过爱情的甜美。只不过，再甜的茶，时间长了也会变淡。”第二杯是苦茶：“从甜到苦，这就是我们的婚姻。人生很长，不吃苦，又哪来白头到老的婚姻呢？”第三杯名字也叫茶，喝起来却好像水一样，只不过刚刚喝过苦茶，现在却也感到了一些甘甜。婚姻到最后就像一杯白开水，无论开始多么浪漫，最后还是会成为一杯白开水。慢慢品尝着三杯茶的味道，我已经理解了妻子的真正意思。',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: {
              A: '云南的茶很好喝',
              B: '喝茶时可以欣赏表演',
              C: '用喝茶总结婚姻的内涵',
              D: '妻子想在云南留个纪念',
            },
            answer: 'C',
            questionPrompt: '40. 妻子为什么带丈夫去云南喝茶？',
            explanationVi: '“三杯茶的味道” — Người vợ dùng vị của ba chén trà để gợi lại ý nghĩa hôn nhân.',
          },
          {
            number: 41,
            part: 2,
            options: {
              A: '第一杯茶是苦茶',
              B: '第二杯茶不苦也不甜',
              C: '第三杯茶就是水',
              D: '第三杯茶有点儿甜',
            },
            answer: 'D',
            questionPrompt: '41. 关于这三杯茶，可以知道什么？',
            explanationVi:
              '“现在却也感到了一些甘甜” — Sau chén đắng, nước nhạt trong chén thứ ba cũng có vị ngọt nhẹ.',
          },
          {
            number: 42,
            part: 2,
            options: {
              A: '婚姻是苦茶',
              B: '婚姻是甜茶',
              C: '婚姻有苦有甜',
              D: '婚姻就是喝茶',
            },
            answer: 'C',
            questionPrompt: '42. 根据上文，下列哪项对婚姻的理解是恰当的？',
            explanationVi:
              '“从甜到苦，这就是我们的婚姻” — Vị đắng và ngọt của trà tượng trưng cho các trải nghiệm vợ chồng.',
          },
        ],
      },
      {
        id: 'hsk5-m04-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '现在很多人选择喝瓶装水，无论在家还是在外都喝这样的水。一是因为方便，二是认为它干净，对身体有好处。但是瓶装水真的干净又健康吗？不一定。首先，瓶子的材料是塑料，但是有些质量不好的瓶子有杂质或黑点，甚至还有重金属原料，会对人体产生危害；其次，瓶装水的制作过程很复杂，其中的一些过程可能产生了新的污染。另外，人们选择瓶装水，也与瓶装水公司的宣传有很大的关系。这些公司提醒人们，只要每天喝八杯水，就能保持健康。但是实际情况是我们吃的饭、水果、蔬菜等食物中已经包含了很多水，所以根本没有必要喝那么多的水。',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: {
              A: '没有别的水可喝',
              B: '瓶装水没有污染',
              C: '喝瓶装水最健康',
              D: '瓶装水很方便',
            },
            answer: 'D',
            questionPrompt: '43. 人们为什么喝瓶装水？',
            explanationVi:
              '“一是因为方便，二是认为它干净，对身体有好处” — Sự tiện lợi là lý do đầu tiên khiến người ta chọn nước đóng chai.',
          },
          {
            number: 44,
            part: 2,
            options: {
              A: '不一定健康',
              B: '制作过程简单',
              C: '有八杯水',
              D: '完全没有污染',
            },
            answer: 'A',
            questionPrompt: '44. 关于瓶装水，可以知道什么？',
            explanationVi: 'Lời đáp “不一定” bác bỏ việc mặc nhiên coi nước đóng chai là tốt.',
          },
          {
            number: 45,
            part: 2,
            options: {
              A: '喝八杯水是最健康的',
              B: '食物里也包含很多水',
              C: '每天没有必要喝水',
              D: '每天必须喝八杯水',
            },
            answer: 'B',
            questionPrompt: '45. 根据上文，下列哪项是正确的？',
            explanationVi:
              '“我们吃的饭、水果、蔬菜等食物中已经包含了很多水” — Cơm, trái cây và rau đã cung cấp một lượng nước đáng kể.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m04-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '一只公鸡和一头牛聊天儿，公鸡说：“我 __46__ 能飞到树顶，可是我没有勇气。”牛说：“为什么不吃一点儿我的牛粪呢？它很有 __47__。”公鸡吃了一点儿牛粪，发现它确实给了它 __48__ 的力量飞到第一棵树枝上。第二天，公鸡又吃了更多的牛粪，飞到了第二棵树枝上；两个星期后，公鸡骄傲地飞到了树顶。但不久以后，一个农夫看到了它，迅速把它从树上射了下来。',
        ],
        questions: [
          {
            number: 46,
            options: {
              A: '希望',
              B: '愿望',
              C: '心愿',
              D: '心事',
            },
            answer: 'A',
            explanationVi: 'Cần động từ diễn tả mong muốn bay lên ngọn cây trước “能”, nên chọn “希望”.',
          },
          {
            number: 47,
            options: {
              A: '力气',
              B: '力量',
              C: '营养',
              D: '科学',
            },
            answer: 'C',
            explanationVi: 'Con bò cho rằng phân bò giàu dinh dưỡng nên khuyên gà ăn, nên chọn “营养”.',
          },
          {
            number: 48,
            options: {
              A: '足够',
              B: '不够',
              C: '大量',
              D: '少量',
            },
            answer: 'A',
            explanationVi: 'Gà bay lên được cành đầu tiên nghĩa là đã có đủ sức, nên chọn “足够”.',
          },
        ],
      },
      {
        id: 'hsk5-m04-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '__49__，它是中华民族在长期的历史演进过程中不断创造并逐渐形成的。它 __50__ 伴随着中国的开放和发展走出了中国， __51__ 到了世界各国。为了 __52__ 中国武术在世界范围内的发展，国际奥委会把中国武术列为2008年北京奥运会的特设项目。',
        ],
        questions: [
          {
            number: 49,
            options: {
              A: '中国人非常自豪的中国功夫',
              B: '中国功夫是中国武术和气功的统称',
              C: '亲爱的朋友们，你听说过中国功夫吗',
              D: '来中国旅游，不学习中国功夫就太可惜了',
            },
            answer: 'B',
            explanationVi:
              'Câu mở đầu cần định nghĩa công phu để đại từ “它” phía sau có đối tượng, nên chọn “中国功夫是中国武术和气功的统称”.',
          },
          {
            number: 50,
            options: {
              A: '经常',
              B: '已经',
              C: '常常',
              D: '往往',
            },
            answer: 'B',
            explanationVi:
              'Công phu đã vượt ra ngoài Trung Quốc nên dùng phó từ chỉ việc đã xảy ra, nên chọn “已经”.',
          },
          {
            number: 51,
            options: {
              A: '宣传',
              B: '宣布',
              C: '流放',
              D: '流传',
            },
            answer: 'D',
            explanationVi:
              'Võ thuật được truyền bá đến nhiều nước nên cần động từ chỉ sự lan truyền, nên chọn “流传”.',
          },
          {
            number: 52,
            options: {
              A: '督促',
              B: '促进',
              C: '增加',
              D: '长进',
            },
            answer: 'B',
            explanationVi: '“促进发展” là kết hợp quen dùng với nghĩa thúc đẩy phát triển.',
          },
        ],
      },
      {
        id: 'hsk5-m04-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '传说，一个名叫理氏的女人在村头的河边洗衣服，忽然看见上游 __53__ 下一个黄色的李子。理氏用树枝将这个拳头大小的黄李子捞了上来。洗完衣服，理氏又热又渴， __54__。不久，理氏就怀孕了。',
          '理氏怀了81年的胎，最后生下一个男孩。这男孩一生下来头发和眉毛就都是白色的，还有白白的长胡子。因此，理氏给他 __55__ 了个名字叫“老子”。老子生下来就会 __56__，他指着院子中的一棵李子树说：“李就是我的姓。”',
        ],
        questions: [
          {
            number: 53,
            options: {
              A: '漂',
              B: '滚',
              C: '爬',
              D: '走',
            },
            answer: 'A',
            explanationVi: 'Quả mận trôi từ thượng nguồn xuống theo dòng nước, nên chọn “漂”.',
          },
          {
            number: 54,
            options: {
              A: '便将这个李子吃了',
              B: '于是就把李子扔了',
              C: '便回家去了',
              D: '于是跳进了河里',
            },
            answer: 'A',
            explanationVi: 'Vừa nóng vừa khát nên bà ăn luôn quả mận đã vớt, nên chọn “便将这个李子吃了”.',
          },
          {
            number: 55,
            options: {
              A: '拿',
              B: '取',
              C: '送',
              D: '给',
            },
            answer: 'B',
            explanationVi: '“给某人取名” nghĩa là đặt tên cho ai.',
          },
          {
            number: 56,
            options: {
              A: '唱歌',
              B: '跳舞',
              C: '说话',
              D: '说谎',
            },
            answer: 'C',
            explanationVi: 'Ngay sau đó đứa trẻ lên tiếng nói về họ của mình, nên chọn “说话”.',
          },
        ],
      },
      {
        id: 'hsk5-m04-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '一天，夜深人静了，桌上的标点却开始吵架。',
          '逗号骄傲地说：“我的功劳最大。没有了我，句子怎么断开？人类怎么阅读？”句号不高兴地说：“我的功劳才最大，要不人类写的文章没有一句 __57__ 的话！”感叹号嘟着小嘴说：“没了我，人类全是‘冷血动物’。”省略号急了，结结巴巴地说：“ __58__。没了我，读者就没有了想象的空间。”',
          '这时，字典公公摸了摸胡子说：“你们每个人都有 __59__，你们每个人都 __60__ 不得！我想，只要大家一起努力，相互配合，文章就会更加精彩！”',
          '标点们听了都低下了头。',
        ],
        questions: [
          {
            number: 57,
            options: {
              A: '完整',
              B: '工整',
              C: '完全',
              D: '成功',
            },
            answer: 'A',
            explanationVi: 'Dấu chấm kết thúc câu, giúp câu văn trọn vẹn, nên chọn “完整”.',
          },
          {
            number: 58,
            options: {
              A: '我，我没有功劳',
              B: '功，功劳都是你们的',
              C: '你，你们都走吧',
              D: '我，我的功劳才最大',
            },
            answer: 'D',
            explanationVi:
              'Dấu ba chấm cũng tranh công, cách lặp “我” thể hiện nói lắp, nên chọn “我，我的功劳才最大”.',
          },
          {
            number: 59,
            options: {
              A: '优点',
              B: '缺点',
              C: '功劳',
              D: '奖赏',
            },
            answer: 'C',
            explanationVi: 'Điều các dấu câu tranh nhau chính là công lao, nên chọn “功劳”.',
          },
          {
            number: 60,
            options: {
              A: '加',
              B: '缺',
              C: '添',
              D: '剪',
            },
            answer: 'B',
            explanationVi: 'Mỗi dấu đều có ích nên chẳng thể thiếu dấu nào, nên chọn “缺”.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '售票桌跟普通的电脑桌差不多，桌面上摆着显示器和出票的打印机。售票桌桌角下有一个抽屉，被分成几个小格，用来放不同面值的人民币。正是售票桌这样的特点，才使售票员能够方便、快速地为旅客服务。',
        options: {
          A: '售票桌和电脑桌一样大小',
          B: '显示器和出票的打印机都摆在桌面上',
          C: '放钱的抽屉在售票桌的左下方',
          D: '不同面值的人民币混放在抽屉里',
        },
        answer: 'B',
        explanationVi: 'Đoạn văn kể cả màn hình lẫn máy in vé đều đặt trên bàn.',
      },
      {
        number: 62,
        passage:
          '北方航空公司的一架客机在大明国际机场降落时，飞机尾部突然先落地，机尾被严重破坏，维修费用在两千万元左右。幸运的是，飞机上的乘客无人伤亡，甚至没人意识到这一事故，只是稍微感觉到颠簸而已。',
        options: {
          A: '客机是在起飞时发生意外的',
          B: '飞机尾部价值两千万元',
          C: '飞机上的乘客没有伤亡',
          D: '飞机尾部比前部更容易受损',
        },
        answer: 'C',
        explanationVi: '“无人伤亡” nghĩa là không có hành khách nào chết hay bị thương.',
      },
      {
        number: 63,
        passage:
          '饱含着深深情意的歌曲《难忘今宵》，是1984年春节晚会时邀请著名的词作家乔羽和曲作家王酩联手创作并由李谷一演唱的。这首歌曲至今仍旧是中央电视台春节联欢晚会的保留曲目，中国的老百姓一般都会唱这首歌。',
        options: {
          A: '《难忘今宵》只是1984年春节晚会的歌曲',
          B: '《难忘今宵》是1984年春节晚会集体创作的',
          C: '《难忘今宵》是由李谷一演唱的',
          D: '《难忘今宵》的曲子是乔羽写的',
        },
        answer: 'C',
        explanationVi: 'Câu đầu nêu đích danh Lý Cốc Nhất là người hát ca khúc.',
      },
      {
        number: 64,
        passage:
          '在动画片《喜羊羊与灰太狼》播出之前，宣传者就喊出了“嫁人要嫁灰太狼”的口号，其实就是为了塑造出灰太狼的好男人形象。这个口号符合现代社会女性对好男人的要求。通过网络的传播，现在灰太狼成了城市女性喜欢的好男人代表。',
        options: {
          A: '灰太狼是一个好男人的名字',
          B: '现代女性都喜欢看《喜羊羊与灰太狼》',
          C: '网络的传播使灰太狼变成了好男人',
          D: '灰太狼是城市女性喜欢的好男人的代表',
        },
        answer: 'D',
        explanationVi: 'Câu cuối nói Sói Xám là hình mẫu đàn ông tốt được phụ nữ thành thị yêu thích.',
      },
      {
        number: 65,
        passage:
          '营养专家徐女士表示，现在孩子们的食物都经过了精细加工，而玉米、窝头等粗粮，孩子们根本见都没见过，也没有吃过。希望父母们在给孩子养成良好生活习惯的同时，也应该注意孩子的饮食结构，适当给孩子多吃一些粗粮、蔬菜等食物，这样更有利于孩子的健康。',
        options: {
          A: '孩子们的食物不应加工',
          B: '孩子们不喜欢吃粗粮',
          C: '家长应注意孩子的饮食结构',
          D: '吃粗粮不利于孩子的健康',
        },
        answer: 'C',
        explanationVi: 'Lời khuyên dành cho bố mẹ là chú ý thành phần bữa ăn của con.',
      },
      {
        number: 66,
        passage:
          '在英国，最近几年由于妻子具有很强的赚钱能力，越来越多的男性成为父亲后，选择放弃工作、回归家庭。相反，在有些家庭中，高薪妻子无法放弃工作专心照顾家人，而单靠丈夫的工资甚至可能付不起日常生活的各种费用。',
        options: {
          A: '在英国，妻子比丈夫赚钱多',
          B: '越来越多的英国男性愿意放弃工作回归家庭',
          C: '英国的高薪妻子愿意专心照顾家人',
          D: '单靠丈夫的薪水足够支付日常生活',
        },
        answer: 'B',
        explanationVi: 'Ngày càng nhiều đàn ông Anh chọn ở nhà sau khi làm cha.',
      },
      {
        number: 67,
        passage:
          '欧洲人认为，冰与雪制成的食品在古罗马时期已开始出现。当时的古罗马人从山上找到巨大的冰块制作成食品，并利用大山洞来长期保存冰块。后来，人们便在地下挖很深的洞来储存食物，夏天时不但可以保存冰块，还可以使食物更加凉爽。',
        options: {
          A: '古罗马时期，欧洲人很喜欢冰雪',
          B: '冰和雪的食物在古罗马时期就已出现',
          C: '欧洲人很喜欢吃用冰雪制作的食品',
          D: '在地下挖的洞只能用来储存食物',
        },
        answer: 'B',
        explanationVi: 'Thức ăn làm từ băng tuyết đã xuất hiện từ thời La Mã cổ đại.',
      },
      {
        number: 68,
        passage:
          '现在多数家庭中的孩子不懂得给父母爱，是因为很多父母因为工作关系，很少有时间陪孩子，只希望在过年时多给孩子一些压岁钱作为一年来的补偿。但这种做法并不能让孩子真正体会到家的温暖和来自亲人的关怀，还会使他们不懂得给别人爱。',
        options: {
          A: '家长得到了太多孩子的爱',
          B: '工作忙使得家长不爱孩子',
          C: '过年给孩子压岁钱是家长的补偿',
          D: '孩子从压岁钱中体会到了家的温暖',
        },
        answer: 'C',
        explanationVi: 'Nhiều cha mẹ muốn tăng tiền mừng tuổi để bù đắp cho con.',
      },
      {
        number: 69,
        passage:
          '选择方便快速的邮寄方式为好朋友寄物品，已经成为许多消费者在工作和生活中不可缺少的选择。可是，如果消费者的贵重物品没有保险，就很可能会被寄丢。而且没有保险，邮寄公司的赔偿金就少得可怜。',
        options: {
          A: '许多消费者不想去邮局邮寄物品',
          B: '快递方式很受好朋友的喜爱',
          C: '邮寄贵重物品是需要保险的',
          D: '邮寄物品丢失邮寄公司不赔偿',
        },
        answer: 'C',
        explanationVi: 'Mất đồ mà không mua bảo hiểm thì được đền rất ít, nhất là với đồ quý.',
      },
      {
        number: 70,
        passage:
          '有些超市在给商品标价时，往往标得很低，吸引消费者购买。但结帐时又会变成较高的价格。如果消费者发现，超市会以标签上的价格是促销价、电脑里没来得及改正等为借口推脱责任，不过消费者仍旧可以凭消费小票到服务台办理退货。',
        options: {
          A: '有些超市给商品标价很高',
          B: '超市的商品价格跟其他商店不一样',
          C: '消费者常常为促销产品多付钱',
          D: '消费者可以凭借消费小票退货',
        },
        answer: 'D',
        explanationVi: 'Khách vẫn có thể mang hóa đơn mua hàng đến quầy dịch vụ để trả hàng.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m04-r-p1',
        rangeLabel: 'Câu 71–73',
        paragraphs: [
          '小王在合资公司做白领，觉得自己满腔智慧却没有得到上级的赏识，经常想：如果有一天能见到经理，有机会展示一下自己的才能就好了。小王的同事小李，也有同样的想法，但他更进一步，去打听经理上下班的时间，算好他大概会在何时进电梯，而他也在那个时候去坐电梯，希望能遇到经理，有机会可以打个招呼。他们的同事小张更进一步。他详细了解经理的奋斗历程，弄清经理毕业的学校、喜欢什么、关心的问题，精心设计了几句简单却有分量的开场白，然后算好时间去乘坐电梯。跟经理打过几次招呼后，终于有一天经理跟随他长谈了一次，不久小张就争取到了更好的职位。',
          '愚者容易错失机会，智者善于抓住机会，成功者善于创造机会。机会只给准备好的人，这“准备”二字，并非说说而已。',
        ],
        questions: [
          {
            number: 71,
            prompt: '短文中的小王：',
            options: {
              A: '很想遇到经理',
              B: '想在电梯里遇到经理',
              C: '详细了解了经理',
              D: '找经理谈了话',
            },
            answer: 'A',
            explanationVi: 'Tiểu Vương mong gặp giám đốc để thể hiện tài năng.',
          },
          {
            number: 72,
            prompt: '为什么小张最终得到了经理的赏识？',
            options: {
              A: '他善于和经理沟通',
              B: '他知道经理喜欢什么',
              C: '他比别人都聪明',
              D: '他作了充分的准备',
            },
            answer: 'D',
            explanationVi: 'Tiểu Trương đã tìm hiểu giám đốc, soạn lời mở đầu và tính giờ đi thang máy.',
          },
          {
            number: 73,
            prompt: '一个成功的人善于：',
            options: {
              A: '错失机会',
              B: '抓住机会',
              C: '创造机会',
              D: '浪费机会',
            },
            answer: 'C',
            explanationVi: 'Tác giả nhấn mạnh người thành công biết tự tạo cơ hội.',
          },
        ],
      },
      {
        id: 'hsk5-m04-r-p2',
        rangeLabel: 'Câu 74–77',
        paragraphs: [
          '宽容是最美丽的一种情感，宽容是一种良好的心态，宽容也是一种崇高的境界。能够宽容别人的人，心胸像天空一样广阔，像大海一样深沉。宽容自己的家人、朋友、熟人容易，因为他们是我们爱的人。然而，宽容曾经深深地伤害过自己的人或自己的敌人，即“以德报怨”，则是很难的，这也是宽容的最高境界，是人性中最美丽的花朵。',
          '仇恨是一把双刃剑，在报复别人的同时，自己也同样受到伤害，所以报复别人的结果就是[[u]]两败俱伤[[/u]]。心中装着仇恨的人的人生是痛苦而不幸的人生，只有放下仇恨选择宽容，纠缠在心中的死结才会渐渐地打开，心中才会出现一片纯净的“爱的天空”。恨能挑起事端，爱能征服一切。',
          '生活中我们每个人难免与别人产生摩擦、误会，甚至仇恨，这时别忘了在自己心里装满宽容。宽容是温暖明亮的阳光，可以融化人内心的冰点，让这个世界充满浓浓的暖意。',
        ],
        questions: [
          {
            number: 74,
            prompt: '关于宽容，下列哪项说法上文没提到？',
            options: {
              A: '宽容是一种情感',
              B: '宽容是一种心态',
              C: '宽容是一种境界',
              D: '宽容是一种深沉',
            },
            answer: 'D',
            explanationVi: 'Đoạn liệt kê đầu bài không ví lòng khoan dung với sự thâm trầm.',
          },
          {
            number: 75,
            prompt: '什么是人性中最美的花朵？',
            options: {
              A: '宽容你的家人',
              B: '宽容你爱的人',
              C: '宽容你的敌人',
              D: '宽容你的朋友',
            },
            answer: 'C',
            explanationVi: 'Tác giả gọi sự bao dung với kẻ thù là đóa hoa đẹp nhất của nhân tính.',
          },
          {
            number: 76,
            prompt: '上文第二段画线词语“两败俱伤”的意思是：',
            options: {
              A: '两个人都受到伤害',
              B: '两个人都失败了',
              C: '两个人都受伤了',
              D: '两方面都失败了',
            },
            answer: 'A',
            explanationVi: '“俱” nghĩa là cả hai, cuộc đối đầu khiến đôi bên cùng tổn thương.',
          },
          {
            number: 77,
            prompt: '上文告诉我们要学会：',
            options: {
              A: '宽容',
              B: '关爱',
              C: '报德',
              D: '报怨',
            },
            answer: 'A',
            explanationVi: 'Các ví dụ đều hướng người đọc đến việc học cách khoan dung.',
          },
        ],
      },
      {
        id: 'hsk5-m04-r-p3',
        rangeLabel: 'Câu 78–82',
        paragraphs: [
          '有一对兄弟，家住在80层楼上。有一次他们外出旅行回家，发现大楼停电了。虽然他们背着大包的行李，但是没有什么别的办法。哥哥对弟弟说：“我们只能爬楼梯上去。”于是，他们背着两大包行李开始爬楼梯。爬到20层的时候已经累了，哥哥说：“包太重了。不如这样吧，我们把包放在这里，等来电后再坐电梯回来拿。”于是，他们把行李放在了20层，又继续向上爬。',
          '他们有说有笑地往上爬，但是好景不长，到了40层，两个人实在太累了。想到才只爬了一半，两人开始互相埋怨，指责对方没有注意大楼的停电公告，才会落得如此下场。他们边吵边爬，就这样一路爬到了60层。到了60层，他们累得连吵架的力气都没有了。弟弟对哥哥说：“我们不要吵了，接着往上爬吧。”于是他们默默地继续爬楼，终于到了80层！然而，兴奋地来到家门口的兄弟俩发现他们的钥匙落在了20层的包里了。',
          '这个故事反映的其实就是我们的人生：到了60岁，发现人生已所剩不多，于是告诉自己不要再抱怨了，珍惜剩下的日子吧，于是默默地走完了自己的余年。到了生命的尽头，才想起自己好像有什么事情没有完成……原来，我们所有的梦想都留在了20岁的青春岁月，还没有来得及完成。',
        ],
        questions: [
          {
            number: 78,
            prompt: '兄弟俩外出旅行回来发现了什么事情？',
            options: {
              A: '行李没有地方放',
              B: '大楼停电了',
              C: '钥匙落在屋里了',
              D: '电梯坏了',
            },
            answer: 'B',
            explanationVi: 'Khi đi du lịch về họ phát hiện cả tòa nhà mất điện.',
          },
          {
            number: 79,
            prompt: '兄弟俩爬到多少层的时候开始互相埋怨？',
            options: {
              A: '80层',
              B: '60层',
              C: '40层',
              D: '20层',
            },
            answer: 'C',
            explanationVi: 'Đến tầng bốn mươi cả hai quá mệt nên bắt đầu trách nhau.',
          },
          {
            number: 80,
            prompt: '兄弟俩最后的结果怎么样？',
            options: {
              A: '顺利地进了屋',
              B: '没有进屋',
              C: '进屋后又去取包了',
              D: '没有爬到80层',
            },
            answer: 'B',
            explanationVi: 'Chìa khóa nằm trong túi để ở tầng hai mươi nên họ không vào được.',
          },
          {
            number: 81,
            prompt: '这个故事反映了什么？',
            options: {
              A: '我们的人生',
              B: '我们的生活',
              C: '我们的故事',
              D: '我们的态度',
            },
            answer: 'A',
            explanationVi: 'Những chặng leo cầu thang tượng trưng cho từng giai đoạn đời người.',
          },
          {
            number: 82,
            prompt: '60岁的时候，我们想到的是什么？',
            options: {
              A: '珍惜',
              B: '浪费',
              C: '抱怨',
              D: '青春',
            },
            answer: 'A',
            explanationVi: 'Ở tuổi sáu mươi, thời gian còn ít nên cần trân trọng từng ngày.',
          },
        ],
      },
      {
        id: 'hsk5-m04-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '1911年年底，周恩来在沈阳的一所学校上学。这一天，魏校长亲自为学生上修身课，题目是“立命”。当时很多人，尤其是年轻人没有明确的理想追求，校长讲“立命”，就是给学生讲怎样确立自己的理想。',
          '魏校长讲到精彩处突然停了下来，向学生提出一个问题：“请问大家为什么读书？”',
          '教室里静悄悄的，没有一个学生回答。',
          '魏校长走下讲台，指着前排的一位同学说：“你为什么读书？”这个学生站起来挺着胸脯说：“为我们自己家能够更有钱而读书！”魏校长又问第二个学生，回答是：“为了明白事情的道理而读书。”第三个被问的学生是一个老板的儿子，他很认真地回答说：“我是为我爸爸而读书的。”同学们听了哄堂大笑。校长对这些回答都不满意，摇了摇头来到周恩来面前，问道：“你为什么而读书？”',
          '周恩来站起身来，大家都看着他，等待他的回答。周恩来郑重地回答：“为了中华民族的崛起而读书！”',
          '魏校长没有想到竟然有这样优秀的学生，他非常高兴。他让周恩来坐下，然后对大家说：“有理想的人，应该像周恩来一样！”他号召有理想的青年都要向周恩来学习。',
        ],
        questions: [
          {
            number: 83,
            prompt: '修身课主要讲什么？',
            options: {
              A: '怎样立志',
              B: '怎样学知识',
              C: '怎样把握命运',
              D: '怎样读书',
            },
            answer: 'A',
            explanationVi: 'Bài tu dưỡng giảng cách xác lập lý tưởng cho bản thân.',
          },
          {
            number: 84,
            prompt: '校长为什么对前三位同学的回答都不满意？',
            options: {
              A: '都回答错了',
              B: '都没有理解问题',
              C: '都回答得片面',
              D: '都没有远大志向',
            },
            answer: 'D',
            explanationVi: 'Ba câu trả lời đầu đều thiếu hoài bão lớn mà thầy muốn khơi dậy.',
          },
          {
            number: 85,
            prompt: '周恩来的回答说明他：',
            options: {
              A: '立志于中国的强大',
              B: '没有远大志向',
              C: '很有号召力',
              D: '很有意志力',
            },
            answer: 'A',
            explanationVi: 'Chu Ân Lai nói học vì sự trỗi dậy của dân tộc Trung Hoa.',
          },
          {
            number: 86,
            prompt: '校长在修身课上想让年轻的学生们：',
            options: {
              A: '好好读书',
              B: '好好工作',
              C: '树立远大志向',
              D: '成为优秀学生',
            },
            answer: 'C',
            explanationVi: 'Thầy lấy Chu Ân Lai làm gương để khuyến khích học sinh nuôi chí lớn.',
          },
        ],
      },
      {
        id: 'hsk5-m04-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '因为感恩才会有这个多彩的社会，因为感恩才会有真心的友情，因为感恩才会有美丽的爱情故事，因为感恩才让我们懂得生命的真谛。',
          '从婴儿一出生到哺育他长大成人，父母们花去了多少心血与汗水，编织了多少个日日夜夜的梦；从上小学到初中，乃至大学，又有多少老师为他[[u]]呕心沥血[[/u]]，默默奉献着光和热，奉献着自己的一点力量，来培养他长大成人。',
          '感恩是发自内心的。俗话说：“滴水之恩，当涌泉相报。”更何况父母、老师、亲友为你付出的不仅仅是“一滴水”，而是一片汪洋大海。你是否在父母劳累后递上一杯暖茶，在他们生日时递上一张卡片，在他们失落时送上一番问候与安慰？他们往往为我们倾注了大量心血和精力，而我们又何时记得他们的生日，体会他们的劳累？又是否察觉到他们那一根根的白发、渐渐弯曲的脊背？感恩需要你用心去体会，去报答。',
        ],
        questions: [
          {
            number: 87,
            prompt: '根据上文，下列哪项不是因为感恩存在的？',
            options: {
              A: '多彩的社会',
              B: '真心的友情',
              C: '鲜活的生命',
              D: '美丽的爱情',
            },
            answer: 'C',
            explanationVi: 'Sự sống tươi mới nằm ngoài những điều đoạn đầu quy cho lòng biết ơn.',
          },
          {
            number: 88,
            prompt: '上文第二段画线词语“呕心沥血”的意思是：',
            options: {
              A: '把鲜血奉献了出来',
              B: '把心脏呕了出来',
              C: '形容人非常勤劳',
              D: '形容人费尽心思',
            },
            answer: 'D',
            explanationVi: 'Thành ngữ diễn tả việc dốc hết tâm trí và công sức.',
          },
          {
            number: 89,
            prompt: '根据上文，下列说法正确的是：',
            options: {
              A: '感恩是强制性的',
              B: '父母的恩情像一滴水',
              C: '应在父母劳累时送一杯茶',
              D: '应在父母失落时递一张卡片',
            },
            answer: 'C',
            explanationVi: 'Bài gợi ý mang tách trà ấm đến khi cha mẹ mệt.',
          },
          {
            number: 90,
            prompt: '感恩需要什么？',
            options: {
              A: '用心体会',
              B: '呕心沥血',
              C: '奉献力量',
              D: '长大成人',
            },
            answer: 'A',
            explanationVi: 'Câu kết khuyên dùng cả tấm lòng để cảm nhận và đền đáp ân tình.',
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
        words: ['包', '车里', '我', '把', '忘在', '了'],
        acceptedAnswers: ['我把包忘在车里了。'],
        explanationVi: 'Dùng “把包” để đưa chiếc túi lên trước động từ. “忘在” dẫn nơi bỏ quên là “车里”.',
      },
      {
        number: 92,
        words: ['取得了', '我们班', '好成绩', '第一名', '的'],
        acceptedAnswers: ['我们班取得了第一名的好成绩。'],
        explanationVi:
          '“我们班” là chủ ngữ của “取得了”. Đặt “第一名的” trước “好成绩” để nêu thành tích cụ thể của lớp.',
      },
      {
        number: 93,
        words: ['学完', '三个月', '这本书', '需要', '左右'],
        acceptedAnswers: ['学完这本书需要三个月左右。'],
        explanationVi:
          'Cụm “学完这本书” làm chủ ngữ. Sau “需要” là thời lượng “三个月”, thêm “左右” ngay sau để chỉ khoảng ba tháng.',
      },
      {
        number: 94,
        words: ['请', '为我', '毕业', '您', '论文', '指导'],
        acceptedAnswers: ['请您为我指导毕业论文。'],
        explanationVi:
          '“请您” mở đầu lời nhờ lịch sự. “为我” đứng trước “指导”, còn “毕业论文” là cụm danh từ chỉ luận văn tốt nghiệp.',
      },
      {
        number: 95,
        words: ['澡', '洗', '睡觉', '我', '了', '完', '就'],
        acceptedAnswers: [
          '我洗完澡就睡觉了。',
          '我洗完了澡就睡觉。',
          '洗完澡我就睡觉了。',
          '洗完了澡我就睡觉。',
        ],
        explanationVi:
          '“洗澡” là động từ ly hợp nên “完” chen giữa “洗” và “澡”. “就” nối sang hành động đi ngủ ngay sau đó.',
      },
      {
        number: 96,
        words: ['出奇', '冷', '冬天', '地', '今年'],
        acceptedAnswers: ['今年冬天出奇地冷。'],
        explanationVi:
          '“今年冬天” nêu thời điểm. “出奇地” làm trạng ngữ đứng trước tính từ “冷”, diễn tả cái lạnh khác thường.',
      },
      {
        number: 97,
        words: ['是', '打', '爸爸', '电话', '不', '的', '来'],
        acceptedAnswers: ['电话不是爸爸打来的。', '不是爸爸打来的电话。'],
        explanationVi:
          '“不是……的” phủ định thông tin được nhấn mạnh. “打来” diễn tả gọi điện tới, còn “爸爸” là người gọi được nhắc đến.',
      },
      {
        number: 98,
        words: ['摆着', '书架上', '精致的', '一对', '花瓶'],
        acceptedAnswers: ['书架上摆着一对精致的花瓶。', '精致的书架上摆着一对花瓶。'],
        explanationVi:
          'Câu tồn hiện đặt “书架上” lên đầu, theo sau là “摆着”. Cụm “一对精致的花瓶” nêu số lượng, đặc điểm và đồ vật.',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。',
      keywords: ['奖金', '建筑', '围绕', '完美', '摄影'],
      sampleEssay:
        '拿到公司发的奖金后，我陪孩子们参观了一次故宫。参观者中有很多外国人，他们都对故宫很感兴趣，觉得这里的建筑太完美了。他们不但在这儿摄影留念，还围绕在导游身边不停地询问。',
      sampleTranslationVi:
        'Sau khi nhận tiền thưởng của công ty, tôi đưa các con đi thăm Cố Cung. Trong đoàn khách có nhiều người nước ngoài. Họ rất thích Cố Cung và thấy kiến trúc nơi đây thật hoàn mỹ. Họ vừa chụp ảnh lưu niệm vừa vây quanh hướng dẫn viên hỏi không ngớt.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m04-q100.webp',
      imageAlt: 'Hộp quà thắt nơ đặt giữa những bông hoa.',
      sceneHintVi: 'Hãy hình dung người nhận, dịp tặng quà và lý do món quà này phù hợp với họ.',
      sampleEssay:
        '过节的时候，我们常常要考虑给亲戚朋友送礼物。中国人喜欢送礼物，但不同的年龄送的礼物也有不同。给老年人，一般送烟、酒和保健品；给年轻人的礼物就比较自由，送鲜花、工艺品等都可以。',
      sampleTranslationVi:
        'Mỗi dịp lễ, chúng ta thường cân nhắc xem nên tặng gì cho người thân, bạn bè. Người Trung Quốc thích tặng quà và chọn quà tùy theo độ tuổi. Với người cao tuổi, người ta thường tặng thuốc lá, rượu và sản phẩm bồi bổ sức khỏe. Với người trẻ thì có thể tùy ý hơn, tặng hoa tươi hay đồ thủ công mỹ nghệ đều được.',
    },
  },
};
