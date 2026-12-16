import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M03_EXAM: Hsk5Exam = {
  id: 'hsk5-m03',
  code: 'HSK5-M03',
  title: 'Đề thi thử HSK 5 · Mô phỏng 3 (HSK5-M03)',
  subtitle:
    'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 3',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m03.mp3',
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
        id: 'hsk5-m03-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '男的不想吃饺子',
              B: '男的想去女的家',
              C: '女的下班要回家',
              D: '女的想回家吃饺子',
            },
            answer: 'C',
            transcript: ['男：下班一起去吃饺子怎么样？', '女：不好意思，我下班要回家吃饭，改天吧。'],
            questionPrompt: '问：根据对话，下面哪项正确？',
            explanationVi: '“我下班要回家吃饭” — Cô từ chối đi ăn vì tan ca phải về nhà dùng bữa.',
          },
          {
            number: 2,
            part: 1,
            options: {
              A: '不吃早饭',
              B: '多做运动',
              C: '不吃晚饭',
              D: '吃减肥药',
            },
            answer: 'C',
            transcript: [
              '男：你看起来比以前瘦多了，是不是又吃减肥药了？',
              '女：没有，我下午四点以后就不吃东西了，已经坚持很长时间了。',
            ],
            questionPrompt: '问：女的在用什么方式减肥？',
            explanationVi:
              '“我下午四点以后就不吃东西了，已经坚持很长时间了” — Cô đã duy trì thói quen nhịn ăn sau bốn giờ chiều.',
          },
          {
            number: 3,
            part: 1,
            options: {
              A: '照相馆',
              B: '商店',
              C: '医院',
              D: '饭店',
            },
            answer: 'A',
            transcript: [
              '男：这个价钱太贵了，能不能便宜点儿？',
              '女：这已经是最低的折扣了。婚纱照不赚钱，不过可以送您一个相册。',
            ],
            questionPrompt: '问：对话最可能发生在什么地方？',
            explanationVi:
              '“婚纱照不赚钱，不过可以送您一个相册” — Ảnh cưới và album tặng kèm là dịch vụ của hiệu ảnh.',
          },
          {
            number: 4,
            part: 1,
            options: {
              A: '工作任务多',
              B: '今晚要加班',
              C: '她想先整理两份文件',
              D: '没明白男的的意思',
            },
            answer: 'A',
            transcript: [
              '男：根据这份材料整理出一份报告，下班前交给我。',
              '女：下班前吗？可是我还有两份文件要整理呢。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi:
              '“可是我还有两份文件要整理呢” — Ngoài báo cáo mới, cô còn hai tài liệu phải xử lý.',
          },
          {
            number: 5,
            part: 1,
            options: {
              A: '高兴',
              B: '无所谓',
              C: '不关心',
              D: '生气',
            },
            answer: 'B',
            transcript: [
              '女：小王一听电话坏了就生气了，板着脸就进办公室了。',
              '男：别管他，有什么大不了的？又不是咱们弄坏的。',
            ],
            questionPrompt: '问：男的是什么态度？',
            explanationVi:
              '“别管他，有什么大不了的” — Anh bảo cứ mặc kệ vì chuyện hỏng điện thoại chẳng đáng kể.',
          },
          {
            number: 6,
            part: 1,
            options: {
              A: '老李要去做题目',
              B: '老李遇到了点儿小事',
              C: '老李一点儿也不慌张',
              D: '老李遇到了大麻烦',
            },
            answer: 'B',
            transcript: [
              '女：老李一大早就急急忙忙地走了，是不是出什么事了？',
              '男：他就是喜欢小题大做，有点儿事就慌慌张张的，其实就是单位的电脑坏了。',
            ],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi: '“小题大做” là làm lớn chuyện nhỏ, ở đây chỉ là hỏng máy tính.',
          },
          {
            number: 7,
            part: 1,
            options: {
              A: '很大方',
              B: '很小气',
              C: '很冷漠',
              D: '很热情',
            },
            answer: 'B',
            transcript: [
              '男：小王今天请大家吃冰淇淋了，还是哈根达斯呢！',
              '女：不容易呀，我还从来没尝过小王请客是什么味道呢！',
            ],
            questionPrompt: '问：女的觉得小王是个什么样的人？',
            explanationVi:
              '“不容易呀，我还从来没尝过小王请客是什么味道呢” — Lời trêu lần đầu được Tiểu Vương đãi cho thấy anh thường keo kiệt.',
          },
          {
            number: 8,
            part: 1,
            options: {
              A: '妈妈过生日',
              B: '喜欢画画儿',
              C: '他长大了',
              D: '老师的作业',
            },
            answer: 'A',
            transcript: [
              '男：妈妈，这是我画的小老虎，送给你的生日礼物。',
              '女：谢谢！我们的宝宝长大了，知道给妈妈过生日了。',
            ],
            questionPrompt: '问：小男孩为什么画画儿？',
            explanationVi:
              '“这是我画的小老虎，送给你的生日礼物” — Con tặng mẹ bức tranh hổ nhân sinh nhật mẹ.',
          },
          {
            number: 9,
            part: 1,
            options: {
              A: '姐姐给的',
              B: '姐夫给的',
              C: '男的给的',
              D: '自己买的',
            },
            answer: 'A',
            transcript: [
              '男：周五有个中国山水画展，咱们一起去看看吧。',
              '女：好啊，正好我姐姐给我两张门票，现在票都买不到了。',
            ],
            questionPrompt: '问：票是从哪儿来的？',
            explanationVi: '“正好我姐姐给我两张门票” — Chị gái đã cho cô hai vé đi xem triển lãm.',
          },
          {
            number: 10,
            part: 1,
            options: {
              A: '没提前请假',
              B: '孩子生病了',
              C: '不想去上海',
              D: '生气想散心',
            },
            answer: 'B',
            transcript: [
              '男：本来想去上海旅行，假都请好了，可是孩子又病了。',
              '女：你怎么不早说呀？我帮你照顾孩子吧，小两口出去散散心。',
            ],
            questionPrompt: '问：关于男的，可以知道什么？',
            explanationVi: '“可是孩子又病了” — Con lại ốm nên kế hoạch du lịch bị lỡ.',
          },
          {
            number: 11,
            part: 1,
            options: {
              A: '很喜欢这家餐馆',
              B: '她不挑食',
              C: '喜欢和男的在一起',
              D: '喜欢吃私房菜',
            },
            answer: 'C',
            transcript: [
              '男：就这家怎么样？很不错的私房菜。',
              '女：好啊！吃什么都行，只要和你在一起，我就很开心。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi: '“只要和你在一起，我就很开心” — Cô nói chỉ cần ở bên anh thì ăn gì cũng vui.',
          },
          {
            number: 12,
            part: 1,
            options: {
              A: '爸爸的心脏病',
              B: '女儿的身体问题',
              C: '女儿的个人消息',
              D: '女儿的恋爱问题',
            },
            answer: 'D',
            transcript: [
              '男：小芳，个人问题有没有消息啊？什么时候把男朋友带回来？',
              '女：爸，你就少操点儿心吧。',
            ],
            questionPrompt: '问：他们在谈论什么？',
            explanationVi: '“个人问题” — Bố hỏi khi nào con dẫn bạn trai về, tức hỏi chuyện yêu đương.',
          },
          {
            number: 13,
            part: 1,
            options: {
              A: '女的不想考硕士',
              B: '女的不喜欢这家公司',
              C: '公司都要求硕士学历',
              D: '女的学历不够',
            },
            answer: 'D',
            transcript: [
              '男：工作找得怎么样？还顺利吗？',
              '女：别提了！好一点儿的公司都要求硕士及以上学历，看来我还得学啊！',
            ],
            questionPrompt: '问：下列说法中哪项正确？',
            explanationVi:
              '“好一点儿的公司都要求硕士及以上学历，看来我还得学啊” — Công ty tốt đòi ít nhất bằng thạc sĩ nên cô còn phải học thêm.',
          },
          {
            number: 14,
            part: 1,
            options: {
              A: '300',
              B: '240',
              C: '260',
              D: '220',
            },
            answer: 'D',
            transcript: ['男：这种羊绒衫多少钱一件？', '女：原价三百，现在打八折，满二百还返二十元现金。'],
            questionPrompt: '问：这种羊绒衫现在多少钱一件？',
            explanationVi:
              '“原价三百，现在打八折，满二百还返二十元现金” — Giảm 20% còn 240 tệ, được hoàn 20 nên trả 220.',
          },
          {
            number: 15,
            part: 1,
            options: {
              A: '打针',
              B: '吃药',
              C: '去医院',
              D: '坚持一下',
            },
            answer: 'C',
            transcript: [
              '男：这点儿小病，吃两片药就没事了，不用担心。',
              '女：你怎么对自己的身体这么马虎呢？赶紧去看大夫，别耽误了。',
            ],
            questionPrompt: '问：女的让男的做什么？',
            explanationVi: '“赶紧去看大夫” — Cô giục anh đi khám ngay để khỏi chậm trễ.',
          },
          {
            number: 16,
            part: 1,
            options: {
              A: '担心女儿的学习',
              B: '有好看的节目',
              C: '很久没看电视了',
              D: '担心女儿的眼睛',
            },
            answer: 'D',
            transcript: [
              '女：你这么大个人，还跟女儿抢电视看。',
              '男：你懂什么，我这是怕女儿看电视的时间太长了，对眼睛不好。',
            ],
            questionPrompt: '问：男的为什么跟女儿抢电视看？',
            explanationVi: '“怕女儿看电视的时间太长了” — Anh lo con xem tivi lâu sẽ hại mắt.',
          },
          {
            number: 17,
            part: 1,
            options: {
              A: '学校',
              B: '书店',
              C: '家',
              D: '电影院',
            },
            answer: 'D',
            transcript: ['男：别说话了，电影马上就要开演了。', '女：好。你还说不来呢，这儿不比家好多了？'],
            questionPrompt: '问：他们最可能在什么地方？',
            explanationVi: '“电影马上就要开演了” — Phim sắp chiếu và họ đã rời nhà để đến xem.',
          },
          {
            number: 18,
            part: 1,
            options: {
              A: '他今晚要学到很晚',
              B: '他平时很努力',
              C: '他学习成绩很好',
              D: '他今天晚上要开车',
            },
            answer: 'A',
            transcript: [
              '男：明天有汉语考试，今天晚上又要开夜车了！',
              '女：你总是这样，要想成绩好，得平时努力啊。',
            ],
            questionPrompt: '问：关于男的，可以知道什么？',
            explanationVi: '“开夜车” ở đây là thức khuya ôn thi cho ngày mai.',
          },
          {
            number: 19,
            part: 1,
            options: {
              A: '惊喜',
              B: '怀疑',
              C: '难过',
              D: '遗憾',
            },
            answer: 'A',
            transcript: ['男：这是我们公司的新产品，今天搞活动，免费试用。', '女：真的吗？太好了！'],
            questionPrompt: '问：女的是什么语气？',
            explanationVi: '“真的吗？太好了” — Câu hỏi xác nhận kèm tiếng reo vui cho thấy sự bất ngờ.',
          },
          {
            number: 20,
            part: 1,
            options: {
              A: '打电话',
              B: '买房子',
              C: '找人',
              D: '预订房间',
            },
            answer: 'D',
            transcript: [
              '男：您好！请问你们这儿现在还有空房间吗？',
              '女：您好！现在我们只剩一套双人标准间了。',
            ],
            questionPrompt: '问：男的想做什么？',
            explanationVi: '“请问你们这儿现在还有空房间吗” — Hỏi còn phòng trống là bước đầu để đặt phòng.',
          },
        ],
      },
      {
        id: 'hsk5-m03-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: {
              A: '不满意女的买书',
              B: '打算帮女的买书',
              C: '不希望女的发工资',
              D: '觉得女的的书架小',
            },
            answer: 'A',
            transcript: [
              '女：最近书店又打折了，我想买的那几本小说也正热销呢。',
              '男：是不是发工资啦？可是你的书架已经很满了。',
              '女：怎么？我看书你也反对吗？',
              '男：你呀，让我说你什么好呢？',
            ],
            questionPrompt: '问：男的是什么意思？',
            explanationVi:
              '“你呀，让我说你什么好呢” — Anh nhắc giá sách đã đầy rồi trách cô vẫn muốn mua thêm.',
          },
          {
            number: 22,
            part: 2,
            options: {
              A: '男的讨厌李明',
              B: '李明比男的成绩好',
              C: '李明天天上网',
              D: '男的考试不及格',
            },
            answer: 'B',
            transcript: [
              '男：这次考试又没考好。',
              '女：你天天上网，能考好吗？你看人家李明。',
              '男：他是他，我是我。你为什么总喜欢拿我和李明比呀？',
              '女：你和李明是好朋友，平时应该多向李明学习学习。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              '“你天天上网，能考好吗？你看人家李明” — Cô lấy Lý Minh làm gương cho người vừa thi kém.',
          },
          {
            number: 23,
            part: 2,
            options: {
              A: '很喜欢喝酒',
              B: '留很多作业',
              C: '写很多作业',
              D: '花钱很节省',
            },
            answer: 'B',
            transcript: [
              '男：听说王老师要当我们的班主任了。',
              '女：啊？真要是这样的话，我们每天得写一大堆作业了。',
              '男：可不是嘛！要真是这样，我连喝酒的时间都没有了。',
              '女：那不是很好吗？还可以省钱了。',
            ],
            questionPrompt: '问：王老师是一个什么样的老师？',
            explanationVi: '“我们每天得写一大堆作业了” — Họ dự đoán ngày nào cũng phải làm cả đống bài tập.',
          },
          {
            number: 24,
            part: 2,
            options: {
              A: '男的晚上要加班',
              B: '男的下班没等她',
              C: '男的跟别人一起吃晚饭',
              D: '男的被开除了',
            },
            answer: 'A',
            transcript: [
              '女：你什么时候下班啊？我都等了半个小时了。',
              '男：今天晚上要加班，得很晚呢，你先回去吧。',
              '女：周末还不让人休息！人家还想和你一起吃晚饭呢。',
              '男：别让老板听见。我也想陪你，可是不加班，老板就得把我开除了。',
            ],
            questionPrompt: '问：女的为什么不高兴？',
            explanationVi:
              '“我也想陪你，可是不加班，老板就得把我开除了” — Anh phải tăng ca tối nay vì sợ bị sa thải.',
          },
          {
            number: 25,
            part: 2,
            options: {
              A: '化妆品不好',
              B: '不常吃水果',
              C: '没用加湿器',
              D: '经常用电热毯',
            },
            answer: 'D',
            transcript: [
              '女：最近我的皮肤又粗又干，用什么化妆品都这样。',
              '男：一分钱一分货，贵的化妆品效果肯定好。再说，你应该多吃点儿水果，多喝点儿水。',
              '女：好吧，我试试。可就算是这样做，每天用电热毯，皮肤能不干吗？',
              '男：可不是嘛！房间里太干燥了，还得再买个加湿器。',
            ],
            questionPrompt: '问：女的的皮肤为什么又粗又干？',
            explanationVi:
              '“可就算是这样做，每天用电热毯，皮肤能不干吗” — Câu hỏi tu từ cho thấy dùng chăn điện mỗi ngày khiến da khô.',
          },
          {
            number: 26,
            part: 2,
            options: {
              A: '没有人报名',
              B: '准备得很成功',
              C: '准备得一般',
              D: '还没开始准备',
            },
            answer: 'C',
            transcript: [
              '女：新年晚会准备得怎么样了？参加的人多吗？',
              '男：就那么回事呗，办不好还办不坏呀？',
              '女：那你怎么不找人帮忙啊？现在报名演出的人多不多呀？',
              '男：有那么几个，我正到处联系呢！',
            ],
            questionPrompt: '问：晚会准备得怎么样了？',
            explanationVi: '“就那么回事” cho biết công tác chuẩn bị chỉ ở mức bình thường.',
          },
          {
            number: 27,
            part: 2,
            options: {
              A: '去过青岛和海南',
              B: '想去海南和桂林',
              C: '想去桂林和青岛',
              D: '想去上海和海南',
            },
            answer: 'A',
            transcript: [
              '女：暑假打算去哪儿玩儿啊？玛丽想去海南，王兰想去青岛。',
              '男：这两个地方我都去过。我想去上海。',
              '女：上海不错啊。有外滩、东方明珠，还有世博园。你觉得桂林怎么样？',
              '男：桂林也不错。“桂林山水甲天下”嘛。',
            ],
            questionPrompt: '问：关于男的，可以知道什么？',
            explanationVi:
              '“这两个地方我都去过” — Hai nơi vừa được nhắc đến là Hải Nam và Thanh Đảo, anh đều đã đi.',
          },
          {
            number: 28,
            part: 2,
            options: {
              A: '男的要出国挣钱',
              B: '女的想去国外',
              C: '国内商品不好',
              D: '他们要在国内买出国物品',
            },
            answer: 'D',
            transcript: [
              '女：孩子要去国外上学了，该准备什么得尽快呀。',
              '男：给他拿点儿钱不就行了，有钱什么都能买得到。',
              '女：还是在国内买好比较好，质量好，价格也便宜。',
              '男：也对，还是得把钱用在刀刃上。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              '“还是得把钱用在刀刃上” — Hai người thống nhất mua đồ trong nước để tiết kiệm cho con.',
          },
          {
            number: 29,
            part: 2,
            options: {
              A: '恋人',
              B: '同事',
              C: '朋友',
              D: '同学',
            },
            answer: 'A',
            transcript: [
              '女：小张和小王真是天生的一对儿啊！我真羡慕他们。',
              '男：听说他们从小就认识，到了高中和大学还是同学。',
              '女：是啊。小李，你和小王也是高中同学，你一定很了解他们吧？',
              '男：当然啦。我们可是无话不说的好朋友。',
            ],
            questionPrompt: '问：小张和小王现在是什么关系？',
            explanationVi: '“天生的一对儿” chỉ hai người sinh ra để thành đôi.',
          },
          {
            number: 30,
            part: 2,
            options: {
              A: '王强找了新的女朋友',
              B: '王强不能给她买项链',
              C: '王强最近要经常出差',
              D: '王强不能陪她看电影',
            },
            answer: 'B',
            transcript: [
              '女：王强，怎么啦？看你的心情不好，是不是和女朋友吵架了？',
              '男：别提了，李红想让我陪她去看电影，可是我最近经常出差，哪有时间啊？',
              '女：所以她就生气了，不理你了？',
              '男：要真是这样就好了，她还让我给她买项链。我只是个工薪族啊。',
            ],
            questionPrompt: '问：李红为什么生气？',
            explanationVi: '“她还让我给她买项链” — Lương của Vương Cường khó đáp ứng đòi hỏi mua dây chuyền.',
          },
        ],
      },
      {
        id: 'hsk5-m03-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '环境保护对我们来说并不是一个新问题，中国政府早就提出了明确的环保方案。方案包括对动物、森林的保护，防止大气和水的污染，也包括我们周围生活中无处不在的各种小事。对一般人来说，虽然不能直接从事环保工作，但也应养成保护环境的良好习惯。有些人认为，环境保护与人们的受教育程度有关，在大学校园里我们最容易找到支持环保的学生。可是我们也经常会在大学食堂的垃圾桶里发现大量的剩饭剩菜。这提醒我们，全面的环保意识和全民环保观念的提高并不容易。',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: {
              A: '环保只保护森林和动物',
              B: '环境保护是别人的事',
              C: '大学生不支持环保',
              D: '环保要从小事做起',
            },
            answer: 'D',
            questionPrompt: '31. 关于环境保护，下面哪项是正确的？',
            explanationVi:
              '“生活中无处不在的各种小事” — Bài nêu cả những việc nhỏ quanh ta trong phạm vi bảo vệ môi trường.',
          },
          {
            number: 32,
            part: 2,
            options: {
              A: '去大学校园学习',
              B: '提高受教育程度',
              C: '养成环保的好习惯',
              D: '直接从事环保工作',
            },
            answer: 'C',
            questionPrompt: '32. 我们应该怎样保护环境？',
            explanationVi:
              '“养成保护环境的良好习惯” — Người bình thường vẫn có thể rèn thói quen bảo vệ môi trường.',
          },
          {
            number: 33,
            part: 2,
            options: {
              A: '大学食堂饭菜不好吃',
              B: '大学生支持环境保护',
              C: '提高环保观念不容易',
              D: '教育程度高的人也扔剩饭',
            },
            answer: 'C',
            questionPrompt: '33. 大学食堂垃圾桶里的剩饭剩菜现象告诉我们什么？',
            explanationVi:
              '“这提醒我们，全面的环保意识和全民环保观念的提高并不容易” — Thức ăn thừa ở đại học cho thấy nâng cao ý thức chung còn khó.',
          },
        ],
      },
      {
        id: 'hsk5-m03-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '《杜拉拉升职记》被誉为白领女性的职场宝典。这部小说讲述了杜拉拉从一个默默无闻的职员，经过自己的努力，成长为一个企业领导的故事。杜拉拉在大学毕业4年后来到了世界500强企业DB公司，带着满心的抱负开始了自己的新生活。由于拉拉不仅有灵活的头脑，而且还具有踏实肯干的精神，她很快便受到了重视。她抓住了机遇，主持上海总部装修，不仅使自己在事业上获得了长足的发展，而且还收获了爱情。故事围绕杜拉拉在职场中的打拼经历，周围形形色色的人际关系展开，并且穿插了杜拉拉与公司市场部总监王伟的爱情故事，是一部很不错的职场小说。',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: {
              A: '聪明漂亮',
              B: '马马虎虎',
              C: '聪明肯干',
              D: '圆滑世故',
            },
            answer: 'C',
            questionPrompt: '34. 杜拉拉是一个什么样的女孩？',
            explanationVi:
              '“由于拉拉不仅有灵活的头脑，而且还具有踏实肯干的精神” — Lạp Lạp vừa nhanh trí vừa chịu khó nên được trọng dụng.',
          },
          {
            number: 35,
            part: 2,
            options: {
              A: '为领导做事',
              B: '为同事帮忙',
              C: '为公司搬家',
              D: '为公司装修',
            },
            answer: 'D',
            questionPrompt: '35. 杜拉拉抓住了什么机遇？',
            explanationVi:
              '“她抓住了机遇，主持上海总部装修” — Cô nắm cơ hội phụ trách sửa sang trụ sở Thượng Hải.',
          },
          {
            number: 36,
            part: 2,
            options: {
              A: '在职场打拼',
              B: '处理人际关系',
              C: '与王伟谈恋爱',
              D: '和父母吵架',
            },
            answer: 'D',
            questionPrompt: '36. 下列哪项不是《杜拉拉升职记》中的情节？',
            explanationVi:
              '“职场中的打拼经历” — Truyện kể về công việc và tình yêu, không nhắc cãi nhau với bố mẹ.',
          },
        ],
      },
      {
        id: 'hsk5-m03-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '沈阳是历史文化名城，因地处古代沈水的北面而得名。沈阳是辽宁省省会，东北地区最大的中心城市，中国七大区域中心城市之一。沈阳的地形以平原为主，山地、丘陵集中在东南部，辽河、浑河、秀水河等在此流过。全年气温变化范围在-29℃-36℃之间，年平均气温8.1℃，极端气温最高38.3℃，最低-30.6℃。沈阳共有三处世界文化遗产保护单位，是除北京之外中国世界文化遗产最多的城市。它们是沈阳故宫、沈阳北陵和沈阳东陵，其中沈阳故宫是中国现存最完整的两座宫殿建筑群之一。',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: {
              A: '是东北最大的城市',
              B: '地处沈水之南',
              C: '是吉林省省会',
              D: '地形以山地为主',
            },
            answer: 'A',
            questionPrompt: '37. 关于沈阳，下列说法哪项正确？',
            explanationVi:
              '“沈阳是辽宁省省会，东北地区最大的中心城市” — Thẩm Dương được giới thiệu là đô thị trung tâm lớn nhất Đông Bắc.',
          },
          {
            number: 38,
            part: 2,
            options: {
              A: '38.3℃',
              B: '17℃',
              C: '8.1℃',
              D: '-30.6℃',
            },
            answer: 'C',
            questionPrompt: '38. 沈阳的年平均气温是多少？',
            explanationVi:
              '“年平均气温8.1℃” — Cần lấy nhiệt độ trung bình năm 8,1°C, phân biệt với hai mức cực trị.',
          },
          {
            number: 39,
            part: 2,
            options: {
              A: '沈阳北陵',
              B: '沈阳东陵',
              C: '沈阳故宫',
              D: '沈阳植物园',
            },
            answer: 'C',
            questionPrompt: '39. 沈阳现存最完整的宫殿建筑群是哪一个？',
            explanationVi:
              '“其中沈阳故宫是中国现存最完整的两座宫殿建筑群之一” — Cố Cung Thẩm Dương là một trong hai quần thể cung điện nguyên vẹn nhất.',
          },
        ],
      },
      {
        id: 'hsk5-m03-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '传说，法国一个偏僻的小村庄有一种特别奇特的泉水，可以医治各种疾病。有一天，一个拄着拐杖、少了一条腿的退伍军人一跛一跛地在马路上走。旁边的村民说：“可怜的家伙，难道他要向上帝祈求再有一条腿吗？”这句话被退伍军人听到了，他转过身对他们说：“我不是要向上帝祈求有一条新的腿，而是要祈求他告诉我，在我失去了一条腿后，也知道如何过好日子。”学会为所失去的感恩，也接纳失去的事实；不管人生是得是失，都要让自己的生命充满亮丽的光彩；不要再为过去掉泪，而应努力活出每一段生命的精彩。',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: {
              A: '有一条新腿',
              B: '重新回到战场',
              C: '让自己失去另一条腿',
              D: '知道该怎样面对现实',
            },
            answer: 'D',
            questionPrompt: '40. 退伍军人想向上帝祈求什么？',
            explanationVi:
              '“也知道如何过好日子” — Người lính cầu được chỉ cách sống tốt sau khi mất một chân.',
          },
          {
            number: 41,
            part: 2,
            options: {
              A: '英国有一种神奇的泉水',
              B: '传说泉水可以医治疾病',
              C: '泉水可以治好军人的腿',
              D: '村民们很敬佩那个军人',
            },
            answer: 'B',
            questionPrompt: '41. 根据上文，下列说法哪项正确？',
            explanationVi:
              '“有一种特别奇特的泉水，可以医治各种疾病” — Theo truyền thuyết, nước suối trong làng chữa được nhiều bệnh.',
          },
          {
            number: 42,
            part: 2,
            options: {
              A: '忘记过去，为新生活而努力',
              B: '学会感恩，挽回所失去的',
              C: '牢记得失，让生命更美丽',
              D: '为过去流泪，活在过去中',
            },
            answer: 'A',
            questionPrompt: '42. 上文告诉我们什么？',
            explanationVi: '“接纳失去的事实” — Lời kết khuyên chấp nhận mất mát và sống tốt những ngày tới.',
          },
        ],
      },
      {
        id: 'hsk5-m03-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '我觉得在我们的日常生活中到处都有污染的存在：楼上会有叮叮当当的争吵声；因为楼房之间的距离小，空气不流通，炒菜、做饭的油烟会跑到别人家；楼下的菜市场，只管卖菜赚钱，没人管卫生，还有人随地大小便。春天到了，我常想出去跑步，可汽车尾气使我不敢出去。这些都是污染的一部分，希望能引起有关部门的重视。',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: {
              A: '污水',
              B: '噪音',
              C: '油烟',
              D: '尾气',
            },
            answer: 'A',
            questionPrompt: '43. 下列哪项污染是文章中没有提到的？',
            explanationVi:
              '“争吵声” — Bài kể tiếng ồn, khói bếp và khí thải, riêng nước thải không được nhắc.',
          },
          {
            number: 44,
            part: 2,
            options: {
              A: '商贩太吵',
              B: '卫生太差',
              C: '宠物太多',
              D: '不讲礼貌',
            },
            answer: 'B',
            questionPrompt: '44. 菜市场的问题是什么？',
            explanationVi:
              '“楼下的菜市场，只管卖菜赚钱，没人管卫生” — Ở chợ rau chẳng ai lo vệ sinh, còn có người phóng uế.',
          },
          {
            number: 45,
            part: 2,
            options: {
              A: '有汽车尾气',
              B: '嫌声音刺耳',
              C: '嫌路上太脏',
              D: '外面不安全',
            },
            answer: 'A',
            questionPrompt: '45. “我”为什么不敢出去跑步？',
            explanationVi:
              '“我常想出去跑步，可汽车尾气使我不敢出去” — Khí thải xe khiến người kể ngại ra ngoài chạy bộ.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m03-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '有一个人，他很小就离开家，到外面去寻找人生的意义。他找了20年，走了几千里路，找得非常 __46__，但仍然不知道什么才是人生真正的意义。一天晚上，天已经黑了，当他 __47__ 一户人家时，看见一个男人和他的太太、孩子，正在一块儿说说笑笑，一家人在温暖的房间里感受着家庭的幸福，看起来很开心的样子。他看到之后，觉得已经 __48__ 到了人生的意义，就结束了他的流浪，回到自己家里去了。其实人生的意义并不一定远在天边，只要我们用心去体会，它其实就在我们身边。我们并不是没有找到它，而是没有感觉到它而已。',
        ],
        questions: [
          {
            number: 46,
            options: {
              A: '兴奋',
              B: '遗憾',
              C: '惊讶',
              D: '辛苦',
            },
            answer: 'D',
            explanationVi: 'Tìm hai mươi năm, đi hàng nghìn dặm cho thấy hành trình vất vả, nên chọn “辛苦”.',
          },
          {
            number: 47,
            options: {
              A: '想起',
              B: '经过',
              C: '过去',
              D: '回到',
            },
            answer: 'B',
            explanationVi: 'Động từ chỉ đi ngang qua nhận tân ngữ là một nhà dân, nên chọn “经过”.',
          },
          {
            number: 48,
            options: {
              A: '捡',
              B: '选',
              C: '买',
              D: '找',
            },
            answer: 'D',
            explanationVi: 'Ghép với 到 để diễn tả kết quả tìm thấy ý nghĩa cuộc sống, nên chọn “找”.',
          },
        ],
      },
      {
        id: 'hsk5-m03-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '有一个年轻人一直认为自己胆小，前途无望，很自卑，于是决定去看心理医生。医生听后却说：“这怎么叫缺点呢？明明是个优点嘛！你只不过非常 __49__ 罢了，而这样的人是最可靠、最值得信任的。”少年听后很疑惑。医生说：“谨慎是优点，而勇敢是另一种优点，只不过人们更重视勇敢这种优点。就好像白银跟黄金相比，人们更注重黄金，但并不 __50__ 白银。如果你是战士，胆小 __51__ 是缺点；但要是你是司机，胆小肯定就是优点了。如果你现在还觉得胆小是缺点的话，与其想办法克服，不如想办法增加自己的学识才干。当你拥有较多的见识和宽广的视野后， __52__，恐怕也很难了。”',
        ],
        questions: [
          {
            number: 49,
            options: {
              A: '周到',
              B: '谨慎',
              C: '沉默',
              D: '专心',
            },
            answer: 'B',
            explanationVi: 'Bác sĩ nhìn sự nhút nhát theo nghĩa tích cực là thận trọng, nên chọn “谨慎”.',
          },
          {
            number: 50,
            options: {
              A: '承认',
              B: '确定',
              C: '否定',
              D: '珍惜',
            },
            answer: 'C',
            explanationVi: 'Coi vàng trọng hơn vẫn không phủ nhận giá trị của bạc, nên chọn “否定”.',
          },
          {
            number: 51,
            options: {
              A: '显然',
              B: '居然',
              C: '竟然',
              D: '依然',
            },
            answer: 'A',
            explanationVi: 'Với chiến sĩ cần dũng cảm, nhút nhát rõ ràng là khuyết điểm, nên chọn “显然”.',
          },
          {
            number: 52,
            options: {
              A: '哪怕你非常勇敢',
              B: '没有人会笑话你',
              C: '只要你能坚持下去',
              D: '即使你想做个胆小的人',
            },
            answer: 'D',
            explanationVi:
              '“即使” đi với “也”, dù muốn nhút nhát cũng khó khi đã hiểu biết rộng, nên chọn “即使你想做个胆小的人”.',
          },
        ],
      },
      {
        id: 'hsk5-m03-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '有两个四五岁的小孩子，每天生活在密闭的房间里，房间的窗户整天都是关着的。有一天，他们觉得屋里太 __53__ 了，当他们看见外面灿烂的阳光时，十分羡慕。于是他们俩商量：“我们可以一起把阳光 __54__ 袋子里拿到房间里来。”说完，他们就拿着袋子去装阳光。等到他们把袋子拿到房间里的时候，阳光就没有了。正在厨房的妈妈看见他们 __55__ 的行为，问道：“你们在做什么？”他们回答说：“房间太暗了， __56__。”妈妈笑道：“只要把窗户打开，阳光自然会进来，何必装进袋子里呢？”',
        ],
        questions: [
          {
            number: 53,
            options: {
              A: '阴暗',
              B: '温暖',
              C: '明亮',
              D: '潮湿',
            },
            answer: 'A',
            explanationVi: 'Cửa sổ luôn đóng nên trong phòng tối tăm, nên chọn “阴暗”.',
          },
          {
            number: 54,
            options: {
              A: '存放',
              B: '装进',
              C: '进入',
              D: '安装',
            },
            answer: 'B',
            explanationVi: 'Động tác cho vào túi cần bổ ngữ chỉ hướng vào trong, nên chọn “装进”.',
          },
          {
            number: 55,
            options: {
              A: '特殊',
              B: '奇特',
              C: '特别',
              D: '奇怪',
            },
            answer: 'D',
            explanationVi: 'Mẹ thấy việc dùng túi đựng nắng thật lạ, nên chọn “奇怪”.',
          },
          {
            number: 56,
            options: {
              A: '我们要装点儿阳光进来',
              B: '我们要把房间打扫干净',
              C: '我们要把灯打开',
              D: '我们要把门打开',
            },
            answer: 'A',
            explanationVi:
              'Lời đáp phải nêu ý định mang nắng vào để căn phòng sáng hơn, nên chọn “我们要装点儿阳光进来”.',
          },
        ],
      },
      {
        id: 'hsk5-m03-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '我今年大学毕业，不打算再读书了，因为我不 __57__ 搞理论研究，觉得太枯燥。我希望每天都能看到自己亲手 __58__ 出的成果， __59__，所以我想进公司工作，将来也许自己开个公司。希望这个公司的产品都是我自己创造出来的，我要把这些产品带到世界各地。我希望好好儿看看我们生活的这个世界，也想好好儿看看别人 __60__ 是怎么生活的。我们只有不断创新和比较才能得到真正的进步。',
        ],
        questions: [
          {
            number: 57,
            options: {
              A: '适应',
              B: '适当',
              C: '适宜',
              D: '适合',
            },
            answer: 'D',
            explanationVi:
              'Sau chỗ trống là việc nghiên cứu lý thuyết, cần động từ chỉ sự phù hợp, nên chọn “适合”.',
          },
          {
            number: 58,
            options: {
              A: '创作',
              B: '创造',
              C: '创立',
              D: '创新',
            },
            answer: 'B',
            explanationVi: 'Động từ tạo ra đi với thành quả tự tay làm nên, nên chọn “创造”.',
          },
          {
            number: 59,
            options: {
              A: '这会给我带来收获的喜悦',
              B: '这会使我很辛苦',
              C: '但是不能赚很多钱',
              D: '这是我不喜欢做的事',
            },
            answer: 'A',
            explanationVi:
              'Nhìn thấy thành quả mỗi ngày mang lại niềm vui gặt hái, nên chọn “这会给我带来收获的喜悦”.',
          },
          {
            number: 60,
            options: {
              A: '终究',
              B: '终于',
              C: '到处',
              D: '到底',
            },
            answer: 'D',
            explanationVi:
              'Phó từ nhấn mạnh điều muốn biết là rốt cuộc người khác sống thế nào, nên chọn “到底”.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '专家认为，目前越来越多的城市中，高收入人群开始转变生活及消费观念。他们关注自身健康，注意提高自己的生活质量，休闲健身市场也开始成为长假市场的重要组成部分。事实证明，长假期间，旅游市场一统天下的情况正在发生改变。',
        options: {
          A: '很多人转变了消费观念',
          B: '长假期间非常适合旅游',
          C: '休闲健身市场在长假期间一统天下',
          D: '过去旅游市场在长假期间一统天下',
        },
        answer: 'D',
        explanationVi: 'Thế độc tôn của du lịch đang thay đổi, suy ra trước đây nó chiếm ưu thế.',
      },
      {
        number: 62,
        passage:
          '对于汽车市场加价现象，随着时间的推移，消费者开始出现了消极情绪，由盲目买车变为消极对待，甚至出现了不满情绪。如果有关部门不能尽快地调整汽车市场这种随意加价的现象，恐怕春节前的汽车销售会受到一定影响。',
        options: {
          A: '汽车市场加价现象使消费者不高兴',
          B: '消费者因为汽车加价开始盲目购车',
          C: '消费者的不满是因为买车时间太长了',
          D: '春节前汽车市场加价是应该的',
        },
        answer: 'A',
        explanationVi: 'Tâm lý tiêu cực và bất mãn xuất hiện sau khi giá xe bị đẩy lên.',
      },
      {
        number: 63,
        passage:
          '孩子上车后，应该让孩子坐在后座上并系好安全带。不要让儿童坐在副驾驶的位置，因为汽车前排的安全气囊会对儿童造成伤害，这比出事故还要严重，同时还要告诉孩子不能乱动车上的按钮，否则会发生危险。',
        options: {
          A: '汽车后座不适合儿童乘坐',
          B: '系安全带会对儿童造成伤害',
          C: '副驾驶的位置应该留给孩子',
          D: '副驾驶的安全气囊对儿童更危险',
        },
        answer: 'D',
        explanationVi: 'Bài cảnh báo túi khí ghế trước có thể khiến trẻ bị thương nặng.',
      },
      {
        number: 64,
        passage:
          '会议室里正在开会，记者只能站在会议室外等候。一位山东来的记者热得满头大汗，但还是不敢走得太远，担心一旦离开就没有了位置。等到下午两点半的时候，挤在会议室外的记者已经超过了百人。',
        options: {
          A: '记者们都挤在会议室里',
          B: '山东来的那个记者不怕热',
          C: '现场的记者有一百多人',
          D: '会议室里外都是记者',
        },
        answer: 'C',
        explanationVi: 'Đến hai giờ rưỡi đã có hơn trăm phóng viên chen ngoài phòng.',
      },
      {
        number: 65,
        passage:
          '记者2月1日从广东省通信管理局了解到，广东省共有约90万个手机号码因为群发非法、垃圾短信而被停止短信功能。这些短信基本上都是一些人使用短信群发器发送的，短信群发器已经被许多不法分子所利用。',
        options: {
          A: '广东省有90万手机号码可以群发短信',
          B: '群发短信将被管理局停止短信功能',
          C: '有一些人向90万个手机号码群发短信',
          D: '这些垃圾短信是用短信群发器发送的',
        },
        answer: 'D',
        explanationVi: 'Bản tin xác định công cụ gửi tin rác là máy gửi hàng loạt.',
      },
      {
        number: 66,
        passage:
          '据大熊猫繁育基地的工作人员介绍，由于大熊猫贝贝从小生活在美国，对汉语比较陌生，所以回到家乡后很难听懂养育员的话。为此，基地正在面向全社会招募大熊猫志愿者。要求：身体健康，精通中英文，有足够的时间和精力照顾贝贝。',
        options: {
          A: '贝贝是一个在美国长大的孩子',
          B: '贝贝听不懂养育员说的汉语',
          C: '招募志愿者是为了教贝贝说汉语',
          D: '志愿者要每天都陪着大熊猫贝贝',
        },
        answer: 'B',
        explanationVi: 'Bối Bối lớn lên ở Mỹ nên khó hiểu tiếng Trung của người chăm sóc.',
      },
      {
        number: 67,
        passage:
          '“十一”黄金周即将到来，大家乘车时要尽量少带现金和贵重物品，在车站和人多的地方不要显露随身钱财，上车前应准备好零钱，手机要放入包内或握在手中。带小孩出行的乘客请务必看管好自己的小孩，以免人多走失。',
        options: {
          A: '乘车时不要用现金购买车票',
          B: '在公共场所不要显露钱财',
          C: '不必在上车前准备好零钱',
          D: '不可以带小孩出行',
        },
        answer: 'B',
        explanationVi: 'Nhà ga và chỗ đông người đều là nơi cần tránh để lộ tiền.',
      },
      {
        number: 68,
        passage:
          '与以前春节乘客集中、车厢拥挤相比，今年春运的高峰将集中在春节后，因为今年春节较晚，各大高校早已放假，学生流与务工人员的返乡流分开了，所以春节前铁路并没有出现人流大量集中的现象。',
        options: {
          A: '今年春节乘客集中，车厢拥挤',
          B: '往年的春运高峰集中在春节后',
          C: '学生放假早使今年春节前火车不拥挤',
          D: '务工人员的返乡流造成了客流增加',
        },
        answer: 'C',
        explanationVi: 'Sinh viên nghỉ sớm nên hai đợt về quê tách nhau, tàu bớt đông.',
      },
      {
        number: 69,
        passage:
          '美国一个研究中心日前公布的一份报告表明：如果把全世界所有城市建筑的屋顶都涂成白色，由于白色屋顶可反射部分光热，那么室内温度也会有所下降，市区温度也将明显降低，这在炎热的夏季效果非常明显。',
        options: {
          A: '白色可以降低地球温度',
          B: '白色屋顶可反射全部光热',
          C: '室内温度在冬季会明显下降',
          D: '屋顶涂成白色可降低市区温度',
        },
        answer: 'D',
        explanationVi: 'Mái trắng phản xạ một phần nhiệt và ánh sáng, giúp hạ nhiệt đô thị.',
      },
      {
        number: 70,
        passage:
          '日本在保护湿地方面做得很好。他们把湿地建成国家公园，为的是避免人类活动对湿地造成重大影响。不少湿地公园里的动物模型都是用软木做成的，既减少了费用，又不会造成环境污染。公园还出售软木，供游客亲手制作小动物模型。',
        options: {
          A: '湿地建成国家公园是为了经济利益',
          B: '用软木制作动物模型不会污染环境',
          C: '软木雕刻动物模型是为了卖给游客',
          D: '游客亲手制作模型是为了保护动物',
        },
        answer: 'B',
        explanationVi: 'Bài nêu hai lợi ích của gỗ bần là giảm chi phí và tránh gây ô nhiễm.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m03-r-p1',
        rangeLabel: 'Câu 71–73',
        paragraphs: [
          '约翰留胡子有很多年了，他想把胡子剃掉，可是又有点儿担心：朋友、同事会怎么想？他们会不会取笑我？经过几天的深思熟虑，他终于下决心剃掉大胡子，留个小胡子。第二天上班时，他已有足够的心理准备来应付最糟的状况。结果，没有人对他的改变作任何评价。大家匆匆忙忙来到办公室，紧张地做着各自的事情。事实上，一直到中午休息也没有一个人说过一个字。最后约翰忍不住先问别人：“我这个样子怎么样？”对方一愣：“什么样子？”',
          '“你没注意到我今天有点儿不一样吗？”',
          '同事这才开始注意他，最后终于有人说出：“哦！你留了小胡子。”',
          '永远不要把自己看得太重要，否则会大失所望。不要以为自己是世界的中心，每天对着镜子琢磨半小时决定用哪种口红、哪条领带，你的苦心也许根本没有人注意。大家都在做自己的事情，应该把注意力放在工作上，不要总想着别人怎么评价你。',
        ],
        questions: [
          {
            number: 71,
            prompt: '约翰最后决定怎么做？',
            options: {
              A: '把胡子完全剃掉',
              B: '留个小胡子',
              C: '继续留着胡子',
              D: '只把小胡子剃掉',
            },
            answer: 'B',
            explanationVi: 'John quyết định cạo bộ râu lớn và để lại ria nhỏ.',
          },
          {
            number: 72,
            prompt: '同事们是怎样评价剃掉胡子的约翰的？',
            options: {
              A: '没有人评价',
              B: '觉得很帅',
              C: '觉得不好',
              D: '只说了一个字',
            },
            answer: 'A',
            explanationVi: 'Đến trưa vẫn chưa ai tự lên tiếng nhận xét thay đổi của anh.',
          },
          {
            number: 73,
            prompt: '上文告诉我们什么？',
            options: {
              A: '要与同事经常沟通交流',
              B: '要时刻注意自己的形象',
              C: '要把注意力放在工作上',
              D: '别人对自己的评价很重要',
            },
            answer: 'C',
            explanationVi: 'Lời kết khuyên tập trung làm việc thay vì bận tâm người khác đánh giá.',
          },
        ],
      },
      {
        id: 'hsk5-m03-r-p2',
        rangeLabel: 'Câu 74–77',
        paragraphs: [
          '成功依靠机遇，英雄出自挑战。机，就是命运给予我们的机会；遇，就是我们去闯、去感受、去把握。命运是公平的，每棵草上都有一颗露珠。在人生路上，我们会有很多次机遇，或当官、或发财、或发明创造……抓住一个，你就会成功。问题是，我们绝大部分的人总是与机遇擦肩而过，或者在机遇面前只是想想而没有采取行动。到最后，人们总是抱怨命运不公平，认为自己没有出生在一个好的时代。',
          '有机遇就有挑战。我们一出生便面临各种挑战：学习走路时，我们无数次地摔倒，却仍然扶着墙站起来继续走；学话时，即使咬到舌头，一个字读了几千遍，也要把音念准；上学后，我们一心一意地读书，十多年如一日，放弃了自己的兴趣和爱好……挑战就是我们遇到的种种困难，我们无法回避，也不应该回避。每战胜一个困难，我们就前进一步，而新的困难又会拦在我们前进的路上，我们别无选择，只有迎难而上。',
        ],
        questions: [
          {
            number: 74,
            prompt: '根据上文，机遇可以解释为：',
            options: {
              A: '把握命运给予的机会',
              B: '机会和相遇',
              C: '运气',
              D: '命运',
            },
            answer: 'A',
            explanationVi: 'Tác giả ghép cơ hội số phận trao với hành động chủ động nắm lấy.',
          },
          {
            number: 75,
            prompt: '我们一生中会有多少次机遇？',
            options: {
              A: '一次',
              B: '许多次',
              C: '没有',
              D: '四次',
            },
            answer: 'B',
            explanationVi: 'Đoạn đầu nói mỗi người có nhiều lần gặp cơ hội.',
          },
          {
            number: 76,
            prompt: '下列哪项说法是正确的？',
            options: {
              A: '抓住一次机遇我们就会成功',
              B: '我们每次都与机遇擦肩而过',
              C: '面对机遇我们不应采取行动',
              D: '命运对我们是不公平的',
            },
            answer: 'A',
            explanationVi: 'Theo tác giả, nắm được một cơ hội cũng đủ để thành công.',
          },
          {
            number: 77,
            prompt: '机遇与挑战的关系是：',
            options: {
              A: '同时存在',
              B: '相互抵触',
              C: '只存在一个',
              D: '都不存在',
            },
            answer: 'A',
            explanationVi: 'Hễ có cơ hội là có thử thách nên cả hai cùng tồn tại.',
          },
        ],
      },
      {
        id: 'hsk5-m03-r-p3',
        rangeLabel: 'Câu 78–82',
        paragraphs: [
          '那是一个星期五的下午，马上就要下班了。因为是周末，其他人都有点儿放松，都想着怎么度过两天的假期。这时，一位陌生人走进来问朗格，哪儿能找到一位助手帮他整理一下资料，因为他手头有些工作必须当天完成。',
          '朗格问道：“请问你是谁？”他回答：“我们办公室跟你们在同一个楼层，我是一个律师，我知道你们这里有速记员。”',
          '朗格告诉他，公司其他的速记员都去看体育比赛了，如果他晚来5分钟，自己也会走。但朗格却还是愿意留下来帮助他，因为“看比赛以后还有许多机会，但是工作必须在当天完成”。',
          '做完工作后，律师问朗格应该付他多少钱。朗格开玩笑地回答：“既然是你的工作，大约1000美元吧。如果是别人的工作，我是不会收取任何费用的。”律师笑了笑，向朗格表示谢意。',
          '朗格的回答不过是一个玩笑，他没有真正想得到1000美元。但出乎意料的是，那位律师竟然真的这样做了。3个月之后，在朗格已经不记得这件事的时候，律师找到了朗格，交给他1000美元，并且邀请朗格到自己的公司工作，工资比现在高一倍。',
          '如果不是你的工作，而你帮助做了，这就是机会。有人曾经研究为什么当机会来临时我们无法把握，答案是：因为机会总是变成“麻烦”的样子。',
        ],
        questions: [
          {
            number: 78,
            prompt: '这位陌生人需要朗格做什么？',
            options: {
              A: '帮他整理资料',
              B: '帮他做一个会议记录',
              C: '帮他去取钱',
              D: '为他介绍体育比赛',
            },
            answer: 'A',
            explanationVi: 'Vị khách cần người sắp xếp tài liệu để kịp xong trong ngày.',
          },
          {
            number: 79,
            prompt: '朗格是怎样对待陌生人的？',
            options: {
              A: '带他去看比赛',
              B: '留下来帮助他',
              C: '索要高额费用',
              D: '没有帮助他',
            },
            answer: 'B',
            explanationVi: 'Dù sắp tan ca, Lang vẫn ở lại giúp người lạ.',
          },
          {
            number: 80,
            prompt: '朗格向陌生人要了多少钱？',
            options: {
              A: '1000美元',
              B: '2000美元',
              C: '3000美元',
              D: '没要钱',
            },
            answer: 'D',
            explanationVi: 'Một nghìn đô chỉ là lời đùa, anh không thực sự đòi tiền.',
          },
          {
            number: 81,
            prompt: '律师为什么要给朗格高额的工资？',
            options: {
              A: '欣赏朗格的做事态度',
              B: '因为他欠朗格一笔钱',
              C: '这是朗格提出的要求',
              D: '他把朗格的话当真了',
            },
            answer: 'A',
            explanationVi: 'Lời mời làm việc lương cao thể hiện luật sư đánh giá cao tinh thần trách nhiệm.',
          },
          {
            number: 82,
            prompt: '关于机会，下列说法中正确的是：',
            options: {
              A: '做别人的工作就是机会',
              B: '多多赚钱就是机会',
              C: '机会有时候也是“麻烦”',
              D: '我们没办法把握机会',
            },
            answer: 'C',
            explanationVi: 'Việc tưởng là phiền phức lại đem tới cơ hội việc làm.',
          },
        ],
      },
      {
        id: 'hsk5-m03-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '富兰克林从小就非常喜欢读书，但因为家里穷而没有钱上学。从少年时代起，富兰克林就自己照顾自己的生活，他还经常为了省钱买书而饿肚子。',
          '有一天，富兰克林在路上看到一位白发老奶奶，她已经饿得走不动路了。富兰克林[[u]]将心比心[[/u]]，将自己仅有的一块面包送给了她。老奶奶看到富兰克林也是一个穷人，不忍心收他的面包。',
          '“你吃吧，我包里有的是。”富兰克林说着拍了拍那个装满书籍的背包。',
          '老奶奶吃着面包，只见富兰克林从背包里抽出一本书，津津有味地读起来。',
          '“孩子，你怎么不吃面包啊？”老奶奶问道。富兰克林笑着回答说：“读书的味道要比面包好多了！”',
          '因为没有足够的钱，购书能力有限，富兰克林只能经常借书读。他常在晚上向朋友借书，说第二天一早准时送还。然后点起一盏灯，连夜苦读，累了就用冷水浇头提神，然后坐下来继续读。第二天一早，再准时把书还给主人，从来没有违背自己的诺言。',
        ],
        questions: [
          {
            number: 83,
            prompt: '富兰克林为什么总是饿肚子？',
            options: {
              A: '因为他要省钱买书',
              B: '因为他不会挣钱',
              C: '因为家里太穷了',
              D: '因为他不会照顾自己',
            },
            answer: 'A',
            explanationVi: 'Franklin thường nhịn đói để dành tiền mua sách.',
          },
          {
            number: 84,
            prompt: '第二段画线词语“将心比心”最可能是什么意思？',
            options: {
              A: '两颗心哪个更重',
              B: '两颗心哪个更纯',
              C: '遇事为别人着想',
              D: '两个人的心相比较',
            },
            answer: 'C',
            explanationVi: 'Thành ngữ chỉ việc đặt mình vào hoàn cảnh người khác để cảm thông.',
          },
          {
            number: 85,
            prompt: '富兰克林把面包给了老奶奶，自己吃了什么？',
            options: {
              A: '什么都没吃',
              B: '吃了包里的面包',
              C: '吃了老奶奶的面包',
              D: '又新买了一个面包',
            },
            answer: 'A',
            explanationVi: 'Ông đã cho cụ bà mẩu bánh duy nhất nên chỉ còn sách để đọc.',
          },
          {
            number: 86,
            prompt: '关于富兰克林，下列哪项正确？',
            options: {
              A: '奶奶照顾他的生活',
              B: '没钱买书只能借书',
              C: '白天看书晚上休息',
              D: '准时还书不违背诺言',
            },
            answer: 'D',
            explanationVi: 'Dù phải thức trắng, ông luôn trả sách đúng hẹn sáng hôm sau.',
          },
        ],
      },
      {
        id: 'hsk5-m03-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '勇敢就是有勇气承担责任的精神或气质。这不是每个人都具有的气质，只有那些有勇气在别人面前承担责任的人才能被称做是勇敢的人。勇敢是一种人生姿态；勇敢是一种生活态度。勇敢并不是好斗拼狠，正相反，勇敢是坚强，勇敢是忍耐。',
          '勇敢可分为两大类：一类是外在的勇敢，一类是内在的勇敢。内在的勇敢又分为理智型勇敢和信念型勇敢。外在的勇敢是表面的勇敢，是假勇敢。内在的勇敢是内心的勇敢，这才是真正的勇敢。理智型勇敢是在内心理智的控制下表现出的勇敢，这种勇敢一方面可以害怕，一方面可以用理智去克服控制恐惧，即使害怕，也还要勇敢去做。信念的勇敢是在某种强大信念支撑下表现出的自信的勇敢。',
        ],
        questions: [
          {
            number: 87,
            prompt: '关于勇敢，下列哪项正确？',
            options: {
              A: '是有勇气',
              B: '是做事情',
              C: '是每个人都具有的气质',
              D: '是承担责任的精神',
            },
            answer: 'D',
            explanationVi: 'Tác giả định nghĩa lòng dũng cảm bằng việc dám gánh trách nhiệm.',
          },
          {
            number: 88,
            prompt: '勇敢分为哪几类？',
            options: {
              A: '外在勇敢和内在勇敢',
              B: '理智型勇敢和信念型勇敢',
              C: '真勇敢和假勇敢',
              D: '害怕和支撑',
            },
            answer: 'A',
            explanationVi: 'Hai nhóm lớn là dũng cảm bên ngoài và dũng cảm nội tâm.',
          },
          {
            number: 89,
            prompt: '什么是外在的勇敢？',
            options: {
              A: '真正的勇敢',
              B: '外面的勇敢',
              C: '假勇敢',
              D: '自信的勇敢',
            },
            answer: 'C',
            explanationVi: 'Vẻ mạnh bạo bề ngoài được tác giả coi là dũng cảm giả tạo.',
          },
          {
            number: 90,
            prompt: '怎样理解理智型勇敢？',
            options: {
              A: '害怕，不去做',
              B: '害怕，仍去做',
              C: '不害怕，不去做',
              D: '不害怕，去做',
            },
            answer: 'B',
            explanationVi: 'Người có lý trí vẫn biết sợ nhưng có thể chế ngự nỗi sợ để hành động.',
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
        words: ['把', '就', '一个小时', '作业', '学生们', '做完了'],
        acceptedAnswers: ['学生们一个小时就把作业做完了。'],
        explanationVi:
          '“一个小时就” nhấn mạnh chỉ mất một giờ. Đặt “把作业” trước “做完了” để nêu kết quả làm xong bài.',
      },
      {
        number: 92,
        words: ['椅子', '客厅里', '摆', '几把', '着'],
        acceptedAnswers: ['客厅里摆着几把椅子。'],
        explanationVi:
          'Câu tồn hiện bắt đầu bằng nơi chốn “客厅里”. “摆着” diễn tả trạng thái bày sẵn, theo sau là số lượng “几把椅子”.',
      },
      {
        number: 93,
        words: ['全班', '祝贺', '向', '他', '同学', '表示'],
        acceptedAnswers: ['全班同学向他表示祝贺。', '他向全班同学表示祝贺。'],
        explanationVi:
          'Trong mẫu “向 + người nhận + 表示祝贺”, một bên chúc mừng bên kia. “全班同学” và “他” có thể đổi vai cho nhau.',
      },
      {
        number: 94,
        words: ['躺在', '不要', '电视', '床上', '看'],
        acceptedAnswers: ['不要躺在床上看电视。', '躺在床上不要看电视。'],
        explanationVi:
          '“躺在床上” nêu tư thế khi xem tivi. Có thể đặt “不要” trước cả chuỗi hành động hoặc ngay trước “看电视”.',
      },
      {
        number: 95,
        words: ['被', '真', '她', '坏人', '骗了'],
        acceptedAnswers: ['她真被坏人骗了。'],
        explanationVi:
          '“她” là người bị lừa. Đặt “真” trước cụm bị động “被坏人骗了” để xác nhận chuyện ấy thật sự xảy ra.',
      },
      {
        number: 96,
        words: ['美好', '生活', '童年', '他的', '很'],
        acceptedAnswers: ['他的童年生活很美好。'],
        explanationVi:
          '“他的童年生活” là chủ ngữ, trong đó “童年” bổ nghĩa cho “生活”. Sau chủ ngữ dùng “很” và tính từ “美好”.',
      },
      {
        number: 97,
        words: ['说', '老师', '心里话', '出', '自己的', '了'],
        acceptedAnswers: ['老师说出了自己的心里话。'],
        explanationVi:
          'Ghép “说出” để diễn tả nói ra, rồi thêm “了”. “自己的” đứng trước “心里话”, chỉ lời trong lòng của chính người nói.',
      },
      {
        number: 98,
        words: ['留学', '小王', '多', '来美国', '三年', '了'],
        acceptedAnswers: ['小王来美国留学三年多了。'],
        explanationVi:
          '“来美国” chỉ hướng di chuyển, “留学” nêu mục đích. “三年多了” đặt cuối câu để nói khoảng thời gian đã hơn ba năm.',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。',
      keywords: ['无论', '努力', '获得', '坚持', '放弃'],
      sampleEssay:
        '如果我们想获得别人的尊重，就一定要努力学习，不断提高自己的知识水平。在生活中，无论遇到什么困难都不要逃避，要坚持自己的理想，永远不放弃。',
      sampleTranslationVi:
        'Muốn được người khác tôn trọng, chúng ta nhất định phải cố gắng học tập, không ngừng nâng cao hiểu biết. Trong cuộc sống, dù gặp khó khăn gì cũng đừng né tránh. Hãy kiên trì theo đuổi lý tưởng của mình và đừng bao giờ bỏ cuộc.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m03-q100.webp',
      imageAlt: 'Một người đang ký giấy, người bên cạnh chỉ vào chỗ cần ký.',
      sceneHintVi:
        'Có thể kể về lần ký một văn bản quan trọng, lý do hai người gặp nhau và trách nhiệm đi kèm với chữ ký.',
      sampleEssay:
        '遇到名人时，我们常希望得到他们的签名。生活中，我们也会在各种收据上签名，如刷卡消费时、银行取款时、签订合同时，等等。签名不仅是现代社会的一种普通现象，同时也是一种责任。',
      sampleTranslationVi:
        'Khi gặp người nổi tiếng, chúng ta thường mong xin được chữ ký của họ. Trong cuộc sống, ta cũng ký tên trên đủ loại giấy tờ, chẳng hạn khi thanh toán bằng thẻ, rút tiền ở ngân hàng hay ký hợp đồng. Ký tên là việc thường thấy trong xã hội hiện đại, đồng thời cũng là nhận một trách nhiệm.',
    },
  },
};
