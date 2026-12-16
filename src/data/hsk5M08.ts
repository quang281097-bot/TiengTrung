import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M08_EXAM: Hsk5Exam = {
  id: 'hsk5-m08',
  code: 'HSK5-M08',
  title: 'Đề thi thử HSK 5 · Mô phỏng 8 (HSK5-M08)',
  subtitle:
    'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 8',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m08.mp3',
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
        id: 'hsk5-m08-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '这首歌太老了',
              B: '男的老得掉牙了',
              C: '男的喜欢听新歌',
              D: '这首歌非常好听',
            },
            answer: 'A',
            transcript: [
              '男：小梅，你听听这首歌好听吗？',
              '女：你怎么总听这些老掉牙的歌啊？我给你介绍几首新的吧。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi: '“老掉牙” là cách nói bài hát đã quá cũ.',
          },
          {
            number: 2,
            part: 1,
            options: {
              A: '很适合学琴',
              B: '学习很刻苦',
              C: '最近生病了',
              D: '不喜欢学琴',
            },
            answer: 'A',
            transcript: [
              '男：李明昨天和我说他不想练琴了，这孩子可是学琴的料，不学可惜了。',
              '女：其实他也想学啊，不过最近他妈妈病了，家里的钱都给他妈妈治病了。',
            ],
            questionPrompt: '问：关于李明，可以知道什么？',
            explanationVi: '“学琴的料” khen đứa trẻ có năng khiếu học đàn.',
          },
          {
            number: 3,
            part: 1,
            options: {
              A: '男的穿得太多',
              B: '男的该到外面运动',
              C: '四月份的天气很冷',
              D: '待在屋子里很冷',
            },
            answer: 'B',
            transcript: [
              '男：我觉得这几天特别冷，今天穿了两件毛衣。',
              '女：现在都四月份了，你别整天在屋子里，到外面多运动运动就好了。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi: '“到外面多运动运动就好了” — Cô khuyên anh ra ngoài vận động nhiều hơn.',
          },
          {
            number: 4,
            part: 1,
            options: {
              A: '用手机上网',
              B: '上网的价格',
              C: '手机的价格',
              D: '上网的速度',
            },
            answer: 'A',
            transcript: [
              '男：我看你最近总用手机上网，感觉怎么样？',
              '女：我觉得不错，一个月五块钱，既方便又便宜。',
            ],
            questionPrompt: '问：他们在谈论什么？',
            explanationVi:
              '“我看你最近总用手机上网，感觉怎么样” — Câu hỏi về trải nghiệm gần đây nhắc đích danh việc dùng điện thoại lên mạng.',
          },
          {
            number: 5,
            part: 1,
            options: {
              A: '一晚上都在考试',
              B: '很重视考试',
              C: '不同意男的的说法',
              D: '没通过考试',
            },
            answer: 'C',
            transcript: [
              '男：昨天你考得怎么样？听说你为了考试一宿都没睡。',
              '女：哪儿的话，我12点就睡了。我对这个要求不高，过了就行。',
            ],
            questionPrompt: '问：关于女的，下列说法哪项正确？',
            explanationVi: 'Cô bác lời anh bằng “哪儿的话” rồi nói mình đã ngủ từ mười hai giờ.',
          },
          {
            number: 6,
            part: 1,
            options: {
              A: '家里',
              B: '饭店',
              C: '邮局',
              D: '超市',
            },
            answer: 'B',
            transcript: [
              '男：你们家的特色菜是什么？给我们介绍介绍。',
              '女：我们家的川菜很有名，您就点一个水煮鱼吧。',
            ],
            questionPrompt: '问：他们最可能在什么地方？',
            explanationVi:
              '“特色菜” — Món đặc biệt, ẩm thực Tứ Xuyên và cá nấu cay cho thấy họ đang gọi món.',
          },
          {
            number: 7,
            part: 1,
            options: {
              A: '1000元',
              B: '200元',
              C: '600元',
              D: '800元',
            },
            answer: 'C',
            transcript: [
              '男：我女朋友昨天买双鞋就花了800，比你的还贵200呢。',
              '女：那可真不便宜，不过为了女朋友，你出点儿血是应该的。',
            ],
            questionPrompt: '问：女的买鞋花了多少钱？',
            explanationVi:
              '“我女朋友昨天买双鞋就花了800，比你的还贵200呢” — Đôi 800 tệ đắt hơn đôi được hỏi 200 tệ nên đôi đó giá 600.',
          },
          {
            number: 8,
            part: 1,
            options: {
              A: '头疼',
              B: '发烧',
              C: '上班了',
              D: '完全好了',
            },
            answer: 'A',
            transcript: [
              '男：听陈姐说你病了，现在怎么样了？',
              '女：好多了，吃完药不发烧了，只是有点儿头疼，明天就能上班。',
            ],
            questionPrompt: '问：女的现在怎么样了？',
            explanationVi: 'Từ “只是” giới hạn triệu chứng ở việc hơi đau đầu.',
          },
          {
            number: 9,
            part: 1,
            options: {
              A: '赞成',
              B: '反对',
              C: '不清楚',
              D: '不耐烦',
            },
            answer: 'C',
            transcript: [
              '男：你和老板说工资的事情了吗？',
              '女：说了，他不说同意也不说不同意，你说可怎么办啊？',
            ],
            questionPrompt: '问：老板是什么态度？',
            explanationVi:
              '“他不说同意也不说不同意” — Người ấy không nói đồng ý cũng chẳng phản đối nên chưa rõ thái độ.',
          },
          {
            number: 10,
            part: 1,
            options: {
              A: '手机丢了',
              B: '电话本丢了',
              C: '生病了',
              D: '下班了',
            },
            answer: 'A',
            transcript: [
              '男：怎么了？今天脸色这么差，不开心吗？',
              '女：昨天晚上下班回家，手机被偷了，里面有很多重要的电话号码呢！',
            ],
            questionPrompt: '问：关于女的，可以知道什么？',
            explanationVi: '“手机被偷了” — Điện thoại bị trộm tức là chủ nhân đã mất máy.',
          },
          {
            number: 11,
            part: 1,
            options: {
              A: '非常感谢女的',
              B: '很对不起女的',
              C: '非常着急',
              D: '非常害怕',
            },
            answer: 'A',
            transcript: [
              '男：您帮了我们这么大的忙，我都不知道说什么好了。',
              '女：别客气，这都一个楼住着，有什么事儿您就说话。',
            ],
            questionPrompt: '问：男的是什么意思？',
            explanationVi:
              '“您帮了我们这么大的忙，我都不知道说什么好了” — Anh nói được cô giúp việc lớn đến mức chẳng biết nói gì để cảm ơn.',
          },
          {
            number: 12,
            part: 1,
            options: {
              A: '去奶奶家了',
              B: '回家了',
              C: '去散步了',
              D: '陪奶奶散步了',
            },
            answer: 'A',
            transcript: [
              '男：你怎么回来了？不是说去奶奶家吗？',
              '女：下班以后去的，可是邻居说奶奶去散步了，我就先回来了。',
            ],
            questionPrompt: '问：女的下班以后干什么了？',
            explanationVi: '“不是说去奶奶家吗” — Lời đáp sau giờ làm xác nhận cô đã đến nhà bà nội.',
          },
          {
            number: 13,
            part: 1,
            options: {
              A: '他的女朋友',
              B: '他的妈妈',
              C: '女朋友的妈妈',
              D: '男的自己',
            },
            answer: 'C',
            transcript: ['女：你怎么又买了一件格子衬衫？', '男：这件不是我买的，是我女朋友的妈妈给我买的。'],
            questionPrompt: '问：男的的衬衫是谁买的？',
            explanationVi: '“是我女朋友的妈妈给我买的” — Anh nói chính mẹ bạn gái đã mua cho mình.',
          },
          {
            number: 14,
            part: 1,
            options: {
              A: '不打算回家了',
              B: '早点儿去排队',
              C: '到外面买票',
              D: '坐汽车回家',
            },
            answer: 'D',
            transcript: [
              '男：咱们回家的火车票买到了吗？',
              '女：没有，火车站买票的人都排到售票处外面了，我看还是坐汽车吧。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi: '“还是坐汽车吧” là lời đề nghị cuối cùng về phương tiện về quê.',
          },
          {
            number: 15,
            part: 1,
            options: {
              A: '中午',
              B: '早晨',
              C: '晚上',
              D: '下午',
            },
            answer: 'B',
            transcript: [
              '女：都7点多了，快起床吧，要不上班又迟到了。',
              '男：早着呢，我今天晚点儿去，昨天晚上又熬夜了。',
            ],
            questionPrompt: '问：现在最可能是什么时间？',
            explanationVi: '“都7点多了，快起床吧” — Đã hơn bảy giờ và cần dậy đi làm nên đây là buổi sáng.',
          },
          {
            number: 16,
            part: 1,
            options: {
              A: '父女',
              B: '兄妹',
              C: '夫妻',
              D: '恋人',
            },
            answer: 'C',
            transcript: [
              '男：小张和小王是兄妹吗？长得可真像啊！',
              '女：别看人家长得像亲兄妹，其实人家是两口子。',
            ],
            questionPrompt: '问：小张和小王是什么关系？',
            explanationVi: '“两口子” là cách gọi thân mật hai vợ chồng.',
          },
          {
            number: 17,
            part: 1,
            options: {
              A: '空气质量',
              B: '居住环境',
              C: '交通',
              D: '工作',
            },
            answer: 'B',
            transcript: ['男：在这儿住真好，空气好，还安静。', '女：可不是，就是上班远点儿，要是有车还行。'],
            questionPrompt: '问：他们在谈论什么？',
            explanationVi:
              '“在这儿住真好，空气好，还安静” — Không khí trong lành và sự yên tĩnh là đặc điểm môi trường sống.',
          },
          {
            number: 18,
            part: 1,
            options: {
              A: '变质了',
              B: '不好吃',
              C: '味道非常不错',
              D: '好吃但太麻烦',
            },
            answer: 'A',
            transcript: [
              '男：你中午自己把剩的饺子热一下吃了吧。',
              '女：好吧，我自己对付一口，不过这饺子好像有味儿了。',
            ],
            questionPrompt: '问：女的觉得饺子怎么样？',
            explanationVi: '“不过这饺子好像有味儿了” — Sủi cảo đã có mùi lạ nghĩa là thức ăn bị hỏng.',
          },
          {
            number: 19,
            part: 1,
            options: {
              A: '伤心',
              B: '痛苦',
              C: '遗憾',
              D: '快乐',
            },
            answer: 'D',
            transcript: [
              '男：你们去北京玩儿得怎么样？',
              '女：不错，正好那几天天气特别好，还遇到了许多热心人。',
            ],
            questionPrompt: '问：女的心情怎么样？',
            explanationVi:
              '“正好那几天天气特别好，还遇到了许多热心人” — Trời đẹp và gặp nhiều người nhiệt tình khiến chuyến đi vui vẻ.',
          },
          {
            number: 20,
            part: 1,
            options: {
              A: '待人很热情',
              B: '鼻子上有灰',
              C: '很不讲卫生',
              D: '没帮女的忙',
            },
            answer: 'D',
            transcript: [
              '男：你的事情办得怎么样了？去找老王了吗？',
              '女：别提老王了，我这第一次找他办事就碰了一鼻子灰。',
            ],
            questionPrompt: '问：关于老王，下列说法哪项正确？',
            explanationVi: '“碰了一鼻子灰” diễn tả bị từ chối ngay lần đầu nhờ giúp.',
          },
        ],
      },
      {
        id: 'hsk5-m08-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: {
              A: '男的学习很好',
              B: '女的很着急',
              C: '男的很不耐烦',
              D: '男的考试没及格',
            },
            answer: 'C',
            transcript: [
              '女：都12点了，你怎么还不睡觉？',
              '男：我明天有考试，再不学就来不及了。',
              '女：你这孩子，平时不努力学习，一到考试就着急。',
              '男：你快出去吧，我还要复习呢。你再不走，明天就真不及格了。',
            ],
            questionPrompt: '问：下列说法哪项正确？',
            explanationVi:
              '“你快出去吧，我还要复习呢。你再不走，明天就真不及格了” — Anh liên tục giục cô ra ngoài để mình ôn bài, tỏ rõ sốt ruột.',
          },
          {
            number: 22,
            part: 2,
            options: {
              A: '现在很想家',
              B: '刚来两个月就想家了',
              C: '没有人关心他们',
              D: '女孩子半夜经常哭',
            },
            answer: 'A',
            transcript: [
              '女：新来的学生怎么样？',
              '男：挺好的，就是有些学生很想家，总是在半夜里哭。',
              '女：慢慢适应就好了，再过两个月就不会像现在这么想家了。',
              '男：是啊，我们也应该多关心关心他们。',
              '女：走吧，我们去看看他们。',
            ],
            questionPrompt: '问：新学生遇到了什么问题？',
            explanationVi:
              '“就是有些学生很想家，总是在半夜里哭” — Có học sinh nhớ nhà đến nỗi thường khóc lúc nửa đêm.',
          },
          {
            number: 23,
            part: 2,
            options: {
              A: '医院',
              B: '商店',
              C: '超市',
              D: '公司',
            },
            answer: 'A',
            transcript: [
              '男：大夫，我还是头疼，感觉没有力气。',
              '女：你晚上睡眠怎么样？',
              '男：不太好，经常做梦，有时候还失眠。',
              '女：这可能与你工作太累有关系。不用着急，我给你开点儿药就会好的。',
              '男：好的，谢谢！麻烦您了。',
            ],
            questionPrompt: '问：对话可能发生在什么地方？',
            explanationVi: '“大夫” — Người bệnh gọi bác sĩ và xin kê thuốc nên bối cảnh là bệnh viện.',
          },
          {
            number: 24,
            part: 2,
            options: {
              A: '米饭',
              B: '馒头',
              C: '菜',
              D: '包子',
            },
            answer: 'D',
            transcript: [
              '男：今天食堂的饭怎么样？',
              '女：挺好的，你赶快去吧，要不一会儿没有好吃的了。',
              '男：好的。你吃什么了？',
              '女：我吃了一两米饭，一个馒头，两份菜和一碗汤。',
              '男：还真不少啊！休息一会儿运动运动吧。',
            ],
            questionPrompt: '问：女的没吃什么？',
            explanationVi:
              '“一两米饭，一个馒头，两份菜和一碗汤” — Danh sách có cơm, màn thầu, hai món ăn và canh, thiếu bánh bao nhân.',
          },
          {
            number: 25,
            part: 2,
            options: {
              A: '一针',
              B: '两针',
              C: '三针',
              D: '四针',
            },
            answer: 'D',
            transcript: [
              '男：小张的病怎么样了？',
              '女：还没完全好，这次感冒很严重。',
              '男：那赶快打针吧，这样会好得快点儿！',
              '女：打了，前天打了一针，昨天打了两针，今天又打了一针。',
            ],
            questionPrompt: '问：小张一共打了几针？',
            explanationVi:
              '“前天打了一针，昨天打了两针，今天又打了一针” — Hôm kia một mũi, hôm qua hai và hôm nay một, cộng lại bốn mũi.',
          },
          {
            number: 26,
            part: 2,
            options: {
              A: '去图书馆',
              B: '看电影',
              C: '写论文',
              D: '逛街',
            },
            answer: 'D',
            transcript: [
              '男：明天就是周末了，你有什么打算？',
              '女：可能去图书馆吧，我的论文还没写完呢。',
              '男：这样吧，周六一起去图书馆，周日我请你去看电影。',
              '女：现在有什么好电影啊？还不如去逛街呢，正好买件衣服。',
              '男：那好吧，用看电影的钱给你买衣服。',
            ],
            questionPrompt: '问：他们周日准备干什么？',
            explanationVi:
              '“现在有什么好电影啊？还不如去逛街呢，正好买件衣服” — Cô muốn đi dạo phố tiện mua quần áo hơn là xem phim.',
          },
          {
            number: 27,
            part: 2,
            options: {
              A: '上课',
              B: '看电视',
              C: '做作业',
              D: '看书',
            },
            answer: 'B',
            transcript: [
              '男：小芳回来了吗？',
              '女：在屋里呢。一回来就把电视打开了。',
              '男：这孩子怎么不做作业就看电视呢？快让她看书去！',
              '女：今天是周末，她想看就让她看一会儿吧。',
            ],
            questionPrompt: '问：小芳在做什么？',
            explanationVi:
              '“这孩子怎么不做作业就看电视呢” — Lời trách cho thấy đứa trẻ đang xem tivi khi chưa làm bài.',
          },
          {
            number: 28,
            part: 2,
            options: {
              A: '网吧',
              B: '书店',
              C: '邮局',
              D: '商场',
            },
            answer: 'C',
            transcript: [
              '男：最近忙什么呢？总也见不到你。',
              '女：学习啊！我们要考试了，还有好多论文要写。',
              '男：那你来这里干什么？有什么要寄的吗？',
              '女：我在网上订了一本书，刚把钱寄走，不知道什么时候能收到呢。',
              '男：放心吧，现在网上送货很快的。',
            ],
            questionPrompt: '问：女的去哪儿了？',
            explanationVi:
              '“刚把钱寄走” — Các hành động gửi tiền và hỏi còn gì cần gửi gợi chuyến đi bưu điện.',
          },
          {
            number: 29,
            part: 2,
            options: {
              A: '儿子没考上北大',
              B: '儿子学习不好',
              C: '儿子又要钱了',
              D: '儿子脾气不好',
            },
            answer: 'C',
            transcript: [
              '男：唉！昨天我儿子又来信了！',
              '女：你儿子来信你愁什么啊？他可是在北大啊，应该高兴才对。',
              '男：是应该高兴，但他一写信我就得去银行。',
              '女：现在的孩子都这样，花钱多也正常。',
            ],
            questionPrompt: '问：男的为什么发愁？',
            explanationVi:
              '“但他一写信我就得去银行” — Mỗi lần con viết thư là phải đến ngân hàng, ngụ ý con lại xin tiền.',
          },
          {
            number: 30,
            part: 2,
            options: {
              A: '40',
              B: '56',
              C: '55',
              D: '54',
            },
            answer: 'D',
            transcript: [
              '男：老李，新买的羊毛衫吗？不错，显得年轻。',
              '女：都这岁数了，还年轻什么？明年就退休了。',
              '男：你明年55了吗？真不像啊！最多也就40。',
              '女：你的嘴就是甜，快好好儿工作吧。',
            ],
            questionPrompt: '问：女的今年多大？',
            explanationVi: '“你明年55了吗” — Năm tới tròn 55 thì năm nay là 54 tuổi.',
          },
        ],
      },
      {
        id: 'hsk5-m08-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '根据最新的一项调查显示，现在美国人均每年消费160片口香糖，而中国为人均每年11片。要是这些随处丢弃的东西粘在了我们的衣服上或者是生活用品上，就会给我们带来很多不方便。不过，很多小常识可以使我们的生活变得更加轻松简单。如果口香糖粘到衣服上也不用担心，可以把衣服先用冰块冻一下，等口香糖变硬凝固之后就可以轻松去除。如果口香糖不小心粘在头发上了，只要在口香糖及头发的四周抹上润发乳，稍等片刻，就可以用干布擦掉了。',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: {
              A: '用水洗',
              B: '用水泡',
              C: '用冰冻',
              D: '用火烤',
            },
            answer: 'C',
            questionPrompt: '31. 口香糖不小心粘到衣服上应该怎么办？',
            explanationVi:
              '“可以把衣服先用冰块冻一下” — Đá lạnh làm kẹo cao su cứng lại để dễ gỡ khỏi quần áo.',
          },
          {
            number: 32,
            part: 2,
            options: {
              A: '用干布擦',
              B: '用冰冻',
              C: '冲洗头发',
              D: '抹润发乳',
            },
            answer: 'D',
            questionPrompt: '32. 口香糖不小心粘到头发上应该怎么办？',
            explanationVi:
              '“只要在口香糖及头发的四周抹上润发乳” — Với tóc, bài hướng dẫn thoa dầu xả quanh chỗ dính kẹo.',
          },
          {
            number: 33,
            part: 2,
            options: {
              A: '好吃的口香糖',
              B: '生活小常识',
              C: '衣服的故事',
              D: '头发的故事',
            },
            answer: 'B',
            questionPrompt: '33. 这段话的题目最好是什么？',
            explanationVi:
              '“很多小常识可以使我们的生活变得更加轻松简单” — Hai cách xử lý kẹo dính đều là mẹo hữu ích trong sinh hoạt.',
          },
        ],
      },
      {
        id: 'hsk5-m08-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '把一只青蛙直接放进热水锅里，由于它对不良环境的反应十分敏感，青蛙就会迅速跳出锅外。如果把一只青蛙放进冷水锅里，慢慢地加温，青蛙并不会立即跳出锅外，水温逐渐升高的最终结局是青蛙被煮死了。因为等水温高到青蛙无法忍受时，它已经来不及或者说没有能力跳出锅外了。青蛙现象告诉我们，很多时候，我们生活中的主要威胁，并非来自突如其来的事件，而是来自缓慢渐进而无法察觉的一些事件。一些突发事件往往容易引起人们的警觉，而易致人于死地的却是在自我感觉良好的情况下，对实际情况的逐渐恶化没有清醒的察觉。',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: {
              A: '反应很敏感',
              B: '迅速往外跳',
              C: '反应很强烈',
              D: '感觉很舒服',
            },
            answer: 'D',
            questionPrompt: '34. 把青蛙放进热水锅里时，下列哪项不属于青蛙的反应？',
            explanationVi:
              '“迅速跳出锅外” — Ếch nhảy ngay ra khi gặp nước nóng nên cảm giác dễ chịu là ý sai.',
          },
          {
            number: 35,
            part: 2,
            options: {
              A: '突发事件',
              B: '无法察觉的情况',
              C: '一直保持清醒',
              D: '自我感觉良好',
            },
            answer: 'B',
            questionPrompt: '35. 根据上文，我们生活中的主要威胁来自哪一方面？',
            explanationVi:
              '“缓慢渐进而无法察觉” — Mối đe dọa được nhấn mạnh là thay đổi chậm đến mức khó nhận thấy.',
          },
          {
            number: 36,
            part: 2,
            options: {
              A: '时刻警觉保持清醒',
              B: '不要杀害青蛙',
              C: '保持良好的自我感觉',
              D: '不要玩儿热水',
            },
            answer: 'A',
            questionPrompt: '36. 上文告诉我们什么道理？',
            explanationVi:
              '“对实际情况的逐渐恶化没有清醒的察觉” — Chuyện con ếch nhắc ta tỉnh táo trước hoàn cảnh xấu đi từng chút.',
          },
        ],
      },
      {
        id: 'hsk5-m08-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '祖逖是个心胸宽阔、具有远大抱负的人。祖逖24岁的时候，曾有人推荐他去做官，他没有答应，仍然努力地读书。一次半夜里，祖逖在睡梦中听到公鸡的叫声，别人都认为半夜听见鸡叫是不吉利的，可祖逖不这样想，听见鸡叫他就起床练剑。就这样，他坚持了很久，并且最终成为能文能武的全才，既能写得一手好文章，又能带兵打胜仗。这就是成语“闻鸡起舞”的故事。现在这个成语用来形容奋发有为，也比喻有志向的人及时振作。',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: {
              A: '去做官了',
              B: '仍旧努力读书',
              C: '在家务农',
              D: '养鸡卖鸡',
            },
            answer: 'B',
            questionPrompt: '37. 祖逖24岁的时候在做什么？',
            explanationVi:
              '“祖逖24岁的时候，曾有人推荐他去做官，他没有答应，仍然努力地读书” — Năm 24 tuổi, Tổ Địch từ chối ra làm quan và tiếp tục chăm học.',
          },
          {
            number: 38,
            part: 2,
            options: {
              A: '祖逖听后起床练剑',
              B: '祖逖听后继续睡觉',
              C: '人们认为这很吉利',
              D: '人们认为可以消灾避难',
            },
            answer: 'A',
            questionPrompt: '38. 关于半夜里听见鸡叫，下列哪项正确？',
            explanationVi:
              '“可祖逖不这样想，听见鸡叫他就起床练剑” — Nghe gà gáy nửa đêm, Tổ Địch lập tức dậy luyện tập.',
          },
          {
            number: 39,
            part: 2,
            options: {
              A: '奋发有为的人',
              B: '起床很早的人',
              C: '听见鸡叫就练剑的人',
              D: '能写一手好文章的人',
            },
            answer: 'A',
            questionPrompt: '39. 成语“闻鸡起舞”用来形容：',
            explanationVi:
              '“现在这个成语用来形容奋发有为，也比喻有志向的人及时振作” — Thành ngữ khen người có chí biết kịp thời nỗ lực vươn lên.',
          },
        ],
      },
      {
        id: 'hsk5-m08-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '有一个农夫养了一条狗。他每天都带着这条狗去田里干活。有一天，在回家的路上，农夫遇到了一只狼，狼非常饥饿，想把农夫吃掉。就在这个时候，狗咬住了狼的一条腿，奋力地保护了农夫。最后狼逃跑了，可是狗却死了。农夫非常伤心，把死掉的狗埋了，还在旁边种了一棵树。农夫每天给小树浇水，希望它快快长成大树陪着狗，这样狗就不会那么孤单了。其实狗是人类的朋友，它们了解人类的需要，听从人类的命令。无论主人是贫困还是富贵，狗都会守在主人的身旁。',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: {
              A: '一条狗',
              B: '一只狼',
              C: '一条狗和一只狼',
              D: '一群狼',
            },
            answer: 'B',
            questionPrompt: '40. 农夫在回家的路上遇到了什么？',
            explanationVi:
              '“有一天，在回家的路上，农夫遇到了一只狼” — Trên đường về nhà bác nông dân gặp một con sói.',
          },
          {
            number: 41,
            part: 2,
            options: {
              A: '被狼吃掉了',
              B: '被狗吃掉了',
              C: '被农夫打了',
              D: '被狼咬死了',
            },
            answer: 'D',
            questionPrompt: '41. 农夫养的狗最后怎么了？',
            explanationVi: '“狗咬住了狼的一条腿” — Chó giao chiến với sói để cứu chủ và đã chết sau đó.',
          },
          {
            number: 42,
            part: 2,
            options: {
              A: '让树陪着狗',
              B: '他喜欢树',
              C: '让树陪着狼',
              D: '种树救狗',
            },
            answer: 'A',
            questionPrompt: '42. 农夫为什么种了一棵树？',
            explanationVi: '“希望它快快长成大树陪着狗” — Bác mong cây mau lớn để bầu bạn với con chó.',
          },
        ],
      },
      {
        id: 'hsk5-m08-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '过去，中国教育的唯一考察标准就是分数，尤其是高考。每年高考后，媒体都要宣传各地高考分数最高的学生，请他们介绍自己的成功经验。这些都说明，在中国，分数对学生来说是多么重要。在这种“一切为了分数，一切为了高考”的指挥棒下，学校和老师、家长和学生，没有一个人轻松。对学校来说，有多少人能够考上大学成为了检验学校好坏的重要标准。如果学生考试成绩好，这所学校就被人们认为是好学校。因此，为了提高学生的成绩，教师拼命增加课外作业，给学生造成了很大的负担。',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: {
              A: '学生的考试分数',
              B: '学生的身体情况',
              C: '学生的家庭情况',
              D: '学生的自身情况',
            },
            answer: 'A',
            questionPrompt: '43. 过去，中国教育唯一的考察标准是什么？',
            explanationVi:
              '“中国教育的唯一考察标准就是分数” — Trước đây điểm thi là tiêu chuẩn duy nhất để đánh giá học sinh.',
          },
          {
            number: 44,
            part: 2,
            options: {
              A: '教师的水平',
              B: '升学的人数',
              C: '学生的情况',
              D: '学校的情况',
            },
            answer: 'B',
            questionPrompt: '44. 过去，检验学校好坏的主要指标是什么？',
            explanationVi:
              '“有多少人能够考上大学成为了检验学校好坏的重要标准” — Chất lượng trường được xét qua số học sinh đỗ đại học.',
          },
          {
            number: 45,
            part: 2,
            options: {
              A: '增加课堂作业',
              B: '增加主科作业',
              C: '增加各科作业',
              D: '增加课外作业',
            },
            answer: 'D',
            questionPrompt: '45. 过去，教师如何提高学生的成绩？',
            explanationVi:
              '“为了提高学生的成绩，教师拼命增加课外作业” — Để nâng điểm, giáo viên tăng mạnh số bài tập ngoài giờ.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m08-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '有个太太多年来不断抱怨对面的女人很 __46__：“那个女人连衣服都洗不干净，她晒在院子里的衣服，上面总是有脏东西，我真的不知道，那样的衣服她可怎么穿啊……”',
          '直到有一天，有个 __47__ 的朋友到她家，才发现对面的女人衣服洗不干净的秘密。朋友拿了一 __48__ 抹布，把这个太太窗户上的灰抹掉，说：“看，这不就干净了吗？”原来，是这位太太自己家的窗户脏了。',
        ],
        questions: [
          {
            number: 46,
            options: {
              A: '勤劳',
              B: '懒',
              C: '干净',
              D: '穷',
            },
            answer: 'B',
            explanationVi: 'Bà chê quần áo giặt mãi vẫn bẩn nên quy cho người hàng xóm lười, nên chọn “懒”.',
          },
          {
            number: 47,
            options: {
              A: '细心',
              B: '真心',
              C: '开心',
              D: '乐观',
            },
            answer: 'A',
            explanationVi: 'Người bạn phát hiện điều bị bỏ qua bấy lâu nhờ tính cẩn thận, nên chọn “细心”.',
          },
          {
            number: 48,
            options: {
              A: '张',
              B: '块',
              C: '支',
              D: '顶',
            },
            answer: 'B',
            explanationVi: 'Khăn lau là một mảnh vải nên dùng lượng từ “块”.',
          },
        ],
      },
      {
        id: 'hsk5-m08-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '有个小男孩，头 __49__ 球帽，手拿球棒和棒球来到后院。“我是世界上最伟大的打击手！”他很有自信地说。然后把球往空中一扔，用力挥棒，但却 __50__ 打中。他没有灰心，又往空中一扔，大喊一声：“ __51__！”可惜又落空了。他停下来，仔仔细细地将球棒和棒球检查了一遍，然后站了起来，又试了一次。这次他仍然 __52__ 自己：“我是最杰出的打击手！”然而他的第三次尝试又落空了。',
          '“哇！”他突然跳了起来，“原来我是第一流的投手！”',
        ],
        questions: [
          {
            number: 49,
            options: {
              A: '穿',
              B: '戴',
              C: '拿',
              D: '取',
            },
            answer: 'B',
            explanationVi: 'Đội mũ trên đầu dùng động từ “戴”.',
          },
          {
            number: 50,
            options: {
              A: '没有',
              B: '已经',
              C: '曾经',
              D: '刚才',
            },
            answer: 'A',
            explanationVi: 'Cậu phải thử lại vì lần vung gậy đầu đã không trúng bóng, nên chọn “没有”.',
          },
          {
            number: 51,
            options: {
              A: '我是最厉害的打击手',
              B: '我为什么打不中',
              C: '我一定要仔细检查',
              D: '我又试了一次',
            },
            answer: 'A',
            explanationVi:
              'Mỗi lần thử cậu lại tự khẳng định mình là tay đánh bóng giỏi nhất, nên chọn “我是最厉害的打击手”.',
          },
          {
            number: 52,
            options: {
              A: '倾诉',
              B: '告诉',
              C: '劝说',
              D: '安慰',
            },
            answer: 'B',
            explanationVi:
              'Sau động từ là “自己” và lời tự nhủ, phù hợp với nghĩa nói với mình, nên chọn “告诉”.',
          },
        ],
      },
      {
        id: 'hsk5-m08-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '春天来了，一只小羊 __53__ 了羊妈妈，独自去玩儿。',
          '走了一会儿，小羊看见了许多青草，高兴极了，跑过去正要吃，突然，一只 __54__ 的大灰狼从草丛中跑出来，吓了小羊一跳。',
          '“哈哈！ __55__，正饿得难受，你正好可以填饱我的肚子。”说完就扑过来。',
          '聪明的小羊赶紧抱着肚子在地上打滚：“我好疼啊，一定是得了流感， __56__ 死了，你快来吃掉我吧。”',
          '大灰狼听了非常害怕：“你得了流感？我吃了你一定也会难受的。”于是便垂头丧气地跑了。',
        ],
        questions: [
          {
            number: 53,
            options: {
              A: '离开',
              B: '永别',
              C: '离去',
              D: '别离',
            },
            answer: 'A',
            explanationVi:
              'Cừu con chỉ tạm rời mẹ đi chơi, sau động từ có tân ngữ trực tiếp, nên chọn “离开”.',
          },
          {
            number: 54,
            options: {
              A: '难看',
              B: '凶恶',
              C: '诚恳',
              D: '温柔',
            },
            answer: 'B',
            explanationVi: 'Sói lao ra khiến cừu giật mình nên cần tính từ chỉ vẻ hung dữ, nên chọn “凶恶”.',
          },
          {
            number: 55,
            options: {
              A: '我已经好几天没吃东西了',
              B: '我已经等你好多天了',
              C: '我好想你啊',
              D: '我实在忍受不了你了',
            },
            answer: 'A',
            explanationVi:
              'Mấy ngày chưa ăn giải thích vì sao sói đói cồn cào, nên chọn “我已经好几天没吃东西了”.',
          },
          {
            number: 56,
            options: {
              A: '难受',
              B: '难过',
              C: '委屈',
              D: '害羞',
            },
            answer: 'A',
            explanationVi: 'Cừu giả vờ đau do cúm nên cần từ chỉ khó chịu về thể chất, nên chọn “难受”.',
          },
        ],
      },
      {
        id: 'hsk5-m08-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '由于网络已经 __57__ 目前青少年掌握信息的一种主要方式，他们不可避免地受到网络语言的影响，所以在语言表达、思维方式等方面都会有所改变。但是，极不规范的网络语言 __58__，阻碍和 __59__ 了他们对汉语的学习。因此有必要出台 __60__ 的规定进行规范，使网络语言朝着有利于青少年的角度发展。',
        ],
        questions: [
          {
            number: 57,
            options: {
              A: '行为',
              B: '作为',
              C: '成为',
              D: '成长',
            },
            answer: 'C',
            explanationVi: 'Mạng đã trở thành một phương thức thu thập thông tin chủ yếu, nên chọn “成为”.',
          },
          {
            number: 58,
            options: {
              A: '容易使青少年受到黄色信息的污染',
              B: '帮助青少年了解外面的世界',
              C: '有利于拓展青少年的眼界和知识面',
              D: '对青少年造成了十分不利的后果',
            },
            answer: 'D',
            explanationVi:
              'Sau từ chuyển ý cần nêu tác động xấu của ngôn ngữ mạng thiếu chuẩn mực, nên chọn “对青少年造成了十分不利的后果”.',
          },
          {
            number: 59,
            options: {
              A: '误导',
              B: '诱导',
              C: '指导',
              D: '指挥',
            },
            answer: 'A',
            explanationVi:
              'Đặt cạnh “阻碍” cần động từ mang nghĩa dẫn người học đi sai hướng, nên chọn “误导”.',
          },
          {
            number: 60,
            options: {
              A: '关联',
              B: '相关',
              C: '关系',
              D: '关于',
            },
            answer: 'B',
            explanationVi:
              'Trước danh từ quy định cần tính từ chỉ sự liên quan đến vấn đề đang xét, nên chọn “相关”.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '作为父母，应该尽量在自己力所能及的范围内给孩子提供比较好的生活学习条件。有些父母为了子女的成长和未来，无论自己是什么条件，什么东西都给自己的孩子提供最好的，并且互相攀比，没有节制。如果从这一点出发，我们就不难理解现在为什么好多人都说孩子养不起了。',
        options: {
          A: '父母为孩子过度消费',
          B: '现在的父母养不起孩子',
          C: '要为孩子提供最好的条件',
          D: '养孩子的费用要互相比较',
        },
        answer: 'A',
        explanationVi: 'Đoạn văn mô tả các bậc cha mẹ chi tiêu quá mức cho con.',
      },
      {
        number: 62,
        passage:
          '目前，中国正陆续推出一系列措施，以提高教师和医生的经济收入。可见，医生和教师这两个职业已经得到了政府部门的足够重视。然而收入水平提高了，原来的奉献精神还要继续提倡，不能一切“向钱看”。',
        options: {
          A: '教师和医生的收入很低',
          B: '教师和医生都是奉献的职业',
          C: '要提高教师和医生的经济收入',
          D: '教师和医生既要有高收入也要讲奉献',
        },
        answer: 'D',
        explanationVi: 'Tác giả đề nghị vừa nâng thu nhập vừa đề cao sự cống hiến của bác sĩ và giáo viên.',
      },
      {
        number: 63,
        passage:
          '白酒属于高档消费品，国家对于高档消费品的税收控制得相当严格，况且饮酒过多不利于健康，也不利于社会安定。对白酒征收重税，既可以增加财政税收，又可以减少白酒的消费。因此白酒加税合情合理，没有什么可以争议的。',
        options: {
          A: '对白酒加税是合理的',
          B: '饮酒会使社会不安定',
          C: '白酒是日常消费品',
          D: '高档消费品的税收不合理',
        },
        answer: 'A',
        explanationVi: 'Câu kết đánh giá việc tăng thuế rượu trắng là hợp tình hợp lý.',
      },
      {
        number: 64,
        passage:
          '小王说：“我们这些同学开始工作的年份都差不多，几乎都是一年时间，但有好多人已经坐不住了。也不是说现在的工作真的差到让人做不下去，可就是觉得是时候该换换了。如果继续在同一个单位干下去，肯定没什么出路。”',
        options: {
          A: '小王和他的同学都是同时工作的',
          B: '大家觉得现在的工作都很差',
          C: '大部分同学都想换一份工作',
          D: '没有人会一直在一个单位工作',
        },
        answer: 'C',
        explanationVi: 'Phần lớn bạn học không muốn ở mãi một đơn vị nên có ý định đổi việc.',
      },
      {
        number: 65,
        passage:
          '艾滋病不仅是一种疾病，而且是一个社会问题。之所以是社会问题，是因为在我们没有做好宣传教育等前期准备工作的时候，就已经有好多人得了艾滋病。这种疾病造成了社会恐慌，社会恐慌又来源于无知。可见，最终原因还是大家对艾滋病了解得太少了。',
        options: {
          A: '防治艾滋病是不可能的事情',
          B: '很多人得艾滋病是因为恐慌',
          C: '我们没有对艾滋病进行宣传教育',
          D: '大家对艾滋病恐慌是因为了解不够',
        },
        answer: 'D',
        explanationVi: 'Đoạn cuối truy nguyên nỗi hoảng sợ về AIDS từ việc thiếu hiểu biết.',
      },
      {
        number: 66,
        passage:
          '东方文化比较注重结果，忽视过程。人们注重他人对自己的评价，害怕别人发现自己没成功或是认为自己不成功。所以，不够成功的人往往会给自己一些心理暗示，觉得别人看不起自己，使自己没有面子。',
        options: {
          A: '东方人常常给自己心理暗示',
          B: '东方文化里人们觉得别人看不起自己',
          C: '东方文化注重过程，忽视结果',
          D: '东方人更担心别人认为自己不成功',
        },
        answer: 'D',
        explanationVi: 'Điều họ lo là người khác đánh giá mình chưa thành công.',
      },
      {
        number: 67,
        passage:
          '春节期间由于子女无法回家过年，出现了很多老人过年时没有子女陪伴的现象。其实春节时子女应该回家团聚。一是因为现在大部分都是独生子女，孩子是父母全部的希望；二是由于在外工作的人如果长期不回家，会跟家人渐渐疏远，使父母承受更多的孤独。',
        options: {
          A: '现在的老人过年时都没有子女陪伴',
          B: '只有独生子女过年时才应该回家',
          C: '春节是子女与父母团聚的好机会',
          D: '长期不回家的人会让父母担心',
        },
        answer: 'C',
        explanationVi: 'Tác giả khuyên con cái về nhà sum họp với cha mẹ vào dịp Tết.',
      },
      {
        number: 68,
        passage:
          '对于很多一心为事业的人来说，在办公室停留的时间超过在家里的时间，这是可以理解的。可是，整天没事却一直在办公室里的人，总让人觉得不可理解。现代人把办公室当成家，是一种幸福，也是一种悲哀，毕竟休息也是一种权利，享受家庭生活是人生中不可缺少的一部分。',
        options: {
          A: '没事待在办公室里是为了休息',
          B: '整天在办公室里的人是在工作',
          C: '要把办公室当成自己的家',
          D: '享受家庭生活是很重要的',
        },
        answer: 'D',
        explanationVi: 'Tận hưởng đời sống gia đình được xem là phần không thể thiếu của cuộc đời.',
      },
      {
        number: 69,
        passage:
          '回族人待人诚实，非常有礼貌。当家里来客人时，要走出大门外去迎接。客人进屋时，要主动给客人揭开门帘，让客人先进屋。客人入座后，马上为客人沏上热茶。他们一般不跟客人说“你喝茶吗”、“你吃饭了没有”、“给你做饭吧”，等等。不管是富裕还是困难的家庭，家里只要来了客人，都会热情地备饭，把客人招待好。',
        options: {
          A: '主人在前面引路先进屋',
          B: '客人进屋时自己揭门帘',
          C: '得知客人没吃饭，回族人马上留客人吃饭',
          D: '回族人对客人很热情',
        },
        answer: 'D',
        explanationVi: 'Giàu hay nghèo, gia đình người Hồi đều chu đáo chuẩn bị cơm đãi khách.',
      },
      {
        number: 70,
        passage:
          '章子怡身上体现着一种具有潜力的特殊气质，她在某种程度上代表着中国电影产业的崛起。作为与世界电影结合得最紧密的中国演员之一，章子怡的一系列作品代表着中国电影产业的蓬勃发展。她是将中国电影产业推向世界的形象代言人，而世界电影则透过她接触到更多的中国电影和演员。',
        options: {
          A: '没有章子怡就没有中国的电影产业',
          B: '中国电影发展功劳最大的是章子怡',
          C: '章子怡是中国电影产业的代表人物',
          D: '世界因为章子怡才知道中国电影的',
        },
        answer: 'C',
        explanationVi: 'Bài coi Chương Tử Di là gương mặt tiêu biểu cho sự vươn lên của điện ảnh Trung Quốc.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m08-r-p1',
        rangeLabel: 'Câu 71–74',
        paragraphs: [
          '一只狼出去找食物，找了半天什么都没有找到。这时它经过一户人家，听见房间里有小孩在哭，接着传来一位老奶奶的声音：“别哭啦，你再不听话，就把你扔出去喂狼吃。”狼一听到这句话，心里非常高兴，便蹲在不远的地方等起来。一直等到太阳落山了，也没看见老奶奶把孩子扔出来。晚上，狼已经饿得不行了，便想跑进房间里去，却又听老奶奶说：“快睡吧，别怕，狼来了，咱们就把它杀死煮了吃。”狼听了，吓得赶紧跑回了家。同伴问它有什么收获，它说：“别提了，老奶奶说话不算数，害得我饿了一天。不过多亏我后来跑得快，否则就被煮了！”',
          '别人[[u]]信口开河[[/u]]，你就信以为真，全然不知许多时候人家只是在拿你说事而已。记住，不要让别人的话改变了你正常的工作和生活。',
        ],
        questions: [
          {
            number: 71,
            prompt: '狼为什么很高兴？',
            options: {
              A: '老奶奶说要把小孩喂狼',
              B: '它听见了小孩的声音',
              C: '它吃到了食物',
              D: '太阳就要落山了',
            },
            answer: 'A',
            explanationVi: 'Sói tưởng bà sẽ ném đứa trẻ ra cho mình ăn nên mừng rỡ.',
          },
          {
            number: 72,
            prompt: '狼后来为什么要跑？',
            options: {
              A: '老奶奶要请它进屋',
              B: '它相信了老奶奶的话',
              C: '没有食物可吃',
              D: '后面有人追它',
            },
            answer: 'B',
            explanationVi: 'Sói lại tin lời bà dọa bắt sói nấu ăn nên bỏ chạy.',
          },
          {
            number: 73,
            prompt: '文中画线词语“信口开河”的意思是什么？',
            options: {
              A: '说出了一条河',
              B: '随便乱说',
              C: '天气热，河水里的冰都化开了',
              D: '骗子骗人的方法',
            },
            answer: 'B',
            explanationVi: 'Thành ngữ chỉ lời nói tùy tiện, thiếu căn cứ mà sói lại tin là thật.',
          },
          {
            number: 74,
            prompt: '上文告诉我们一个什么道理？',
            options: {
              A: '要相信别人的话',
              B: '不要随意听信别人的话',
              C: '不能对狼说谎',
              D: '要认真地等待机会',
            },
            answer: 'B',
            explanationVi: 'Chuyện sói chờ cả ngày cho thấy tác hại của việc dễ dàng tin lời người khác.',
          },
        ],
      },
      {
        id: 'hsk5-m08-r-p2',
        rangeLabel: 'Câu 75–78',
        paragraphs: [
          '我爱微笑，并迷上了这种美丽的表情。它灿烂如花，不分四季，不论南北，只要有人的地方就会开放。越是美丽的心灵，微笑之花就开得越美。',
          '善于微笑的人是快乐的，经常微笑的面孔是年轻的。',
          '人生的乐趣，莫过于微笑着面对一切。面对失败和挫折，微笑是乐观与自信，它能给人无限的勇气；面对鲜花和掌声，微笑是谦虚与清醒，它能给人不断进取的力量；面对烦恼和忧愁，微笑是平和与宽容，它能给人快乐开心的心境。',
          '集体的微笑产生和平，他人的微笑体现理解，自我的微笑则是心灵的洗衣机。微笑，体现和谐。一个不会微笑的人，可能拥有地位和金钱，却不一定拥有内心的宁静和真正的幸福，他的生命中一定有遗憾。',
          '鲜花与坎坷相伴，阳光与风雨并存，成功与失败同在。人生不如意的事常常有，就让我们微笑着面对一切吧，让世界在微笑中变得更加和谐、更加美好！',
        ],
        questions: [
          {
            number: 75,
            prompt: '根据上文，下列说法正确的是：',
            options: {
              A: '微笑很美丽',
              B: '微笑是一朵花',
              C: '微笑需要花',
              D: '微笑需要四季',
            },
            answer: 'A',
            explanationVi: 'Câu mở đầu gọi nụ cười là một biểu cảm đẹp.',
          },
          {
            number: 76,
            prompt: '下列哪项不是微笑带给我们的？',
            options: {
              A: '勇气',
              B: '力量',
              C: '开心',
              D: '失败',
            },
            answer: 'D',
            explanationVi: 'Các lợi ích được liệt kê không bao gồm thất bại.',
          },
          {
            number: 77,
            prompt: '一个不会微笑的人，可能不会拥有：',
            options: {
              A: '金钱',
              B: '遗憾',
              C: '地位',
              D: '幸福',
            },
            answer: 'D',
            explanationVi: 'Bài liên hệ việc không biết mỉm cười với nguy cơ thiếu hạnh phúc.',
          },
          {
            number: 78,
            prompt: '上文的主题是什么？',
            options: {
              A: '勇气',
              B: '微笑',
              C: '美好',
              D: '幸福',
            },
            answer: 'B',
            explanationVi: 'Các đoạn đều xoay quanh vẻ đẹp và tác dụng của nụ cười.',
          },
        ],
      },
      {
        id: 'hsk5-m08-r-p3',
        rangeLabel: 'Câu 79–82',
        paragraphs: [
          '一次，我去见一位事业上很有成就的朋友，聊天儿的时候我们谈起了命运。我问：“这个世界到底有没有命运？”他说：“当然有啊。”我再问：“命运究竟是怎么回事？既然命中注定，那奋斗又有什么用？”',
          '他没有直接回答我的问题，而是笑着抓起我的左手，说先看看我的手相，帮我算算命。他给我讲了我手上的生命线、爱情线、事业线等诸如此类的话之后，突然，他对我说：“把手伸好，照我的样子做一个动作。”他的动作就是：举起左手，慢慢地且越来越紧地握起拳头。最后，他问：“握紧了没有？”我有些奇怪，答道：“握紧了。”他又问：“那些命运线在哪里？”我不解地回答：“在我的手里呀。”他再追问：“请问，命运在哪里？”我终于明白：命运在自己的手里！',
          '他很平静地继续说：“不管别人怎么跟你说，不管‘算命先生们’如何给你算，记住，命运在自己的手里，而不是在别人的嘴里。这就是命运。当然，你再看看你自己的拳头，你还会发现你的生命线有一部分还留在外面，没有被握住，它又能告诉我们什么呢？命运绝大部分掌握在自己手里，但还有一部分掌握在‘上天’手里。古往今来，‘奋斗’的意义就在于用一生的努力去把握自己的命运。”',
        ],
        questions: [
          {
            number: 79,
            prompt: '“我”和朋友在谈论什么？',
            options: {
              A: '命运',
              B: '事业',
              C: '算命',
              D: '成就',
            },
            answer: 'A',
            explanationVi: 'Câu đầu xác định đề tài trò chuyện của hai người là số phận.',
          },
          {
            number: 80,
            prompt: '朋友让“我”做什么？',
            options: {
              A: '举起右手',
              B: '请人算命',
              C: '握紧拳头',
              D: '寻找命运',
            },
            answer: 'C',
            explanationVi: 'Người bạn làm mẫu giơ tay trái rồi nắm bàn tay ngày càng chặt.',
          },
          {
            number: 81,
            prompt: '“我”明白了什么？',
            options: {
              A: '“我”的命运不好',
              B: '命运在自己手中',
              C: '“我”会遇到一些困难',
              D: '我们无法掌握命运',
            },
            answer: 'B',
            explanationVi: 'Các đường chỉ nằm trong lòng bàn tay giúp anh hiểu mình nắm vận mệnh.',
          },
          {
            number: 82,
            prompt: '根据上文，下列哪项正确？',
            options: {
              A: '命运掌握在别人嘴里',
              B: '命运是自己手中的生命线',
              C: '命运掌握在自己手里',
              D: '命运是自己说出来的话',
            },
            answer: 'C',
            explanationVi: 'Người bạn nhấn mạnh nỗ lực cá nhân quyết định phần lớn vận mệnh.',
          },
        ],
      },
      {
        id: 'hsk5-m08-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '英国著名科学家焦耳从小就很喜欢物理，他常常自己动手做一些关于电、热之类的实验。',
          '有一年暑假，焦耳和哥哥一起到郊外旅游。聪明的焦耳在玩儿的时候也没有忘记做他的物理实验。他找到一匹残疾的马，由哥哥牵着，自己悄悄躲在后面，用电池将电流连到马身上，想试一试动物在受到电流刺激后的反应。结果，马受到电击后狂跳起来，差一点儿把哥哥踢伤。尽管已经出现了危险，但这丝毫没有影响到焦耳的情绪。他和哥哥又划着船来到湖边，焦耳想在这里试一试回声有多大。他们在枪里塞满了子弹，谁知“砰”的一声，从枪口里窜出一条长长的火苗，烧光了焦耳的眉毛，还差点儿把哥哥吓得掉进湖里。这时，天空乌云密布，电闪雷鸣，刚想上岸躲雨的焦耳发现，每次闪电过后好一会儿才能听见响亮的雷声，这是怎么回事？焦耳顾不得躲雨，拉着哥哥爬上一座山，用表认真记录下每次闪电到雷鸣之间持续的时间。通过不断的学习和认真的观察，他终于发现了一条很重要的物理学定律，成为了一名出色的科学家。',
        ],
        questions: [
          {
            number: 83,
            prompt: '从文中可以看出焦耳是一个什么样的孩子？',
            options: {
              A: '聪明好学',
              B: '喜欢做游戏',
              C: '爱玩儿',
              D: '喜欢爬山',
            },
            answer: 'A',
            explanationVi: 'Joule hay phát hiện vấn đề và tìm hiểu đến nơi đến chốn, cho thấy cậu ham học.',
          },
          {
            number: 84,
            prompt: '焦耳在马身上做了什么实验？',
            options: {
              A: '他把马打伤了',
              B: '他把残疾的马治好了',
              C: '他把电流连到马身上',
              D: '他用电把马电死了',
            },
            answer: 'C',
            explanationVi: 'Trong câu chuyện thí nghiệm với ngựa, chi tiết chính là dòng điện.',
          },
          {
            number: 85,
            prompt: '焦耳想用枪做什么实验？',
            options: {
              A: '电流',
              B: '回声',
              C: '眉毛',
              D: '湖水',
            },
            answer: 'B',
            explanationVi: 'Điều Joule muốn tìm hiểu trong lần thử này là độ lớn của tiếng vang.',
          },
          {
            number: 86,
            prompt: '下雨时焦耳发现了什么？',
            options: {
              A: '雷电',
              B: '打雷有声音',
              C: '闪电过后才有雷声',
              D: '雷声过后才有闪电',
            },
            answer: 'C',
            explanationVi: 'Cậu nhận ra phải một lúc sau khi thấy chớp mới nghe tiếng sấm.',
          },
        ],
      },
      {
        id: 'hsk5-m08-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '追星是青少年从孩子向成人成长过程中生理、心理过程的一种反映，是一种客观、正常的社会现象。',
          '青少年正处于由孩子向成人成长的发展阶段，明星的出现使他们眼前一亮。他们从明星的身上看到了自我实现的希望，所以追随他们、崇拜他们，把他们作为自己的榜样。',
          '追星是青少年寄托希望和理想的一种表现。大多数明星都有一技之长，或在体育方面，或在艺术方面，加上其外表英俊潇洒、美丽动人，年轻人常常被他们吸引，从而在思想、行为和外表等方面去模仿和学习他们。',
          '追星也是广大青少年正常的心理需求和情感表达的需要。青少年时期是生理和心理的重要转型时期。在青少年的眼里，明星是快乐的使者，是美的化身，是最有成就的。他们都向往梦幻般的青春，生活在自己想象的世界中，幻想着自己也能成为明星，成为重要人物，并以此作为生活的目标。',
        ],
        questions: [
          {
            number: 87,
            prompt: '我们应该怎样看待青少年的追星现象？',
            options: {
              A: '客观看待追星',
              B: '阻止追星',
              C: '鼓励追星',
              D: '限制追星',
            },
            answer: 'A',
            explanationVi:
              'Tác giả coi hâm mộ thần tượng là hiện tượng bình thường cần nhìn nhận khách quan.',
          },
          {
            number: 88,
            prompt: '青少年从明星身上看到了什么才使他们追随、崇拜明星？',
            options: {
              A: '自我实现的希望',
              B: '明星的美丽动人',
              C: '明星的一技之长',
              D: '明星的英俊潇洒',
            },
            answer: 'A',
            explanationVi: 'Qua ngôi sao, người trẻ nhìn thấy hy vọng phát huy khả năng của chính mình.',
          },
          {
            number: 89,
            prompt: '下列哪项不是明星身上的优点？',
            options: {
              A: '英俊',
              B: '美丽',
              C: '潇洒',
              D: '梦幻',
            },
            answer: 'D',
            explanationVi: 'Đoạn ba không xếp tính mơ mộng vào những phẩm chất nổi bật của ngôi sao.',
          },
          {
            number: 90,
            prompt: '关于青少年的追星现象，下列选项正确的是：',
            options: {
              A: '这是正常的心理需求',
              B: '这是叛逆的表现',
              C: '这是不爱学习的表现',
              D: '这是快乐的表现',
            },
            answer: 'A',
            explanationVi: 'Câu kết coi sự hâm mộ là nhu cầu tâm lý và biểu đạt tình cảm bình thường.',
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
        words: ['社会的', '国家的', '关系到', '安定', '公平'],
        acceptedAnswers: ['社会的公平关系到国家的安定。'],
        explanationVi:
          '“关系到” nối điều có ảnh hưởng với điều chịu ảnh hưởng. Ghép “社会的公平” và “国家的安定” thành hai cụm danh từ.',
      },
      {
        number: 92,
        words: ['他', '我见过的', '是', '懂事的', '最', '孩子'],
        acceptedAnswers: ['他是我见过的最懂事的孩子。'],
        explanationVi:
          'Sau “是”, “我见过的” giới hạn phạm vi so sánh. “最” đứng trước “懂事的” để bổ nghĩa cho “孩子”.',
      },
      {
        number: 93,
        words: ['在家里', '孩子', '可', '关', '把', '不好'],
        acceptedAnswers: ['把孩子关在家里可不好。'],
        explanationVi:
          '“把孩子关在家里” là hành động được nhận xét. “可” đứng trước “不好” để nhấn mạnh rằng làm vậy là không tốt.',
      },
      {
        number: 94,
        words: ['生活', '亏', '吃点儿', '算不得', '中', '什么'],
        acceptedAnswers: ['生活中吃点儿亏算不得什么。'],
        explanationVi:
          '“生活中” nêu phạm vi. “吃点儿亏” là chịu thiệt một chút, còn “算不得什么” nghĩa là chẳng đáng kể.',
      },
      {
        number: 95,
        words: ['生', '自己', '什么', '和', '你', '气'],
        acceptedAnswers: ['你和自己生什么气？'],
        explanationVi:
          '“生气” là động từ ly hợp, có thể đặt “什么” ở giữa để hỏi vặn. “和自己” chỉ đối tượng mà người nói giận.',
      },
      {
        number: 96,
        words: ['这件事', '成功', '呢', '能否', '到底'],
        acceptedAnswers: ['这件事到底能否成功呢？'],
        explanationVi:
          '“到底” nhấn mạnh điều muốn biết. “能否” đã bao hàm cả hai khả năng được hay không, cuối câu thêm “呢”.',
      },
      {
        number: 97,
        words: ['弄脏', '他的', '被', '人', '了', '新鞋'],
        acceptedAnswers: ['他的新鞋被人弄脏了。'],
        explanationVi:
          '“他的新鞋” là vật chịu tác động, sau “被” là tác nhân “人”. “弄脏了” nêu kết quả đôi giày đã bị làm bẩn.',
      },
      {
        number: 98,
        words: ['她', '上', '比', '不', '你的', '能力'],
        acceptedAnswers: ['你的能力比不上她。'],
        explanationVi:
          'Ghép “比不上” thành bổ ngữ khả năng phủ định, nghĩa là không bằng. Hai vế của phép so sánh đứng hai bên cụm này.',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。',
      keywords: ['客户', '谈判', '利益', '顺利', '满意'],
      sampleEssay:
        '今天，我们公司与客户进行了长达三个小时的谈判。谈判过程很顺利，取得了很大的进展，谈判内容保证了双方的利益。谈判双方在很多问题上都达成了一致，大家都很满意。',
      sampleTranslationVi:
        'Hôm nay, công ty chúng tôi đã đàm phán với khách hàng suốt ba tiếng đồng hồ. Cuộc đàm phán diễn ra thuận lợi, đạt được nhiều tiến triển và bảo đảm lợi ích của cả hai bên. Hai bên đã nhất trí về nhiều vấn đề, ai cũng rất hài lòng.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m08-q100.webp',
      imageAlt: 'Cận cảnh bàn tay đưa lên gần tai, phía sau là một gương mặt mờ.',
      sceneHintVi:
        'Từ chi tiết bàn tay và gương mặt, có thể kể một khoảnh khắc làm đẹp hoặc chia sẻ suy nghĩ của bạn về vẻ đẹp.',
      sampleEssay:
        '每个人都希望拥有美丽，然而每个人对美的追求却是不同的。有的人追求外表的美，因此想通过整容、减肥达到美的目的；还有一些人追求心里的美，他们用自己内心的真诚跟别人沟通。',
      sampleTranslationVi:
        'Ai cũng mong mình đẹp, song mỗi người theo đuổi cái đẹp theo một cách riêng. Có người chú trọng ngoại hình nên muốn làm đẹp bằng phẫu thuật thẩm mỹ hoặc giảm cân. Có người lại hướng tới vẻ đẹp tâm hồn và giao tiếp với người khác bằng sự chân thành từ đáy lòng.',
    },
  },
};
