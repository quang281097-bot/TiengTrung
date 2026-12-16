import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M10_EXAM: Hsk5Exam = {
  id: 'hsk5-m10',
  code: 'HSK5-M10',
  title: 'Đề thi thử HSK 5 · Mô phỏng 10 (HSK5-M10)',
  subtitle:
    'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 10',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m10.mp3',
  pdfDriveUrl: '',
  mp3DriveUrl: '',
  sectionDurationsSec: {
    listening: 30 * 60 + 51,
    reading: 45 * 60,
    writing: 40 * 60,
  },
  listening: {
    totalQuestions: 45,
    groups: [
      {
        id: 'hsk5-m10-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '学校',
              B: '车站',
              C: '邮局',
              D: '商店',
            },
            answer: 'B',
            transcript: [
              '男：请问255路公交车在哪儿？我想去辽宁大学。',
              '女：就在前面，你也可以坐236路公交车，就在这里等。',
            ],
            questionPrompt: '问：他们最可能在什么地方？',
            explanationVi:
              '“你也可以坐236路公交车，就在这里等” — Người chỉ đường nói cứ đứng đây đợi xe buýt 236 nên họ ở trạm xe.',
          },
          {
            number: 2,
            part: 1,
            options: {
              A: '男的有条围巾',
              B: '女的手很巧',
              C: '女的送丽云一条围巾',
              D: '围巾不是女的织的',
            },
            answer: 'D',
            transcript: ['男：你戴的围巾是你自己织的吗？真漂亮！', '女：我哪有这巧手啊？是丽云送给我的。'],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi:
              '“我哪有这巧手啊？是丽云送给我的” — Cô tự nhận không khéo tay và nói khăn do Lệ Vân tặng.',
          },
          {
            number: 3,
            part: 1,
            options: {
              A: '小丽觉得天气不冷',
              B: '小丽非常爱美',
              C: '男朋友比美丽重要',
              D: '小丽长得很漂亮',
            },
            answer: 'B',
            transcript: [
              '男：今天都零下20度了，小丽怎么还穿那么少啊？',
              '女：这不是有了男朋友了嘛，在她眼里美丽比什么都重要。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi:
              '“在她眼里美丽比什么都重要” — Tiểu Lệ mặc ít vì với cô cái đẹp quan trọng hơn mọi thứ.',
          },
          {
            number: 4,
            part: 1,
            options: {
              A: '冬天的西瓜不好吃',
              B: '现在生活水平提高了',
              C: '西瓜和过去不一样',
              D: '没有想不到的事情',
            },
            answer: 'B',
            transcript: [
              '男：冬天还能吃到西瓜，真是幸福啊！',
              '女：现在和过去可不一样了，只有想不到的，没有做不到的。',
            ],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi:
              '“现在和过去可不一样了，只有想不到的，没有做不到的” — So sánh những điều nay làm được với trước kia hàm ý mức sống đã nâng cao.',
          },
          {
            number: 5,
            part: 1,
            options: {
              A: '她爸爸的耳朵不好',
              B: '爸爸不听女的的话',
              C: '她爸爸耳边有风',
              D: '男的也喜欢喝酒',
            },
            answer: 'B',
            transcript: [
              '男：我昨天晚上又看见你爸爸跟老李在一起喝酒了，你说说他啊！',
              '女：还是你来说吧，我说了多少遍了，全当耳旁风。',
            ],
            questionPrompt: '问：女的为什么让男的说？',
            explanationVi: '“当耳旁风” nghĩa là bỏ ngoài tai, bố không nghe lời cô nhắc.',
          },
          {
            number: 6,
            part: 1,
            options: {
              A: '女的是歌星',
              B: '女的在道歉',
              C: '女的昨天回来晚了',
              D: '女的在练习唱歌',
            },
            answer: 'D',
            transcript: [
              '男：你就不能安静一会儿吗？学几天唱歌就把自己当歌星啦？',
              '女：你就知道说我，昨天晚上是谁半夜才回来的？',
            ],
            questionPrompt: '问：关于女的，下列哪项正确？',
            explanationVi:
              '“学几天唱歌就把自己当歌星啦” — Anh trêu mới học hát mấy hôm đã tưởng mình là ca sĩ, tức cô đang tập hát.',
          },
          {
            number: 7,
            part: 1,
            options: {
              A: '向女的道歉',
              B: '想和女的一起吃饭',
              C: '批评女的',
              D: '跟女的吵架',
            },
            answer: 'A',
            transcript: [
              '男：这件事是我不好，真是太过意不去了，有空儿请你吃饭。',
              '女：看你说的，哪有那么严重啊，我早就忘了。',
            ],
            questionPrompt: '问：男的在做什么？',
            explanationVi:
              '“这件事是我不好，真是太过意不去了，有空儿请你吃饭” — Anh nhận lỗi và ngỏ ý mời cơm để bày tỏ lời xin lỗi.',
          },
          {
            number: 8,
            part: 1,
            options: {
              A: '英语',
              B: '俄语',
              C: '汉语',
              D: '韩语',
            },
            answer: 'B',
            transcript: [
              '男：原来只知道你会说汉语、韩语和日语，没想到你的英语说得也这么流利。',
              '女：您过奖了，我的俄语可远不如您呢！',
            ],
            questionPrompt: '问：女的觉得自己哪门语言不太好？',
            explanationVi:
              '“我的俄语可远不如您呢” — Cô tự nhận khả năng tiếng Nga còn thua xa người đối thoại.',
          },
          {
            number: 9,
            part: 1,
            options: {
              A: '毕业生对工作的要求',
              B: '如何提高自己的能力',
              C: '人总不切实际地幻想',
              D: '大学生没有能力',
            },
            answer: 'A',
            transcript: [
              '男：现在有些大学生，刚毕业就想找一份高收入的工作，太不切实际了。',
              '女：可不是嘛！他们也不想想怎么样才能提高自己的能力。',
            ],
            questionPrompt: '问：他们在谈论什么？',
            explanationVi:
              '“现在有些大学生，刚毕业就想找一份高收入的工作，太不切实际了” — Anh chê mong muốn lương cao ngay khi mới tốt nghiệp là thiếu thực tế.',
          },
          {
            number: 10,
            part: 1,
            options: {
              A: '美国',
              B: '网上',
              C: '家里',
              D: '宾馆',
            },
            answer: 'B',
            transcript: [
              '男：你跟谁聊天儿呢？这么高兴。',
              '女：我的一个美国朋友，好久不见了，今天上网正好看见他了。',
            ],
            questionPrompt: '问：女的在什么地方看见了朋友？',
            explanationVi:
              '“今天上网正好看见他了” — Cô gặp bạn khi lên mạng hôm nay nên cuộc trò chuyện diễn ra trực tuyến.',
          },
          {
            number: 11,
            part: 1,
            options: {
              A: '吃饭去了',
              B: '旅游去了',
              C: '运动去了',
              D: '减肥去了',
            },
            answer: 'B',
            transcript: [
              '男：我这个人啊，旅游的时候就爱吃东西，你看又胖了。',
              '女：我正好和你相反，一累什么都不想吃。',
            ],
            questionPrompt: '问：男的干什么去了？',
            explanationVi:
              '“旅游的时候就爱吃东西，你看又胖了” — Lời bình lại tăng cân vì thích ăn khi du lịch cho biết người đó vừa đi chơi xa.',
          },
          {
            number: 12,
            part: 1,
            options: {
              A: '晚上',
              B: '早上',
              C: '中午',
              D: '下午',
            },
            answer: 'A',
            transcript: ['女：别看电视了，早点儿睡吧，都快12点了。', '男：明天是星期六，一会儿还有球赛呢。'],
            questionPrompt: '问：现在可能是什么时候？',
            explanationVi:
              '“别看电视了，早点儿睡吧，都快12点了” — Sắp mười hai giờ và được giục đi ngủ nên là ban đêm.',
          },
          {
            number: 13,
            part: 1,
            options: {
              A: '她最喜欢喝鸡汤',
              B: '鸡汤洒在她身上了',
              C: '她被雨淋湿了',
              D: '她的伞在家里',
            },
            answer: 'C',
            transcript: [
              '男：你怎么淋得像落汤鸡似的？早上告诉你带伞了啊。',
              '女：别提了，我把伞忘在办公室了。',
            ],
            questionPrompt: '问：关于女的，可以知道什么？',
            explanationVi: '“落汤鸡” ví dáng vẻ ướt sũng sau khi mắc mưa.',
          },
          {
            number: 14,
            part: 1,
            options: {
              A: '医生和病人',
              B: '妈妈和儿子',
              C: '老师和学生',
              D: '顾客和售货员',
            },
            answer: 'B',
            transcript: [
              '男：妈妈，这中药也太苦了，我实在是不想再喝了。',
              '女：听话！你上课的时候不是学过吗？越苦的药越能治病。',
            ],
            questionPrompt: '问：他们是什么关系？',
            explanationVi: '“妈妈，这中药也太苦了” — Người con than thuốc đắng và trực tiếp gọi mẹ.',
          },
          {
            number: 15,
            part: 1,
            options: {
              A: '加班',
              B: '看电影',
              C: '正常上班',
              D: '在家休息',
            },
            answer: 'C',
            transcript: [
              '男：圣诞节你有什么安排？一起看电影怎么样？',
              '女：圣诞节是星期三，我得上班啊。真想那天在家休息。',
            ],
            questionPrompt: '问：女的圣诞节有什么安排？',
            explanationVi: '“我得上班啊” — Cô nói vẫn phải đi làm nên Giáng sinh vẫn theo lịch bình thường.',
          },
          {
            number: 16,
            part: 1,
            options: {
              A: '要送小王红色的包',
              B: '要替小王拿包',
              C: '要给小王一些礼金',
              D: '要还小王钱',
            },
            answer: 'C',
            transcript: [
              '男：听说小王要结婚了，妻子是他的高中同学。',
              '女：是吗？这我可得给他个大红包，好好儿祝贺一下。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi: '“给他个大红包” — Cô định mừng cưới Tiểu Vương bằng một phong bao đỏ lớn.',
          },
          {
            number: 17,
            part: 1,
            options: {
              A: '上课去了',
              B: '上夜班去了',
              C: '在家待着',
              D: '逛街去了',
            },
            answer: 'B',
            transcript: [
              '男：不好意思，又得麻烦你帮我带孩子了，他妈妈上夜班去了。',
              '女：不用客气呀，我在家也是闲着，你好好儿上课吧。',
            ],
            questionPrompt: '问：孩子的妈妈干什么去了？',
            explanationVi: '“他妈妈上夜班去了” — Câu trả lời xác nhận mẹ cậu bé đã đi làm ca đêm.',
          },
          {
            number: 18,
            part: 1,
            options: {
              A: '女的只会做两个菜',
              B: '菜只炒了两下',
              C: '女的做菜很好吃',
              D: '菜还没有熟',
            },
            answer: 'C',
            transcript: ['男：真没想到啊，你做饭还真有两下子。', '女：是吗？那就经常到我家来吃饭吧。'],
            questionPrompt: '问：男的是什么意思？',
            explanationVi: '“有两下子” khen cô có tài, ở đây là tài nấu ăn.',
          },
          {
            number: 19,
            part: 1,
            options: {
              A: '这种水果很漂亮',
              B: '女的不想吃饭',
              C: '女的喜欢这种水果',
              D: '这种水果很好吃',
            },
            answer: 'D',
            transcript: [
              '男：这种水果虽然看上去不好看，可是吃起来味道好极了！',
              '女：可是我一看见它就什么胃口都没有了。',
            ],
            questionPrompt: '问：根据对话，下列哪项正确？',
            explanationVi:
              '“可是吃起来味道好极了” — Lời nhận xét hương vị rất tuyệt cho thấy loại quả này ăn ngon.',
          },
          {
            number: 20,
            part: 1,
            options: {
              A: '37岁',
              B: '35岁',
              C: '39岁',
              D: '32岁',
            },
            answer: 'B',
            transcript: [
              '女：王老师都37岁了，真看不出来啊。',
              '男：可不是，我还以为她不到30呢，结果比我姐姐还大两岁。',
            ],
            questionPrompt: '问：男的的姐姐多大了？',
            explanationVi: '“比我姐姐还大两岁” — Thầy Vương 37 tuổi, hơn chị anh hai tuổi nên chị 35.',
          },
        ],
      },
      {
        id: 'hsk5-m10-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: {
              A: '开车',
              B: '坐地铁',
              C: '走路',
              D: '坐公交车',
            },
            answer: 'B',
            transcript: [
              '女：今天天气真好啊！我们开车去湖边玩儿吧。',
              '男：现在都提倡环保，我们还是坐公交车去吧，走走还能锻炼身体。',
              '女：你今天怎么了？平时你不都是开车上班的吗？',
              '男：我刚才看电视了，从明天起我就坐地铁上班了。',
            ],
            questionPrompt: '问：男的明天怎么去上班？',
            explanationVi:
              '“从明天起我就坐地铁上班了” — Anh nói rõ từ ngày mai sẽ đi làm bằng tàu điện ngầm.',
          },
          {
            number: 22,
            part: 2,
            options: {
              A: '游泳可以减肥',
              B: '男的不会游泳',
              C: '女的不想学游泳',
              D: '女的决定学游泳',
            },
            answer: 'A',
            transcript: [
              '女：听说你最近学游泳了？',
              '男：是啊，你也学学吧。游泳不仅可以锻炼身体，还能减肥呢。',
              '女：我也想学，可是我平时工作太忙了，根本没有时间呀。',
              '男：你可以晚上或者周末去学，凭你的能力一定很快就能学会。',
            ],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi:
              '“游泳不仅可以锻炼身体，还能减肥呢” — Sau lợi ích rèn luyện sức khỏe, người nói bổ sung bơi còn giúp giảm cân.',
          },
          {
            number: 23,
            part: 2,
            options: {
              A: '没开运动会男的很难过',
              B: '今天没有戏剧表演',
              C: '学校需要一个体育馆',
              D: '今天的天气不好',
            },
            answer: 'D',
            transcript: [
              '女：昨天的运动会因为下雨取消了，你觉得今天能开吗？',
              '男：我看今天的天儿啊，十有八九是没戏。',
              '女：真是，要是学校有个体育馆就好了，能在屋子里面开运动会。',
              '男：那得盖多大的一个体育馆才能容下我们这么多人啊！',
            ],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi:
              '“我看今天的天儿啊，十有八九是没戏” — Nhận định khó tổ chức được hội thao cho thấy thời tiết hôm nay không thuận lợi.',
          },
          {
            number: 24,
            part: 2,
            options: {
              A: '同事',
              B: '恋人',
              C: '夫妻',
              D: '上下级',
            },
            answer: 'C',
            transcript: [
              '男：听说小刘要当经理了，他真是没白努力呀！',
              '女：可不是，他自身条件很好，还经常帮助同事和领导干活，特别受大家欢迎。',
              '男：看来只有付出才能得到回报，我们一起努力吧。',
              '女：好，只要我们肯努力，我相信咱俩的日子会越过越好的。',
            ],
            questionPrompt: '问：他们可能是什么关系？',
            explanationVi:
              '“好，只要我们肯努力，我相信咱俩的日子会越过越好的” — Hai người cùng bàn cách cải thiện đời sống chung, phù hợp quan hệ vợ chồng.',
          },
          {
            number: 25,
            part: 2,
            options: {
              A: '高兴',
              B: '害怕',
              C: '伤心',
              D: '生气',
            },
            answer: 'D',
            transcript: [
              '男：明天我们要去参加婷婷的生日聚会，你给她买礼物了吗？',
              '女：还没有呢，不是说好了今天下午和你一起去吗？顺便给你买条领带。',
              '男：不好意思，下午公司有个紧急会议，你找璐璐和你一起去吧。',
              '女：每次想和你一起上街你就有各种理由，不想去就直说！',
            ],
            questionPrompt: '问：女的是什么态度？',
            explanationVi:
              '“每次想和你一起上街你就有各种理由，不想去就直说” — Cô trách lần nào anh cũng viện cớ từ chối đi cùng, giọng đầy tức giận.',
          },
          {
            number: 26,
            part: 2,
            options: {
              A: '女的没有钱',
              B: '玛丽长得很难看',
              C: '玛丽可能有点儿胖',
              D: '男的不想给玛丽买衣服',
            },
            answer: 'C',
            transcript: [
              '女：你觉得这件衣服怎么样？玛丽穿上一定特别好看。',
              '男：这件衣服样式不错，可是我觉得适合身材苗条的人穿，再看看别的吧。',
              '女：那这件深绿色的呢？像她那样皮肤白的人穿应该不错。',
              '男：这件还可以，不过，你先看看价钱之后再决定。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              '“可是我觉得适合身材苗条的人穿，再看看别的吧” — Lời khuyên xem mẫu khác vì áo chỉ hợp dáng thon gợi ý Mary có thể hơi đẫy đà.',
          },
          {
            number: 27,
            part: 2,
            options: {
              A: '哈尔滨',
              B: '海南',
              C: '女的家',
              D: '哪儿都不去',
            },
            answer: 'D',
            transcript: [
              '女：我打算今年冬天去海南旅游。听说12月的海南就像我们这儿的夏天一样。',
              '男：我觉得冬天要去就去更冷的地方，比如哈尔滨，那儿的冰灯可漂亮了！',
              '女：哈尔滨多冷啊！我可怕冻感冒了。还是海南好，冬天也可以到海里游泳。',
              '男：其实，去哪儿都不如在家好，不冷不热还省钱！',
            ],
            questionPrompt: '问：男的想去什么地方？',
            explanationVi:
              '“其实，去哪儿都不如在家好，不冷不热还省钱” — Anh thấy ở nhà dễ chịu lại tiết kiệm nên chẳng định đi đâu.',
          },
          {
            number: 28,
            part: 2,
            options: {
              A: '男的总为女的操心',
              B: '男的这次没带护照',
              C: '男的要去机场',
              D: '男的没赶上飞机',
            },
            answer: 'C',
            transcript: [
              '女：都11点半了，你快点儿行吗？',
              '男：这就走，你急什么啊？要不是上次你催我，我也不会忘带护照。',
              '女：你还怨上我了，你早干什么去了？这么大的人了还总让我操心。',
              '男：好了，好了，我错了。飞机还有两个小时才起飞呢。',
            ],
            questionPrompt: '问：关于男的，下列哪项正确？',
            explanationVi:
              '“飞机还有两个小时才起飞呢” — Anh nhắc giờ cất cánh còn cách hai tiếng, cho thấy đích đến là sân bay.',
          },
          {
            number: 29,
            part: 2,
            options: {
              A: '认为生活是不美的',
              B: '看小说看得很慢',
              C: '要向男的好好儿学习',
              D: '觉得郭敬明的小说好',
            },
            answer: 'D',
            transcript: [
              '女：郭敬明的这本小说写得非常好。我一口气全看完了。',
              '男：好是好，但是你不觉得最后的结局太令人伤感了吗？',
              '女：其实，生活就是这样不完美，不过总体上生活还是很美的。',
              '男：真不愧是学文学的，以后我得好好儿向你学习。',
            ],
            questionPrompt: '问：关于女的，下列哪项正确？',
            explanationVi: '“这本小说写得非常好” — Cô khen cuốn tiểu thuyết và đọc liền một mạch đến hết.',
          },
          {
            number: 30,
            part: 2,
            options: {
              A: '手机被偷了',
              B: '去参加同学聚会了',
              C: '和妻子吵架了',
              D: '去北京出差了',
            },
            answer: 'D',
            transcript: [
              '女：你最近忙什么呢？打电话家里没人接，打手机还关机。',
              '男：我去北京出差了，天天开会，手机忘了带了。',
              '女：那就好，我还以为又和你妻子吵架了呢。明天咱们同学聚会，你一定得来哦。',
              '男：没问题。我还给大家带了一些北京特产。',
              '女：你太客气了。还是老班长关心大家啊！',
            ],
            questionPrompt: '问：关于男的，下列哪项正确？',
            explanationVi:
              '“我去北京出差了，天天开会，手机忘了带了” — Anh giải thích đã đi công tác Bắc Kinh và ngày nào cũng họp.',
          },
        ],
      },
      {
        id: 'hsk5-m10-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '昨天，记者在超市卖水果的地方看到了一个特别贵的苹果，标价8800元，大小与一个排球差不多，又红又亮，大概1.5公斤重。苹果上面还有图画，非常漂亮。这个“天价苹果”是从日本最著名的苹果产地一青森县空运过来的。据介绍，像这种8800元一个的苹果在培育期间，一棵树上一般只能结两个苹果，其余不符合标准的苹果会被果农摘掉。更费力的是，每个苹果在刚结出的时候就开始贴膜，要经过一百次以上的换膜，才能得到苹果上各种美丽的图案。这种苹果有一个其他苹果都没有的优点，就是它在常温下可以保存半年，这样我们就不用担心吃不了会浪费的问题了。',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: {
              A: '8800元',
              B: '8000元',
              C: '800元',
              D: '880元',
            },
            answer: 'A',
            questionPrompt: '31. 这个“天价苹果”多少钱一个？',
            explanationVi: '“标价8800元” — Giá niêm yết được nêu cho một quả là 8.800 tệ.',
          },
          {
            number: 32,
            part: 2,
            options: {
              A: '一个排球',
              B: '一个网球',
              C: '一个篮球',
              D: '一个乒乓球',
            },
            answer: 'A',
            questionPrompt: '32. 这个苹果的大小和什么差不多？',
            explanationVi:
              '“大小与一个排球差不多” — Kích cỡ quả táo được so trực tiếp với một quả bóng chuyền.',
          },
          {
            number: 33,
            part: 2,
            options: {
              A: '半年',
              B: '一年',
              C: '三个月',
              D: '五个月',
            },
            answer: 'A',
            questionPrompt: '33. 这种苹果常温下可以保存多久？',
            explanationVi:
              '“就是它在常温下可以保存半年” — Ở nhiệt độ thường loại táo này có thể giữ được nửa năm.',
          },
        ],
      },
      {
        id: 'hsk5-m10-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '一个房子如果窗户破了，没有人去修补，过不了多久，其他的窗户也会莫名其妙地被人打破。一面墙，如果出现一些涂鸦没有被清洗掉，很快，墙上就会布满乱七八糟的东西。一个很干净的地方，人们不好意思丢垃圾，但是一旦地上有垃圾出现之后，人们就会毫不犹豫地扔，丝毫不觉羞愧。一扇窗户被打破，如果没有修复，将会导致更多的窗户被打破，甚至整栋楼被拆毁。由美国政治学家威尔逊和犯罪学家凯琳观察总结的“破窗理论”指出，环境可以对一个人产生强烈的影响。',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: {
              A: '房子因刮风下雨而倒塌',
              B: '其他的窗户也会被打破',
              C: '房子被认为危险而拆除',
              D: '房子里的东西很快被偷走',
            },
            answer: 'B',
            questionPrompt: '34. 如果一个房子窗户破了，没有人去修补，会有什么后果？',
            explanationVi:
              '“其他的窗户也会莫名其妙地被人打破” — Cửa sổ vỡ để lâu không sửa khiến những cửa khác cũng bị đập vỡ.',
          },
          {
            number: 35,
            part: 2,
            options: {
              A: '破窗效应',
              B: '玻璃效应',
              C: '窗户效应',
              D: '房子效应',
            },
            answer: 'A',
            questionPrompt: '35. 下列哪项最适合做上文的题目？',
            explanationVi:
              '“破窗理论” — Toàn bài dùng hiện tượng cửa sổ vỡ để giải thích ảnh hưởng của môi trường.',
          },
          {
            number: 36,
            part: 2,
            options: {
              A: '有强烈影响',
              B: '有负面影响',
              C: '影响不大',
              D: '没有影响',
            },
            answer: 'A',
            questionPrompt: '36. 根据“破窗理论”，环境对一个人的影响怎么样？',
            explanationVi:
              '“环境可以对一个人产生强烈的影响” — Kết luận nhấn mạnh môi trường có tác động mạnh tới từng người.',
          },
        ],
      },
      {
        id: 'hsk5-m10-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '牛顿研究学问非常专心。有一次，朋友请他到家里吃饭。吃饭的时候，他想起自己家中有瓶好酒，于是告诉朋友等一下，自己回家取酒。可是，这位朋友左等右等，就是不见牛顿回来，只好去看看发生了什么事情。原来牛顿在回家的路上，突然想起了一项实验的做法，到家后，就走进实验室做起了实验，把取酒和朋友吃饭的事忘得一干二净。又有一次，他饿了，想煮一个鸡蛋吃。他一边想问题，一边把鸡蛋放进锅里。等问题解决了，想吃鸡蛋时，揭开锅盖一看，里面放的竟然是自己的手表。',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: {
              A: '想回家去取酒',
              B: '想回家做实验',
              C: '想回家吃鸡蛋',
              D: '想回家取手表',
            },
            answer: 'A',
            questionPrompt: '37. 牛顿为什么回家？',
            explanationVi:
              '“于是告诉朋友等一下，自己回家取酒” — Ban đầu Newton bảo bạn đợi để ông về nhà lấy rượu.',
          },
          {
            number: 38,
            part: 2,
            options: {
              A: '在家吃饭了',
              B: '在家做起了实验',
              C: '在家吃鸡蛋了',
              D: '他把手表煮了',
            },
            answer: 'B',
            questionPrompt: '38. 牛顿为什么很久没回来？',
            explanationVi:
              '“走进实验室做起了实验” — Trên đường nghĩ ra cách làm thí nghiệm, về đến nhà ông mải làm quên hẹn.',
          },
          {
            number: 39,
            part: 2,
            options: {
              A: '热情的人',
              B: '爱喝酒的人',
              C: '专心工作的人',
              D: '马虎的人',
            },
            answer: 'C',
            questionPrompt: '39. 牛顿是一个什么样的人？',
            explanationVi:
              '“牛顿研究学问非常专心” — Việc quên cả lấy rượu lẫn chuyện ăn uống cho thấy ông đặc biệt chuyên tâm.',
          },
        ],
      },
      {
        id: 'hsk5-m10-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '有人说大学生应该住在学校里才能体会到真正的大学生活。住在学校里不但能经常和同学们交流，而且还能很方便地参加学校的各种活动。另外，学校里的学习气氛也很好，晚上没有课的时候可以随时到教室上自习。但是住在学校里虽然花钱少，也有很多不方便的地方。比如，学校宿舍里没有冰箱、洗衣机，自己洗衣服实在太麻烦。最不方便的是，在学校里你必须和其他人共用一个房间。大家性格不一样，生活习惯不一样，长期生活在一起，容易产生不愉快。',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: {
              A: '大学生学习',
              B: '大学生住宿',
              C: '大学生洗衣服',
              D: '大学生相处',
            },
            answer: 'B',
            questionPrompt: '40. 上文主要谈论了什么问题？',
            explanationVi: '“大学生应该住在学校里” — Bài phân tích các lựa chọn chỗ ở của sinh viên đại học.',
          },
          {
            number: 41,
            part: 2,
            options: {
              A: '能经常和同学们交流',
              B: '方便到教室上自习',
              C: '方便参加各种活动',
              D: '在学校住宿费用很高',
            },
            answer: 'D',
            questionPrompt: '41. 下列哪项不是住在学校的好处？',
            explanationVi:
              '“但是住在学校里虽然花钱少” — Bài nói ở trường ít tốn tiền nên nhận định chi phí cao là phương án cần loại.',
          },
          {
            number: 42,
            part: 2,
            options: {
              A: '和别人用一个房间',
              B: '宿舍里没有洗衣机',
              C: '宿舍里没有冰箱',
              D: '不方便和同学沟通',
            },
            answer: 'A',
            questionPrompt: '42. 住在学校里最不方便的是什么？',
            explanationVi:
              '“最不方便的是，在学校里你必须和其他人共用一个房间” — Bất tiện lớn nhất được nêu là phải dùng chung phòng với người khác.',
          },
        ],
      },
      {
        id: 'hsk5-m10-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '英国一家超市最近宣布，禁止顾客穿睡衣或光脚购物。这是英国第一家对顾客穿着作出规定的超市。据英国《每日邮报》28日报道，由于越来越多的顾客，尤其是年轻女性经常身穿睡衣在超市购物，所以这家超市在入口处贴出了这样的通知。通知上写着：“为避免给他人造成不便，希望您能文明穿衣，禁止光脚或身穿睡衣。”但超市一名工作人员说：“我们的穿衣规定不是必须遵守的，只是不希望看到顾客身穿睡衣购物，因为这样有可能会使其他人感到不方便。”',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: {
              A: '禁止不穿袜子购物',
              B: '禁止年轻女性购物',
              C: '禁止身穿睡衣购物',
              D: '禁止穿着拖鞋购物',
            },
            answer: 'C',
            questionPrompt: '43. 这家超市作出了一个什么样的规定？',
            explanationVi:
              '“为避免给他人造成不便，希望您能文明穿衣，禁止光脚或身穿睡衣” — Thông báo ở lối vào yêu cầu khách tránh mặc đồ ngủ khi mua sắm.',
          },
          {
            number: 44,
            part: 2,
            options: {
              A: '光脚购物容易生病',
              B: '女性顾客觉得不礼貌',
              C: '到超市购物的人减少了',
              D: '其他购物者感到不方便',
            },
            answer: 'D',
            questionPrompt: '44. 为什么这家超市会有这样的规定？',
            explanationVi:
              '“因为这样有可能会使其他人感到不方便” — Siêu thị giải thích cách ăn mặc ấy có thể gây bất tiện cho khách khác.',
          },
          {
            number: 45,
            part: 2,
            options: {
              A: '这家超市不欢迎穷人',
              B: '女性都喜欢穿睡衣购物',
              C: '这条规定不是必须遵守的',
              D: '穿睡衣购物并不影响别人',
            },
            answer: 'C',
            questionPrompt: '45. 根据上文，下列哪项正确？',
            explanationVi: '“不是必须遵守的” — Nhân viên nói rõ quy định trang phục này không bắt buộc.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m10-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '很久以前，有一位非常有名的小提琴家，在 __46__ 演奏会上表演时，他拉着拉着，G弦忽然 __47__。但是，当时他并没有停止演奏。他立刻换了一首曲子， __48__ 为在场的观众演奏。这首曲子从头到尾可以不用G弦。没想到的是，观众很喜欢这首曲子，他表演得非常成功，观众给了他热烈的掌声。他的这首曲子也流传至今，成了世界名曲。',
        ],
        questions: [
          {
            number: 46,
            options: {
              A: '一次',
              B: '每次',
              C: '几次',
              D: '这次',
            },
            answer: 'A',
            explanationVi: 'Truyện kể sự cố trong một buổi biểu diễn cụ thể nên dùng “一次”.',
          },
          {
            number: 47,
            options: {
              A: '开了',
              B: '跑了',
              C: '关了',
              D: '断了',
            },
            answer: 'D',
            explanationVi: 'Dây đàn bị đứt khiến nghệ sĩ phải đổi sang bản không cần dây G, nên chọn “断了”.',
          },
          {
            number: 48,
            options: {
              A: '担心',
              B: '继续',
              C: '不能',
              D: '愿意',
            },
            answer: 'B',
            explanationVi: 'Ông không dừng lại mà đổi bản nhạc để tiếp tục biểu diễn, nên chọn “继续”.',
          },
        ],
      },
      {
        id: 'hsk5-m10-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '爱神和恶鬼一起来到人间。春天的时候，他们一起去花园游玩。爱神说：“啊！这么漂亮的鲜花，真美啊！”恶鬼说：“美什么呀？我怎么不 __49__？而且那花朵的下面还有刺呢！”',
          '夏天到了，他们一起去山林游玩。爱神说：“瞧，多么美好的 __50__ 呀！”恶鬼说：“美好什么？那树上还有虫子呢！”',
          '秋天，他们一起到田野游玩。看到 __51__ 孩子在做游戏，爱神说：“看，多可爱的孩子呀！”恶鬼说：“我可不这么认为，一群孩子吵吵闹闹， __52__。”',
          '冬天，他们看到了满是白雪的人间。爱神说：“哈！多么洁净的大地！”恶鬼说：“有什么呀！那雪下全是脏土！”',
          '其实，生活中并不缺少美好的东西，只是缺少一双发现它的眼睛。',
        ],
        questions: [
          {
            number: 49,
            options: {
              A: '觉得',
              B: '知道',
              C: '了解',
              D: '认识',
            },
            answer: 'A',
            explanationVi:
              'Quỷ hỏi sao mình không cảm thấy như vậy, cần động từ chỉ cảm nhận, nên chọn “觉得”.',
          },
          {
            number: 50,
            options: {
              A: '风格',
              B: '风景',
              C: '风采',
              D: '风度',
            },
            answer: 'B',
            explanationVi: 'Vào rừng ngắm cảnh nên đối tượng được khen đẹp là phong cảnh, nên chọn “风景”.',
          },
          {
            number: 51,
            options: {
              A: '一堆',
              B: '一排',
              C: '一个',
              D: '一群',
            },
            answer: 'D',
            explanationVi: 'Câu sau lặp lại cả cụm “一群孩子” để nói về nhóm trẻ.',
          },
          {
            number: 52,
            options: {
              A: '多可爱呀',
              B: '一点儿都不安静',
              C: '玩儿得多开心呀',
              D: '像花儿一样美丽',
            },
            answer: 'B',
            explanationVi:
              'Trẻ ồn ào nên theo lời quỷ, nơi đó chẳng yên tĩnh chút nào, nên chọn “一点儿都不安静”.',
          },
        ],
      },
      {
        id: 'hsk5-m10-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '有一个农夫遇到了 __53__，人们让他去找上帝帮忙。于是农夫找到上帝，对他说：“您能帮助我吗？我 __54__ 给您一头牛作为感谢。”后来，农夫真的得到了上帝的帮助。当想到要给上帝一头牛的时候，农夫却舍不得了。要是不给上帝，他又怕上帝不高兴。于是他把牛带到 __55__ 上去卖，另外又带了一只鸡。他把牛的价钱定为一百元，但是他定了一个条件：要买他的牛，就必须买他的鸡，不过鸡的价钱是两万元。结果， __56__，这个农夫就将卖牛的一百元钱给了上帝。',
        ],
        questions: [
          {
            number: 53,
            options: {
              A: '事情',
              B: '困难',
              C: '办法',
              D: '原因',
            },
            answer: 'B',
            explanationVi: 'Phải tìm người giúp cho thấy bác nông dân đã gặp khó khăn, nên chọn “困难”.',
          },
          {
            number: 54,
            options: {
              A: '愿意',
              B: '意思',
              C: '思想',
              D: '想法',
            },
            answer: 'A',
            explanationVi: 'Bác ngỏ ý sẵn lòng tặng một con bò để cảm tạ, nên chọn “愿意”.',
          },
          {
            number: 55,
            options: {
              A: '公园',
              B: '操场',
              C: '商店',
              D: '市场',
            },
            answer: 'D',
            explanationVi: 'Chợ là nơi bác mang cả bò và gà đến bán, nên chọn “市场”.',
          },
          {
            number: 56,
            options: {
              A: '什么也没卖出去',
              B: '卖了很多东西',
              C: '牛和鸡都卖了',
              D: '只把鸡卖了',
            },
            answer: 'C',
            explanationVi:
              'Ai mua bò buộc phải mua gà, có tiền bán bò nghĩa là cả hai đã bán được, nên chọn “牛和鸡都卖了”.',
          },
        ],
      },
      {
        id: 'hsk5-m10-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '白菜 __57__ 大白菜，原产地是中国的北方。白菜在19世纪传入日本和欧美。白菜的 __58__ 非常多，北方的白菜有山东胶州大白菜、北京青白、天津绿、东北大矮白菜、山西阳城的大毛边等。 __59__，南方的这些白菜是从北方引进过去的。中国的老百姓 __60__ 是北方老百姓都很喜欢吃白菜。',
        ],
        questions: [
          {
            number: 57,
            options: {
              A: '又叫',
              B: '还是',
              C: '名字',
              D: '叫做',
            },
            answer: 'A',
            explanationVi: 'Sau tên thứ nhất là tên gọi khác của cùng loại rau, nên chọn “又叫”.',
          },
          {
            number: 58,
            options: {
              A: '种类',
              B: '种数',
              C: '数量',
              D: '数目',
            },
            answer: 'A',
            explanationVi:
              'Danh sách nhiều giống cải khác nhau cho thấy đang nói đến chủng loại, nên chọn “种类”.',
          },
          {
            number: 59,
            options: {
              A: '现在北方没有白菜了',
              B: '现在南方没有白菜了',
              C: '现在中国没有白菜了',
              D: '现在中国的南方也有白菜了',
            },
            answer: 'D',
            explanationVi:
              'Câu sau giải thích nguồn gốc cải ở miền Nam nên trước hết phải nêu miền Nam nay cũng có cải, nên chọn “现在中国的南方也有白菜了”.',
          },
          {
            number: 60,
            options: {
              A: '特殊',
              B: '特别',
              C: '奇特',
              D: '奇怪',
            },
            answer: 'B',
            explanationVi: 'Cụm “特别是” nhấn mạnh riêng người miền Bắc trong số đông.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '春节客运高峰期间，每名售票员每天售票的数目均在1300张以上，最熟练的售票员可以达到1700张以上。每人每天得说上万句话，特别是遇到听力差的老人或者旅行经验不丰富的旅客，更得多说几句。所以，售票员的工作是一项很辛苦的工作。',
        options: {
          A: '售票员每日售票1700张以上',
          B: '业务熟练的售票员要多说话',
          C: '售票员每天都要说很多话',
          D: '售票员不必向旅客多说话',
        },
        answer: 'C',
        explanationVi: 'Mỗi người nói tới hàng vạn câu mỗi ngày cho thấy lượng lời nói rất lớn.',
      },
      {
        number: 62,
        passage:
          '导演张一鸣表示，影片的外景地除了上海、北京这两个大城市以外，还有沈阳。之所以选择沈阳，是因为沈阳是中国最有“情”的城市之一。沈阳人民非常热情，剧组拍摄所到之处，所有认识的人和不认识的人都热心地帮助他们。',
        options: {
          A: '沈阳比上海和北京大',
          B: '影片的外景地有四个',
          C: '沈阳人民的热情吸引了导演',
          D: '沈阳人只对认识的人很热情',
        },
        answer: 'C',
        explanationVi: 'Đạo diễn nêu sự nhiệt tình của người dân trong các lý do chọn Thẩm Dương.',
      },
      {
        number: 63,
        passage:
          '在华联超市，散装“不老林”糖吸引了很多顾客，大家一买就是好几斤，很多市民都拿着袋子排队购买。不少顾客愿意买散装糖，因为经过比较后，每斤散装糖会比包装后的糖便宜两块多钱。现在又赶上过年，所以散装糖的销售量比平时增加了许多。',
        options: {
          A: '“不老林”糖在华联超市打折',
          B: '“不老林”糖不受顾客欢迎',
          C: '很多市民都购买“不老林”糖',
          D: '带包装的“不老林”糖更便宜',
        },
        answer: 'C',
        explanationVi: 'Cảnh người dân mua kẹo cho thấy thương hiệu Bất Lão Lâm được nhiều người chọn.',
      },
      {
        number: 64,
        passage:
          '71岁的白尔斯先生来中国5年了。他是一位快乐的老人，公司的年轻人都叫他“老白”。白尔斯先生对这个称呼很满意，他知道“老白”就像美国人之间的昵称一样，表现出中国人没有把他这个“老外”当外人。',
        options: {
          A: '白尔斯先生今年76岁了',
          B: '白尔斯先生有两个名字',
          C: '“老白”是中国人的敬称',
          D: '“老白”现在很快乐',
        },
        answer: 'D',
        explanationVi: 'Đoạn văn trực tiếp miêu tả lão Bạch hiện là một ông lão vui vẻ.',
      },
      {
        number: 65,
        passage:
          '山东省省会济南在泰山以北的黄河南岸。这里工业发达，交通方便。全市泉水很多，如风景美丽的大明湖就是许多泉水汇集而成的。所以，济南又叫“泉城”。晴天的早上，在山顶上可以看到海上日出的奇景。',
        options: {
          A: '济南在泰山以南',
          B: '大明湖在济南',
          C: '济南只有泉水',
          D: '晴天能看见泰山日出',
        },
        answer: 'B',
        explanationVi: 'Hồ Đại Minh được dẫn làm ví dụ về hồ do nhiều suối hợp lại ở Tế Nam.',
      },
      {
        number: 66,
        passage:
          '怎样认识自身优势呢？大学生可以通过人才中心或一些招聘公司的评价来认识自己，也可以从自己与亲人、朋友或其他人的聊天儿中了解自身的优势，还可以通过回忆自己的经历慢慢了解自己。了解自身优势后，才能正确地认识自己，找到一份适合自己的工作。',
        options: {
          A: '大学生要去人才中心认识自己',
          B: '大学生很难找到合适的工作',
          C: '老师更了解大学生自身的优势',
          D: '回忆成长经历有助于了解自己',
        },
        answer: 'D',
        explanationVi: 'Nhìn lại từng trải nghiệm khi lớn lên giúp dần hiểu rõ chính mình.',
      },
      {
        number: 67,
        passage:
          '运动是消除焦虑的最好方式。在年末时大家可以选择一些游戏性强、能够转移注意力的运动项目，如台球、网球、乒乓球、羽毛球等。尽量不要选择一个人慢跑的运动方式，这样容易让人产生孤独感，反而影响心情。运动时，最好选择充满阳光的户外场所，让阳光帮助改变不好的情绪。',
        options: {
          A: '打羽毛球会让人产生焦虑感',
          B: '一个人慢跑容易产生孤独感',
          C: '运动最好不要选择户外场所',
          D: '阳光能够转移人的注意力',
        },
        answer: 'B',
        explanationVi: 'Bài cảnh báo chạy một mình dễ sinh cảm giác cô đơn.',
      },
      {
        number: 68,
        passage:
          '把阁楼设计成书房，在窗边摆放一张简单的书桌，用白色或淡淡的颜色装饰屋顶和四面墙壁，在墙上开一到两个窗户，配上淡雅的窗帘，会使阁楼书房充满情趣。在这样的书房里，一杯浓浓的咖啡，一本浪漫的小说，会让你度过愉快的一天。',
        options: {
          A: '简单的书桌可以让人放松',
          B: '屋顶和墙壁最好不用淡色',
          C: '墙上的窗户最好多开几个',
          D: '淡雅的窗帘使书房充满情趣',
        },
        answer: 'D',
        explanationVi: 'Rèm màu trang nhã giúp phòng đọc trên gác mái thêm thú vị.',
      },
      {
        number: 69,
        passage:
          '中央电视台一号厅太大。由于舞台距离观众比较远，演员在舞台上没办法像其他剧场里那样亲近观众。观众们在观众席上，恐怕也不能完全感受到演员们的努力表演。但是，一号厅的各项设施都是中国最好的，观众可以欣赏到最精彩的节目。',
        options: {
          A: '一号厅不利于演员和观众交流',
          B: '舞台距离观众越远效果越好',
          C: '其他剧场舞台离观众距离较远',
          D: '在一号厅欣赏不到精彩的节目',
        },
        answer: 'A',
        explanationVi: 'Diễn viên khó đến gần khán giả và khán giả khó cảm nhận trọn vẹn màn diễn.',
      },
      {
        number: 70,
        passage:
          '渔业局的一位工作人员介绍，天气逐渐变暖，海冰就会开始融化。漂浮着的海冰虽然很厚，但在海水中会慢慢消失，游客跑到海冰上面去很容易发生危险。另外，漂着的海冰受海浪的影响，也有漂进深海的可能。',
        options: {
          A: '海冰融化后会很薄',
          B: '海冰不受天气影响',
          C: '漂着的海冰慢慢会结冰',
          D: '游客不应到海冰上去',
        },
        answer: 'D',
        explanationVi: 'Tác giả nêu nguy cơ gặp nạn khi bước lên mặt biển đóng băng.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m10-r-p1',
        rangeLabel: 'Câu 71–74',
        paragraphs: [
          '一个冬日的下午，我到路边的书店买杂志。我掏出五张一元的钞票，交到店主的手上。就在这个时候，突然间刮起一阵冷风，店主的手一松，其中一张一元钞票便随风飘到街角一个乞丐的身旁。',
          '这时店主说：“糟了！这下肯定拿不回来了！”我的脑子还没反应过来，只见乞丐拿起了膝前的钞票，站起身，一步一步向我们走近。他一言不发，将那张钞票还给了我。',
          '我将钞票又塞回到乞丐的手中。他的手迟疑地停顿在半空中。我轻声说：“这是你的。”他说：“谢谢！”然后拿着那张钞票，慢慢地走回原地，跪在街头。',
          '望着店主诧异的眼神，我从口袋里掏出另一张一元钞票，补给店主说：“他是个好人！”店主紧紧握着这张钞票，说：“你也是个好人！”',
          '我笑了笑，寒冬中微弱的阳光，照在我身上，也照在乞丐的身上。',
          '我不由感叹，“贫”和“贪”，这两个字看起来很像，意义却有很大差别。',
        ],
        questions: [
          {
            number: 71,
            prompt: '故事发生在什么时候？',
            options: {
              A: '一个寒冬的下午',
              B: '一个晴朗的下午',
              C: '一个有风的下午',
              D: '一个寒冬的中午',
            },
            answer: 'A',
            explanationVi: 'Cụm mở đầu xác định câu chuyện diễn ra vào một buổi chiều mùa đông.',
          },
          {
            number: 72,
            prompt: '“我”到书店做什么？',
            options: {
              A: '买杂志',
              B: '闲逛',
              C: '买书',
              D: '换零钱',
            },
            answer: 'A',
            explanationVi: 'Người kể nói ngay từ đầu mình đến hiệu sách ven đường mua tạp chí.',
          },
          {
            number: 73,
            prompt: '店主认为乞丐会怎么处理那一元钱？',
            options: {
              A: '自己留下',
              B: '送给别人',
              C: '还给他们',
              D: '扔掉',
            },
            answer: 'A',
            explanationVi: 'Chủ tiệm nghĩ không thể lấy lại tiền vì đoán người ăn xin sẽ giữ luôn.',
          },
          {
            number: 74,
            prompt: '下面哪一项用在乞丐身上比较合适？',
            options: {
              A: '既贪又贫',
              B: '贫而不贪',
              C: '贪',
              D: '贫',
            },
            answer: 'B',
            explanationVi: 'Dù nghèo, ông vẫn chủ động trả lại tiền nên không hề tham.',
          },
        ],
      },
      {
        id: 'hsk5-m10-r-p2',
        rangeLabel: 'Câu 75–78',
        paragraphs: [
          '喂猴：猴子吃东西，不会像人那样吃完，更不可能去珍惜。比如猴子抓苹果吃，抓到脆甜的，吃上几口，就忙着抓下一个。抓到不甜的，吃一口后就扔了，回头再抓。等到没吃的了，才又捡回刚才丢掉的来吃。猴子是聪明的，但始终是小聪明。',
          '喂猪：家里的猪群，到了应该吃食的时候，就会大叫，吃不到，叫声就不停。见到树影摇动都会以为是饲养员喂食来了，喂猪的声音在很远都听得到。等到食物放在窝里，就全都不出声了。猪只管吃饱，全然不顾吃食后的命运。就算明天会被杀掉，今天也要使劲地吃。',
          '喂鱼：养鱼人常常在固定的地方把饲料撒下水塘。有鱼食的地方，就会有很多鱼。鱼长大后，养鱼人用不着为抓鱼而费心。只需像往常那样，撒下食物后，再把网一撒。可见，经常有好处的地方，往往是要命的地方。',
          '喂牛：上天让牛长四个胃，却偏偏只给它草吃，以致于牛从来不知道什么是美食。牛把草卷在嘴里，慢慢地咀嚼，自我回味。其他动物还以为草的味道和营养都很好呢。心没有贪的想法，才懂得品味生活，过踏实的日子。',
        ],
        questions: [
          {
            number: 75,
            prompt: '猴子吃东西是什么样的？',
            options: {
              A: '还没吃完就去吃下一个',
              B: '吃东西声音很大',
              C: '总吃剩下的',
              D: '只吃一种东西',
            },
            answer: 'A',
            explanationVi: 'Khỉ mới ăn vài miếng đã vội chộp quả tiếp theo.',
          },
          {
            number: 76,
            prompt: '猪饿了会怎么样？',
            options: {
              A: '大声地叫',
              B: '叫一会儿就不叫了',
              C: '见到食物还是叫',
              D: '想到会被杀就不吃了',
            },
            answer: 'A',
            explanationVi: 'Đến giờ ăn lợn kêu lớn và còn kêu mãi nếu chưa được ăn.',
          },
          {
            number: 77,
            prompt: '我们可以从养鱼人的经历上得到什么启示？',
            options: {
              A: '鱼不用愁会没有吃的',
              B: '有好处的地方常是要命的地方',
              C: '鱼吃食的地方不用固定',
              D: '鱼经常聚在一起吃东西',
            },
            answer: 'B',
            explanationVi: 'Bài học từ chuyện nuôi cá là nơi hay có lợi cũng dễ ẩn chứa nguy hiểm.',
          },
          {
            number: 78,
            prompt: '老牛吃草教会我们什么？',
            options: {
              A: '心无贪念能过上踏实日子',
              B: '平凡的人能过上幸福生活',
              C: '普通的食物很好吃',
              D: '要学会慢慢品味',
            },
            answer: 'A',
            explanationVi: 'Cách bò nhẩn nha ăn cỏ gợi lối sống thanh thản khi không tham lam.',
          },
        ],
      },
      {
        id: 'hsk5-m10-r-p3',
        rangeLabel: 'Câu 79–82',
        paragraphs: [
          '那是入夏以来最热的一天，街上每个来去匆匆的行人似乎都在寻找阴凉的地方，所以街角的那间雪糕店成了最受欢迎的地方。一个叫珍妮的小女孩拿着硬币走进店里，她只想买一个最便宜的冰棒。可是还没来得及走近柜台就被服务员拦住了，告诉她看一看门上挂着的牌子。珍妮的脸一下子红了，她感到店里那些顾客的目光都集中在自己没有穿鞋的脚上。于是她转过身，想赶快走出去。但是她并没有发现，店里有位高个子先生悄悄起身，跟在她的后面走出了店门。',
          '高个子先生看到门口的那块牌子上写着：“本店不欢迎不穿鞋的顾客！”珍妮凝视着牌子，眼睛里充满泪水。就在珍妮正要离开的时候，高个子先生叫住她，并脱下脚上那双46号大的皮鞋放到她面前。“哦，孩子。”他轻松地说，“我知道你不喜欢它们，它们的确又大又笨。可是，它们却能带你去吃美味的雪糕。”他弯下腰帮珍妮穿上大皮鞋，“快去买吧，好让我的脚凉快凉快。我就坐在这里等你。你走路一定要小心。”',
          '珍妮感激得说不出话来，她红扑扑的笑脸就像阳光下灿烂而甜美的花朵。她穿着那双特大号的皮鞋，一步一步走向柜台。店堂里突然安静下来。',
          '一辈子，珍妮都会记得那位始终不愿告诉她名字的叔叔，记得他高大的个子，宽大的鞋子，博大的心。',
        ],
        questions: [
          {
            number: 79,
            prompt: '入夏以来最热的时候，最受欢迎的地方是哪里？',
            options: {
              A: '雪糕店',
              B: '大街上',
              C: '阴凉处',
              D: '皮鞋店',
            },
            answer: 'A',
            explanationVi: 'Đợt nóng nhất khiến tiệm kem ở góc phố trở thành nơi được ưa thích.',
          },
          {
            number: 80,
            prompt: '珍妮为什么被服务员拦住？',
            options: {
              A: '因为她没有穿鞋',
              B: '因为她的衣服很破',
              C: '因为她没有钱',
              D: '因为她是小女孩',
            },
            answer: 'A',
            explanationVi: 'Biển báo từ chối khách chân trần và Jenny lúc ấy không đi giày.',
          },
          {
            number: 81,
            prompt: '高个子先生是怎么做的？',
            options: {
              A: '给她买了双鞋',
              B: '把自己的鞋借给了她',
              C: '给她买了雪糕',
              D: '把她赶走了',
            },
            answer: 'B',
            explanationVi: 'Ông cao lớn cởi đôi giày cỡ 46 của mình đặt trước mặt để cô bé mượn.',
          },
          {
            number: 82,
            prompt: '最后珍妮的心情怎么样？',
            options: {
              A: '感动',
              B: '伤心',
              C: '痛苦',
              D: '高兴',
            },
            answer: 'A',
            explanationVi: 'Jenny biết ơn đến mức không nói nên lời, thể hiện sự xúc động.',
          },
        ],
      },
      {
        id: 'hsk5-m10-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '每天一大早，雷锋就来到学校打扫教室，把桌椅、黑板都擦得干干净净，然后坐下来读书、写字。他每一门课都认真听讲，从不放过任何一个小小的疑问。他的作业本总是写得工工整整，并且按照老师的要求按时完成作业。',
          '一天晚上放学的时候，已经打过铃了，雷锋还有一道算术题没有做出来，坐在那里继续算。有个同学招呼他说：“走吧，回去再做吧。”',
          '雷锋说：“就剩这一道题了，我总做不对。”',
          '那个同学过来看了看说：“这道题我做好了，你拿去看吧。”说着从书包里拿出作业本递了过去。',
          '雷锋笑笑说：“谢谢你，让我自己再想一想吧。”',
          '他静下心来，反复想着课本上的例题，仔细回想老师的讲解，终于把题做出来了。他叫过那个同学说：“我做好了，来，我们来[[u]]对一对[[/u]]。”',
          '这一对不要紧，两个人的结果却不一样。那个同学说：“这就不知道是我错了，还是你错了。”雷锋说：“我验算了好几次，不会错的，可能是你错了。”',
          '“那就把你的给我抄一下吧。”',
          '“不。”雷锋说，“你也别抄，自己再做做看。”',
          '那个同学便坐下重做了一遍，原来是运算时粗心，所以做错了。这时，两个人都开心地笑了。',
          '由于雷锋学习用功，各门功课的成绩都是90分以上。',
        ],
        questions: [
          {
            number: 83,
            prompt: '下列哪项不是雷锋来到学校所做的事情？',
            options: {
              A: '打扫教室',
              B: '擦黑板',
              C: '读书写字',
              D: '抄作业',
            },
            answer: 'D',
            explanationVi: 'Lôi Phong tự làm bài và còn khuyên bạn đừng chép.',
          },
          {
            number: 84,
            prompt: '雷锋是怎样对待没有做出的算术题的？',
            options: {
              A: '留在教室继续做',
              B: '回家再做',
              C: '抄同学的',
              D: '去问老师',
            },
            answer: 'A',
            explanationVi: 'Dù chuông tan học đã reo, cậu vẫn ngồi lại giải nốt bài toán.',
          },
          {
            number: 85,
            prompt: '文中第六段画线词语“对一对”最可能是什么意思？',
            options: {
              A: '比较',
              B: '对错',
              C: '对手',
              D: '对面',
            },
            answer: 'A',
            explanationVi: 'Sau khi đối chiếu mới thấy kết quả khác nhau nên cụm này nghĩa là so sánh.',
          },
          {
            number: 86,
            prompt: '下列哪个词语不能用来形容雷锋？',
            options: {
              A: '用功',
              B: '认真',
              C: '粗心',
              D: '热心',
            },
            answer: 'C',
            explanationVi: 'Người tính sai do bất cẩn là bạn học, còn Lôi Phong đã kiểm tra nhiều lần.',
          },
        ],
      },
      {
        id: 'hsk5-m10-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '朋友是一种相知。朋友相处是一种相互认可、相互欣赏、相互感知的过程。对方的优点、长处都会印在你的脑海，哪怕是朋友身上一点点的可贵之处，也会成为你向上的力量，成为你终身受益的动力和源泉。朋友的智慧、知识、能力、激情，是吸引你靠近的力量。同时你的一切也是朋友认识和感知你的过程。',
          '朋友是一种相伴。朋友就是人生路上的彼此相伴。她是你烦闷时送上的一句贴心话，寂寞时的欢歌笑语，得意时善意的一盆凉水。朋友能让你在倾诉中感知深情，在交流和接触中不断进步。',
          '朋友是一种相助。风雨人生路，朋友可以为你挡风寒，为你分忧愁，为你解除痛苦和困难。朋友时时会伸出友谊之手。她是你登高时的一把扶梯，是你受伤时的一剂良药，是你饥渴时的一碗白水，是你过河时的一艘小船。她是金钱买不来的，只有真心才能够换来的最可贵、最真实的友情。',
        ],
        questions: [
          {
            number: 87,
            prompt: '朋友不会给你什么？',
            options: {
              A: '力量',
              B: '动力',
              C: '欺骗',
              D: '智慧',
            },
            answer: 'C',
            explanationVi: 'Bạn chân thành đem đến sự giúp đỡ, lừa dối trái với những điều đoạn đầu liệt kê.',
          },
          {
            number: 88,
            prompt: '在你得意时，朋友会怎么做？',
            options: {
              A: '送你一盆凉水',
              B: '提醒你不要太得意',
              C: '和你不断交流',
              D: '和你握手同乐',
            },
            answer: 'B',
            explanationVi: 'Gáo nước lạnh đầy thiện ý là lời nhắc đừng quá đắc ý.',
          },
          {
            number: 89,
            prompt: '下列哪项不是朋友为你做的？',
            options: {
              A: '解决困难',
              B: '分担忧愁',
              C: '解除痛苦',
              D: '诉说忧愁',
            },
            answer: 'D',
            explanationVi: 'Bài nói bạn san sẻ nỗi buồn của ta, khác với việc kể nỗi buồn của họ.',
          },
          {
            number: 90,
            prompt: '上文的主要内容是什么？',
            options: {
              A: '朋友',
              B: '相助',
              C: '相伴',
              D: '相知',
            },
            answer: 'A',
            explanationVi: 'Mỗi đoạn đều bắt đầu bằng hình ảnh người bạn và vai trò của họ.',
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
        words: ['所', '为你', '成就', '自豪', '而', '我', '取得的'],
        acceptedAnswers: ['我为你所取得的成就而自豪。'],
        explanationVi:
          '“为……而自豪” nghĩa là tự hào về điều gì. Ở giữa là “你所取得的成就”, những thành tựu bạn đạt được.',
      },
      {
        number: 92,
        words: ['朋友', '这是', '我的', '送给', '生日礼物'],
        acceptedAnswers: ['这是朋友送给我的生日礼物。'],
        explanationVi:
          '“这是” dùng để giới thiệu món quà. “送给” dẫn người nhận, còn “的” nối phần bổ nghĩa với danh từ trung tâm.',
      },
      {
        number: 93,
        words: ['往', '说', '也有', '一百多斤', '少', '这袋大米', '里'],
        acceptedAnswers: ['这袋大米往少里说也有一百多斤。'],
        explanationVi:
          '“往少里说” nghĩa là ước lượng ở mức thấp. “也有” đặt trước “一百多斤” để nói ít nhất cũng nặng chừng ấy.',
      },
      {
        number: 94,
        words: ['呼吸的', '能听见', '静得', '声音', '教室里'],
        acceptedAnswers: ['教室里静得能听见呼吸的声音。'],
        explanationVi:
          '“静得” dẫn bổ ngữ mức độ. “能听见呼吸的声音” giải thích lớp học yên tĩnh đến mức nghe được cả tiếng thở.',
      },
      {
        number: 95,
        words: ['澡', '没', '我', '洗', '完', '还', '呢'],
        acceptedAnswers: ['我还没洗完澡呢。'],
        explanationVi:
          '“还没……呢” diễn tả việc chưa xong. “洗澡” là động từ ly hợp nên đặt bổ ngữ “完” giữa hai tiếng.',
      },
      {
        number: 96,
        words: ['还是', '你的', '我', '有用', '建议', '发现'],
        acceptedAnswers: ['我发现还是你的建议有用。'],
        explanationVi:
          'Sau “发现” là điều nhận ra. “还是” nhấn mạnh phán đoán, còn “你的” bổ nghĩa cho “建议”.',
      },
      {
        number: 97,
        words: ['离', '最近的', '已经', '超市', '关门', '我家', '了'],
        acceptedAnswers: ['离我家最近的超市已经关门了。'],
        explanationVi:
          '“离我家最近的” là định ngữ đứng trước “超市”. “已经……了” cho biết siêu thị đã đóng cửa.',
      },
      {
        number: 98,
        words: ['在', '写了', '他', '一段话', '日记上'],
        acceptedAnswers: ['他在日记上写了一段话。'],
        explanationVi:
          'Cụm nơi chốn “在日记上” đứng trước “写了”. Phần sau là tân ngữ “一段话”, trong đó “段” đếm một đoạn văn.',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。',
      keywords: ['演出', '顺利', '以前', '精彩', '错过'],
      sampleEssay:
        '今天我跟朋友去人民剧场看了一场京剧表演，整场演出都很顺利。虽然我以前看过京剧，但这次是最精彩的。在演员表演的过程中，我们看得聚精会神，没有错过一个精彩的瞬间。',
      sampleTranslationVi:
        'Hôm nay tôi cùng bạn đến Nhà hát Nhân dân xem một buổi biểu diễn Kinh kịch. Suốt buổi, mọi việc diễn ra rất thuận lợi. Tôi từng xem Kinh kịch nhưng lần này là hay nhất. Khi các diễn viên biểu diễn, chúng tôi chăm chú theo dõi, không bỏ lỡ một khoảnh khắc đặc sắc nào.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m10-q100.webp',
      imageAlt: 'Hai nút thắt trang trí kiểu Trung Hoa với tua dây dài rủ xuống.',
      sceneHintVi:
        'Có thể miêu tả màu sắc, cách đan dây, nơi treo nút thắt và lời chúc người tặng muốn gửi gắm.',
      sampleEssay:
        '中国结包含着中国人对生活的美好愿望。中国人喜欢红色，把绳子缠到一起，编成这样的饰物，可以作为礼物送给亲戚朋友，也可以挂在自己的房间里，表示希望好运早点儿到来。',
      sampleTranslationVi:
        'Nút thắt Trung Hoa gửi gắm những ước mong tốt đẹp của người Trung Quốc về cuộc sống. Người Trung Quốc thích màu đỏ. Họ đan những sợi dây vào nhau thành đồ trang trí như thế này để tặng người thân, bạn bè hoặc treo trong phòng mình, bày tỏ mong muốn vận may sớm đến.',
    },
  },
};
