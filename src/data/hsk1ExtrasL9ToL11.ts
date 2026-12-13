import { picture } from './hsk1Art';
import type { Hsk1LessonTextbookExtras } from './hsk1ExtrasTypes';

export const HSK1_EXTRAS_L9_TO_L11: Record<number, Hsk1LessonTextbookExtras> = {
  // =========================================================================
  // LESSON 9: 我明天上午在学校学习 (pp. 061 – 069)
  // =========================================================================
  9: {
    lessonNumber: 9,
    warmUp: {
      pageNumber: 61,
      instructionZh: '给下面的词语选择对应的图片。',
      instructionEn: 'Match the words/phrases with the pictures.',
      instructionVi: 'Chọn hình ảnh tương ứng với các từ ngữ dưới đây.',
      images: [
        {
          id: 'l9-wu-img-1',
          label: 'Hình 1',
          crop: picture(61, 'words08', 1, 'Ba em nhỏ đang chơi xếp hình trên thảm trong phòng'),
          correctWordId: 'l9-wu-w-d',
        },
        {
          id: 'l9-wu-img-2',
          label: 'Hình 2',
          crop: picture(61, 'words08', 2, 'Chàng trai đang ngồi học bài tại bàn có sách vở và máy tính xách tay'),
          correctWordId: 'l9-wu-w-c',
        },
        {
          id: 'l9-wu-img-3',
          label: 'Hình 3',
          crop: picture(61, 'words08', 3, 'Chú chó con lông trắng đen đang chạy nhảy'),
          correctWordId: 'l9-wu-w-a',
        },
        {
          id: 'l9-wu-img-4',
          label: 'Hình 4',
          crop: picture(61, 'words08', 4, 'Chiếc ti vi màn hình phẳng đặt giữa hai đèn bàn'),
          correctWordId: 'l9-wu-w-b',
        },
        {
          id: 'l9-wu-img-5',
          label: 'Hình 5',
          crop: picture(61, 'words08', 5, 'Chồng sách đặt trên bàn trước giá sách'),
          correctWordId: 'l9-wu-w-f',
        },
        {
          id: 'l9-wu-img-6',
          label: 'Hình 6',
          crop: picture(61, 'words01', 12, 'Một chiếc ghế gỗ đơn giản'),
          correctWordId: 'l9-wu-w-e',
        },
      ],
      words: [
        {
          id: 'l9-wu-w-a',
          keyLabel: 'A',
          hanzi: '小狗',
          pinyin: 'xiǎo gǒu',
          meaningVi: 'chó con / chú cún nhỏ',
        },
        {
          id: 'l9-wu-w-b',
          keyLabel: 'B',
          hanzi: '电视',
          pinyin: 'diànshì',
          meaningVi: 'ti vi',
        },
        {
          id: 'l9-wu-w-c',
          keyLabel: 'C',
          hanzi: '学习',
          pinyin: 'xuéxí',
          meaningVi: 'học tập',
        },
        {
          id: 'l9-wu-w-d',
          keyLabel: 'D',
          hanzi: '玩',
          pinyin: 'wán',
          meaningVi: 'chơi',
        },
        {
          id: 'l9-wu-w-e',
          keyLabel: 'E',
          hanzi: '椅子',
          pinyin: 'yǐzi',
          meaningVi: 'cái ghế',
        },
        {
          id: 'l9-wu-w-f',
          keyLabel: 'F',
          hanzi: '书',
          pinyin: 'shū',
          meaningVi: 'sách',
        },
      ],
    },

    listeningChecks: [
      {
        textNumber: 2,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe đoạn hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '9-3',
        questions: [
          {
            id: 'l9-t2-lc-1',
            promptZh: '（1）椅子上有（ ）。',
            promptPinyin: 'Yǐzi shang yǒu ( ).',
            promptVi: 'Trên ghế có ( ).',
            options: [
              { key: 'A', textZh: '一本书', textPinyin: 'yì běn shū', textVi: 'một quyển sách' },
              { key: 'B', textZh: '一只猫', textPinyin: 'yì zhī māo', textVi: 'một con mèo' },
              { key: 'C', textZh: '一个手机', textPinyin: 'yí gè shǒujī', textVi: 'một chiếc điện thoại' },
            ],
            correctKey: 'A',
            explanationVi:
              'Trong Bài khóa 2, Bạch Gia Nguyệt nói: “椅子上有一本中文书，那是谁的书？” (Trên ghế có một quyển sách tiếng Trung, đó là sách của ai vậy?).',
          },
          {
            id: 'l9-t2-lc-2',
            promptZh: '（2）这是陈天中的（ ）中文书。',
            promptPinyin: 'Zhè shì Chén Tiānzhōng de ( ) Zhōngwén shū.',
            promptVi: 'Đây là quyển sách tiếng Trung ( ) của Trần Thiên Trung.',
            options: [
              { key: 'A', textZh: '第一本', textPinyin: 'dì-yī běn', textVi: 'quyển thứ nhất' },
              { key: 'B', textZh: '第二本', textPinyin: 'dì-èr běn', textVi: 'quyển thứ hai' },
              { key: 'C', textZh: '第三本', textPinyin: 'dì-sān běn', textVi: 'quyển thứ ba' },
            ],
            correctKey: 'B',
            explanationVi:
              'Trần Thiên Trung trả lời: “是我的书，谢谢。这是我的第二本中文书。” (Là sách của tôi, cảm ơn. Đây là quyển sách tiếng Trung thứ hai của tôi).',
          },
        ],
      },
      {
        textNumber: 3,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe đoạn hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '9-5',
        questions: [
          {
            id: 'l9-t3-lc-1',
            promptZh: '（1）杨同乐唱歌（ ）。',
            promptPinyin: 'Yáng Tónglè chàng gē ( ).',
            promptVi: 'Dương Đồng Lạc hát ( ).',
            options: [
              { key: 'A', textZh: '不太好', textPinyin: 'bú tài hǎo', textVi: 'không hay lắm' },
              { key: 'B', textZh: '不好听', textPinyin: 'bù hǎotīng', textVi: 'không hay / khó nghe' },
              { key: 'C', textZh: '很好听', textPinyin: 'hěn hǎotīng', textVi: 'rất hay' },
            ],
            correctKey: 'C',
            explanationVi:
              'Trong Bài khóa 3, Vương Nhất Tuyết khen Dương Đồng Lạc: “你唱歌很好听。” (Bạn hát rất hay).',
          },
          {
            id: 'l9-t3-lc-2',
            promptZh: '（2）王一雪家有一只（ ）。',
            promptPinyin: 'Wáng Yīxuě jiā yǒu yì zhī ( ).',
            promptVi: 'Nhà Vương Nhất Tuyết có một con ( ).',
            options: [
              { key: 'A', textZh: '小猫', textPinyin: 'xiǎo māo', textVi: 'mèo con' },
              { key: 'B', textZh: '小狗', textPinyin: 'xiǎo gǒu', textVi: 'chó con' },
              { key: 'C', textZh: '大狗', textPinyin: 'dà gǒu', textVi: 'chó to' },
            ],
            correctKey: 'B',
            explanationVi:
              'Vương Nhất Tuyết nói cuối tuần ở nhà chơi với các con và chó con (“和孩子们、小狗玩”), Dương Đồng Lạc cũng đáp “我也有一只小狗” (Tôi cũng có một con chó con).',
          },
        ],
      },
    ],

    grammarPractices: [
      {
        textNumber: 1,
        grammarNumberLabel: '2',
        instructionZh: '完成对话。',
        instructionVi: 'Hoàn thành đoạn hội thoại (chú ý trật tự Thời gian đứng trước Nơi chốn).',
        items: [
          {
            id: 'l9-gp2-p1',
            promptZh: '（1）A：你们今天下午两点（ ）上课？\nB：在学校。',
            promptPinyin: 'A: Nǐmen jīntiān xiàwǔ liǎng diǎn ( ) shàngkè?  B: Zài xuéxiào.',
            promptVi: 'A: Hai giờ chiều hôm nay các bạn học ( )?  B: Ở trường.',
            acceptedAnswers: ['在哪儿', '在哪里', '在什么地方'],
            sampleAnswerZh: '在哪儿',
            sampleAnswerPinyin: 'zài nǎr',
            sampleAnswerVi: 'ở đâu (đặt sau từ chỉ thời gian “今天下午两点”)',
          },
          {
            id: 'l9-gp2-p2',
            promptZh: '（2）A：你们（ ）在超市买什么呢？\nB：买菜呢。',
            promptPinyin: 'A: Nǐmen ( ) zài chāoshì mǎi shénme ne?  B: Mǎi cài ne.',
            promptVi: 'A: Các bạn ( ) đang mua gì ở siêu thị thế?  B: Đang mua rau.',
            acceptedAnswers: ['现在', '今天', '上午', '下午', '晚上', '今天上午', '今天下午'],
            sampleAnswerZh: '现在',
            sampleAnswerPinyin: 'xiànzài',
            sampleAnswerVi: 'bây giờ (từ chỉ thời gian đứng trước cụm chỉ nơi chốn “在超市”)',
          },
        ],
      },
    ],

    comprehensiveExercises: {
      pageNumber: '067',
      wordBank: {
        instructionZh: '选词填空。',
        instructionVi: 'Chọn từ/cụm từ thích hợp điền vào chỗ trống.',
        bank: [
          { key: 'A', hanzi: '是', pinyin: 'shì', meaningVi: 'là' },
          { key: 'B', hanzi: '好听', pinyin: 'hǎotīng', meaningVi: 'hay, êm tai' },
          { key: 'C', hanzi: '在学校', pinyin: 'zài xuéxiào', meaningVi: 'ở trường học' },
          { key: 'D', hanzi: '今天上午', pinyin: 'jīntiān shàngwǔ', meaningVi: 'sáng hôm nay' },
          { key: 'E', hanzi: '椅子', pinyin: 'yǐzi', meaningVi: 'cái ghế' },
        ],
        items: [
          {
            id: 'l9-wb-1',
            promptZh: '（1）____上有一只小猫，房间外____一只小狗。',
            promptVi: 'Trên ____ có một con mèo con, ngoài phòng ____ một con chó con.',
            correctKeys: ['E', 'A'],
            explanationVi:
              'Chỗ trống thứ nhất đứng trước phương vị từ “上” cần danh từ chỉ đồ vật → E (椅子: cái ghế). Chỗ trống thứ hai dùng câu tồn tại “Nơi chốn + 是 + Người/Vật” → A (是: là).',
          },
          {
            id: 'l9-wb-2',
            promptZh: '（2）她____在家里学习。',
            promptVi: 'Cô ấy ____ học tập ở nhà.',
            correctKeys: ['D'],
            explanationVi:
              'Khi từ chỉ thời gian và nơi chốn cùng làm trạng ngữ, thời gian đứng trước nơi chốn (“在家里”) → D (今天上午: sáng hôm nay).',
          },
          {
            id: 'l9-wb-3',
            promptZh: '（3）王一雪：你唱歌很____。\n杨同乐：谢谢！',
            promptVi: 'Vương Nhất Tuyết: Bạn hát rất ____.\nDương Đồng Lạc: Cảm ơn!',
            correctKeys: ['B'],
            explanationVi: 'Khen ai đó hát hay dùng tính từ B (好听: hay, êm tai).',
          },
          {
            id: 'l9-wb-4',
            promptZh: '（4）陈天中：你下午去哪儿？\n安妮：我下午还____上课。',
            promptVi: 'Trần Thiên Trung: Buổi chiều cậu đi đâu?\nAn Nhi: Buổi chiều mình vẫn lên lớp ____.',
            correctKeys: ['C'],
            explanationVi:
              'Đứng sau trạng ngữ thời gian “下午” và trước động từ “上课” cần cụm từ chỉ nơi chốn → C (在学校: ở trường học).',
          },
        ],
      },
      pictureComplete: {
        instructionZh: '用本课新学的词语和语言点描述图片。',
        instructionVi: 'Dùng từ ngữ và điểm ngữ pháp mới học trong bài này để miêu tả hình ảnh.',
        items: [
          {
            id: 'l9-pc-1',
            crop: picture(67, 'words08', 6, 'Một quyển sách đang mở đặt trên bàn gỗ cùng tách trà và bình nước'),
            templateZh: '桌子上____。',
            templateVi: 'Trên bàn ____.',
            hintWords: ['有', '是', '一本书'],
            blankAcceptedAnswers: [['有一本书', '是一本书', '有书', '有一本中文书', '有书和杯子']],
            sampleFullZh: '桌子上有一本书。',
            sampleFullPinyin: 'Zhuōzi shang yǒu yì běn shū.',
            sampleFullVi: 'Trên bàn có một quyển sách.',
          },
          {
            id: 'l9-pc-2',
            crop: picture(67, 'words08', 7, 'Ba em nhỏ đang ngồi ở nhà xem ti vi vào ban ngày'),
            templateZh: '孩子们____在家里____。',
            templateVi: 'Bọn trẻ ____ ở nhà ____.',
            hintWords: ['白天', '下午', '晚上', '看电视'],
            blankAcceptedAnswers: [
              ['白天', '上午', '下午', '晚上', '今天', '今天下午', '今天晚上', '星期六'],
              ['看电视'],
            ],
            sampleFullZh: '孩子们白天在家里看电视。',
            sampleFullPinyin: 'Háizimen báitiān zài jiā li kàn diànshì.',
            sampleFullVi: 'Ban ngày bọn trẻ xem ti vi ở nhà.',
          },
          {
            id: 'l9-pc-3',
            crop: picture(67, 'words08', 8, 'Hai chú chó con ngồi cạnh nhau'),
            templateZh: '____一只小狗是我的，____二只小狗是她的。',
            templateVi: 'Chú chó nhỏ thứ ____ (1) là của tôi, chú chó nhỏ thứ ____ (2) là của cô ấy.',
            hintWords: ['第'],
            blankAcceptedAnswers: [['第'], ['第']],
            sampleFullZh: '第一只小狗是我的，第二只小狗是她的。',
            sampleFullPinyin: 'Dì-yī zhī xiǎo gǒu shì wǒ de, dì-èr zhī xiǎo gǒu shì tā de.',
            sampleFullVi: 'Chú chó nhỏ thứ nhất là của tôi, chú chó nhỏ thứ hai là của cô ấy.',
          },
          {
            id: 'l9-pc-4',
            crop: picture(67, 'words08', 9, 'Một chàng trai đang chọn mua đồ trong cửa hàng nhỏ bên ngoài trường học'),
            templateZh: '学校外边是一家小店，____。',
            templateVi: 'Bên ngoài trường học là một cửa tiệm nhỏ, ____.',
            hintWords: ['他', '下午', '在小店买东西'],
            blankAcceptedAnswers: [
              [
                '他下午在小店买东西',
                '他上午在小店买东西',
                '他白天在小店买东西',
                '他晚上在小店买东西',
                '他在小店买东西',
                '他去那个小店买东西',
                '我下午在小店买东西',
                '我在小店买东西',
              ],
            ],
            sampleFullZh: '学校外边是一家小店，他下午在小店买东西。',
            sampleFullPinyin: 'Xuéxiào wàibian shì yì jiā xiǎodiàn, tā xiàwǔ zài xiǎodiàn mǎi dōngxi.',
            sampleFullVi: 'Bên ngoài trường học là một cửa tiệm nhỏ, buổi chiều anh ấy mua đồ ở cửa tiệm đó.',
          },
        ],
      },
    },

    classroomActivity: {
      pageNumber: 68,
      modeZh: '角色扮演',
      modeEn: 'Role-Play',
      modeVi: 'Đóng vai (Role-Play)',
      instructionZh: '两人一组，一个人扮演白家月，另一个人扮演陈天中，仿照本课三篇课文的内容对话。',
      instructionEn:
        'Work in pairs. One student plays Bai Jiayue, and the other plays Chen Tianzhong. Refer to the three texts in this lesson and create a dialogue.',
      instructionVi:
        'Làm việc theo cặp: một người đóng vai Bạch Gia Nguyệt, người kia đóng vai Trần Thiên Trung, mô phỏng nội dung ba bài khóa trong bài này để tạo đoạn hội thoại.',
      exampleLines: [
        {
          speaker: '白家月',
          zh: '陈天中，明天星期六，你做什么？',
          pinyin: 'Chén Tiānzhōng, míngtiān Xīngqīliù, nǐ zuò shénme?',
          vi: 'Trần Thiên Trung, ngày mai là thứ Bảy, cậu làm gì thế?',
        },
        {
          speaker: '陈天中',
          zh: '我上午在学校学习，下午在家里读书。你呢？',
          pinyin: 'Wǒ shàngwǔ zài xuéxiào xuéxí, xiàwǔ zài jiā li dúshū. Nǐ ne?',
          vi: 'Buổi sáng mình học ở trường, buổi chiều mình đọc sách ở nhà. Còn cậu?',
        },
        {
          speaker: '白家月',
          zh: '学校前边有一家电影院，我们晚上去那个电影院看电影吧！',
          pinyin: 'Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn, wǒmen wǎnshang qù nàge diànyǐngyuàn kàn diànyǐng ba!',
          vi: 'Phía trước trường có một rạp chiếu phim, tối mai chúng ta đến rạp đó xem phim nhé!',
        },
        {
          speaker: '陈天中',
          zh: '好！我们七点在电影院外边见。',
          pinyin: 'Hǎo! Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn.',
          vi: 'Được! Chúng ta gặp nhau lúc 7 giờ ở bên ngoài rạp chiếu phim nhé.',
        },
      ],
      prompts: [
        {
          zh: '学校前边 / 外边有什么？',
          pinyin: 'Xuéxiào qiánbian / wàibian yǒu shénme?',
          vi: 'Phía trước / bên ngoài trường học có gì? (dùng câu tồn tại 有 / 是)',
        },
        {
          zh: '你明天上午 / 下午 / 晚上在哪儿做什么？',
          pinyin: 'Nǐ míngtiān shàngwǔ / xiàwǔ / wǎnshang zài nǎr zuò shénme?',
          vi: 'Sáng / chiều / tối mai bạn làm gì ở đâu? (thời gian đứng trước nơi chốn)',
        },
        {
          zh: '这是你的第几本中文书？',
          pinyin: 'Zhè shì nǐ de dì-jǐ běn Zhōngwén shū?',
          vi: 'Đây là quyển sách tiếng Trung thứ mấy của bạn? (dùng số thứ tự 第)',
        },
      ],
    },

    learningSummary: {
      pageRange: '068 – 069',
      lessonRangeZh: '7~9课我的学习情况',
      lessonRangeVi: 'Tổng kết tình hình học tập Bài 7 – Bài 9',
      checklist: [
        {
          id: 'l9-ls-1',
          titleZh: '时间的表达（2）',
          titleEn: 'The expression of time (2)',
          titleVi: 'Cách biểu đạt thời gian (2)',
          exampleZh: '上午十点',
          examplePinyin: 'shàngwǔ shí diǎn',
          exampleVi: '10 giờ sáng',
        },
        {
          id: 'l9-ls-2',
          titleZh: '方位词',
          titleEn: 'Positional words',
          titleVi: 'Phương vị từ (từ chỉ phương hướng, vị trí)',
          exampleZh: '在桌子上',
          examplePinyin: 'zài zhuōzi shang',
          exampleVi: 'ở trên bàn',
        },
        {
          id: 'l9-ls-3',
          titleZh: '语气助词“吧”（1）',
          titleEn: 'The modal particle “吧” (1)',
          titleVi: 'Trợ từ ngữ khí “吧” (1) — biểu thị đề nghị, rủ rê',
          exampleZh: '我们上课吧。',
          examplePinyin: 'Wǒmen shàngkè ba.',
          exampleVi: 'Chúng ta vào học thôi.',
        },
        {
          id: 'l9-ls-4',
          titleZh: '副词、时间词语作状语的位置',
          titleEn: 'The position of adverbs and time expressions as adverbials',
          titleVi: 'Vị trí của phó từ và từ chỉ thời gian làm trạng ngữ',
          exampleZh: '我下午不去学校。',
          examplePinyin: 'Wǒ xiàwǔ bú qù xuéxiào.',
          exampleVi: 'Chiều nay tôi không đến trường.',
        },
        {
          id: 'l9-ls-5',
          titleZh: '语气助词“呢”（2）',
          titleEn: 'The modal particle “呢” (2)',
          titleVi: 'Trợ từ ngữ khí “呢” (2) — nhấn mạnh sự thật, tình huống',
          exampleZh: '我下午还有课呢。',
          examplePinyin: 'Wǒ xiàwǔ hái yǒu kè ne.',
          exampleVi: 'Buổi chiều tôi vẫn còn tiết học đấy.',
        },
        {
          id: 'l9-ls-6',
          titleZh: '介词“在”',
          titleEn: 'The preposition “在”',
          titleVi: 'Giới từ “在” (ở, tại)',
          exampleZh: '我在学校学习。',
          examplePinyin: 'Wǒ zài xuéxiào xuéxí.',
          exampleVi: 'Tôi học tập ở trường.',
        },
        {
          id: 'l9-ls-7',
          titleZh: '能愿动词“能”',
          titleEn: 'The modal verb “能”',
          titleVi: 'Động từ năng nguyện “能” (có thể)',
          exampleZh: '我能去。',
          examplePinyin: 'Wǒ néng qù.',
          exampleVi: 'Tôi có thể đi.',
        },
        {
          id: 'l9-ls-8',
          titleZh: '存现句（1）',
          titleEn: 'Existential sentences (1)',
          titleVi: 'Câu tồn tại (1) với “有 / 是”',
          exampleZh: '桌子上有/是一本书。',
          examplePinyin: 'Zhuōzi shang yǒu / shì yì běn shū.',
          exampleVi: 'Trên bàn có / là một quyển sách.',
        },
        {
          id: 'l9-ls-9',
          titleZh: '时间词语和处所词语同时作状语的顺序',
          titleEn: 'The sequence of time and location expressions when used as adverbials simultaneously',
          titleVi: 'Trật tự từ chỉ thời gian và nơi chốn khi cùng làm trạng ngữ',
          exampleZh: '我们上午十点在书店见吧。',
          examplePinyin: 'Wǒmen shàngwǔ shí diǎn zài shūdiàn jiàn ba.',
          exampleVi: 'Chúng ta gặp nhau lúc 10 giờ sáng ở hiệu sách nhé.',
        },
        {
          id: 'l9-ls-10',
          titleZh: '表示序数的“第”',
          titleEn: '“第” indicating ordinal numbers',
          titleVi: 'Tiền tố “第” biểu thị số thứ tự',
          exampleZh: '第一，第一个，第一个学生',
          examplePinyin: 'dì-yī, dì-yī gè, dì-yī gè xuésheng',
          exampleVi: 'thứ nhất, cái thứ nhất, học sinh thứ nhất',
        },
      ],
    },
  },

  // =========================================================================
  // LESSON 10: 这儿的苹果真便宜！ (pp. 070 – 077)
  // =========================================================================
  10: {
    lessonNumber: 10,
    warmUp: {
      pageNumber: 70,
      instructionZh: '给下面的词语选择对应的图片。',
      instructionEn: 'Match the words with the pictures.',
      instructionVi: 'Chọn hình ảnh tương ứng với các từ ngữ dưới đây.',
      images: [
        {
          id: 'l10-wu-img-1',
          label: 'Hình 1',
          crop: picture(70, 'words09', 3, 'Những quả táo đỏ tươi trên mặt bàn gỗ'),
          correctWordId: 'l10-wu-w-c',
        },
        {
          id: 'l10-wu-img-2',
          label: 'Hình 2',
          crop: picture(70, 'words09', 4, 'Nhiều bộ quần áo gấp gọn gàng bày trên giường'),
          correctWordId: 'l10-wu-w-a',
        },
        {
          id: 'l10-wu-img-3',
          label: 'Hình 3',
          crop: picture(70, 'words09', 5, 'Một chiếc cốc sứ màu trắng đặt trên bàn'),
          correctWordId: 'l10-wu-w-e',
        },
        {
          id: 'l10-wu-img-4',
          label: 'Hình 4',
          crop: picture(70, 'words09', 6, 'Người thanh niên giúp người lớn tuổi mặc và chỉnh cổ áo sơ mi'),
          correctWordId: 'l10-wu-w-d',
        },
        {
          id: 'l10-wu-img-5',
          label: 'Hình 5',
          crop: picture(70, 'words09', 7, 'Không gian trưng bày hàng hóa bên trong một cửa hàng'),
          correctWordId: 'l10-wu-w-f',
        },
        {
          id: 'l10-wu-img-6',
          label: 'Hình 6',
          crop: picture(70, 'words09', 8, 'Biển giảm giá 50% tại quầy hàng trong cửa hàng'),
          correctWordId: 'l10-wu-w-b',
        },
      ],
      words: [
        {
          id: 'l10-wu-w-a',
          keyLabel: 'A',
          hanzi: '衣服',
          pinyin: 'yīfu',
          meaningVi: 'quần áo',
        },
        {
          id: 'l10-wu-w-b',
          keyLabel: 'B',
          hanzi: '便宜',
          pinyin: 'piányi',
          meaningVi: 'rẻ',
        },
        {
          id: 'l10-wu-w-c',
          keyLabel: 'C',
          hanzi: '苹果',
          pinyin: 'píngguǒ',
          meaningVi: 'quả táo',
        },
        {
          id: 'l10-wu-w-d',
          keyLabel: 'D',
          hanzi: '穿',
          pinyin: 'chuān',
          meaningVi: 'mặc',
        },
        {
          id: 'l10-wu-w-e',
          keyLabel: 'E',
          hanzi: '杯子',
          pinyin: 'bēizi',
          meaningVi: 'cái cốc / ly',
        },
        {
          id: 'l10-wu-w-f',
          keyLabel: 'F',
          hanzi: '商店',
          pinyin: 'shāngdiàn',
          meaningVi: 'cửa hàng',
        },
      ],
    },

    listeningChecks: [
      {
        textNumber: 2,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe đoạn hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '10-3',
        questions: [
          {
            id: 'l10-t2-lc-1',
            promptZh: '（1）这儿的水果（ ）。',
            promptPinyin: 'Zhèr de shuǐguǒ ( ).',
            promptVi: 'Hoa quả ở đây ( ).',
            options: [
              { key: 'A', textZh: '很少', textPinyin: 'hěn shǎo', textVi: 'rất ít' },
              { key: 'B', textZh: '真不少', textPinyin: 'zhēn bù shǎo', textVi: 'nhiều thật (không hề ít)' },
              { key: 'C', textZh: '真不多', textPinyin: 'zhēn bù duō', textVi: 'thật không nhiều' },
            ],
            correctKey: 'B',
            explanationVi:
              'Trong Bài khóa 2, câu mở đầu Vương Nhất Tuyết nói: “这儿的水果真不少！” (Hoa quả ở đây nhiều thật đấy!).',
          },
          {
            id: 'l10-t2-lc-2',
            promptZh: '（2）苹果（ ）一斤。',
            promptPinyin: 'Píngguǒ ( ) yì jīn.',
            promptVi: 'Táo giá ( ) một cân (Trung Quốc).',
            options: [
              { key: 'A', textZh: '三块', textPinyin: 'sān kuài', textVi: '3 tệ' },
              { key: 'B', textZh: '三块五', textPinyin: 'sān kuài wǔ', textVi: '3 tệ 5 hào (3,5 tệ)' },
              { key: 'C', textZh: '七块二', textPinyin: 'qī kuài èr', textVi: '7 tệ 2 hào (7,2 tệ)' },
            ],
            correctKey: 'B',
            explanationVi:
              'Người bán hàng báo giá: “苹果三块五一斤。” (Táo 3 tệ rưỡi một cân). Còn “七块二” là tổng tiền của hai cân táo.',
          },
        ],
      },
      {
        textNumber: 3,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe đoạn hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '10-5',
        questions: [
          {
            id: 'l10-t3-lc-1',
            promptZh: '（1）这件衣服（ ）。',
            promptPinyin: 'Zhè jiàn yīfu ( ).',
            promptVi: 'Chiếc áo này ( ).',
            options: [
              { key: 'A', textZh: '二十元', textPinyin: 'èrshí yuán', textVi: '20 tệ' },
              { key: 'B', textZh: '一百元', textPinyin: 'yìbǎi yuán', textVi: '100 tệ' },
              { key: 'C', textZh: '一百一十元', textPinyin: 'yìbǎi yīshí yuán', textVi: '110 tệ' },
            ],
            correctKey: 'B',
            explanationVi:
              'Trong Bài khóa 3, Vương Nhất Tuyết hỏi Lưu Minh: “这件一百元，怎么样？” (Chiếc này một trăm tệ, anh thấy thế nào?).',
          },
          {
            id: 'l10-t3-lc-2',
            promptZh: '（2）这件衣服（ ）。',
            promptPinyin: 'Zhè jiàn yīfu ( ).',
            promptVi: 'Chiếc áo này ( ).',
            options: [
              { key: 'A', textZh: '太贵', textPinyin: 'tài guì', textVi: 'đắt quá' },
              { key: 'B', textZh: '很贵', textPinyin: 'hěn guì', textVi: 'rất đắt' },
              { key: 'C', textZh: '不贵', textPinyin: 'bú guì', textVi: 'không đắt' },
            ],
            correctKey: 'C',
            explanationVi:
              'Lưu Minh nhận xét: “好看，也不贵。” (Đẹp đấy, cũng không đắt).',
          },
        ],
      },
    ],

    comprehensiveExercises: {
      pageNumber: '076 – 077',
      wordBank: {
        instructionZh: '选词填空。',
        instructionVi: 'Chọn từ/cụm từ thích hợp điền vào chỗ trống.',
        bank: [
          { key: 'A', hanzi: '杯子', pinyin: 'bēizi', meaningVi: 'cái cốc / ly' },
          { key: 'B', hanzi: '怎么样', pinyin: 'zěnmeyàng', meaningVi: 'thế nào' },
          { key: 'C', hanzi: '多少', pinyin: 'duōshao', meaningVi: 'bao nhiêu' },
          { key: 'D', hanzi: '这些', pinyin: 'zhèxiē', meaningVi: 'những ... này' },
          { key: 'E', hanzi: '块', pinyin: 'kuài', meaningVi: 'tệ / đồng (đơn vị tiền khẩu ngữ)' },
        ],
        items: [
          {
            id: 'l10-wb-1',
            promptZh: '（1）请问，这本书____钱？',
            promptVi: 'Xin hỏi, quyển sách này ____ tiền?',
            correctKeys: ['C'],
            explanationVi: 'Hỏi giá tiền dùng cấu trúc cố định “多少钱” → C (多少: bao nhiêu).',
          },
          {
            id: 'l10-wb-2',
            promptZh: '（2）这个____不便宜，六十五____钱一个。',
            promptVi: 'Cái ____ này không rẻ, sáu mươi lăm ____ một cái.',
            correctKeys: ['A', 'E'],
            explanationVi:
              'Chỗ trống thứ nhất sau “这个” cần danh từ dùng lượng từ “个” → A (杯子: cái cốc). Chỗ trống thứ hai sau số đếm “六十五” và trước “钱” là đơn vị tiền tệ → E (块: tệ).',
          },
          {
            id: 'l10-wb-3',
            promptZh: '（3）售货员：____苹果很好吃，你买一些吧。\n王一雪：好的，我买五个。',
            promptVi: 'Nhân viên bán hàng: ____ quả táo này rất ngon, chị mua một ít đi.\nVương Nhất Tuyết: Vâng, tôi mua năm quả.',
            correctKeys: ['D'],
            explanationVi:
              'Chỉ nhiều quả táo ở gần (vế sau có “买一些” và “买五个”) dùng đại từ chỉ định số nhiều → D (这些: những ... này).',
          },
          {
            id: 'l10-wb-4',
            promptZh: '（4）安妮：这件衣服____？\n白家月：很好看。',
            promptVi: 'An Nhi: Chiếc áo này ____?\nBạch Gia Nguyệt: Rất đẹp.',
            correctKeys: ['B'],
            explanationVi: 'Hỏi ý kiến, nhận xét về đồ vật dùng đại từ nghi vấn → B (怎么样: thế nào).',
          },
        ],
      },
      pictureComplete: {
        instructionZh: '用本课新学的词语和语言点描述图片。',
        instructionVi: 'Dùng từ ngữ và điểm ngữ pháp mới học trong bài này để miêu tả hình ảnh.',
        items: [
          {
            id: 'l10-pc-1',
            crop: picture(77, 'words09', 9, 'Rất nhiều quả táo đỏ tươi xếp đầy trong sạp hàng'),
            templateZh: '这儿的苹果____。',
            templateVi: 'Táo ở đây ____.',
            hintWords: ['真多', '真不少', '真便宜', '很好吃'],
            blankAcceptedAnswers: [['真多', '很多', '真不少', '不少', '真便宜', '很便宜', '很好吃', '真好吃', '真好看']],
            sampleFullZh: '这儿的苹果真多。',
            sampleFullPinyin: 'Zhèr de píngguǒ zhēn duō.',
            sampleFullVi: 'Táo ở đây nhiều thật.',
          },
          {
            id: 'l10-pc-2',
            crop: picture(77, 'words09', 10, 'Cảnh trong một bộ phim khoa học viễn tưởng có phi hành gia đi trên vùng núi đá'),
            templateZh: '这个电影____？',
            templateVi: 'Bộ phim này ____?',
            hintWords: ['怎么样'],
            blankAcceptedAnswers: [['怎么样', '好看吗']],
            sampleFullZh: '这个电影怎么样？',
            sampleFullPinyin: 'Zhège diànyǐng zěnmeyàng?',
            sampleFullVi: 'Bộ phim này thế nào?',
          },
          {
            id: 'l10-pc-3',
            crop: picture(77, 'words09', 11, 'Bốn chiếc cốc sứ nhiều màu sắc đặt cạnh nhau'),
            templateZh: '那些杯子____，非常____。',
            templateVi: 'Những chiếc cốc kia ____, vô cùng ____.',
            hintWords: ['不贵', '很便宜', '好看', '便宜'],
            blankAcceptedAnswers: [
              ['不贵', '很便宜', '真好看', '很好看', '不错'],
              ['好看', '便宜', '漂亮', '好'],
            ],
            sampleFullZh: '那些杯子不贵，非常好看。',
            sampleFullPinyin: 'Nàxiē bēizi bú guì, fēicháng hǎokàn.',
            sampleFullVi: 'Những chiếc cốc kia không đắt, vô cùng đẹp mắt.',
          },
          {
            id: 'l10-pc-4',
            crop: picture(77, 'words09', 12, 'Chiếc áo khoác màu hồng có gắn thẻ giá'),
            templateZh: '这件衣服____，一件____块。',
            templateVi: 'Chiếc áo này ____, một chiếc ____ tệ.',
            hintWords: ['不贵', '很好看', '很便宜', '一百', '八十', '五十'],
            blankAcceptedAnswers: [
              ['不贵', '很便宜', '真便宜', '很好看', '很贵', '太贵', '不便宜'],
              ['五十', '六十', '八十', '九十', '一百', '二百', '三百', '50', '80', '100'],
            ],
            sampleFullZh: '这件衣服不贵，一件一百块。',
            sampleFullPinyin: 'Zhè jiàn yīfu bú guì, yí jiàn yìbǎi kuài.',
            sampleFullVi: 'Chiếc áo này không đắt, một chiếc 100 tệ.',
          },
        ],
      },
    },

    classroomActivity: {
      pageNumber: 77,
      modeZh: '角色扮演',
      modeEn: 'Role-Play',
      modeVi: 'Đóng vai (Role-Play)',
      instructionZh: '三人一组，一个人扮演售货员，两个人扮演顾客，仿照本课三篇课文的内容对话。',
      instructionEn:
        'Work in groups of three. One student plays the shop assistant and the other two play the customers. Refer to the three texts in this lesson and create a dialogue.',
      instructionVi:
        'Chia nhóm ba người: một người đóng vai nhân viên bán hàng, hai người đóng vai khách hàng, mô phỏng nội dung ba bài khóa trong bài này để tạo đoạn hội thoại mua sắm.',
      exampleLines: [
        {
          speaker: '顾客 A',
          zh: '请问，有杯子吗？',
          pinyin: 'Qǐngwèn, yǒu bēizi ma?',
          vi: 'Xin hỏi, ở đây có bán cốc không?',
        },
        {
          speaker: '售货员',
          zh: '有，杯子在这边。这些十块钱一个，那些十五块钱一个。',
          pinyin: 'Yǒu, bēizi zài zhèbiān. Zhèxiē shí kuài qián yí gè, nàxiē shíwǔ kuài qián yí gè.',
          vi: 'Có ạ, cốc ở bên này. Mấy cái này 10 tệ một cái, mấy cái kia 15 tệ một cái.',
        },
        {
          speaker: '顾客 A',
          zh: '这个十块钱，怎么样？',
          pinyin: 'Zhège shí kuài qián, zěnmeyàng?',
          vi: 'Cái này 10 tệ, bạn thấy thế nào?',
        },
        {
          speaker: '顾客 B',
          zh: '好看，也不贵！买两个吧。',
          pinyin: 'Hǎokàn, yě bú guì! Mǎi liǎng gè ba.',
          vi: 'Đẹp lắm, cũng không đắt! Mua hai cái nhé.',
        },
      ],
      prompts: [
        {
          zh: '请问，有……吗？多少钱一个 / 一斤 / 一件？',
          pinyin: 'Qǐngwèn, yǒu ... ma? Duōshao qián yí gè / yì jīn / yí jiàn?',
          vi: 'Xin hỏi có ... không? Bao nhiêu tiền một cái / một cân / một chiếc?',
        },
        {
          zh: '这儿的……真多 / 真便宜！',
          pinyin: 'Zhèr de ... zhēn duō / zhēn piányi!',
          vi: '... ở đây nhiều thật / rẻ thật! (câu vị ngữ tính từ)',
        },
        {
          zh: '这个 / 这件……怎么样？',
          pinyin: 'Zhège / Zhè jiàn ... zěnmeyàng?',
          vi: 'Cái này / chiếc này ... thế nào? (hỏi ý kiến bằng 怎么样)',
        },
      ],
    },
  },

  // =========================================================================
  // LESSON 11: 我读大学呢 (pp. 078 – 085)
  // =========================================================================
  11: {
    lessonNumber: 11,
    warmUp: {
      pageNumber: 78,
      instructionZh: '给下面的词语选择对应的图片。',
      instructionEn: 'Match the words with the pictures.',
      instructionVi: 'Chọn hình ảnh tương ứng với các từ ngữ dưới đây.',
      images: [
        {
          id: 'l11-wu-img-1',
          label: 'Hình 1',
          crop: picture(78, 'vocabulary', 19, 'Không gian bên trong một nhà hàng với nhiều bàn tròn và ghế ăn'),
          correctWordId: 'l11-wu-w-d',
        },
        {
          id: 'l11-wu-img-2',
          label: 'Hình 2',
          crop: picture(78, 'words07', 9, 'Nhóm sinh viên đại học đang ngồi thảo luận quanh bàn học'),
          correctWordId: 'l11-wu-w-f',
        },
        {
          id: 'l11-wu-img-3',
          label: 'Hình 3',
          crop: picture(78, 'words10', 7, 'Người phụ nữ đang cầm vô lăng lái xe ô tô'),
          correctWordId: 'l11-wu-w-a',
        },
        {
          id: 'l11-wu-img-4',
          label: 'Hình 4',
          crop: picture(78, 'words10', 8, 'Cô gái đang mở ba lô tìm đồ bên trong'),
          correctWordId: 'l11-wu-w-e',
        },
        {
          id: 'l11-wu-img-5',
          label: 'Hình 5',
          crop: picture(78, 'words10', 9, 'Người đàn ông đang hỏi thông tin nhân viên tại quầy lễ tân'),
          correctWordId: 'l11-wu-w-c',
        },
        {
          id: 'l11-wu-img-6',
          label: 'Hình 6',
          crop: picture(78, 'words10', 10, 'Người đang ngủ trên giường cạnh chiếc đồng hồ báo thức'),
          correctWordId: 'l11-wu-w-b',
        },
      ],
      words: [
        {
          id: 'l11-wu-w-a',
          keyLabel: 'A',
          hanzi: '开车',
          pinyin: 'kāichē',
          meaningVi: 'lái xe',
        },
        {
          id: 'l11-wu-w-b',
          keyLabel: 'B',
          hanzi: '睡觉',
          pinyin: 'shuìjiào',
          meaningVi: 'ngủ',
        },
        {
          id: 'l11-wu-w-c',
          keyLabel: 'C',
          hanzi: '问',
          pinyin: 'wèn',
          meaningVi: 'hỏi',
        },
        {
          id: 'l11-wu-w-d',
          keyLabel: 'D',
          hanzi: '饭店',
          pinyin: 'fàndiàn',
          meaningVi: 'nhà hàng / quán ăn',
        },
        {
          id: 'l11-wu-w-e',
          keyLabel: 'E',
          hanzi: '找',
          pinyin: 'zhǎo',
          meaningVi: 'tìm, tìm kiếm',
        },
        {
          id: 'l11-wu-w-f',
          keyLabel: 'F',
          hanzi: '大学生',
          pinyin: 'dàxuéshēng',
          meaningVi: 'sinh viên đại học',
        },
      ],
    },

    listeningChecks: [
      {
        textNumber: 2,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe đoạn hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '11-3',
        questions: [
          {
            id: 'l11-t2-lc-1',
            promptZh: '（1）李文（ ）读大学。',
            promptPinyin: 'Lǐ Wén ( ) dú dàxué.',
            promptVi: 'Lý Văn ( ) học đại học.',
            options: [
              { key: 'A', textZh: '不', textPinyin: 'bù', textVi: 'không' },
              { key: 'B', textZh: '没', textPinyin: 'méi', textVi: 'không / chưa' },
              { key: 'C', textZh: '在', textPinyin: 'zài', textVi: 'đang' },
            ],
            correctKey: 'C',
            explanationVi:
              'Trong Bài khóa 2, Vương Nhất Phi hỏi “你还在读大学吗？” và Lý Văn đáp “对，我读大学呢，还是大学生。” (Đúng vậy, mình vẫn đang học đại học).',
          },
          {
            id: 'l11-t2-lc-2',
            promptZh: '（2）李文很忙，有很多（ ）。',
            promptPinyin: 'Lǐ Wén hěn máng, yǒu hěn duō ( ).',
            promptVi: 'Lý Văn rất bận, có rất nhiều ( ).',
            options: [
              { key: 'A', textZh: '课', textPinyin: 'kè', textVi: 'tiết học / môn học' },
              { key: 'B', textZh: '书', textPinyin: 'shū', textVi: 'sách' },
              { key: 'C', textZh: '椅子', textPinyin: 'yǐzi', textVi: 'cái ghế' },
            ],
            correctKey: 'A',
            explanationVi:
              'Lý Văn nói: “非常忙，我学医，我们的课很多。” (Rất bận, mình học ngành y, tiết học của bọn mình rất nhiều).',
          },
        ],
      },
      {
        textNumber: 3,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe đoạn hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '11-5',
        questions: [
          {
            id: 'l11-t3-lc-1',
            promptZh: '（1）弟弟正在（ ）。',
            promptPinyin: 'Dìdi zhèngzài ( ).',
            promptVi: 'Em trai đang ( ).',
            options: [
              { key: 'A', textZh: '玩', textPinyin: 'wán', textVi: 'chơi' },
              { key: 'B', textZh: '起床', textPinyin: 'qǐchuáng', textVi: 'ngủ dậy' },
              { key: 'C', textZh: '睡觉', textPinyin: 'shuìjiào', textVi: 'ngủ' },
            ],
            correctKey: 'C',
            explanationVi:
              'Trong Bài khóa 3, Lưu Tiểu Tuyết nói với bố: “没起床呢，还在睡觉。” (Em chưa dậy đâu ạ, vẫn đang ngủ).',
          },
          {
            id: 'l11-t3-lc-2',
            promptZh: '（2）爸爸问姐姐，弟弟（ ）超市。',
            promptPinyin: 'Bàba wèn jiějie, dìdi ( ) chāoshì.',
            promptVi: 'Bố hỏi chị gái xem em trai ( ) siêu thị.',
            options: [
              { key: 'A', textZh: '在', textPinyin: 'zài', textVi: 'ở' },
              { key: 'B', textZh: '去', textPinyin: 'qù', textVi: 'đi' },
              { key: 'C', textZh: '去不去', textPinyin: 'qù bu qù', textVi: 'có đi hay không' },
            ],
            correctKey: 'C',
            explanationVi:
              'Bố (Lưu Minh) hỏi chị gái (Lưu Tiểu Tuyết): “他今天去不去那里？” — “去超市。” (Hôm nay em con có đi siêu thị không?).',
          },
        ],
      },
    ],

    comprehensiveExercises: {
      pageNumber: '084 – 085',
      wordBank: {
        instructionZh: '选词填空。',
        instructionVi: 'Chọn từ/cụm từ thích hợp điền vào chỗ trống.',
        bank: [
          { key: 'A', hanzi: '那里', pinyin: 'nàlǐ', meaningVi: 'ở đó, chỗ đó' },
          { key: 'B', hanzi: '睡觉', pinyin: 'shuìjiào', meaningVi: 'ngủ' },
          { key: 'C', hanzi: '去不去', pinyin: 'qù bu qù', meaningVi: 'có đi không' },
          { key: 'D', hanzi: '要', pinyin: 'yào', meaningVi: 'muốn, định' },
          { key: 'E', hanzi: '正在', pinyin: 'zhèngzài', meaningVi: 'đang' },
        ],
        items: [
          {
            id: 'l11-wb-1',
            promptZh: '（1）你____超市？',
            promptVi: 'Bạn ____ siêu thị?',
            correctKeys: ['C'],
            explanationVi:
              'Câu hỏi không dùng trợ từ “吗” ở cuối, dùng hình thức câu hỏi chính phản (Động từ + 不 + Động từ) → C (去不去: có đi không).',
          },
          {
            id: 'l11-wb-2',
            promptZh: '（2）她没在看电视，____学习呢。',
            promptVi: 'Cô ấy không đang xem ti vi, ____ học bài đấy.',
            correctKeys: ['E'],
            explanationVi:
              'Vế sau kết hợp với “呢” biểu thị hành động đang diễn ra → E (正在: đang).',
          },
          {
            id: 'l11-wb-3',
            promptZh: '（3）弟弟：姐姐，我们去____玩吧，好不好？\n姐姐：我不去，我____读书。',
            promptVi: 'Em trai: Chị ơi, chúng ta đến ____ chơi đi, được không?\nChị gái: Chị không đi đâu, chị ____ đọc sách.',
            correctKeys: ['A', 'D'],
            explanationVi:
              'Chỗ trống thứ nhất đứng sau động từ “去” cần đại từ chỉ nơi chốn → A (那里: chỗ đó). Chỗ trống thứ hai đứng trước động từ “读书” biểu thị ý muốn/dự định → D (要: muốn/định).',
          },
          {
            id: 'l11-wb-4',
            promptZh: '（4）妈妈：爸爸在做什么？\n孩子：他在____呢。',
            promptVi: 'Mẹ: Bố đang làm gì thế?\nCon: Bố đang ____ đấy.',
            correctKeys: ['B'],
            explanationVi:
              'Đứng giữa “在” và “呢” cần động từ chỉ hành động đang diễn ra → B (睡觉: ngủ).',
          },
        ],
      },
      pictureComplete: {
        instructionZh: '用本课新学的词语和语言点描述图片。',
        instructionVi: 'Dùng từ ngữ và điểm ngữ pháp mới học trong bài này để miêu tả hình ảnh.',
        items: [
          {
            id: 'l11-pc-1',
            crop: picture(85, 'words10', 11, 'Hai mẹ con đang chọn mua đồ trước kệ hàng trong siêu thị'),
            templateZh: '我们____。',
            templateVi: 'Chúng tôi ____.',
            hintWords: ['在超市买东西呢', '正在买东西呢', '在买东西'],
            blankAcceptedAnswers: [
              [
                '在超市买东西呢',
                '正在超市买东西呢',
                '在超市买东西',
                '正在买东西呢',
                '正在买东西',
                '在买东西呢',
                '在买东西',
                '买东西呢',
              ],
            ],
            sampleFullZh: '我们在超市买东西呢。',
            sampleFullPinyin: 'Wǒmen zài chāoshì mǎi dōngxi ne.',
            sampleFullVi: 'Chúng tôi đang mua đồ ở siêu thị.',
          },
          {
            id: 'l11-pc-2',
            crop: picture(85, 'words10', 12, 'Chiếc bàn gỗ trống trơn không có quyển sách nào'),
            templateZh: '桌子上____书？',
            templateVi: 'Trên bàn ____ sách?',
            hintWords: ['有没有'],
            blankAcceptedAnswers: [['有没有']],
            sampleFullZh: '桌子上有没有书？',
            sampleFullPinyin: 'Zhuōzi shang yǒu méiyǒu shū?',
            sampleFullVi: 'Trên bàn có sách không?',
          },
          {
            id: 'l11-pc-3',
            crop: picture(85, 'words05', 3, 'Cậu bé đang ngồi chăm chú viết bài học tại bàn'),
            templateZh: '弟弟____睡觉，在学习呢，他明天____。',
            templateVi: 'Em trai ____ ngủ, đang học bài đấy, ngày mai em ấy ____.',
            hintWords: ['没在', '没', '要去学校', '要上课'],
            blankAcceptedAnswers: [
              ['没在', '没', '没有', '没有在'],
              ['要去学校', '要上课', '要去上课', '要学习', '要上学', '要去考试'],
            ],
            sampleFullZh: '弟弟没在睡觉，在学习呢，他明天要去学校。',
            sampleFullPinyin: 'Dìdi méi zài shuìjiào, zài xuéxí ne, tā míngtiān yào qù xuéxiào.',
            sampleFullVi: 'Em trai không đang ngủ, đang học bài đấy, ngày mai em ấy định đến trường.',
          },
          {
            id: 'l11-pc-4',
            crop: picture(85, 'words10', 13, 'Người đang ngồi đọc sách bên chồng sách trên bàn'),
            templateZh: '她____看电视，____。',
            templateVi: 'Cô ấy ____ xem ti vi, ____.',
            hintWords: ['没在', '没', '正在读书呢', '在读书呢', '读书呢'],
            blankAcceptedAnswers: [
              ['没在', '没', '没有', '没有在'],
              ['正在读书呢', '在读书呢', '读书呢', '正在读书', '在读书', '正在看书呢', '在看书呢', '看书呢', '正在学习呢', '在学习呢'],
            ],
            sampleFullZh: '她没在看电视，正在读书呢。',
            sampleFullPinyin: 'Tā méi zài kàn diànshì, zhèngzài dúshū ne.',
            sampleFullVi: 'Cô ấy không đang xem ti vi, đang đọc sách đấy.',
          },
        ],
      },
    },

    classroomActivity: {
      pageNumber: 85,
      modeZh: '双人活动',
      modeEn: 'Pair Work',
      modeVi: 'Hoạt động theo cặp (Pair Work)',
      instructionZh: '两人一组，互相问答做不做某事。',
      instructionEn: 'Work in pairs and take turns asking and answering whether you are going to do something.',
      instructionVi: 'Làm việc theo cặp, lần lượt hỏi và trả lời xem đối phương có làm một việc gì đó hay không.',
      exampleLines: [
        {
          speaker: 'A',
          zh: '你去不去吃午饭？',
          pinyin: 'Nǐ qù bu qù chī wǔfàn?',
          vi: 'Cậu có đi ăn trưa không?',
        },
        {
          speaker: 'B',
          zh: '我不去。',
          pinyin: 'Wǒ bú qù.',
          vi: 'Mình không đi.',
        },
        {
          speaker: 'A',
          zh: '你在做什么？',
          pinyin: 'Nǐ zài zuò shénme?',
          vi: 'Cậu đang làm gì thế?',
        },
        {
          speaker: 'B',
          zh: '我在学中文呢。你学不学？',
          pinyin: 'Wǒ zài xué Zhōngwén ne. Nǐ xué bu xué?',
          vi: 'Mình đang học tiếng Trung. Cậu có học không?',
        },
      ],
      prompts: [
        {
          zh: '你去不去超市 / 书店 / 电影院？',
          pinyin: 'Nǐ qù bu qù chāoshì / shūdiàn / diànyǐngyuàn?',
          vi: 'Cậu có đi siêu thị / hiệu sách / rạp chiếu phim không?',
        },
        {
          zh: '你在看电视 / 读书 / 吃饭吗？',
          pinyin: 'Nǐ zài kàn diànshì / dúshū / chīfàn ma?',
          vi: 'Cậu đang xem ti vi / đọc sách / ăn cơm à?',
        },
        {
          zh: '你明天要做什么？',
          pinyin: 'Nǐ míngtiān yào zuò shénme?',
          vi: 'Ngày mai cậu định làm gì?',
        },
      ],
    },
  },
};
