import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L7_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 7,
  imageFolder: 'hsk3-wb-lesson7',
  titleZh: '那条裙子比短裤更好看',
  titlePinyin: 'Nà tiáo qúnzi bǐ duǎnkù gèng hǎokàn',
  titleEn: 'That skirt looks better than the shorts',
  titleVi: 'Chiếc váy đó đẹp hơn quần đùi',
  pageRange: '057–065',
  audioSrc: '/audio/hsk3-wb/lesson-07.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 7 (Câu 1–10 · Trang 59–60)',

  /* ===================== Section A: 小语讲堂 (Trang 057–058) ===================== */
  similarPair: {
    charA: '我',
    charAPinyin: 'wǒ',
    charB: '找',
    charBPinyin: 'zhǎo',
    diffHintVi:
      '“我” (tôi) có thêm một nét phẩy ở trên cùng bên trái, còn “找” (tìm) bên trái là bộ Tài gẩy (扌) chỉ hành động bằng tay.',
    wordsA: ['我', '我们', '我的'],
    sentenceA: '我们多看看再决定吧。',
    sentenceAVi: 'Chúng ta xem thêm chút nữa rồi hẵng quyết định nhé.',
    wordsB: ['找', '找人', '找东西'],
    sentenceB: '请你帮我找一条黄色的裙子。',
    sentenceBVi: 'Làm ơn giúp tôi tìm một chiếc váy màu vàng.',
  },

  polyphonic: {
    char: '干',
    readings: [
      {
        wordZh: '干什么',
        pinyin: 'gàn shénme',
        meaningVi: 'làm gì',
        sentenceZh: '你想干什么就干什么，不用看相机。',
        sentenceVi: 'Bạn muốn làm gì thì làm nấy, không cần nhìn vào máy ảnh đâu.',
      },
      {
        wordZh: '干净',
        pinyin: 'gānjìng',
        meaningVi: 'sạch sẽ',
        sentenceZh: '新房子打扫得干净极了。',
        sentenceVi: 'Ngôi nhà mới được dọn dẹp sạch sẽ vô cùng.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '挑选物品',
      themeEn: 'Choosing Items',
      themeVi: 'Chọn lựa đồ vật',
      words: [
        '大衣',
        '上衣',
        '衬衫',
        '短裤',
        '裙子',
        '鞋',
        '自行车',
        '电视',
        '西瓜',
        '香蕉',
        '辆',
        '旧',
        '矮',
        '黄色',
        '大小',
        '合适',
        '新鲜',
        '甜',
        '冰',
        '贵',
        '便宜',
      ],
    },
    {
      themeZh: '购买物品',
      themeEn: 'Purchasing Items',
      themeVi: 'Mua sắm đồ vật',
      words: ['试', '买', '卖', '决定', '一共', '元', '块', '角', '毛', '分', '斤', '公斤'],
    },
  ],

  wordBankDetails: [
    {
      zh: '衬衫',
      pinyin: 'chènshān',
      pos: 'n.',
      meaningVi: 'áo sơ mi',
      collocationZh: '一件衬衫',
      exampleZh: '我喜欢那件黄色的衬衫。',
      dialogueA: '您好，您想买什么？',
      dialogueB: '我想选一件衬衫。',
    },
    {
      zh: '角',
      pinyin: 'jiǎo',
      pos: 'm.',
      meaningVi: 'hào (1/10 nhân dân tệ)',
      collocationZh: '一角钱',
      exampleZh: '一瓶水要一元五角。',
      dialogueA: '苹果多少钱一斤？',
      dialogueB: '上面写着三元五角。',
    },
  ],

  /* ===================== Section B: 模拟测练 (Trang 059–065) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 59, x: 134, y: 294, w: 124, h: 72, alt: 'Cô gái đứng trước gương thử váy trong cửa hàng quần áo' },
        captionVi: 'Thử váy trước gương',
      },
      {
        key: 'B',
        crop: { page: 59, x: 369, y: 294, w: 124, h: 72, alt: 'Cô gái đang chọn xe đạp trong cửa hàng xe đạp' },
        captionVi: 'Chọn xe đạp',
      },
      {
        key: 'C',
        crop: { page: 59, x: 134, y: 392, w: 124, h: 72, alt: 'Chiếc bàn học và ghế trong phòng' },
        captionVi: 'Bàn học và ghế',
      },
      {
        key: 'D',
        crop: { page: 59, x: 395, y: 394, w: 72, h: 72, alt: 'Người phụ nữ nghe điện thoại (Ví dụ)' },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],

    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '这条裙子的颜色很好看，穿着也舒服极了。但是比那条裙子贵一点儿。',
            pinyin: 'Zhè tiáo qúnzi de yánsè hěn hǎokàn, chuānzhe yě shūfu jíle. Dànshì bǐ nà tiáo qúnzi guì yìdiǎnr.',
            vi: 'Màu của chiếc váy này rất đẹp, mặc lên cũng vô cùng thoải mái. Nhưng đắt hơn chiếc váy kia một chút.',
          },
          {
            speaker: '男',
            zh: '这条不比那条贵多少，喜欢更重要，你想买哪条就买哪条。',
            pinyin: 'Zhè tiáo bù bǐ nà tiáo guì duōshao, xǐhuan gèng zhòngyào, nǐ xiǎng mǎi nǎ tiáo jiù mǎi nǎ tiáo.',
            vi: 'Chiếc này chẳng đắt hơn chiếc kia bao nhiêu, thích mới quan trọng hơn, em muốn mua chiếc nào thì mua chiếc đó.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '这张桌子不但大小合适，而且高矮也合适。',
            pinyin: 'Zhè zhāng zhuōzi búdàn dàxiǎo héshì, érqiě gāo’ǎi yě héshì.',
            vi: 'Chiếc bàn này không những kích thước phù hợp, mà độ cao thấp cũng vừa vặn.',
          },
          {
            speaker: '女',
            zh: '我觉得有点儿矮，女儿现在长高了。',
            pinyin: 'Wǒ juéde yǒudiǎnr ǎi, nǚ’ér xiànzài zhǎnggāo le.',
            vi: 'Em thấy hơi thấp một chút, con gái bây giờ cao lên rồi.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '我也觉得这辆自行车不错，比我的旧车更好看。',
            pinyin: 'Wǒ yě juéde zhè liàng zìxíngchē búcuò, bǐ wǒ de jiù chē gèng hǎokàn.',
            vi: 'Tôi cũng thấy chiếc xe đạp này khá ổn, đẹp hơn chiếc xe cũ của tôi.',
          },
          {
            speaker: '男',
            zh: '好，你骑一下试试。',
            pinyin: 'Hǎo, nǐ qí yíxià shìshi.',
            vi: 'Được, bạn đạp thử một chút xem.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part2: [
      {
        num: 4,
        lines: [
          {
            speaker: '男',
            zh: '这个西瓜是你买的吗？甜极了。',
            pinyin: 'Zhège xīguā shì nǐ mǎi de ma? Tián jíle.',
            vi: 'Quả dưa hấu này là em mua à? Ngọt vô cùng.',
          },
          {
            speaker: '女',
            zh: '我下午在水果店买的，又新鲜又便宜，多吃点儿。',
            pinyin: 'Wǒ xiàwǔ zài shuǐguǒdiàn mǎi de, yòu xīnxiān yòu piányi, duō chī diǎnr.',
            vi: 'Em mua ở tiệm hoa quả chiều nay đấy, vừa tươi vừa rẻ, anh ăn nhiều vào nhé.',
          },
        ],
        questionZh: '关于西瓜，可以知道什么？',
        questionPinyin: 'Guānyú xīguā, kěyǐ zhīdào shénme?',
        questionVi: 'Về quả dưa hấu, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '特别甜', pinyin: 'tèbié tián', vi: 'Rất ngọt' },
          { key: 'B', zh: '不太新鲜', pinyin: 'bútài xīnxiān', vi: 'Không tươi lắm' },
          { key: 'C', zh: '昨天买的', pinyin: 'zuótiān mǎi de', vi: 'Mua hôm qua' },
        ],
        correctKey: 'A',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '你试试这条黄色的短裤，颜色和大小都很合适。',
            pinyin: 'Nǐ shìshi zhè tiáo huángsè de duǎnkù, yánsè hé dàxiǎo dōu hěn héshì.',
            vi: 'Anh thử chiếc quần đùi màu vàng này đi, màu sắc và kích cỡ đều rất hợp.',
          },
          {
            speaker: '男',
            zh: '这条穿着不舒服，我还是更喜欢家里那条旧短裤。',
            pinyin: 'Zhè tiáo chuānzhe bù shūfu, wǒ háishi gèng xǐhuan jiālǐ nà tiáo jiù duǎnkù.',
            vi: 'Chiếc này mặc không thoải mái, anh vẫn thích chiếc quần đùi cũ ở nhà hơn.',
          },
        ],
        questionZh: '男的觉得这条黄色短裤怎么样？',
        questionPinyin: 'Nánde juéde zhè tiáo huángsè duǎnkù zěnmeyàng?',
        questionVi: 'Người nam thấy chiếc quần đùi màu vàng này thế nào?',
        options: [
          { key: 'A', zh: '不舒服', pinyin: 'bù shūfu', vi: 'Không thoải mái' },
          { key: 'B', zh: '颜色好看', pinyin: 'yánsè hǎokàn', vi: 'Màu sắc đẹp' },
          { key: 'C', zh: '大小不合适', pinyin: 'dàxiǎo bù héshì', vi: 'Kích cỡ không vừa' },
        ],
        correctKey: 'A',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '这两个空调都不错，咱们选一个吧。',
            pinyin: 'Zhè liǎng gè kōngtiáo dōu búcuò, zánmen xuǎn yígè ba.',
            vi: 'Hai chiếc điều hòa này đều tốt, chúng mình chọn một chiếc đi.',
          },
          {
            speaker: '女',
            zh: '我们的房间不大，选这个小的就可以。',
            pinyin: 'Wǒmen de fángjiān bú dà, xuǎn zhège xiǎo de jiù kěyǐ.',
            vi: 'Phòng của chúng ta không lớn, chọn chiếc nhỏ này là được rồi.',
          },
          {
            speaker: '男',
            zh: '行，我去问问什么时候可以送到家。',
            pinyin: 'Xíng, wǒ qù wènwen shénme shíhou kěyǐ sòng dào jiā.',
            vi: 'Được, anh đi hỏi xem khi nào có thể giao đến nhà.',
          },
          {
            speaker: '女',
            zh: '再问问能不能用信用卡。',
            pinyin: 'Zài wènwen néng bu néng yòng xìnyòngkǎ.',
            vi: 'Hỏi thêm xem có dùng được thẻ tín dụng không nhé.',
          },
        ],
        questionZh: '他们在做什么？',
        questionPinyin: 'Tāmen zài zuò shénme?',
        questionVi: 'Họ đang làm gì?',
        options: [
          { key: 'A', zh: '搬家', pinyin: 'bānjiā', vi: 'Chuyển nhà' },
          { key: 'B', zh: '选空调', pinyin: 'xuǎn kōngtiáo', vi: 'Chọn điều hòa' },
          { key: 'C', zh: '办信用卡', pinyin: 'bàn xìnyòngkǎ', vi: 'Làm thẻ tín dụng' },
        ],
        correctKey: 'B',
      },
    ],

    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '今天的水果不但新鲜，而且比昨天更便宜。',
            pinyin: 'Jīntiān de shuǐguǒ búdàn xīnxiān, érqiě bǐ zuótiān gèng piányi.',
            vi: 'Hoa quả hôm nay không những tươi mà còn rẻ hơn hôm qua.',
          },
        ],
        questionZh: '关于今天的水果，可以知道什么？',
        questionPinyin: 'Guānyú jīntiān de shuǐguǒ, kěyǐ zhīdào shénme?',
        questionVi: 'Về hoa quả hôm nay, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '很新鲜', pinyin: 'hěn xīnxiān', vi: 'Rất tươi' },
          { key: 'B', zh: '不太甜', pinyin: 'bútài tián', vi: 'Không ngọt lắm' },
          { key: 'C', zh: '不便宜', pinyin: 'bù piányi', vi: 'Không rẻ' },
        ],
        correctKey: 'A',
      },
      {
        num: 8,
        lines: [
          {
            zh: '今天的西瓜特别好，十块钱一个，我买了一个，还花了二十五块七毛，买了两斤苹果和三斤香蕉。',
            pinyin: 'Jīntiān de xīguā tèbié hǎo, shí kuài qián yígè, wǒ mǎile yígè, hái huāle èrshíwǔ kuài qī máo, mǎile liǎng jīn píngguǒ hé sān jīn xiāngjiāo.',
            vi: 'Dưa hấu hôm nay đặc biệt ngon, mười tệ một quả, tôi mua một quả, còn tiêu thêm hai mươi lăm tệ bảy hào mua hai cân táo và ba cân chuối.',
          },
        ],
        questionZh: '说话人一共花了多少钱？',
        questionPinyin: 'Shuōhuàrén yígòng huāle duōshao qián?',
        questionVi: 'Người nói đã tiêu tổng cộng bao nhiêu tiền?',
        options: [
          { key: 'A', zh: '十块', pinyin: 'shí kuài', vi: '10 tệ' },
          { key: 'B', zh: '二十五块七毛', pinyin: 'èrshíwǔ kuài qī máo', vi: '25 tệ 7 hào' },
          { key: 'C', zh: '三十五块七毛', pinyin: 'sānshíwǔ kuài qī máo', vi: '35 tệ 7 hào' },
        ],
        correctKey: 'C',
      },
      {
        num: 9,
        lines: [
          {
            zh: '今天我和朋友去了一个超市。这个超市不但大，而且人很多。我在前面选东西，朋友看着手机走在我后面。选水果的时候，我发现朋友不见了。等了很久他才回来。他说自己一直在一个人后面走，他以为是我，到超市外面才发现看错人了。',
            pinyin: 'Jīntiān wǒ hé péngyou qùle yígè chāoshì. Zhège chāoshì búdàn dà, érqiě rén hěn duō. Wǒ zài qiánmiàn xuǎn dōngxi, péngyou kànzhe shǒujī zǒu zài wǒ hòumiàn. Xuǎn shuǐguǒ de shíhou, wǒ fāxiàn péngyou bújiàn le. Děngle hěn jiǔ tā cái huílai. Tā shuō zìjǐ yìzhí zài yígè rén hòumiàn zǒu, tā yǐwéi shì wǒ, dào chāoshì wàimiàn cái fāxiàn kàncuò rén le.',
            vi: 'Hôm nay tôi và bạn đi một siêu thị. Siêu thị này không những lớn mà người còn rất đông. Tôi đi phía trước chọn đồ, bạn tôi vừa xem điện thoại vừa đi phía sau tôi. Lúc chọn hoa quả, tôi phát hiện bạn không thấy đâu nữa. Đợi rất lâu bạn ấy mới quay lại. Bạn ấy nói mình cứ đi theo sau một người, tưởng là tôi, ra đến ngoài siêu thị mới phát hiện nhìn nhầm người rồi.',
          },
        ],
        questionZh: '这个超市怎么样？',
        questionPinyin: 'Zhège chāoshì zěnmeyàng?',
        questionVi: 'Siêu thị này như thế nào?',
        options: [
          { key: 'A', zh: '很小', pinyin: 'hěn xiǎo', vi: 'Rất nhỏ' },
          { key: 'B', zh: '人很多', pinyin: 'rén hěn duō', vi: 'Rất đông người' },
          { key: 'C', zh: '水果很多', pinyin: 'shuǐguǒ hěn duō', vi: 'Rất nhiều hoa quả' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        lines: [
          {
            zh: '今天我和朋友去了一个超市。这个超市不但大，而且人很多。我在前面选东西，朋友看着手机走在我后面。选水果的时候，我发现朋友不见了。等了很久他才回来。他说自己一直在一个人后面走，他以为是我，到超市外面才发现看错人了。',
            pinyin: 'Jīntiān wǒ hé péngyou qùle yígè chāoshì. Zhège chāoshì búdàn dà, érqiě rén hěn duō. Wǒ zài qiánmiàn xuǎn dōngxi, péngyou kànzhe shǒujī zǒu zài wǒ hòumiàn. Xuǎn shuǐguǒ de shíhou, wǒ fāxiàn péngyou bújiàn le. Děngle hěn jiǔ tā cái huílai. Tā shuō zìjǐ yìzhí zài yígè rén hòumiàn zǒu, tā yǐwéi shì wǒ, dào chāoshì wàimiàn cái fāxiàn kàncuò rén le.',
            vi: 'Hôm nay tôi và bạn đi một siêu thị. Siêu thị này không những lớn mà người còn rất đông. Tôi đi phía trước chọn đồ, bạn tôi vừa xem điện thoại vừa đi phía sau tôi. Lúc chọn hoa quả, tôi phát hiện bạn không thấy đâu nữa. Đợi rất lâu bạn ấy mới quay lại. Bạn ấy nói mình cứ đi theo sau một người, tưởng là tôi, ra đến ngoài siêu thị mới phát hiện nhìn nhầm người rồi.',
          },
        ],
        questionZh: '说话人的朋友为什么不见了？',
        questionPinyin: 'Shuōhuàrén de péngyou wèishénme bújiàn le?',
        questionVi: 'Tại sao bạn của người nói lại biến mất?',
        options: [
          { key: 'A', zh: '她看错人了', pinyin: 'tā kàncuò rén le', vi: 'Cô ấy nhìn nhầm người rồi' },
          { key: 'B', zh: '去找手机了', pinyin: 'qù zhǎo shǒujī le', vi: 'Đi tìm điện thoại rồi' },
          { key: 'C', zh: '去买水果了', pinyin: 'qù mǎi shuǐguǒ le', vi: 'Đi mua hoa quả rồi' },
        ],
        correctKey: 'A',
      },
    ],
  },

  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '咱们下午去看看吧。',
        pinyin: 'Zánmen xiàwǔ qù kànkan ba.',
        vi: 'Chiều nay chúng mình đi xem thử nhé.',
      },
      {
        key: 'B',
        zh: '没问题，我先写完这些题。',
        pinyin: 'Méi wèntí, wǒ xiān xiěwán zhèxiē tí.',
        vi: 'Không vấn đề gì, tôi làm xong mấy bài tập này trước đã.',
      },
      {
        key: 'C',
        zh: '看起来不错，西瓜怎么卖？',
        pinyin: 'Kàn qǐlái búcuò, xīguā zěnme mài?',
        vi: 'Trông ngon đấy, dưa hấu bán thế nào?',
      },
      {
        key: 'D',
        zh: '对，他要准备很多东西，忙极了。',
        pinyin: 'Duì, tā yào zhǔnbèi hěn duō dōngxi, máng jíle.',
        vi: 'Đúng rồi, anh ấy phải chuẩn bị rất nhiều thứ, bận vô cùng.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Đương nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển tàu điện ngầm.',
      },
      {
        key: 'F',
        zh: '你应该试试，有时候看起来不合适，穿上才好看。',
        pinyin: 'Nǐ yīnggāi shìshi, yǒushíhou kàn qǐlái bù héshì, chuānshàng cái hǎokàn.',
        vi: 'Bạn nên thử xem, có khi nhìn không hợp nhưng mặc vào lại đẹp.',
      },
    ],

    part1: [
      {
        num: 11,
        zh: '你走的时候叫我一声。',
        pinyin: 'Nǐ zǒu de shíhou jiào wǒ yìshēng.',
        vi: 'Lúc nào bạn đi thì gọi tôi một tiếng nhé.',
        correctKey: 'B',
      },
      {
        num: 12,
        zh: '这些衣服我都不喜欢。',
        pinyin: 'Zhèxiē yīfu wǒ dōu bù xǐhuan.',
        vi: 'Những bộ quần áo này tôi đều không thích.',
        correctKey: 'F',
      },
      {
        num: 13,
        zh: '商场里新开了一家书店。',
        pinyin: 'Shāngchǎng li xīn kāile yì jiā shūdiàn.',
        vi: 'Trong trung tâm thương mại mới mở một hiệu sách.',
        correctKey: 'A',
      },
      {
        num: 14,
        zh: '尝一尝，看一看，不甜不要钱。',
        pinyin: 'Cháng yi cháng, kàn yi kàn, bù tián búyào qián.',
        vi: 'Nếm thử đi, xem thử đi, không ngọt không lấy tiền.',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '听说你哥哥下个月就要结婚了。',
        pinyin: 'Tīngshuō nǐ gēge xià gè yuè jiù yào jiéhūn le.',
        vi: 'Nghe nói tháng sau anh trai bạn sắp kết hôn rồi.',
        correctKey: 'D',
      },
    ],

    part2WordBank: [
      { key: 'A', zh: '决定', pinyin: 'juédìng', vi: 'quyết định' },
      { key: 'B', zh: '新鲜', pinyin: 'xīnxiān', vi: 'tươi mới' },
      { key: 'C', zh: '更', pinyin: 'gèng', vi: 'càng, hơn' },
      { key: 'D', zh: '合适', pinyin: 'héshì', vi: 'phù hợp, vừa vặn' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày' },
      { key: 'F', zh: '不但', pinyin: 'búdàn', vi: 'không những' },
    ],

    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '别买香蕉了，看起来都不太（ ）。',
            pinyin: 'Bié mǎi xiāngjiāo le, kàn qǐlái dōu bútài ( ).',
            vi: 'Đừng mua chuối nữa, trông đều không được ( ) lắm.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 17,
        lines: [
          {
            zh: '我觉得那件衬衫比这件（ ）漂亮。',
            pinyin: 'Wǒ juéde nà jiàn chènshān bǐ zhè jiàn ( ) piàoliang.',
            vi: 'Tôi thấy chiếc áo sơ mi kia đẹp ( ) chiếc này.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 18,
        lines: [
          {
            zh: '这两个都很好吃，又甜又新鲜，我还不能（ ）买哪个。',
            pinyin: 'Zhè liǎng gè dōu hěn hǎochī, yòu tián yòu xīnxiān, wǒ hái bù néng ( ) mǎi nǎge.',
            vi: 'Cả hai loại này đều rất ngon, vừa ngọt vừa tươi, tôi vẫn chưa thể ( ) mua loại nào.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '妈妈，这张床大小（ ）吗？',
            pinyin: 'Māma, zhè zhāng chuáng dàxiǎo ( ) ma?',
            vi: 'Mẹ ơi, chiếc giường này kích thước có ( ) không?',
          },
          {
            speaker: 'B',
            zh: '有点儿小。前面那个大一些，我们去看看。',
            pinyin: 'Yǒudiǎnr xiǎo. Qiánmiàn nàge dà yìxiē, wǒmen qù kànkan.',
            vi: 'Hơi nhỏ một chút. Chiếc phía trước to hơn một ít, chúng ta qua xem đi.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '这是最新的手机。我给你开机了，你看看好用不好用。',
            pinyin: 'Zhè shì zuìxīn de shǒujī. Wǒ gěi nǐ kāijī le, nǐ kànkan hǎoyòng bù hǎoyòng.',
            vi: 'Đây là chiếc điện thoại mới nhất. Tôi đã bật nguồn cho bạn rồi, bạn xem có dễ dùng không.',
          },
          {
            speaker: 'B',
            zh: '好极了！（ ）好看，而且大小合适，拿着也方便。',
            pinyin: 'Hǎo jíle! ( ) hǎokàn, érqiě dàxiǎo héshì, názhe yě fāngbiàn.',
            vi: 'Tuyệt vời! ( ) đẹp, mà kích thước lại vừa vặn, cầm cũng tiện.',
          },
        ],
        correctKey: 'F',
      },
    ],

    part3: [
      {
        num: 21,
        passageZh: '这些是您选的水果吗？两斤苹果、一个西瓜，一共二十一块五毛，您给我二十吧。',
        passagePinyin: 'Zhèxiē shì nín xuǎn de shuǐguǒ ma? Liǎng jīn píngguǒ, yígè xīguā, yígòng èrshíyī kuài wǔ máo, nín gěi wǒ èrshí ba.',
        passageVi: 'Đây là hoa quả bác chọn phải không ạ? Hai cân táo, một quả dưa hấu, tổng cộng 21 tệ 5 hào, bác đưa cháu 20 tệ thôi ạ.',
        questionZh: '买这些水果要花多少钱？',
        questionPinyin: 'Mǎi zhèxiē shuǐguǒ yào huā duōshao qián?',
        questionVi: 'Mua số hoa quả này phải trả bao nhiêu tiền?',
        options: [
          { key: 'A', zh: '二十块', pinyin: 'èrshí kuài', vi: '20 tệ' },
          { key: 'B', zh: '二十一块', pinyin: 'èrshíyī kuài', vi: '21 tệ' },
          { key: 'C', zh: '二十块五毛', pinyin: 'èrshí kuài wǔ máo', vi: '20 tệ 5 hào' },
        ],
        correctKey: 'A',
      },
      {
        num: 22,
        passageZh: '用洗衣机洗衣服比用手洗衣服好，不但一点儿也不累，而且洗得更干净，用的水也更少。',
        passagePinyin: 'Yòng xǐyījī xǐ yīfu bǐ yòng shǒu xǐ yīfu hǎo, búdàn yìdiǎnr yě bú lèi, érqiě xǐ de gèng gānjìng, yòng de shuǐ yě gèng shǎo.',
        passageVi: 'Giặt quần áo bằng máy giặt tốt hơn giặt bằng tay, không những chẳng mệt chút nào, mà còn giặt sạch hơn, nước dùng cũng ít hơn.',
        questionZh: '他觉得用洗衣机洗衣服：',
        questionPinyin: 'Tā juéde yòng xǐyījī xǐ yīfu:',
        questionVi: 'Anh ấy thấy giặt quần áo bằng máy giặt:',
        options: [
          { key: 'A', zh: '洗得不干净', pinyin: 'xǐ de bù gānjìng', vi: 'Giặt không sạch' },
          { key: 'B', zh: '需要用更多水', pinyin: 'xūyào yòng gèng duō shuǐ', vi: 'Cần dùng nhiều nước hơn' },
          { key: 'C', zh: '一点儿也不累', pinyin: 'yìdiǎnr yě bú lèi', vi: 'Không mệt chút nào' },
        ],
        correctKey: 'C',
      },
      {
        num: 23,
        passageZh: '我家的旧冰箱已经用了十几年了，我想换一个大一点儿的。我在网上看了很久，觉得现在卖的冰箱不但更漂亮，而且更好用。我打算去商店看一看再决定买哪个。',
        passagePinyin: 'Wǒ jiā de jiù bīngxiāng yǐjīng yòngle shí jǐ nián le, wǒ xiǎng huàn yígè dà yìdiǎnr de. Wǒ zài wǎngshàng kànle hěn jiǔ, juéde xiànzài mài de bīngxiāng búdàn gèng piàoliang, érqiě gèng hǎoyòng. Wǒ dǎsuàn qù shāngdiàn kàn yi kàn zài juédìng mǎi nǎge.',
        passageVi: 'Chiếc tủ lạnh cũ nhà tôi đã dùng hơn mười năm rồi, tôi muốn đổi một chiếc to hơn chút. Tôi xem trên mạng rất lâu, thấy tủ lạnh bán bây giờ không những đẹp hơn mà còn dễ dùng hơn. Tôi dự định ra cửa hàng xem thử rồi mới quyết định mua chiếc nào.',
        questionZh: '他现在的冰箱：',
        questionPinyin: 'Tā xiànzài de bīngxiāng:',
        questionVi: 'Chiếc tủ lạnh hiện tại của anh ấy:',
        options: [
          { key: 'A', zh: '太大了', pinyin: 'tài dà le', vi: 'Quá to rồi' },
          { key: 'B', zh: '太旧了', pinyin: 'tài jiù le', vi: 'Quá cũ rồi' },
          { key: 'C', zh: '特别漂亮', pinyin: 'tèbié piàoliang', vi: 'Rất đẹp' },
        ],
        correctKey: 'B',
      },
      {
        num: 24,
        passageZh: '我家的旧冰箱已经用了十几年了，我想换一个大一点儿的。我在网上看了很久，觉得现在卖的冰箱不但更漂亮，而且更好用。我打算去商店看一看再决定买哪个。',
        passagePinyin: 'Wǒ jiā de jiù bīngxiāng yǐjīng yòngle shí jǐ nián le, wǒ xiǎng huàn yígè dà yìdiǎnr de. Wǒ zài wǎngshàng kànle hěn jiǔ, juéde xiànzài mài de bīngxiāng búdàn gèng piàoliang, érqiě gèng hǎoyòng. Wǒ dǎsuàn qù shāngdiàn kàn yi kàn zài juédìng mǎi nǎge.',
        passageVi: 'Chiếc tủ lạnh cũ nhà tôi đã dùng hơn mười năm rồi, tôi muốn đổi một chiếc to hơn chút. Tôi xem trên mạng rất lâu, thấy tủ lạnh bán bây giờ không những đẹp hơn mà còn dễ dùng hơn. Tôi dự định ra cửa hàng xem thử rồi mới quyết định mua chiếc nào.',
        questionZh: '关于现在卖的冰箱，可以知道什么？',
        questionPinyin: 'Guānyú xiànzài mài de bīngxiāng, kěyǐ zhīdào shénme?',
        questionVi: 'Về những chiếc tủ lạnh bán hiện nay, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '很贵', pinyin: 'hěn guì', vi: 'Rất đắt' },
          { key: 'B', zh: '很好用', pinyin: 'hěn hǎoyòng', vi: 'Rất tốt / dễ dùng' },
          { key: 'C', zh: '不能在网上买', pinyin: 'bù néng zài wǎngshàng mǎi', vi: 'Không thể mua trên mạng' },
        ],
        correctKey: 'B',
      },
    ],
  },

  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '香蕉十块钱一公',
        afterBlankZh: '。',
        targetPinyin: 'jīn',
        fullPinyin: 'Xiāngjiāo shí kuài qián yì gōngjīn.',
        meaningVi: 'Chuối mười tệ một ki-lô-gam.',
        answerChar: '斤',
      },
      {
        num: 26,
        beforeBlankZh: '我想买这个电视，不但更大，',
        afterBlankZh: '且更便宜。',
        targetPinyin: 'ér',
        fullPinyin: 'Wǒ xiǎng mǎi zhège diànshì, búdàn gèng dà, érqiě gèng piányi.',
        meaningVi: 'Tôi muốn mua chiếc ti-vi này, không những to hơn mà còn rẻ hơn.',
        answerChar: '而',
      },
      {
        num: 27,
        beforeBlankZh: '今天一',
        afterBlankZh: '要来15个学生，我们多准备点儿饮料。',
        targetPinyin: 'gòng',
        fullPinyin: 'Jīntiān yígòng yào lái shíwǔ gè xuésheng, wǒmen duō zhǔnbèi diǎnr yǐnliào.',
        meaningVi: 'Hôm nay tổng cộng có 15 học sinh sẽ đến, chúng ta chuẩn bị thêm chút đồ uống nhé.',
        answerChar: '共',
      },
    ],

    part2: [
      {
        num: 28,
        givenWord: '更',
        givenWordPinyin: 'gèng',
        givenWordVi: 'càng, hơn',
        crop: { page: 65, x: 102, y: 363, w: 108, h: 87, alt: 'Hai chị em đứng đo chiều cao bên thước đo' },
        sampleSentenceZh: '姐姐比弟弟更高。',
        sampleSentencePinyin: 'Jiějie bǐ dìdi gèng gāo.',
        sampleSentenceVi: 'Chị gái cao hơn em trai.',
      },
      {
        num: 29,
        givenWord: '结婚',
        givenWordPinyin: 'jiéhūn',
        givenWordVi: 'kết hôn',
        crop: { page: 65, x: 102, y: 493, w: 108, h: 87, alt: 'Cô dâu và chú rể vui vẻ trong lễ cưới ngoài trời' },
        sampleSentenceZh: '他们今天结婚了，看起来很开心。',
        sampleSentencePinyin: 'Tāmen jīntiān jiéhūn le, kàn qǐlái hěn kāixīn.',
        sampleSentenceVi: 'Hôm nay họ kết hôn rồi, trông rất vui vẻ.',
      },
      {
        num: 30,
        givenWord: '合适',
        givenWordPinyin: 'héshì',
        givenWordVi: 'phù hợp, vừa vặn',
        crop: { page: 65, x: 102, y: 624, w: 108, h: 87, alt: 'Người đàn ông ướm thử chiếc áo sơ mi màu vàng nhạt' },
        sampleSentenceZh: '这件黄色的衬衫大小很合适。',
        sampleSentencePinyin: 'Zhè jiàn huángsè de chènshān dàxiǎo hěn héshì.',
        sampleSentenceVi: 'Chiếc áo sơ mi màu vàng này kích cỡ rất vừa vặn.',
      },
    ],
  },
};
