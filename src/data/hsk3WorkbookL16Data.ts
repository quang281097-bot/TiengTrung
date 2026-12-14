import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L16_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 16,
  imageFolder: 'hsk3-wb-lesson16',
  titleZh: '我听说有的熊猫出国了',
  titlePinyin: 'Wǒ tīngshuō yǒude xióngmāo chūguó le',
  titleEn: 'I heard that some pandas have gone abroad',
  titleVi: 'Tôi nghe nói có những chú gấu trúc đã ra nước ngoài rồi',
  pageRange: '139–147',
  audioSrc: '/audio/hsk3-wb/lesson-16.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 16 (Câu 1–10 · Trang 141–142)',

  /* ===================== 小语讲堂 (Trang 139–140) ===================== */
  similarPair: {
    charA: '能',
    charAPinyin: 'néng',
    charB: '熊',
    charBPinyin: 'xióng',
    diffHintVi:
      'Chữ 能 (néng – có thể) gồm 厶, 月 và hai bộ 匕; chữ 熊 (xióng – gấu) có thêm bộ Hỏa bốn chấm (灬) ở phía dưới chữ 能.',
    wordsA: ['能', '只能', '不能'],
    sentenceA: '今天关门了，只能明天再去。',
    sentenceAVi: 'Hôm nay đóng cửa rồi, chỉ có thể ngày mai đi lại.',
    wordsB: ['熊', '熊猫', '大熊猫'],
    sentenceB: '大熊猫可爱极了。',
    sentenceBVi: 'Gấu trúc lớn đáng yêu vô cùng.',
  },

  polyphonic: {
    char: '长',
    readings: [
      {
        wordZh: '校长',
        pinyin: 'xiàozhǎng',
        meaningVi: 'hiệu trưởng (长 đọc zhǎng: người đứng đầu, trưởng thành)',
        sentenceZh: '校长给新生讲了一个关于野生动物的故事，大家听得很认真。',
        sentenceVi:
          'Hiệu trưởng kể cho tân sinh viên nghe một câu chuyện về động vật hoang dã, mọi người nghe rất chăm chú.',
      },
      {
        wordZh: '很长',
        pinyin: 'hěn cháng',
        meaningVi: 'rất dài (长 đọc cháng: dài)',
        sentenceZh: '夏天白天很长，所以有的动物园比冬天晚关门一个小时。',
        sentenceVi:
          'Mùa hè ban ngày rất dài, vì vậy có những sở thú đóng cửa muộn hơn mùa đông một tiếng.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '动物和相关事物',
      themeEn: 'Animals and Related Terms',
      themeVi: 'Động vật và sự vật liên quan',
      words: ['大熊猫', '牛', '羊', '鸡', '狗', '猫', '鸟', '动物', '动物园', '国宝', '头'],
    },
    {
      themeZh: '动物状态和特点',
      themeEn: 'Animal States and Characteristics',
      themeVi: 'Trạng thái và đặc điểm của động vật',
      words: ['可爱', '脏', '饱', '野生', '奇怪'],
    },
    {
      themeZh: '身体及动作',
      themeEn: 'Body and Actions',
      themeVi: 'Cơ thể và động tác',
      words: ['嘴', '脸', '脚', '眼睛', '养', '张', '照顾', '喜爱', '认得'],
    },
  ],

  wordBankDetails: [
    {
      zh: '头',
      pinyin: 'tóu',
      pos: 'm.',
      meaningVi: 'con (lượng từ dùng cho một số gia súc như trâu, bò, dê, lợn...)',
      collocationZh: '一头牛',
      exampleZh: '那头小牛真可爱。',
      dialogueA: 'A：草地上有什么？',
      dialogueB: 'B：草地上有一头牛和一头羊。',
    },
  ],

  /* ===================== 模拟测练 (Trang 141–147) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: {
          page: 141,
          x: 20.0,
          y: 34.8,
          w: 22.0,
          h: 8.8,
          alt: 'Mọi người đang xếp hàng mua vé ở quầy',
        },
        captionVi: 'Xếp hàng mua vé',
      },
      {
        key: 'B',
        crop: {
          page: 141,
          x: 60.8,
          y: 34.8,
          w: 22.0,
          h: 8.8,
          alt: 'Chú chó trắng được dắt đi dạo trên đường',
        },
        captionVi: 'Dắt chó nhỏ đi dạo',
      },
      {
        key: 'C',
        crop: {
          page: 141,
          x: 20.0,
          y: 46.5,
          w: 22.0,
          h: 8.8,
          alt: 'Chú gấu trúc lớn đang leo trên thân cây',
        },
        captionVi: 'Gấu trúc lớn leo cây',
      },
      {
        key: 'D',
        crop: {
          page: 141,
          x: 60.8,
          y: 46.5,
          w: 22.0,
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
            zh: '这只大熊猫一会儿爬上去，一会儿跳下来，真可爱。',
            pinyin: 'Zhè zhī dàxióngmāo yíhuìr pá shàngqù, yíhuìr tiào xiàlái, zhēn kě’ài.',
            vi: 'Chú gấu trúc lớn này lúc thì trèo lên, lúc thì nhảy xuống, thật đáng yêu.',
          },
          {
            speaker: '男',
            zh: '是啊，我刚才给它拍了很多张照片。',
            pinyin: 'Shì a, wǒ gāngcái gěi tā pāile hěn duō zhāng zhàopiàn.',
            vi: 'Đúng vậy, vừa nãy anh chụp cho nó rất nhiều tấm ảnh.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '你想养一只小狗吗？',
            pinyin: 'Nǐ xiǎng yǎng yì zhī xiǎogǒu ma?',
            vi: 'Cậu có muốn nuôi một chú chó nhỏ không?',
          },
          {
            speaker: '女',
            zh: '非常想，但是妈妈说小狗比小猫难照顾，每天都要带它们出门。',
            pinyin:
              'Fēicháng xiǎng, dànshì māma shuō xiǎogǒu bǐ xiǎomāo nán zhàogù, měitiān dōu yào dài tāmen chūmén.',
            vi: 'Rất muốn, nhưng mẹ bảo chó con khó chăm sóc hơn mèo con, ngày nào cũng phải dắt chúng ra ngoài.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '你买到票了吗？',
            pinyin: 'Nǐ mǎidào piào le ma?',
            vi: 'Anh mua được vé chưa?',
          },
          {
            speaker: '男',
            zh: '周末人太多，前面还有几个人，一会儿就到我了。',
            pinyin: 'Zhōumò rén tài duō, qiánmiàn hái yǒu jǐ gè rén, yíhuìr jiù dào wǒ le.',
            vi: 'Cuối tuần đông người quá, phía trước còn mấy người nữa, lát nữa là đến lượt anh rồi.',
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
            zh: '妈妈，我好几个同学都养猫了，咱们也养一只吧。',
            pinyin: 'Māma, wǒ hǎojǐ gè tóngxué dōu yǎng māo le, zánmen yě yǎng yì zhī ba.',
            vi: 'Mẹ ơi, mấy bạn cùng lớp của con đều nuôi mèo rồi, nhà mình cũng nuôi một con đi.',
          },
          {
            speaker: '女',
            zh: '你就要上高中了，没时间照顾它，上大学再养吧。',
            pinyin: 'Nǐ jiùyào shàng gāozhōng le, méi shíjiān zhàogù tā, shàng dàxué zài yǎng ba.',
            vi: 'Con sắp lên cấp ba rồi, không có thời gian chăm sóc nó đâu, lên đại học rồi hãy nuôi nhé.',
          },
        ],
        questionZh: '妈妈让儿子什么时候养猫？',
        questionPinyin: 'Māma ràng érzi shénme shíhou yǎng māo?',
        questionVi: 'Mẹ bảo con trai khi nào hãy nuôi mèo?',
        options: [
          { key: 'A', zh: '初中', pinyin: 'chūzhōng', vi: 'Cấp hai (THCS)' },
          { key: 'B', zh: '高中', pinyin: 'gāozhōng', vi: 'Cấp ba (THPT)' },
          { key: 'C', zh: '大学', pinyin: 'dàxué', vi: 'Đại học' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '我特别想养猫，可是我工作太忙了，没时间照顾它们。',
            pinyin: 'Wǒ tèbié xiǎng yǎng māo, kěshì wǒ gōngzuò tài máng le, méi shíjiān zhàogù tāmen.',
            vi: 'Tôi đặc biệt muốn nuôi mèo, nhưng công việc của tôi bận quá, không có thời gian chăm sóc chúng.',
          },
          {
            speaker: '男',
            zh: '其实你休息的时候，可以去小猫咖啡馆，一边喝咖啡，一边跟小猫玩。',
            pinyin:
              'Qíshí nǐ xiūxi de shíhou, kěyǐ qù xiǎomāo kāfēiguǎn, yìbiān hē kāfēi, yìbiān gēn xiǎomāo wán.',
            vi: 'Thật ra lúc nghỉ ngơi bạn có thể đến quán cà phê mèo, vừa uống cà phê vừa chơi với mèo con.',
          },
        ],
        questionZh: '女的为什么不养猫？',
        questionPinyin: 'Nǚ de wèishénme bù yǎng māo?',
        questionVi: 'Vì sao người nữ không nuôi mèo?',
        options: [
          { key: 'A', zh: '不喜欢猫', pinyin: 'bù xǐhuan māo', vi: 'Không thích mèo' },
          { key: 'B', zh: '没时间照顾它们', pinyin: 'méi shíjiān zhàogù tāmen', vi: 'Không có thời gian chăm sóc chúng' },
          { key: 'C', zh: '她在小猫咖啡馆工作', pinyin: 'tā zài xiǎomāo kāfēiguǎn gōngzuò', vi: 'Cô ấy làm việc ở quán cà phê mèo' },
        ],
        correctKey: 'B',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '这个周末，我们去野生动物园玩吧。最近天气好，能看到的动物也更多。',
            pinyin:
              'Zhège zhōumò, wǒmen qù yěshēng dòngwùyuán wán ba. Zuìjìn tiānqì hǎo, néng kàndào de dòngwù yě gèng duō.',
            vi: 'Cuối tuần này chúng ta đi công viên động vật hoang dã chơi đi. Dạo này thời tiết đẹp, động vật nhìn thấy được cũng nhiều hơn.',
          },
          {
            speaker: '女',
            zh: '其实我有点儿担心，那些动物会不会突然跑过来？',
            pinyin: 'Qíshí wǒ yǒudiǎnr dānxīn, nàxiē dòngwù huì bu huì tūrán pǎo guòlái?',
            vi: 'Thật ra em hơi lo, liệu những con vật đó có bất ngờ chạy tới không?',
          },
          {
            speaker: '男',
            zh: '放心吧，开车进去挺安全的，我们不影响它们的生活，它们就不会跑过来。',
            pinyin:
              'Fàngxīn ba, kāichē jìnqù tǐng ānquán de, wǒmen bù yǐngxiǎng tāmen de shēnghuó, tāmen jiù bú huì pǎo guòlái.',
            vi: 'Yên tâm đi, lái xe vào trong khá an toàn, mình không làm ảnh hưởng đến cuộc sống của chúng thì chúng sẽ không chạy tới đâu.',
          },
          {
            speaker: '女',
            zh: '好啊，那我们去吧。',
            pinyin: 'Hǎo a, nà wǒmen qù ba.',
            vi: 'Được thôi, vậy chúng ta đi nhé.',
          },
        ],
        questionZh: '女的担心什么？',
        questionPinyin: 'Nǚ de dānxīn shénme?',
        questionVi: 'Người nữ lo lắng điều gì?',
        options: [
          { key: 'A', zh: '不安全', pinyin: 'bù ānquán', vi: 'Không an toàn' },
          { key: 'B', zh: '天气不好', pinyin: 'tiānqì bù hǎo', vi: 'Thời tiết không tốt' },
          { key: 'C', zh: '动物太少', pinyin: 'dòngwù tài shǎo', vi: 'Động vật quá ít' },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '丽丽很喜欢动物，她经常去动物园，还在家里养了猫和狗。关于动物的问题，你都可以问她。',
            pinyin:
              'Lìli hěn xǐhuan dòngwù, tā jīngcháng qù dòngwùyuán, hái zài jiālǐ yǎngle māo hé gǒu. Guānyú dòngwù de wèntí, nǐ dōu kěyǐ wèn tā.',
            vi: 'Lệ Lệ rất thích động vật, cô ấy thường đi sở thú và còn nuôi cả mèo lẫn chó ở nhà. Những câu hỏi về động vật bạn đều có thể hỏi cô ấy.',
          },
        ],
        questionZh: '关于丽丽，可以知道什么？',
        questionPinyin: 'Guānyú Lìli, kěyǐ zhīdào shénme?',
        questionVi: 'Về Lệ Lệ, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '不喜欢小动物', pinyin: 'bù xǐhuan xiǎo dòngwù', vi: 'Không thích động vật nhỏ' },
          { key: 'B', zh: '对动物很了解', pinyin: 'duì dòngwù hěn liǎojiě', vi: 'Rất hiểu biết về động vật' },
          { key: 'C', zh: '在动物园工作', pinyin: 'zài dòngwùyuán gōngzuò', vi: 'Làm việc ở sở thú' },
        ],
        correctKey: 'B',
      },
      {
        num: 8,
        lines: [
          {
            zh: '大熊猫每天吃东西要吃十几个小时。不吃东西的时候，它们一会儿睡觉，一会儿爬树，可爱极了。',
            pinyin:
              'Dàxióngmāo měitiān chī dōngxi yào chī shíjǐ gè xiǎoshí. Bù chī dōngxi de shíhou, tāmen yíhuìr shuìjiào, yíhuìr páshù, kě’ài jíle.',
            vi: 'Gấu trúc lớn mỗi ngày ăn mất hơn mười tiếng đồng hồ. Lúc không ăn, chúng lúc thì ngủ, lúc thì leo cây, đáng yêu vô cùng.',
          },
        ],
        questionZh: '说话人觉得大熊猫怎么样？',
        questionPinyin: 'Shuōhuàrén juéde dàxióngmāo zěnmeyàng?',
        questionVi: 'Người nói cảm thấy gấu trúc lớn như thế nào?',
        options: [
          { key: 'A', zh: '非常可爱', pinyin: 'fēicháng kě’ài', vi: 'Vô cùng đáng yêu' },
          { key: 'B', zh: '吃得很少', pinyin: 'chī de hěn shǎo', vi: 'Ăn rất ít' },
          { key: 'C', zh: '不喜欢爬树', pinyin: 'bù xǐhuan páshù', vi: 'Không thích leo cây' },
        ],
        correctKey: 'A',
      },
      {
        num: 9,
        lines: [
          {
            zh: '中国的大熊猫出过国，去过很多地方。它们不是被送给别人的，而是被借出去的。大熊猫在国外生活的时候，人们都特别喜欢去动物园看它们。它们一般会在国外生活十多年，然后就会被送回中国来。',
            pinyin:
              'Zhōngguó de dàxióngmāo chūguo guó, qùguo hěn duō dìfang. Tāmen bú shì bèi sònggěi biérén de, ér shì bèi jiè chūqù de. Dàxióngmāo zài guówài shēnghuó de shíhou, rénmen dōu tèbié xǐhuan qù dòngwùyuán kàn tāmen. Tāmen yìbān huì zài guówài shēnghuó shíduō nián, ránhòu jiù huì bèi sònghuí Zhōngguó lái.',
            vi: 'Gấu trúc lớn của Trung Quốc từng ra nước ngoài, đã đi qua rất nhiều nơi. Chúng không phải bị tặng cho người khác mà là được cho mượn đi. Khi gấu trúc sống ở nước ngoài, mọi người đều đặc biệt thích đến sở thú xem chúng. Chúng thường sống ở nước ngoài hơn mười năm, sau đó sẽ được đưa trở về Trung Quốc.',
          },
        ],
        questionZh: '关于大熊猫，可以知道什么？',
        questionPinyin: 'Guānyú dàxióngmāo, kěyǐ zhīdào shénme?',
        questionVi: 'Về gấu trúc lớn, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '只能住在中国', pinyin: 'zhǐ néng zhù zài Zhōngguó', vi: 'Chỉ có thể sống ở Trung Quốc' },
          { key: 'B', zh: '去过很多地方', pinyin: 'qùguo hěn duō dìfang', vi: 'Đã đi qua rất nhiều nơi' },
          { key: 'C', zh: '喜欢它的人不多', pinyin: 'xǐhuan tā de rén bù duō', vi: 'Người thích nó không nhiều' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        lines: [
          {
            zh: '（同第9题）中国的大熊猫一般会在国外生活十多年，然后就会被送回中国来。',
            pinyin:
              '(Tóng dì 9 tí) Zhōngguó de dàxióngmāo yìbān huì zài guówài shēnghuó shíduō nián, ránhòu jiù huì bèi sònghuí Zhōngguó lái.',
            vi: '(Cùng đoạn câu 9) Gấu trúc lớn của Trung Quốc thường sống ở nước ngoài hơn mười năm, sau đó sẽ được đưa về Trung Quốc.',
          },
        ],
        questionZh: '大熊猫一般在国外住多长时间？',
        questionPinyin: 'Dàxióngmāo yìbān zài guówài zhù duō cháng shíjiān?',
        questionVi: 'Gấu trúc lớn thường ở nước ngoài bao lâu?',
        options: [
          { key: 'A', zh: '一年多', pinyin: 'yì nián duō', vi: 'Hơn một năm' },
          { key: 'B', zh: '十多年', pinyin: 'shíduō nián', vi: 'Hơn mười năm' },
          { key: 'C', zh: '二十年', pinyin: 'èrshí nián', vi: 'Hai mươi năm' },
        ],
        correctKey: 'B',
      },
    ],
  },

  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '一般来说，它吃饱了的话就睡觉了。',
        pinyin: 'Yìbān lái shuō, tā chībǎo le dehuà jiù shuìjiào le.',
        vi: 'Nói chung nếu nó ăn no rồi thì sẽ đi ngủ.',
      },
      {
        key: 'B',
        zh: '医院就在前面那条街上，带它去看看吧。',
        pinyin: 'Yīyuàn jiù zài qiánmiàn nà tiáo jiē shàng, dài tā qù kànkan ba.',
        vi: 'Bệnh viện ở ngay con phố phía trước, đưa nó đi khám thử xem.',
      },
      {
        key: 'C',
        zh: '不是，这是我去中国西南看大熊猫的时候照的。',
        pinyin: 'Bú shì, zhè shì wǒ qù Zhōngguó xīnán kàn dàxióngmāo de shíhou zhào de.',
        vi: 'Không phải, đây là ảnh tôi chụp lúc đi Tây Nam Trung Quốc xem gấu trúc lớn.',
      },
      {
        key: 'D',
        zh: '它一边动一边听，它能听见我们听不见的声音。',
        pinyin: 'Tā yìbiān dòng yìbiān tīng, tā néng tīngjiàn wǒmen tīng bú jiàn de shēngyīn.',
        vi: 'Nó vừa cử động vừa lắng nghe, nó có thể nghe thấy những âm thanh mà chúng ta không nghe thấy.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển sang tàu điện ngầm. (Ví dụ)',
      },
      {
        key: 'F',
        zh: '公园和动物园我都想去。',
        pinyin: 'Gōngyuán hé dòngwùyuán wǒ dōu xiǎng qù.',
        vi: 'Cả công viên lẫn sở thú tôi đều muốn đi.',
      },
    ],
    part1: [
      {
        num: 11,
        zh: '这张照片是在北京动物园照的吗？',
        pinyin: 'Zhè zhāng zhàopiàn shì zài Běijīng Dòngwùyuán zhào de ma?',
        vi: 'Tấm ảnh này chụp ở Sở thú Bắc Kinh phải không?',
        correctKey: 'C',
      },
      {
        num: 12,
        zh: '你怎么知道它还想吃东西？',
        pinyin: 'Nǐ zěnme zhīdào tā hái xiǎng chī dōngxi?',
        vi: 'Sao bạn biết nó vẫn muốn ăn?',
        correctKey: 'A',
      },
      {
        num: 13,
        zh: '它看上去有点儿奇怪，半天没动了。',
        pinyin: 'Tā kànshàngqù yǒudiǎnr qíguài, bàntiān méi dòng le.',
        vi: 'Trông nó hơi kỳ lạ, mãi chẳng cử động gì cả.',
        correctKey: 'B',
      },
      {
        num: 14,
        zh: '这个周末你想去哪儿玩？',
        pinyin: 'Zhège zhōumò nǐ xiǎng qù nǎr wán?',
        vi: 'Cuối tuần này bạn muốn đi đâu chơi?',
        correctKey: 'F',
      },
      {
        num: 15,
        zh: '这只小狗真可爱，它的耳朵为什么一直动？',
        pinyin: 'Zhè zhī xiǎogǒu zhēn kě’ài, tā de ěrduo wèishénme yìzhí dòng?',
        vi: 'Chú chó nhỏ này thật đáng yêu, sao tai nó cứ động đậy mãi thế?',
        correctKey: 'D',
      },
    ],
    part2WordBank: [
      { key: 'A', zh: '其实', pinyin: 'qíshí', vi: 'thật ra' },
      { key: 'B', zh: '好像', pinyin: 'hǎoxiàng', vi: 'hình như, giống như' },
      { key: 'C', zh: '关于', pinyin: 'guānyú', vi: 'về, liên quan đến' },
      { key: 'D', zh: '认得', pinyin: 'rènde', vi: 'nhận ra, quen biết' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '身边', pinyin: 'shēnbiān', vi: 'bên cạnh, bên mình' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '大家都以为他的工作不累，（　）他每天早上五点多就起床，去照顾这些小动物。',
            pinyin:
              'Dàjiā dōu yǐwéi tā de gōngzuò bú lèi, (qíshí) tā měitiān zǎoshang wǔ diǎn duō jiù qǐchuáng, qù zhàogù zhèxiē xiǎo dòngwù.',
            vi: 'Mọi người đều tưởng công việc của anh ấy không mệt, (thật ra) sáng nào hơn năm giờ anh ấy đã dậy đi chăm sóc những con vật nhỏ này rồi.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 17,
        lines: [
          {
            zh: '我看了一个（　）大熊猫的节目，现在非常想去动物园看大熊猫。',
            pinyin:
              'Wǒ kànle yí gè (guānyú) dàxióngmāo de jiémù, xiànzài fēicháng xiǎng qù dòngwùyuán kàn dàxióngmāo.',
            vi: 'Tôi đã xem một chương trình (về) gấu trúc lớn, giờ rất muốn đến sở thú xem gấu trúc lớn.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 18,
        lines: [
          {
            zh: '虽然我不能每天在它（　），但是一有时间我就回家看它。',
            pinyin: 'Suīrán wǒ bù néng měitiān zài tā (shēnbiān), dànshì yì yǒu shíjiān wǒ jiù huíjiā kàn tā.',
            vi: 'Tuy tôi không thể ở (bên cạnh) nó mỗi ngày, nhưng hễ có thời gian là tôi lại về nhà thăm nó.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '前面那只猫（　）你家的猫。',
            pinyin: 'Qiánmiàn nà zhī māo (hǎoxiàng) nǐ jiā de māo.',
            vi: 'Con mèo phía trước (giống như / hình như là) mèo nhà bạn.',
          },
          {
            speaker: 'B',
            zh: '不是，那是我邻居的猫。',
            pinyin: 'Bú shì, nà shì wǒ línjū de māo.',
            vi: 'Không phải, đó là mèo nhà hàng xóm tôi.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '你家的狗看见你以后为什么一直叫？',
            pinyin: 'Nǐ jiā de gǒu kànjiàn nǐ yǐhòu wèishénme yìzhí jiào?',
            vi: 'Sao con chó nhà bạn nhìn thấy bạn xong cứ sủa mãi thế?',
          },
          {
            speaker: 'B',
            zh: '我离开家时间太久了，它已经不（　）我了。',
            pinyin: 'Wǒ líkāi jiā shíjiān tài jiǔ le, tā yǐjīng bú (rènde) wǒ le.',
            vi: 'Tôi rời nhà lâu quá rồi, nó không còn (nhận ra) tôi nữa.',
          },
        ],
        correctKey: 'D',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh:
          '这几只小鸟现在什么都不会做，只会张着嘴等吃的，差不多一个星期以后才能用眼睛看这个世界。',
        passagePinyin:
          'Zhè jǐ zhī xiǎoniǎo xiànzài shénme dōu bú huì zuò, zhǐ huì zhāngzhe zuǐ děng chī de, chàbuduō yí gè xīngqī yǐhòu cái néng yòng yǎnjing kàn zhège shìjiè.',
        passageVi:
          'Mấy chú chim non này hiện giờ chưa biết làm gì cả, chỉ biết há miệng chờ đồ ăn, khoảng một tuần sau mới có thể dùng mắt nhìn thế giới này.',
        questionZh: '小鸟现在怎么样？',
        questionPinyin: 'Xiǎoniǎo xiànzài zěnmeyàng?',
        questionVi: 'Những chú chim non hiện giờ như thế nào?',
        options: [
          { key: 'A', zh: '会自己找吃的', pinyin: 'huì zìjǐ zhǎo chī de', vi: 'Biết tự tìm thức ăn' },
          { key: 'B', zh: '能看清楚东西', pinyin: 'néng kàn qīngchu dōngxi', vi: 'Có thể nhìn rõ mọi vật' },
          { key: 'C', zh: '只会等着吃东西', pinyin: 'zhǐ huì děngzhe chī dōngxi', vi: 'Chỉ biết chờ ăn' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh:
          '这种鱼很奇怪，嘴像鸟一样，长长的，还有两只大大的眼睛，它在水里游的时候，一会儿快一会儿慢，好像在做游戏。',
        passagePinyin:
          'Zhè zhǒng yú hěn qíguài, zuǐ xiàng niǎo yíyàng, chángcháng de, hái yǒu liǎng zhī dàdà de yǎnjing, tā zài shuǐlǐ yóu de shíhou, yíhuìr kuài yíhuìr màn, hǎoxiàng zài zuò yóuxì.',
        passageVi:
          'Loài cá này rất kỳ lạ, miệng giống như chim, dài dài, còn có hai con mắt to tròn; lúc bơi trong nước, nó lúc nhanh lúc chậm, trông như đang chơi trò chơi vậy.',
        questionZh: '这种鱼：',
        questionPinyin: 'Zhè zhǒng yú:',
        questionVi: 'Loài cá này:',
        options: [
          { key: 'A', zh: '喜欢做游戏', pinyin: 'xǐhuan zuò yóuxì', vi: 'Thích chơi trò chơi' },
          { key: 'B', zh: '游得一直很快', pinyin: 'yóu de yìzhí hěn kuài', vi: 'Bơi lúc nào cũng rất nhanh' },
          { key: 'C', zh: '看起来很奇怪', pinyin: 'kànqǐlái hěn qíguài', vi: 'Trông rất kỳ lạ' },
        ],
        correctKey: 'C',
      },
      {
        num: 23,
        passageZh:
          '丽丽发现她的小猫好像生病了，它一直在沙发上，不吃东西也不愿意动。丽丽很担心，决定带它去家附近的动物医院看看。到了医院门口，她才知道医院冬天比夏天早关门一个小时，现在医生都下班了。丽丽只能先把小猫带回家照顾，明天早上再带它去看医生。',
        passagePinyin:
          'Lìli fāxiàn tā de xiǎomāo hǎoxiàng shēngbìng le, tā yìzhí zài shāfā shàng, bù chī dōngxi yě bú yuànyì dòng. Lìli hěn dānxīn, juédìng dài tā qù jiā fùjìn de dòngwù yīyuàn kànkan. Dàole yīyuàn ménkǒu, tā cái zhīdào yīyuàn dōngtiān bǐ xiàtiān zǎo guānmén yí gè xiǎoshí, xiànzài yīshēng dōu xiàbān le. Lìli zhǐ néng xiān bǎ xiǎomāo dài huíjiā zhàogù, míngtiān zǎoshang zài dài tā qù kàn yīshēng.',
        passageVi:
          'Lệ Lệ phát hiện chú mèo nhỏ của mình hình như bị ốm rồi, nó cứ nằm mãi trên ghế sofa, không ăn uống cũng chẳng chịu cử động. Lệ Lệ rất lo lắng, quyết định đưa nó đến bệnh viện thú y gần nhà khám. Đến cổng bệnh viện cô mới biết mùa đông bệnh viện đóng cửa sớm hơn mùa hè một tiếng, giờ bác sĩ đều đã tan làm. Lệ Lệ đành đưa mèo con về nhà chăm sóc trước, sáng mai lại đưa nó đi khám bác sĩ.',
        questionZh: '丽丽带小猫去医院时，发现：',
        questionPinyin: 'Lìli dài xiǎomāo qù yīyuàn shí, fāxiàn:',
        questionVi: 'Khi Lệ Lệ đưa mèo con đến bệnh viện, cô phát hiện:',
        options: [
          { key: 'A', zh: '医生很忙', pinyin: 'yīshēng hěn máng', vi: 'Bác sĩ rất bận' },
          { key: 'B', zh: '小猫病好了', pinyin: 'xiǎomāo bìng hǎo le', vi: 'Mèo con đã khỏi bệnh' },
          { key: 'C', zh: '医院关门了', pinyin: 'yīyuàn guānmén le', vi: 'Bệnh viện đã đóng cửa' },
        ],
        correctKey: 'C',
      },
      {
        num: 24,
        passageZh:
          '（同第23题）丽丽只能先把小猫带回家照顾，明天早上再带它去看医生。',
        passagePinyin:
          '(Tóng dì 23 tí) Lìli zhǐ néng xiān bǎ xiǎomāo dài huíjiā zhàogù, míngtiān zǎoshang zài dài tā qù kàn yīshēng.',
        passageVi:
          '(Cùng đoạn câu 23) Lệ Lệ chỉ có thể đưa mèo con về nhà chăm sóc trước, sáng mai lại đưa nó đi khám bác sĩ.',
        questionZh: '丽丽什么时候再带小猫去医院？',
        questionPinyin: 'Lìli shénme shíhou zài dài xiǎomāo qù yīyuàn?',
        questionVi: 'Khi nào Lệ Lệ lại đưa mèo con đến bệnh viện?',
        options: [
          { key: 'A', zh: '今天晚上', pinyin: 'jīntiān wǎnshang', vi: 'Tối hôm nay' },
          { key: 'B', zh: '明天早上', pinyin: 'míngtiān zǎoshang', vi: 'Sáng ngày mai' },
          { key: 'C', zh: '明天中午', pinyin: 'míngtiān zhōngwǔ', vi: 'Trưa ngày mai' },
        ],
        correctKey: 'B',
      },
    ],
  },

  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '它已经吃',
        afterBlankZh: '了，现在在我脚边睡觉呢。',
        targetPinyin: 'bǎo',
        fullPinyin: 'Tā yǐjīng chībǎo le, xiànzài zài wǒ jiǎobiān shuìjiào ne.',
        meaningVi: 'Nó đã ăn no rồi, giờ đang ngủ bên chân tôi kìa.',
        answerChar: '饱',
      },
      {
        num: 26,
        beforeBlankZh: '我妹妹从小就喜欢小动',
        afterBlankZh: '，她一直想养一条小狗。',
        targetPinyin: 'wù',
        fullPinyin: 'Wǒ mèimei cóngxiǎo jiù xǐhuan xiǎo dòngwù, tā yìzhí xiǎng yǎng yì tiáo xiǎogǒu.',
        meaningVi: 'Em gái tôi từ nhỏ đã thích động vật nhỏ, em ấy luôn muốn nuôi một chú chó con.',
        answerChar: '物',
      },
      {
        num: 27,
        beforeBlankZh: '这只小鸟一直',
        afterBlankZh: '着嘴，等着吃东西。',
        targetPinyin: 'zhāng',
        fullPinyin: 'Zhè zhī xiǎoniǎo yìzhí zhāngzhe zuǐ, děngzhe chī dōngxi.',
        meaningVi: 'Chú chim nhỏ này cứ há miệng mãi, chờ được ăn.',
        answerChar: '张',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '脏',
        givenWordPinyin: 'zāng',
        givenWordVi: 'bẩn',
        crop: {
          page: 147,
          x: 16.0,
          y: 43.6,
          w: 19.0,
          h: 11.0,
          alt: 'Cậu bé ngồi dưới đất bùn ôm chú chó nhỏ bị lấm bẩn',
        },
        sampleSentenceZh: '小男孩和小狗在地上玩，衣服和脸上都很脏。',
        sampleSentencePinyin: 'Xiǎo nánhái hé xiǎogǒu zài dìshàng wán, yīfu hé liǎnshàng dōu hěn zāng.',
        sampleSentenceVi: 'Cậu bé và chú chó nhỏ chơi trên mặt đất, quần áo và mặt đều rất bẩn.',
      },
      {
        num: 29,
        givenWord: '脸',
        givenWordPinyin: 'liǎn',
        givenWordVi: 'mặt, khuôn mặt',
        crop: {
          page: 147,
          x: 16.0,
          y: 59.5,
          w: 19.0,
          h: 11.0,
          alt: 'Người phụ nữ đang rửa mặt bên bồn rửa',
        },
        sampleSentenceZh: '她每天早上起床后都会认真洗脸。',
        sampleSentencePinyin: 'Tā měitiān zǎoshang qǐchuáng hòu dōu huì rènzhēn xǐliǎn.',
        sampleSentenceVi: 'Sáng nào sau khi thức dậy cô ấy cũng rửa mặt cẩn thận.',
      },
      {
        num: 30,
        givenWord: '照顾',
        givenWordPinyin: 'zhàogù',
        givenWordVi: 'chăm sóc',
        crop: {
          page: 147,
          x: 16.0,
          y: 75.3,
          w: 19.0,
          h: 11.0,
          alt: 'Người đang cho ăn và chăm sóc đàn chó trên bãi cỏ',
        },
        sampleSentenceZh: '他每天都要照顾这么多只小狗。',
        sampleSentencePinyin: 'Tā měitiān dōu yào zhàogù zhème duō zhī xiǎogǒu.',
        sampleSentenceVi: 'Ngày nào anh ấy cũng phải chăm sóc từng này chú chó nhỏ.',
      },
    ],
  },
};
