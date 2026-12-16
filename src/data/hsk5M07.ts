import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M07_EXAM: Hsk5Exam = {
  id: 'hsk5-m07',
  code: 'HSK5-M07',
  title: 'Đề thi thử HSK 5 · Mô phỏng 7 (HSK5-M07)',
  subtitle:
    'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 7',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m07.mp3',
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
        id: 'hsk5-m07-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '商场',
              B: '图书馆',
              C: '饭店',
              D: '家里',
            },
            answer: 'C',
            transcript: ['男：您好！请问您几位？', '女：您好！两位。帮我们找一个清净点儿的位置。'],
            questionPrompt: '问：对话最可能发生在什么地方？',
            explanationVi:
              '“两位。帮我们找一个清净点儿的位置” — Hai khách nhờ tìm một chỗ ngồi yên tĩnh trong nhà hàng.',
          },
          {
            number: 2,
            part: 1,
            options: {
              A: '电视不值4000块',
              B: '女的新买了一台电视',
              C: '男的丢了4000块',
              D: '女的丢了4000块',
            },
            answer: 'A',
            transcript: ['男：快来看看我新买的电视！', '女：4000块就买了这么一个破东西，一点儿都不值！'],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi:
              '“4000块就买了这么一个破东西，一点儿都不值” — Anh chê đồ tệ và nói bỏ bốn nghìn mua tivi thật không đáng.',
          },
          {
            number: 3,
            part: 1,
            options: {
              A: '狗是从宠物市场买的',
              B: '狗是女的跟陈姐要的',
              C: '女的一直很喜欢小狗',
              D: '狗是从陈姐那儿买的',
            },
            answer: 'B',
            transcript: [
              '男：你怎么也养狗了？是从宠物市场买来的吗？',
              '女：我原来不喜欢小狗，看见陈姐家的小狗很可爱，就要来了。',
            ],
            questionPrompt: '问：根据对话，下列哪项正确？',
            explanationVi:
              '“看见陈姐家的小狗很可爱，就要来了” — Cô thấy chó con nhà chị Trần đáng yêu nên xin về nuôi.',
          },
          {
            number: 4,
            part: 1,
            options: {
              A: '医院',
              B: '银行',
              C: '学校',
              D: '邮局',
            },
            answer: 'B',
            transcript: ['男：您好！我想把这张卡销户。', '女：请稍等。这是您的存款本金和利息。'],
            questionPrompt: '问：对话可能发生在哪儿？',
            explanationVi:
              '“存款本金和利息” — Thủ tục đóng tài khoản và nhận cả gốc lẫn lãi diễn ra ở ngân hàng.',
          },
          {
            number: 5,
            part: 1,
            options: {
              A: '工作',
              B: '出差',
              C: '看演唱会',
              D: '跟朋友见面',
            },
            answer: 'C',
            transcript: [
              '男：听说小李又去北京了，他怎么总出差呀？',
              '女：这次可不是为了工作，而是去看演唱会。',
            ],
            questionPrompt: '问：小李这次为什么去北京？',
            explanationVi:
              '“这次可不是为了工作，而是去看演唱会” — Người nói xác định mục đích chuyến đi lần này là xem ca nhạc.',
          },
          {
            number: 6,
            part: 1,
            options: {
              A: '男的今天发工资了',
              B: '女的今天发工资了',
              C: '男的不想出去吃饭',
              D: '女的想请男的吃饭',
            },
            answer: 'A',
            transcript: ['男：今天我们出去吃饭吧，我发工资了。', '女：太好了！你好久没有请我出去吃饭了。'],
            questionPrompt: '问：根据对话，下列哪项正确？',
            explanationVi: '“我发工资了” — Anh báo mình vừa được trả lương.',
          },
          {
            number: 7,
            part: 1,
            options: {
              A: '这件事很严重',
              B: '这件事不严重',
              C: '想给妈妈打电话',
              D: '应该告诉妈妈',
            },
            answer: 'B',
            transcript: [
              '男：就这么点儿事儿，你还打电话告诉我妈妈了。',
              '女：事情这么严重，你还好意思说是小事儿！',
            ],
            questionPrompt: '问：男的是什么意思？',
            explanationVi: '“就这么点儿事儿” cho thấy anh coi đó là chuyện nhỏ.',
          },
          {
            number: 8,
            part: 1,
            options: {
              A: '蛋糕',
              B: '黄瓜',
              C: '海鲜',
              D: '西瓜',
            },
            answer: 'D',
            transcript: [
              '男：别吃蛋糕了，吃一块西瓜吧。',
              '女：谢谢，不吃了。晚上吃的海鲜，刚才还吃了几根黄瓜。',
            ],
            questionPrompt: '问：男的让女的吃什么？',
            explanationVi: '“吃一块西瓜吧” — Anh mời người kia ăn một miếng dưa hấu.',
          },
          {
            number: 9,
            part: 1,
            options: {
              A: '男的的茶叶价格很便宜',
              B: '男的的茶叶质量不好',
              C: '还有更便宜的茶叶',
              D: '男的的茶叶价格很贵',
            },
            answer: 'A',
            transcript: ['男：同等质量的茶叶，你再也找不到这么便宜的了。', '女：的确，你们的价格很吸引人。'],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi:
              '“你再也找不到这么便宜的了” — Anh quả quyết không thể tìm được trà rẻ như thế ở đâu khác.',
          },
          {
            number: 10,
            part: 1,
            options: {
              A: '今天晚上不能去吃饭',
              B: '今天晚上不加班',
              C: '今天晚上见朋友',
              D: '今天晚上和朋友吃饭',
            },
            answer: 'A',
            transcript: ['男：晚上一起吃饭吧，我有几个朋友想见见你。', '女：今天晚上要加班，再说吧。'],
            questionPrompt: '问：女的是什么意思？',
            explanationVi: '“今天晚上要加班” — Cô phải tăng ca tối nay nên không thể đi ăn.',
          },
          {
            number: 11,
            part: 1,
            options: {
              A: '男的身体不好',
              B: '陈大夫最近很忙',
              C: '女的没有时间',
              D: '男的经常帮女的',
            },
            answer: 'D',
            transcript: [
              '男：这几天有没有时间？我给你约好陈大夫了。',
              '女：太谢谢你了，不过总麻烦你真不好意思。',
            ],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi:
              '“太谢谢你了，不过总麻烦你真不好意思” — Cô ái ngại vì cứ làm phiền anh, chứng tỏ anh đã giúp nhiều lần.',
          },
          {
            number: 12,
            part: 1,
            options: {
              A: '元宵节',
              B: '春节',
              C: '元旦',
              D: '中秋节',
            },
            answer: 'A',
            transcript: [
              '男：明天过节，来我家吃元宵吧，然后我们一起去看灯会。',
              '女：好啊！我正想尝尝北方的元宵呢，看跟南方的汤圆到底有什么不同。',
            ],
            questionPrompt: '问：明天最可能是什么节日？',
            explanationVi: '“灯会” — Hội đèn lồng và món bánh trôi đặc trưng cho Tết Nguyên tiêu.',
          },
          {
            number: 13,
            part: 1,
            options: {
              A: '咖啡',
              B: '牛奶',
              C: '可乐',
              D: '水',
            },
            answer: 'D',
            transcript: ['女：喝点儿什么，可乐还是咖啡？', '男：谢谢，给我杯热水吧，最近有点儿感冒。'],
            questionPrompt: '问：男的想喝什么？',
            explanationVi: '“给我杯热水吧” — Anh trực tiếp xin một cốc nước nóng.',
          },
          {
            number: 14,
            part: 1,
            options: {
              A: '觉得小丽一定能考上',
              B: '觉得男的说的有道理',
              C: '觉得小丽不应该考上',
              D: '觉得小丽学习非常好',
            },
            answer: 'C',
            transcript: ['男：我们班小丽考上研究生了。', '女：她那样也能考上研究生啊？早知道我也去考了。'],
            questionPrompt: '问：女的是什么意思？',
            explanationVi:
              '“她那样也能考上研究生啊” — Câu hỏi tu từ bộc lộ cô khó tin Tiểu Lệ có thể đỗ cao học.',
          },
          {
            number: 15,
            part: 1,
            options: {
              A: '女的要去旅游',
              B: '男的要去旅游',
              C: '男的要买茶叶',
              D: '男的喜欢喝茶',
            },
            answer: 'B',
            transcript: [
              '男：听说云南有很多名胜古迹，我最近打算去那儿旅旅游。',
              '女：我是去不了了，帮我买点儿茶叶回来吧。',
            ],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi:
              '“听说云南有很多名胜古迹，我最近打算去那儿旅旅游” — Anh dự định đi Vân Nam tham quan danh lam thắng cảnh.',
          },
          {
            number: 16,
            part: 1,
            options: {
              A: '冬天',
              B: '春天',
              C: '秋天',
              D: '夏天',
            },
            answer: 'A',
            transcript: ['男：明天有大雪，多穿点儿衣服。', '女：不用你提醒，我已经看天气预报了。'],
            questionPrompt: '问：现在最可能是什么季节？',
            explanationVi: '“明天有大雪” — Dự báo tuyết lớn là dấu hiệu giúp suy ra mùa đông.',
          },
          {
            number: 17,
            part: 1,
            options: {
              A: '女的没有驾照',
              B: '男的是司机',
              C: '女的是交警',
              D: '男的是交警',
            },
            answer: 'D',
            transcript: ['男：对不起，请出示您的驾驶执照。', '女：对不起，我忘带了。'],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi:
              '“对不起，请出示您的驾驶执照” — Yêu cầu xuất trình bằng lái phù hợp với vai trò cảnh sát giao thông.',
          },
          {
            number: 18,
            part: 1,
            options: {
              A: '学校',
              B: '商店',
              C: '公园',
              D: '医院',
            },
            answer: 'D',
            transcript: [
              '女：大夫，我昨天晚上发烧了，现在还头疼呢。',
              '男：是感冒。我先给你开点儿药，回去以后按时吃。',
            ],
            questionPrompt: '问：他们最可能在什么地方？',
            explanationVi: '“发烧” — Hỏi triệu chứng sốt, nhức đầu rồi kê thuốc là tình huống khám bệnh.',
          },
          {
            number: 19,
            part: 1,
            options: {
              A: '小孩衣服贵',
              B: '大人衣服贵',
              C: '小孩东西多',
              D: '男的衣服贵',
            },
            answer: 'A',
            transcript: ['男：现在小孩衣服都比大人衣服贵。', '女：可不是嘛！小孩的东西哪有便宜的啊？'],
            questionPrompt: '问：女的是什么意思？',
            explanationVi:
              '“可不是嘛！小孩的东西哪有便宜的啊” — Câu hỏi có thứ gì của trẻ con mà rẻ hàm ý cô cũng thấy quần áo đắt.',
          },
          {
            number: 20,
            part: 1,
            options: {
              A: '现在',
              B: '吃饭前',
              C: '背完单词',
              D: '天黑前',
            },
            answer: 'C',
            transcript: [
              '男：你们先去吧，我想背完英语单词再走。',
              '女：天都黑了，你也别看得太晚，我们吃完饭再回来找你。',
            ],
            questionPrompt: '问：男的什么时候走？',
            explanationVi: '“我想背完英语单词再走” — Người nói muốn học thuộc hết từ tiếng Anh rồi mới đi.',
          },
        ],
      },
      {
        id: 'hsk5-m07-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: {
              A: '很得意',
              B: '很伤心',
              C: '很生气',
              D: '很发愁',
            },
            answer: 'C',
            transcript: [
              '男：李老师今天又发火了。',
              '女：他怎么总发火啊？',
              '男：谁知道呢？看样子挺生气的。',
              '女：既然当了班主任，很多事就避免不了了。',
            ],
            questionPrompt: '问：根据对话，可以知道李老师怎么样？',
            explanationVi: '“发火” nghĩa là nổi nóng, phù hợp với nhận xét thầy Lý đang rất giận.',
          },
          {
            number: 22,
            part: 2,
            options: {
              A: '无所谓',
              B: '很重视',
              C: '很害怕',
              D: '没准备',
            },
            answer: 'B',
            transcript: [
              '男：明天的面试准备得怎么样了？',
              '女：一直在准备呢。',
              '男：这次面试对你来说很重要，得把握住机会呀。',
              '女：我知道，我会尽力的。',
              '男：那我们可就等你的好消息了。',
            ],
            questionPrompt: '问：女的对明天的面试是什么态度？',
            explanationVi:
              '“这次面试对你来说很重要” — Cô biết buổi phỏng vấn quan trọng và hứa sẽ cố hết sức.',
          },
          {
            number: 23,
            part: 2,
            options: {
              A: '写完了',
              B: '还没有写',
              C: '快写完了',
              D: '刚开始写',
            },
            answer: 'C',
            transcript: [
              '男：你的毕业论文写完了吗？',
              '女：还差一点儿。',
              '男：你到现在还没写完，究竟想不想毕业了？',
              '女：论文的电子文件不见了，所以才耽误了。',
              '男：好，明天一定要交给我。',
            ],
            questionPrompt: '问：女的的论文写得怎么样了？',
            explanationVi: '“还差一点儿” nghĩa là chỉ còn một chút nữa sẽ viết xong.',
          },
          {
            number: 24,
            part: 2,
            options: {
              A: '价格有些贵',
              B: '上班不能穿',
              C: '出差不能穿',
              D: '不适合自己',
            },
            answer: 'A',
            transcript: [
              '女：先生，这件衣服挺适合您的。',
              '男：好是好，就是有点儿贵。',
              '女：您别嫌贵，这件衣服无论是上班还是出差都可以穿。',
              '男：好，那我再考虑考虑吧。',
            ],
            questionPrompt: '问：男的觉得这件衣服怎么样？',
            explanationVi: 'Cấu trúc khen trước rồi dùng “就是” dẫn điểm chưa ưng là giá cao.',
          },
          {
            number: 25,
            part: 2,
            options: {
              A: '向家里人借的',
              B: '向朋友借的',
              C: '向银行借的',
              D: '自己攒的',
            },
            answer: 'C',
            transcript: [
              '男：小王又买了套新房子。',
              '女：他家里人不是都反对他买房子吗？',
              '男：可不是嘛！不过这次买房子，他没有向家里人借钱。',
              '女：他哪儿来那么多钱呀？',
              '男：银行贷款。',
            ],
            questionPrompt: '问：小王买房子的钱是从哪儿来的？',
            explanationVi: '“银行贷款” chỉ tiền vay từ ngân hàng.',
          },
          {
            number: 26,
            part: 2,
            options: {
              A: '学校',
              B: '超市',
              C: '饭店',
              D: '商店',
            },
            answer: 'C',
            transcript: [
              '女：先生，请问您需要点儿什么？',
              '男：你们这儿的特色菜是什么？',
              '女：川菜。我们这儿的川菜很正宗。',
              '男：是吗？那我看看菜单。',
            ],
            questionPrompt: '问：对话可能发生在什么地方？',
            explanationVi: '“特色菜” — Thực đơn, món đặc sản và món Tứ Xuyên đều gợi bối cảnh nhà hàng.',
          },
          {
            number: 27,
            part: 2,
            options: {
              A: '抽烟',
              B: '喝酒',
              C: '下象棋',
              D: '玩游戏',
            },
            answer: 'C',
            transcript: [
              '男：咱爸最近在忙什么？',
              '女：还是老样子。',
              '男：还那么爱下象棋呀？',
              '女：咱爸不抽烟，不喝酒，就是爱下象棋，怎么玩儿也玩儿不够。',
            ],
            questionPrompt: '问：他们爸爸的爱好是什么？',
            explanationVi: '“下象棋” — Bố chỉ mê cờ tướng, chơi bao nhiêu cũng không chán.',
          },
          {
            number: 28,
            part: 2,
            options: {
              A: '小丽平时说话很少',
              B: '男的看不起小丽',
              C: '小丽很热情',
              D: '小丽会功夫',
            },
            answer: 'A',
            transcript: [
              '男：这么好的办法是谁想出来的？',
              '女：当然是小丽。',
              '男：看不出来呀，小丽还真有两下子。',
              '女：她平时不言不语的，关键时候总能想出好点子。',
              '男：真了不起！',
            ],
            questionPrompt: '问：根据对话，下列哪项正确？',
            explanationVi: '“不言不语” mô tả Tiểu Lệ thường ngày rất ít nói.',
          },
          {
            number: 29,
            part: 2,
            options: {
              A: '男的周末要加班',
              B: '女的周末要出去玩儿',
              C: '女的是个工程师',
              D: '男的不服从领导安排',
            },
            answer: 'A',
            transcript: [
              '男：周末又不能出去玩儿了。',
              '女：为什么呀？',
              '男：我们单位临时决定加班。',
              '女：那只能改天了，你这个大工程师可真忙啊！',
              '男：我也没办法呀，只能服从领导安排。',
            ],
            questionPrompt: '问：根据对话，下列哪项正确？',
            explanationVi: '“我们单位临时决定加班” — Cơ quan đột xuất yêu cầu anh làm thêm cuối tuần.',
          },
          {
            number: 30,
            part: 2,
            options: {
              A: '小李',
              B: '小李同学',
              C: '大学校长',
              D: '单位领导',
            },
            answer: 'B',
            transcript: [
              '男：怎么一个人在这儿喝咖啡？',
              '女：办公室里人太多，我想安静一下。',
              '男：在开会吗？',
              '女：不是，小李的大学同学来了。',
            ],
            questionPrompt: '问：谁来办公室了？',
            explanationVi: '“小李的大学同学来了” — Người đến là bạn cùng học đại học của Tiểu Lý.',
          },
        ],
      },
      {
        id: 'hsk5-m07-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '号称人间仙境的九寨沟位于四川省境内，因周围有9个藏族村寨而得名。九寨沟海拔在2000米以上，周围是原始森林，沟内分布着108个湖泊，有“童话世界”之誉。九寨沟一年四季都适合旅游，但是秋天去最好。过去人们都以为冬季九寨沟不适合旅游，但是随着成都到九寨沟旅游公路的开通，才发现九寨沟冬季也同样很美丽。九寨沟的藏家房屋顶上都要插上彩色的帆，帆的颜色有蓝色、白色、红色、绿色、黄色，蓝色代表天空，白色代表云朵，红色代表大山，绿色代表树木，黄色代表大地。',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: {
              A: '因为有9个汉族村寨',
              B: '因为有9个藏族村寨',
              C: '因为有9个少数民族',
              D: '因为有9条沟',
            },
            answer: 'B',
            questionPrompt: '31. 九寨沟因为什么而得名？',
            explanationVi:
              '“因周围有9个藏族村寨而得名” — Tên Cửu Trại Câu bắt nguồn từ chín làng người Tạng xung quanh.',
          },
          {
            number: 32,
            part: 2,
            options: {
              A: '九寨沟冬天不适合旅游',
              B: '九寨沟位于四川省境内',
              C: '九寨沟有108个湖泊',
              D: '九寨沟有很多藏族居民',
            },
            answer: 'A',
            questionPrompt: '32. 下列说法哪项不正确？',
            explanationVi:
              '“九寨沟一年四季都适合旅游” — Cần tìm ý sai vì tác giả nói cả bốn mùa đều thích hợp du lịch.',
          },
          {
            number: 33,
            part: 2,
            options: {
              A: '天空',
              B: '大山',
              C: '树木',
              D: '大地',
            },
            answer: 'B',
            questionPrompt: '33. 藏家屋顶上红色的帆代表什么？',
            explanationVi: '“红色代表大山” — Bài quy ước màu đỏ tượng trưng cho núi cao.',
          },
        ],
      },
      {
        id: 'hsk5-m07-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '毛泽东少年时代和小伙伴放牛时，经常在山坡上玩耍，一玩儿起来往往就误了放牛。怎样才能既保证放好牛，又让大家玩儿得痛快呢？毛泽东和大家商量了个办法。他把同伴们组织起来分成三班：一班看牛，不让它们吃了庄稼；一班割草；一班去采野果子。每天轮班，今天看牛的，明天割草，后天去采野果子。这样，各人都有自己的工作。和毛泽东在一起，不仅能放好牛，而且玩儿得痛快。因此，小伙伴都乐意同毛泽东一起放牛，还称他为“牛司令”。',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: {
              A: '毛泽东上不起学',
              B: '毛泽东不爱放牛',
              C: '毛泽东负责割草',
              D: '毛泽东是“牛司令”',
            },
            answer: 'D',
            questionPrompt: '34. 下列哪项是正确的？',
            explanationVi: '“牛司令” — Các bạn đặt biệt danh cho Mao Trạch Đông là chỉ huy chăn bò.',
          },
          {
            number: 35,
            part: 2,
            options: {
              A: '两班',
              B: '三班',
              C: '四班',
              D: '没分班',
            },
            answer: 'B',
            questionPrompt: '35. 毛泽东把同伴们分成几班？',
            explanationVi:
              '“他把同伴们组织起来分成三班” — Cậu tổ chức các bạn thành ba nhóm thay phiên nhau.',
          },
          {
            number: 36,
            part: 2,
            options: {
              A: '懒惰',
              B: '聪明',
              C: '有领导能力',
              D: '爱玩儿',
            },
            answer: 'A',
            questionPrompt: '36. 下列哪项不是少年毛泽东的性格特点？',
            explanationVi:
              '“他把同伴们组织起来分成三班” — Việc tổ chức cả nhóm cho thấy óc chỉ huy và sự lanh lợi, không thể hiện tính lười.',
          },
        ],
      },
      {
        id: 'hsk5-m07-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '我有一个朋友，一直在澳大利亚上学，偶尔也会去一家超市打工。据说，他上班的第一天就学习遇到歹徒抢劫的情况该怎么办。令他很吃惊的是，人家告诉他要积极地配合歹徒抢劫。为什么呢？因为在西方人看来，生命是第一重要的，任何物质都没有生命重要。在超市里发生抢劫时一定不能反抗，因为那样冒险的做法可能会导致歹徒失去理性，反而更容易危及顾客的生命安全。最明智的做法是暂时答应歹徒的要求，保护好顾客的安全。同时，超市里安的监视器不只是用来监视顾客的，它更大的作用是在遇到歹徒抢劫时能拍下歹徒的长相以便于警察破案。',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: {
              A: '超市',
              B: '医院',
              C: '市场',
              D: '学校',
            },
            answer: 'A',
            questionPrompt: '37. 朋友在什么地方打工？',
            explanationVi: '“超市” — Câu đầu giới thiệu người bạn thỉnh thoảng làm thêm ở siêu thị.',
          },
          {
            number: 38,
            part: 2,
            options: {
              A: '冒险反抗',
              B: '配合歹徒',
              C: '保护客人',
              D: '保护商品',
            },
            answer: 'B',
            questionPrompt: '38. 根据上文，在超市如果遇到歹徒抢劫该怎么办？',
            explanationVi:
              '“令他很吃惊的是，人家告诉他要积极地配合歹徒抢劫” — Bài kể nhân viên được yêu cầu hợp tác vì ưu tiên bảo vệ tính mạng.',
          },
          {
            number: 39,
            part: 2,
            options: {
              A: '生命',
              B: '物质',
              C: '金钱',
              D: '健康',
            },
            answer: 'A',
            questionPrompt: '39. 在西方人看来，什么是第一重要的？',
            explanationVi:
              '“因为在西方人看来，生命是第一重要的，任何物质都没有生命重要” — Lời giải thích đặt giá trị sinh mạng cao hơn mọi tài sản.',
          },
        ],
      },
      {
        id: 'hsk5-m07-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '公司有个规定，谁要是违反了这个规定，就要被扣200块钱。昨天，小孙愁眉苦脸地说：“我被发现违反规定了。”小丽问：“怎么回事呀？”小孙说：“我上网看奥运会直播的时候被经理当场发现了。”小丽替小孙感到不服气，说：“关心一下奥运怎么了？看着咱们国家的金牌数不断增加，说不定工作起来更有劲儿呢！”“就是啊！”小孙委屈地说，“怎么就我倒霉啊！”小丽说：“也怪你不会看。我是先计算好比赛快结束的时间，然后再点开网页直接看比赛的关键时刻，这样被发现的机会就小了。”小孙一听，笑着说：“还是你聪明。不过，经理说，要是我能抓住另一个工作时间看比赛的，就可以用这个来弥补我的过错了。”',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: {
              A: '扣200块钱',
              B: '扣400块钱',
              C: '扣500块钱',
              D: '扣100块钱',
            },
            answer: 'A',
            questionPrompt: '40. 违反公司的规定会怎样？',
            explanationVi: '“扣200块钱” — Quy định đầu bài nêu mức khấu trừ hai trăm tệ cho người vi phạm.',
          },
          {
            number: 41,
            part: 2,
            options: {
              A: '自己违反规定被发现了',
              B: '发现小丽违反规定了',
              C: '害怕自己会被开除',
              D: '觉得自己没有小丽聪明',
            },
            answer: 'A',
            questionPrompt: '41. 小孙为什么发愁？',
            explanationVi: '“我被发现违反规定了” — Quản lý đã bắt gặp Tiểu Tôn xem thi đấu trong giờ làm.',
          },
          {
            number: 42,
            part: 2,
            options: {
              A: '看中国队参加的比赛',
              B: '看比赛的关键时刻',
              C: '看比赛的开始阶段',
              D: '比赛结束以后再看',
            },
            answer: 'B',
            questionPrompt: '42. 小丽怎么在工作时间看奥运比赛？',
            explanationVi: '“看比赛的关键时刻” — Tiểu Lệ chỉ mở trang vào lúc quyết định gần cuối trận.',
          },
        ],
      },
      {
        id: 'hsk5-m07-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '每天清晨六七点钟，如果你注意一下，就会发现有很多中小学生匆匆地赶路去学校。他们有个共同的特点，就是背着又大又沉的书包。有时，书包大得能遮住他们的身体，只露出小小的脑袋。有关部门对全市中小学生书包的重量进行了调查，发现一年级小学生书包的重量是3公斤左右。到了小学六年级，书包重量就增加到6.5公斤。到了初一则达到9.6公斤！高中生书包的重量还会有所增加。因为学习压力很大，中小学生的上学时间普遍很早，大多数学校7：30上学是正常的，有的地方7：10就算迟到了。因此，早上6点多，甚至5点多孩子们就必须起床。晚上，为了完成作业，学生们常常要到10点才能睡觉。',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: {
              A: '3公斤左右',
              B: '6.5公斤',
              C: '9.6公斤',
              D: '5公斤左右',
            },
            answer: 'A',
            questionPrompt: '43. 小学一年级学生书包的重量是多少？',
            explanationVi:
              '“发现一年级小学生书包的重量是3公斤左右” — Mốc ba kilôgam dành cho lớp một, các con số lớn hơn dành cho lớp trên.',
          },
          {
            number: 44,
            part: 2,
            options: {
              A: '6:30',
              B: '7:10',
              C: '7:30',
              D: '10:00',
            },
            answer: 'A',
            questionPrompt: '44. 学生们早上大概几点起床？',
            explanationVi:
              '“早上6点多，甚至5点多孩子们就必须起床” — Bài nói thường dậy sau sáu giờ nên sáu giờ rưỡi là lựa chọn gần nhất.',
          },
          {
            number: 45,
            part: 2,
            options: {
              A: '9:00',
              B: '10:00',
              C: '11:00',
              D: '12:00',
            },
            answer: 'B',
            questionPrompt: '45. 学生们晚上大概几点睡觉？',
            explanationVi:
              '“为了完成作业，学生们常常要到10点才能睡觉” — Học sinh thường phải làm bài đến mười giờ tối mới được ngủ.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m07-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '一位老太太坐在马路边，望着对面的高墙，总觉得它马上就会倒下。每次看到有人走过去，她就 __46__ 地提醒说：“那个墙要倒了，离远点儿吧。”被提醒的人总是不解地看着她，然后顺着墙根走过去了，但那个墙并 __47__ 倒。老太太很生气：“怎么不听我的话呢？”又有人走来，老太太又这样说。三天过去了，许多人从墙边走过去，并没有遇上危险。第四天，老太太感到有些 __48__，便走到墙根下仔细观看，然而就在此时，墙倒了，老太太被掩埋在砖石中。',
        ],
        questions: [
          {
            number: 46,
            options: {
              A: '善意',
              B: '恶意',
              C: '善良',
              D: '温柔',
            },
            answer: 'A',
            explanationVi:
              'Bà muốn người đi đường tránh nguy hiểm nên lời nhắc xuất phát từ thiện ý, nên chọn “善意”.',
          },
          {
            number: 47,
            options: {
              A: '没有',
              B: '已经',
              C: '刚刚',
              D: '正好',
            },
            answer: 'A',
            explanationVi: 'Nhiều người đã đi qua an toàn nên bức tường vẫn chưa đổ, nên chọn “没有”.',
          },
          {
            number: 48,
            options: {
              A: '难受',
              B: '高兴',
              C: '快乐',
              D: '奇怪',
            },
            answer: 'D',
            explanationVi: 'Ba ngày liền tường vẫn đứng khiến bà thấy lạ và đến xem, nên chọn “奇怪”.',
          },
        ],
      },
      {
        id: 'hsk5-m07-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '有一位女歌手，第一次登台演出，内心十分 __49__。想到自己马上就要上场了，面对上千名观众，她的手心都在冒汗。“ __50__”这时她突然觉得头脑一片空白，什么也记不住了，便产生了打退堂鼓的念头。',
          '就在这时，他的老师笑着走过来，随手将一个 __51__ 塞到她的手里，说道：“这里面写着你要唱的歌词，如果你在台上忘了词，就 __52__ 来看。”她握着这个纸团，像握着一根救命的稻草，匆匆上了台。也许有那个纸团握在手心，她的心里踏实了许多。那天她在台上发挥得很好，演出相当成功。但下台之后才发现，那个纸团里其实什么都没写。',
        ],
        questions: [
          {
            number: 49,
            options: {
              A: '放松',
              B: '轻松',
              C: '紧张',
              D: '兴奋',
            },
            answer: 'C',
            explanationVi:
              'Lần đầu lên sân khấu, lòng bàn tay đổ mồ hôi cho thấy cô hồi hộp, nên chọn “紧张”.',
          },
          {
            number: 50,
            options: {
              A: '要是在舞台上忘了歌词怎么办？',
              B: '要是我唱得不好怎么办？',
              C: '大家会不会喜欢我呢？',
              D: '要是我唱错了怎么办？',
            },
            answer: 'A',
            explanationVi:
              'Thầy bảo tờ giấy có lời bài hát vì cô sợ lên sân khấu quên lời, nên chọn “要是在舞台上忘了歌词怎么办？”.',
          },
          {
            number: 51,
            options: {
              A: '纸团',
              B: '苹果',
              C: '信件',
              D: '钢笔',
            },
            answer: 'A',
            explanationVi: 'Câu sau nhắc lại vật cô nắm chặt là một viên giấy vo tròn, nên chọn “纸团”.',
          },
          {
            number: 52,
            options: {
              A: '关闭',
              B: '打开',
              C: '写下',
              D: '留下',
            },
            answer: 'B',
            explanationVi: 'Giấy bị vo lại nên phải mở ra mới đọc được, nên chọn “打开”.',
          },
        ],
      },
      {
        id: 'hsk5-m07-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '这几天，动物们总是成群地在一起讨论着什么，原来主席选举大会就要举行了。',
          '“我看，应该选 __53__，因为他是上次的主席！”鸭子说。',
          '“不行！不行！老虎 __54__ 当了主席以后，心里就没有我们了，我才不要选他呢。”兔子说。',
          '“那就选我吧，我可 __55__ 像老虎一样。”大熊猫说。',
          '“ __56__！你整天除了吃就是睡，到时我们有事情找谁去呀？”小猫不客气地说。',
          '“我认为这个主席应该由小马来当。大家想想，每次我们有什么困难，是谁第一个站出来帮助我们的？”小狗动情地说。',
          '“对呀对呀，上次小马帮我把大米搬到了家，不然我可搬不动。”',
          '“上星期，我的脚摔断了，小马就每天送我上学。”',
          '动物们七嘴八舌地说着。',
          '最终小马当选了，他说：“我一定会好好儿为大家服务的。”',
        ],
        questions: [
          {
            number: 53,
            options: {
              A: '老虎',
              B: '兔子',
              C: '小马',
              D: '熊猫',
            },
            answer: 'A',
            explanationVi: 'Thỏ nhắc việc hổ làm chủ tịch kỳ trước, khớp với lời vịt đề cử, nên chọn “老虎”.',
          },
          {
            number: 54,
            options: {
              A: '曾经',
              B: '已经',
              C: '刚刚',
              D: '自从',
            },
            answer: 'D',
            explanationVi: '“自从……以后” đánh dấu thời điểm bắt đầu thay đổi, từ khi hổ làm chủ tịch.',
          },
          {
            number: 55,
            options: {
              A: '不会',
              B: '一定',
              C: '肯定',
              D: '可能',
            },
            answer: 'A',
            explanationVi: 'Gấu trúc muốn được bầu nên hứa sẽ không giống hổ, nên chọn “不会”.',
          },
          {
            number: 56,
            options: {
              A: '我同意',
              B: '你太懒了',
              C: '你太勤劳了',
              D: '你太胖了',
            },
            answer: 'B',
            explanationVi: 'Suốt ngày chỉ ăn và ngủ là căn cứ để mèo chê gấu trúc lười, nên chọn “你太懒了”.',
          },
        ],
      },
      {
        id: 'hsk5-m07-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '我们每个人对“禁烟”这个词都有自己的 __57__，有些人认为这是一些大型的烟草厂应该承担的责任，有些人认为这是环保部门应该做的事情。其实， __58__！',
          '近年来一直在提倡“禁烟”，但是要取得突破，还需要大众的认知及公共努力。例如，在日常生活及公共社交场所，我们到处可以看到“雾烟”，也常常可以 __59__ “脏气”。',
          '所以，在家中、公共场所无禁忌地吸烟，不仅对自己是一种 __60__，而且对身边的朋友、家人及下一代都会有很大的影响。',
        ],
        questions: [
          {
            number: 57,
            options: {
              A: '谅解',
              B: '方法',
              C: '理解',
              D: '理由',
            },
            answer: 'C',
            explanationVi: 'Sau đó là nhiều cách cắt nghĩa khác nhau về lệnh cấm hút thuốc, nên chọn “理解”.',
          },
          {
            number: 58,
            options: {
              A: '这个事情与“环保”有关',
              B: '这是我们每一个人的责任',
              C: '我们一定要取得零的突破',
              D: '在公共场所不能吸烟',
            },
            answer: 'B',
            explanationVi:
              'Tác giả mở rộng trách nhiệm từ nhà máy và cơ quan môi trường ra mọi người, nên chọn “这是我们每一个人的责任”.',
          },
          {
            number: 59,
            options: {
              A: '闻到',
              B: '听到',
              C: '见到',
              D: '喝到',
            },
            answer: 'A',
            explanationVi:
              'Với không khí có mùi khó chịu cần động từ chỉ cảm nhận bằng khứu giác, nên chọn “闻到”.',
          },
          {
            number: 60,
            options: {
              A: '危害',
              B: '危险',
              C: '折磨',
              D: '痛苦',
            },
            answer: 'A',
            explanationVi:
              'Danh từ sau “一种” chỉ tác hại của việc hút thuốc đối với chính mình, nên chọn “危害”.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '每年的七八月份，非洲大陆开始进入炎热干旱的季节，这种干旱会一直持续到来年的三月份，甚至更长时间。这里有很多世界上最珍贵的野生动物，它们生活在这里，也要随着夏季的来临度过一年中最热的一段时期。',
        options: {
          A: '每年三月份非洲大陆进入干旱的季节',
          B: '每年非洲大陆会有三个月干旱的季节',
          C: '非洲大陆的野生动物喜欢干旱的季节',
          D: '干旱季节使非洲大陆动物们生活艰难',
        },
        answer: 'D',
        explanationVi: 'Mùa khô nóng kéo dài nhiều tháng khiến động vật châu Phi khó sống.',
      },
      {
        number: 62,
        passage:
          '高等教育问题专家、上海交通大学的张教授认为，前几年高校以每年10%-20%的速度扩招研究生，考生报考热情高涨，报名率和录取率都有稳步的提高。而如今，研究生扩招比例应控制在5%以内。',
        options: {
          A: '高校以每年10%-20%的速度扩大招生',
          B: '如今，高校研究生扩招应超过5%',
          C: '如今，研究生扩招比例应低于5%',
          D: '上海交大研究生扩招比例在5%以内',
        },
        answer: 'C',
        explanationVi: 'Giới hạn tăng tuyển sinh sau đại học được nêu là trong mức 5%.',
      },
      {
        number: 63,
        passage:
          '有胃病的人饭后不要马上运动或工作，最好休息一下，等胃部的食物消化得差不多了再开始工作。或者慢步行走，也对消化比较好。另外可以适当地吃一些蔬菜水果类的食物，蔬菜最好煮得软一点儿再吃，这样胃会好受一点儿。',
        options: {
          A: '有胃病的人要吃软一点儿的水果',
          B: '刚吃完饭做运动可以促进胃消化',
          C: '有胃病的人饭后不要立刻运动或工作',
          D: '有胃病的人不能吃蔬菜水果类食物',
        },
        answer: 'C',
        explanationVi: 'Đoạn văn dặn người đau dạ dày tránh vận động hay làm việc ngay sau ăn.',
      },
      {
        number: 64,
        passage:
          '中秋节的时候，人们都要在桌子上摆上一些圆形的食物，像月饼、西瓜、苹果、葡萄等。到了晚上，一家人坐在一起，一边赏月一边吃东西。其中月饼和西瓜是绝对不能少的，这表现了人们对家人团圆相聚的期待。',
        options: {
          A: '中秋节时月饼和苹果是绝对不能少的',
          B: '中秋节是一个家人团聚的节日',
          C: '中秋节时人们只吃月饼',
          D: '桌子上摆水果是为了好看',
        },
        answer: 'B',
        explanationVi: 'Cảnh cả nhà ăn bánh ngắm trăng thể hiện ước mong sum họp dịp Trung thu.',
      },
      {
        number: 65,
        passage:
          '刺绣是中国民间传统手工艺之一，至少有两三千年的历史。在我们的现代生活中，还有很多人喜欢刺绣。刺绣在现代仍然有着广泛的用途，比如我们平时穿的衣服、系的围巾以及一些床上用品等，都经常用刺绣装饰。',
        options: {
          A: '刺绣在中国至少有两三千年的历史',
          B: '刺绣是中国最著名的传统手工艺',
          C: '刺绣的用途主要是在生活方面',
          D: '在现代，很少有人喜欢刺绣',
        },
        answer: 'A',
        explanationVi: 'Câu đầu xác định nghề thêu ở Trung Quốc đã có ít nhất hai đến ba nghìn năm.',
      },
      {
        number: 66,
        passage:
          '很多中国人喜欢吃土豆烧牛肉，但是由于土豆和牛肉在消化时所需要的时间不同，从而延长了胃肠消化、吸收的时间，久而久之则对身体不好，很容易得胃病。所以很多专家建议人们能够合理搭配饮食，尤其是人们的生活节奏加快了，饮食结构的合理性就显得更加重要了。',
        options: {
          A: '土豆和牛肉可以一起被消化',
          B: '土豆和牛肉经常同吃对身体不好',
          C: '中国人的饮食结构不合理',
          D: '多吃土豆烧牛肉对身体好',
        },
        answer: 'B',
        explanationVi: 'Theo bài đọc, vấn đề nằm ở thói quen ăn hai món cùng nhau lâu ngày.',
      },
      {
        number: 67,
        passage:
          '现在的年轻人都喜欢在夏天的时候吃冷饮。冷饮的种类也越来越多，各种果味的饮料、不同口味的雪糕、高级的香草冰淇淋，还有一大碗一大碗的冰粥，等等。其实，夏天饮用过多的冷饮对身体很不利，在夏天吃冷饮一定要适量。',
        options: {
          A: '年轻人不喜欢吃冷饮',
          B: '夏天吃冷饮对身体好',
          C: '夏天冷饮的种类比冬天多',
          D: '现在冷饮的种类越来越多',
        },
        answer: 'D',
        explanationVi: 'Từ “越来越多” mô tả sự gia tăng về chủng loại đồ uống lạnh.',
      },
      {
        number: 68,
        passage:
          '随着近代工业的发展，环境污染也随之产生。噪声污染就是环境污染的一种，它已经成为危害人类身体健康的一个重要因素。噪声污染与水污染、大气污染被看成是世界范围内的三大主要环境问题。',
        options: {
          A: '噪声污染是世界范围的环境问题',
          B: '环境污染是噪声污染中的一种',
          C: '噪声污染与近代工业的发展无关',
          D: '噪声污染已成为人类健康的第一大危害',
        },
        answer: 'A',
        explanationVi: 'Tiếng ồn được xếp cùng ô nhiễm nước và không khí ở quy mô thế giới.',
      },
      {
        number: 69,
        passage:
          '现在，心脏病已经越来越普遍了，心脏病患者的年龄也开始年轻化，因而心脏病的治疗问题也越来越受到关注。中医药治疗心脏病，同整个中医治疗学一样丰富多样。它可以多种药物内服，也可以内外结合治疗。临床方剂众多，可随病症加减，便于把握。',
        options: {
          A: '中医药可以治疗心脏病',
          B: '心脏病开始出现老龄化',
          C: '中医药治疗心脏病临床方剂少',
          D: '中医药治疗心脏病不便把握',
        },
        answer: 'A',
        explanationVi: 'Bài mô tả các cách dùng y học cổ truyền trong điều trị bệnh tim.',
      },
      {
        number: 70,
        passage:
          '老年人的营养与健康是一门学问。老年人由于生理上的变化，在冬季对高压低温气候的调节适应能力远比青年人差，容易影响体内平衡，从而引起种种不适或疾病。因此，在注意生活起居等方面养生的同时，还应该重视饮食方面的调养。',
        options: {
          A: '冬季老年人不容易生病',
          B: '冬季老年人的调节适应能力增强',
          C: '冬季老年人只需注意生活起居',
          D: '冬季老年人应该重视饮食调养',
        },
        answer: 'D',
        explanationVi: 'Câu kết nhấn mạnh người cao tuổi cần chú ý điều dưỡng qua ăn uống vào mùa đông.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m07-r-p1',
        rangeLabel: 'Câu 71–74',
        paragraphs: [
          '有两个南方商人，因为南方伞的质量好而且便宜，他们就各自带了很多雨伞到北方去卖。可是到了北方，他们才发现，北方人很少用伞，因为那里常年都不下雨，两个商人遇到了很大的麻烦。一个月后，两个商人在回家的路上相遇，一个垂头丧气，一个却非常高兴。',
          '“看你这样子是把伞都卖了，赚了不少钱吧？”',
          '“是啊，都卖了。”',
          '“北方不常下雨，谁用雨伞啊？我都因此破产了。你是怎么卖掉的？”',
          '“伞还是那些伞，我只是卖的时候把所有的‘雨伞’都改成了‘阳伞’，伞可以挡雨，难道就不能遮挡阳光吗？”',
          '其实有时候，人们的失败常常因为只想着事物的一方面，而成功也许只需要稍微地转一个弯，让思想跳出原有的圈子，这样一定会有令人惊奇的收获。',
        ],
        questions: [
          {
            number: 71,
            prompt: '两个南方商人到北方后发现：',
            options: {
              A: '北方不需要雨伞',
              B: '北方的天气很热',
              C: '北方根本不下雨',
              D: '北方人很少用伞',
            },
            answer: 'D',
            explanationVi: 'Đến nơi hai thương nhân mới biết người miền Bắc ít dùng ô.',
          },
          {
            number: 72,
            prompt: '两个商人的伞都卖出去了吗？',
            options: {
              A: '一个卖完了，一个没有',
              B: '都没卖出去',
              C: '都卖完了',
              D: '他们都破产了',
            },
            answer: 'A',
            explanationVi: 'Kết quả trái ngược là một người bán hết còn người kia không bán được.',
          },
          {
            number: 73,
            prompt: '下列哪项说法是正确的？',
            options: {
              A: '南方雨伞的质量不好',
              B: '北方经常下雨',
              C: '南方雨伞只能用来挡雨',
              D: '失败的人不会转换思路',
            },
            answer: 'D',
            explanationVi: 'Người thất bại bị bó buộc trong cách nghĩ ban đầu.',
          },
          {
            number: 74,
            prompt: '通过上文，我们知道成功需要：',
            options: {
              A: '坚持到底',
              B: '换个角度想问题',
              C: '把雨伞改成阳伞',
              D: '赶快转弯',
            },
            answer: 'B',
            explanationVi: 'Cùng một thị trường, thay đổi góc nhìn giúp người còn lại thành công.',
          },
        ],
      },
      {
        id: 'hsk5-m07-r-p2',
        rangeLabel: 'Câu 75–78',
        paragraphs: [
          '事物的发展都有一个渐进的过程，往往是从不完美走向完美，这在科技发展上表现得更为突出。电脑从房子大小到今天一本书的大小，变化是何等之大！如果一项发明创造因为不完美而被轻易否决，那人类科技也不会达到今天这样发达的程度了。同样，如果艺术家都将感觉不完美的作品放弃，很可能就一事无成。',
          '人生同样是不完美的，随处可见丑陋和罪恶。可是，尽管人生有那么多的不完美，我们还是应该积极投入生活，创造自己的人生。就算最终我们的人生还是不怎么完美，可我们却已在此过程中享受到了艺术家创作时的乐趣。面对如此的人生答卷，可以使人从中感到满足。而如果像完美主义者那样，唯恐自己的行为有什么美中不足，结果只能是离完美的境界越来越远。',
          '我们应该看到，这个世界是在进步的，人类生活也是在走向美好的。天灾人祸、疾病痛苦、社会文明，等等，都在人类的努力下得到不断的改善。忍受不足、追求完美，这就是人类做到这种改变的信条。',
        ],
        questions: [
          {
            number: 75,
            prompt: '根据上文，事物的发展过程是：',
            options: {
              A: '从小到大的',
              B: '一帆风顺的',
              C: '循序渐进的',
              D: '完美的',
            },
            answer: 'C',
            explanationVi:
              'Cái chưa hoàn thiện được cải tiến qua từng bước, cho thấy quá trình diễn ra dần dần.',
          },
          {
            number: 76,
            prompt: '我们应该怎样对待发明创造？',
            options: {
              A: '成功的就用，不成功的就扔掉',
              B: '只能成功不能失败',
              C: '把不完美的东西变成完美的',
              D: '放弃不完美的发明',
            },
            answer: 'C',
            explanationVi: 'Phát minh cũng cần được sửa đổi để từ chưa hoàn chỉnh trở nên hoàn chỉnh.',
          },
          {
            number: 77,
            prompt: '我们的人生可能是什么样子的？',
            options: {
              A: '不完美的',
              B: '丑陋的',
              C: '成功的',
              D: '罪恶的',
            },
            answer: 'A',
            explanationVi: 'Đoạn hai áp dụng nhận xét về sự không hoàn hảo vào chính cuộc đời.',
          },
          {
            number: 78,
            prompt: '根据上文，我们应该以什么样的态度对待生活？',
            options: {
              A: '必须追求完美',
              B: '顺其自然',
              C: '忍受不足，追求完美',
              D: '不必追求完美',
            },
            answer: 'C',
            explanationVi: 'Tác giả khuyên chấp nhận thiếu sót hiện tại và tiếp tục hướng đến hoàn thiện.',
          },
        ],
      },
      {
        id: 'hsk5-m07-r-p3',
        rangeLabel: 'Câu 79–82',
        paragraphs: [
          '有个年轻人，想发财想到几乎发疯的地步。每次听到哪里有能够发财的方法，他便不辞辛苦地去寻找。有一天，他听说附近深山中有一位白发老人，若有缘与他见面，就一定会有求必应。于是，那位年轻人便连夜收拾行李，赶上山去。他在那儿苦等了5天，终于见到了传说中的老人。他就请求老人给自己一些金钱和珠宝。老人告诉他说：“每天早晨，太阳还没有升起的时候，你到村外的沙滩上寻找一粒‘心愿石’。其他石头是冷的，而那颗‘心愿石’却与众不同，握在手里，你会感觉到很温暖而且会发光。一旦你找到那颗‘心愿石’，你所要求的东西就都可以实现了。”',
          '年轻人很感激老人，很快就回去了。',
          '每天清晨，那年轻人便在沙滩上捡石头，感觉不温暖也不发光的，他便丢下海去。日复一日，月复一月，那年轻人在沙滩上寻找了大半年，始终也没找到温暖发光的“心愿石”。',
          '有一天，他如往常一样，在沙滩开始捡石头。一发觉不是“心愿石”，他便丢下海去。一粒、二粒、三粒……突然，年轻人哭了起来，因为他刚才习惯地将那颗“心愿石”随手丢下海去后，才发觉它是温暖的！机会降临眼前，很多人都习惯地让它从身边溜走，一旦发觉时，就非常后悔，“哭”和“早知道”都是没用的。',
        ],
        questions: [
          {
            number: 79,
            prompt: '文中的年轻人为什么想去深山中？',
            options: {
              A: '因为他想求山中的老人让他发财',
              B: '因为他想山中的老人了',
              C: '因为深山中的老人是他的亲人',
              D: '因为他喜欢山中的生活',
            },
            answer: 'A',
            explanationVi: 'Chàng trai khao khát giàu có nên tìm ông lão trong núi để xin giúp.',
          },
          {
            number: 80,
            prompt: '老人告诉他什么？',
            options: {
              A: '每天天不亮就起床',
              B: '到沙滩上寻找“心愿石”',
              C: '将石头加热',
              D: '把石头丢下海去',
            },
            answer: 'B',
            explanationVi: 'Ông lão bảo ra bãi cát tìm viên đá ước nguyện trước lúc mặt trời mọc.',
          },
          {
            number: 81,
            prompt: '年轻人最后实现他的愿望了吗？',
            options: {
              A: '实现了，因为他找到了“心愿石”',
              B: '没有，因为根本没有“心愿石”',
              C: '没有，因为他把“心愿石”扔进了大海',
              D: '实现了，因为他努力了',
            },
            answer: 'C',
            explanationVi: 'Theo thói quen anh đã ném viên đá ấm xuống biển trước khi kịp nhận ra.',
          },
          {
            number: 82,
            prompt: '上文告诉我们什么道理？',
            options: {
              A: '要注意把握机会',
              B: '要早知道机会何时降临',
              C: '坚持才能成功',
              D: '错过机会不要哭',
            },
            answer: 'A',
            explanationVi: 'Viên đá bị ném đi nhắc ta phải nhận biết và nắm lấy cơ hội đúng lúc.',
          },
        ],
      },
      {
        id: 'hsk5-m07-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '鲁迅是中国著名的文学家，他的著作很多，如《从百草园到三味书屋》、《藤野先生》、《记念刘和珍君》等，其中最著名的是《阿Q正传》。鲁迅有许多有趣的小故事，其中一个是这样的：',
          '有一天，鲁迅穿着一件破旧的衣服去理发店理发。理发师见他穿着很随便，而且看起来很脏，觉得他好像是个穷人，就随随便便地给他剪了头发。理了发后，鲁迅从口袋里胡乱抓了一把钱交给理发师，便头也不回地走了。理发师仔细一数，发现他多给了好多钱，于是高兴极了。一个多月后，鲁迅又来理发了。理发师认出了他就是上回多给了钱的顾客，因此对他十分客气，很小心地给他理发，还一直问他的意见，直到鲁迅感到满意为止。谁知道付钱时，鲁迅却很认真地把钱数了又数，一个铜板也不多给。理发师觉得很奇怪，便问他为什么。鲁迅笑着说：“[[u]]先生，上回你胡乱地给我剪头发，我就胡乱地付钱给你；这次你很认真地给我剪，所以我就很认真地付钱给你！[[/u]]”理发师听了觉得很不好意思，连忙向鲁迅道歉。',
        ],
        questions: [
          {
            number: 83,
            prompt: '关于鲁迅，下列说法错误的是：',
            options: {
              A: '他是一个著名的文学家',
              B: '《阿Q正传》是他最著名的作品',
              C: '他很不讲究个人卫生',
              D: '他有许多有趣的小故事',
            },
            answer: 'C',
            explanationVi: 'Áo cũ khiến ông trông có vẻ bẩn, chưa đủ để kết luận ông ở bẩn.',
          },
          {
            number: 84,
            prompt: '第一次理发，鲁迅为什么多给了钱？',
            options: {
              A: '因为他的头发不好剪',
              B: '因为他很有钱',
              C: '因为他想下次不给钱了',
              D: '因为他是胡乱给的钱',
            },
            answer: 'D',
            explanationVi: 'Lần đầu ông tiện tay bốc tiền trả mà không đếm nên trả thừa.',
          },
          {
            number: 85,
            prompt: '第二次理发的时候理发师为什么会很认真？',
            options: {
              A: '他认为鲁迅会多给钱',
              B: '他认为鲁迅很有钱',
              C: '他喜欢看鲁迅的作品',
              D: '他做事情一直很认真',
            },
            answer: 'A',
            explanationVi: 'Nhớ vị khách hào phóng lần trước, thợ cắt tóc mong lại được trả thêm.',
          },
          {
            number: 86,
            prompt: '怎样理解文中第二段画线处鲁迅所说的话？',
            options: {
              A: '什么样的态度决定什么样的人生',
              B: '你以什么样的方式对待我，我就以什么样的方式对待你',
              C: '对待任何人和事都要宽容',
              D: '人的一生一定要有钱',
            },
            answer: 'B',
            explanationVi: 'Ông trả tiền qua loa hay cẩn thận đúng theo cách người thợ phục vụ mình.',
          },
        ],
      },
      {
        id: 'hsk5-m07-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '很多人认为，我们可以从读书中获得很多人生道理，这无疑是对的，但我们所获得的东西是否是对的，却是很值得怀疑的。对我来说，读书是从消磨时光开始的，读的自然是自己感兴趣的书，其中大多是文学类书籍。但几十年下来，感觉比起一辈子不读书的人，并不见得比他们强了多少。特别是对于人生的道理，读书人并不见得特别明白，特别有思想，这又是怎么回事呢？',
          '我想这其中的原因就是因为前人的书里，记录的只不过是他们的一些人生体验，对现实的指导意义非常有限。事物是发展的，是不会简单地重复的。我们常常看到长辈苦心教育孩子，可孩子能听得进去多少呢？千言万语恐怕还不如朋友的一句话。原因就是朋友说的比较适合孩子的心思，比较实际而已。以我看来，读书最大的收获就是学点儿思考的方式、方法，从而指导我们做事、做人。',
        ],
        questions: [
          {
            number: 87,
            prompt: '下列选项正确的是：',
            options: {
              A: '书中的东西都是不对的',
              B: '读书没有什么用处',
              C: '书中的东西也值得怀疑',
              D: '读书就是消磨时光',
            },
            answer: 'C',
            explanationVi: 'Tác giả cho rằng cả điều học từ sách cũng đáng được xem xét lại.',
          },
          {
            number: 88,
            prompt: '为什么读书的人不一定明白人生的道理？',
            options: {
              A: '因为读书时不够认真',
              B: '因为读书时没有认真思考',
              C: '因为书中的道理是错误的',
              D: '因为书中的道理不能指导现实',
            },
            answer: 'D',
            explanationVi:
              'Trải nghiệm người xưa ghi trong sách có giới hạn khi áp dụng vào thực tế hôm nay.',
          },
          {
            number: 89,
            prompt: '为什么有的孩子听不进去长辈的话？',
            options: {
              A: '因为长辈的说话方式不对',
              B: '因为孩子不喜欢听长辈说话',
              C: '因为长辈的话不适合孩子的心思',
              D: '因为长辈的话比较符合实际',
            },
            answer: 'C',
            explanationVi: 'Lời bạn dễ lọt tai hơn vì phù hợp với suy nghĩ của trẻ.',
          },
          {
            number: 90,
            prompt: '根据上文，读书最大的收获是什么？',
            options: {
              A: '指导现实生活',
              B: '学习思考的方式',
              C: '获得教育孩子的方法',
              D: '记住书中的内容',
            },
            answer: 'B',
            explanationVi: 'Câu kết coi học cách tư duy để ứng xử và làm việc là thu hoạch lớn nhất.',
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
        words: ['都', '大家', '回家去', '高高兴兴地', '了'],
        acceptedAnswers: ['大家都高高兴兴地回家去了。'],
        explanationVi:
          '“大家” là chủ ngữ tập thể nên “都” đứng ngay sau. “高高兴兴地” nêu tâm trạng khi thực hiện “回家去”.',
      },
      {
        number: 92,
        words: ['来', '下飞机', '就', '了', '他', '一'],
        acceptedAnswers: ['他一下飞机就来了。'],
        explanationVi:
          'Cặp “一……就……” nối hai hành động xảy ra liên tiếp. Vừa “下飞机” xong thì anh ấy “来了”.',
      },
      {
        number: 93,
        words: ['他', '我', '觉得', '特别', '眼熟', '总'],
        acceptedAnswers: ['我总觉得他特别眼熟。'],
        explanationVi:
          '“总” chỉ tần suất của “觉得”. Mệnh đề theo sau có chủ ngữ riêng và vị ngữ “特别眼熟”, trông rất quen.',
      },
      {
        number: 94,
        words: ['现有的', '她', '于', '学习', '水平', '不满足'],
        acceptedAnswers: ['她不满足于现有的学习水平。'],
        explanationVi:
          '“不满足于” nghĩa là chưa thỏa mãn với điều gì. Tân ngữ là “现有的学习水平”, trình độ học tập hiện tại.',
      },
      {
        number: 95,
        words: ['我们', '关系', '也', '一点儿', '没有'],
        acceptedAnswers: ['我们一点儿关系也没有。'],
        explanationVi:
          '“一点儿……也没有” nhấn mạnh hoàn toàn không có. Danh từ “关系” đi với “一点儿” để chỉ dù chỉ một chút liên hệ.',
      },
      {
        number: 96,
        words: ['房价', '市中心的', '高过', '远远', '农村'],
        acceptedAnswers: ['市中心的房价远远高过农村。'],
        explanationVi:
          '“高过” dùng để so sánh hai nơi. Trạng ngữ “远远” đứng trước “高过” để nhấn mạnh mức chênh lệch lớn.',
      },
      {
        number: 97,
        words: ['这么快', '没想到', '我', '就', '忘了', '把', '给'],
        acceptedAnswers: ['没想到这么快就把我给忘了。'],
        explanationVi:
          '“没想到” diễn tả bất ngờ. “这么快就” nhấn mạnh tốc độ, “把我给忘了” nêu người bị quên và kết quả.',
      },
      {
        number: 98,
        words: ['适度的', '越来越', '孩子', '可以', '让', '表现得', '好', '表扬'],
        acceptedAnswers: ['适度的表扬可以让孩子表现得越来越好。'],
        explanationVi:
          '“适度的表扬” là chủ ngữ. Sau “可以让” là người chịu tác động “孩子” và kết quả “表现得越来越好”.',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。',
      keywords: ['护照', '找到了', '来不及', '帮忙', '祝愿'],
      sampleEssay:
        '在机场与朋友们分别后，我突然发现护照不见了。后来机场工作人员都过来帮忙，终于帮我找到了。虽然当时来不及向他们表示感谢，但我会永远记住他们，祝愿好人一生平安。',
      sampleTranslationVi:
        'Chia tay bạn bè ở sân bay xong, tôi chợt phát hiện không thấy hộ chiếu đâu. Các nhân viên sân bay đều đến giúp và cuối cùng đã tìm được hộ chiếu cho tôi. Dù lúc ấy không kịp nói lời cảm ơn, tôi sẽ luôn nhớ đến họ và chúc những người tốt bụng ấy một đời bình an.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m07-q100.webp',
      imageAlt: 'Một camera được gắn trên tường ngoài của tòa nhà.',
      sceneHintVi: 'Hãy chọn một địa điểm công cộng và viết về cảm giác của người ở đó khi nhìn thấy camera.',
      sampleEssay:
        '现在在很多公共场所都安装了摄像头。摄像头让人感到很安全，还可以减少犯罪，为警察的工作提供一些便利。但摄像头也可能会使大家的隐私暴露在外。可见，凡事都是有好的地方，也有不好的地方。',
      sampleTranslationVi:
        'Ngày nay, nhiều nơi công cộng đã lắp camera. Camera đem lại cảm giác an toàn, còn có thể giúp giảm tội phạm và hỗ trợ công việc của cảnh sát. Tuy nhiên, camera cũng có thể làm lộ chuyện riêng tư của mọi người. Có thể thấy việc gì cũng có mặt tốt và mặt chưa tốt.',
    },
  },
};
