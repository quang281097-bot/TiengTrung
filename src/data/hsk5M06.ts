import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M06_EXAM: Hsk5Exam = {
  id: 'hsk5-m06',
  code: 'HSK5-M06',
  title: 'Đề thi thử HSK 5 · Mô phỏng 6 (HSK5-M06)',
  subtitle:
    'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 6',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m06.mp3',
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
        id: 'hsk5-m06-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '商店',
              B: '医院',
              C: '洗衣店',
              D: '家里',
            },
            answer: 'A',
            transcript: [
              '男：对不起，我昨天在这儿买了件毛衣，觉得有点儿小，能换一件吗？',
              '女：您带小票了吗？',
            ],
            questionPrompt: '问：对话可能发生在哪儿？',
            explanationVi: '“我昨天在这儿买了件毛衣” — Khách nhắc chiếc áo len mua ngay tại đây hôm qua.',
          },
          {
            number: 2,
            part: 1,
            options: {
              A: '学校',
              B: '银行',
              C: '医院',
              D: '警察局',
            },
            answer: 'B',
            transcript: ['男：你好，请给我一张取款单。', '女：好的。桌子上有填好的取款单，照着填就行了。'],
            questionPrompt: '问：他们最可能在什么地方？',
            explanationVi:
              '“请给我一张取款单” — Lời xin phiếu rút tiền và hướng dẫn điền mẫu cho thấy họ ở ngân hàng.',
          },
          {
            number: 3,
            part: 1,
            options: {
              A: '周末休息',
              B: '喜欢打扫',
              C: '房间很脏',
              D: '要过年了',
            },
            answer: 'D',
            transcript: ['男：快过年了，我准备周末把房间打扫一下。', '女：那周末我去帮你吧，正好我休息。'],
            questionPrompt: '问：男的为什么要打扫房间？',
            explanationVi: '“快过年了” — “快……了” cho biết Tết đang đến gần.',
          },
          {
            number: 4,
            part: 1,
            options: {
              A: '小雪的病没好',
              B: '小雪去上学了',
              C: '小雪还在住院',
              D: '小雪妈妈住院了',
            },
            answer: 'B',
            transcript: [
              '男：听小雪妈妈说，小雪住院了。',
              '女：小雪是住院了，不过昨天就已经出院了，今天都去上课了。',
            ],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi:
              '“不过昨天就已经出院了，今天都去上课了” — Tiểu Tuyết ra viện hôm qua, hôm nay đã đi học.',
          },
          {
            number: 5,
            part: 1,
            options: {
              A: '3个',
              B: '4个',
              C: '5个',
              D: '6个',
            },
            answer: 'A',
            transcript: [
              '女：小王，听说你假期去旅行了？',
              '男：是啊。我们家三口去了华东五市，也就是上海、苏州、杭州、南京和无锡。',
            ],
            questionPrompt: '问：一共有几个人去旅游了？',
            explanationVi: '“三口” dùng lượng từ chỉ số thành viên trong gia đình.',
          },
          {
            number: 6,
            part: 1,
            options: {
              A: '要请客',
              B: '要做菜',
              C: '要过生日',
              D: '想吃蛋糕',
            },
            answer: 'B',
            transcript: [
              '男：明天我爸爸过生日，晚上到我们家吃饭吧。',
              '女：好啊，我买个生日蛋糕，顺便给你们露一手。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi: 'Trong bối cảnh nấu ăn, “露一手” nghĩa là trổ tài làm vài món.',
          },
          {
            number: 7,
            part: 1,
            options: {
              A: '女的迟到了',
              B: '女的自行车丢了',
              C: '女的是老师',
              D: '男的迟到了',
            },
            answer: 'A',
            transcript: ['男：开学才一个星期，你都迟到两次了！', '女：我的自行车坏了，保证下次不会了。'],
            questionPrompt: '问：关于对话，下列哪项正确？',
            explanationVi: '“你都迟到两次了” — Cô hứa không tái phạm sau khi bị nhắc đã đi muộn hai lần.',
          },
          {
            number: 8,
            part: 1,
            options: {
              A: '饭店',
              B: '旅店',
              C: '家里',
              D: '商店',
            },
            answer: 'B',
            transcript: [
              '女：您好！这里是客房部，请问您需要什么帮助？',
              '男：麻烦您送一份匹萨和一杯饮料到我的房间，晚上十点后不要让任何人打扰我。',
            ],
            questionPrompt: '问：男的可能在哪儿？',
            explanationVi: '“您好！这里是客房部” — Bộ phận phục vụ phòng là một bộ phận của khách sạn.',
          },
          {
            number: 9,
            part: 1,
            options: {
              A: '很冷',
              B: '很热',
              C: '很温暖',
              D: '很凉爽',
            },
            answer: 'A',
            transcript: [
              '男：你说这是什么天气啊？都四月了，还下雪呢。',
              '女：是啊，去年的这个时候我都已经穿单衣了，可今年还穿大衣呢。',
            ],
            questionPrompt: '问：现在的天气怎么样？',
            explanationVi:
              '“都四月了，还下雪呢” — Tháng tư vẫn tuyết rơi và phải mặc áo khoác dày, chứng tỏ trời lạnh.',
          },
          {
            number: 10,
            part: 1,
            options: {
              A: '女的有孩子了',
              B: '女的很有福气',
              C: '女的变胖了',
              D: '女的肉吃得多',
            },
            answer: 'C',
            transcript: [
              '男：一年不见，你可真发福了啊！',
              '女：可不是，尤其是生了我女儿之后，我是吃什么都长肉啊！',
            ],
            questionPrompt: '问：男的是什么意思？',
            explanationVi: '“发福” là cách nói ý nhị rằng một người đã béo lên.',
          },
          {
            number: 11,
            part: 1,
            options: {
              A: '长得都很漂亮',
              B: '脸都很红',
              C: '结婚一年多了',
              D: '从来没吵过架',
            },
            answer: 'D',
            transcript: [
              '男：张扬和刘航都结婚半年多了，也不知道他们的关系怎么样。',
              '女：人家过得可美了，从来没见小两口红过脸。',
            ],
            questionPrompt: '问：关于张扬和刘航，下列说法哪项正确？',
            explanationVi:
              '“从来没见小两口红过脸” — Chưa thấy đôi vợ chồng đỏ mặt với nhau nghĩa là chưa thấy họ cãi nhau.',
          },
          {
            number: 12,
            part: 1,
            options: {
              A: '女的不爱吃水果',
              B: '男的不爱吃水果',
              C: '女的爱吃面包和牛奶',
              D: '早餐不能只吃水果',
            },
            answer: 'D',
            transcript: [
              '男：早餐只吃水果对身体不好，你应该再吃点儿面包和牛奶。',
              '女：是吗？我习惯了这么吃，看来真得改改。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              '“早餐只吃水果对身体不好” — Người nói cho rằng bữa sáng chỉ ăn trái cây sẽ có hại.',
          },
          {
            number: 13,
            part: 1,
            options: {
              A: '2口',
              B: '4口',
              C: '5口',
              D: '7口',
            },
            answer: 'A',
            transcript: [
              '男：小明可真够可怜的了，现在他家里就剩下他和7岁的妹妹了。',
              '女：我也听说了，他的父母在前几天的车祸中去世了。',
            ],
            questionPrompt: '问：小明家现在有几口人？',
            explanationVi:
              '“现在他家里就剩下他和7岁的妹妹了” — Trong nhà chỉ còn cậu và em gái bảy tuổi, tổng cộng hai người.',
          },
          {
            number: 14,
            part: 1,
            options: {
              A: '顾客和服务员',
              B: '老板和秘书',
              C: '夫妻',
              D: '同事',
            },
            answer: 'A',
            transcript: ['男：这一桌菜一共多少钱？可以刷卡吗？', '女：您好，总共386元，现金、刷卡都可以。'],
            questionPrompt: '问：他们是什么关系？',
            explanationVi:
              '“这一桌菜一共多少钱？可以刷卡吗” — Hỏi giá cả bàn thức ăn và cách trả tiền bằng thẻ là lời khách hỏi nhân viên.',
          },
          {
            number: 15,
            part: 1,
            options: {
              A: '客厅的抽屉里',
              B: '客厅的桌子上',
              C: '卧室的地板上',
              D: '卧室的抽屉里',
            },
            answer: 'D',
            transcript: [
              '男：你看见我的健身卡了吗？我记得在客厅啊！',
              '女：我给你放在卧室的抽屉里了，你总是扔在地板上。',
            ],
            questionPrompt: '问：男的的健身卡在哪儿？',
            explanationVi:
              '“我给你放在卧室的抽屉里了” — Người cất đồ nói rõ đã bỏ vào ngăn kéo trong phòng ngủ.',
          },
          {
            number: 16,
            part: 1,
            options: {
              A: '下楼锻炼',
              B: '买奶粉',
              C: '照顾孙子',
              D: '转圈锻炼',
            },
            answer: 'C',
            transcript: [
              '男：老李，又下楼锻炼啊？',
              '女：哪有时间啊？给我那宝贝孙子买奶粉去，现在每天围着他转。',
            ],
            questionPrompt: '问：女的每天可能干什么？',
            explanationVi:
              '“给我那宝贝孙子买奶粉去，现在每天围着他转” — Bà đi mua sữa và nói ngày nào cũng xoay quanh cháu, tức chăm cháu.',
          },
          {
            number: 17,
            part: 1,
            options: {
              A: '一样高',
              B: '姐姐高',
              C: '妹妹高',
              D: '不清楚',
            },
            answer: 'C',
            transcript: [
              '男：这两个孩子真有意思，姐姐反而没有妹妹高。',
              '女：我看也是，但姐姐比妹妹成绩好。',
            ],
            questionPrompt: '问：姐姐和妹妹谁高？',
            explanationVi: '“姐姐反而没有妹妹高” — Chị không cao bằng em nên cô em cao hơn.',
          },
          {
            number: 18,
            part: 1,
            options: {
              A: '女的',
              B: '男的',
              C: '女的的妈妈',
              D: '男的的妈妈',
            },
            answer: 'C',
            transcript: ['男：这是谁给你买的衣服啊？真漂亮！', '女：除了我妈妈，谁还能给我买衣服呢？'],
            questionPrompt: '问：衣服是谁买的？',
            explanationVi:
              '“除了我妈妈，谁还能给我买衣服呢” — Câu hỏi tu từ loại mọi người trừ mẹ cô, xác định mẹ là người mua.',
          },
          {
            number: 19,
            part: 1,
            options: {
              A: '晚上开车了',
              B: '男的很感人',
              C: '电视剧很感人',
              D: '女的爱生气',
            },
            answer: 'C',
            transcript: [
              '男：怎么了？眼睛这么红！是不是昨天晚上又开夜车了？',
              '女：没有，是看了一部很感人的电视剧，我比较爱动感情。',
            ],
            questionPrompt: '问：女的的眼睛为什么红？',
            explanationVi:
              '“是看了一部很感人的电视剧” — Phim truyền hình vừa xem rất cảm động nên cô rơi nước mắt.',
          },
          {
            number: 20,
            part: 1,
            options: {
              A: '火车上',
              B: '飞机上',
              C: '轮船上',
              D: '地铁上',
            },
            answer: 'B',
            transcript: ['男：你好，这是我的机票和座位号。', '女：谢谢，请您走那边，第二排就是。'],
            questionPrompt: '问：对话可能发生在哪儿？',
            explanationVi:
              '“你好，这是我的机票和座位号” — Hành khách đưa vé máy bay và số ghế để xác định chỗ ngồi.',
          },
        ],
      },
      {
        id: 'hsk5-m06-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: {
              A: '女的撞到墙壁了',
              B: '女的找到工作了',
              C: '女的不喜欢找工作',
              D: '女的还没找到工作',
            },
            answer: 'D',
            transcript: [
              '男：最近工作找得怎么样了？',
              '女：别提了，现在真是最不缺的就是人啊。',
              '男：不顺利吗？不行再想想别的办法吧。',
              '女：总是碰壁，真有点儿不想找了。',
              '男：别灰心，慢慢来吧。总会找到的。',
            ],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi: '“碰壁” là gặp trở ngại, cô liên tiếp thất bại khi xin việc.',
          },
          {
            number: 22,
            part: 2,
            options: {
              A: '看电影',
              B: '找阿凡达',
              C: '和女的约会',
              D: '去看女朋友',
            },
            answer: 'A',
            transcript: [
              '男：听说《阿凡达》这部电影不错。你觉得呢？',
              '女：我也觉得特别有意思，值得一看。',
              '男：你看过了吗？',
              '女：当然了，我还想再看一遍呢。',
              '男：那周末一起去看吧！顺便叫上你的新男朋友。',
            ],
            questionPrompt: '问：男的周末要做什么？',
            explanationVi:
              '“听说《阿凡达》这部电影不错” — Hai người nhắc đến phim Avatar khi bàn về hoạt động sắp tới.',
          },
          {
            number: 23,
            part: 2,
            options: {
              A: '称赞女的',
              B: '安慰女的',
              C: '责怪女的',
              D: '表扬女的',
            },
            answer: 'B',
            transcript: [
              '男：别为这么点儿小事生气了，和这种人生气不值得。',
              '女：但是我觉得很委屈呀。他为什么那么对我？',
              '男：他就是那样的人。别理他！喝点儿水，消消气！',
              '女：谢谢你，还是你好！',
            ],
            questionPrompt: '问：男的在做什么？',
            explanationVi: '“消消气” là lời xoa dịu, khuyên người đang giận bình tĩnh.',
          },
          {
            number: 24,
            part: 2,
            options: {
              A: '男的',
              B: '女的',
              C: '两个人都想',
              D: '女的的领导',
            },
            answer: 'C',
            transcript: [
              '男：这个问题现在只有你能解决。',
              '女：你以为我不想吗？我比你还着急呢。',
              '男：那还等什么呢？快点儿啊！',
              '女：这也不是我想解决就能解决的，我也得请示领导啊！',
            ],
            questionPrompt: '问：通过对话，可以知道谁想解决问题？',
            explanationVi:
              '“你以为我不想吗” — Anh thúc giục còn cô nói mình sốt ruột hơn, cả hai đều muốn giải quyết.',
          },
          {
            number: 25,
            part: 2,
            options: {
              A: '大方的人',
              B: '幽默的人',
              C: '勇敢的人',
              D: '小气的人',
            },
            answer: 'D',
            transcript: [
              '男：昨天是小张请的客吗？',
              '女：别提了！每次让他请客，他都找理由拒绝。',
              '男：他真是个小气鬼，留着钱给谁花啊？',
              '女：就是啊，下次吃饭不找他了。',
            ],
            questionPrompt: '问：小张是个什么样的人？',
            explanationVi: '“小气鬼” dùng để chê người keo kiệt.',
          },
          {
            number: 26,
            part: 2,
            options: {
              A: '一直坚持锻炼',
              B: '偶尔锻炼一下',
              C: '一直没有锻炼',
              D: '三天前锻炼了',
            },
            answer: 'B',
            transcript: [
              '男：你最近坚持锻炼身体了吗？',
              '女：三天打鱼，两天晒网的。',
              '男：那可不行。你得坚持，要不没有效果啊！',
              '女：我也想啊，可是最近工作太忙了。',
            ],
            questionPrompt: '问：女的最近锻炼身体了吗？',
            explanationVi:
              '“三天打鱼，两天晒网” — Thành ngữ ba ngày đánh cá hai ngày phơi lưới ví việc tập luyện thất thường.',
          },
          {
            number: 27,
            part: 2,
            options: {
              A: '商场促销',
              B: '质量不好',
              C: '样式不好',
              D: '颜色不好',
            },
            answer: 'A',
            transcript: [
              '男：请问，这件黑色的羽绒服多少钱？',
              '女：现在打6折，140元。这件羽绒服的样式很适合您。',
              '男：这么便宜，是不是质量不好啊？',
              '女：不是的，质量您尽管放心，现在商场在搞促销活动。',
            ],
            questionPrompt: '问：羽绒服降价的原因是什么？',
            explanationVi:
              '“现在商场在搞促销活动” — Người bán giải thích giá thấp vì cửa hàng đang khuyến mãi.',
          },
          {
            number: 28,
            part: 2,
            options: {
              A: '非常方便',
              B: '根本没用',
              C: '浪费时间',
              D: '节省时间',
            },
            answer: 'C',
            transcript: [
              '男：你在电话里都说了一个小时了！能不能快点儿？',
              '女：谁让你不肯过来的？我早就说了这事不好弄。',
              '男：早知道这么麻烦我就过去了。',
              '女：马上就好了！还有最后一个环节。',
            ],
            questionPrompt: '问：男的认为打电话解决问题怎么样？',
            explanationVi:
              '“早知道这么麻烦我就过去了” — Lời tiếc giá biết phiền thế đã tự đi cho thấy người nói thấy tốn thời gian.',
          },
          {
            number: 29,
            part: 2,
            options: {
              A: '里面有许多故事',
              B: '作者都是小人物',
              C: '女的不喜欢看',
              D: '男的不喜欢看',
            },
            answer: 'A',
            transcript: [
              '男：你看过小人书吗？',
              '女：没有啊。是小人物写的书吗？',
              '男：哪儿啊，就是故事书。里面画有很多有意思的故事，很多人都喜欢看。',
              '女：是吗？能借我看看吗？',
              '男：没问题。你来我的宿舍拿吧，我有好几本呢。',
            ],
            questionPrompt: '问：关于小人书，下列说法哪项正确？',
            explanationVi:
              '“里面画有很多有意思的故事，很多人都喜欢看” — Các câu chuyện thú vị được thể hiện qua nhiều hình vẽ.',
          },
          {
            number: 30,
            part: 2,
            options: {
              A: '不理解',
              B: '不耐烦',
              C: '不认识',
              D: '不熟悉',
            },
            answer: 'B',
            transcript: [
              '男：现在有时间吗？我想和你谈谈。',
              '女：我现在没有时间陪你瞎聊。',
              '男：我就想跟你说几句话，不会耽误你很久的。',
              '女：我们之间还有什么可谈的？你还是节省点儿时间吧。',
            ],
            questionPrompt: '问：女的对男的是什么态度？',
            explanationVi: '“瞎聊” — Câu hỏi còn gì để nói cho thấy cô đã mất kiên nhẫn.',
          },
        ],
      },
      {
        id: 'hsk5-m06-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '《非诚勿扰》是江苏卫视一档适应现代生活节奏的大型婚恋交友节目，它为广大单身男女提供了公开的恋爱交友平台，优秀的节目制作和全新的婚恋交友模式使它得到了观众和网友的广泛关注。新节目的互动形式完全突破了过去传统的交友方式，体现了新时代男女的恋爱观。节目中的24位单身女生以亮灯和灭灯的方式来决定报名男嘉宾的去留。经过“爱之初体验”、“爱之再判断”、“爱之终决选”、“男生权利”等规则来决定男女嘉宾的速配结果。',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: {
              A: '电视剧',
              B: '电影',
              C: '电视节目',
              D: '书名',
            },
            answer: 'C',
            questionPrompt: '31. 上文中的《非诚勿扰》指的是什么？',
            explanationVi:
              '“《非诚勿扰》是江苏卫视一档适应现代生活节奏的大型婚恋交友节目” — Bài giới thiệu đây là một chương trình trên đài truyền hình Giang Tô.',
          },
          {
            number: 32,
            part: 2,
            options: {
              A: '婚恋交友',
              B: '现代生活',
              C: '影视评论',
              D: '歌曲比赛',
            },
            answer: 'A',
            questionPrompt: '32. 《非诚勿扰》的主题是什么？',
            explanationVi:
              '“它为广大单身男女提供了公开的恋爱交友平台” — Mục đích là giúp nam nữ độc thân kết bạn và tìm người yêu.',
          },
          {
            number: 33,
            part: 2,
            options: {
              A: '爱之初体验',
              B: '爱之再判断',
              C: '男生权利',
              D: '女生权利',
            },
            answer: 'D',
            questionPrompt: '33. 下列哪项不是《非诚勿扰》的规则？',
            explanationVi:
              '“男生权利” — Danh sách các vòng có quyền của nam khách mời nhưng không liệt kê quyền của nữ.',
          },
        ],
      },
      {
        id: 'hsk5-m06-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '15世纪，一位威尼斯商人经常要出门做生意，但又担心妻子会外出和别的男人在一起。一个雨天，他走在街道上，鞋后跟沾了许多泥，因而步履艰难。商人由此受到启发。因为威尼斯是座水城，船是主要的交通工具。商人认为妻子穿上高跟鞋将无法在跳板上行走，这样就可以把她困在家里了。不料，他的妻子穿上这双鞋子，感到十分新奇，就由佣人陪伴，上船下船，到处游玩。高跟鞋使她变得更加漂亮，讲求时髦的女士争相效仿，于是，高跟鞋便很快地流行起来了。',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: {
              A: '鞋后跟会沾满泥',
              B: '威尼斯是座水城',
              C: '穿高跟鞋很舒适',
              D: '穿高跟鞋很漂亮',
            },
            answer: 'A',
            questionPrompt: '34. 这位商人受到了什么启发？',
            explanationVi:
              '“鞋后跟沾了许多泥，因而步履艰难。商人由此受到启发” — Bùn bám đầy gót làm đi lại khó khăn, từ đó ông nảy ra ý tưởng.',
          },
          {
            number: 35,
            part: 2,
            options: {
              A: '很难受',
              B: '很高兴',
              C: '无所谓',
              D: '很伤心',
            },
            answer: 'B',
            questionPrompt: '35. 穿上高跟鞋之后，商人的妻子怎么样？',
            explanationVi: '“感到十分新奇” — Bà thấy giày mới lạ và thích thú đi chơi khắp nơi.',
          },
          {
            number: 36,
            part: 2,
            options: {
              A: '不让妻子到处走',
              B: '让妻子更加漂亮',
              C: '让其他女人效仿',
              D: '想多赚一点儿钱',
            },
            answer: 'A',
            questionPrompt: '36. 这位商人最初发明高跟鞋的目的是什么？',
            explanationVi: '“把她困在家里” — Người chồng thường đi xa nên ban đầu muốn hạn chế vợ ra ngoài.',
          },
        ],
      },
      {
        id: 'hsk5-m06-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '明天就是母亲节了，这是我当母亲之后迎来的第一个母亲节。看着5个月大的儿子，我情不自禁地落下了眼泪。真是没有孩子的时候体会不到父母的恩情。妈妈为我辛苦了一辈子，我从来没给她买过什么母亲节的礼物。每当提起礼物的时候，妈妈总是说浪费，让我省下钱自己买书。这次母亲节我该为妈妈做点儿什么了，哪怕只是为妈妈捶捶背、洗洗脚、陪她老人家吃顿饭，也可以表达我对妈妈的祝福。',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: {
              A: '“我”的儿子不听话',
              B: '第一次过节太高兴了',
              C: '没人给“我”买礼物',
              D: '体会到当母亲不容易',
            },
            answer: 'D',
            questionPrompt: '37. “我”为什么情不自禁地落下了眼泪？',
            explanationVi:
              '“妈妈为我辛苦了一辈子” — Khi tự làm mẹ, người kể thấm thía bao vất vả của mẹ mình.',
          },
          {
            number: 38,
            part: 2,
            options: {
              A: '给妈妈买一本书',
              B: '给妈妈买块蛋糕',
              C: '为妈妈做一顿饭',
              D: '给妈妈捶背洗脚',
            },
            answer: 'D',
            questionPrompt: '38. 这个母亲节，“我”可能给妈妈送什么礼物？',
            explanationVi:
              '“捶捶背、洗洗脚” — Cô nêu những việc bình dị như đấm lưng và rửa chân để tỏ lòng hiếu thảo.',
          },
          {
            number: 39,
            part: 2,
            options: {
              A: '刚刚当上母亲不长时间',
              B: '儿子给“我”买了礼物',
              C: '“我”平时花钱很浪费',
              D: '“我”给妈妈买了礼物',
            },
            answer: 'A',
            questionPrompt: '39. 关于“我”，下列说法哪项正确？',
            explanationVi:
              '“看着5个月大的儿子，我情不自禁地落下了眼泪” — Con trai mới năm tháng tuổi nên cô mới làm mẹ chưa lâu.',
          },
        ],
      },
      {
        id: 'hsk5-m06-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '今天是周末，兰州人的夜生活刚刚开始，但是张永良却没有这样的心情和条件。他又开始上夜班了，为了早一点儿实现他的买房梦，他要尽量抓紧时间多拉客人。最近，善于观察的张永良发现，晚上医院门前的生意不错，于是晚上大部分时间他都在这里等活儿。上夜班的这些大夫一出门就要打的，在这地方拉人既安全又可靠。夜班的疲劳会让张永良在等活儿时偶尔会闭上眼睛小睡一下。尽管是一小会儿，但他未来的房子也许正悄悄地出现在他的梦中。',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: {
              A: '出租车司机',
              B: '售楼经理',
              C: '医生',
              D: '工人',
            },
            answer: 'A',
            questionPrompt: '40. 张永良是做什么工作的？',
            explanationVi:
              '“上夜班的这些大夫一出门就要打的，在这地方拉人既安全又可靠” — Ông đón khách đi taxi trước bệnh viện, đó là công việc của tài xế.',
          },
          {
            number: 41,
            part: 2,
            options: {
              A: '买车',
              B: '买房子',
              C: '睡个好觉',
              D: '当医生',
            },
            answer: 'B',
            questionPrompt: '41. 张永良有一个什么样的梦想？',
            explanationVi: '“为了早一点儿实现他的买房梦” — Ông cố làm thêm để sớm thực hiện giấc mơ mua nhà.',
          },
          {
            number: 42,
            part: 2,
            options: {
              A: '夜班医生要坐出租车',
              B: '医生一般都比较有钱',
              C: '医院门前比较安全',
              D: '医生自己都没有车',
            },
            answer: 'A',
            questionPrompt: '42. 为什么医院门前的生意比较好？',
            explanationVi:
              '“上夜班的这些大夫一出门就要打的” — Các bác sĩ trực đêm vừa ra cổng đã cần gọi taxi.',
          },
        ],
      },
      {
        id: 'hsk5-m06-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '生活中杨秀丽休闲的方式都跟京剧有关，她不但在家里听戏，还经常参加戏迷的表演活动。通过表演能够释放压力，还能够找到一些工作之外的自信。为了学戏，她把自己喜欢的京剧片段存到电脑里，一有时间就仔细研究。电脑里还保存着她自己在电视台表演时录下来的节目。不久前，她和戏迷朋友还在互联网上建了一个名叫“戏迷之家”的主页。通过这个主页，杨秀丽认识了很多地方的戏友，也经常跟他们在网上讨论，交流心得体会。杨秀丽有很多心爱的首饰，可是在日常生活中她从来不戴，这些珍贵的首饰只在她登上舞台时人们才能看到，而且，家里衣柜的绝大部分空间都放满了她收集的各类戏服。',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: {
              A: '在家里听京剧',
              B: '在外面演京剧',
              C: '与戏迷交流心得',
              D: '以上都是',
            },
            answer: 'D',
            questionPrompt: '43. 杨秀丽的休闲方式是什么？',
            explanationVi:
              '“杨秀丽休闲的方式都跟京剧有关” — Cả ba hoạt động đều gắn với Kinh kịch, sở thích của bà.',
          },
          {
            number: 44,
            part: 2,
            options: {
              A: '家里',
              B: '网上',
              C: '剧院',
              D: '公司',
            },
            answer: 'B',
            questionPrompt: '44. 杨秀丽经常在哪儿和戏迷们交流心得体会？',
            explanationVi:
              '“也经常跟他们在网上讨论，交流心得体会” — Bà thường lên mạng trao đổi cảm nhận với những người cùng sở thích.',
          },
          {
            number: 45,
            part: 2,
            options: {
              A: '杨秀丽家的名字',
              B: '一个人的名字',
              C: '一个网站的名字',
              D: '一个组织的名字',
            },
            answer: 'C',
            questionPrompt: '45. “戏迷之家”是什么名字？',
            explanationVi: '“戏迷之家” là tên trang mạng bà và các bạn yêu kịch cùng lập.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m06-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '有一位老人， __46__，并且体弱多病，所以他决定卖掉自己漂亮的住宅，搬到养老院去。住宅底价是8万英镑，因为很多人想购买，所以价钱在不断 __47__。要不是身体不好，老人是不会卖掉这栋陪他度过大半生的住宅的。',
          '一个青年来到老人跟前，低声说：“我只有1万英镑。可是，如果您把住宅卖给我，我保证会让您生活在这里，和我一起生活。相信我，我会用整颗心来照顾您！”',
          '老人 __48__ 了，把住宅以1万英镑的价钱卖给了他。',
        ],
        questions: [
          {
            number: 46,
            options: {
              A: '无儿无女',
              B: '快快乐乐',
              C: '非常富有',
              D: '自由自在',
            },
            answer: 'A',
            explanationVi:
              'Không có con lại hay đau ốm giải thích ý định vào viện dưỡng lão, nên chọn “无儿无女”.',
          },
          {
            number: 47,
            options: {
              A: '下降',
              B: '上升',
              C: '平稳',
              D: '平常',
            },
            answer: 'B',
            explanationVi: 'Nhiều người muốn mua nên giá nhà liên tục tăng, nên chọn “上升”.',
          },
          {
            number: 48,
            options: {
              A: '笑',
              B: '哭',
              C: '愤怒',
              D: '愉快',
            },
            answer: 'A',
            explanationVi: 'Lời hứa chăm sóc khiến ông vui, mỉm cười rồi đồng ý bán rẻ, nên chọn “笑”.',
          },
        ],
      },
      {
        id: 'hsk5-m06-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '小泽征尔是世界著名的指挥家。在一次世界优秀指挥家大赛中，他按照指定的乐谱 __49__ 演奏，但他听到了错误的演奏声音。开始，他以为是乐队演奏出了错误，就停下来重新演奏，但还是 __50__。他觉得是乐谱有问题。可是，在场的作曲家坚持说乐谱 __51__ 没有问题。面对一大批音乐大师和权威人士，他想了又想，最后大声说：“ __52__！”话音刚落，评委席上的评委们立即站起来，以热烈的掌声祝贺他夺得了第一名。',
        ],
        questions: [
          {
            number: 49,
            options: {
              A: '指示',
              B: '指挥',
              C: '观看',
              D: '欣赏',
            },
            answer: 'B',
            explanationVi:
              'Chủ thể là nhạc trưởng nên hành động là chỉ huy dàn nhạc biểu diễn, nên chọn “指挥”.',
          },
          {
            number: 50,
            options: {
              A: '正确',
              B: '不对',
              C: '问题',
              D: '难看',
            },
            answer: 'B',
            explanationVi: 'Chơi lại mà vẫn sai nên “还是” dẫn tình trạng cũ, nên chọn “不对”.',
          },
          {
            number: 51,
            options: {
              A: '绝对',
              B: '可能',
              C: '不会',
              D: '能够',
            },
            answer: 'A',
            explanationVi:
              'Nhạc sĩ một mực khẳng định nên cần phó từ diễn tả mức chắc chắn tuyệt đối, nên chọn “绝对”.',
          },
          {
            number: 52,
            options: {
              A: '乐谱真的没有错',
              B: '大家谁都没有错',
              C: '一定是乐谱错了',
              D: '感谢大家对我的帮助',
            },
            answer: 'C',
            explanationVi:
              'Ông tin vào tai mình và khẳng định bản nhạc đã sai trước cả hội đồng, nên chọn “一定是乐谱错了”.',
          },
        ],
      },
      {
        id: 'hsk5-m06-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '小猫、小熊、小羊还有小猴一起在森林里玩儿。他们看见小狗正在造房子，小猫说：“ __53__”',
          '“好啊！”小羊说，“我要把房子造在 __54__ 上。这样，我一出门就能吃到青青的草。”',
          '小猫说：“ __55__。我要把房子造在小河边。这样，会有好多小鱼在河里等着我。”',
          '小熊说：“我是 __56__ 在山洞里的，要不我们就在这里挖一个洞吧！”',
          '小猴听了说：“那怎么行？我看，还是住在树上最好，那多自在呀！”',
          '新房子到底造在哪儿呢？',
        ],
        questions: [
          {
            number: 53,
            options: {
              A: '我们也来造一间房子，怎么样？',
              B: '我们和小狗一起玩儿吧。',
              C: '小狗多勤劳啊！',
              D: '我们一起去小狗的新家吧。',
            },
            answer: 'A',
            explanationVi:
              'Thấy chó xây nhà, mèo đề nghị cả nhóm cũng xây một căn, nên chọn “我们也来造一间房子，怎么样？”.',
          },
          {
            number: 54,
            options: {
              A: '沙漠',
              B: '地球',
              C: '山谷',
              D: '草地',
            },
            answer: 'D',
            explanationVi: 'Cừu muốn vừa ra cửa đã có cỏ nên chọn đồng cỏ, nên chọn “草地”.',
          },
          {
            number: 55,
            options: {
              A: '不好',
              B: '同意',
              C: '很好',
              D: '好吗',
            },
            answer: 'A',
            explanationVi: 'Mèo thích ăn cá nên phản đối ý xây nhà trên đồng cỏ, nên chọn “不好”.',
          },
          {
            number: 56,
            options: {
              A: '居住',
              B: '玩耍',
              C: '吃饭',
              D: '饮食',
            },
            answer: 'A',
            explanationVi: 'Trước cụm nơi chốn “在山洞里” cần động từ chỉ việc sinh sống, nên chọn “居住”.',
          },
        ],
      },
      {
        id: 'hsk5-m06-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '随着中国国际 __57__ 的不断提高，世界各地逐步掀起了“学汉语热”。中国的文化正逐步为世界所 __58__、所接受，中国的工农业产品正逐步跨入更多国家的国门。 __59__，或者只知道一些被歪曲了的形象。但是今天的中国 __60__ 不同于以往，它正在以全新的姿态面对世界、面对未来。',
        ],
        questions: [
          {
            number: 57,
            options: {
              A: '位置',
              B: '地位',
              C: '地步',
              D: '地方',
            },
            answer: 'B',
            explanationVi: '“国际地位” là vị thế quốc tế, phù hợp với động từ nâng cao.',
          },
          {
            number: 58,
            options: {
              A: '了解',
              B: '放弃',
              C: '坚持',
              D: '听说',
            },
            answer: 'A',
            explanationVi: 'Hiểu biết văn hóa là bước đi trước việc tiếp nhận văn hóa đó, nên chọn “了解”.',
          },
          {
            number: 59,
            options: {
              A: '很多外国人原来对中国一无所知',
              B: '很多外国人试图了解中国的情况',
              C: '很多外国人从来不愿意到中国来',
              D: '很多外国人迷上了中国文化',
            },
            answer: 'A',
            explanationVi:
              'Vế sau nói chỉ biết hình ảnh sai lệch, vế trước nêu khả năng hoàn toàn chưa biết, nên chọn “很多外国人原来对中国一无所知”.',
          },
          {
            number: 60,
            options: {
              A: '毕竟',
              B: '既然',
              C: '竟然',
              D: '居然',
            },
            answer: 'A',
            explanationVi:
              'Phó từ nhấn mạnh thực tế Trung Quốc ngày nay xét cho cùng đã khác xưa, nên chọn “毕竟”.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '据美国研究人员一项关于寂寞的测试显示，假如一个人的朋友处于寂寞状态，那么这个人陷入寂寞状态的可能性比正常人大52%。即便是他朋友的朋友陷入了寂寞状态，那么他也会比正常人更容易寂寞。寂寞情绪更容易在朋友之间传染，是一种可以像感冒那样传播的病症。',
        options: {
          A: '朋友寂寞不寂寞与自己无关',
          B: '朋友的朋友寂寞会传染给自己',
          C: '“寂寞”一词是美国人创造的',
          D: '寂寞是一种不能传播的病症',
        },
        answer: 'B',
        explanationVi: 'Ngay cả sự cô đơn của bạn của bạn cũng làm tăng khả năng mình cô đơn.',
      },
      {
        number: 62,
        passage:
          '这段时间，公务员报考热一直是很多人热议的话题。80万人报名，只有50万人符合条件参加了考试。平均报考比例近50:1，报考比例最高的职位竞争比高达2187:1。有人认为，这些数字说明，公务员招考已经成为当今中国竞争最激烈的考试之一。今年是公务员招考以来最“热”的一年。',
        options: {
          A: '今年参加公务员考试的人数是80万',
          B: '公务员平均报考比例为2187:1',
          C: '公务员考试一直是中国竞争最激烈的考试',
          D: '今年是公务员招考最火的一年',
        },
        answer: 'D',
        explanationVi: 'Từ chỉ mức cao nhất cho biết đây là năm thi công chức sôi động nhất.',
      },
      {
        number: 63,
        passage:
          '“二人转”又称“蹦蹦”，是东北地区喜闻乐见、具有浓郁地方色彩的民间艺术，至今已有三百多年的发展历史，长期以来深受东北群众尤其是广大农民的喜爱。它的语言通俗易懂、幽默风趣、充满生活气息。二人转是在原来的东北秧歌、东北民歌的基础上逐渐演变而成的。',
        options: {
          A: '二人转受东北群众尤其是广大农民的喜爱',
          B: '二人转是在西北秧歌的基础上演变而成的',
          C: '二人转的语言优美典雅，贴近生活',
          D: '二人转历史悠久，为中国人所喜爱',
        },
        answer: 'A',
        explanationVi: 'Bài nhấn mạnh nông dân trong số khán giả Đông Bắc yêu thích loại hình này.',
      },
      {
        number: 64,
        passage:
          '赛龙舟是端午节的重要习俗之一。它起源于古时楚国人因舍不得屈原投江死去而划船追赶的故事。传说屈原跳江后，人们争先恐后地划船去追寻，追至洞庭湖时仍看不见屈原的踪迹。所以后来每年的农历五月初五，人们都要举行赛龙舟以表示纪念，人们希望通过赛龙舟赶走江中的鱼，以免鱼吃掉屈原的身体。',
        options: {
          A: '端午节是为了纪念楚国人屈原',
          B: '端午节起源于赶走江中的鱼',
          C: '赛龙舟是为了追赶江中的鱼',
          D: '端午节在每年的五月五号',
        },
        answer: 'A',
        explanationVi: 'Chuyện người nước Sở chèo thuyền đuổi theo Khuất Nguyên gắn với lễ tưởng niệm ông.',
      },
      {
        number: 65,
        passage:
          '成语是汉语中一种定型的词组或短句。成语有固定的结构形式和固定的说法，表示一定的意义，在语句中是作为一个整体来应用的。成语有很大一部分是从古代流传下来的，在用词方面往往不同于现代汉语，常包含一个故事或者典故。在语言形式上，成语一般是四字结构，字面不能随意更换。',
        options: {
          A: '成语有固定的结构形式',
          B: '成语可以拆开来使用',
          C: '成语都是现代创造的',
          D: '成语都是四个字的',
        },
        answer: 'A',
        explanationVi: 'Thành ngữ có cách nói và kết cấu ổn định.',
      },
      {
        number: 66,
        passage:
          '据调查，从性别比例看，男性网上购物总金额为84亿元，女性网购金额略低于男性，为78亿元。其中，学生半年网购总金额已达31亿，是非学生半年网购总金额的近1/4。有报告称，2010年中国网购市场规模将达到4640亿元，届时网上销售额将占到社会商品零售总额的3%以上。',
        options: {
          A: '女性网购的金额低于男性',
          B: '学生从来不在网上购物',
          C: '男性在网上购物的比例较小',
          D: '2010年中国网上销售额会增加3%',
        },
        answer: 'A',
        explanationVi: 'Số tiền mua qua mạng của phụ nữ được mô tả là thấp hơn nam giới một chút.',
      },
      {
        number: 67,
        passage:
          '唐朝末期做买卖的人，把糖加到冰里吸引顾客。到了宋代，市场上冷食的花样就多起来了，商人们还在里面加上水果或果汁。元代的商人甚至在冰中加上果浆和牛奶，这和现代的冰淇淋已经十分相似了。',
        options: {
          A: '唐朝商人把果汁加到冰里吸引顾客',
          B: '宋代商人把糖加到冰里来吸引顾客',
          C: '元代商人在冰中加上了果浆和牛奶',
          D: '唐朝商人把牛奶加到冰里吸引顾客',
        },
        answer: 'C',
        explanationVi: 'Bài gắn việc thêm sữa và nước quả vào đá với thương nhân thời Nguyên.',
      },
      {
        number: 68,
        passage:
          '大学生的求职简历上，除了要包括姓名、年龄、专业、联系方式等个人基本情况外，更要将实践经历、爱好特长、自我评价和求职意向用最明了、最简洁的方式介绍出来，其中应重点介绍必要的技能水平及专长。每一部分要力求条理清楚，使人一目了然。后面再附上自己的成绩单、实践成果及证书复印件等。',
        options: {
          A: '求职简历上要详细介绍爱好',
          B: '求职简历上要重点介绍专长',
          C: '求职简历上无须附证书复印件',
          D: '个人基本信息要放到最后一页',
        },
        answer: 'B',
        explanationVi: 'Sơ yếu lý lịch cần nhấn mạnh kỹ năng cần thiết và sở trường.',
      },
      {
        number: 69,
        passage:
          '国内外医生专家和患者都在寻找天然绿色药物，而中药在这方面有着自己独特的优势。好的中药不仅对治疗心脏病有效，而且对其他脏器也有调理、保健作用。',
        options: {
          A: '中药有很大的副作用',
          B: '中药治疗没什么效果',
          C: '中药能调理其他脏器',
          D: '中药对其他脏器有伤害',
        },
        answer: 'C',
        explanationVi: 'Đoạn kết còn nêu tác dụng điều hòa các cơ quan khác của thuốc theo bài đọc.',
      },
      {
        number: 70,
        passage:
          '最早发行信用卡的机构并不是银行，而是一些百货商店、饮食业、娱乐业和汽油公司。美国的一些商店、饮食店为招揽顾客，推销商品，扩大营业额，有选择地在一定范围内发给顾客一种类似金属徽章的信用筹码，后来演变成为用塑料制成的卡片，作为顾客购货消费的凭证。一般信用卡都是先消费后付款，通常不具有存款功能。',
        options: {
          A: '银行不是最早发行信用卡的机构',
          B: '最早使用的信用卡是塑料卡片',
          C: '信用卡一般都是先付款后消费',
          D: '信用卡通常都可以存款',
        },
        answer: 'A',
        explanationVi: 'Câu mở đầu loại ngân hàng khỏi vị trí đơn vị phát hành thẻ đầu tiên.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m06-r-p1',
        rangeLabel: 'Câu 71–74',
        paragraphs: [
          '在动物园里，小骆驼问妈妈：“妈妈，为什么我们的眼毛那么长？”骆驼妈妈说：“当风沙来的时候，长长的眼毛可以让我们在风沙中看到方向。”小骆驼又问：“为什么我们的背上长了个大包，丑死了！”骆驼妈妈说：“这个叫驼峰，可以帮我们储存大量的水和营养，让我们可以很好地适应沙漠中的生活。”小骆驼又问：“妈妈，为什么我们的脚掌那么厚？”骆驼妈妈说：“那可以让我们重重的身子不至于陷在软软的沙子里。”小骆驼高兴坏了：“原来我们这么有用啊！可是妈妈，为什么我们还在动物园里，不去沙漠远足呢？”',
          '天生我材必有用，可惜现在没人用。一种良好的心态、一本成功的教材和一个无限的舞台就是成功。每个人的潜能是无限的，关键是要找到一个能充分发挥潜能的舞台。',
        ],
        questions: [
          {
            number: 71,
            prompt: '骆驼的长眼毛有什么用处？',
            options: {
              A: '漂亮',
              B: '在风沙中看到方向',
              C: '阻挡灰尘',
              D: '指引方向',
            },
            answer: 'B',
            explanationVi: 'Theo lạc đà mẹ, lông mi dài giúp nhìn được hướng đi giữa gió cát.',
          },
          {
            number: 72,
            prompt: '骆驼的驼峰有什么用处？',
            options: {
              A: '承载东西',
              B: '美观',
              C: '储存水和营养',
              D: '没什么用',
            },
            answer: 'C',
            explanationVi: 'Lời lạc đà mẹ trong truyện mô tả bướu là nơi dự trữ nước và chất dinh dưỡng.',
          },
          {
            number: 73,
            prompt: '小骆驼听了妈妈的话后为什么特别高兴？',
            options: {
              A: '因为它发现自己非常有用',
              B: '因为它可以走出动物园',
              C: '因为它的脚掌很厚',
              D: '因为它的眼毛很漂亮',
            },
            answer: 'A',
            explanationVi: 'Lạc đà con vui vì nhận ra những đặc điểm của mình rất hữu ích.',
          },
          {
            number: 74,
            prompt: '根据上文，成功的关键是什么？',
            options: {
              A: '一种良好的心态',
              B: '一本成功的教材',
              C: '发挥潜能的舞台',
              D: '拥有无限的潜能',
            },
            answer: 'C',
            explanationVi: 'Lời kết nhấn mạnh phải tìm môi trường để phát huy hết tiềm năng.',
          },
        ],
      },
      {
        id: 'hsk5-m06-r-p2',
        rangeLabel: 'Câu 75–78',
        paragraphs: [
          '“拥有”是宝贵的财富。我们因为拥有知识和能力而骄傲自豪，因为拥有亲情和友情而幸福快乐，而如果不知道珍惜就会使它们分文不值。有人忙于追求自己的梦想，却忽略了身边的亲情和友情，总是等到失去时才认识到[[u]]它[[/u]]的珍贵；有人拥有许多金钱，却身心劳累，不敢放弃。太阳刚升起的时候是最灿烂的，但只有热爱阳光的人才能够体会到它的温暖。',
          '饥饿的人把粮食看得比金钱重要许多倍，寒冷的人把衣服看得比珠宝重要，只因为他们能够真正体会到粮食和衣服的重要性。成功的人珍惜自己的成功，失败的人珍惜自己的付出，因为他们知道成功的不易，付出的辛劳也不易。他们知道，只有现在的拥有才最值得珍惜，失去的和将来的只是[[u]]水中月、镜中花[[/u]]。',
        ],
        questions: [
          {
            number: 75,
            prompt: '根据上文，什么会使我们骄傲自豪？',
            options: {
              A: '拥有财富',
              B: '拥有知识',
              C: '拥有爱情',
              D: '拥有阳光',
            },
            answer: 'B',
            explanationVi: 'Tác giả nói kiến thức và năng lực khiến ta thấy tự hào.',
          },
          {
            number: 76,
            prompt: '上文第一段中画线词语“它”指代什么？',
            options: {
              A: '亲情和友情',
              B: '知识和能力',
              C: '金钱和财富',
              D: '幸福和快乐',
            },
            answer: 'A',
            explanationVi: 'Đại từ thay cho tình thân và tình bạn vừa được nhắc ở vế trước.',
          },
          {
            number: 77,
            prompt: '什么样的人能够体会到粮食的重要性？',
            options: {
              A: '饥饿的人',
              B: '寒冷的人',
              C: '成功的人',
              D: '失败的人',
            },
            answer: 'A',
            explanationVi: 'Người đang đói mới cảm nhận rõ giá trị của lương thực.',
          },
          {
            number: 78,
            prompt: '上文最后一段画线的“水中月、镜中花”的意思是什么？',
            options: {
              A: '比喻很不现实的东西',
              B: '比喻美丽漂亮的事物',
              C: '比喻坚固的事物',
              D: '比喻纯洁的事物',
            },
            answer: 'A',
            explanationVi: 'Trăng dưới nước và hoa trong gương đều thấy được mà không nắm được.',
          },
        ],
      },
      {
        id: 'hsk5-m06-r-p3',
        rangeLabel: 'Câu 79–82',
        paragraphs: [
          '劳动课上，老师带着我们到学校的后山捡柴。我和三名同学跑向后山顶，在一棵大树旁，我发现了一堆干枯的小树枝，急忙奔过去，却一脚跌进一个深深的坑里。同学喊来了老师。老师站在坑边上，看了我许久，说：“跌进坑里，别急着向上看，我们不拉你上来！”“老师，我上不去！”我在坑里急得大叫。“在里面待着吧，我们走！”老师像陌生人一样带着同学们走了。',
          '“老师，我出不去！”我一边哭一边生气地在坑里喊。无意间我看见了一道亮光，于是擦干眼泪，坐起来向亮光处爬去。透出亮光的地方有一个洞，我钻了进去，越钻越亮，不一会儿到了山坡上，一转身我就跳了出来。',
          '老师和同学们都站在山坡上，随着我的出现，山坡上响起了热烈的掌声。我所有的不快此时都消失了。老师说：“同学们，记住，跌进坑里，别急着向上看，一心寻求别人的帮助，这样会使你看不见自己脚下最方便的路。”',
          '三十多年过去了，我还无法忘记儿时跌进坑里自己爬出来的经历，老师的话也一直印在我的脑海里。直到今天，每当生活中遇到失败和意想不到的打击时，我总是这样提醒和鼓励自己：跌进坑里，别急着向上看，一心寻求别人的帮助，这样会使你看不见自己脚下最方便的路。',
        ],
        questions: [
          {
            number: 79,
            prompt: '在劳动课上，“我”遇到了什么事？',
            options: {
              A: '没有去上课',
              B: '掉进了坑里',
              C: '发现了树枝',
              D: '想找老师',
            },
            answer: 'B',
            explanationVi: 'Người kể rơi xuống hố trong tiết lao động.',
          },
          {
            number: 80,
            prompt: '老师为什么不管“我”？',
            options: {
              A: '没有时间管“我”',
              B: '去找别人帮忙',
              C: '想让“我”自己出来',
              D: '不心疼“我”',
            },
            answer: 'C',
            explanationVi: 'Thầy chờ trên sườn đồi vì muốn học trò tự tìm đường ra.',
          },
          {
            number: 81,
            prompt: '这件事最后的结果是什么？',
            options: {
              A: '“我”自己从坑里跳了出来',
              B: '“我”一直在坑里哭',
              C: '老师把“我”拉了上来',
              D: '同学把“我”拉了上来',
            },
            answer: 'A',
            explanationVi: 'Người kể cuối cùng tự tìm được lối và nhảy ra khỏi hố.',
          },
          {
            number: 82,
            prompt: '上文告诉我们什么？',
            options: {
              A: '遇到困难时先要自己想办法',
              B: '到山上捡柴要小心',
              C: '永远不要帮助别人',
              D: '要注意照顾好自己',
            },
            answer: 'A',
            explanationVi: 'Trải nghiệm dưới hố dạy người kể trước hết phải tự tìm cách giải quyết.',
          },
        ],
      },
      {
        id: 'hsk5-m06-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '爱迪生的发明有一千多项，如电灯、留声机、电影机等。然而童年的爱迪生因为家中贫穷，只上过几年学。他12岁便到火车上去卖报了。他非常热爱学习，常常一边卖报一边看书，抓紧时间学习、做实验。爱迪生的父亲平时对家里人要求很严格，他规定全家每天晚上11点半前必须关灯睡觉。可是，爱迪生卖完报纸回到家后常常是晚上11点了，这样他就没时间做自己喜欢的实验了。他想来想去，终于想出一个好办法，能让爸爸支持自己做实验。',
          '一天，爱迪生用铜线在树上架起了电线，直接接到他的好朋友家，并把当天卖剩下的报纸和一台电报机留在朋友家。晚上到家后，爱迪生的爸爸要看报纸，爱迪生说今天的报纸卖完了。开始爸爸并没有觉得可惜。爱迪生为了引起爸爸的兴趣，就开始说报纸上的内容如何新鲜有趣，没有看真是非常可惜。爱迪生的爸爸听他讲得如此生动，真的非常想看。于是他问爱迪生还能不能想办法找一份来。爱迪生说，他的朋友还有一份，他可以用电报把报纸的内容传过来。这个时候爱迪生的爸爸已经非常想看报纸了，于是就痛快地答应了他。爱迪生终于可以做实验了。',
        ],
        questions: [
          {
            number: 83,
            prompt: '下列哪项可能不是童年的爱迪生所喜欢的？',
            options: {
              A: '学习',
              B: '卖报',
              C: '做实验',
              D: '上学',
            },
            answer: 'B',
            explanationVi: 'Edison phải bán báo vì nhà nghèo nên đó khó là sở thích.',
          },
          {
            number: 84,
            prompt: '爱迪生的父亲是一个怎样的人？',
            options: {
              A: '严厉的人',
              B: '活泼的人',
              C: '开朗的人',
              D: '大方的人',
            },
            answer: 'A',
            explanationVi: 'Cách cha quản chặt việc làm thí nghiệm cho thấy ông nghiêm khắc.',
          },
          {
            number: 85,
            prompt: '爱迪生想出了一个什么办法让爸爸支持自己做实验？',
            options: {
              A: '把爸爸赶出家门',
              B: '去朋友家做实验',
              C: '让爸爸看报纸',
              D: '让爸爸生气',
            },
            answer: 'C',
            explanationVi: 'Edison tận dụng sở thích đọc báo của cha để có thời gian làm thí nghiệm.',
          },
          {
            number: 86,
            prompt: '爱迪生的爸爸为什么想看报纸？',
            options: {
              A: '报纸上的内容非常有趣',
              B: '不看报纸爸爸不能睡觉',
              C: '报纸上有爱迪生的发明',
              D: '儿子的报纸卖不完',
            },
            answer: 'A',
            explanationVi: 'Cậu kể nội dung hấp dẫn đến mức cha muốn tự đọc tờ báo.',
          },
        ],
      },
      {
        id: 'hsk5-m06-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '真正的友情什么都不靠，不靠事业、祸福和身份，不靠经历、地位和处境。因此，所谓朋友，是使对方活得更加温暖、更加自在的那些人。',
          '友情因为不讲究回报而变得更加深刻，不管彼此是平衡还是不平衡。友情是精神上的寄托。有时它并不需要太多的言语，只需要彼此真心相待。',
          '人生在世，可以没有事业，却不可以没有友情。如果用友情来帮助事业，那么事业一定会成功；如果因为事业而寻找友情，那么你一定寻找不到。二者不可颠倒。',
          '人的一生需要接触很多人，因此，有两个层次的友情，宽泛意义的友情和严格意义的友情。前者是一个人全部经历的光明面，但不管多宽，都要警惕邪恶，防范虚伪，反对背叛；后者是一个人终其一生所寻找的精神归宿。',
        ],
        questions: [
          {
            number: 87,
            prompt: '关于友情，下列说法错误的是：',
            options: {
              A: '它不需要什么依靠',
              B: '它可以帮助事业取得成功',
              C: '它讲究回报',
              D: '它是精神上的寄托',
            },
            answer: 'C',
            explanationVi: 'Câu hỏi tìm ý sai, tình bạn sâu sắc chính vì không đòi đền đáp.',
          },
          {
            number: 88,
            prompt: '友情需要什么？',
            options: {
              A: '事业帮助',
              B: '丰富的言语',
              C: '真心相待',
              D: '相互的平衡',
            },
            answer: 'C',
            explanationVi: 'Bài nói đôi khi chỉ cần đối đãi chân thành với nhau.',
          },
          {
            number: 89,
            prompt: '事业和友情的关系是：',
            options: {
              A: '有事业就有友情',
              B: '有友情就有事业',
              C: '事业可以建立友情',
              D: '友情可以帮助事业',
            },
            answer: 'D',
            explanationVi: 'Theo đoạn ba, tình bạn có thể góp sức cho sự nghiệp thành công.',
          },
          {
            number: 90,
            prompt: '友情可以分为哪两个层次？',
            options: {
              A: '宽泛意义的和严格意义的',
              B: '光明面的和阴暗面的',
              C: '正义的和邪恶的',
              D: '真诚的和虚伪的',
            },
            answer: 'A',
            explanationVi: 'Tác giả phân biệt tình bạn hiểu theo nghĩa rộng và theo nghĩa chặt chẽ.',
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
        words: ['和你', '开', '我', '个', '只不过', '玩笑'],
        acceptedAnswers: ['我只不过和你开个玩笑。'],
        explanationVi:
          '“只不过” hạ nhẹ lời nói, nghĩa là chỉ đùa thôi. Đặt “和你” trước cụm ly hợp “开个玩笑”.',
      },
      {
        number: 92,
        words: ['老师', '我们', '学习', '努力', '要求'],
        acceptedAnswers: ['老师要求我们努力学习。'],
        explanationVi:
          'Trong mẫu “要求 + người + hành động”, “我们” vừa là đối tượng của yêu cầu vừa là người thực hiện “努力学习”.',
      },
      {
        number: 93,
        words: ['找到', '我们', '才', '好不容易', '你家'],
        acceptedAnswers: ['我们好不容易才找到你家。'],
        explanationVi:
          '“好不容易……才……” nhấn mạnh phải rất vất vả mới tìm được. “找到” diễn tả đã tìm thấy và đi với “你家”.',
      },
      {
        number: 94,
        words: ['究竟', '我', '该', '哪个', '选择', '不知道', '好'],
        acceptedAnswers: ['我不知道究竟该选择哪个好。'],
        explanationVi:
          '“不知道” dẫn câu hỏi gián tiếp. “究竟” nhấn mạnh sự phân vân trong “该选择哪个好”, nên chọn cái nào thì tốt.',
      },
      {
        number: 95,
        words: ['看过', '没', '教室里', '书', '在', '她'],
        acceptedAnswers: ['她没在教室里看过书。'],
        explanationVi:
          'Phủ định trải nghiệm dùng “没……过”. Cụm nơi chốn “在教室里” đứng trước hành động “看过书”.',
      },
      {
        number: 96,
        words: ['搬到', '那辆车', '这个箱子', '把', '上去'],
        acceptedAnswers: ['把这个箱子搬到那辆车上去。'],
        explanationVi:
          'Đưa vật cần chuyển lên trước bằng “把这个箱子”. “搬到” dẫn đích đến, còn “上去” chỉ hướng đưa lên xe.',
      },
      {
        number: 97,
        words: ['面条', '很好吃', '师傅', '做的', '这位'],
        acceptedAnswers: ['这位师傅做的面条很好吃。'],
        explanationVi:
          '“这位师傅做的” là cụm định ngữ bổ nghĩa cho “面条”. Phần vị ngữ “很好吃” nhận xét món mì.',
      },
      {
        number: 98,
        words: ['深刻的', '这件事', '我们', '留下了', '给', '印象'],
        acceptedAnswers: ['这件事给我们留下了深刻的印象。'],
        explanationVi:
          'Trong “给我们留下了深刻的印象”, “给我们” nêu người nhận ấn tượng và “深刻的” bổ nghĩa cho “印象”.',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。（即使……也……）',
      keywords: ['进步', '提高', '即使', '也', '发展'],
      sampleEssay:
        '今年，随着汉语学院的发展，同学们参加了更多的汉语实践活动，汉语水平有了很大的提高，即使最难学的听力和语法也有了很大的进步。大家都很高兴，希望每个人在新的一年里都有进一步的发展。',
      sampleTranslationVi:
        'Năm nay, cùng với sự phát triển của Học viện Hán ngữ, các bạn sinh viên được tham gia nhiều hoạt động thực hành tiếng Trung hơn và trình độ đã nâng lên rõ rệt. Ngay cả hai phần khó nhất là nghe và ngữ pháp cũng tiến bộ rất nhiều. Ai nấy đều vui và mong mỗi người sẽ tiến xa hơn trong năm mới.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m06-q100.webp',
      imageAlt: 'Những chiếc bánh Trung thu, một chiếc được cắt đôi để lộ phần nhân.',
      sceneHintVi: 'Có thể tả hình dáng và hương vị bánh, rồi kể gia đình bạn thường làm gì trong đêm rằm.',
      sampleEssay:
        '月饼是中国人过中秋节的一种传统美食。在中秋节的时候，中国人都要吃月饼。月饼有各种各样的馅儿，香甜可口。月饼的形状像月亮，圆圆的，表示团圆。中秋节时，家人一般要聚在一起，一边吃月饼，一边赏月，一边交谈。',
      sampleTranslationVi:
        'Bánh Trung thu là món ngon truyền thống của người Trung Quốc vào dịp Tết Trung thu. Đến ngày này, mọi người đều ăn bánh. Bánh có nhiều loại nhân, thơm ngọt ngon miệng. Hình bánh tròn như vầng trăng, tượng trưng cho sự đoàn viên. Dịp Trung thu, cả nhà thường quây quần vừa ăn bánh, vừa ngắm trăng và trò chuyện.',
    },
  },
};
