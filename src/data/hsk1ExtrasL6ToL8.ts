import { diagram, picture } from './hsk1Art';
import type { Hsk1LessonTextbookExtras } from './hsk1ExtrasTypes';

/**
 * Dữ liệu bổ sung chuẩn 100% SGK 《新HSK教程 1》 cho Bài 6, Bài 7 và Bài 8:
 * - 热身 (Warm-Up)
 * - 听两遍对话，选择正确答案 (Listening Checks)
 * - 小语讲堂实操练习 (Grammar Practices)
 * - 综合练习 (Comprehensive Exercises: 选词填空 + 描述图片)
 * - 课堂活动 (Classroom Activity)
 * - 学习小结 (Learning Summary 4~6课 — Bài 6)
 */
export const HSK1_EXTRAS_L6_TO_L8: Record<number, Hsk1LessonTextbookExtras> = {
  6: {
    lessonNumber: 6,
    warmUp: {
      pageNumber: 35,
      instructionZh: '给下面的词语选择对应的图片。',
      instructionEn: 'Match the words with the pictures.',
      instructionVi: 'Chọn hình ảnh tương ứng với các từ ngữ dưới đây.',
      images: [
        {
          id: 'l6-wu-img-1',
          label: 'Hình 1',
          crop: picture(35, 'words05', 6, 'Hành lang siêu thị với nhiều kệ hàng (超市)'),
          correctWordId: 'l6-wu-w-C',
        },
        {
          id: 'l6-wu-img-2',
          label: 'Hình 2',
          crop: picture(35, 'words05', 7, 'Bàn tay cầm chiếc điện thoại di động (手机)'),
          correctWordId: 'l6-wu-w-A',
        },
        {
          id: 'l6-wu-img-3',
          label: 'Hình 3',
          crop: picture(35, 'words05', 8, 'Rót sữa bò từ chai ra cốc thủy tinh (牛奶)'),
          correctWordId: 'l6-wu-w-D',
        },
        {
          id: 'l6-wu-img-4',
          label: 'Hình 4',
          crop: picture(35, 'words05', 9, 'Bát cơm trắng nóng hổi kèm đôi đũa (米饭)'),
          correctWordId: 'l6-wu-w-F',
        },
        {
          id: 'l6-wu-img-5',
          label: 'Hình 5',
          crop: picture(35, 'words05', 10, 'Xe taxi chạy trên đường phố (出租车)'),
          correctWordId: 'l6-wu-w-E',
        },
        {
          id: 'l6-wu-img-6',
          label: 'Hình 6',
          crop: picture(35, 'words05', 11, 'Gia đình quây quần ăn bữa tối quanh bàn tròn (晚饭)'),
          correctWordId: 'l6-wu-w-B',
        },
      ],
      words: [
        { id: 'l6-wu-w-A', keyLabel: 'A', hanzi: '手机', pinyin: 'shǒujī', meaningVi: 'điện thoại di động' },
        { id: 'l6-wu-w-B', keyLabel: 'B', hanzi: '晚饭', pinyin: 'wǎnfàn', meaningVi: 'bữa tối' },
        { id: 'l6-wu-w-C', keyLabel: 'C', hanzi: '超市', pinyin: 'chāoshì', meaningVi: 'siêu thị' },
        { id: 'l6-wu-w-D', keyLabel: 'D', hanzi: '牛奶', pinyin: 'niúnǎi', meaningVi: 'sữa bò' },
        { id: 'l6-wu-w-E', keyLabel: 'E', hanzi: '出租车', pinyin: 'chūzūchē', meaningVi: 'xe taxi' },
        { id: 'l6-wu-w-F', keyLabel: 'F', hanzi: '米饭', pinyin: 'mǐfàn', meaningVi: 'cơm' },
      ],
    },

    listeningChecks: [
      {
        textNumber: 2,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '6-3',
        questions: [
          {
            id: 'l6-t2-q1',
            promptZh: '白家月（    ）想去超市。',
            promptPinyin: 'Bái Jiāyuè (    ) xiǎng qù chāoshì.',
            promptVi: 'Bạch Gia Nguyệt muốn đi siêu thị vào lúc (    ).',
            options: [
              { key: 'A', textZh: '现在（now）', textPinyin: 'xiànzài', textVi: 'bây giờ' },
              { key: 'B', textZh: '今天', textPinyin: 'jīntiān', textVi: 'hôm nay' },
              { key: 'C', textZh: '明天', textPinyin: 'míngtiān', textVi: 'ngày mai' },
            ],
            correctKey: 'C',
            explanationVi:
              'Trong hội thoại, Trần Thiên Trung hỏi “家月，明天你去哪儿？” (Gia Nguyệt, ngày mai cậu đi đâu?) và Bạch Gia Nguyệt đáp “我想去超市买东西。” (Mình muốn đi siêu thị mua đồ). Do đó đáp án đúng là C (明天).',
          },
          {
            id: 'l6-t2-q2',
            promptZh: '白家月想买（    ）。',
            promptPinyin: 'Bái Jiāyuè xiǎng mǎi (    ).',
            promptVi: 'Bạch Gia Nguyệt muốn mua (    ).',
            options: [
              { key: 'A', textZh: '菜（vegetable）', textPinyin: 'cài', textVi: 'rau củ' },
              { key: 'B', textZh: '牛奶', textPinyin: 'niúnǎi', textVi: 'sữa bò' },
              { key: 'C', textZh: '面条儿和牛奶', textPinyin: 'miàntiáor hé niúnǎi', textVi: 'mì sợi và sữa bò' },
            ],
            correctKey: 'B',
            explanationVi:
              'Khi Trần Thiên Trung hỏi “你去超市买什么？”, Bạch Gia Nguyệt trả lời “我想买些牛奶。” (Mình muốn mua một ít sữa bò). Do đó đáp án đúng là B (牛奶).',
          },
        ],
      },
      {
        textNumber: 3,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '6-5',
        questions: [
          {
            id: 'l6-t3-q1',
            promptZh: '王一雪一家人想去西安饭店（    ）。',
            promptPinyin: 'Wáng Yīxuě yì jiā rén xiǎng qù Xī’ān Fàndiàn (    ).',
            promptVi: 'Cả nhà Vương Nhất Tuyết muốn đến Nhà hàng Tây An để (    ).',
            options: [
              { key: 'A', textZh: '吃早饭（breakfast）', textPinyin: 'chī zǎofàn', textVi: 'ăn sáng' },
              { key: 'B', textZh: '吃午饭（lunch）', textPinyin: 'chī wǔfàn', textVi: 'ăn trưa' },
              { key: 'C', textZh: '吃晚饭', textPinyin: 'chī wǎnfàn', textVi: 'ăn tối' },
            ],
            correctKey: 'C',
            explanationVi:
              'Vương Nhất Tuyết hỏi “星期天我们去哪儿吃晚饭？” (Chủ nhật chúng ta đi đâu ăn tối?) và Lưu Minh trả lời “我还想去西安饭店。” (Anh vẫn muốn đến Nhà hàng Tây An). Do đó đáp án đúng là C (吃晚饭).',
          },
          {
            id: 'l6-t3-q2',
            promptZh: '刘小明不想吃（    ）。',
            promptPinyin: 'Liú Xiǎomíng bù xiǎng chī (    ).',
            promptVi: 'Lưu Tiểu Minh không muốn ăn (    ).',
            options: [
              { key: 'A', textZh: '米饭', textPinyin: 'mǐfàn', textVi: 'cơm' },
              { key: 'B', textZh: '包子', textPinyin: 'bāozi', textVi: 'bánh bao' },
              { key: 'C', textZh: '面条儿', textPinyin: 'miàntiáor', textVi: 'mì sợi' },
            ],
            correctKey: 'B',
            explanationVi:
              'Lưu Tiểu Minh nói “妈妈，我想吃米饭，不想吃包子。” (Mẹ ơi, con muốn ăn cơm, không muốn ăn bánh bao). Do đó đáp án đúng là B (包子).',
          },
        ],
      },
    ],

    comprehensiveExercises: {
      pageNumber: '041 – 042',
      wordBank: {
        instructionZh: '选词填空。',
        instructionVi: 'Chọn từ thích hợp điền vào chỗ trống.',
        bank: [
          { key: 'A', hanzi: '多少', pinyin: 'duōshao', meaningVi: 'bao nhiêu' },
          { key: 'B', hanzi: '买', pinyin: 'mǎi', meaningVi: 'mua' },
          { key: 'C', hanzi: '米饭', pinyin: 'mǐfàn', meaningVi: 'cơm' },
          { key: 'D', hanzi: '坐', pinyin: 'zuò', meaningVi: 'ngồi; đi (phương tiện)' },
          { key: 'E', hanzi: '去', pinyin: 'qù', meaningVi: 'đi' },
        ],
        items: [
          {
            id: 'l6-wb-1',
            promptZh: '我想____超市____牛奶。',
            promptVi: 'Tôi muốn ____ siêu thị ____ sữa bò.',
            correctKeys: ['E', 'B'],
            explanationVi:
              'Câu liên động diễn tả mục đích: “我想去超市买牛奶。” (Tôi muốn đi siêu thị mua sữa bò). Chỗ trống 1 điền E (去), chỗ trống 2 điền B (买).',
          },
          {
            id: 'l6-wb-2',
            promptZh: '我们____出租车去西安饭店吃晚饭。',
            promptVi: 'Chúng tôi ____ xe taxi đến Nhà hàng Tây An ăn tối.',
            correctKeys: ['D'],
            explanationVi:
              'Câu liên động diễn tả phương thức di chuyển: “坐出租车” (đi xe taxi). Đáp án đúng là D (坐).',
          },
          {
            id: 'l6-wb-3',
            promptZh: '妈妈：你想吃什么？\n孩子：我想吃____。',
            promptVi: 'Mẹ: Con muốn ăn gì?\nCon: Con muốn ăn ____.',
            correctKeys: ['C'],
            explanationVi:
              'Sau động từ “吃” (ăn) cần một danh từ chỉ món ăn: “米饭” (cơm). Đáp án đúng là C (米饭).',
          },
          {
            id: 'l6-wb-4',
            promptZh: '老师：你的手机号是____？\n学生：我的手机号是13126975002。',
            promptVi: 'Giáo viên: Số điện thoại di động của em là ____?\nHọc sinh: Số điện thoại di động của em là 13126975002.',
            correctKeys: ['A'],
            explanationVi:
              'Hỏi số điện thoại dùng đại từ nghi vấn “多少” (bao nhiêu): “你的手机号是多少？”. Đáp án đúng là A (多少).',
          },
        ],
      },
      pictureComplete: {
        instructionZh: '用本课新学的词语和语言点描述图片。',
        instructionVi: 'Dùng các từ ngữ và điểm ngữ pháp mới học trong bài để mô tả hình ảnh.',
        items: [
          {
            id: 'l6-pc-1',
            crop: picture(41, 'words05', 7, 'Tay cầm điện thoại di động (手机号)'),
            templateZh: '她的____是多少？',
            templateVi: '____ của cô ấy là bao nhiêu?',
            hintWords: ['手机号', '电话'],
            blankAcceptedAnswers: [['手机号', '手机号码', '电话', '电话号码']],
            sampleFullZh: '她的手机号是多少？',
            sampleFullPinyin: 'Tā de shǒujīhào shì duōshao?',
            sampleFullVi: 'Số điện thoại di động của cô ấy là bao nhiêu?',
          },
          {
            id: 'l6-pc-2',
            crop: picture(41, 'supermarket', 1, 'Xe đẩy hàng trong siêu thị (去超市买牛奶)'),
            templateZh: '我想____超市____牛奶。',
            templateVi: 'Tôi muốn ____ siêu thị ____ sữa bò.',
            hintWords: ['去', '买', '买些'],
            blankAcceptedAnswers: [['去'], ['买', '买些']],
            sampleFullZh: '我想去超市买牛奶。',
            sampleFullPinyin: 'Wǒ xiǎng qù chāoshì mǎi niúnǎi.',
            sampleFullVi: 'Tôi muốn đi siêu thị mua sữa bò.',
          },
          {
            id: 'l6-pc-3',
            crop: picture(42, 'words05', 10, 'Xe taxi chạy trên phố (坐出租车)'),
            templateZh: '王一雪想____去超市。',
            templateVi: 'Vương Nhất Tuyết muốn ____ đi siêu thị.',
            hintWords: ['坐出租车'],
            blankAcceptedAnswers: [['坐出租车']],
            sampleFullZh: '王一雪想坐出租车去超市。',
            sampleFullPinyin: 'Wáng Yīxuě xiǎng zuò chūzūchē qù chāoshì.',
            sampleFullVi: 'Vương Nhất Tuyết muốn đi xe taxi đến siêu thị.',
          },
          {
            id: 'l6-pc-4',
            crop: picture(42, 'words05', 12, 'Đĩa bánh bao trắng thơm ngon (非常好吃)'),
            templateZh: '这些包子非常____。',
            templateVi: 'Những chiếc bánh bao này vô cùng ____.',
            hintWords: ['好吃'],
            blankAcceptedAnswers: [['好吃']],
            sampleFullZh: '这些包子非常好吃。',
            sampleFullPinyin: 'Zhèxiē bāozi fēicháng hǎochī.',
            sampleFullVi: 'Những chiếc bánh bao này vô cùng ngon.',
          },
        ],
      },
    },

    classroomActivity: {
      pageNumber: 42,
      modeZh: '填写表格',
      modeEn: 'Fill in the Table',
      modeVi: 'Điền vào bảng',
      instructionZh: '两人一组，填写星期一、星期二和星期六早饭吃什么，填好后分享。',
      instructionEn:
        'Work in pairs to choose what you would have for breakfast on Monday, Tuesday, and Saturday, and then share your answers.',
      instructionVi:
        'Làm việc theo cặp, chọn món muốn ăn cho bữa sáng Thứ Hai, Thứ Ba và Thứ Bảy (từ A 包子, B 面条儿, C 饺子, D 米饭), điền vào bảng rồi chia sẻ với bạn.',
      exampleLines: [
        {
          speaker: '小语（星期一）',
          zh: '星期一早饭我想吃饺子（C）。',
          pinyin: 'Xīngqīyī zǎofàn wǒ xiǎng chī jiǎozi (C).',
          vi: 'Bữa sáng Thứ Hai mình muốn ăn sủi cảo (C).',
        },
        {
          speaker: '小语（星期二）',
          zh: '星期二早饭我想吃包子（A）。',
          pinyin: 'Xīngqī’èr zǎofàn wǒ xiǎng chī bāozi (A).',
          vi: 'Bữa sáng Thứ Ba mình muốn ăn bánh bao (A).',
        },
        {
          speaker: '小语（星期六）',
          zh: '星期六早饭我想吃面条儿（B）。',
          pinyin: 'Xīngqīliù zǎofàn wǒ xiǎng chī miàntiáor (B).',
          vi: 'Bữa sáng Thứ Bảy mình muốn ăn mì sợi (B).',
        },
      ],
      prompts: [
        {
          zh: 'A 包子 / B 面条儿 / C 饺子 / D 米饭',
          pinyin: 'A bāozi / B miàntiáor / C jiǎozi / D mǐfàn',
          vi: 'A Bánh bao / B Mì sợi / C Sủi cảo / D Cơm',
        },
        {
          zh: '星期一：你星期一早饭想吃什么？',
          pinyin: 'Xīngqīyī: Nǐ Xīngqīyī zǎofàn xiǎng chī shénme?',
          vi: 'Thứ Hai: Bữa sáng Thứ Hai bạn muốn ăn gì?',
        },
        {
          zh: '星期二：你星期二早饭想吃什么？',
          pinyin: 'Xīngqī’èr: Nǐ Xīngqī’èr zǎofàn xiǎng chī shénme?',
          vi: 'Thứ Ba: Bữa sáng Thứ Ba bạn muốn ăn gì?',
        },
        {
          zh: '星期六：你星期六早饭想吃什么？',
          pinyin: 'Xīngqīliù: Nǐ Xīngqīliù zǎofàn xiǎng chī shénme?',
          vi: 'Thứ Bảy: Bữa sáng Thứ Bảy bạn muốn ăn gì?',
        },
      ],
      imageCrop: diagram(42, { kind: 'breakfast' }, 'Bảng chọn món ăn sáng Thứ Hai, Thứ Ba, Thứ Bảy và ví dụ của Tiểu Ngữ'),
    },

    learningSummary: {
      pageRange: '043 – 044',
      lessonRangeZh: '4~6课我的学习情况',
      lessonRangeVi: 'Tổng kết học tập Bài 4 – Bài 6',
      checklist: [
        {
          id: 'l6-sum-1',
          titleZh: '“有”字句（1）',
          titleEn: 'The “有” sentence (1)',
          titleVi: 'Câu chữ “有” (1) — Biểu thị sở hữu',
          exampleZh: '她有十个学生。',
          examplePinyin: 'Tā yǒu shí gè xuésheng.',
          exampleVi: 'Cô ấy có mười học sinh.',
        },
        {
          id: 'l6-sum-2',
          titleZh: '数字的表达',
          titleEn: 'The expression of numbers',
          titleVi: 'Cách diễn đạt các con số',
          exampleZh: '二十二，九百九十九',
          examplePinyin: 'èrshí’èr, jiǔbǎi jiǔshíjiǔ',
          exampleVi: '22 (hai mươi hai), 999 (chín trăm chín mươi chín)',
        },
        {
          id: 'l6-sum-3',
          titleZh: '语气助词“呢”（1）',
          titleEn: 'The modal particle “呢” (1)',
          titleVi: 'Trợ từ ngữ khí “呢” (1) — Câu hỏi rút gọn',
          exampleZh: '我是学生，你呢？',
          examplePinyin: 'Wǒ shì xuésheng, nǐ ne?',
          exampleVi: 'Tôi là học sinh, còn bạn thì sao?',
        },
        {
          id: 'l6-sum-4',
          titleZh: '名量词和名量结构',
          titleEn: 'Nominal measure words and the [Num+M+(N)] structure',
          titleVi: 'Danh lượng từ và kết cấu [Số từ + Lượng từ + (Danh từ)]',
          exampleZh: '一个，五口人',
          examplePinyin: 'yí gè, wǔ kǒu rén',
          exampleVi: 'một cái, năm người (trong nhà)',
        },
        {
          id: 'l6-sum-5',
          titleZh: '问年龄时，对不同年龄的人使用不同的询问方式。',
          titleEn: 'When asking about age, use different ways depending on the age of the person.',
          titleVi: 'Khi hỏi tuổi, dùng cách hỏi phù hợp theo từng độ tuổi của người nghe.',
          exampleZh: '你今年几岁了？/ 你今年多大了？/ 您多大年纪了？',
          examplePinyin: 'Nǐ jīnnián jǐ suì le? / Nǐ jīnnián duō dà le? / Nín duō dà niánjì le?',
          exampleVi: 'Cháu năm nay mấy tuổi? / Bạn năm nay bao nhiêu tuổi? / Bác năm nay bao nhiêu tuổi rồi ạ?',
        },
        {
          id: 'l6-sum-6',
          titleZh: '时间的表达（1）',
          titleEn: 'The expression of time (1)',
          titleVi: 'Cách diễn đạt thời gian (1) — Năm, tháng, ngày, thứ',
          exampleZh: '2025年1月1日，星期三',
          examplePinyin: 'Èr líng èr wǔ nián yī yuè yī rì, Xīngqīsān',
          exampleVi: 'Thứ Tư, ngày 1 tháng 1 năm 2025',
        },
        {
          id: 'l6-sum-7',
          titleZh: '名词谓语句',
          titleEn: 'Nominal-predicate sentences',
          titleVi: 'Câu vị ngữ danh từ',
          exampleZh: '今天星期四。',
          examplePinyin: 'Jīntiān Xīngqīsì.',
          exampleVi: 'Hôm nay là Thứ Năm.',
        },
        {
          id: 'l6-sum-8',
          titleZh: '能愿动词“会”',
          titleEn: 'The modal verb “会”',
          titleVi: 'Động từ năng nguyện “会” — Biết làm gì (kỹ năng học được)',
          exampleZh: '我会做饭。',
          examplePinyin: 'Wǒ huì zuòfàn.',
          exampleVi: 'Tôi biết nấu cơm.',
        },
        {
          id: 'l6-sum-9',
          titleZh: '能愿动词“想”',
          titleEn: 'The modal verb “想”',
          titleVi: 'Động từ năng nguyện “想” — Muốn, dự định làm gì',
          exampleZh: '我想去超市。',
          examplePinyin: 'Wǒ xiǎng qù chāoshì.',
          exampleVi: 'Tôi muốn đi siêu thị.',
        },
        {
          id: 'l6-sum-10',
          titleZh: '连动句（1）',
          titleEn: 'Serial verb sentences (1)',
          titleVi: 'Câu liên động (1) — Mục đích hoặc phương thức hành động',
          exampleZh: '我去超市买东西。',
          examplePinyin: 'Wǒ qù chāoshì mǎi dōngxi.',
          exampleVi: 'Tôi đi siêu thị mua đồ.',
        },
        {
          id: 'l6-sum-11',
          titleZh: '疑问代词“怎么”',
          titleEn: 'The interrogative pronoun “怎么”',
          titleVi: 'Đại từ nghi vấn “怎么” — Hỏi cách thức, phương tiện',
          exampleZh: '你怎么去超市？',
          examplePinyin: 'Nǐ zěnme qù chāoshì?',
          exampleVi: 'Bạn đi siêu thị bằng cách nào?',
        },
      ],
    },
  },

  7: {
    lessonNumber: 7,
    warmUp: {
      pageNumber: 45,
      instructionZh: '给下面的时间选择对应的图片。',
      instructionEn: 'Match the times with their corresponding pictures.',
      instructionVi: 'Chọn hình đồng hồ tương ứng với các mốc thời gian dưới đây.',
      images: [
        {
          id: 'l7-wu-img-1',
          label: 'Đồng hồ 1',
          crop: diagram(45, { kind: 'clock', hour: 10, minute: 10 }, 'Đồng hồ chỉ 10 giờ 10 phút (10:10)'),
          correctWordId: 'l7-wu-w-C',
        },
        {
          id: 'l7-wu-img-2',
          label: 'Đồng hồ 2',
          crop: diagram(45, { kind: 'clock', hour: 12, minute: 30 }, 'Đồng hồ chỉ 12 giờ 30 phút (12:30)'),
          correctWordId: 'l7-wu-w-E',
        },
        {
          id: 'l7-wu-img-3',
          label: 'Đồng hồ 3',
          crop: diagram(45, { kind: 'clock', hour: 1, minute: 45 }, 'Đồng hồ chỉ 1 giờ 45 phút / 13:45'),
          correctWordId: 'l7-wu-w-D',
        },
        {
          id: 'l7-wu-img-4',
          label: 'Đồng hồ 4',
          crop: diagram(45, { kind: 'clock', hour: 3, minute: 20 }, 'Đồng hồ chỉ 3 giờ 20 phút / 15:20'),
          correctWordId: 'l7-wu-w-B',
        },
        {
          id: 'l7-wu-img-5',
          label: 'Đồng hồ 5',
          crop: diagram(45, { kind: 'clock', hour: 6, minute: 0 }, 'Đồng hồ chỉ 6 giờ đúng / 18:00'),
          correctWordId: 'l7-wu-w-F',
        },
        {
          id: 'l7-wu-img-6',
          label: 'Đồng hồ 6',
          crop: diagram(45, { kind: 'clock', hour: 8, minute: 15 }, 'Đồng hồ chỉ 8 giờ 15 phút (8:15)'),
          correctWordId: 'l7-wu-w-A',
        },
      ],
      words: [
        { id: 'l7-wu-w-A', keyLabel: 'A', hanzi: '8:15', pinyin: 'bā diǎn shíwǔ', meaningVi: '8 giờ 15 phút' },
        { id: 'l7-wu-w-B', keyLabel: 'B', hanzi: '15:20', pinyin: 'shíwǔ diǎn èrshí', meaningVi: '15 giờ 20 phút (3:20 chiều)' },
        { id: 'l7-wu-w-C', keyLabel: 'C', hanzi: '10:10', pinyin: 'shí diǎn shí fēn', meaningVi: '10 giờ 10 phút' },
        { id: 'l7-wu-w-D', keyLabel: 'D', hanzi: '13:45', pinyin: 'shísān diǎn sìshíwǔ', meaningVi: '13 giờ 45 phút (1:45 chiều)' },
        { id: 'l7-wu-w-E', keyLabel: 'E', hanzi: '12:30', pinyin: 'shí’èr diǎn bàn', meaningVi: '12 giờ 30 phút (12 giờ rưỡi)' },
        { id: 'l7-wu-w-F', keyLabel: 'F', hanzi: '18:00', pinyin: 'shíbā diǎn', meaningVi: '18 giờ 00 (6 giờ tối)' },
      ],
    },

    listeningChecks: [
      {
        textNumber: 2,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '7-3',
        questions: [
          {
            id: 'l7-t2-q1',
            promptZh: '李文下午想去（    ）。',
            promptPinyin: 'Lǐ Wén xiàwǔ xiǎng qù (    ).',
            promptVi: 'Buổi chiều Lý Văn muốn đi (    ).',
            options: [
              { key: 'A', textZh: '超市', textPinyin: 'chāoshì', textVi: 'siêu thị' },
              { key: 'B', textZh: '看电影', textPinyin: 'kàn diànyǐng', textVi: 'xem phim' },
              { key: 'C', textZh: '西安饭店', textPinyin: 'Xī’ān Fàndiàn', textVi: 'Nhà hàng Tây An' },
            ],
            correctKey: 'B',
            explanationVi:
              'Lý Văn nói “下午我想去电影院看电影，你去吗？” (Buổi chiều mình muốn đến rạp chiếu phim xem phim, cậu đi không?). Do đó đáp án đúng là B (看电影).',
          },
          {
            id: 'l7-t2-q2',
            promptZh: '白家月明天下午还（    ）。',
            promptPinyin: 'Bái Jiāyuè míngtiān xiàwǔ hái (    ).',
            promptVi: 'Chiều mai Bạch Gia Nguyệt vẫn còn (    ).',
            options: [
              { key: 'A', textZh: '上课', textPinyin: 'shàngkè', textVi: 'lên lớp' },
              { key: 'B', textZh: '有事', textPinyin: 'yǒu shì', textVi: 'có việc' },
              { key: 'C', textZh: '去超市', textPinyin: 'qù chāoshì', textVi: 'đi siêu thị' },
            ],
            correctKey: 'A',
            explanationVi:
              'Bạch Gia Nguyệt trả lời “我明天下午两点还上课呢，四点半下课。” (2 giờ chiều mai mình vẫn còn lên lớp cơ, 4 giờ rưỡi mới tan học). Đáp án đúng là A (上课).',
          },
        ],
      },
      {
        textNumber: 3,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '7-5',
        questions: [
          {
            id: 'l7-t3-q1',
            promptZh: '刘明（    ）呢。',
            promptPinyin: 'Liú Míng (    ) ne.',
            promptVi: 'Lưu Minh đang (    ).',
            options: [
              { key: 'A', textZh: '上班', textPinyin: 'shàngbān', textVi: 'đi làm' },
              { key: 'B', textZh: '买菜', textPinyin: 'mǎi cài', textVi: 'mua rau' },
              { key: 'C', textZh: '在家里', textPinyin: 'zài jiā li', textVi: 'ở nhà' },
            ],
            correctKey: 'C',
            explanationVi:
              'Vương Nhất Tuyết hỏi “喂，你在哪儿呢？” (Alô, anh đang ở đâu thế?) và Lưu Minh trả lời “我在家里呢。” (Anh đang ở nhà đây). Đáp án đúng là C (在家里).',
          },
          {
            id: 'l7-t3-q2',
            promptZh: '王一雪（    ）下班。',
            promptPinyin: 'Wáng Yīxuě (    ) xiàbān.',
            promptVi: 'Vương Nhất Tuyết tan làm lúc (    ).',
            options: [
              { key: 'A', textZh: '五点', textPinyin: 'wǔ diǎn', textVi: '5 giờ' },
              { key: 'B', textZh: '六点', textPinyin: 'liù diǎn', textVi: '6 giờ' },
              { key: 'C', textZh: '六点半', textPinyin: 'liù diǎn bàn', textVi: '6 giờ rưỡi' },
            ],
            correctKey: 'C',
            explanationVi:
              'Vương Nhất Tuyết nói “我晚上六点半下班。” (Em tan làm lúc 6 giờ rưỡi tối). Do đó đáp án đúng là C (六点半).',
          },
        ],
      },
    ],

    grammarPractices: [
      {
        textNumber: 2,
        grammarNumberLabel: '3',
        instructionZh: '完成对话。',
        instructionVi: 'Hoàn thành các đoạn hội thoại sau (chú ý đặt từ chỉ thời gian trước động từ).',
        items: [
          {
            id: 'l7-gp3-1',
            promptZh: 'A：我们（    ）点见？\nB：我们下午（    ）见吧。',
            promptPinyin: 'A: Wǒmen (    ) diǎn jiàn?\nB: Wǒmen xiàwǔ (    ) jiàn ba.',
            promptVi: 'A: Chúng ta gặp nhau lúc (    ) giờ?\nB: Chúng ta gặp nhau lúc (    ) chiều nhé.',
            acceptedAnswers: ['几 / 两点', '几 / 三点', '几 / 两点半', '几 / 四点'],
            sampleAnswerZh: 'A：我们几点见？\nB：我们下午两点见吧。',
            sampleAnswerPinyin: 'A: Wǒmen jǐ diǎn jiàn?\nB: Wǒmen xiàwǔ liǎng diǎn jiàn ba.',
            sampleAnswerVi: 'A: Chúng ta mấy giờ gặp nhau?\nB: Chúng ta 2 giờ chiều gặp nhau nhé.',
          },
          {
            id: 'l7-gp3-2',
            promptZh: 'A：你上午去上课，是吗？\nB：对，我（    ）有课。',
            promptPinyin: 'A: Nǐ shàngwǔ qù shàngkè, shì ma?\nB: Duì, wǒ (    ) yǒu kè.',
            promptVi: 'A: Buổi sáng bạn đi lên lớp phải không?\nB: Đúng rồi, tôi có tiết học vào (    ).',
            acceptedAnswers: ['上午十点十分', '上午十点', '上午十点半', '上午八点', '上午九点', '上午'],
            sampleAnswerZh: 'A：你上午去上课，是吗？\nB：对，我上午十点十分有课。',
            sampleAnswerPinyin: 'A: Nǐ shàngwǔ qù shàngkè, shì ma?\nB: Duì, wǒ shàngwǔ shí diǎn shí fēn yǒu kè.',
            sampleAnswerVi: 'A: Buổi sáng bạn đi học phải không?\nB: Đúng rồi, sáng lúc 10 giờ 10 phút tôi có tiết học.',
          },
          {
            id: 'l7-gp3-3',
            promptZh: 'A：我们（    ）去超市吧。\nB：对不起，我（    ）有课。',
            promptPinyin: 'A: Wǒmen (    ) qù chāoshì ba.\nB: Duìbuqǐ, wǒ (    ) yǒu kè.',
            promptVi: 'A: Chúng ta đi siêu thị vào (    ) nhé.\nB: Xin lỗi, tôi có tiết học vào (    ).',
            acceptedAnswers: ['明天下午 / 明天下午两点', '下午 / 下午', '上午 / 上午十点', '明天上午 / 明天上午'],
            sampleAnswerZh: 'A：我们明天下午去超市吧。\nB：对不起，我明天下午两点有课。',
            sampleAnswerPinyin: 'A: Wǒmen míngtiān xiàwǔ qù chāoshì ba.\nB: Duìbuqǐ, wǒ míngtiān xiàwǔ liǎng diǎn yǒu kè.',
            sampleAnswerVi: 'A: Chiều mai chúng mình đi siêu thị nhé.\nB: Xin lỗi, 2 giờ chiều mai mình có tiết học rồi.',
          },
        ],
      },
    ],

    comprehensiveExercises: {
      pageNumber: '052',
      wordBank: {
        instructionZh: '选词填空。',
        instructionVi: 'Chọn từ/cụm từ thích hợp điền vào chỗ trống.',
        bank: [
          { key: 'A', hanzi: '医院', pinyin: 'yīyuàn', meaningVi: 'bệnh viện' },
          { key: 'B', hanzi: '十二点半', pinyin: 'shí’èr diǎn bàn', meaningVi: '12 giờ rưỡi' },
          { key: 'C', hanzi: '课', pinyin: 'kè', meaningVi: 'tiết học, lớp học' },
          { key: 'D', hanzi: '现在', pinyin: 'xiànzài', meaningVi: 'bây giờ' },
          { key: 'E', hanzi: '见', pinyin: 'jiàn', meaningVi: 'gặp' },
        ],
        items: [
          {
            id: 'l7-wb-1',
            promptZh: '她星期天没有____。',
            promptVi: 'Chủ nhật cô ấy không có ____.',
            correctKeys: ['C'],
            explanationVi: 'Cụm từ “没有课” nghĩa là “không có tiết học”. Đáp án đúng là C (课).',
          },
          {
            id: 'l7-wb-2',
            promptZh: '我们中午____下课，下午两点____吧。',
            promptVi: 'Buổi trưa chúng ta tan học lúc ____, chiều 2 giờ ____ nhé.',
            correctKeys: ['B', 'E'],
            explanationVi:
              'Sau “中午” (buổi trưa) cần mốc giờ phù hợp là B (十二点半 - 12 giờ rưỡi). Chỗ trống 2 điền động từ hẹn gặp E (见 - gặp): “下午两点见吧。” (2 giờ chiều gặp nhé).',
          },
          {
            id: 'l7-wb-3',
            promptZh: '白家月：对不起，我____有事呢，你去吧。\n李文：好的，你忙吧。',
            promptVi: 'Bạch Gia Nguyệt: Xin lỗi, ____ mình có việc rồi, cậu đi đi nhé.\nLý Văn: Được rồi, cậu cứ bận việc đi.',
            correctKeys: ['D'],
            explanationVi:
              'Từ chỉ thời gian làm trạng ngữ đứng trước động từ “有事”: “我现在有事呢” (Bây giờ mình đang có việc đấy). Đáp án đúng là D (现在).',
          },
          {
            id: 'l7-wb-4',
            promptZh: '王一雪：你今天晚上几点去____上班？\n刘明：晚上八点。',
            promptVi: 'Vương Nhất Tuyết: Tối nay mấy giờ anh đến ____ đi làm?\nLưu Minh: 8 giờ tối.',
            correctKeys: ['A'],
            explanationVi:
              'Sau động từ “去” cần danh từ chỉ địa điểm làm việc: “去医院上班” (đến bệnh viện đi làm). Đáp án đúng là A (医院).',
          },
        ],
      },
      pictureComplete: {
        instructionZh: '用本课新学的词语和语言点描述图片。',
        instructionVi: 'Dùng các từ ngữ và điểm ngữ pháp mới học trong bài để mô tả hình ảnh.',
        items: [
          {
            id: 'l7-pc-1',
            crop: diagram(52, { kind: 'clock', hour: 7, minute: 20, style: 'morning' }, 'Đồng hồ báo thức buổi sáng chỉ 7 giờ 20 phút'),
            templateZh: '现在是____点____分。',
            templateVi: 'Bây giờ là ____ giờ ____ phút.',
            hintWords: ['七', '二十'],
            blankAcceptedAnswers: [
              ['七', '早上七', '7'],
              ['二十', '20'],
            ],
            sampleFullZh: '现在是七点二十分。',
            sampleFullPinyin: 'Xiànzài shì qī diǎn èrshí fēn.',
            sampleFullVi: 'Bây giờ là 7 giờ 20 phút.',
          },
          {
            id: 'l7-pc-2',
            crop: diagram(52, { kind: 'clock', hour: 10, minute: 10 }, 'Đồng hồ treo tường chỉ 10 giờ 10 phút'),
            templateZh: '我们上午____吧。',
            templateVi: 'Buổi sáng chúng ta ____ nhé.',
            hintWords: ['十点十分见', '十点十分去超市'],
            blankAcceptedAnswers: [['十点十分见', '十点十分去', '十点十分去超市', '十点十分']],
            sampleFullZh: '我们上午十点十分见吧。',
            sampleFullPinyin: 'Wǒmen shàngwǔ shí diǎn shí fēn jiàn ba.',
            sampleFullVi: '10 giờ 10 phút sáng chúng mình gặp nhau nhé.',
          },
          {
            id: 'l7-pc-3',
            crop: diagram(52, { kind: 'clock', hour: 9, minute: 0, style: 'night' }, 'Đồng hồ báo thức buổi tối chỉ 9 giờ đúng'),
            templateZh: '我今天晚上____还____呢。',
            templateVi: 'Tối nay lúc ____ tôi vẫn còn ____ đấy.',
            hintWords: ['九点', '上班', '上课', '有事'],
            blankAcceptedAnswers: [
              ['九点', '9点'],
              ['上班', '上课', '有事', '有课', '工作'],
            ],
            sampleFullZh: '我今天晚上九点还上班呢。',
            sampleFullPinyin: 'Wǒ jīntiān wǎnshang jiǔ diǎn hái shàngbān ne.',
            sampleFullVi: 'Tối nay 9 giờ tôi vẫn còn đang làm việc đấy.',
          },
          {
            id: 'l7-pc-4',
            crop: diagram(52, { kind: 'clock', hour: 2, minute: 0 }, 'Đồng hồ chỉ 2 giờ đúng'),
            templateZh: '妹妹____有课。',
            templateVi: 'Em gái có tiết học lúc ____.',
            hintWords: ['下午两点', '两点'],
            blankAcceptedAnswers: [['下午两点', '两点', '明天下午两点', '今天下午两点']],
            sampleFullZh: '妹妹下午两点有课。',
            sampleFullPinyin: 'Mèimei xiàwǔ liǎng diǎn yǒu kè.',
            sampleFullVi: 'Em gái có tiết học lúc 2 giờ chiều.',
          },
        ],
      },
    },

    classroomActivity: {
      pageNumber: 53,
      modeZh: '填写表格',
      modeEn: 'Fill in the Table',
      modeVi: 'Điền vào bảng',
      instructionZh: '三人一组，每人根据自己的情况填写时间，填好后分享。',
      instructionEn:
        'Work in groups of three. Each member fills in the time slots according to your own schedule, and then share your answers.',
      instructionVi:
        'Làm việc theo nhóm ba người, mỗi bạn tự điền khung giờ theo lịch trình thực tế của mình (ăn trưa, nghỉ ngơi, tan học), sau đó chia sẻ với cả nhóm.',
      exampleLines: [
        {
          speaker: '小语（午饭）',
          zh: '我中午十二点到一点吃午饭（12:00~13:00）。',
          pinyin: 'Wǒ zhōngwǔ shí’èr diǎn dào yī diǎn chī wǔfàn (12:00~13:00).',
          vi: 'Buổi trưa mình ăn trưa từ 12:00 đến 13:00.',
        },
        {
          speaker: '小语（休息）',
          zh: '我下午一点到两点休息（13:00~14:00）。',
          pinyin: 'Wǒ xiàwǔ yī diǎn dào liǎng diǎn xiūxi (13:00~14:00).',
          vi: 'Buổi chiều mình nghỉ ngơi từ 13:00 đến 14:00.',
        },
        {
          speaker: '小语（下课）',
          zh: '我下午四点下课（16:00）。',
          pinyin: 'Wǒ xiàwǔ sì diǎn xiàkè (16:00).',
          vi: 'Mình tan học lúc 16:00 (4 giờ chiều).',
        },
      ],
      prompts: [
        {
          zh: '午饭（wǔfàn）：你几点吃午饭？',
          pinyin: 'Wǔfàn: Nǐ jǐ diǎn chī wǔfàn?',
          vi: 'Bữa trưa: Bạn ăn trưa lúc mấy giờ?',
        },
        {
          zh: '休息（xiūxi）：你几点休息？',
          pinyin: 'Xiūxi: Nǐ jǐ diǎn xiūxi?',
          vi: 'Nghỉ ngơi: Bạn nghỉ ngơi lúc mấy giờ?',
        },
        {
          zh: '下课（xiàkè）：你几点下课？',
          pinyin: 'Xiàkè: Nǐ jǐ diǎn xiàkè?',
          vi: 'Tan học: Bạn tan học lúc mấy giờ?',
        },
      ],
      imageCrop: diagram(53, { kind: 'timetable' }, 'Bảng lịch trình ăn trưa, nghỉ ngơi, tan học và ví dụ của Tiểu Ngữ'),
    },
  },

  8: {
    lessonNumber: 8,
    warmUp: {
      pageNumber: 54,
      instructionZh: '给下面的词语选择对应的图片。',
      instructionEn: 'Match the words/phrases with the pictures.',
      instructionVi: 'Chọn hình ảnh tương ứng với các từ ngữ dưới đây.',
      images: [
        {
          id: 'l8-wu-img-1',
          label: 'Hình 1',
          crop: picture(54, 'words07', 2, 'Bên trong hiệu sách với nhiều kệ sách (书店)'),
          correctWordId: 'l8-wu-w-C',
        },
        {
          id: 'l8-wu-img-2',
          label: 'Hình 2',
          crop: picture(54, 'words07', 3, 'Căn phòng gọn gàng có đầy đủ nội thất (房间)'),
          correctWordId: 'l8-wu-w-F',
        },
        {
          id: 'l8-wu-img-3',
          label: 'Hình 3',
          crop: picture(54, 'words07', 4, 'Khuôn viên trường học và sân thể thao (学校)'),
          correctWordId: 'l8-wu-w-B',
        },
        {
          id: 'l8-wu-img-4',
          label: 'Hình 4',
          crop: picture(54, 'vocabulary', 3, 'Chú mèo con màu vàng trắng dễ thương (小猫)'),
          correctWordId: 'l8-wu-w-A',
        },
        {
          id: 'l8-wu-img-5',
          label: 'Hình 5',
          crop: picture(54, 'words07', 5, 'Hai bác sĩ mặc áo blouse trắng đeo ống nghe (医生)'),
          correctWordId: 'l8-wu-w-D',
        },
        {
          id: 'l8-wu-img-6',
          label: 'Hình 6',
          crop: picture(54, 'words07', 6, 'Chiếc bàn tròn đơn giản (桌子)'),
          correctWordId: 'l8-wu-w-E',
        },
      ],
      words: [
        { id: 'l8-wu-w-A', keyLabel: 'A', hanzi: '小猫', pinyin: 'xiǎo māo', meaningVi: 'mèo con' },
        { id: 'l8-wu-w-B', keyLabel: 'B', hanzi: '学校', pinyin: 'xuéxiào', meaningVi: 'trường học' },
        { id: 'l8-wu-w-C', keyLabel: 'C', hanzi: '书店', pinyin: 'shūdiàn', meaningVi: 'hiệu sách' },
        { id: 'l8-wu-w-D', keyLabel: 'D', hanzi: '医生', pinyin: 'yīshēng', meaningVi: 'bác sĩ' },
        { id: 'l8-wu-w-E', keyLabel: 'E', hanzi: '桌子', pinyin: 'zhuōzi', meaningVi: 'cái bàn' },
        { id: 'l8-wu-w-F', keyLabel: 'F', hanzi: '房间', pinyin: 'fángjiān', meaningVi: 'căn phòng' },
      ],
    },

    listeningChecks: [
      {
        textNumber: 2,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '8-3',
        questions: [
          {
            id: 'l8-t2-q1',
            promptZh: '白家月和李文在（    ）见。',
            promptPinyin: 'Bái Jiāyuè hé Lǐ Wén zài (    ) jiàn.',
            promptVi: 'Bạch Gia Nguyệt và Lý Văn gặp nhau ở (    ).',
            options: [
              { key: 'A', textZh: '家里', textPinyin: 'jiā li', textVi: 'trong nhà' },
              { key: 'B', textZh: '书店里', textPinyin: 'shūdiàn li', textVi: 'trong hiệu sách' },
              { key: 'C', textZh: '书店前', textPinyin: 'shūdiàn qián', textVi: 'trước hiệu sách' },
            ],
            correctKey: 'C',
            explanationVi:
              'Lý Văn đề nghị “在学校书店前见吧。” (Gặp nhau ở trước hiệu sách của trường nhé). Do đó đáp án đúng là C (书店前).',
          },
          {
            id: 'l8-t2-q2',
            promptZh: '李文下午（    ）能到。',
            promptPinyin: 'Lǐ Wén xiàwǔ (    ) néng dào.',
            promptVi: 'Buổi chiều Lý Văn có thể đến vào lúc (    ).',
            options: [
              { key: 'A', textZh: '两点', textPinyin: 'liǎng diǎn', textVi: '2 giờ' },
              { key: 'B', textZh: '两点半', textPinyin: 'liǎng diǎn bàn', textVi: '2 giờ rưỡi' },
              { key: 'C', textZh: '三点后', textPinyin: 'sān diǎn hòu', textVi: 'sau 3 giờ' },
            ],
            correctKey: 'A',
            explanationVi:
              'Bạch Gia Nguyệt hỏi “下午两点你能到吗？” (2 giờ chiều cậu có đến được không?), Lý Văn đáp “我能到。” (Mình đến được). Đáp án đúng là A (两点).',
          },
        ],
      },
      {
        textNumber: 3,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '8-5',
        questions: [
          {
            id: 'l8-t3-q1',
            promptZh: '大医院里（    ）。',
            promptPinyin: 'Dà yīyuàn li (    ).',
            promptVi: 'Trong bệnh viện lớn (    ).',
            options: [
              { key: 'A', textZh: '人很少（few）', textPinyin: 'rén hěn shǎo', textVi: 'rất ít người' },
              { key: 'B', textZh: '病人多', textPinyin: 'bìngrén duō', textVi: 'nhiều bệnh nhân' },
              { key: 'C', textZh: '医生不忙', textPinyin: 'yīshēng bù máng', textVi: 'bác sĩ không bận' },
            ],
            correctKey: 'B',
            explanationVi:
              'Lưu Minh nói “大医院病人多，医生非常忙。” (Bệnh viện lớn nhiều bệnh nhân, bác sĩ vô cùng bận). Do đó đáp án đúng là B (病人多).',
          },
          {
            id: 'l8-t3-q2',
            promptZh: '胡医生家有（    ）医生。',
            promptPinyin: 'Hú yīshēng jiā yǒu (    ) yīshēng.',
            promptVi: 'Nhà bác sĩ Hồ có (    ) bác sĩ.',
            options: [
              { key: 'A', textZh: '一个', textPinyin: 'yí gè', textVi: 'một người' },
              { key: 'B', textZh: '两个', textPinyin: 'liǎng gè', textVi: 'hai người' },
              { key: 'C', textZh: '三个', textPinyin: 'sān gè', textVi: 'ba người' },
            ],
            correctKey: 'B',
            explanationVi:
              'Lưu Minh hỏi “你家有两个医生？” (Nhà cậu có hai bác sĩ à?), bác sĩ Hồ đáp “对。” (Đúng rồi — gồm bác sĩ Hồ và bố anh ấy). Đáp án đúng là B (两个).',
          },
        ],
      },
    ],

    comprehensiveExercises: {
      pageNumber: '059 – 060',
      wordBank: {
        instructionZh: '选词填空。',
        instructionVi: 'Chọn từ thích hợp điền vào chỗ trống.',
        bank: [
          { key: 'A', hanzi: '哪儿', pinyin: 'nǎr', meaningVi: 'đâu, chỗ nào' },
          { key: 'B', hanzi: '在', pinyin: 'zài', meaningVi: 'ở, tại' },
          { key: 'C', hanzi: '桌子', pinyin: 'zhuōzi', meaningVi: 'cái bàn' },
          { key: 'D', hanzi: '书店', pinyin: 'shūdiàn', meaningVi: 'hiệu sách' },
          { key: 'E', hanzi: '能', pinyin: 'néng', meaningVi: 'có thể' },
        ],
        items: [
          {
            id: 'l8-wb-1',
            promptZh: '胡医生的爸爸____医院工作。',
            promptVi: 'Bố của bác sĩ Hồ làm việc ____ bệnh viện.',
            correctKeys: ['B'],
            explanationVi:
              'Cấu trúc giới từ “在 + Địa điểm + Động từ” biểu thị nơi diễn ra hành động: “在医院工作” (làm việc ở bệnh viện). Đáp án đúng là B (在).',
          },
          {
            id: 'l8-wb-2',
            promptZh: '我下午两点____到学校。',
            promptVi: '2 giờ chiều tôi ____ đến trường.',
            correctKeys: ['E'],
            explanationVi:
              'Động từ năng nguyện “能” đặt trước động từ “到” để biểu thị khả năng/điều kiện đến được: “能到学校”. Đáp án đúng là E (能).',
          },
          {
            id: 'l8-wb-3',
            promptZh: '陈天中：小猫在____呢？\n白家月：小猫在____下。',
            promptVi: 'Trần Thiên Trung: Chú mèo con đang ở ____ thế?\nBạch Gia Nguyệt: Chú mèo con ở dưới ____.',
            correctKeys: ['A', 'C'],
            explanationVi:
              'Câu hỏi vị trí dùng đại từ nghi vấn A (哪儿 - đâu): “小猫在哪儿呢？”. Câu trả lời dùng danh từ C (桌子 - cái bàn) kết hợp phương vị từ “下”: “小猫在桌子下。” (ở dưới bàn).',
          },
          {
            id: 'l8-wb-4',
            promptZh: '白家月：我们去____，你去吗？\n李文：我现在有事，不能去。',
            promptVi: 'Bạch Gia Nguyệt: Chúng mình đi ____, cậu đi không?\nLý Văn: Bây giờ mình có việc rồi, không đi được.',
            correctKeys: ['D'],
            explanationVi:
              'Sau động từ “去” cần một danh từ chỉ địa điểm phù hợp trong khung từ: D (书店 - hiệu sách).',
          },
        ],
      },
      pictureComplete: {
        instructionZh: '用本课新学的词语和语言点描述图片。',
        instructionVi: 'Dùng các từ ngữ và điểm ngữ pháp mới học trong bài để mô tả hình ảnh.',
        items: [
          {
            id: 'l8-pc-1',
            crop: picture(60, 'words07', 5, 'Hai bác sĩ mặc áo blouse trắng tại bệnh viện (医生在医院工作)'),
            templateZh: '医生____。',
            templateVi: 'Bác sĩ ____.',
            hintWords: ['在医院工作', '非常忙'],
            blankAcceptedAnswers: [['在医院工作', '非常忙', '很忙', '在医院上班']],
            sampleFullZh: '医生在医院工作。',
            sampleFullPinyin: 'Yīshēng zài yīyuàn gōngzuò.',
            sampleFullVi: 'Bác sĩ làm việc ở bệnh viện.',
          },
          {
            id: 'l8-pc-2',
            crop: picture(60, 'words07', 2, 'Không gian bên trong hiệu sách (书店里)'),
            templateZh: '我们在____见吧。',
            templateVi: 'Chúng mình gặp nhau ở ____ nhé.',
            hintWords: ['书店', '书店里', '书店前'],
            blankAcceptedAnswers: [['书店', '书店里', '书店前', '学校书店', '学校书店前']],
            sampleFullZh: '我们在书店里见吧。',
            sampleFullPinyin: 'Wǒmen zài shūdiàn li jiàn ba.',
            sampleFullVi: 'Chúng mình gặp nhau ở trong hiệu sách nhé.',
          },
          {
            id: 'l8-pc-3',
            crop: picture(60, 'words07', 7, 'Người phụ nữ chọn mua rau củ trong siêu thị (去超市买菜)'),
            templateZh: '你____去____吗？',
            templateVi: 'Bạn ____ đi ____ không?',
            hintWords: ['能', '想', '超市', '买菜', '超市买菜'],
            blankAcceptedAnswers: [
              ['能', '想'],
              ['超市', '超市买菜', '买菜', '超市买东西'],
            ],
            sampleFullZh: '你能去超市买菜吗？',
            sampleFullPinyin: 'Nǐ néng qù chāoshì mǎi cài ma?',
            sampleFullVi: 'Bạn có thể đi siêu thị mua rau không?',
          },
          {
            id: 'l8-pc-4',
            crop: picture(60, 'words07', 8, 'Chú mèo con ngồi trên bàn cạnh bình hoa hướng dương (桌子上有一只小猫)'),
            templateZh: '桌子上____。',
            templateVi: 'Trên bàn ____.',
            hintWords: ['有一只小猫', '有小猫'],
            blankAcceptedAnswers: [['有一只小猫', '有小猫', '有一只漂亮的小猫']],
            sampleFullZh: '桌子上有一只小猫。',
            sampleFullPinyin: 'Zhuōzi shàng yǒu yì zhī xiǎo māo.',
            sampleFullVi: 'Trên bàn có một chú mèo con.',
          },
        ],
      },
    },

    classroomActivity: {
      pageNumber: 60,
      modeZh: '双人活动',
      modeEn: 'Pair Work',
      modeVi: 'Hoạt động theo cặp',
      instructionZh: '两人一组，使用以下词语对话。',
      instructionEn: 'Work in pairs and use the following words/phrases to create a dialogue.',
      instructionVi: 'Làm việc theo cặp, sử dụng các từ ngữ cho sẵn dưới đây để tạo đoạn hội thoại.',
      exampleLines: [
        {
          speaker: 'A',
          zh: '你的手机在哪儿？',
          pinyin: 'Nǐ de shǒujī zài nǎr?',
          vi: 'Điện thoại của bạn ở đâu?',
        },
        {
          speaker: 'B',
          zh: '我的手机在桌子上。你的手机呢？',
          pinyin: 'Wǒ de shǒujī zài zhuōzi shàng. Nǐ de shǒujī ne?',
          vi: 'Điện thoại của mình ở trên bàn. Còn điện thoại của bạn thì sao?',
        },
        {
          speaker: 'A',
          zh: '我的手机在家里。',
          pinyin: 'Wǒ de shǒujī zài jiā li.',
          vi: 'Điện thoại của mình ở trong nhà.',
        },
      ],
      prompts: [
        { zh: '哪儿', pinyin: 'nǎr', vi: 'đâu, chỗ nào' },
        { zh: '东西', pinyin: 'dōngxi', vi: 'đồ đạc, thứ' },
        { zh: '呢', pinyin: 'ne', vi: 'trợ từ ngữ khí (hỏi tắt / xác nhận sự thật)' },
        { zh: '下', pinyin: 'xià', vi: 'bên dưới' },
        { zh: '小猫', pinyin: 'xiǎo māo', vi: 'mèo con' },
        { zh: '吃', pinyin: 'chī', vi: 'ăn' },
        { zh: '在', pinyin: 'zài', vi: 'ở, tại' },
      ],
      imageCrop: diagram(60, { kind: 'location' }, 'Danh sách từ gợi ý và ví dụ hội thoại của Tiểu Ngữ (课堂活动)'),
    },
  },
};
