import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L10_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 10,
  imageFolder: 'hsk3-wb-lesson10',
  titleZh: '你明天再把书还给我',
  titlePinyin: 'Nǐ míngtiān zài bǎ shū huán gěi wǒ',
  titleEn: 'You can return the book to me tomorrow',
  titleVi: 'Ngày mai bạn hãy trả sách lại cho tôi',
  pageRange: '085–093',
  audioSrc: '/audio/hsk3-wb/lesson-10.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 10 (Câu 1–10 · Trang 087–088)',

  /* ===================== 小语讲堂 (Trang 085–086) ===================== */
  similarPair: {
    charA: '炼',
    charAPinyin: 'liàn',
    charB: '练',
    charBPinyin: 'liàn',
    diffHintVi:
      '“炼” có bộ Hỏa (火) bên trái — nghĩa là tôi luyện, rèn luyện (锻炼 rèn luyện thân thể); “练” có bộ Mịch (纟) bên trái — nghĩa là luyện tập, thực hành (练习 bài tập, luyện tập).',
    wordsA: ['锻炼'],
    sentenceA: '他每天早上都锻炼身体。',
    sentenceAVi: 'Mỗi sáng anh ấy đều rèn luyện thân thể.',
    wordsB: ['练习'],
    sentenceB: '这本书上还有几个练习。',
    sentenceBVi: 'Trên cuốn sách này vẫn còn mấy bài tập nữa.',
  },

  polyphonic: {
    char: '要',
    readings: [
      {
        wordZh: '要求',
        pinyin: 'yāoqiú',
        meaningVi: 'yêu cầu',
        sentenceZh: '老师要求我们明天把作业做完。',
        sentenceVi: 'Thầy giáo yêu cầu chúng tôi ngày mai phải làm xong bài tập.',
      },
      {
        wordZh: '需要',
        pinyin: 'xūyào',
        meaningVi: 'cần, cần phải',
        sentenceZh: '我们需要把这些句子写在本子上。',
        sentenceVi: 'Chúng ta cần chép những câu này vào vở.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '学习场景',
      themeEn: 'Learning Scenarios',
      themeVi: 'Bối cảnh học tập',
      words: ['课本', '课文', '笔记', '铅笔', '纸', '页', '作业', '句子', '黑板', '办公室', '年级'],
    },
    {
      themeZh: '课程学科',
      themeEn: 'Courses and Subjects',
      themeVi: 'Môn học & Chuyên ngành',
      words: ['历史', '数学', '外语', '中文', '体育', '音乐'],
    },
    {
      themeZh: '学习行为',
      themeEn: 'Learning Behaviors',
      themeVi: 'Hoạt động học tập',
      words: ['认真', '努力', '差', '清楚', '难', '明白', '考试', '成绩', '提高', '要求', '复习', '讲', '读', '遍'],
    },
  ],

  wordBankDetails: [
    {
      zh: '课本',
      pinyin: 'kèběn',
      pos: 'n.',
      meaningVi: 'sách giáo khoa',
      collocationZh: '历史课本',
      exampleZh: '请同学们打开课本，看第15页。',
      dialogueA: '你的历史课本在哪儿？',
      dialogueB: '我把它放在书包里了。',
    },
    {
      zh: '课文',
      pinyin: 'kèwén',
      pos: 'n.',
      meaningVi: 'bài khóa',
      collocationZh: '读课文',
      exampleZh: '老师让我们读一遍课文。',
      dialogueA: '写作业以前，你先复习一遍课文。',
      dialogueB: '我已经复习完了。',
    },
    {
      zh: '铅笔',
      pinyin: 'qiānbǐ',
      pos: 'n.',
      meaningVi: 'bút chì',
      collocationZh: '黑色铅笔',
      exampleZh: '考试结束我就把铅笔还给你。',
      dialogueA: '我的铅笔找不到了，你还有铅笔吗？',
      dialogueB: '有，你用我的吧。',
    },
  ],

  /* ===================== 模拟测练 · 一、听力 (Trang 087–088) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 87, x: 22.8, y: 34.8, w: 20.8, h: 9.6, alt: 'Thời khóa biểu các môn học' },
        captionVi: 'Thời khóa biểu các môn học (Toán, Lịch sử, Ngoại ngữ...)',
      },
      {
        key: 'B',
        crop: { page: 87, x: 62.0, y: 34.8, w: 20.8, h: 8.8, alt: 'Nữ sinh đang làm bài thi trong lớp' },
        captionVi: 'Nữ sinh đang làm bài thi trong lớp',
      },
      {
        key: 'C',
        crop: { page: 87, x: 22.8, y: 46.5, w: 20.8, h: 8.8, alt: 'Học sinh đứng ở cửa lớp nói chuyện với cô giáo' },
        captionVi: 'Học sinh đứng trước cửa lớp chờ thầy/cô giáo',
      },
      {
        key: 'D',
        crop: { page: 87, x: 62.0, y: 46.5, w: 20.8, h: 8.8, alt: 'Nhân viên nữ đang nghe điện thoại' },
        captionVi: 'Cô gái đang nghe điện thoại (Ví dụ)',
      },
    ],

    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '你今天除了数学课，还上什么课？',
            pinyin: 'Nǐ jīntiān chúle shùxué kè, hái shàng shénme kè?',
            vi: 'Hôm nay ngoài tiết Toán ra, bạn còn học tiết gì nữa?',
          },
          {
            speaker: '男',
            zh: '上午还有历史课和外语课。',
            pinyin: 'Shàngwǔ hái yǒu lìshǐ kè hé wàiyǔ kè.',
            vi: 'Buổi sáng còn có tiết Lịch sử và tiết Ngoại ngữ.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '今天中文考试难不难？',
            pinyin: 'Jīntiān Zhōngwén kǎoshì nán bu nán?',
            vi: 'Bài thi tiếng Trung hôm nay có khó không?',
          },
          {
            speaker: '女',
            zh: '有点儿难，有几个题我没看懂，不知道写对了没有。',
            pinyin: 'Yǒudiǎnr nán, yǒu jǐ gè tí wǒ méi kàndǒng, bù zhīdào xiěduì le méiyǒu.',
            vi: 'Hơi khó một chút, có mấy câu tôi đọc không hiểu, không biết có viết đúng không nữa.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '你为什么在教室门口站着？',
            pinyin: 'Nǐ wèishénme zài jiàoshì ménkǒu zhànzhe?',
            vi: 'Tại sao bạn lại đứng ở cửa lớp học thế?',
          },
          {
            speaker: '男',
            zh: '我在等王老师呢，我要把课本还给他。',
            pinyin: 'Wǒ zài děng Wáng lǎoshī ne, wǒ yào bǎ kèběn huán gěi tā.',
            vi: 'Tôi đang đợi thầy Vương, tôi muốn trả sách giáo khoa lại cho thầy.',
          },
        ],
        correctKey: 'C',
      },
    ],

    part2: [
      {
        num: 4,
        lines: [
          {
            speaker: '男',
            zh: '你是怎么提高历史成绩的？你每天读历史书吗？',
            pinyin: 'Nǐ shì zěnme tígāo lìshǐ chéngjì de? Nǐ měitiān dú lìshǐ shū ma?',
            vi: 'Bạn nâng cao thành tích môn Lịch sử bằng cách nào vậy? Bạn đọc sách lịch sử mỗi ngày à?',
          },
          {
            speaker: '女',
            zh: '我没时间每天读历史书，但是我上课会认真听课，也会认真记笔记。',
            pinyin: 'Wǒ méi shíjiān měitiān dú lìshǐ shū, dànshì wǒ shàngkè huì rènzhēn tīngkè, yě huì rènzhēn jì bǐjì.',
            vi: 'Tôi không có thời gian đọc sách lịch sử mỗi ngày, nhưng lên lớp tôi nghe giảng rất chăm chú và cũng ghi chép cẩn thận.',
          },
        ],
        questionZh: '女的是怎么提高历史成绩的？',
        questionPinyin: 'Nǚ de shì zěnme tígāo lìshǐ chéngjì de?',
        questionVi: 'Người nữ nâng cao thành tích môn Lịch sử bằng cách nào?',
        options: [
          { key: 'A', zh: '每天读历史书', pinyin: 'měitiān dú lìshǐ shū', vi: 'Đọc sách lịch sử mỗi ngày' },
          { key: 'B', zh: '上课认真听课', pinyin: 'shàngkè rènzhēn tīngkè', vi: 'Chăm chú nghe giảng trên lớp' },
          { key: 'C', zh: '看同学的笔记', pinyin: 'kàn tóngxué de bǐjì', vi: 'Xem vở ghi chép của bạn học' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '今天数学考试的第一题太难了，你做对了吗？',
            pinyin: 'Jīntiān shùxué kǎoshì de dì-yī tí tài nán le, nǐ zuòduì le ma?',
            vi: 'Câu đầu tiên của bài thi Toán hôm nay khó quá, bạn làm đúng không?',
          },
          {
            speaker: '男',
            zh: '我觉得不太难，我做对了。老师上课讲过，我昨天把笔记复习了一遍。',
            pinyin: 'Wǒ juéde bú tài nán, wǒ zuòduì le. Lǎoshī shàngkè jiǎngguo, wǒ zuótiān bǎ bǐjì fùxí le yí biàn.',
            vi: 'Tôi thấy không khó lắm, tôi làm đúng rồi. Thầy giáo đã giảng trên lớp, hôm qua tôi đã ôn lại vở ghi một lượt.',
          },
        ],
        questionZh: '关于那个题，可以知道什么？',
        questionPinyin: 'Guānyú nàge tí, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về câu hỏi đó?',
        options: [
          { key: 'A', zh: '老师没讲过', pinyin: 'lǎoshī méi jiǎngguo', vi: 'Thầy giáo chưa từng giảng qua' },
          { key: 'B', zh: '女的做对了', pinyin: 'nǚ de zuòduì le', vi: 'Người nữ đã làm đúng' },
          { key: 'C', zh: '男的觉得不太难', pinyin: 'nán de juéde bú tài nán', vi: 'Người nam thấy không khó lắm' },
        ],
        correctKey: 'C',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '听说这次考试你考得很好。',
            pinyin: 'Tīngshuō zhè cì kǎoshì nǐ kǎo de hěn hǎo.',
            vi: 'Nghe nói kỳ thi lần này bạn thi rất tốt.',
          },
          {
            speaker: '女',
            zh: '在老师的帮助下，我的成绩提高了不少。',
            pinyin: 'Zài lǎoshī de bāngzhù xià, wǒ de chéngjì tígāo le bùshǎo.',
            vi: 'Nhờ sự giúp đỡ của thầy cô, thành tích của tôi đã tiến bộ không ít.',
          },
          {
            speaker: '男',
            zh: '为了准备这次考试，你每天复习多长时间？',
            pinyin: 'Wèile zhǔnbèi zhè cì kǎoshì, nǐ měitiān fùxí duō cháng shíjiān?',
            vi: 'Để chuẩn bị cho kỳ thi này, mỗi ngày bạn ôn tập bao lâu?',
          },
          {
            speaker: '女',
            zh: '差不多三个小时。',
            pinyin: 'Chàbuduō sān gè xiǎoshí.',
            vi: 'Khoảng ba tiếng đồng hồ.',
          },
        ],
        questionZh: '关于女的，可以知道什么？',
        questionPinyin: 'Guānyú nǚ de, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về người nữ?',
        options: [
          { key: 'A', zh: '考得不好', pinyin: 'kǎo de bù hǎo', vi: 'Thi không tốt' },
          { key: 'B', zh: '没准备考试', pinyin: 'méi zhǔnbèi kǎoshì', vi: 'Không chuẩn bị cho kỳ thi' },
          { key: 'C', zh: '每天都复习', pinyin: 'měitiān dōu fùxí', vi: 'Ngày nào cũng ôn tập' },
        ],
        correctKey: 'C',
      },
    ],

    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '张明在学习上总是很认真，他每天做完作业以后，还要再检查一遍。',
            pinyin: 'Zhāng Míng zài xuéxí shàng zǒngshì hěn rènzhēn, tā měitiān zuòwán zuòyè yǐhòu, hái yào zài jiǎnchá yí biàn.',
            vi: 'Trương Minh luôn rất chăm chỉ trong học tập, mỗi ngày sau khi làm xong bài tập, cậu ấy còn kiểm tra lại một lần nữa.',
          },
        ],
        questionZh: '关于张明，可以知道什么？',
        questionPinyin: 'Guānyú Zhāng Míng, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về Trương Minh?',
        options: [
          { key: 'A', zh: '学习很认真', pinyin: 'xuéxí hěn rènzhēn', vi: 'Học tập rất chăm chỉ' },
          { key: 'B', zh: '不常写作业', pinyin: 'bù cháng xiě zuòyè', vi: 'Không thường xuyên làm bài tập' },
          { key: 'C', zh: '让妈妈检查作业', pinyin: 'ràng māma jiǎnchá zuòyè', vi: 'Nhờ mẹ kiểm tra bài tập' },
        ],
        correctKey: 'A',
      },
      {
        num: 8,
        lines: [
          {
            zh: '我最喜欢中文课。在中文课上，老师会给我们讲中国历史，还会教我们唱中文歌。',
            pinyin: 'Wǒ zuì xǐhuan Zhōngwén kè. Zài Zhōngwén kè shàng, lǎoshī huì gěi wǒmen jiǎng Zhōngguó lìshǐ, hái huì jiāo wǒmen chàng Zhōngwén gē.',
            vi: 'Tôi thích nhất là tiết tiếng Trung. Trong tiết tiếng Trung, thầy cô sẽ kể cho chúng tôi nghe lịch sử Trung Quốc, còn dạy chúng tôi hát bài hát tiếng Trung nữa.',
          },
        ],
        questionZh: '中文老师上课会教什么？',
        questionPinyin: 'Zhōngwén lǎoshī shàngkè huì jiāo shénme?',
        questionVi: 'Giáo viên tiếng Trung sẽ dạy gì trên lớp?',
        options: [
          { key: 'A', zh: '画画', pinyin: 'huàhuà', vi: 'Vẽ tranh' },
          { key: 'B', zh: '中文歌', pinyin: 'Zhōngwén gē', vi: 'Bài hát tiếng Trung' },
          { key: 'C', zh: '中国电影', pinyin: 'Zhōngguó diànyǐng', vi: 'Phim Trung Quốc' },
        ],
        correctKey: 'B',
      },
      {
        num: 9,
        lines: [
          {
            zh: '姐姐今年高三，为了考一个好大学，她学习很认真。她每天早上六点起床，七点到学校，晚上七点才回家。吃完晚饭后，她还要看两个小时的书。在姐姐的影响下，弟弟学习也越来越认真，每天做完作业都要读十几页书。他说，希望也能跟姐姐一样，努力学习，得到一个好成绩。',
            pinyin:
              'Jiějie jīnnián gāosān, wèile kǎo yí gè hǎo dàxué, tā xuéxí hěn rènzhēn. Tā měitiān zǎoshang liù diǎn qǐchuáng, qī diǎn dào xuéxiào, wǎnshang qī diǎn cái huíjiā. Chīwán wǎnfàn hòu, tā hái yào kàn liǎng gè xiǎoshí de shū. Zài jiějie de yǐngxiǎng xià, dìdi xuéxí yě yuèláiyuè rènzhēn, měitiān zuòwán zuòyè dōu yào dú shí jǐ yè shū. Tā shuō, xīwàng yě néng gēn jiějie yíyàng, nǔlì xuéxí, dédào yí gè hǎo chéngjì.',
            vi: 'Chị gái năm nay học lớp 12, để thi đỗ một trường đại học tốt, chị ấy học tập rất chăm chỉ. Mỗi ngày chị dậy lúc 6 giờ sáng, 7 giờ đến trường, 7 giờ tối mới về nhà. Ăn tối xong chị còn đọc sách thêm hai tiếng. Dưới ảnh hưởng của chị gái, em trai học cũng ngày càng nghiêm túc, mỗi ngày làm xong bài tập đều đọc hơn chục trang sách. Em nói hy vọng cũng có thể giống chị, nỗ lực học tập để đạt thành tích tốt.',
          },
        ],
        questionZh: '关于姐姐，可以知道什么？',
        questionPinyin: 'Guānyú jiějie, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về chị gái?',
        options: [
          { key: 'A', zh: '不爱看书', pinyin: 'bú ài kànshū', vi: 'Không thích đọc sách' },
          { key: 'B', zh: '学习认真', pinyin: 'xuéxí rènzhēn', vi: 'Học tập chăm chỉ, nghiêm túc' },
          { key: 'C', zh: '每天很早回家', pinyin: 'měitiān hěn zǎo huíjiā', vi: 'Ngày nào cũng về nhà rất sớm' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        lines: [
          {
            zh: '姐姐今年高三，为了考一个好大学，她学习很认真。她每天早上六点起床，七点到学校，晚上七点才回家。吃完晚饭后，她还要看两个小时的书。在姐姐的影响下，弟弟学习也越来越认真，每天做完作业都要读十几页书。他说，希望也能跟姐姐一样，努力学习，得到一个好成绩。',
            pinyin:
              'Jiějie jīnnián gāosān, wèile kǎo yí gè hǎo dàxué, tā xuéxí hěn rènzhēn. Tā měitiān zǎoshang liù diǎn qǐchuáng, qī diǎn dào xuéxiào, wǎnshang qī diǎn cái huíjiā. Chīwán wǎnfàn hòu, tā hái yào kàn liǎng gè xiǎoshí de shū. Zài jiějie de yǐngxiǎng xià, dìdi xuéxí yě yuèláiyuè rènzhēn, měitiān zuòwán zuòyè dōu yào dú shí jǐ yè shū. Tā shuō, xīwàng yě néng gēn jiějie yíyàng, nǔlì xuéxí, dédào yí gè hǎo chéngjì.',
            vi: 'Chị gái năm nay học lớp 12, để thi đỗ một trường đại học tốt, chị ấy học tập rất chăm chỉ. Dưới ảnh hưởng của chị gái, em trai học cũng ngày càng nghiêm túc, mỗi ngày làm xong bài tập đều đọc hơn chục trang sách.',
          },
        ],
        questionZh: '弟弟为什么学习越来越认真？',
        questionPinyin: 'Dìdi wèishénme xuéxí yuèláiyuè rènzhēn?',
        questionVi: 'Tại sao em trai học tập ngày càng chăm chỉ?',
        options: [
          { key: 'A', zh: '快要考试了', pinyin: 'kuàiyào kǎoshì le', vi: 'Sắp đến kỳ thi rồi' },
          { key: 'B', zh: '姐姐影响了他', pinyin: 'jiějie yǐngxiǎng le tā', vi: 'Chị gái đã ảnh hưởng đến cậu ấy' },
          { key: 'C', zh: '考试成绩不好', pinyin: 'kǎoshì chéngjì bù hǎo', vi: 'Kết quả thi không tốt' },
        ],
        correctKey: 'B',
      },
    ],
  },

  /* ===================== 模拟测练 · 二、阅读 (Trang 089–091) ===================== */
  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '我想在出国前提高我的水平。',
        pinyin: 'Wǒ xiǎng zài chūguó qián tígāo wǒ de shuǐpíng.',
        vi: 'Tôi muốn nâng cao trình độ trước khi ra nước ngoài.',
      },
      {
        key: 'B',
        zh: '好主意。在数学上我帮你，历史上你多帮帮我。',
        pinyin: 'Hǎo zhǔyi. Zài shùxué shàng wǒ bāng nǐ, lìshǐ shàng nǐ duō bāngbang wǒ.',
        vi: 'Ý hay đấy. Môn Toán tôi giúp bạn, còn môn Lịch sử bạn giúp tôi nhiều nhé.',
      },
      {
        key: 'C',
        zh: '你把它写在本子上，每天写几遍就记住了。',
        pinyin: 'Nǐ bǎ tā xiě zài běnzi shàng, měitiān xiě jǐ biàn jiù jìzhù le.',
        vi: 'Bạn chép nó vào vở, mỗi ngày viết mấy lượt là sẽ nhớ ngay.',
      },
      {
        key: 'D',
        zh: '他现在就在办公室，咱们一起去吧。',
        pinyin: 'Tā xiànzài jiù zài bàngōngshì, zánmen yìqǐ qù ba.',
        vi: 'Thầy ấy hiện đang ở văn phòng đấy, chúng ta cùng đi đi.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển sang tàu điện ngầm. (Ví dụ)',
      },
      {
        key: 'F',
        zh: '对。我读三年级，她读二年级。',
        pinyin: 'Duì. Wǒ dú sān niánjí, tā dú èr niánjí.',
        vi: 'Đúng vậy. Tôi học lớp 3, em ấy học lớp 2.',
      },
    ],

    part1: [
      {
        num: 11,
        zh: '我有几个问题想问李老师，不知道什么时间合适。',
        pinyin: 'Wǒ yǒu jǐ gè wèntí xiǎng wèn Lǐ lǎoshī, bù zhīdào shénme shíjiān héshì.',
        vi: 'Tôi có mấy câu hỏi muốn hỏi thầy Lý, không biết lúc nào thì tiện.',
        correctKey: 'D',
      },
      {
        num: 12,
        zh: '你为什么每天用这么多时间学外语？',
        pinyin: 'Nǐ wèishénme měitiān yòng zhème duō shíjiān xué wàiyǔ?',
        vi: 'Tại sao mỗi ngày bạn dành nhiều thời gian học ngoại ngữ như vậy?',
        correctKey: 'A',
      },
      {
        num: 13,
        zh: '你和妹妹在一个学校读书吗？',
        pinyin: 'Nǐ hé mèimei zài yí gè xuéxiào dúshū ma?',
        vi: 'Bạn và em gái học cùng một trường phải không?',
        correctKey: 'F',
      },
      {
        num: 14,
        zh: '我总是忘了这个字怎么写。',
        pinyin: 'Wǒ zǒngshì wàngle zhège zì zěnme xiě.',
        vi: 'Tôi cứ hay quên cách viết chữ này.',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '马上就要考试了，咱们一起复习吧。',
        pinyin: 'Mǎshàng jiù yào kǎoshì le, zánmen yìqǐ fùxí ba.',
        vi: 'Sắp thi rồi, chúng ta cùng nhau ôn tập đi.',
        correctKey: 'B',
      },
    ],

    part2WordBank: [
      { key: 'A', zh: '差', pinyin: 'chà', vi: 'kém, tệ' },
      { key: 'B', zh: '要求', pinyin: 'yāoqiú', vi: 'yêu cầu' },
      { key: 'C', zh: '当然', pinyin: 'dāngrán', vi: 'đương nhiên, tất nhiên' },
      { key: 'D', zh: '遇到', pinyin: 'yùdào', vi: 'gặp phải, bắt gặp' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '清楚', pinyin: 'qīngchu', vi: 'rõ ràng' },
    ],

    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '我昨天在学校门口（ ）了以前的体育老师。',
            pinyin: 'Wǒ zuótiān zài xuéxiào ménkǒu (yùdào) le yǐqián de tǐyù lǎoshī.',
            vi: 'Hôm qua ở cổng trường tôi đã gặp thầy giáo thể dục trước đây.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 17,
        lines: [
          {
            zh: '他这次考试考得很（ ），因为没认真复习。',
            pinyin: 'Tā zhè cì kǎoshì kǎo de hěn (chà), yīnwèi méi rènzhēn fùxí.',
            vi: 'Kỳ thi lần này anh ấy thi rất kém, vì không ôn tập cẩn thận.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 18,
        lines: [
          {
            zh: '我在教室外面，听不（ ）老师说什么。',
            pinyin: 'Wǒ zài jiàoshì wàimiàn, tīng bu (qīngchu) lǎoshī shuō shénme.',
            vi: 'Tôi đứng ngoài lớp học nên nghe không rõ thầy giáo nói gì.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你能帮我把这本书还给李老师吗？',
            pinyin: 'Nǐ néng bāng wǒ bǎ zhè běn shū huán gěi Lǐ lǎoshī ma?',
            vi: 'Bạn có thể giúp tôi trả cuốn sách này lại cho thầy Lý không?',
          },
          {
            speaker: 'B',
            zh: '（ ）可以。',
            pinyin: '(Dāngrán) kěyǐ.',
            vi: 'Tất nhiên là được rồi.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '老师（ ）我们明天把错题本拿给他。',
            pinyin: 'Lǎoshī (yāoqiú) wǒmen míngtiān bǎ cuòtíběn ná gěi tā.',
            vi: 'Thầy giáo yêu cầu chúng ta ngày mai mang vở chữa bài sai đưa cho thầy.',
          },
          {
            speaker: 'B',
            zh: '我的错题太多了，今天晚上一定写不完。',
            pinyin: 'Wǒ de cuòtí tài duō le, jīntiān wǎnshang yídìng xiě bu wán.',
            vi: 'Câu sai của tôi nhiều quá, tối nay chắc chắn viết không xong.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part3: [
      {
        num: 21,
        passageZh:
          '张老师教我们外语。他上课讲得很清楚，还常在休息的时候让我们听音乐，同学们都很喜欢他。',
        passagePinyin:
          'Zhāng lǎoshī jiāo wǒmen wàiyǔ. Tā shàngkè jiǎng de hěn qīngchu, hái cháng zài xiūxi de shíhou ràng wǒmen tīng yīnyuè, tóngxuémen dōu hěn xǐhuan tā.',
        passageVi:
          'Thầy Trương dạy chúng tôi môn Ngoại ngữ. Thầy giảng bài rất rõ ràng, lại thường cho chúng tôi nghe nhạc vào giờ nghỉ, các bạn học sinh đều rất quý thầy.',
        questionZh: '关于张老师，可以知道什么？',
        questionPinyin: 'Guānyú Zhāng lǎoshī, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về thầy Trương?',
        options: [
          { key: 'A', zh: '他教音乐', pinyin: 'tā jiāo yīnyuè', vi: 'Thầy ấy dạy Âm nhạc' },
          { key: 'B', zh: '他上课听音乐', pinyin: 'tā shàngkè tīng yīnyuè', vi: 'Thầy ấy nghe nhạc trong giờ học' },
          { key: 'C', zh: '学生都很喜欢他', pinyin: 'xuésheng dōu hěn xǐhuan tā', vi: 'Học sinh đều rất yêu quý thầy' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh:
          '今天有历史课，但是我忘了带历史课本。上课时，我和同学一起看书、做练习，有点儿不方便。下次我一定会记得带。',
        passagePinyin:
          'Jīntiān yǒu lìshǐ kè, dànshì wǒ wàngle dài lìshǐ kèběn. Shàngkè shí, wǒ hé tóngxué yìqǐ kànshū, zuò liànxí, yǒudiǎnr bù fāngbiàn. Xià cì wǒ yídìng huì jìde dài.',
        passageVi:
          'Hôm nay có tiết Lịch sử, nhưng tôi quên mang sách giáo khoa Lịch sử. Khi lên lớp, tôi phải xem sách và làm bài tập chung với bạn, hơi bất tiện. Lần sau tôi nhất định sẽ nhớ mang theo.',
        questionZh: '他今天怎么了？',
        questionPinyin: 'Tā jīntiān zěnme le?',
        questionVi: 'Hôm nay anh ấy gặp chuyện gì?',
        options: [
          { key: 'A', zh: '没带课本', pinyin: 'méi dài kèběn', vi: 'Không mang sách giáo khoa' },
          { key: 'B', zh: '没做练习', pinyin: 'méi zuò liànxí', vi: 'Không làm bài tập' },
          { key: 'C', zh: '没上历史课', pinyin: 'méi shàng lìshǐ kè', vi: 'Không học tiết Lịch sử' },
        ],
        correctKey: 'A',
      },
      {
        num: 23,
        passageZh:
          '昨天作业里的几个错题我不太明白，想问问李老师。进办公室的时候，李老师正在给别的同学讲题，我站在旁边听了一会儿，发现我想问的句子跟这几个同学一样。李老师讲得很清楚，听完我们都明白了。我把作业本放进书包里，高高兴兴地走出了办公室。',
        passagePinyin:
          'Zuótiān zuòyè lǐ de jǐ gè cuòtí wǒ bú tài míngbai, xiǎng wènwen Lǐ lǎoshī. Jìn bàngōngshì de shíhou, Lǐ lǎoshī zhèngzài gěi biéde tóngxué jiǎngtí, wǒ zhàn zài pángbiān tīng le yíhuìr, fāxiàn wǒ xiǎng wèn de jùzi gēn zhè jǐ gè tóngxué yíyàng. Lǐ lǎoshī jiǎng de hěn qīngchu, tīngwán wǒmen dōu míngbai le. Wǒ bǎ zuòyèběn fàngjìn shūbāo lǐ, gāogāoxìngxìng de zǒuchū le bàngōngshì.',
        passageVi:
          'Có mấy câu sai trong bài tập hôm qua tôi chưa hiểu lắm, muốn đi hỏi thầy Lý. Lúc bước vào văn phòng, thầy Lý đang giảng bài cho các bạn khác, tôi đứng bên cạnh nghe một lúc thì phát hiện câu mình muốn hỏi giống hệt các bạn ấy. Thầy Lý giảng rất dễ hiểu, nghe xong chúng tôi đều hiểu cả. Tôi cất vở bài tập vào cặp rồi vui vẻ bước ra khỏi văn phòng.',
        questionZh: '他为什么去找李老师？',
        questionPinyin: 'Tā wèishénme qù zhǎo Lǐ lǎoshī?',
        questionVi: 'Tại sao cậu ấy đi tìm thầy Lý?',
        options: [
          { key: 'A', zh: '他想找作业本', pinyin: 'tā xiǎng zhǎo zuòyèběn', vi: 'Cậu ấy muốn tìm vở bài tập' },
          { key: 'B', zh: '他有不明白的题', pinyin: 'tā yǒu bù míngbai de tí', vi: 'Cậu ấy có câu hỏi chưa hiểu' },
          { key: 'C', zh: '李老师要给他讲题', pinyin: 'Lǐ lǎoshī yào gěi tā jiǎngtí', vi: 'Thầy Lý bảo đến giảng bài cho cậu ấy' },
        ],
        correctKey: 'B',
      },
      {
        num: 24,
        passageZh:
          '昨天作业里的几个错题我不太明白，想问问李老师。进办公室的时候，李老师正在给别的同学讲题，我站在旁边听了一会儿，发现我想问的句子跟这几个同学一样。李老师讲得很清楚，听完我们都明白了。我把作业本放进书包里，高高兴兴地走出了办公室。',
        passagePinyin:
          'Zuótiān zuòyè lǐ de jǐ gè cuòtí wǒ bú tài míngbai, xiǎng wènwen Lǐ lǎoshī. Jìn bàngōngshì de shíhou, Lǐ lǎoshī zhèngzài gěi biéde tóngxué jiǎngtí, wǒ zhàn zài pángbiān tīng le yíhuìr, fāxiàn wǒ xiǎng wèn de jùzi gēn zhè jǐ gè tóngxué yíyàng. Lǐ lǎoshī jiǎng de hěn qīngchu, tīngwán wǒmen dōu míngbai le. Wǒ bǎ zuòyèběn fàngjìn shūbāo lǐ, gāogāoxìngxìng de zǒuchū le bàngōngshì.',
        passageVi:
          'Lúc bước vào văn phòng, thầy Lý đang giảng bài cho các bạn học sinh khác. Thầy giảng rất rõ ràng nên nghe xong mọi người đều hiểu.',
        questionZh: '关于李老师，可以知道什么？',
        questionPinyin: 'Guānyú Lǐ lǎoshī, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về thầy Lý?',
        options: [
          { key: 'A', zh: '在上课', pinyin: 'zài shàngkè', vi: 'Đang dạy trên lớp' },
          { key: 'B', zh: '在教室里等他', pinyin: 'zài jiàoshì lǐ děng tā', vi: 'Đang đợi cậu ấy trong lớp học' },
          { key: 'C', zh: '在给学生讲题', pinyin: 'zài gěi xuésheng jiǎngtí', vi: 'Đang giảng bài cho học sinh' },
        ],
        correctKey: 'C',
      },
    ],
  },

  /* ===================== 模拟测练 · 三、书写 (Trang 092–093) ===================== */
  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '她一般（',
        afterBlankZh: '）这些东西放在桌子上。',
        targetPinyin: 'bǎ',
        fullPinyin: 'Tā yìbān bǎ zhèxiē dōngxi fàng zài zhuōzi shàng.',
        meaningVi: 'Cô ấy thường để những thứ này trên bàn.',
        answerChar: '把',
      },
      {
        num: 26,
        beforeBlankZh: '老师要求我们这个星期就开始（',
        afterBlankZh: '）习。',
        targetPinyin: 'fù',
        fullPinyin: 'Lǎoshī yāoqiú wǒmen zhège xīngqī jiù kāishǐ fùxí.',
        meaningVi: 'Thầy giáo yêu cầu chúng tôi tuần này đã phải bắt đầu ôn tập.',
        answerChar: '复',
      },
      {
        num: 27,
        beforeBlankZh: '这（',
        afterBlankZh: '）话我没听懂，请你再说一遍。',
        targetPinyin: 'jù',
        fullPinyin: 'Zhè jù huà wǒ méi tīngdǒng, qǐng nǐ zài shuō yí biàn.',
        meaningVi: 'Câu nói này tôi nghe chưa hiểu, phiền bạn nói lại một lần nữa.',
        answerChar: '句',
      },
    ],

    part2: [
      {
        num: 28,
        givenWord: '努力',
        givenWordPinyin: 'nǔlì',
        givenWordVi: 'nỗ lực, cố gắng',
        crop: { page: 93, x: 16.2, y: 42.6, w: 18.8, h: 10.8, alt: 'Các học sinh giơ tay phát biểu trong lớp' },
        sampleSentenceZh: '同学们上课学习都很努力。',
        sampleSentencePinyin: 'Tóngxuémen shàngkè xuéxí dōu hěn nǔlì.',
        sampleSentenceVi: 'Các bạn học sinh học tập trên lớp đều rất nỗ lực.',
      },
      {
        num: 29,
        givenWord: '后年',
        givenWordPinyin: 'hòunián',
        givenWordVi: 'năm kia (hai năm nữa)',
        crop: { page: 93, x: 16.2, y: 58.3, w: 18.8, h: 10.9, alt: 'Các sinh viên đeo ba lô đi trong khuôn viên trường' },
        sampleSentenceZh: '他们后年就要大学毕业了。',
        sampleSentencePinyin: 'Tāmen hòunián jiù yào dàxué bìyè le.',
        sampleSentenceVi: 'Năm kia họ sẽ tốt nghiệp đại học rồi.',
      },
      {
        num: 30,
        givenWord: '对话',
        givenWordPinyin: 'duìhuà',
        givenWordVi: 'hội thoại, đối thoại',
        crop: { page: 93, x: 16.2, y: 74.2, w: 18.8, h: 10.9, alt: 'Hai cô gái ngồi trên ghế sofa trò chuyện vui vẻ' },
        sampleSentenceZh: '她们坐在沙发上练习对话。',
        sampleSentencePinyin: 'Tāmen zuò zài shāfā shàng liànxí duìhuà.',
        sampleSentenceVi: 'Họ ngồi trên ghế sofa luyện tập hội thoại.',
      },
    ],
  },
};
