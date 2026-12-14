import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L18_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 18,
  imageFolder: 'hsk3-wb-lesson18',
  titleZh: '我学会了包饺子',
  titlePinyin: 'Wǒ xuéhuì le bāo jiǎozi',
  titleEn: "I've learned how to make jiaozi",
  titleVi: 'Tôi đã học được cách gói sủi cảo rồi',
  pageRange: '157–165',
  audioSrc: '/audio/hsk3-wb/lesson-18.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 18 (Câu 1–10 · Trang 159–160)',

  /* ===================== 小语讲堂 (Trang 157–158) ===================== */
  similarPair: {
    charA: '日',
    charAPinyin: 'rì',
    charB: '目',
    charBPinyin: 'mù',
    diffHintVi:
      'Chữ 日 (rì – mặt trời, ngày) có 1 nét ngang ở giữa; chữ 目 (mù – mắt, tiết mục) có 2 nét ngang ở giữa.',
    wordsA: ['日', '节日', '工作日'],
    sentenceA: '春节是中国最重要的节日。',
    sentenceAVi: 'Tết Nguyên đán là ngày lễ quan trọng nhất của Trung Quốc.',
    wordsB: ['目', '节目'],
    sentenceB: '你要表演什么节目？',
    sentenceBVi: 'Bạn định biểu diễn tiết mục gì?',
  },

  polyphonic: {
    char: '得',
    readings: [
      {
        wordZh: '得到',
        pinyin: 'dédào',
        meaningVi: 'đạt được, nhận được (得 đọc dé)',
        sentenceZh: '只要你努力，下次考试就一定能得到好成绩。',
        sentenceVi: 'Chỉ cần bạn cố gắng, kỳ thi lần sau nhất định có thể đạt được thành tích tốt.',
      },
      {
        wordZh: '懂得',
        pinyin: 'dǒngde',
        meaningVi: 'hiểu được, biết được (得 đọc de: thanh nhẹ)',
        sentenceZh: '从那时起，我就懂得了帮助别人就是帮助自己。',
        sentenceVi: 'Từ lúc đó, tôi đã hiểu ra rằng giúp đỡ người khác chính là giúp đỡ bản thân mình.',
      },
      {
        wordZh: '得去',
        pinyin: 'děi qù',
        meaningVi: 'phải đi (得 đọc děi: phải, cần phải)',
        sentenceZh: '因为工作的关系，我每年都得去上海住两三个月。',
        sentenceVi: 'Vì lý do công việc, mỗi năm tôi đều phải đến Thượng Hải ở hai ba tháng.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '庆祝节日',
      themeEn: 'Celebrating Festivals',
      themeVi: 'Đón mừng lễ Tết',
      words: [
        '春节',
        '新年',
        '过节',
        '节日',
        '收',
        '总',
        '见面',
        '家人',
        '饺子',
        '饭馆',
        '请客',
        '做客',
        '聊天儿',
        '花',
        '假期',
        '晚会',
        '节目',
      ],
    },
    {
      themeZh: '时间与数量',
      themeEn: 'Time and Quantity',
      themeVi: 'Thời gian và số lượng',
      words: [
        '前年',
        '去年',
        '今年',
        '明年',
        '后年',
        '前天',
        '昨天',
        '今天',
        '明天',
        '后天',
        '以上',
        '以下',
      ],
    },
  ],

  wordBankDetails: [
    {
      zh: '前年',
      pinyin: 'qiánnián',
      pos: 'n.',
      meaningVi: 'năm kia (hai năm trước)',
      collocationZh: '前年冬天',
      exampleZh: '我是从前年开始学习中文的。',
      dialogueA: 'A：你是什么时候毕业的？',
      dialogueB: 'B：前年夏天，现在已经毕业两年多了。',
    },
    {
      zh: '以下',
      pinyin: 'yǐxià',
      pos: 'n.',
      meaningVi: 'trở xuống, dưới',
      collocationZh: '三个月以下',
      exampleZh: '这家饭馆要找五名服务员，要求40岁以下。',
      dialogueA: 'A：你想买条什么样的裙子？',
      dialogueB: 'B：长裙，不要太贵，最好500元以下。',
    },
  ],

  /* ===================== 模拟测练 (Trang 159–165) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: {
          page: 159,
          x: 21.6,
          y: 34.8,
          w: 21.2,
          h: 8.8,
          alt: 'Bàn tay đang lấy chai nước khoáng trên kệ hàng',
        },
        captionVi: 'Mua nước khoáng',
      },
      {
        key: 'B',
        crop: {
          page: 159,
          x: 61.5,
          y: 34.8,
          w: 21.2,
          h: 8.8,
          alt: 'Em bé sơ sinh đang nằm ngủ ngoan',
        },
        captionVi: 'Em bé sơ sinh',
      },
      {
        key: 'C',
        crop: {
          page: 159,
          x: 21.6,
          y: 46.5,
          w: 21.2,
          h: 8.8,
          alt: 'Cả gia đình quây quần bên bàn cùng gói sủi cảo',
        },
        captionVi: 'Cả nhà cùng gói sủi cảo',
      },
      {
        key: 'D',
        crop: {
          page: 159,
          x: 61.5,
          y: 46.5,
          w: 21.2,
          h: 8.8,
          alt: 'Cô gái đang nghe điện thoại (Ví dụ)',
        },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '这是你小时候的照片吗？',
            pinyin: 'Zhè shì nǐ xiǎoshíhou de zhàopiàn ma?',
            vi: 'Đây là ảnh hồi nhỏ của anh à?',
          },
          {
            speaker: '男',
            zh: '对，照相的时候，我才出生一个月。',
            pinyin: 'Duì, zhàoxiàng de shíhou, wǒ cái chūshēng yí gè yuè.',
            vi: 'Đúng vậy, lúc chụp ảnh anh mới sinh được một tháng.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '你们家怎样过春节？',
            pinyin: 'Nǐmen jiā zěnyàng guò Chūnjié?',
            vi: 'Nhà bạn đón Tết Nguyên đán như thế nào?',
          },
          {
            speaker: '女',
            zh: '我们一家人会一起包饺子，然后边吃边聊。',
            pinyin: 'Wǒmen yì jiā rén huì yìqǐ bāo jiǎozi, ránhòu biān chī biān liáo.',
            vi: 'Cả nhà tôi sẽ cùng nhau gói sủi cảo, sau đó vừa ăn vừa trò chuyện.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '我太渴了，去买瓶矿泉水。',
            pinyin: 'Wǒ tài kě le, qù mǎi píng kuàngquánshuǐ.',
            vi: 'Em khát quá, đi mua chai nước khoáng đây.',
          },
          {
            speaker: '男',
            zh: '好，那我先往前走，在卖面包那儿等你。',
            pinyin: 'Hǎo, nà wǒ xiān wǎng qián zǒu, zài mài miànbāo nàr děng nǐ.',
            vi: 'Được, vậy anh đi trước về phía trước, đợi em ở chỗ bán bánh mì nhé.',
          },
        ],
        correctKey: 'A',
      },
    ],
    part2: [
      {
        num: 4,
        lines: [
          {
            speaker: '男',
            zh: '你知道得真多，太聪明了！',
            pinyin: 'Nǐ zhīdào de zhēn duō, tài cōngming le!',
            vi: 'Bạn biết nhiều thật đấy, thông minh quá!',
          },
          {
            speaker: '女',
            zh: '不是因为我聪明，是因为我看的书多，只要有时间，我就看书。',
            pinyin: 'Bú shì yīnwèi wǒ cōngming, shì yīnwèi wǒ kàn de shū duō, zhǐyào yǒu shíjiān, wǒ jiù kànshū.',
            vi: 'Không phải vì tôi thông minh đâu, mà vì tôi đọc nhiều sách, chỉ cần có thời gian là tôi lại đọc sách.',
          },
        ],
        questionZh: '女的为什么知道得很多？',
        questionPinyin: 'Nǚ de wèishénme zhīdào de hěn duō?',
        questionVi: 'Vì sao người nữ biết rất nhiều?',
        options: [
          { key: 'A', zh: '很聪明', pinyin: 'hěn cōngming', vi: 'Rất thông minh' },
          { key: 'B', zh: '常看书', pinyin: 'cháng kànshū', vi: 'Thường xuyên đọc sách' },
          { key: 'C', zh: '爱旅游', pinyin: 'ài lǚyóu', vi: 'Thích du lịch' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '请问，还要多长时间才能到国家图书馆？',
            pinyin: 'Qǐngwèn, hái yào duō cháng shíjiān cái néng dào Guójiā Túshūguǎn?',
            vi: 'Xin hỏi, còn phải bao lâu nữa mới đến Thư viện Quốc gia ạ?',
          },
          {
            speaker: '男',
            zh: '大概还得二三十分钟，您先休息一会儿，快到时我会叫您。',
            pinyin: 'Dàgài hái děi èr sānshí fēnzhōng, nín xiān xiūxi yíhuìr, kuài dào shí wǒ huì jiào nín.',
            vi: 'Chắc còn khoảng hai ba mươi phút nữa, cô cứ nghỉ ngơi một chút, sắp tới nơi tôi sẽ gọi cô.',
          },
        ],
        questionZh: '他们最可能在哪儿？',
        questionPinyin: 'Tāmen zuì kěnéng zài nǎr?',
        questionVi: 'Họ có khả năng cao nhất đang ở đâu?',
        options: [
          { key: 'A', zh: '飞机上', pinyin: 'fēijī shàng', vi: 'Trên máy bay' },
          { key: 'B', zh: '出租车上', pinyin: 'chūzūchē shàng', vi: 'Trên xe taxi' },
          { key: 'C', zh: '国家图书馆', pinyin: 'Guójiā Túshūguǎn', vi: 'Thư viện Quốc gia' },
        ],
        correctKey: 'B',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '下个星期六，我准备去爬山。',
            pinyin: 'Xià gè xīngqīliù, wǒ zhǔnbèi qù páshān.',
            vi: 'Thứ Bảy tuần sau anh định đi leo núi.',
          },
          {
            speaker: '女',
            zh: '你很长时间没锻炼身体了，要小心点儿。',
            pinyin: 'Nǐ hěn cháng shíjiān méi duànliàn shēntǐ le, yào xiǎoxīn diǎnr.',
            vi: 'Anh lâu lắm rồi không tập thể dục, phải cẩn thận một chút nhé.',
          },
          {
            speaker: '男',
            zh: '没关系，最近我不是开始跑步了吗？',
            pinyin: 'Méi guānxi, zuìjìn wǒ bú shì kāishǐ pǎobù le ma?',
            vi: 'Không sao đâu, gần đây chẳng phải anh đã bắt đầu chạy bộ rồi sao?',
          },
          {
            speaker: '女',
            zh: '最近？你是从昨天起才开始跑步的吧？',
            pinyin: 'Zuìjìn? Nǐ shì cóng zuótiān qǐ cái kāishǐ pǎobù de ba?',
            vi: 'Gần đây á? Anh mới bắt đầu chạy bộ từ hôm qua thì có!',
          },
        ],
        questionZh: '关于男的，可以知道什么？',
        questionPinyin: 'Guānyú nán de, kěyǐ zhīdào shénme?',
        questionVi: 'Về người nam, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '经常跑步', pinyin: 'jīngcháng pǎobù', vi: 'Thường xuyên chạy bộ' },
          { key: 'B', zh: '昨天跑步了', pinyin: 'zuótiān pǎobù le', vi: 'Hôm qua đã chạy bộ' },
          { key: 'C', zh: '昨天去爬山了', pinyin: 'zuótiān qù páshān le', vi: 'Hôm qua đã đi leo núi' },
        ],
        correctKey: 'B',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '爸，您别看电视了，早点儿睡吧。明天早上，您不是要和李叔叔去爬山吗？',
            pinyin:
              'Bà, nín bié kàn diànshì le, zǎo diǎnr shuì ba. Míngtiān zǎoshang, nín bú shì yào hé Lǐ shūshu qù páshān ma?',
            vi: 'Bố ơi, bố đừng xem ti vi nữa, đi ngủ sớm đi. Sáng mai chẳng phải bố định đi leo núi với chú Lý sao?',
          },
        ],
        questionZh: '说话人让爸爸现在做什么？',
        questionPinyin: 'Shuōhuàrén ràng bàba xiànzài zuò shénme?',
        questionVi: 'Người nói bảo bố bây giờ làm gì?',
        options: [
          { key: 'A', zh: '去睡觉', pinyin: 'qù shuìjiào', vi: 'Đi ngủ' },
          { key: 'B', zh: '看电视', pinyin: 'kàn diànshì', vi: 'Xem ti vi' },
          { key: 'C', zh: '去爬山', pinyin: 'qù páshān', vi: 'Đi leo núi' },
        ],
        correctKey: 'A',
      },
      {
        num: 8,
        lines: [
          {
            zh: '小月，我给你介绍个男朋友吧。是我爱人的弟弟，人很聪明，在银行工作，找机会你们见个面怎么样？',
            pinyin:
              'Xiǎoyuè, wǒ gěi nǐ jièshào gè nánpéngyou ba. Shì wǒ àirén de dìdi, rén hěn cōngming, zài yínháng gōngzuò, zhǎo jīhuì nǐmen jiàn gè miàn zěnmeyàng?',
            vi: 'Tiểu Nguyệt, để anh/chị giới thiệu cho em một bạn trai nhé. Là em trai của vợ/chồng anh/chị, người rất thông minh, làm việc ở ngân hàng, tìm dịp hai đứa gặp mặt một chút thấy sao?',
          },
        ],
        questionZh: '说话人要给小月介绍谁？',
        questionPinyin: 'Shuōhuàrén yào gěi Xiǎoyuè jièshào shéi?',
        questionVi: 'Người nói định giới thiệu ai cho Tiểu Nguyệt?',
        options: [
          { key: 'A', zh: '银行经理', pinyin: 'yínháng jīnglǐ', vi: 'Giám đốc ngân hàng' },
          { key: 'B', zh: '爱人的弟弟', pinyin: 'àirén de dìdi', vi: 'Em trai của vợ/chồng' },
          { key: 'C', zh: '自己的男朋友', pinyin: 'zìjǐ de nánpéngyou', vi: 'Bạn trai của mình' },
        ],
        correctKey: 'B',
      },
      {
        num: 9,
        lines: [
          {
            zh: '春节是中国最重要的节日，这个节日在中国有很长的历史了。过去，春节那天，老人和孩子们都在家里吃饭。吃完饭后，大人们聊聊天，看看电视，孩子们做做游戏。现在，人们有了新的选择，很多人更愿意去饭馆吃饭，吃完以后，或者回自己家休息，或者一起去看个电影什么的。还有很多人会在春节假期旅游，一家人一起出去玩玩，这也是一个过节的好办法。',
            pinyin:
              'Chūnjié shì Zhōngguó zuì zhòngyào de jiérì, zhège jiérì zài Zhōngguó yǒu hěn cháng de lìshǐ le. Guòqù, Chūnjié nà tiān, lǎorén hé háizimen dōu zài jiālǐ chīfàn. Chīwán fàn hòu, dàrénmen liáoliáo tiān, kànkan diànshì, háizimen zuòzuo yóuxì. Xiànzài, rénmen yǒule xīn de xuǎnzé, hěn duō rén gèng yuànyì qù fànguǎn chīfàn, chīwán yǐhòu, huòzhě huí zìjǐ jiā xiūxi, huòzhě yìqǐ qù kàn gè diànyǐng shénme de. Hái yǒu hěn duō rén huì zài Chūnjié jiàqī lǚyóu, yì jiā rén yìqǐ chūqù wánwan, zhè yě shì yí gè guòjié de hǎo bànfǎ.',
            vi: 'Tết Nguyên đán là ngày lễ quan trọng nhất của Trung Quốc, ngày lễ này có lịch sử rất lâu đời ở Trung Quốc. Trước đây, vào ngày Tết, người già và trẻ nhỏ đều ăn cơm ở nhà. Ăn xong, người lớn trò chuyện, xem ti vi, trẻ con chơi trò chơi. Hiện nay, mọi người có những lựa chọn mới, nhiều người thích ra nhà hàng ăn hơn; ăn xong hoặc về nhà nghỉ ngơi, hoặc cùng nhau đi xem phim gì đó. Còn có rất nhiều người đi du lịch vào kỳ nghỉ Tết, cả gia đình cùng ra ngoài vui chơi, đây cũng là một cách đón Tết rất hay.',
          },
        ],
        questionZh: '过去，大家一般怎么过春节？',
        questionPinyin: 'Guòqù, dàjiā yìbān zěnme guò Chūnjié?',
        questionVi: 'Trước đây, mọi người thường đón Tết Nguyên đán như thế nào?',
        options: [
          { key: 'A', zh: '看电影', pinyin: 'kàn diànyǐng', vi: 'Xem phim' },
          { key: 'B', zh: '出去旅游', pinyin: 'chūqù lǚyóu', vi: 'Ra ngoài du lịch' },
          { key: 'C', zh: '在家里吃饭', pinyin: 'zài jiālǐ chīfàn', vi: 'Ăn cơm ở nhà' },
        ],
        correctKey: 'C',
      },
      {
        num: 10,
        lines: [
          {
            zh: '（同第9题）现在，人们有了新的选择，很多人更愿意去饭馆吃饭。',
            pinyin:
              '(Tóng dì 9 tí) Xiànzài, rénmen yǒule xīn de xuǎnzé, hěn duō rén gèng yuànyì qù fànguǎn chīfàn.',
            vi: '(Cùng đoạn câu 9) Hiện nay mọi người có lựa chọn mới, rất nhiều người thích ra nhà hàng ăn cơm hơn.',
          },
        ],
        questionZh: '现在，很多人更愿意怎么过春节？',
        questionPinyin: 'Xiànzài, hěn duō rén gèng yuànyì zěnme guò Chūnjié?',
        questionVi: 'Hiện nay, nhiều người thích đón Tết Nguyên đán như thế nào hơn?',
        options: [
          { key: 'A', zh: '看电视', pinyin: 'kàn diànshì', vi: 'Xem ti vi' },
          { key: 'B', zh: '玩电脑游戏', pinyin: 'wán diànnǎo yóuxì', vi: 'Chơi trò chơi máy tính' },
          { key: 'C', zh: '去饭馆吃饭', pinyin: 'qù fànguǎn chīfàn', vi: 'Đi nhà hàng ăn cơm' },
        ],
        correctKey: 'C',
      },
    ],
  },

  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '希望你这次能坚持下去。',
        pinyin: 'Xīwàng nǐ zhè cì néng jiānchí xiàqù.',
        vi: 'Hy vọng lần này bạn có thể kiên trì tiếp tục.',
      },
      {
        key: 'B',
        zh: '谢谢你想着我，那我就收下了。',
        pinyin: 'Xièxie nǐ xiǎngzhe wǒ, nà wǒ jiù shōuxià le.',
        vi: 'Cảm ơn bạn đã nhớ đến tôi, vậy tôi xin nhận nhé.',
      },
      {
        key: 'C',
        zh: '是的，她变得比以前更懂得关心别人了。',
        pinyin: 'Shì de, tā biànde bǐ yǐqián gèng dǒngde guānxīn biérén le.',
        vi: 'Đúng vậy, con bé trở nên biết quan tâm người khác hơn trước nhiều.',
      },
      {
        key: 'D',
        zh: '这个星期我都有时间，可以带你到处看看。',
        pinyin: 'Zhège xīngqī wǒ dōu yǒu shíjiān, kěyǐ dài nǐ dàochù kànkan.',
        vi: 'Tuần này tôi đều có thời gian, có thể đưa bạn đi tham quan khắp nơi.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển sang tàu điện ngầm. (Ví dụ)',
      },
      {
        key: 'F',
        zh: '我的笔记本电脑坏了，里面有很重要的东西。',
        pinyin: 'Wǒ de bǐjìběn diànnǎo huài le, lǐmiàn yǒu hěn zhòngyào de dōngxi.',
        vi: 'Máy tính xách tay của tôi bị hỏng rồi, bên trong có nhiều thứ rất quan trọng.',
      },
    ],
    part1: [
      {
        num: 11,
        zh: '从明天起，我要每天出去跑步。',
        pinyin: 'Cóng míngtiān qǐ, wǒ yào měitiān chūqù pǎobù.',
        vi: 'Từ ngày mai trở đi, tôi sẽ ra ngoài chạy bộ mỗi ngày.',
        correctKey: 'A',
      },
      {
        num: 12,
        zh: '你看起来很难过，发生什么事了？',
        pinyin: 'Nǐ kànqǐlái hěn nánguò, fāshēng shénme shì le?',
        vi: 'Trông bạn buồn lắm, đã xảy ra chuyện gì vậy?',
        correctKey: 'F',
      },
      {
        num: 13,
        zh: '新年快乐，这是我给你准备的礼物。',
        pinyin: 'Xīnnián kuàilè, zhè shì wǒ gěi nǐ zhǔnbèi de lǐwù.',
        vi: 'Chúc mừng năm mới, đây là món quà tôi chuẩn bị cho bạn.',
        correctKey: 'B',
      },
      {
        num: 14,
        zh: '女儿上学后，老师和同学对她的影响很大。',
        pinyin: 'Nǚ’ér shàngxué hòu, lǎoshī hé tóngxué duì tā de yǐngxiǎng hěn dà.',
        vi: 'Sau khi con gái đi học, thầy cô và bạn bè ảnh hưởng đến con bé rất lớn.',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '我刚来留学不久，对这里的环境还不太了解。',
        pinyin: 'Wǒ gāng lái liúxué bùjiǔ, duì zhèlǐ de huánjìng hái bú tài liǎojiě.',
        vi: 'Tôi mới đến du học chưa lâu, vẫn chưa hiểu rõ môi trường ở đây lắm.',
        correctKey: 'D',
      },
    ],
    part2WordBank: [
      { key: 'A', zh: '学期', pinyin: 'xuéqī', vi: 'học kỳ' },
      { key: 'B', zh: '阿姨', pinyin: 'āyí', vi: 'cô, dì' },
      { key: 'C', zh: '完成', pinyin: 'wánchéng', vi: 'hoàn thành' },
      { key: 'D', zh: '节日', pinyin: 'jiérì', vi: 'ngày lễ' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '大概', pinyin: 'dàgài', vi: 'khoảng, đại khái' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '黄叔叔和李（　）已经结婚15年了。',
            pinyin: 'Huáng shūshu hé Lǐ (āyí) yǐjīng jiéhūn shíwǔ nián le.',
            vi: 'Chú Hoàng và cô Lý đã kết hôn được 15 năm rồi.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 17,
        lines: [
          {
            zh: '经理说我们这个月的工作（　）得特别好。',
            pinyin: 'Jīnglǐ shuō wǒmen zhège yuè de gōngzuò (wánchéng) de tèbié hǎo.',
            vi: 'Giám đốc nói công việc tháng này của chúng ta (hoàn thành) đặc biệt tốt.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 18,
        lines: [
          {
            zh: '今天是这个（　）的最后一天，明天就放假了。',
            pinyin: 'Jīntiān shì zhège (xuéqī) de zuìhòu yì tiān, míngtiān jiù fàngjià le.',
            vi: 'Hôm nay là ngày cuối cùng của (học kỳ) này, ngày mai là được nghỉ rồi.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你汉语说得真好，学了多长时间了？',
            pinyin: 'Nǐ Hànyǔ shuō de zhēn hǎo, xuéle duō cháng shíjiān le?',
            vi: 'Bạn nói tiếng Hán giỏi quá, bạn học được bao lâu rồi?',
          },
          {
            speaker: 'B',
            zh: '（　）有三年了吧。',
            pinyin: '(Dàgài) yǒu sān nián le ba.',
            vi: '(Khoảng) ba năm rồi đấy.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '老师，（　）快乐！这是我们班同学送您的礼物。',
            pinyin: 'Lǎoshī, (jiérì) kuàilè! Zhè shì wǒmen bān tóngxué sòng nín de lǐwù.',
            vi: 'Thưa thầy/cô, chúc mừng (ngày lễ) vui vẻ! Đây là món quà các bạn lớp em tặng thầy/cô ạ.',
          },
          {
            speaker: 'B',
            zh: '谢谢大家，我非常喜欢这个礼物。',
            pinyin: 'Xièxie dàjiā, wǒ fēicháng xǐhuan zhège lǐwù.',
            vi: 'Cảm ơn mọi người, thầy/cô rất thích món quà này.',
          },
        ],
        correctKey: 'D',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh:
          '西瓜是夏天最常见的水果，这个季节的西瓜又大又甜，而且很便宜，一斤才一两块钱。',
        passagePinyin:
          'Xīguā shì xiàtiān zuì chángjiàn de shuǐguǒ, zhège jìjié de xīguā yòu dà yòu tián, érqiě hěn piányi, yì jīn cái yì liǎng kuài qián.',
        passageVi:
          'Dưa hấu là loại trái cây phổ biến nhất vào mùa hè; dưa hấu mùa này vừa to vừa ngọt, lại rất rẻ, một cân (500g) chỉ một hai tệ.',
        questionZh: '一斤西瓜多少钱？',
        questionPinyin: 'Yì jīn xīguā duōshao qián?',
        questionVi: 'Một cân dưa hấu bao nhiêu tiền?',
        options: [
          { key: 'A', zh: '十块钱', pinyin: 'shí kuài qián', vi: 'Mười tệ' },
          { key: 'B', zh: '一两块钱', pinyin: 'yì liǎng kuài qián', vi: 'Một hai tệ' },
          { key: 'C', zh: '十几块钱', pinyin: 'shíjǐ kuài qián', vi: 'Hơn mười tệ' },
        ],
        correctKey: 'B',
      },
      {
        num: 22,
        passageZh:
          '我女儿是去年冬天出生的，到今年12月9日就一岁了。到时候，我会请孩子的爷爷奶奶来家里吃饭，给她过第一个生日。',
        passagePinyin:
          'Wǒ nǚ’ér shì qùnián dōngtiān chūshēng de, dào jīnnián shí’èr yuè jiǔ rì jiù yí suì le. Dào shíhou, wǒ huì qǐng háizi de yéye nǎinai lái jiālǐ chīfàn, gěi tā guò dì yī gè shēngrì.',
        passageVi:
          'Con gái tôi sinh vào mùa đông năm ngoái, đến ngày 9 tháng 12 năm nay là tròn một tuổi. Đến lúc đó tôi sẽ mời ông bà nội của bé đến nhà ăn cơm, tổ chức sinh nhật đầu tiên cho bé.',
        questionZh: '关于他女儿，可以知道什么？',
        questionPinyin: 'Guānyú tā nǚ’ér, kěyǐ zhīdào shénme?',
        questionVi: 'Về con gái anh ấy, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '已经一岁了', pinyin: 'yǐjīng yí suì le', vi: 'Đã một tuổi rồi' },
          { key: 'B', zh: '今天过生日', pinyin: 'jīntiān guò shēngrì', vi: 'Hôm nay là sinh nhật' },
          { key: 'C', zh: '是12月出生的', pinyin: 'shì shí’èr yuè chūshēng de', vi: 'Sinh vào tháng 12' },
        ],
        correctKey: 'C',
      },
      {
        num: 23,
        passageZh:
          '张叔叔，我刚才给您打电话，您没接，是不是已经出发了？真不好意思，经理刚刚告诉我，公司要开一个重要的会议，我们都得参加，所以我会晚到一会儿。您到了的话，就先点杯饮料，等我一会儿。我一开完会就去找您。',
        passagePinyin:
          'Zhāng shūshu, wǒ gāngcái gěi nín dǎ diànhuà, nín méi jiē, shì bu shì yǐjīng chūfā le? Zhēn bù hǎoyìsi, jīnglǐ gānggāng gàosu wǒ, gōngsī yào kāi yí gè zhòngyào de huìyì, wǒmen dōu děi cānjiā, suǒyǐ wǒ huì wǎndào yíhuìr. Nín dàole dehuà, jiù xiān diǎn bēi yǐnliào, děng wǒ yíhuìr. Wǒ yì kāiwán huì jiù qù zhǎo nín.',
        passageVi:
          'Chú Trương ơi, vừa nãy cháu gọi điện cho chú mà chú không nghe máy, có phải chú đã xuất phát rồi không? Thật ngại quá, giám đốc vừa mới bảo cháu là công ty sắp họp một cuộc họp quan trọng, chúng cháu đều phải tham gia, nên cháu sẽ đến muộn một chút. Nếu chú đến rồi thì cứ gọi một ly đồ uống trước, đợi cháu một lát nhé. Cháu họp xong sẽ sang tìm chú ngay.',
        questionZh: '他为什么现在不跟张叔叔见面？',
        questionPinyin: 'Tā wèishénme xiànzài bù gēn Zhāng shūshu jiànmiàn?',
        questionVi: 'Vì sao bây giờ anh ấy không gặp chú Trương?',
        options: [
          { key: 'A', zh: '不想去', pinyin: 'bù xiǎng qù', vi: 'Không muốn đi' },
          { key: 'B', zh: '要开会', pinyin: 'yào kāihuì', vi: 'Phải họp' },
          { key: 'C', zh: '想喝饮料', pinyin: 'xiǎng hē yǐnliào', vi: 'Muốn uống đồ uống' },
        ],
        correctKey: 'B',
      },
      {
        num: 24,
        passageZh:
          '（同第23题）您到了的话，就先点杯饮料，等我一会儿。我一开完会就去找您。',
        passagePinyin:
          '(Tóng dì 23 tí) Nín dàole dehuà, jiù xiān diǎn bēi yǐnliào, děng wǒ yíhuìr. Wǒ yì kāiwán huì jiù qù zhǎo nín.',
        passageVi:
          '(Cùng đoạn câu 23) Nếu chú đến rồi thì cứ gọi một ly đồ uống trước, đợi cháu một lát. Cháu họp xong sẽ sang tìm chú ngay.',
        questionZh: '他让张叔叔做什么？',
        questionPinyin: 'Tā ràng Zhāng shūshu zuò shénme?',
        questionVi: 'Anh ấy bảo chú Trương làm gì?',
        options: [
          { key: 'A', zh: '回家', pinyin: 'huíjiā', vi: 'Về nhà' },
          { key: 'B', zh: '等等他', pinyin: 'děngdeng tā', vi: 'Đợi anh ấy một chút' },
          { key: 'C', zh: '参加会议', pinyin: 'cānjiā huìyì', vi: 'Tham gia cuộc họp' },
        ],
        correctKey: 'B',
      },
    ],
  },

  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '这家公司',
        afterBlankZh: '展得很快，越来越有名了。',
        targetPinyin: 'fā',
        fullPinyin: 'Zhè jiā gōngsī fāzhǎn de hěn kuài, yuèláiyuè yǒumíng le.',
        meaningVi: 'Công ty này phát triển rất nhanh, ngày càng nổi tiếng.',
        answerChar: '发',
      },
      {
        num: 26,
        beforeBlankZh: '小李',
        afterBlankZh: '毕业就得到了一个出国工作的机会。',
        targetPinyin: 'gāng',
        fullPinyin: 'Xiǎo Lǐ gāng bìyè jiù dédàole yí gè chūguó gōngzuò de jīhuì.',
        meaningVi: 'Tiểu Lý vừa tốt nghiệp đã nhận được một cơ hội đi nước ngoài làm việc.',
        answerChar: '刚',
      },
      {
        num: 27,
        beforeBlankZh: '妈妈',
        afterBlankZh: '为我结婚的事情着急，可对我来说，现在工作更重要。',
        targetPinyin: 'zǒng',
        fullPinyin: 'Māma zǒng wèi wǒ jiéhūn de shìqing zháojí, kě duì wǒ lái shuō, xiànzài gōngzuò gèng zhòngyào.',
        meaningVi: 'Mẹ cứ luôn lo lắng chuyện kết hôn của tôi, nhưng đối với tôi hiện tại công việc quan trọng hơn.',
        answerChar: '总',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '出发',
        givenWordPinyin: 'chūfā',
        givenWordVi: 'xuất phát, khởi hành',
        crop: {
          page: 165,
          x: 16.8,
          y: 42.7,
          w: 18.6,
          h: 10.8,
          alt: 'Người đàn ông kéo vali vội vã bước đi trong nhà ga sân bay',
        },
        sampleSentenceZh: '他拉着行李箱，已经准备出发去旅游了。',
        sampleSentencePinyin: 'Tā lāzhe xínglixiāng, yǐjīng zhǔnbèi chūfā qù lǚyóu le.',
        sampleSentenceVi: 'Anh ấy kéo vali hành lý, đã chuẩn bị xuất phát đi du lịch rồi.',
      },
      {
        num: 29,
        givenWord: '坚持',
        givenWordPinyin: 'jiānchí',
        givenWordVi: 'kiên trì',
        crop: {
          page: 165,
          x: 16.8,
          y: 58.4,
          w: 18.6,
          h: 10.8,
          alt: 'Người đang tập luyện đánh quần vợt trên sân',
        },
        sampleSentenceZh: '他每天都坚持打网球锻炼身体。',
        sampleSentencePinyin: 'Tā měitiān dōu jiānchí dǎ wǎngqiú duànliàn shēntǐ.',
        sampleSentenceVi: 'Ngày nào anh ấy cũng kiên trì đánh quần vợt rèn luyện sức khỏe.',
      },
      {
        num: 30,
        givenWord: '完成',
        givenWordPinyin: 'wánchéng',
        givenWordVi: 'hoàn thành',
        crop: {
          page: 165,
          x: 16.8,
          y: 74.3,
          w: 18.6,
          h: 10.8,
          alt: 'Nhân viên văn phòng giơ hai tay ăn mừng trước màn hình máy tính vào buổi tối',
        },
        sampleSentenceZh: '他终于完成了今天所有的工作，开心极了。',
        sampleSentencePinyin: 'Tā zhōngyú wánchéngle jīntiān suǒyǒu de gōngzuò, kāixīn jíle.',
        sampleSentenceVi: 'Anh ấy cuối cùng cũng đã hoàn thành toàn bộ công việc hôm nay, vui mừng vô cùng.',
      },
    ],
  },
};
