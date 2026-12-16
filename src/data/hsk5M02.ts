import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M02_EXAM: Hsk5Exam = {
  id: 'hsk5-m02',
  code: 'HSK5-M02',
  title: 'Đề thi thử HSK 5 · Mô phỏng 2 (HSK5-M02)',
  subtitle:
    'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 2',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m02.mp3',
  pdfDriveUrl: '',
  mp3DriveUrl: '',
  sectionDurationsSec: {
    // Băng gốc vẫn đang đọc câu 44 ở phút 30 và kết thúc sau câu 45 ở 30:48.
    listening: 30 * 60 + 48,
    reading: 45 * 60,
    writing: 40 * 60,
  },
  listening: {
    totalQuestions: 45,
    groups: [
      {
        id: 'hsk5-m02-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '男的想吃香辣鸡块',
              B: '女的想吃鱼香肉丝',
              C: '对话发生在饭店',
              D: '京酱肉丝没有了',
            },
            answer: 'C',
            transcript: ['男：小姐，对不起，您点的香辣鸡块今天没有了。', '女：那你帮我换一个京酱肉丝吧。'],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi:
              'Người nam báo “您点的香辣鸡块今天没有了”, món khách gọi hôm nay đã hết. Người nữ nhờ đổi sang 京酱肉丝. Việc gọi và đổi món cho thấy họ đang ở nhà hàng.',
          },
          {
            number: 2,
            part: 1,
            options: { A: '饭店', B: '商店', C: '医院', D: '银行' },
            answer: 'D',
            transcript: [
              '男：您好！请问您需要什么服务？',
              '女：您好！我想把这张卡里的钱取出来，然后换成韩元。',
            ],
            questionPrompt: '问：对话最可能发生在什么地方？',
            explanationVi:
              'Người nữ muốn “把这张卡里的钱取出来，然后换成韩元”, rút tiền trong thẻ rồi đổi sang won Hàn Quốc. Cả hai đều là dịch vụ của ngân hàng.',
          },
          {
            number: 3,
            part: 1,
            options: { A: '四千块钱', B: '四千多块', C: '三千多块', D: '两千块钱' },
            answer: 'C',
            transcript: [
              '男：你的笔记本电脑多少钱？我正好也想买一台。',
              '女：不到四千块钱，不过还有更便宜的，现在两千块钱就能买一台。',
            ],
            questionPrompt: '问：女的的笔记本电脑多少钱？',
            explanationVi:
              'Khi được hỏi giá máy của mình, cô ấy đáp “不到四千块钱”, chưa đến 4.000 tệ. Theo các lựa chọn, đó là hơn 3.000 tệ. Mức 2.000 tệ là giá một máy khác rẻ hơn.',
          },
          {
            number: 4,
            part: 1,
            options: { A: '吃饭', B: '睡觉', C: '逛街', D: '休息' },
            answer: 'C',
            transcript: [
              '男：周末准备干什么？还是在家睡觉吗？',
              '女：本来想和朋友一起吃饭，但他想在家休息，我可能会去逛逛街吧。',
            ],
            questionPrompt: '问：女的周末可能干什么？',
            explanationVi:
              'Kế hoạch ăn cùng bạn thay đổi vì người bạn muốn nghỉ ở nhà. Cô ấy nói “我可能会去逛逛街吧”, có lẽ sẽ đi dạo phố.',
          },
          {
            number: 5,
            part: 1,
            options: { A: '买到了', B: '没买到', C: '不买了', D: '没去买' },
            answer: 'B',
            transcript: [
              '男：回家的火车票买到了吗？',
              '女：我早上六点钟就去排队了，可还是没买到。没办法，只好买了汽车票。',
            ],
            questionPrompt: '问：女的买到火车票了吗？',
            explanationVi:
              'Dù xếp hàng từ sáu giờ sáng, cô ấy vẫn nói “可还是没买到”, nghĩa là vẫn không mua được vé tàu. Cuối cùng cô ấy đành mua “汽车票”, tức vé xe khách.',
          },
          {
            number: 6,
            part: 1,
            options: { A: '生气', B: '高兴', C: '伤心', D: '害怕' },
            answer: 'A',
            transcript: [
              '男：家里的纯净水快没有了，你打电话要一桶吧。',
              '女：没看我正在做饭吗？家里什么事情都得我操心！',
            ],
            questionPrompt: '问：女的是什么态度？',
            explanationVi:
              'Câu trách “家里什么事情都得我操心！” cho thấy cô ấy bực vì đang nấu ăn mà vẫn phải lo mọi việc trong nhà.',
          },
          {
            number: 7,
            part: 1,
            options: { A: '电源坏了', B: '没出问题', C: '不好用了', D: '插头坏了' },
            answer: 'B',
            transcript: ['男：打印机怎么又不好用了？', '女：不是昨天刚修的吗？看，你电源没插能好用吗？'],
            questionPrompt: '问：打印机怎么了？',
            explanationVi:
              'Câu hỏi ngược “你电源没插能好用吗？” cho biết người dùng chưa cắm điện. Máy in vừa sửa vẫn bình thường, chỉ cần cắm điện.',
          },
          {
            number: 8,
            part: 1,
            options: { A: '水果', B: '鲜花', C: '水果和鲜花', D: '水果或鲜花' },
            answer: 'A',
            transcript: [
              '男：小王病了，咱们一会儿去看看他吧。你说是买水果还是买鲜花呀？',
              '女：我觉得水果比鲜花好。他现在正是需要营养的时候。',
            ],
            questionPrompt: '问：女的想买什么？',
            explanationVi:
              'Người nữ nói “我觉得水果比鲜花好” vì người bệnh đang cần dinh dưỡng. Cô ấy muốn mua trái cây.',
          },
          {
            number: 9,
            part: 1,
            options: { A: '头疼', B: '一直迷迷糊糊', C: '咖啡喝多了', D: '看了一晚上电影' },
            answer: 'D',
            transcript: [
              '男：昨天看了一晚上电影，今天一直迷迷糊糊的，到现在头还疼呢。',
              '女：你怎么总熬夜呢？这样对身体不好。一会儿喝杯咖啡吧。',
            ],
            questionPrompt: '问：男的昨天怎么了？',
            explanationVi:
              'Câu hỏi nhấn vào “昨天”. Anh ấy kể “昨天看了一晚上电影”, hôm qua xem phim cả tối. Đau đầu và lơ mơ là tình trạng hôm nay.',
          },
          {
            number: 10,
            part: 1,
            options: { A: '5点', B: '10点', C: '3点', D: '13点' },
            answer: 'B',
            transcript: [
              '男：我想买一张明天10点去北京的火车票。',
              '女：不好意思，10点的已经没有了，现在只有下午3点和5点的。',
            ],
            questionPrompt: '问：男的想买几点的车票？',
            explanationVi:
              'Anh ấy muốn mua vé “明天10点去北京”, đi Bắc Kinh lúc 10 giờ ngày mai. Ba giờ và năm giờ chiều là hai chuyến còn vé mà nhân viên đề xuất.',
          },
          {
            number: 11,
            part: 1,
            options: { A: '养了一只猫', B: '养了一只电子宠物', C: '养了很多小宠物', D: '养了几只猫' },
            answer: 'B',
            transcript: ['女：听说你最近养了只猫？', '男：哪儿呀，我是在网上养了个电子宠物猫。'],
            questionPrompt: '问：关于男的，可以知道什么？',
            explanationVi:
              'Anh ấy đính chính “我是在网上养了个电子宠物猫”. Đó là một con mèo ảo nuôi trên mạng, nên chọn phương án thú cưng điện tử.',
          },
          {
            number: 12,
            part: 1,
            options: { A: '6块', B: '7块', C: '5块', D: '8块' },
            answer: 'B',
            transcript: [
              '女：您好！我想把这些书邮到上海。',
              '男：好的。每公斤1块钱，您的书是5公斤，还有两块钱的包装费。',
            ],
            questionPrompt: '问：女的一共需要花多少钱？',
            explanationVi:
              'Cước gửi “每公斤1块钱” cho 5 kg sách là 5 tệ. Cộng “两块钱的包装费”, phí đóng gói 2 tệ, tổng cộng là 7 tệ.',
          },
          {
            number: 13,
            part: 1,
            options: { A: '红烧肉的味道', B: '减肥茶的作用', C: '现在人的矛盾行为', D: '现在人的口福' },
            answer: 'C',
            transcript: [
              '女：现在的人啊，一边吃着红烧肉，一边喝着减肥茶，有什么用？',
              '男：呵呵，舍不得口福呗。',
            ],
            questionPrompt: '问：他们在谈论什么？',
            explanationVi:
              'Cấu trúc “一边……一边……” cho thấy người ta vừa ăn thịt kho vừa uống trà giảm cân. Người nữ hỏi làm vậy có ích gì, vì hai hành động này mâu thuẫn với nhau.',
          },
          {
            number: 14,
            part: 1,
            options: {
              A: '在公司的时间太长',
              B: '公司的待遇不太好',
              C: '跟同事的关系不好',
              D: '公司发展空间不够',
            },
            answer: 'D',
            transcript: [
              '男：小刘，你真的决定要走了？',
              '女：是的，虽然公司给我的待遇很好，同事们对我也很好，但我还是希望能有更大的发展空间。',
            ],
            questionPrompt: '问：女的为什么要离开公司？',
            explanationVi:
              'Cô ấy khen chế độ đãi ngộ và đồng nghiệp, rồi nói “但我还是希望能有更大的发展空间”. Cô ấy rời công ty vì muốn có nhiều cơ hội phát triển hơn.',
          },
          {
            number: 15,
            part: 1,
            options: { A: '小王的公司', B: '小王的女朋友', C: '给小王买眼镜', D: '给小王介绍女朋友' },
            answer: 'D',
            transcript: [
              '男：你们公司有没有合适的小姑娘？给小王介绍一个。',
              '女：小王？他眼光那么高，我怕他看不上人家啊。',
            ],
            questionPrompt: '问：他们在谈论什么？',
            explanationVi:
              'Người nam hỏi công ty có cô gái nào phù hợp để “给小王介绍一个”. Câu trả lời về tiêu chuẩn chọn bạn gái của Tiểu Vương xác nhận họ đang bàn chuyện mai mối.',
          },
          {
            number: 16,
            part: 1,
            options: { A: '丈夫和妻子', B: '儿子和妈妈', C: '哥哥和妹妹', D: '爸爸和女儿' },
            answer: 'A',
            transcript: [
              '男：自从你生了孩子，我在家里的地位一落千丈啊。',
              '女：瞧你说的，还跟你自己的亲女儿比。',
            ],
            questionPrompt: '问：他们是什么关系？',
            explanationVi:
              'Anh ấy nói “自从你生了孩子”, còn cô ấy nhắc anh đang so bì với “你自己的亲女儿”, con gái ruột của anh. Hai người là vợ chồng.',
          },
          {
            number: 17,
            part: 1,
            options: { A: '把文件及时送来', B: '帮男的组织开会', C: '和男的一起开会', D: '代替男的开会' },
            answer: 'A',
            transcript: [
              '男：谢谢你，要不是你及时把文件给我送来，今天的会议我都不知道怎么开了。',
              '女：一点儿小事，不用客气。',
            ],
            questionPrompt: '问：男的为什么感谢女的？',
            explanationVi:
              '“要不是你及时把文件给我送来” nghĩa là nếu cô không kịp mang tài liệu đến thì anh ấy chẳng biết họp thế nào. Anh cảm ơn cô vì đã chuyển tài liệu đúng lúc.',
          },
          {
            number: 18,
            part: 1,
            options: { A: '女的要结婚了', B: '男的要结婚了', C: '女的要喝酒', D: '男的要喝酒' },
            answer: 'B',
            transcript: ['女：你到底打算什么时候请我们喝喜酒啊？', '男：快了，快了，今年肯定能喝上。'],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi:
              '“喝喜酒” là đi ăn cưới. Khi được hỏi bao giờ mời mọi người dự cưới, anh ấy đáp “快了” và hẹn ngay trong năm nay, cho thấy anh sắp kết hôn.',
          },
          {
            number: 19,
            part: 1,
            options: { A: '医生', B: '厨师', C: '教师', D: '警察' },
            answer: 'C',
            transcript: ['女：老李，周末干什么了？', '男：老样子，白天给学生批改作业，晚上还备课。'],
            questionPrompt: '问：男的最可能是干什么的？',
            explanationVi:
              'Ban ngày anh ấy “给学生批改作业”, chấm bài cho học sinh, buổi tối lại “备课”, soạn bài. Đây là công việc của giáo viên.',
          },
          {
            number: 20,
            part: 1,
            options: { A: '买手套', B: '点菜', C: '问路', D: '借钱' },
            answer: 'D',
            transcript: ['男：最近手头有点儿紧，你能帮我一下吗？', '女：我也没有多少了，要不你问问别人？'],
            questionPrompt: '问：男的想做什么？',
            explanationVi:
              '“手头有点儿紧” nghĩa là đang túng tiền. Anh ấy nhờ giúp, cô ấy đáp mình cũng chẳng còn bao nhiêu và bảo hỏi người khác. Anh ấy muốn vay tiền.',
          },
        ],
      },
      {
        id: 'hsk5-m02-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: {
              A: '女的想找男的吃饭',
              B: '男的想吃成胖子',
              C: '男的后悔没努力学习',
              D: '女的认为男的太胖了',
            },
            answer: 'C',
            transcript: [
              '女：别学了，快去休息吧！学习得慢慢来，可不能一口吃个胖子啊！',
              '男：不行，后天就要考试了，我已经答应妈妈这次一定考好。',
              '女：那你平时就不应该天天逃课、上网，应该上课认真听讲、按时完成老师的作业。',
              '男：说的就是啊。这可真是“早知现在，何必当初”啊！',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              'Cô gái nhắc việc anh thường trốn học, lên mạng. Anh thừa nhận “早知现在，何必当初”, biết thế này thì trước kia đã không làm thế, thể hiện sự hối hận vì đã không chăm học.',
          },
          {
            number: 22,
            part: 2,
            options: { A: '去逛街了', B: '看电影了', C: '在家待着', D: '去银行了' },
            answer: 'A',
            transcript: [
              '男：今天是周末，在家待着真是浪费时间，不如我们出去看电影吧！',
              '女：不去。最近没什么有意思的电影，要是看电影的话还不如去逛街呢！',
              '男：啊？又是逛街啊！上周咱们不是刚买了三件衣服吗？花了好几千呢！',
              '女：亲爱的，你不希望我穿得漂亮点儿吗？',
              '男：真拿你没办法。',
            ],
            questionPrompt: '问：上周末他们做什么了？',
            explanationVi:
              'Câu “又是逛街啊！” cùng lời nhắc “上周咱们不是刚买了三件衣服吗？” cho biết cuối tuần trước họ đã đi mua sắm. Xem phim là đề xuất cho hôm nay.',
          },
          {
            number: 23,
            part: 2,
            options: {
              A: '男的做饭非常好吃',
              B: '女的觉得做饭太辛苦',
              C: '男的的朋友经常到他家',
              D: '男的不打算准备饭菜',
            },
            answer: 'A',
            transcript: [
              '女：下周你朋友来家里吃饭，我们得准备得丰盛一些，到时你做几个拿手菜吧。',
              '男：他们都是我铁哥们儿，吃什么没关系，最重要的是大家又能聚在一块了。',
              '女：那咱们也得把鱼呀、肉呀、青菜呀什么的都准备全了，面子上也得过得去吧。',
              '男：那你就辛苦点儿吧，他们也是好不容易才来咱家一次。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              'Cô ấy nhờ anh “做几个拿手菜”, làm vài món sở trường để đãi bạn. Điều đó cho thấy anh nấu ăn ngon. Bạn anh hiếm khi đến nên họ mới muốn chuẩn bị chu đáo.',
          },
          {
            number: 24,
            part: 2,
            options: { A: '明天上班之后', B: '今天下班之前', C: '今天五点半', D: '下周四晚上' },
            answer: 'B',
            transcript: [
              '女：小王，这份报告什么时候交给张经理？是不是下星期五开会的时候用啊？',
              '男：对。张经理说最好今天晚上下班之前交给他。',
              '女：可现在都五点半了。李经理让我明天去和客户谈生意，恐怕得谈一天呢！',
              '男：这可怎么办啊？你知道吗？张经理明天上午出差，要下周四晚上才回来呢。',
            ],
            questionPrompt: '问：报告应该什么时候交给张经理？',
            explanationVi:
              'Yêu cầu của quản lý Trương là “最好今天晚上下班之前交给他”, tốt nhất nộp trước khi tan làm hôm nay. Năm giờ rưỡi là giờ hiện tại, còn thứ Năm tuần sau là ngày ông về.',
          },
          {
            number: 25,
            part: 2,
            options: { A: '男的不能按时回家', B: '孩子不喜欢喝酒', C: '女的想要孩子', D: '他们刚结婚' },
            answer: 'C',
            transcript: [
              '女：你下班以后又没按时回家，是不是又出去喝酒了？',
              '男：结婚以后你就总限制我喝酒，喝点儿酒又能怎么样啊？',
              '女：我不是不让你喝，你看，我们想要孩子，像你这么喝，能生出个健康孩子吗？',
              '男：你总拿孩子威胁我！好了，以后我不喝了。',
            ],
            questionPrompt: '问：女的为什么不让男的喝酒？',
            explanationVi:
              'Người nữ giải thích “我们想要孩子” rồi lo uống như vậy khó sinh con khỏe mạnh. Mong có con là lý do cô muốn chồng hạn chế rượu.',
          },
          {
            number: 26,
            part: 2,
            options: {
              A: '男的打算收拾房间',
              B: '男的一直在看球赛',
              C: '女的想请钟点工',
              D: '女的不想吃饭了',
            },
            answer: 'B',
            transcript: [
              '女：你就不能帮我收拾收拾房间吗？刚收拾好的房间又弄乱了。',
              '男：我这不是在看足球比赛吗？比赛快结束了，现在可是关键时刻。',
              '女：你今天一整天都在看足球。饭也不做，衣服也不洗。',
              '男：要不咱们请个钟点工吧。',
              '女：行啊，那咱俩也用不着吃饭了。',
            ],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi:
              'Cô ấy trách “你今天一整天都在看足球”, anh đã xem bóng đá suốt ngày mà chẳng nấu cơm hay giặt đồ. Chính anh mới là người đề nghị thuê người giúp việc theo giờ.',
          },
          {
            number: 27,
            part: 2,
            options: { A: '男的不关心儿子', B: '儿子不能说话', C: '儿子不懂说话技巧', D: '儿子不听话' },
            answer: 'C',
            transcript: [
              '女：你看看咱儿子，都那么大的人了，还不会说话，真让我操心！',
              '男：这有什么呀！等再过几年他再长大点儿不就好了嘛。放心吧！',
              '女：他呀，就像你，嘴笨、性格直，有什么就说什么，也不考虑别人的感受。',
              '男：这就叫真实，你懂什么？就知道操没用的心。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              'Cậu con trai “嘴笨、性格直”, nghĩ gì nói nấy và không cân nhắc cảm nhận của người khác. “不会说话” ở đây nghĩa là nói năng thiếu khéo léo.',
          },
          {
            number: 28,
            part: 2,
            options: { A: '跳舞', B: '打鼓', C: '唱歌', D: '不清楚' },
            answer: 'D',
            transcript: [
              '女：您还是别让我上台表演节目了，我一上台就紧张，怕演砸了。',
              '男：别紧张，我们都知道你能唱能跳，还会很多乐器，大家都相信你。',
              '女：可我已经很多年没表演节目了，心里直打鼓。您还是找别人吧。',
              '男：没关系，你觉得哪个拿手就表演哪个。',
            ],
            questionPrompt: '问：女的要表演什么节目？',
            explanationVi:
              'Cô ấy biết hát, nhảy và chơi nhạc cụ, nhưng người nam chỉ bảo “你觉得哪个拿手就表演哪个”, giỏi gì thì diễn nấy. Họ chưa chốt tiết mục. “心里直打鼓” diễn tả sự hồi hộp.',
          },
          {
            number: 29,
            part: 2,
            options: {
              A: '李明去商场买礼物',
              B: '李明前些天生病了',
              C: '男的想追求女的',
              D: '女的不喜欢李明',
            },
            answer: 'D',
            transcript: [
              '男：昨天我在商场看见你和李明了。他是不是在给你选礼物啊？',
              '女：我们是去商场作产品调查。我们俩呀，谁对谁都没有感觉。',
              '男：别这么说，我觉得李明挺关心你的，上次你生病他多紧张啊。',
              '女：那倒也是。别说他了，我对他没兴趣。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              'Người nữ nói thẳng về Lý Minh “我对他没兴趣”, cô không có tình cảm với anh ấy. Hai người đến trung tâm thương mại để khảo sát sản phẩm.',
          },
          {
            number: 30,
            part: 2,
            options: {
              A: '男的昨天晚上不想陪客户',
              B: '男的昨天玩儿得特别高兴',
              C: '客户唱歌非常好听',
              D: '男的要给女的买花',
            },
            answer: 'A',
            transcript: [
              '女：昨天晚上陪客户唱卡拉OK，特别高兴吧？你们都是年轻人，一定玩儿得很开心。',
              '男：别提了，昨天是我女朋友的生日，我没能为她庆祝生日，现在她都不接我的电话了。',
              '女：没关系，明天买束花送给她不就行了？可别因为这件事头疼，影响工作。',
              '男：我的头不疼，手可是真疼啊！为了让客户高兴，我使劲儿鼓掌，可是他歌唱得实在不怎么样。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              'Tối qua anh ấy phải tiếp khách nên lỡ sinh nhật bạn gái. Câu “别提了” và lời than phải vỗ tay dù khách hát không hay cho thấy anh chẳng muốn đi tiếp khách.',
          },
        ],
      },
      {
        id: 'hsk5-m02-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '唐山大地震，是1976年7月28日发生在中国河北省唐山市的7.8级大地震。地震造成24万多人死亡。电影《唐山大地震》2010年由冯小刚导演，根据小说《余震》改编，描述了地震中一位母亲只能选择救双胞胎姐弟之一的故事。母亲最终选择了救弟弟，但姐姐却奇迹般地活了下来，后来被解放军收养。32年后一家人意外重逢，心中的裂痕等待他们去修补。电影再一次勾起了人们对那一段惨痛灾难的回忆。',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: { A: '1976年', B: '1986年', C: '2009年', D: '2010年' },
            answer: 'A',
            questionPrompt: '31. 中国河北省唐山市大地震发生在哪一年？',
            explanationVi:
              'Câu đầu xác định trận động đất xảy ra ngày “1976年7月28日”, tức năm 1976. Năm 2010 là thời điểm làm phim.',
          },
          {
            number: 32,
            part: 2,
            options: { A: '张艺谋', B: '陈铭章', C: '冯小刚', D: '陈凯歌' },
            answer: 'C',
            questionPrompt: '32. 电影《唐山大地震》的导演是谁？',
            explanationVi:
              'Cụm “由冯小刚导演” cho biết người đạo diễn phim 《唐山大地震》 là Phùng Tiểu Cương.',
          },
          {
            number: 33,
            part: 2,
            options: { A: '姐姐', B: '弟弟', C: '双胞胎', D: '解放军' },
            answer: 'B',
            questionPrompt: '33. 电影《唐山大地震》中的母亲最终选择了救谁？',
            explanationVi:
              'Đoạn nghe nói rõ “母亲最终选择了救弟弟”, người mẹ quyết định cứu em trai. Người chị sống sót một cách kỳ diệu sau đó.',
          },
        ],
      },
      {
        id: 'hsk5-m02-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '父母对子女的意愿，必然会反映在家庭教育的内容上。父母是家庭教育中的老师，但是由于家庭教育是和家庭日常生活紧密结合在一起的，大多数的家长也就不可能制订一套详细的教育计划，只能根据孩子的不同年龄阶段，有针对性地安排教育的重点。社会因素、家长本身的文化修养、道德水平、个人经历和社会生活经验等，对家庭教育的内容也有很大影响。',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: { A: '父亲', B: '母亲', C: '父母', D: '子女' },
            answer: 'C',
            questionPrompt: '34. 谁是家庭教育中的老师？',
            explanationVi:
              '“父母是家庭教育中的老师” xác định cả cha và mẹ đều là người thầy trong giáo dục gia đình.',
          },
          {
            number: 35,
            part: 2,
            options: { A: '孩子的年龄', B: '日常生活经验', C: '家长的想法', D: '孩子的意愿' },
            answer: 'A',
            questionPrompt: '35. 家长根据什么制订家庭教育的重点？',
            explanationVi:
              'Cụm “根据孩子的不同年龄阶段” cho biết cha mẹ căn cứ vào từng giai đoạn tuổi của con để chọn trọng tâm giáo dục phù hợp.',
          },
          {
            number: 36,
            part: 2,
            options: { A: '子女意愿', B: '社会因素', C: '个人经历', D: '道德水平' },
            answer: 'A',
            questionPrompt: '36. 下列哪项不会对家庭教育的内容产生影响？',
            explanationVi:
              'Đề hỏi yếu tố không được nêu là có ảnh hưởng. Bài nhắc đến xã hội, trải nghiệm và đạo đức của cha mẹ. “父母对子女的意愿” là mong muốn của cha mẹ đối với con, khác với “子女意愿”, mong muốn của con.',
          },
        ],
      },
      {
        id: 'hsk5-m02-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '夜深了，爸爸妈妈都睡着了。看着爸妈熟睡的样子，我心里感到很舒服，但是又有那么一点点难过。因为爸爸妈妈对我抱有很大的期望，而我却对他们说了一个谎。这个谎言让我变得很难过，因为一个谎言需要更多其他的谎言去遮盖，我自己也知道谎言终有被拆穿的那一天，但这次我说谎，还不是为了能让爸妈的家庭争吵可以停止吗？',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: {
              A: '对爸爸妈妈说谎了',
              B: '我的谎言会被发现',
              C: '没有实现父母的梦想',
              D: '爸爸妈妈总是批评我',
            },
            answer: 'A',
            questionPrompt: '37. 上文中的“我”为什么会难过？',
            explanationVi:
              'Người kể thú nhận “我却对他们说了一个谎” rồi nói chính lời nói dối ấy khiến mình buồn. Việc nó có thể bị phát hiện chỉ là nỗi lo sau đó.',
          },
          {
            number: 38,
            part: 2,
            options: { A: '不清楚', B: '不让父母吵架', C: '说谎后心里舒服', D: '不想和父母争吵' },
            answer: 'B',
            questionPrompt: '38. 上文中的“我”说谎的原因是什么？',
            explanationVi:
              'Câu hỏi tu từ “还不是为了能让爸妈的家庭争吵可以停止吗？” cho thấy mục đích nói dối là để bố mẹ thôi cãi nhau.',
          },
          {
            number: 39,
            part: 2,
            options: { A: '傍晚', B: '早上', C: '中午', D: '深夜' },
            answer: 'D',
            questionPrompt: '39. 这段叙述最可能发生在什么时候？',
            explanationVi:
              'Ngay đầu đoạn có “夜深了，爸爸妈妈都睡着了”, đêm đã khuya, bố mẹ đều ngủ say. Thời điểm là đêm khuya.',
          },
        ],
      },
      {
        id: 'hsk5-m02-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '我的一个朋友家里非常贫困，父亲常年在外工作，母亲是个工人。朋友的生日到了，他怕母亲在这天会因为没有能力为孩子过一个美好的生日而感到伤心，所以那天他很晚才回家。原以为母亲已经睡了，谁知母亲仍在灯下等他回来。等儿子吃完长寿面，母亲拿出了送给他的生日礼物，是他早就想要的一套书。他经常透过书店的玻璃窗看这套书，没想到这一举动被母亲注意到了。他接过书，母亲有些不好意思地说：“新书太贵了，妈妈给你买了套旧的，不过什么都不缺，等以后有钱了，妈妈再给你买新的。”虽然是套旧书，但这是母亲省下两个月的早饭钱跑了很远的路为他买的。我的朋友捧着书，流下了眼泪。',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: { A: '很贫困', B: '很富有', C: '一般', D: '不清楚' },
            answer: 'A',
            questionPrompt: '40. 朋友家里的情况怎么样？',
            explanationVi:
              '“家里非常贫困” cho biết gia đình người bạn rất nghèo. Người mẹ phải dành dụm tiền ăn sáng hai tháng mới mua được bộ sách cũ.',
          },
          {
            number: 41,
            part: 2,
            options: { A: '和别人一起过生日', B: '怕母亲不给他过生日', C: '怕母亲伤心', D: '去书店看书了' },
            answer: 'C',
            questionPrompt: '41. 生日那天，朋友为什么很晚才回家？',
            explanationVi:
              'Anh về muộn vì sợ mẹ “感到伤心”, buồn khi không đủ khả năng tổ chức cho con một sinh nhật thật vui.',
          },
          {
            number: 42,
            part: 2,
            options: { A: '生气', B: '感动', C: '高兴', D: '难过' },
            answer: 'B',
            questionPrompt: '42. 朋友最后的心情怎么样？',
            explanationVi:
              'Mẹ đã dành dụm tiền ăn sáng suốt hai tháng và đi rất xa để mua bộ sách anh mong ước. Anh “捧着书，流下了眼泪”, nâng niu sách và rơi nước mắt vì cảm động trước tình thương của mẹ.',
          },
        ],
      },
      {
        id: 'hsk5-m02-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '美国研究人员在他们的研究中发现，人如果一段时间睡眠不足，身体就会出现衰老症状，严重者会患上心脏病等疾病。这是科学家们首次发现衰老与睡眠不足有关。长期以来，人们都认为睡眠只会影响脑部。但研究人员在研究中还发现，睡眠不足还会影响身体功能。他们选择了11位健康男性作为研究对象，在实验的第一个晚上让他们睡8个小时，此后的6个晚上每晚睡4个小时，最后7个晚上睡12个小时。研究后发现，他们的身体均出现了不同程度的衰老状况。看来如果想要更加年轻，除了要保持心情愉快和健康的饮食之外，多睡点儿觉也是有效的方法之一。',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: { A: '睡眠不足时', B: '脑部缺乏营养时', C: '得心脏病时', D: '任何时候' },
            answer: 'A',
            questionPrompt: '43. 根据上文，什么时候会出现衰老症状？',
            explanationVi:
              'Nghiên cứu phát hiện “一段时间睡眠不足” sẽ khiến cơ thể xuất hiện dấu hiệu lão hóa. Điều kiện được hỏi là thiếu ngủ kéo dài một thời gian.',
          },
          {
            number: 44,
            part: 2,
            options: { A: '男性', B: '女性', C: '儿童', D: '老人' },
            answer: 'A',
            questionPrompt: '44. 研究人员选择什么样的人作为研究对象？',
            explanationVi: 'Cụm “11位健康男性” cho biết nhóm được chọn nghiên cứu gồm 11 nam giới khỏe mạnh.',
          },
          {
            number: 45,
            part: 2,
            options: { A: '心情愉快', B: '健康饮食', C: '睡眠充足', D: '经常锻炼' },
            answer: 'D',
            questionPrompt: '45. 下列哪项使人更加年轻的方法文中没有提到？',
            explanationVi:
              'Bài nêu ba cách là “保持心情愉快”, giữ tâm trạng vui vẻ, “健康的饮食”, ăn uống lành mạnh, và “多睡点儿觉”, ngủ thêm. Tập thể dục thường xuyên là phương án duy nhất không được nhắc tới.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m02-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '当初，上帝在创造人类的时候，给每个人的身上都背了一个大袋子。其中一些人 __46__ 向上帝抱怨，说上帝不 __47__，为什么自己的袋子这么重，马上就要背不动了，而别人的袋子都比自己的轻很多。有一天，上帝叫这些人互相交换袋子。可是当他们互相交换了袋子以后， __48__ 觉得更重，觉得不如自己以前的袋子轻。',
        ],
        questions: [
          {
            number: 46,
            options: { A: '常常', B: '稍稍', C: '慢慢', D: '往常' },
            answer: 'A',
            explanationVi:
              'Cụm “其中一些人” chỉ một số người hay than phiền. “常常” diễn tả hành động lặp lại thường xuyên. “往常” chỉ thời gian trước đây, không diễn tả tần suất.',
          },
          {
            number: 47,
            options: { A: '平行', B: '平衡', C: '平淡', D: '公平' },
            answer: 'D',
            explanationVi:
              'Họ so túi nặng của mình với túi nhẹ của người khác rồi trách Thượng đế phân chia không công bằng. “不公平” diễn tả đúng lời trách này.',
          },
          {
            number: 48,
            options: { A: '反正', B: '反而', C: '而且', D: '反复' },
            answer: 'B',
            explanationVi:
              'Họ tưởng đổi túi sẽ nhẹ hơn, vậy mà lại thấy nặng hơn. “反而” nối kết quả thực tế với điều trái hẳn mong đợi.',
          },
        ],
      },
      {
        id: 'hsk5-m02-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '有一个人在农村看到了 __49__ 地，于是他找来两位好朋友帮忙看看怎么样。两位好朋友看了之后， __50__ 完全不一样。一位朋友对他说：“千万不能买那个地方，那里种的 __51__ 活不了的树，小河还那么窄，一步就能跨过去，那儿的野草还有一人多高！”而另一位朋友却说：“ __52__ 够你烧一辈子；你可以把小河挖成一个游泳池；从野草的面积大小来看，这是整个村子里最好的土地。”',
          '最后，这个人买下了那块土地，用了一年的时间，把那里建成了休闲农庄。',
        ],
        questions: [
          {
            number: 49,
            options: { A: '一块', B: '一张', C: '一份', D: '一个' },
            answer: 'A',
            explanationVi:
              'Lượng từ dùng cho một mảnh đất là “块”. Cụm “那块土地” ở cuối bài cũng xác nhận cách đếm “一块地”.',
          },
          {
            number: 50,
            options: { A: '原因', B: '理由', C: '意见', D: '思想' },
            answer: 'C',
            explanationVi:
              'Người thứ nhất khuyên đừng mua, người thứ hai lại khen mảnh đất. Hai người đưa ra hai ý kiến trái ngược, nên điền “意见”.',
          },
          {
            number: 51,
            options: { A: '全部', B: '所有', C: '全都', D: '全是' },
            answer: 'D',
            explanationVi:
              'Trong “那里种的全是活不了的树”, “那里种的” làm chủ ngữ, “是” nối chủ ngữ với danh từ “树”, còn “全” chỉ toàn bộ số cây. Chỉ “全是” có đủ hai thành phần này.',
          },
          {
            number: 52,
            options: { A: '那片土地上的柴禾', B: '那里的游泳池', C: '那片土地上的小动物', D: '那里的小河' },
            answer: 'A',
            explanationVi:
              'Vế sau nói “够你烧一辈子”, đủ để đốt cả đời. Người bạn thứ hai nhìn những cây không sống nổi và thấy nguồn củi “柴禾” trên mảnh đất.',
          },
        ],
      },
      {
        id: 'hsk5-m02-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '五岁的汉克和爸爸、妈妈、哥哥一起到森林干活， __53__ 下起雨来，可是他们只带了一块雨披。这时爸爸 __54__ 雨披给了妈妈，妈妈给了哥哥，哥哥又给了汉克。汉克问道：“为什么爸爸把雨披给了妈妈，妈妈给了哥哥，哥哥又给了我呢？”爸爸回答道：“因为爸爸比妈妈强大，妈妈比哥哥强大，哥哥又比你强大呀。我们都会 __55__ 比较弱小的人。”汉克左右看了看，将雨披撑开，挡在了一朵在风雨中飘摇的小花上面。',
          '真正的强者不一定是多有力或者多有钱， __56__。责任可以让我们将事情做完整，而爱可以让我们将事情做好。',
        ],
        questions: [
          {
            number: 53,
            options: { A: '突然', B: '马上', C: '立刻', D: '从而' },
            answer: 'A',
            explanationVi:
              'Cả nhà đi làm trong rừng, chỉ mang theo một tấm áo mưa thì trời đổ mưa bất ngờ. “突然” diễn tả sự việc xảy ra ngoài dự tính.',
          },
          {
            number: 54,
            options: { A: '要', B: '把', C: '被', D: '得' },
            answer: 'B',
            explanationVi:
              'Câu kể người bố đưa áo mưa cho mẹ. Trong mẫu “把 + vật + 给了 + người nhận”, “雨披” là vật được chuyển giao nên đứng ngay sau “把”.',
          },
          {
            number: 55,
            options: { A: '保护', B: '保存', C: '保持', D: '保险' },
            answer: 'A',
            explanationVi:
              'Bố giải thích vì sao người khỏe hơn nhường áo mưa cho người yếu hơn. “保护” là che chở, phù hợp với hành động của cả nhà và của cậu bé đối với bông hoa.',
          },
          {
            number: 56,
            options: { A: '还是多有力量', B: '而是他对别人多有帮助', C: '就是多有帮助', D: '可是多有保证' },
            answer: 'B',
            explanationVi:
              '“不一定是……而是……” chuyển từ sức lực và tiền bạc sang tiêu chí đánh giá người mạnh thật sự. Câu chuyện cho thấy tiêu chí ấy là giúp được bao nhiêu cho người khác.',
          },
        ],
      },
      {
        id: 'hsk5-m02-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '团队精神是指团队的成员为了团队的利益和目标而共同合作的意愿和作风。高绩效团队优势的根源 __57__ 成员个人能力的突出，而在于其成员 __58__ “合力”的强大，其中 __59__ 关键作用的就是团队精神。就好像 __60__，不是一个人球踢得好，这个球队就能胜利，而是需要大家一起努力、团结合作才能成功。',
        ],
        questions: [
          {
            number: 57,
            options: { A: '忽视', B: '不是', C: '不强调', D: '不在于' },
            answer: 'D',
            explanationVi:
              'Vế sau có “而在于”, nên vế trước cần “不在于” để tạo cặp “不在于……而在于……”. Lợi thế của đội nằm ở sức mạnh tập thể.',
          },
          {
            number: 58,
            options: { A: '整体', B: '全部', C: '共同', D: '一起' },
            answer: 'A',
            explanationVi:
              '“合力” là sức mạnh do các thành viên hợp lại. “整体” nhấn mạnh cả đội như một thể thống nhất, đối ứng với “个人能力” ở vế trước.',
          },
          {
            number: 59,
            options: { A: '具有', B: '具备', C: '起到', D: '拥有' },
            answer: 'C',
            explanationVi:
              '“起到……作用” là cụm cố định nghĩa là phát huy vai trò. Điền “起到” sẽ tạo thành “起到关键作用”, nghĩa là đóng vai trò then chốt.',
          },
          {
            number: 60,
            options: {
              A: '我们平时看足球比赛',
              B: '我们平时看篮球比赛',
              C: '我们平时看排球比赛',
              D: '我们平时看棒球比赛',
            },
            answer: 'A',
            explanationVi:
              'Chi tiết “球踢得好” dùng động từ “踢” là đá. Môn được lấy làm ví dụ vì thế là bóng đá, tương ứng với “看足球比赛”.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '一些专家分析，对于海南旅游快速升温的情况，海南省政府已经投入大量的人力财力，建设新型国际旅游岛。这使得全国各地的投资者都很活跃，开始积极筹划投资，从而促使当地旅游价格在春节期间出现了明显的上涨。',
        options: {
          A: '去海南旅游的温度一直在上升',
          B: '海南要建设一个海上小岛',
          C: '全国的投资者都去海南旅游',
          D: '春节期间海南旅游价格上涨',
        },
        answer: 'D',
        explanationVi:
          'Cuối đoạn nói giá du lịch tại Hải Nam “在春节期间出现了明显的上涨”, tăng rõ rệt vào dịp Tết. “升温” ở đầu đoạn diễn tả du lịch sôi động lên.',
      },
      {
        number: 62,
        passage:
          '近些年来，农村年货市场的销售异常火爆，尽管在农村购买年货的价格要比在超市贵一些，有的甚至要高出一倍。但是为了吃个新鲜，吃个健康，城里人还是愿意多付钱，到较为偏远的农村采购年货。',
        options: {
          A: '在农村购买年货比超市便宜很多',
          B: '在超市购买年货要比农村贵一倍',
          C: '在超市购买年货比农村更新鲜健康',
          D: '城里人愿意多付钱到农村购买年货',
        },
        answer: 'D',
        explanationVi:
          'Người thành phố muốn ăn đồ tươi và tốt cho sức khỏe nên “还是愿意多付钱”, vẫn sẵn lòng trả thêm để về nông thôn sắm Tết.',
      },
      {
        number: 63,
        passage:
          '市场上专门为胖人提供的宽松服装太少了，绝大多数商店出售的时装，大多只适合中等普通身材的消费者，而对于肥胖这一特殊群体却很少有人关注。其实，现代社会中的肥胖群体也是一个不小的数目，这部分市场的需求量还是很大的。',
        options: {
          A: '市场上买不到适合胖人的服装',
          B: '大多数商家不经营胖人服装',
          C: '特殊群体的服装价格很高',
          D: '特殊群体服装的需求量大于普通时装',
        },
        answer: 'B',
        explanationVi:
          'Phần lớn cửa hàng chỉ bán quần áo cho vóc dáng trung bình, rất ít nơi quan tâm đến người béo. “大多数” diễn đạt đúng mức độ này, còn “买不到” quá tuyệt đối.',
      },
      {
        number: 64,
        passage:
          '今年养生类的菜谱与去年相比增加了18%，这主要是与今年春节来得比较晚、消费者购买时间延长有关。而且今年保健类菜系也很丰富，很多人还因此把这类菜谱当做礼物送给亲朋好友。',
        options: {
          A: '各饭店菜谱的数量比去年增加了18%',
          B: '春节较晚导致消费者购买力降低',
          C: '今年保健类的菜系比较丰富',
          D: '亲朋好友都喜欢养生类菜谱',
        },
        answer: 'C',
        explanationVi:
          'Đoạn văn nói thẳng “今年保健类菜系也很丰富”, năm nay các món ăn tốt cho sức khỏe rất phong phú. Mức tăng 18% chỉ áp dụng cho sách công thức dưỡng sinh.',
      },
      {
        number: 65,
        passage:
          '这几年，来美容院的客人多了，但是美容院的价格却没有提高。这是因为现在美容院太多，竞争又激烈，而市民对价格的要求又太高。为了满足人们爱美的愿望，美容院不断推出低价促销手段，以便吸引客人，从而增加美容院的收入。',
        options: {
          A: '因为客人多了，美容院的价格也涨了',
          B: '美容院越来越多跟客人多了有关系',
          C: '市民对美容院的价格有很高的要求',
          D: '为了吸引客人，美容院的价格没有涨',
        },
        answer: 'D',
        explanationVi:
          'Dù lượng khách tăng, giá dịch vụ vẫn “没有提高”. Các thẩm mỹ viện còn liên tục khuyến mãi giá thấp “以便吸引客人”, nhằm thu hút khách.',
      },
      {
        number: 66,
        passage:
          '储蓄是“今天存钱明天花”，而信用卡则是“今天花明天的钱”。它可以透支，即先花钱后还钱，这大大方便了人们的生活。刷卡与贷款有同样的效果，因此在提倡贷款生活的同时，适当的信用卡透支也是可以考虑的。',
        options: {
          A: '储蓄就是“今天花钱明天存钱”',
          B: '信用卡可以花钱但却不能存钱',
          C: '信用卡是“明天花今天存的钱”',
          D: '适当的信用卡透支是正常的',
        },
        answer: 'D',
        explanationVi:
          'Tác giả giải thích thấu chi là chi trước, trả sau và kết luận “适当的信用卡透支也是可以考虑的”. Vì vậy việc thấu chi ở mức hợp lý là chấp nhận được.',
      },
      {
        number: 67,
        passage:
          '随着生活水平的提高，汽车走进了更多的家庭。2009年，有多达几百万的城市人成为了新车主。然而汽车在带给我们方便的同时，也给我们带来了一些新问题。我们会看到过年过节、上下班高峰时的车水马龙，堵车现象越来越严重了。',
        options: {
          A: '2009年，有几百万人买了车',
          B: '只有过年过节的时候堵车',
          C: '过年过节时马车可以上路',
          D: '现代家庭没有汽车是不行的',
        },
        answer: 'A',
        explanationVi:
          '“2009年，有多达几百万的城市人成为了新车主” nghĩa là năm 2009 có tới vài triệu cư dân thành thị trở thành chủ xe mới, tức đã mua ô tô.',
      },
      {
        number: 68,
        passage:
          '据了解，春节期间，许多饭店都推出了“酒后代驾”的服务。这些饭店与一些酒后代驾公司合作，只要客人需要，饭店就可以在10分钟内叫来司机帮助客人把车开回家。这样的服务解决了很多“吃客”们的后顾之忧，同时也增加了这些饭店的上座率。',
        options: {
          A: '春节期间去酒店不能自己开车',
          B: '饭店的服务员可以为客人代驾',
          C: '代驾公司每10分钟为客人服务一次',
          D: '代驾服务使客人更放心地饮酒用餐',
        },
        answer: 'D',
        explanationVi:
          'Nhà hàng có thể gọi tài xế đưa cả khách và xe về nhà. Dịch vụ này giải quyết “后顾之忧”, giúp khách yên tâm hơn khi ăn uống.',
      },
      {
        number: 69,
        passage:
          '很多人喜欢在冬季晨练，然而研究表明，过于寒冷的天气非常不适合晨练。即便是习惯晨练的人，也应该推迟晨练时间，不要太早出去锻炼。另外，有条件的人也可以根据情况转入室内运动，以降低寒冷对身体损害的几率。',
        options: {
          A: '在寒冷天气里也要坚持锻炼',
          B: '习惯晨练的人可早点儿起床',
          C: '寒冷天气里最好在室内运动',
          D: '延长晨练的时间对身体更好',
        },
        answer: 'C',
        explanationVi:
          'Trời quá lạnh dễ gây hại khi tập ngoài trời. Tác giả khuyên lùi giờ tập và nếu có điều kiện thì “转入室内运动”, chuyển vào trong nhà tập.',
      },
      {
        number: 70,
        passage:
          '郭院长告诉记者，涉外医疗服务中心针对外国人服务收取的是服务费用，至于检查、化验等费用，都是跟普通市民一样收费，都是物价局批准的收费标准。此外，外国人还能享受到健康档案以及体检、家庭医疗和咨询等多种医疗服务。',
        options: {
          A: '涉外医疗服务中心对外国人免费',
          B: '外国人和普通市民的看病收费一样',
          C: '外国人要付服务费和检查费',
          D: '专业体检只面向中国普通市民',
        },
        answer: 'C',
        explanationVi:
          'Trung tâm thu phí dịch vụ dành cho người nước ngoài. Họ còn trả phí khám, xét nghiệm theo cùng mức với dân địa phương, nên phải tính cả hai khoản.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m02-r-p1',
        rangeLabel: 'Câu 71–73',
        paragraphs: [
          '很久以前，一个人偷了一袋洋葱，被人捉住后送到了法官面前。',
          '法官提出了三个惩罚方案让这个人自己选择：一是一次吃掉所有的洋葱；二是鞭打100下；三是交纳罚金。',
          '这个人选择了一次吃掉所有的洋葱。一开始，他信心十足，可是吃下了几个洋葱之后，他的眼睛像火烧一样，嘴像火烤一般，鼻涕也不停地往下流。',
          '他说：“我一口洋葱也吃不下了，你们还是鞭打我吧。”',
          '可是，在被鞭打了几十下之后，他再也受不了了，在地上翻滚着躲避皮鞭。',
          '他哭喊着：“不要再打了，我愿意交纳罚金。”',
          '其实，生活中我们许多人都不乏这样的经历，由于对自己的能力缺乏足够的了解，导致决策失误，从而尝到了不少不必要的苦头。',
        ],
        questions: [
          {
            number: 71,
            prompt: '这个人第一次选择了什么样的惩罚方法？',
            options: { A: '吃洋葱', B: '交罚金', C: '被鞭打', D: '进监狱' },
            answer: 'A',
            explanationVi:
              'Ngay sau khi nghe ba hình phạt, người này chọn “一次吃掉所有的洋葱”, ăn hết chỗ hành tây trong một lần. Đây là lựa chọn đầu tiên.',
          },
          {
            number: 72,
            prompt: '这个人最后为什么又选择了交罚金？',
            options: {
              A: '他很有钱',
              B: '因为没有别的惩罚方法了',
              C: '他忍受不了前两种惩罚',
              D: '他喜欢交罚金',
            },
            answer: 'C',
            explanationVi:
              'Ăn được vài củ thì anh ta xin chịu đòn. Bị đánh vài chục roi, anh ta lại kêu không chịu nổi và xin nộp tiền. Anh ta đã thử và không chịu được cả hai hình phạt trước.',
          },
          {
            number: 73,
            prompt: '上文告诉我们什么？',
            options: {
              A: '生活中我们会遇到很多困难',
              B: '我们要正确认识自己的能力',
              C: '我们应该学会怎样少吃苦头',
              D: '决策失误会导致自己吃苦头',
            },
            answer: 'B',
            explanationVi:
              'Đoạn kết chỉ ra nguyên nhân chọn sai là “对自己的能力缺乏足够的了解”. Bài học là phải hiểu đúng khả năng của mình trước khi quyết định.',
          },
        ],
      },
      {
        id: 'hsk5-m02-r-p2',
        rangeLabel: 'Câu 74–77',
        paragraphs: [
          '春饼，又叫荷叶饼、薄饼，是一种做得很薄的面饼，是中国的传统美食。立春时吃春饼是中国的一种古老风俗，被称为“咬春”。发展到今天，吃春饼的时间已不再仅限于立春当天。春饼的做法很多，有烙的，也有蒸的。',
          '古代立春当天吃的春饼，是与好多种蔬菜一起吃的。南方的春饼与北方的不同。清代时，春饼用白面做外皮，圆薄均匀，里面包着菜丝，卷成圆筒形，用油炸熟后就可以吃了。今天我们在立春时也吃这种食品，不过把它称为“春卷”，有甜、咸等不同的馅儿。',
          '最早的春饼是用麦面烙制或蒸制的薄饼，食用时，常常用豆芽、菠菜、韭菜等炒成合菜一起吃或以春饼包菜食用。传说吃了春饼和其中所包的各种蔬菜，地里的庄稼就会大丰收。有的地区认为吃了包有芹菜、韭菜的春饼，会使人们更勤劳、生命更长久、家业更兴旺。',
          '在食用时间上，大部分地区仍流行立春时吃春饼的古俗，福建、广州一些地区在清明节前后吃春饼。在福建漳州，有清明节前吃春饼的习俗，据说这是为了纪念英雄郑成功。',
        ],
        questions: [
          {
            number: 74,
            prompt: '在中国，立春时吃春饼又叫什么？',
            options: { A: '咬春', B: '吃春', C: '尝春', D: '找春' },
            answer: 'A',
            explanationVi:
              'Đoạn đầu nói tục ăn bánh xuân vào ngày Lập Xuân “被称为‘咬春’”. Tên gọi này có nghĩa đen là cắn một miếng mùa xuân.',
          },
          {
            number: 75,
            prompt: '中国的大部分地区流行什么时候吃春饼？',
            options: { A: '清明节', B: '春分', C: '立春', D: '端午节' },
            answer: 'C',
            explanationVi:
              'Từ khóa “大部分地区” đi với “仍流行立春时吃春饼”. Đa số vùng ăn bánh vào tiết Lập Xuân, chỉ một số địa phương ăn quanh tiết Thanh Minh.',
          },
          {
            number: 76,
            prompt: '上文主要讲述了什么内容？',
            options: { A: '春饼的制作方法', B: '怎样吃春饼', C: '立春的来历', D: '与春饼有关的知识' },
            answer: 'D',
            explanationVi:
              'Bài giới thiệu tên gọi, cách làm, nhân bánh, ý nghĩa và thời điểm ăn bánh xuân. “与春饼有关的知识” bao quát được tất cả các ý này.',
          },
          {
            number: 77,
            prompt: '下列说法正确的是：',
            options: {
              A: '最早的春饼是油炸的',
              B: '吃包有豆芽的春饼不好',
              C: '漳州人清明节前吃春饼',
              D: '现在已经不吃春卷了',
            },
            answer: 'C',
            explanationVi:
              'Đoạn cuối ghi rõ “在福建漳州，有清明节前吃春饼的习俗”. Người Chương Châu có tục ăn bánh xuân trước tiết Thanh Minh để tưởng nhớ Trịnh Thành Công.',
          },
        ],
      },
      {
        id: 'hsk5-m02-r-p3',
        rangeLabel: 'Câu 78–82',
        paragraphs: [
          '从前，有两个饥饿的人得到了一位长者的赏赐：一根鱼竿和一篮大鱼。一个人要了一篮鱼，另一个人要了一根鱼竿，然后他们便各自分开了。得到鱼的人原地就用干柴生起火煮起了鱼，他还没有品出鲜鱼的肉香，就连鱼带汤吃了个精光，但是不久，他便饿死了。另一个人则提着鱼竿继续忍饥挨饿，一步步艰难地向海边走去，可在他已经看到不远处那片蓝色的海洋时，他的最后一点儿力气也用完了，他只能眼巴巴地带着无尽的遗憾死去。',
          '后来，又有两个饥饿的人同样得到了长者赏赐的一根鱼竿和一篮鱼。只是他们并没有各奔东西，而是商定共同去寻找大海。他们每次只煮一条鱼，走了很长时间后，终于来到了海边。从此，两个人开始了捕鱼为生的日子。几年后，他们盖起了房子，有了各自的家庭和子女，有了自己建造的渔船，过上了幸福快乐的生活。',
          '一个人[[u]]鼠目寸光[[/u]]，得到的终将是短暂的欢快；一个人目标高远，但也要面对现实的生活。只有把理想和现实有机结合起来，才有可能成为一个成功的人。有时候，一个简单的道理，却足以给人意味深长的生命启示。',
        ],
        questions: [
          {
            number: 78,
            prompt: '长者赏赐了两对饥饿的人什么东西？',
            options: { A: '鱼竿和鱼', B: '干柴和鱼', C: '鱼竿和干柴', D: '篮子和鱼' },
            answer: 'A',
            explanationVi:
              'Ngay đầu bài, ông lão cho “一根鱼竿和一篮大鱼”, một cần câu và một giỏ cá. Hai người đến sau cũng nhận được hai thứ ấy.',
          },
          {
            number: 79,
            prompt: '先前得到鱼的那个人是怎么做的？',
            options: { A: '把鱼吃光了', B: '把鱼养起来', C: '把鱼放回大海', D: '一直找大海' },
            answer: 'A',
            explanationVi:
              'Người nhận cá nhóm lửa nấu ngay tại chỗ rồi “连鱼带汤吃了个精光”, ăn sạch cả cá lẫn nước canh.',
          },
          {
            number: 80,
            prompt: '后来得到长者赏赐的两个人为什么过上了幸福的生活？',
            options: { A: '他们没有被饿死', B: '他们没有遗憾', C: '他们懂得合作', D: '他们每天吃一条鱼' },
            answer: 'C',
            explanationVi:
              'Hai người đến sau cùng bàn cách ra biển, chia cá ăn dọc đường rồi dùng cần câu mưu sinh. Chính việc biết hợp tác giúp cả hai có cuộc sống hạnh phúc.',
          },
          {
            number: 81,
            prompt: '通过上文，你得到了什么启示？',
            options: {
              A: '要珍惜生命',
              B: '要把理想和现实结合起来',
              C: '不能只要鱼或者鱼竿',
              D: '要有高远的目标',
            },
            answer: 'B',
            explanationVi:
              'Câu “只有把理想和现实有机结合起来，才有可能成为一个成功的人” nêu bài học của cả hai câu chuyện. Muốn thành công phải kết hợp lý tưởng với thực tế.',
          },
          {
            number: 82,
            prompt: '联系全文，最后一段画线词语“鼠目寸光”的含义是：',
            options: {
              A: '只看到眼前的利益',
              B: '老鼠的眼睛很小',
              C: '只能看到近处的人',
              D: '形容人的眼睛小',
            },
            answer: 'A',
            explanationVi:
              '“鼠目寸光” đối lập với “目标高远”. Người ăn hết cá chỉ nghĩ đến lợi ích trước mắt, không tính cách kiếm thức ăn lâu dài.',
          },
        ],
      },
      {
        id: 'hsk5-m02-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '钱钟书，中国现代著名作家、学者，一生不把金钱和利益放在心上。他拒绝所有新闻媒体的采访，中央电视台《东方之子》栏目的记者曾千方百计想采访钱钟书，最后还是遗憾地对全国观众说：“钱钟书先生坚决不接受采访，我们只能尊重他的意见。”',
          '80年代，美国一所著名大学邀请钱钟书去讲学，每周只需讲40分钟课，一共只讲12次，就可以给他16万美元，生活费全包，还可以带夫人一起去。待遇这么好，可是钱钟书却拒绝了。',
          '钱钟书发表著名小说《围城》后，不仅在国内引起轰动，而且在国外反响也很大。有很多人想见他，一睹他的风采，都被他委婉地拒绝了。有一次，一位女士打电话给钱钟书，说她读了《围城》后非常想见他，钱钟书再三拒绝，她仍然坚持要见。钱钟书幽默地对她说：“如果你吃了个鸡蛋觉得不错，为什么一定要认识那只下蛋的母鸡呢？”',
          '1991年11月钱钟书80岁生日前夕，家中电话不断，亲朋好友、学者名人纷纷要给他祝寿，很多人要为他开祝寿会、学术讨论会等，都被钱钟书一概推辞。',
        ],
        questions: [
          {
            number: 83,
            prompt: '根据上文，下列说法正确的是：',
            options: {
              A: '记者采访到了钱钟书',
              B: '钱钟书拒绝接受采访',
              C: '记者不想采访钱钟书',
              D: '《东方之子》不受欢迎',
            },
            answer: 'B',
            explanationVi:
              'Câu “他拒绝所有新闻媒体的采访” cho biết Tiền Chung Thư từ chối mọi cuộc phỏng vấn. Phóng viên chương trình 《东方之子》 cũng không gặp được ông.',
          },
          {
            number: 84,
            prompt: '钱钟书为什么会拒绝美国著名大学的邀请？',
            options: {
              A: '因为待遇不够好',
              B: '因为不能带妻子一起去',
              C: '因为没有生活费',
              D: '因为他不看重金钱名利',
            },
            answer: 'D',
            explanationVi:
              'Trường đại học đã trả thù lao cao, bao chi phí sinh hoạt và cho đưa vợ đi cùng. Ông vẫn từ chối vì “一生不把金钱和利益放在心上”, cả đời không coi trọng tiền tài, danh lợi.',
          },
          {
            number: 85,
            prompt: '根据上文，下列说法正确的是：',
            options: {
              A: '《围城》不是钱钟书写的',
              B: '钱钟书不喜欢吃鸡蛋',
              C: '钱钟书的《围城》像鸡蛋',
              D: '钱钟书用幽默的方式拒绝别人',
            },
            answer: 'D',
            explanationVi:
              'Ông ví việc thích một cuốn sách rồi đòi gặp tác giả với việc ăn trứng ngon rồi đòi gặp gà mái. Cách ví von đó cho thấy ông dùng sự hài hước để từ chối.',
          },
          {
            number: 86,
            prompt: '1991年11月钱钟书生日前夕，他的家中为什么电话不断？',
            options: {
              A: '因为大家都想为他祝寿',
              B: '因为大家很想见到他',
              C: '因为记者想要采访他',
              D: '因为钱钟书想开祝寿会',
            },
            answer: 'A',
            explanationVi:
              'Gần sinh nhật 80 tuổi của ông, bạn bè và giới học giả “纷纷要给他祝寿”, đều muốn chúc thọ ông. Vì thế điện thoại nhà ông reo liên tục.',
          },
        ],
      },
      {
        id: 'hsk5-m02-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '诚信是一种道德，是我们的第二张“身份证”，是日常行为的诚实和正式交往的信用的合称。即待人处事要真诚、老实、讲信誉。诚信是中国人的传统美德之一。无论在过去还是现在，诚信对于人类的社会文明建设都是极为重要的。在现代社会，商人在签订合约时，都会希望对方信守合约。诚信更是各种商业活动中最重要的竞争手段，是市场经济的灵魂，是企业家一张真正的“金质名片”。如果大家都不讲诚信，社会就会秩序混乱，彼此之间就没有信任感，后果将会很严重。正如中国一本古书中所说，如果君臣不讲信用，那么百姓就会在背后议论朝廷，国家就不得安宁；如果赏罚不讲信用，那么老百姓就会轻易犯法，法令就难以实施；如果交朋友不讲信用，那么朋友之间就会互相怨恨；如果工人没有信用，那么手工产品就会质量粗糙，把质量差的东西当成质量好的东西。可见，失去诚信对社会的危害有多大！',
        ],
        questions: [
          {
            number: 87,
            prompt: '根据本文，诚信是：',
            options: { A: '一种道德', B: '身份证', C: '诚实的话', D: '正式交往的手段' },
            answer: 'A',
            explanationVi:
              'Câu mở đầu định nghĩa “诚信是一种道德”, trung thực và giữ chữ tín là một phẩm chất đạo đức. “第二张‘身份证’” là hình ảnh so sánh.',
          },
          {
            number: 88,
            prompt: '关于诚信，下列说法正确的是：',
            options: {
              A: '诚信在过去很重要',
              B: '不讲诚信，就没有名片',
              C: '诚信对社会十分重要',
              D: '诚信对商人不重要',
            },
            answer: 'C',
            explanationVi:
              'Đoạn văn khẳng định “无论在过去还是现在”, dù trước đây hay hiện nay, chữ tín luôn rất quan trọng đối với việc xây dựng một xã hội văn minh.',
          },
          {
            number: 89,
            prompt: '下列哪项不是不讲诚信的危害？',
            options: { A: '社会秩序混乱', B: '人们之间没有信任感', C: '大家遵守法律', D: '朋友之间互相怨恨' },
            answer: 'C',
            explanationVi:
              'Câu hỏi yêu cầu tìm điều không phải hậu quả của việc thất tín. Bài nói dân dễ phạm pháp và pháp lệnh khó thực thi, trong khi “大家遵守法律” là mọi người tuân thủ pháp luật.',
          },
          {
            number: 90,
            prompt: '从中国的古书中的那段话我们可以知道什么？',
            options: { A: '诚信的重要性', B: '实施法令的重要性', C: '什么是诚信', D: '做官要以人民利益为主' },
            answer: 'A',
            explanationVi:
              'Sách cổ liệt kê hậu quả khi vua, người thi hành thưởng phạt, bạn bè và thợ thủ công không giữ chữ tín. Những ví dụ ở nhiều lĩnh vực cùng cho thấy tầm quan trọng của chữ tín.',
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
        words: ['也', '怎么', '想', '起来了', '她', '不'],
        acceptedAnswers: ['她怎么也想不起来了。', '怎么也想不起来她了。'],
        explanationVi:
          '“怎么也” đi với dạng phủ định “想不起来” để diễn tả cố thế nào cũng không nhớ ra. “她” có thể đứng đầu làm chủ ngữ hoặc sau “想不起来” làm tân ngữ. “了” đứng cuối câu.',
      },
      {
        number: 92,
        words: ['不想', '你', '就', '别去', '去', '了'],
        acceptedAnswers: ['你不想去就别去了。'],
        explanationVi:
          'Trong mẫu điều kiện “（要是）……就……”, vế “你不想去” nêu giả thiết, “就别去了” đưa ra lời khuyên. “别” đứng trước động từ trong lời khuyên phủ định.',
      },
      {
        number: 93,
        words: ['总是', '把', '父母', '孩子', '不懂事的', '我', '当成'],
        acceptedAnswers: ['父母总是把我当成不懂事的孩子。'],
        explanationVi:
          'Theo mẫu “把……当成……”, đặt đối tượng “我” sau “把” và cụm “不懂事的孩子” sau “当成”. “总是” đứng trước “把” để diễn tả việc bố mẹ luôn làm.',
      },
      {
        number: 94,
        words: ['再', '会', '一定', '见面的', '我们'],
        acceptedAnswers: ['我们一定会再见面的。'],
        explanationVi:
          '“一定” đứng trước động từ năng nguyện “会”, còn “再” đứng ngay trước “见面” để chỉ gặp lại. “的” ở cuối câu nhấn mạnh lời khẳng định chắc chắn.',
      },
      {
        number: 95,
        words: ['再也', '那个地方', '我们', '没有', '去过'],
        acceptedAnswers: ['我们再也没有去过那个地方。'],
        explanationVi:
          '“再也没有……过” diễn tả từ một thời điểm trở đi chưa từng làm lại việc đó. Đặt “再也” trước “没有”, rồi đến “去过” và địa điểm “那个地方”.',
      },
      {
        number: 96,
        words: ['有', '不完', '他们', '话', '说', '的'],
        acceptedAnswers: ['他们有说不完的话。'],
        explanationVi:
          '“说不完” là bổ ngữ khả năng dạng phủ định, nghĩa là nói mãi không hết. Thêm “的” để cả cụm bổ nghĩa cho “话”, tạo thành tân ngữ của “有”.',
      },
      {
        number: 97,
        words: ['才', '好容易', '我', '她说的', '听懂', '话'],
        acceptedAnswers: ['我好容易才听懂她说的话。'],
        explanationVi:
          '“好容易……才……” nghĩa là phải vất vả lắm mới làm được. “听懂” chỉ kết quả nghe hiểu, còn “她说的” bổ nghĩa cho “话”.',
      },
      {
        number: 98,
        words: ['我', '这儿的音乐', '被', '一夜', '吵得', '没睡好'],
        acceptedAnswers: ['我被这儿的音乐吵得一夜没睡好。'],
        explanationVi:
          'Trong câu bị động, “我” là người chịu tác động, “被” dẫn tác nhân “这儿的音乐”. Sau “吵得” là kết quả “一夜没睡好”, suốt đêm không ngủ ngon.',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。',
      keywords: ['开车', '喝酒', '要是', '从来', '后悔'],
      sampleEssay:
        '我常常跟朋友聚会，但如果开车去，我从来不喝酒。因为酒后开车很危险，如果发生了意外，就一定会很后悔。不过，要是朋友再三要求我喝酒，我就把车停在酒店门口，自己坐出租车回家。',
      sampleTranslationVi:
        'Tôi thường tụ họp với bạn bè, nhưng nếu lái xe đi thì tôi không bao giờ uống rượu. Lái xe sau khi uống rượu rất nguy hiểm. Nếu xảy ra tai nạn, chắc chắn tôi sẽ rất hối hận. Tuy nhiên, nếu bạn bè cứ nài tôi uống, tôi sẽ để xe ở cửa nhà hàng rồi tự bắt taxi về nhà.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m02-q100.webp',
      imageAlt: 'Một người trao những bông hồng cho người đang đưa hai tay ra đón.',
      sceneHintVi:
        'Một người đang trao hoa hồng, người kia đưa hai tay ra nhận. Có thể kể về dịp tặng hoa, cảm xúc của người nhận hoặc ý nghĩa của hoa hồng trong tình yêu.',
      sampleEssay:
        '美丽的玫瑰花代表着美好的爱情。爱情来临时，会给我们带来快乐，让我们体会到幸福。有时候它可以克服一切困难，给人最大的安慰和鼓励，但有时候它也会给人带来痛苦和离别。',
      sampleTranslationVi:
        'Những đóa hồng xinh đẹp tượng trưng cho tình yêu đẹp đẽ. Khi tình yêu đến, nó mang lại niềm vui và cho ta cảm nhận hạnh phúc. Có lúc tình yêu có thể vượt qua mọi khó khăn, đem lại cho ta sự an ủi và nguồn động viên lớn lao nhất, nhưng cũng có lúc nó khiến ta đau khổ và chia lìa.',
    },
  },
};
