import type { Hsk5Exam } from './hsk5Types';

export const HSK5_M09_EXAM: Hsk5Exam = {
  id: 'hsk5-m09',
  code: 'HSK5-M09',
  title: 'Đề thi thử HSK 5 · Mô phỏng 9 (HSK5-M09)',
  subtitle:
    'Bộ đề mô phỏng HSK 5 chuẩn gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu & giải thích chi tiết',
  sourceLabel: 'HSK (五级) 模拟试卷 9',
  sourceUrl: '',
  audioUrl: '/audio/hsk5/hsk5-m09.mp3',
  pdfDriveUrl: '',
  mp3DriveUrl: '',
  sectionDurationsSec: {
    listening: 30 * 60 + 67,
    reading: 45 * 60,
    writing: 40 * 60,
  },
  listening: {
    totalQuestions: 45,
    groups: [
      {
        id: 'hsk5-m09-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: {
              A: '打电话',
              B: '聊天儿',
              C: '开会',
              D: '上课',
            },
            answer: 'A',
            transcript: [
              '男：喂，你好，我是北京语言大学的王老师，我想找一下李教授。',
              '女：你好，李教授在开会，麻烦你过一会儿再打过来吧。',
            ],
            questionPrompt: '问：他们在做什么？',
            explanationVi:
              '“喂，你好” — Lời chào khi nhấc máy và yêu cầu gọi lại sau cho biết họ đang nói qua điện thoại.',
          },
          {
            number: 2,
            part: 1,
            options: {
              A: '让男的好好儿休息',
              B: '以后不找男的了',
              C: '让男的下次再去',
              D: '让男的明天再去',
            },
            answer: 'B',
            transcript: ['男：我今天太累了，改天一定陪你去。', '女：算了，你歇歇吧，这是我最后一次找你了。'],
            questionPrompt: '问：女的是什么意思？',
            explanationVi:
              '“这是我最后一次找你了” — Cô gọi đây là lần cuối tìm anh, hàm ý sau này sẽ không nhờ nữa.',
          },
          {
            number: 3,
            part: 1,
            options: {
              A: '女的不愿意帮忙',
              B: '女的这个周末没空儿',
              C: '男的这个周末回家',
              D: '男的这个周末很忙',
            },
            answer: 'B',
            transcript: [
              '男：你周末有空儿吗？能帮我个忙吗？',
              '女：我周末回家，你要是有什么事儿等我回来再帮你做吧。',
            ],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi:
              '“我周末回家，你要是有什么事儿等我回来再帮你做吧” — Cuối tuần cô về nhà và chỉ có thể giúp sau khi trở lại.',
          },
          {
            number: 4,
            part: 1,
            options: {
              A: '同事',
              B: '夫妻',
              C: '师生',
              D: '母子',
            },
            answer: 'B',
            transcript: ['女：有什么事儿你就不能好好儿说吗？', '男：咱俩都过这么多年了，你怎么还不了解我？'],
            questionPrompt: '问：他们是什么关系？',
            explanationVi:
              '“咱俩都过这么多年了，你怎么还不了解我” — Họ đã chung sống nhiều năm và mong người kia hiểu tính mình.',
          },
          {
            number: 5,
            part: 1,
            options: {
              A: '英文歌曲',
              B: '流行歌曲',
              C: '港台歌曲',
              D: '韩国歌曲',
            },
            answer: 'D',
            transcript: [
              '男：你喜欢听流行歌曲吗？',
              '女：是啊，我经常听韩国歌曲，偶尔也听听英文歌或港台歌。',
            ],
            questionPrompt: '问：女的经常听什么歌曲？',
            explanationVi: '“是啊，我经常听韩国歌曲” — Người nói xác nhận thường nghe ca khúc Hàn Quốc.',
          },
          {
            number: 6,
            part: 1,
            options: {
              A: '女的支持男的当画家',
              B: '女的希望男的去爸爸的公司',
              C: '男的希望在家照顾爸爸',
              D: '男的希望去自己的公司',
            },
            answer: 'B',
            transcript: [
              '男：我不想做生意，我的理想是当一名画家。',
              '女：别再想当画家的事儿了，你爸爸的公司需要你帮忙啊。',
            ],
            questionPrompt: '问：根据对话，下列哪项正确？',
            explanationVi:
              '“你爸爸的公司需要你帮忙啊” — Cô nhắc công ty của bố anh đang cần giúp để khuyên anh đến đó làm.',
          },
          {
            number: 7,
            part: 1,
            options: {
              A: '已经吃药了',
              B: '病得很严重',
              C: '喝了过期的牛奶',
              D: '生病住院了',
            },
            answer: 'C',
            transcript: [
              '男：你今天早上买的牛奶肯定过期了，我现在肚子特别疼。',
              '女：是吗？那赶紧吃药，不行的话就去医院吧。',
            ],
            questionPrompt: '问：关于男的，下列哪项正确？',
            explanationVi:
              '“你今天早上买的牛奶肯定过期了，我现在肚子特别疼” — Người nói đau bụng và cho rằng sữa mua sáng nay đã hết hạn.',
          },
          {
            number: 8,
            part: 1,
            options: {
              A: '身体很好',
              B: '只想吃鱼',
              C: '不爱吃蔬菜',
              D: '太胖了',
            },
            answer: 'C',
            transcript: [
              '女：你应该吃点儿蔬菜，对身体有好处。',
              '男：可我还是想吃肉，没有肉就想吃鱼，反正除了蔬菜，什么都行。',
            ],
            questionPrompt: '问：关于男的，下列哪项正确？',
            explanationVi:
              '“反正除了蔬菜，什么都行” — Anh nói món gì cũng được trừ rau, tức anh không thích ăn rau.',
          },
          {
            number: 9,
            part: 1,
            options: {
              A: '对狗特别好',
              B: '都没有儿子',
              C: '都不管父母',
              D: '狗就是他们的儿子',
            },
            answer: 'A',
            transcript: [
              '男：现在的人啊，有的都把狗当孩子养。',
              '女：可不是嘛！你看那些人对狗比对自己的父母都好。',
            ],
            questionPrompt: '问：关于现在养狗的人，下列哪项正确？',
            explanationVi:
              '“你看那些人对狗比对自己的父母都好” — Lời so sánh với cách đối xử với bố mẹ nhấn mạnh họ rất chiều chó.',
          },
          {
            number: 10,
            part: 1,
            options: {
              A: '北京人',
              B: '辽宁人',
              C: '广东人',
              D: '吉林人',
            },
            answer: 'B',
            transcript: [
              '男：你是北京来的吗？普通话说得这么好。',
              '女：不是，我是从辽宁来的，但我妈妈是广东人，我爸爸是吉林人。',
            ],
            questionPrompt: '问：女的是哪儿的人？',
            explanationVi: '“我是从辽宁来的” — Câu tự giới thiệu cho biết người nói đến từ Liêu Ninh.',
          },
          {
            number: 11,
            part: 1,
            options: {
              A: '不会做菜',
              B: '做菜很好吃',
              C: '做菜比女的好',
              D: '爱吃麻婆豆腐',
            },
            answer: 'B',
            transcript: [
              '女：你妈妈做菜可比我妈妈强多了，尤其是这个麻婆豆腐，太好吃了。',
              '男：那当然！我妈妈做的四川菜可地道了，以后你常来啊。',
            ],
            questionPrompt: '问：关于男的的妈妈，下列哪项正确？',
            explanationVi:
              '“那当然！我妈妈做的四川菜可地道了” — Cả hai đều khen tay nghề nấu món Tứ Xuyên của mẹ anh.',
          },
          {
            number: 12,
            part: 1,
            options: {
              A: '没管好自己的事',
              B: '很容易相信别人',
              C: '不准备找小王谈了',
              D: '不相信小王',
            },
            answer: 'C',
            transcript: [
              '男：你别跟小王说了，他是不会轻易相信别人的。',
              '女：说的也是，那我就不说了，还是自己管好自己的事吧。',
            ],
            questionPrompt: '问：关于女的，下列哪项正确？',
            explanationVi:
              '“那我就不说了，还是自己管好自己的事吧” — Cô quyết định thôi không nói nữa và lo việc của mình.',
          },
          {
            number: 13,
            part: 1,
            options: {
              A: '不想吃饭',
              B: '想打电话',
              C: '不确定有没有空儿',
              D: '晚上想加班',
            },
            answer: 'C',
            transcript: [
              '男：今天晚上有空儿吗？一起吃饭吧。',
              '女：再说吧，晚上可能会加班，到时候给你打电话吧。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi:
              '“晚上可能会加班，到时候给你打电话吧” — Tối có thể phải tăng ca nên cô hẹn đến lúc đó mới gọi lại.',
          },
          {
            number: 14,
            part: 1,
            options: {
              A: '公交车上',
              B: '家里',
              C: '电影院',
              D: '公交车站',
            },
            answer: 'A',
            transcript: [
              '女：今天这辆公共汽车上的人真少，居然还有空座儿。',
              '男：是我们今天从家出来晚了，没赶上人多的时候。',
            ],
            questionPrompt: '问：对话可能发生在哪儿？',
            explanationVi:
              '“今天这辆公共汽车上的人真少，居然还有空座儿” — Họ nhận xét ngay trên chuyến xe buýt này vẫn còn ghế trống.',
          },
          {
            number: 15,
            part: 1,
            options: {
              A: '男的通过考试了',
              B: '男的学习不努力',
              C: '女的很羡慕男的',
              D: '男的很骄傲',
            },
            answer: 'A',
            transcript: ['男：太好了，我的汉语考试通过了！', '女：祝贺你！这段时间没白努力。'],
            questionPrompt: '问：根据对话，可以知道什么？',
            explanationVi: '“我的汉语考试通过了” — Anh báo mình đã vượt qua kỳ thi tiếng Trung.',
          },
          {
            number: 16,
            part: 1,
            options: {
              A: '过去上大学的事',
              B: '怎样考大学的事',
              C: '王强结婚的事',
              D: '男的追女的的事',
            },
            answer: 'A',
            transcript: [
              '男：上大学的时候多有意思啊！还记得当年王强追你的事儿吗？',
              '女：是呀，这么多年过去了，也不知道他现在怎么样了。',
            ],
            questionPrompt: '问：他们在谈论什么事？',
            explanationVi:
              '“上大学的时候多有意思啊” — Câu cảm thán thời đại học thật thú vị gợi lại chuyện sinh viên trước đây.',
          },
          {
            number: 17,
            part: 1,
            options: {
              A: '也想报英语班',
              B: '男的口语不好',
              C: '自己英语太差',
              D: '想和男的商量',
            },
            answer: 'A',
            transcript: [
              '男：这个假期我想报个英语班，练习一下口语。',
              '女：我也有这个想法，真是不谋而合啊！一起去吧。',
            ],
            questionPrompt: '问：女的是什么意思？',
            explanationVi: '“不谋而合” nghĩa là không hẹn mà trùng ý, cô cũng định đăng ký lớp tiếng Anh.',
          },
          {
            number: 18,
            part: 1,
            options: {
              A: '昨晚开车了',
              B: '闹钟坏了',
              C: '路上堵车了',
              D: '起床晚了',
            },
            answer: 'D',
            transcript: [
              '男：你今天怎么又迟到了？别告诉我你的闹钟又坏了。',
              '女：今天是我起晚了，昨天晚上又开夜车了。',
            ],
            questionPrompt: '问：女的今天为什么迟到了？',
            explanationVi: '“今天是我起晚了” — Người nói thừa nhận chính mình hôm nay dậy muộn.',
          },
          {
            number: 19,
            part: 1,
            options: {
              A: '电脑被男的借走了',
              B: '要向男的借电脑',
              C: '电脑被小王借走了',
              D: '借电脑借晚了',
            },
            answer: 'C',
            transcript: [
              '男：你的电脑借我用一下可以吗？',
              '女：真不好意思，刚被小王借走了，你要是早点儿来就好了。',
            ],
            questionPrompt: '问：关于女的，可以知道什么？',
            explanationVi: 'Từ “刚” cho biết Tiểu Vương vừa mượn máy tính đi.',
          },
          {
            number: 20,
            part: 1,
            options: {
              A: '慌慌张张',
              B: '丢三落四',
              C: '勤劳勇敢',
              D: '认真刻苦',
            },
            answer: 'B',
            transcript: [
              '男：你的手机是不是又没带？我不告诉你，你又该忘了。',
              '女：谢谢，我这个习惯是改不了了。',
            ],
            questionPrompt: '问：下面哪个词形容女的最合适？',
            explanationVi: 'Từ “又” trong câu hỏi quên mang điện thoại cho thấy đây là thói hay quên.',
          },
        ],
      },
      {
        id: 'hsk5-m09-l-p2-single',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: {
              A: '下雨没带伞',
              B: '公司有事',
              C: '堵车了',
              D: '车坏了',
            },
            answer: 'A',
            transcript: [
              '女：你今天怎么才回来？我都等你半天了。',
              '男：刚下班就下雨了，我又没带雨伞，就在公司等了会儿。',
              '女：你不会打车回来吗？',
              '男：下班的时候人太多，打不着车啊。',
            ],
            questionPrompt: '问：男的为什么回来晚了？',
            explanationVi: '“我又没带雨伞” — Trời mưa mà không có ô nên người nói phải ở lại công ty chờ.',
          },
          {
            number: 22,
            part: 2,
            options: {
              A: '兴奋',
              B: '高兴',
              C: '怀疑',
              D: '难过',
            },
            answer: 'C',
            transcript: [
              '男：听说山本获得了口语大赛一等奖。',
              '女：你听谁说的？',
              '男：玛丽呀，她说她听英贤说的。',
              '女：你别逗了。就凭他的实力，怎么可能获奖呢？',
            ],
            questionPrompt: '问：听到山本获奖的消息，女的是什么态度？',
            explanationVi:
              '“怎么可能获奖呢” — Câu hỏi tu từ về thực lực cho thấy cô nghi ngờ tin anh ấy đoạt giải.',
          },
          {
            number: 23,
            part: 2,
            options: {
              A: '玩儿得不开心',
              B: '很喜欢去宾馆住宿',
              C: '花了很长时间回宾馆',
              D: '打车回的宾馆',
            },
            answer: 'C',
            transcript: [
              '男：今天玩儿得怎么样？听说你去长城了？',
              '女：玩儿得还行，就是太累了。',
              '男：怎么回事？你不是坐车去的吗？',
              '女：可我回来的时候坐错车了，转了好半天才找到回宾馆的路。',
              '男：找不到就打车啊，怎么就认准坐公交了呢？',
            ],
            questionPrompt: '问：关于女的，下列哪项正确？',
            explanationVi: '“好半天才” cho biết phải đi vòng rất lâu mới tìm ra đường về khách sạn.',
          },
          {
            number: 24,
            part: 2,
            options: {
              A: '今年3月',
              B: '明年3月',
              C: '今年12月',
              D: '明年2月',
            },
            answer: 'B',
            transcript: [
              '男：你看这儿又盖了一座新楼，原来还是一片草地呢。',
              '女：是啊，这是我们的教学楼。',
              '男：是吗？什么时候我们能在这里上课啊？',
              '女：原定今年12月就可以使用的，可是建筑公司说还得3个月才能完成。',
              '男：真希望能快点儿啊，我们明年6月就毕业了。',
            ],
            questionPrompt: '问：教学楼可能什么时候使用？',
            explanationVi:
              '“原定今年12月就可以使用的，可是建筑公司说还得3个月才能完成” — Dự kiến tháng mười hai năm nay, chậm thêm ba tháng là tháng ba năm sau.',
          },
          {
            number: 25,
            part: 2,
            options: {
              A: '交不起报名费',
              B: '身体不太好',
              C: '不太会说话',
              D: '比赛表现不好',
            },
            answer: 'D',
            transcript: [
              '女：你今天去参加演讲比赛了吗？',
              '男：当然去了，我得对得起我交的报名费啊！',
              '女：结果怎么样？一定不错吧？',
              '男：我太紧张了。站在台上，脑子一片空白，一句话都没说出来。',
            ],
            questionPrompt: '问：关于男的，下列哪项正确？',
            explanationVi:
              '“一句话都没说出来” — Quá căng thẳng trên sân khấu khiến đầu óc trống rỗng và không nói được lời nào.',
          },
          {
            number: 26,
            part: 2,
            options: {
              A: '男的不给女的买戒指',
              B: '男的和女的分手了',
              C: '男的现在没发工资',
              D: '男的要把工资交给女的',
            },
            answer: 'C',
            transcript: [
              '女：你答应给我买的钻石戒指，什么时候买呀？',
              '男：你还当真啊！我就是随便说说，那天不是有特殊情况嘛。',
              '女：我不管，你还想不想让我嫁给你了？要么买戒指，要么分手！',
              '男：真拿你没办法，等我领工资的时候吧。',
            ],
            questionPrompt: '问：通过对话，可以知道什么？',
            explanationVi:
              '“等我领工资的时候吧” — Anh hẹn chờ đến khi lĩnh lương, tức hiện tại chưa nhận tiền.',
          },
          {
            number: 27,
            part: 2,
            options: {
              A: '有18种样子',
              B: '比以前胖了',
              C: '比以前高了',
              D: '比以前漂亮了',
            },
            answer: 'D',
            transcript: [
              '男：我今天看见小丽了，她和她的男朋友在逛商店。',
              '女：是吗？她现在怎么样了？',
              '男：现在的小丽和以前可不大一样了，又温柔又漂亮。',
              '女：真是女大十八变啊！',
            ],
            questionPrompt: '问：现在的小丽怎么样？',
            explanationVi:
              '“又温柔又漂亮” — Khi so với trước, người nói khen Tiểu Lệ bây giờ vừa dịu dàng vừa xinh đẹp.',
          },
          {
            number: 28,
            part: 2,
            options: {
              A: '医院',
              B: '学校',
              C: '公司',
              D: '家里',
            },
            answer: 'A',
            transcript: [
              '男：妈妈，大夫说我怎么了？我胃还是很疼。',
              '女：没事儿，你的胃有点儿小问题，好好儿养养就好了。',
              '男：我想喝点儿水行吗？我有点儿渴。',
              '女：大夫刚才说了，你检查结束之前不能喝水，听大夫的话，忍一下吧。',
            ],
            questionPrompt: '问：对话可能发生在什么地方？',
            explanationVi:
              '“大夫刚才说了，你检查结束之前不能喝水” — Bác sĩ dặn không uống nước cho tới khi kiểm tra xong, phù hợp bối cảnh bệnh viện.',
          },
          {
            number: 29,
            part: 2,
            options: {
              A: '这只是个别现象',
              B: '那些人有点儿惭愧',
              C: '现在的人都没有感情',
              D: '人快乐是因为爱自己',
            },
            answer: 'A',
            transcript: [
              '男：现在的人还有感情吗！',
              '女：为什么这么说？',
              '男：你看这些人，怎么能不要自己的亲生女儿呢？还一点儿也不知道惭愧。',
              '女：这只是个别现象，并不是所有人都这样。假如人没有感情，世界就没有爱，就没有温暖，人也就没有了快乐。',
            ],
            questionPrompt: '问：从对话中可以知道什么？',
            explanationVi:
              '“这只是个别现象” — Cô nói rõ đây chỉ là hiện tượng cá biệt, không thể quy cho mọi người.',
          },
          {
            number: 30,
            part: 2,
            options: {
              A: '对待员工很好',
              B: '从来不犯错误',
              C: '生病住院了',
              D: '不会说话了',
            },
            answer: 'A',
            transcript: [
              '男：没想到经理是个这么好的人。',
              '女：经理人不错，对待员工一直很好。',
              '男：是啊。今天他亲自去看望生病的小王，小王没想到经理会亲自来看他，一时不知道说什么好。',
              '女：要是我也会像小王一样的。',
            ],
            questionPrompt: '问：关于经理，下列哪项正确？',
            explanationVi:
              '“没想到经理是个这么好的人” — Lời nhận xét giám đốc luôn đối xử tốt với nhân viên khẳng định cách quản lý của ông.',
          },
        ],
      },
      {
        id: 'hsk5-m09-l-p2-31-33',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–33 (Đoạn văn)',
        sharedTranscript: [
          '话剧《茶馆》是老舍在1956年完成的作品，1958年由北京人民艺术剧院首排。此剧以茶馆为社会缩影，透过半个世纪的世事变化，通过70多个角色展现各阶层人民的生活状况。故事讲述了茶馆老板王利发一心想让父亲的茶馆兴旺起来，为此他八方应酬，然而严酷的现实却使他每每被嘲弄，他最终被冷酷无情的社会所吞没。经常出入茶馆的民族资本家秦仲义从雄心勃勃搞实业救国到破产；豪爽的八旗子弟常四爷在清朝灭亡以后走上了自食其力的道路。故事还揭示了刘麻子等一些小人物的生存状态。全剧以老北京一家大茶馆的兴衰变迁为背景，向人们展示了从清末到抗战胜利后的50年间，北京的社会风貌及各阶层人物的不同命运。',
        ],
        questions: [
          {
            number: 31,
            part: 2,
            options: {
              A: '北京',
              B: '南京',
              C: '天津',
              D: '沈阳',
            },
            answer: 'A',
            questionPrompt: '31. 《茶馆》描述的是下列哪个城市人民的生活状况？',
            explanationVi:
              '“全剧以老北京一家大茶馆的兴衰变迁为背景” — Vở kịch lấy một quán trà ở Bắc Kinh xưa làm bối cảnh.',
          },
          {
            number: 32,
            part: 2,
            options: {
              A: '1950年',
              B: '1956年',
              C: '1958年',
              D: '1970年',
            },
            answer: 'B',
            questionPrompt: '32. 《茶馆》是老舍什么时候完成的作品？',
            explanationVi:
              '“话剧《茶馆》是老舍在1956年完成的作品” — Bài giới thiệu nêu năm Lão Xá hoàn thành vở kịch là 1956.',
          },
          {
            number: 33,
            part: 2,
            options: {
              A: '王利发',
              B: '常四爷',
              C: '刘麻子',
              D: '老舍',
            },
            answer: 'D',
            questionPrompt: '33. 下列哪个不是《茶馆》中的人物？',
            explanationVi: '“老舍” — Lão Xá là tác giả, câu hỏi lại yêu cầu loại người không phải nhân vật.',
          },
        ],
      },
      {
        id: 'hsk5-m09-l-p2-34-36',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 34–36 (Đoạn văn)',
        sharedTranscript: [
          '在一群羊前面横放一根木棍，第一只羊跳了过去，第二只、第三只也会跟着跳过去。这时，把那根棍子撤走，后面的羊走到这里，仍然会像前面的羊一样，向上跳一下，尽管拦路的棍子已经不在了，这就是所谓的“羊群效应”，也称“从众心理”。这是管理学上一些企业常见的市场行为。它是指由于对信息缺乏充分的了解，投资者很难对市场未来的不确定性作出合理的预期，往往是通过观察周围人群的行为而提取信息。在这种信息的不断传递中，许多人的信息将大致相同且彼此强化，从而产生从众行为。“羊群效应”是由个人理性行为导致的集体的非理性行为的一种非线性机制。',
        ],
        questions: [
          {
            number: 34,
            part: 2,
            options: {
              A: '还是跳一下',
              B: '先去找木棍',
              C: '停下不走了',
              D: '还是正常走',
            },
            answer: 'A',
            questionPrompt: '34. 把木棍拿走后，后面的羊的反应是什么样的？',
            explanationVi: '“向上跳一下” — Dù gậy đã được rút đi, cừu phía sau vẫn nhảy theo con trước.',
          },
          {
            number: 35,
            part: 2,
            options: {
              A: '从众行为',
              B: '从众心理',
              C: '心理效应',
              D: '从众效应',
            },
            answer: 'B',
            questionPrompt: '35. “羊群效应”又可以叫做什么？',
            explanationVi: '“从众心理” — Bắt chước cả đàn là biểu hiện của tâm lý làm theo số đông.',
          },
          {
            number: 36,
            part: 2,
            options: {
              A: '金融市场',
              B: '动物学界',
              C: '医疗市场',
              D: '心理学界',
            },
            answer: 'A',
            questionPrompt: '36. 根据上文，“羊群效应”对哪一领域影响较大？',
            explanationVi:
              '“投资者很难对市场未来的不确定性作出合理的预期” — Ví dụ nhà đầu tư khó dự đoán tương lai gắn hiệu ứng này với thị trường tài chính.',
          },
        ],
      },
      {
        id: 'hsk5-m09-l-p2-37-39',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 37–39 (Đoạn văn)',
        sharedTranscript: [
          '家住朝阳区的赵女士今年“十一”长假没有选择外出旅游。她认为，旅游虽然可以欣赏自然美景、了解风土人情，但游景点、爬高山、在外吃住对已经疲倦的身体来说确实是一件非常辛苦的事。“前几年长假我经常外出旅游，但这两年我最希望的是能够花钱买健康。今年‘十一’，我和朋友想办法预订了羽毛球馆，好好儿打了几场，白天锻炼了身体，晚上睡得也好，确实是给身体放了假。”记者在采访中发现，很多上班族都像赵女士一样，在这个假期选择锻炼身体，所以出现了长假期间“花钱买健康”的说法。',
        ],
        questions: [
          {
            number: 37,
            part: 2,
            options: {
              A: '旅游很辛苦',
              B: '旅游的人太多',
              C: '朋友请她打球',
              D: '她就想睡觉',
            },
            answer: 'A',
            questionPrompt: '37. 今年“十一”，赵女士为什么没有选择外出旅游？',
            explanationVi:
              '“确实是一件非常辛苦的事” — Chị Triệu thấy leo núi, tham quan và ăn ở xa nhà quá mệt.',
          },
          {
            number: 38,
            part: 2,
            options: {
              A: '出去旅游',
              B: '锻炼身体',
              C: '在家睡觉',
              D: '检查身体',
            },
            answer: 'B',
            questionPrompt: '38. 记者在采访中发现，现在很多上班族的长假是怎样安排的？',
            explanationVi:
              '“很多上班族都像赵女士一样，在这个假期选择锻炼身体” — Phóng viên thấy nhiều nhân viên văn phòng chọn rèn luyện sức khỏe trong kỳ nghỉ.',
          },
          {
            number: 39,
            part: 2,
            options: {
              A: '爬山',
              B: '睡觉',
              C: '打球',
              D: '逛街',
            },
            answer: 'C',
            questionPrompt: '39. 赵女士这个长假是怎么安排的？',
            explanationVi:
              '“我和朋友想办法预订了羽毛球馆，好好儿打了几场” — Chị cùng bạn đặt sân và chơi mấy trận cầu lông.',
          },
        ],
      },
      {
        id: 'hsk5-m09-l-p2-40-42',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 40–42 (Đoạn văn)',
        sharedTranscript: [
          '有七个人住在一起，每天分一大桶粥吃。可是，粥每天都是不够的。一开始他们每天由一个人来分粥，每天轮一次。每周下来，他们只有一天是饱的，就是自己分粥的那一天。后来他们推选出一个道德高尚的人来分粥。但大家都努力地去讨好他，搞得分粥还是不公平。于是大家每天吃饭前都会争吵，最后粥吃到嘴里全是凉的。最后他们想出一个方法：还是轮流分粥，但分粥的人要等其他人都挑完后拿剩下的最后一碗粥。为了不让自己吃到最少的，每人都尽量分得平均。从那以后，大家快快乐乐、和和气气，日子越过越好。',
        ],
        questions: [
          {
            number: 40,
            part: 2,
            options: {
              A: '每个人都吃不饱',
              B: '只有一周大家都吃饱了',
              C: '只分粥的那个人能吃饱',
              D: '每个人都吃得很饱',
            },
            answer: 'C',
            questionPrompt: '40. 最开始轮流分粥的结果是什么？',
            explanationVi:
              '“每周下来，他们只有一天是饱的，就是自己分粥的那一天” — Mỗi người chỉ no vào ngày đến lượt mình chia cháo.',
          },
          {
            number: 41,
            part: 2,
            options: {
              A: '只有一个人吃得饱',
              B: '每个人都吃凉粥',
              C: '每个人都能吃饱',
              D: '分粥结果很公平',
            },
            answer: 'B',
            questionPrompt: '41. 道德高尚的人分粥，结果怎么样？',
            explanationVi:
              '“最后粥吃到嘴里全是凉的” — Khi cháo tới miệng mọi người thì đã nguội cả, đó là kết quả cách chia này.',
          },
          {
            number: 42,
            part: 2,
            options: {
              A: '快快乐乐',
              B: '忙忙碌碌',
              C: '非常穷困',
              D: '非常富有',
            },
            answer: 'A',
            questionPrompt: '42. 最后大家过得怎么样？',
            explanationVi:
              '“从那以后，大家快快乐乐、和和气气，日子越过越好” — Sau khi đổi quy tắc, mọi người sống vui vẻ và hòa thuận hơn.',
          },
        ],
      },
      {
        id: 'hsk5-m09-l-p2-43-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 43–45 (Đoạn văn)',
        sharedTranscript: [
          '酒除了可以在餐桌上饮用之外，还有很多用处。做米饭时，在米中加少量水的同时，加入四分之一或五分之一的啤酒，与米中的水混合后蒸出来的米饭非常香甜，而且看起来特别透明。炒鸡蛋时，如果在下锅之前往鸡蛋中滴几滴白酒，炒出的鸡蛋会很软而且又鲜又嫩。如果你在做菜时不小心醋放多了，你可往锅中再加点儿米酒，可使醋的酸味减轻。如果火腿没用完，夏天炎热不太容易存放，你可在开口的地方涂些葡萄酒，包好后放入冰箱，这样就便于存放，而且可以保持原有的口味。',
        ],
        questions: [
          {
            number: 43,
            part: 2,
            options: {
              A: '白酒',
              B: '米酒',
              C: '葡萄酒',
              D: '啤酒',
            },
            answer: 'D',
            questionPrompt: '43. 做米饭时加入什么可以使米饭更香甜？',
            explanationVi: '“啤酒” — Bài kể việc thêm một ít bia vào nước nấu cơm để cơm thơm ngọt.',
          },
          {
            number: 44,
            part: 2,
            options: {
              A: '鲜嫩',
              B: '更黄',
              C: '变多',
              D: '变大',
            },
            answer: 'A',
            questionPrompt: '44. 炒鸡蛋时放一点儿白酒可以使鸡蛋怎么样？',
            explanationVi: '“又鲜又嫩” — Theo đoạn nghe, vài giọt rượu trắng giúp trứng xào mềm và ngon.',
          },
          {
            number: 45,
            part: 2,
            options: {
              A: '可以用来淘米',
              B: '帮助存放火腿',
              C: '帮助减轻醋味',
              D: '可使米饭香甜',
            },
            answer: 'B',
            questionPrompt: '45. 根据上文，葡萄酒的用处是什么？',
            explanationVi:
              '“在开口的地方涂些葡萄酒” — Bài nêu công dụng của rượu vang khi cần cất phần giăm bông chưa dùng hết.',
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'hsk5-m09-r-c1',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '主人外出，召来三个仆人，按他们的不同才能 __46__ 银子：甲五千、乙两千、丙一千。主人走后，甲、乙二人用得到的银子做生意，分别 __47__ 了五千、两千。丙仆人胆小，为显示对主人的忠诚，他将一千两银子埋了起来。主人回来后，对甲、乙二人十分满意，说：“好，我要把许多事交给你们管理，让你们享受当主人的快乐。”然后把丙仆人赶出门外，并将一千两银子 __48__ 给已拥有一万两银子的那个仆人。',
        ],
        questions: [
          {
            number: 46,
            options: {
              A: '发放',
              B: '奖励',
              C: '没收',
              D: '分开',
            },
            answer: 'A',
            explanationVi:
              'Chủ chia bạc theo năng lực từng người nên dùng động từ phân phát, nên chọn “发放”.',
          },
          {
            number: 47,
            options: {
              A: '赢',
              B: '赚',
              C: '赔',
              D: '少',
            },
            answer: 'B',
            explanationVi:
              'Hai người buôn bán làm số bạc tăng lên nên động từ phải mang nghĩa kiếm lời, nên chọn “赚”.',
          },
          {
            number: 48,
            options: {
              A: '拥有',
              B: '惩罚',
              C: '奖赏',
              D: '施舍',
            },
            answer: 'C',
            explanationVi:
              'Chủ hài lòng với người làm lợi nhiều nhất nên thưởng thêm bạc cho anh ta, nên chọn “奖赏”.',
          },
        ],
      },
      {
        id: 'hsk5-m09-r-c2',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '有一次，拳王阿里乘坐一架飞机外出。飞机起飞时，空姐 __49__ 每位乘客系好自己的安全带。阿里因为自己的特殊名望，并没有 __50__ 空姐所说的去做。空姐看见了，便来到阿里的身边，再次要求他系好安全带。阿里说道：“ __51__。”这位空姐微笑着对阿里说了一句让他清醒的话：“超人用得着坐飞机吗？”',
          '阿里愣了一下，乖乖地系好了自己的安全带。从此，阿里不再骄傲。他知道，一个人，无论怎样 __52__，都不是无所不能的超人。',
        ],
        questions: [
          {
            number: 49,
            options: {
              A: '命令',
              B: '要求',
              C: '宣传',
              D: '传播',
            },
            answer: 'B',
            explanationVi: 'Tiếp viên đưa ra yêu cầu để từng hành khách thắt dây an toàn, nên chọn “要求”.',
          },
          {
            number: 50,
            options: {
              A: '按照',
              B: '遵守',
              C: '遵循',
              D: '安排',
            },
            answer: 'A',
            explanationVi: '“按照……所说的去做” nghĩa là làm theo điều người kia nói.',
          },
          {
            number: 51,
            options: {
              A: '超人是不用系安全带的',
              B: '我是拳王',
              C: '你凭什么命令我',
              D: '你没有资格和我说话',
            },
            answer: 'A',
            explanationVi:
              'Tiếp viên hỏi vặn siêu nhân có cần máy bay vì Ali tự nhận siêu nhân khỏi thắt dây, nên chọn “超人是不用系安全带的”.',
          },
          {
            number: 52,
            options: {
              A: '高兴',
              B: '忧伤',
              C: '杰出',
              D: '清醒',
            },
            answer: 'C',
            explanationVi:
              'Dù xuất chúng đến đâu con người cũng không toàn năng, cần tính từ chỉ tài năng nổi trội, nên chọn “杰出”.',
          },
        ],
      },
      {
        id: 'hsk5-m09-r-c3',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '有一天晚上，一颗星星从天上掉下来，穿破了一栋房子的屋顶，落在地上。住在这栋房子里的女人听到声音，跑来一看， __53__ 了一颗星星。她把星星抱起来，放在怀里。',
          '“ __54__？”女人的丈夫问。',
          '“一颗星星。”女人回答，“我们没有小孩，可以把它留下来。”',
          '她让星星喝了东西，又把它喂饱，最后把星星放在小床上，替它盖好被子，星星很 __55__。但是丈夫不高兴了：“我们要星星干什么？它没有眼睛，看不见东西。”“但是它会发光。”女人回答。“它没有腿，不能 __56__。”丈夫又说。',
          '“但是它会给我们带来快乐和幸福。”女人回答。女人是对的，星星除了吃饭睡觉以外，其余的时间都陪伴在这对夫妻身边，把快乐和幸福带给了他们。其实，人生快乐和幸福才是最重要的。',
        ],
        questions: [
          {
            number: 53,
            options: {
              A: '发现',
              B: '创造',
              C: '创新',
              D: '制造',
            },
            answer: 'A',
            explanationVi:
              'Người phụ nữ nghe tiếng động, chạy đến rồi phát hiện ngôi sao đã rơi xuống, nên chọn “发现”.',
          },
          {
            number: 54,
            options: {
              A: '你发现了什么',
              B: '你在干什么',
              C: '我来帮助你怎么样',
              D: '你为什么还不回来',
            },
            answer: 'A',
            explanationVi:
              'Câu trả lời là một ngôi sao nên chồng phải hỏi vợ phát hiện vật gì, nên chọn “你发现了什么”.',
          },
          {
            number: 55,
            options: {
              A: '生气',
              B: '害怕',
              C: '满意',
              D: '害羞',
            },
            answer: 'C',
            explanationVi: 'Được ăn uống và đắp chăn chu đáo khiến ngôi sao hài lòng, nên chọn “满意”.',
          },
          {
            number: 56,
            options: {
              A: '走路',
              B: '唱歌',
              C: '读书',
              D: '吃饭',
            },
            answer: 'A',
            explanationVi:
              'Người chồng nêu việc thiếu chân để giải thích vì sao ngôi sao không thể đi lại, nên chọn “走路”.',
          },
        ],
      },
      {
        id: 'hsk5-m09-r-c4',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '为了 __57__ 婚姻中的问题，很多美国夫妇会 __58__ 婚姻顾问的帮助。不过，婚姻顾问提供的不是免费服务，跟心理医生一样，他们是按小时计费的，1小时收费从80美元到150美元不等。一般来讲，至少要每周进行一次面谈，连续5次到10次，需要400美元到1500美元。对很多美国家庭 __59__ 说，这不是一个小数字，因为 __60__。',
        ],
        questions: [
          {
            number: 57,
            options: {
              A: '解答',
              B: '解除',
              C: '解释',
              D: '解决',
            },
            answer: 'D',
            explanationVi: '“解决问题” là kết hợp thông dụng có nghĩa giải quyết vấn đề.',
          },
          {
            number: 58,
            options: {
              A: '寻求',
              B: '寻找',
              C: '要求',
              D: '哀求',
            },
            answer: 'A',
            explanationVi: 'Cặp vợ chồng tìm đến chuyên gia để tìm kiếm sự giúp đỡ, nên chọn “寻求”.',
          },
          {
            number: 59,
            options: {
              A: '而',
              B: '且',
              C: '来',
              D: '去',
            },
            answer: 'C',
            explanationVi: 'Điền vào “对……来说” để nêu góc nhìn của nhiều gia đình Mỹ.',
          },
          {
            number: 60,
            options: {
              A: '婚姻顾问收费比较合理',
              B: '很多家庭需要这种服务',
              C: '这种顾问服务效果很好',
              D: '很多家庭平均收入并不高',
            },
            answer: 'D',
            explanationVi:
              'Thu nhập trung bình không cao giải thích vì sao phí tư vấn là khoản lớn, nên chọn “很多家庭平均收入并不高”.',
          },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '许多家庭教育最明显的误区之一，就是把分数不仅当成智力发展水平的唯一尺度，也当成孩子学习能力强弱的尺度。分数与智力水平不是一回事，分数只反映智力水平的一部分。分数与学习能力也不是一回事，“高分低能”就是只抓分数不抓发展能力造成的。',
        options: {
          A: '分数能反映孩子的学习能力',
          B: '家庭教育不要只注重分数',
          C: '“高分低能”是孩子的能力一般',
          D: '分数是智力发展水平的唯一尺度',
        },
        answer: 'B',
        explanationVi: 'Điểm số không phản ánh mọi mặt nên gia đình còn phải chú trọng năng lực.',
      },
      {
        number: 62,
        passage:
          '减肥是一种生活方式。当你把这种生活方式应用到你每天的生活当中时，你就能让减肥这件事变得和吃饭睡觉一样自然、简单。这是减肥的理想办法。许多人都说减肥痛苦，其实只要你顺其自然，把它当成一种习惯、一种生活，你就能体味到其中的快乐。',
        options: {
          A: '减肥和吃饭睡觉一样简单',
          B: '要把减肥变得自然才有效果',
          C: '每天生活简单一些才能减肥',
          D: '把减肥当成生活方式就不难了',
        },
        answer: 'D',
        explanationVi: 'Xem giảm cân là một nếp sống khiến việc đó trở nên tự nhiên và dễ hơn.',
      },
      {
        number: 63,
        passage:
          '在加拿大，圣诞节后的第一天被称为“节礼日”，众多商家都会在这一天推出折扣优惠、限量销售等促销活动来吸引顾客。很多顾客一大早就会排队等候商店开门，以求买到物美价廉的商品。有时候为了能够买到商品，有些顾客甚至彻夜排队等候。',
        options: {
          A: '加拿大早上就有人排队买东西',
          B: '商家会在圣诞节前一天搞促销',
          C: '“节礼日”促销活动很吸引消费者',
          D: '好商品只在“节礼日”这一天出售',
        },
        answer: 'C',
        explanationVi: 'Khách xếp hàng từ sáng sớm cho thấy đợt khuyến mãi rất thu hút.',
      },
      {
        number: 64,
        passage:
          '简约生活的理念已经深入人心，它体现在我们衣食住用行的方方面面。实践这种生活的理念，不仅仅是为了省钱、健康，更因为它有利于我们人类的可持续发展。',
        options: {
          A: '简约生活只是为了省钱、健康',
          B: '衣食住行都能体现简约生活理念',
          C: '人类可持续发展影响生活各方面',
          D: '省钱、健康的理念已经深入人心',
        },
        answer: 'B',
        explanationVi: 'Các ví dụ ăn, mặc, ở và đi lại đều minh họa lối sống giản dị.',
      },
      {
        number: 65,
        passage:
          '在日本，商品全部明码标价。需要注意的是，这些商品不能讲价，也不能拍照。所以在日本购物，看准了要买的商品直接给钱就好了。不要跟店员讲价，否则人家会认为你很不地道，也不礼貌。',
        options: {
          A: '在日本买东西很便宜',
          B: '跟店员讲价不道德',
          C: '明码标价的商品可以拍照',
          D: '在日本购物不需要讲价',
        },
        answer: 'D',
        explanationVi: 'Hàng ở Nhật đã niêm yết giá nên khách được khuyên đừng mặc cả.',
      },
      {
        number: 66,
        passage:
          '泰国的许多免税店可以算得上是购物天堂，很多当地及世界名牌都可以找到，而且价格也比中国的便宜不少。去泰国的旅游团游客自由活动的时间视行程的安排来决定，通常自由购物时间是一个小时，具体的事情领队和导游会根据当天行程的实际时间决定。',
        options: {
          A: '泰国很多世界名牌比中国贵',
          B: '游客可以自己决定购物时间',
          C: '领队和导游决定当天的行程',
          D: '泰国的免税店都是购物天堂',
        },
        answer: 'C',
        explanationVi: 'Trưởng đoàn và hướng dẫn viên sẽ căn cứ thời gian thực tế để quyết định lịch trình.',
      },
      {
        number: 67,
        passage:
          '在涂抹护手霜前，要把双手洗净，最好是使用温水，这样对手部的皮肤不会有很大的刺激，同时也会让血液循环得更好，手部的肌肤会更加柔嫩。然后把护手霜均匀涂抹在洗净的双手上，让双手充分吸收营养。涂抹时应直接把护手霜挤在手背上，然后用双手的手背互相画圈涂抹，让双手的温度提升，这样有利于护手霜产品的吸收。',
        options: {
          A: '涂抹护手霜之前不需要洗手',
          B: '护手霜可促进手部血液循环',
          C: '温水洗手可减少对皮肤的刺激',
          D: '护手霜应该先涂抹在手心上',
        },
        answer: 'C',
        explanationVi: 'Theo đoạn văn, dùng nước ấm giúp da tay ít bị kích thích hơn.',
      },
      {
        number: 68,
        passage:
          '心情不好的时候，可以写写日记、制订新的计划和目标，用看得见的积极话语为自己打气。确立一个可以实现的阶段性目标并努力去完成，而不要只盯着眼前的不完美。还要多与身边性格积极向上的朋友接触，适当进行一些有娱乐性的运动项目，如跳舞、打球，这些都能调整心态，让人感到快乐。',
        options: {
          A: '心情不好时不能做运动',
          B: '心情不好时可以交朋友',
          C: '心情不好时可以睡觉',
          D: '心情不好时不能娱乐',
        },
        answer: 'B',
        explanationVi: 'Khi buồn, bài khuyên tăng tiếp xúc với những người bạn có thái độ tích cực.',
      },
      {
        number: 69,
        passage:
          '日常生活中的一些习惯，比如上下班只走一条道儿、吃饭穿衣都是一种风格等，时间久了会减弱外部环境对大脑的刺激，使人的注意力更容易集中在自身，反而容易产生压力。打破一些旧习，尝试一些改变，能够帮助人们把注意力从自身转移到外界，从而起到转换心情、缓解压力的作用。',
        options: {
          A: '尝试一些改变可以缓解压力',
          B: '日常生活习惯会刺激大脑',
          C: '上下班只走一条道儿会转换注意力',
          D: '打破旧习会使人注意力集中在自身',
        },
        answer: 'A',
        explanationVi: 'Thử thay đổi thói quen chuyển hướng chú ý ra bên ngoài và giảm căng thẳng.',
      },
      {
        number: 70,
        passage:
          '婚前财产公证这一近几年才比较流行的做法，很难被观念保守的父母所理解接受。在传统观念中，婚姻是两人共同的事业，夫妻应不分你我，同甘共苦。一旦在婚前就把财产分清了，老人可能会觉得媳妇或女婿不是真心成家过日子，会影响今后的相处。',
        options: {
          A: '保守的父母很难理解婚前财产公证',
          B: '长辈认为夫妻应该在婚前分清财产',
          C: '婚前财产公证说明对方不想过日子',
          D: '婚前财产公证会影响今后两人相处',
        },
        answer: 'A',
        explanationVi:
          'Câu đầu nói cha mẹ bảo thủ khó hiểu và chấp nhận việc công chứng tài sản trước hôn nhân.',
      },
    ],
    part3Passages: [
      {
        id: 'hsk5-m09-r-p1',
        rangeLabel: 'Câu 71–74',
        paragraphs: [
          '有个叫阿巴格的人生活在内蒙古草原上。有一次，少年阿巴格和他爸爸在草原上迷路了。阿巴格又累又怕，到最后快走不动了。爸爸就从兜里掏出5枚金币，把一枚硬币埋在草地里，把其余4枚放在阿巴格的手上，说：“人生有5枚金币，童年、少年、青年、中年、老年各有一枚。你现在才用了一枚，就是埋在草地里的那一枚。你不能把5枚都扔在草原里，你要一点点地用，每一次都用出不同来，这样你的一生才有意义。今天我们一定要走出草原，你将来也一定要走出草原。世界很大，人活着，就要多走些地方，多看看，不要让你的金币没有用就扔掉。”在父亲的鼓励下，阿巴格那天走出了草原。长大后，阿巴格离开了家乡，成了一名优秀的船长。',
          '珍惜生命，就能走出挫折的草原。',
        ],
        questions: [
          {
            number: 71,
            prompt: '阿巴格在草原上遇到了什么困难？',
            options: {
              A: '迷路了',
              B: '困了',
              C: '饿了',
              D: '金币丢了',
            },
            answer: 'A',
            explanationVi: 'Cậu bé và cha bị lạc trên đồng cỏ.',
          },
          {
            number: 72,
            prompt: '爸爸给了阿巴格什么？',
            options: {
              A: '五枚硬币',
              B: '五块钱',
              C: '命运',
              D: '青春',
            },
            answer: 'A',
            explanationVi: 'Cha lấy từ túi ra năm đồng tiền vàng để giảng cho con.',
          },
          {
            number: 73,
            prompt: '爸爸埋在草地里的那枚硬币代表什么？',
            options: {
              A: '童年',
              B: '少年',
              C: '中年',
              D: '老年',
            },
            answer: 'A',
            explanationVi: 'Cậu đã sang tuổi thiếu niên nên đồng tiền chôn lại tượng trưng tuổi thơ đã qua.',
          },
          {
            number: 74,
            prompt: '爸爸告诉阿巴格一个什么道理？',
            options: {
              A: '珍惜时间',
              B: '坚持不懈',
              C: '珍惜生命',
              D: '克服困难',
            },
            answer: 'C',
            explanationVi: 'Cha dùng năm đồng tiền để dạy con quý trọng từng giai đoạn của đời sống.',
          },
        ],
      },
      {
        id: 'hsk5-m09-r-p2',
        rangeLabel: 'Câu 75–78',
        paragraphs: [
          '“福”字现在的解释是“幸福”，而在过去则指“福气”、“福运”。春节贴“福”字，无论是现在还是过去，都寄托了人们对幸福生活的向往和对美好未来的祝愿。民间为了更充分地体现这种向往和祝愿，将“福”字倒过来贴，表示“福气已到”的意思。每逢新春佳节，家家户户都要在屋门上、墙壁上、门楣上贴上大大小小的“福”字。春节贴“福”字，是中国民间由来已久的风俗。早在3000多年前的商周青铜器上，即已有不同结构的“福”字。尔后随着各种字体的出现，“福”字书法也越来越多、越来越艺术化，后人的《百福图》、《千福图》则集中了“福”字的各种写法。“福”字不仅是人们祈求平安、吉祥的表现，而且体现了中国书法的博大精深。',
          '另外，剪纸也是“福”字艺术化中的一族。古人的作品由于年代久远现在几乎已经没有了，但现代的精品却非常多。北京剪纸艺术家刘韧的剪纸屋专用形象标志就是其中的优秀作品。该标志以象形的“福”字作为主体，“福”字中的“示”字旁是小鸟落在大树上，小鸟象征着吉祥，大树象征着生命的根和永恒；“福”字的右边被设计成中国传统的“阿福”形象，象征着对幸福的祈祷和祝愿，十分惹人喜爱。',
        ],
        questions: [
          {
            number: 75,
            prompt: '根据上文，“福”字现在的意义是：',
            options: {
              A: '幸福',
              B: '福气',
              C: '福运',
              D: '祝福',
            },
            answer: 'A',
            explanationVi: 'Theo cách dùng hiện nay, chữ Phúc biểu thị hạnh phúc.',
          },
          {
            number: 76,
            prompt: '下列哪项不是“福”字所张贴的位置？',
            options: {
              A: '屋门',
              B: '墙壁',
              C: '门楣',
              D: '地板',
            },
            answer: 'D',
            explanationVi: 'Đoạn đầu chỉ kể cửa, tường và phần trên cửa, không kể sàn nhà.',
          },
          {
            number: 77,
            prompt: '关于“福”字，下列说法中错误的是：',
            options: {
              A: '是人们祈求平安和吉祥的',
              B: '是人们对美好生活的向往',
              C: '贴“福”字是现在的风俗',
              D: '体现了中国书法的博大精深',
            },
            answer: 'C',
            explanationVi: 'Dán chữ Phúc đã có từ lâu nên gọi đó là phong tục mới là sai.',
          },
          {
            number: 78,
            prompt: '刘韧的剪纸屋专用形象标志是什么？',
            options: {
              A: '“福”字',
              B: '“示”字',
              C: '阿福',
              D: '小鸟',
            },
            answer: 'A',
            explanationVi: 'Logo tiệm cắt giấy lấy hình chữ Phúc làm yếu tố chính.',
          },
        ],
      },
      {
        id: 'hsk5-m09-r-p3',
        rangeLabel: 'Câu 79–82',
        paragraphs: [
          '张怡宁小时候非常顽皮淘气。父母对她费尽了心思，除了唱歌、跳舞，还送小怡宁去学游泳、武术。可性格像男孩的张怡宁，[[u]]偏偏不买父母的账[[/u]]，一个都不喜欢学。',
          '后来，喜欢打乒乓球的舅舅决定把小怡宁送到体校参加乒乓球培训班。谁知第一天早上送去后，晚上教练就留下了小怡宁，说这孩子不错，希望能坚持打下去，这激发了父母的信心。更让父母惊奇的是，小怡宁回到家就对着镜子练挥拍、练姿势，十分刻苦。',
          '张怡宁第一次参加北京市比赛时年仅7岁。前面的比赛，她打得比较顺手，很轻松地就进入了决赛。决赛时，前两局，双方打成了1:1。第3局，两个小姑娘拼得更凶了，比分咬得很紧。此时，张怡宁明显感到了压力，在以13:15落后时，她真的急了，生怕冠军被对手夺走。她毕竟还是个孩子，心里的急很快就表现在了脸上。张怡宁哭了，眼泪不停地往下流。比赛暂停后，教练耐心地安慰她，给她鼓励，说她平时那么刻苦努力地练球，今天一定能赢得比赛。看台上的父母也冲她点头微笑，对她竖起了大拇指。张怡宁稳定住了情绪，也找回了自信，最后她夺得了生平第一个冠军。',
          '这次比赛给小怡宁留下了深刻的印象。她也悟出了一个道理：要想在比赛中拿冠军，就必须在平时下工夫苦练。从那以后，她练得更用心了，技术水平有了很大长进。',
          '后来，张怡宁成了中国乒乓球队的主力选手，并且拿了奥运会、世锦赛等多项冠军。',
        ],
        questions: [
          {
            number: 79,
            prompt: '张怡宁小时候是一个什么样的孩子？',
            options: {
              A: '顽皮淘气',
              B: '懂事乖巧',
              C: '能歌善舞',
              D: '聪明伶俐',
            },
            answer: 'A',
            explanationVi: 'Câu đầu miêu tả Trương Di Ninh thuở nhỏ rất nghịch ngợm.',
          },
          {
            number: 80,
            prompt: '谁决定让张怡宁学习乒乓球？',
            options: {
              A: '她的妈妈',
              B: '她的爸爸',
              C: '她的舅舅',
              D: '张怡宁本人',
            },
            answer: 'C',
            explanationVi: 'Người cậu mê bóng bàn đã quyết định đưa cô tới lớp huấn luyện.',
          },
          {
            number: 81,
            prompt: '上文第一段画线句子“偏偏不买父母的账”在文中是什么意思？',
            options: {
              A: '张怡宁不给父母钱',
              B: '张怡宁的父母很伤心',
              C: '张怡宁的父母没有钱',
              D: '张怡宁不好好儿学习',
            },
            answer: 'D',
            explanationVi: 'Cô không chịu làm theo ý cha mẹ và chẳng thích học môn nào họ đã sắp xếp.',
          },
          {
            number: 82,
            prompt: '关于文中张怡宁7岁时参加北京市乒乓球比赛，下列说法哪项错误？',
            options: {
              A: '前两局双方各赢一局',
              B: '张怡宁比赛时哭了',
              C: '最后张怡宁赢得了比赛',
              D: '这是张怡宁第一次参赛',
            },
            answer: 'D',
            explanationVi: 'Đó là lần đầu dự giải thành phố Bắc Kinh, chưa đủ căn cứ nói lần đầu thi đấu.',
          },
        ],
      },
      {
        id: 'hsk5-m09-r-p4',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '一次，在取汽车钥匙时，李嘉诚不小心把一枚两元硬币掉到了地上。硬币滚到了车底。当时他估计如果汽车开动，硬币就会掉到下水道的沟里。李嘉诚及时蹲下身想捡起硬币。此时旁边一名值班的人看见，立即帮他捡了起来。李嘉诚收回硬币后，竟给他100元酬谢。他对此的解释是：“如果我不捡这两元硬币，让它滚到沟里，这两元钱便会在世界上消失。而100元给了值班的人，他便会利用它。我觉得钱可以用，但不可以浪费。”',
          '这件小事说明了李嘉诚对待金钱的一种态度，也说明了他的思维风格。只要社会财富增加了，自己损失一点儿也不算什么；相反，如果社会财富减少了，自己即使收获了一点儿小利也是损失。这真是关系到国家富强的大问题。',
          '人以自己的利益为出发点从而对社会有所贡献，要比直接想改善社会的人贡献大。这样的“自利”或者说“自私”是很可爱的。因为这种“自利”能给别人带来利益，自己的“利”和别人的“利”加起来，社会财富自然增加，国家自然富强。',
        ],
        questions: [
          {
            number: 83,
            prompt: '李嘉诚认为自己损失了多少钱？',
            options: {
              A: '没有损失',
              B: '2元',
              C: '98元',
              D: '100元',
            },
            answer: 'A',
            explanationVi:
              'Lý Gia Thành cho rằng người trực sẽ dùng số tiền nên khoản ấy không bị mất đi vô ích.',
          },
          {
            number: 84,
            prompt: '李嘉诚是怎样对待金钱的？',
            options: {
              A: '挥霍',
              B: '利用',
              C: '浪费',
              D: '羡慕',
            },
            answer: 'B',
            explanationVi: 'Ông chấp nhận sử dụng tiền nhưng phản đối lãng phí.',
          },
          {
            number: 85,
            prompt: '下列说法正确的是：',
            options: {
              A: '社会财富减少，个人利益也受损',
              B: '从自己的利益出发做事肯定不对',
              C: '那100元是值班的人得到的奖金',
              D: '李嘉诚不在乎钱',
            },
            answer: 'A',
            explanationVi: 'Của cải xã hội giảm thì được chút lợi trước mắt vẫn là thiệt cho cá nhân.',
          },
          {
            number: 86,
            prompt: '上文告诉我们什么？',
            options: {
              A: '个人的“利”与国家的“利”相关',
              B: '富人怎样对待金钱',
              C: '国家富强是大问题',
              D: '应该怎样对待金钱',
            },
            answer: 'A',
            explanationVi: 'Lợi ích từng người cộng lại làm tăng của cải xã hội và giúp đất nước giàu mạnh.',
          },
        ],
      },
      {
        id: 'hsk5-m09-r-p5',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '《百家姓》是一本关于中国人姓氏的书，它是在北宋初期写成的。原来收集姓氏411个，后来增补到504个，其中单姓444个，复姓60个。《百家姓》的次序不是按照各姓氏人口的实际数量多少排列的，而是考虑读起来顺口，易学好记。《百家姓》与《三字经》、《千字文》并称“三百千”，是中国古代幼儿的启蒙读物。“赵钱孙李”成为《百家姓》前四姓是因为《百家姓》形成于宋朝的吴越钱塘地区，故而宋朝皇帝赵氏、吴越国国王钱氏、吴越国王的妻子孙氏以及南唐国王李氏成为百家姓前四位。《百家姓》是中国流行时间最长、流传范围最广的一种蒙学教材。它的成书和普及要早于《三字经》。',
        ],
        questions: [
          {
            number: 87,
            prompt: '《百家姓》的主要内容是什么？',
            options: {
              A: '中国人的姓氏',
              B: '中国的姓氏知识',
              C: '中国人姓名的由来',
              D: '一百个中国人的姓氏',
            },
            answer: 'A',
            explanationVi: 'Bách gia tính là cuốn sách tập hợp các họ của người Trung Quốc.',
          },
          {
            number: 88,
            prompt: '增补后的《百家姓》一共有多少个姓氏？',
            options: {
              A: '411',
              B: '444',
              C: '504',
              D: '60',
            },
            answer: 'C',
            explanationVi: 'Sau bổ sung có 444 họ đơn và 60 họ kép, tổng là 504.',
          },
          {
            number: 89,
            prompt: '《百家姓》的次序是按照什么排列的？',
            options: {
              A: '姓氏笔画顺序',
              B: '各姓氏人数的多少',
              C: '读起来顺口',
              D: '古代帝王的姓氏顺序',
            },
            answer: 'C',
            explanationVi: 'Thứ tự ưu tiên đọc thuận miệng để dễ học và dễ nhớ.',
          },
          {
            number: 90,
            prompt: '下列哪本书不是中国古代幼儿的启蒙读物？',
            options: {
              A: '《百家姓》',
              B: '《千字文》',
              C: '《红楼梦》',
              D: '《三字经》',
            },
            answer: 'C',
            explanationVi:
              'Bộ ba sách vỡ lòng gồm Bách gia tính, Tam tự kinh và Thiên tự văn, không có Hồng lâu mộng.',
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
        words: ['他', '原谅', '一次又一次', '请求', '地'],
        acceptedAnswers: ['他一次又一次地请求原谅。'],
        explanationVi:
          '“一次又一次地” làm trạng ngữ chỉ sự lặp lại của hành động “请求”. “原谅” diễn tả điều được cầu xin.',
      },
      {
        number: 92,
        words: ['真实的', '把', '想法', '希望', '说出来', '能', '你'],
        acceptedAnswers: ['希望你能把真实的想法说出来。'],
        explanationVi:
          '“希望” dẫn điều mong muốn. Đặt “能” trước câu chữ “把”, rồi đến đối tượng “真实的想法” và hành động “说出来”.',
      },
      {
        number: 93,
        words: ['热情地', '我们', '欢迎', '客人的', '每一位', '光临'],
        acceptedAnswers: ['我们热情地欢迎每一位客人的光临。'],
        explanationVi:
          'Đặt trạng ngữ “热情地” trước “欢迎”. Tân ngữ “每一位客人的光临” chỉ sự hiện diện của từng vị khách.',
      },
      {
        number: 94,
        words: ['进步', '更快', '科学的', '使', '经济', '发展得'],
        acceptedAnswers: ['科学的进步使经济发展得更快。'],
        explanationVi:
          '“科学的进步” làm chủ ngữ của “使”. Sau “经济” là “发展得更快”, với “得” dẫn mức độ phát triển.',
      },
      {
        number: 95,
        words: ['有很多', '对', '感兴趣', '外国人', '京剧', '的'],
        acceptedAnswers: ['对京剧感兴趣的外国人有很多。'],
        explanationVi:
          '“对京剧感兴趣” diễn tả hứng thú với Kinh kịch. “的” biến cả cụm thành định ngữ hoặc cụm chỉ những người có sở thích ấy.',
      },
      {
        number: 96,
        words: ['考上了', '她', '自己的', '凭', '努力', '北京大学'],
        acceptedAnswers: ['她凭自己的努力考上了北京大学。'],
        explanationVi:
          '“凭自己的努力” nêu điều giúp đạt kết quả. Sau đó là “考上了” và tên trường đã thi đỗ.',
      },
      {
        number: 97,
        words: ['事故', '发生了', '一起', '高速公路上', '严重的'],
        acceptedAnswers: ['高速公路上发生了一起严重的事故。'],
        explanationVi:
          'Câu tồn hiện bắt đầu bằng địa điểm “高速公路上”. Sau “发生了” dùng lượng từ “起” cho tai nạn và đặt “严重的” trước “事故”.',
      },
      {
        number: 98,
        words: ['她', '忙于', '一直', '工作'],
        acceptedAnswers: ['她一直忙于工作。'],
        explanationVi:
          '“一直” chỉ trạng thái kéo dài và đặt trước “忙于”. Sau “于” là công việc khiến cô ấy bận rộn.',
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用），写一篇80字左右的短文。',
      keywords: ['季度', '早晚', '人员', '应聘', '信心'],
      sampleEssay:
        '一家公司这个季度人员不够，所以需要招聘一些兼职人员。招聘广告刚一登出，我就准备去应聘。虽然我没有信心被公司录用，但我相信，只要我努力，早晚会找到适合自己的工作。',
      sampleTranslationVi:
        'Quý này một công ty đang thiếu người nên cần tuyển thêm nhân viên bán thời gian. Quảng cáo tuyển dụng vừa đăng, tôi đã chuẩn bị đi ứng tuyển. Dù không tự tin mình sẽ được công ty nhận, tôi tin rằng chỉ cần cố gắng thì sớm muộn cũng tìm được việc phù hợp.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇80字左右的短文。',
      imageUrl: '/hsk5/hsk5-m09-q100.webp',
      imageAlt: 'Một người mặc đồ tập đang tập Thái Cực Quyền dưới tán cây trong công viên.',
      sceneHintVi:
        'Hãy tả khung cảnh công viên buổi sáng, động tác của người trong ảnh và điều họ yêu thích ở việc tập luyện.',
      sampleEssay:
        '现在，越来越多的人认识到了健康的重要性，因此很多人早上起得很早，到公园里打太极拳、散步、跳舞，做各种健身运动。健康是生活的基础，只有保证健康，才能做好每一件事。',
      sampleTranslationVi:
        'Ngày nay, ngày càng nhiều người nhận ra tầm quan trọng của sức khỏe. Vì thế, nhiều người dậy thật sớm, tới công viên tập Thái Cực Quyền, đi bộ, khiêu vũ và tham gia đủ hình thức rèn luyện. Sức khỏe là nền tảng của cuộc sống. Chỉ khi bảo đảm sức khỏe, ta mới có thể làm tốt mọi việc.',
    },
  },
};
