import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L11_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 11,
  imageFolder: 'hsk3-wb-lesson11',
  titleZh: '看来我没办法解决这个问题',
  titlePinyin: 'Kànlái wǒ méi bànfǎ jiějué zhège wèntí',
  titleEn: "It seems I can't solve this problem",
  titleVi: 'Xem ra tôi không có cách nào giải quyết vấn đề này',
  pageRange: '094–102',
  audioSrc: '/audio/hsk3-wb/lesson-11.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 11 (Câu 1–10 · Trang 096–097)',

  /* ===================== 小语讲堂 (Trang 094–095) ===================== */
  similarPair: {
    charA: '轻',
    charAPinyin: 'qīng',
    charB: '经',
    charBPinyin: 'jīng',
    diffHintVi:
      '“轻” có bộ Xa (车) bên trái — nghĩa là nhẹ, trẻ (年轻 trẻ trung); “经” có bộ Mịch (纟) bên trái — nghĩa là trải qua, thường xuyên (经常 thường xuyên, 经理 giám đốc).',
    wordsA: ['年轻'],
    sentenceA: '我妈妈看起来非常年轻。',
    sentenceAVi: 'Mẹ tôi trông rất trẻ.',
    wordsB: ['经常', '经理'],
    sentenceB: '你最近怎么经常请假？',
    sentenceBVi: 'Gần đây sao bạn lại thường xuyên xin nghỉ phép thế?',
  },

  polyphonic: {
    char: '地',
    readings: [
      {
        wordZh: '地点',
        pinyin: 'dìdiǎn',
        meaningVi: 'địa điểm',
        sentenceZh: '房间里一个人都没有，看来我记错地点了。',
        sentenceVi: 'Trong phòng chẳng có ai cả, xem ra tôi nhớ nhầm địa điểm rồi.',
      },
      {
        wordZh: '高兴地说',
        pinyin: 'gāoxìng de shuō',
        meaningVi: 'vui vẻ nói (trợ từ kết cấu)',
        sentenceZh: '她高兴地说：“我把工作做完了，可以下班了！”',
        sentenceVi: 'Cô ấy vui vẻ nói: “Tôi làm xong việc rồi, có thể tan làm rồi!”',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '日常办公',
      themeEn: 'Daily Work',
      themeVi: 'Công việc văn phòng hằng ngày',
      words: [
        '公司',
        '工作',
        '会议',
        '开会',
        '会',
        '办公室',
        '室',
        '笔记本',
        '电脑',
        '声音',
        '邮箱',
        '邮件',
        '本子',
        '纸',
        '笔',
        '铅笔',
        '包',
        '解决',
        '请假',
        '休假',
        '上班',
        '下班',
      ],
    },
    {
      themeZh: '职业选择',
      themeEn: 'Career Options',
      themeVi: 'Lựa chọn nghề nghiệp',
      words: ['经理', '医生', '老师', '服务员', '司机', '运动员', '同事', '城市', '市', '机会'],
    },
  ],

  wordBankDetails: [
    {
      zh: '会',
      pinyin: 'huì',
      pos: 'n.',
      meaningVi: 'cuộc họp, buổi họp',
      collocationZh: '重要的会',
      exampleZh: '明天的会很重要，谁都不能请假。',
      dialogueA: '经理，明天上午您有一个会。',
      dialogueB: '好的，会议几点开始？',
    },
    {
      zh: '市',
      pinyin: 'shì',
      pos: 'n.',
      meaningVi: 'thành phố',
      collocationZh: '北京市',
      exampleZh: '您去前面的车站看看吧，那儿好像有几辆车是往市里开的。',
      dialogueA: '我在您办公室外面呢，房间里没人。',
      dialogueB: '不好意思，我今天不在市里，明天回去。',
    },
  ],

  /* ===================== 模拟测练 · 一、听力 (Trang 096–097) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 96, x: 24.4, y: 34.7, w: 21.6, h: 8.6, alt: 'Mọi người đang họp trong phòng họp' },
        captionVi: 'Mọi người đang họp trong phòng họp',
      },
      {
        key: 'B',
        crop: { page: 96, x: 65.2, y: 34.7, w: 21.8, h: 8.6, alt: 'Chiếc máy tính xách tay đặt trên bàn' },
        captionVi: 'Chiếc máy tính xách tay đặt trên bàn',
      },
      {
        key: 'C',
        crop: { page: 96, x: 24.4, y: 46.5, w: 21.6, h: 8.6, alt: 'Cô gái kéo vali vẫy tay chào tạm biệt' },
        captionVi: 'Cô gái kéo vali vẫy tay chào tạm biệt',
      },
      {
        key: 'D',
        crop: { page: 96, x: 65.2, y: 46.5, w: 21.8, h: 8.6, alt: 'Nhân viên nữ đang nghe điện thoại' },
        captionVi: 'Cô gái đang nghe điện thoại (Ví dụ)',
      },
    ],

    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '安妮是什么时候离开中国的？',
            pinyin: 'Ānnī shì shénme shíhou líkāi Zhōngguó de?',
            vi: 'Annie rời khỏi Trung Quốc lúc nào vậy?',
          },
          {
            speaker: '男',
            zh: '她是昨天下午走的。',
            pinyin: 'Tā shì zuótiān xiàwǔ zǒu de.',
            vi: 'Cô ấy đi vào chiều hôm qua.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '这是你的新笔记本电脑吗？',
            pinyin: 'Zhè shì nǐ de xīn bǐjìběn diànnǎo ma?',
            vi: 'Đây là máy tính xách tay mới của bạn à?',
          },
          {
            speaker: '女',
            zh: '是的，我上个星期买的。',
            pinyin: 'Shì de, wǒ shàng gè xīngqī mǎi de.',
            vi: 'Đúng vậy, tôi mua tuần trước.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '你看见经理了吗？我找他有点儿事。',
            pinyin: 'Nǐ kànjiàn jīnglǐ le ma? Wǒ zhǎo tā yǒudiǎnr shì.',
            vi: 'Bạn có thấy giám đốc không? Tôi tìm anh ấy có chút việc.',
          },
          {
            speaker: '男',
            zh: '他在会议室开会呢，你有急事就去那儿找他吧。',
            pinyin: 'Tā zài huìyìshì kāihuì ne, nǐ yǒu jíshì jiù qù nàr zhǎo tā ba.',
            vi: 'Anh ấy đang họp trong phòng họp, nếu bạn có việc gấp thì qua đó tìm anh ấy đi.',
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
            zh: '我有两张音乐会的票，明晚一起去吧。',
            pinyin: 'Wǒ yǒu liǎng zhāng yīnyuèhuì de piào, míngwǎn yìqǐ qù ba.',
            vi: 'Tôi có hai vé buổi hòa nhạc, tối mai cùng đi nhé.',
          },
          {
            speaker: '女',
            zh: '我明晚要参加一个比赛，你再问问别人吧。',
            pinyin: 'Wǒ míngwǎn yào cānjiā yí gè bǐsài, nǐ zài wènwen biérén ba.',
            vi: 'Tối mai tôi phải tham gia một cuộc thi, bạn hỏi người khác thử xem.',
          },
        ],
        questionZh: '女的明晚要做什么？',
        questionPinyin: 'Nǚ de míngwǎn yào zuò shénme?',
        questionVi: 'Người nữ tối mai phải làm gì?',
        options: [
          { key: 'A', zh: '参加比赛', pinyin: 'cānjiā bǐsài', vi: 'Tham gia cuộc thi' },
          { key: 'B', zh: '听音乐会', pinyin: 'tīng yīnyuèhuì', vi: 'Đi nghe hòa nhạc' },
          { key: 'C', zh: '问别人事情', pinyin: 'wèn biérén shìqing', vi: 'Hỏi người khác chút chuyện' },
        ],
        correctKey: 'A',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '小李今天怎么没来上班？生病了吗？',
            pinyin: 'Xiǎo Lǐ jīntiān zěnme méi lái shàngbān? Shēngbìng le ma?',
            vi: 'Tiểu Lý hôm nay sao không đến làm việc? Bị ốm à?',
          },
          {
            speaker: '男',
            zh: '经理，他请假了，今天他姐姐结婚。',
            pinyin: 'Jīnglǐ, tā qǐngjià le, jīntiān tā jiějie jiéhūn.',
            vi: 'Thưa giám đốc, cậu ấy xin nghỉ phép rồi, hôm nay chị gái cậu ấy kết hôn.',
          },
        ],
        questionZh: '小李今天为什么请假？',
        questionPinyin: 'Xiǎo Lǐ jīntiān wèishénme qǐngjià?',
        questionVi: 'Tại sao hôm nay Tiểu Lý xin nghỉ phép?',
        options: [
          { key: 'A', zh: '他生病了', pinyin: 'tā shēngbìng le', vi: 'Cậu ấy bị ốm' },
          { key: 'B', zh: '他今天结婚', pinyin: 'tā jīntiān jiéhūn', vi: 'Hôm nay cậu ấy kết hôn' },
          { key: 'C', zh: '他姐姐结婚', pinyin: 'tā jiějie jiéhūn', vi: 'Chị gái cậu ấy kết hôn' },
        ],
        correctKey: 'C',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '手机的事情是怎么解决的？',
            pinyin: 'Shǒujī de shìqing shì zěnme jiějué de?',
            vi: 'Chuyện chiếc điện thoại đã được giải quyết thế nào rồi?',
          },
          {
            speaker: '女',
            zh: '他们愿意为我换个新的，让我下午过去拿。',
            pinyin: 'Tāmen yuànyì wèi wǒ huàn gè xīn de, ràng wǒ xiàwǔ guòqù ná.',
            vi: 'Họ đồng ý đổi cho tôi một chiếc mới, bảo tôi chiều nay qua lấy.',
          },
          {
            speaker: '男',
            zh: '看来那个商店的服务还不错。',
            pinyin: 'Kànlái nàge shāngdiàn de fúwù hái búcuò.',
            vi: 'Xem ra dịch vụ của cửa hàng đó cũng khá tốt đấy.',
          },
          {
            speaker: '女',
            zh: '是啊，以后你买手机、电脑什么的，也可以去那儿。',
            pinyin: 'Shì a, yǐhòu nǐ mǎi shǒujī, diànnǎo shénme de, yě kěyǐ qù nàr.',
            vi: 'Đúng vậy, sau này bạn mua điện thoại, máy tính gì đó cũng có thể tới chỗ đó.',
          },
        ],
        questionZh: '女的下午要去做什么？',
        questionPinyin: 'Nǚ de xiàwǔ yào qù zuò shénme?',
        questionVi: 'Buổi chiều người nữ định đi làm gì?',
        options: [
          { key: 'A', zh: '换手机', pinyin: 'huàn shǒujī', vi: 'Đổi điện thoại' },
          { key: 'B', zh: '买电脑', pinyin: 'mǎi diànnǎo', vi: 'Mua máy tính' },
          { key: 'C', zh: '买手机', pinyin: 'mǎi shǒujī', vi: 'Mua điện thoại' },
        ],
        correctKey: 'A',
      },
    ],

    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '我妹妹还没结婚，她一点儿也不着急。我给她介绍过几位男同事，她都不太满意。',
            pinyin: 'Wǒ mèimei hái méi jiéhūn, tā yìdiǎnr yě bù zháojí. Wǒ gěi tā jièshàoguo jǐ wèi nán tóngshì, tā dōu bú tài mǎnyì.',
            vi: 'Em gái tôi vẫn chưa kết hôn, em ấy chẳng vội vàng chút nào. Tôi đã giới thiệu cho em mấy đồng nghiệp nam nhưng em đều không ưng ý lắm.',
          },
        ],
        questionZh: '关于说话人的妹妹，可以知道什么？',
        questionPinyin: 'Guānyú shuōhuàrén de mèimei, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về em gái của người nói?',
        options: [
          { key: 'A', zh: '还没结婚', pinyin: 'hái méi jiéhūn', vi: 'Vẫn chưa kết hôn' },
          { key: 'B', zh: '非常想结婚', pinyin: 'fēicháng xiǎng jiéhūn', vi: 'Rất muốn kết hôn' },
          { key: 'C', zh: '对自己不满意', pinyin: 'duì zìjǐ bù mǎnyì', vi: 'Không hài lòng với bản thân' },
        ],
        correctKey: 'A',
      },
      {
        num: 8,
        lines: [
          {
            zh: '我要先离开了，下午公司有一个很重要的会议，我必须参加。以后有机会咱们再出来喝茶吧，再见。',
            pinyin: 'Wǒ yào xiān líkāi le, xiàwǔ gōngsī yǒu yí gè hěn zhòngyào de huìyì, wǒ bìxū cānjiā. Yǐhòu yǒu jīhuì zánmen zài chūlái hēchá ba, zàijiàn.',
            vi: 'Tôi phải đi trước rồi, buổi chiều công ty có một cuộc họp rất quan trọng mà tôi bắt buộc phải tham gia. Sau này có dịp chúng ta lại ra ngoài uống trà nhé, tạm biệt.',
          },
        ],
        questionZh: '说话人下午要做什么？',
        questionPinyin: 'Shuōhuàrén xiàwǔ yào zuò shénme?',
        questionVi: 'Buổi chiều người nói phải làm gì?',
        options: [
          { key: 'A', zh: '离开公司', pinyin: 'líkāi gōngsī', vi: 'Rời khỏi công ty' },
          { key: 'B', zh: '参加会议', pinyin: 'cānjiā huìyì', vi: 'Tham gia cuộc họp' },
          { key: 'C', zh: '跟朋友喝茶', pinyin: 'gēn péngyou hēchá', vi: 'Uống trà cùng bạn bè' },
        ],
        correctKey: 'B',
      },
      {
        num: 9,
        lines: [
          {
            zh: '我晚上睡觉前，喜欢把笔记本电脑放在床上，看看电影，上上网。虽然工作了一天挺累的，但是有时候越看越想看，经常一两点才睡觉，特别影响休息。昨晚我又看了两个电影，每个都特别有意思，看完都三点多了。今天早上我觉得不太舒服，只能给经理发一封邮件请假。以后我一定要早点儿休息，不影响上班。',
            pinyin:
              'Wǒ wǎnshang shuìjiào qián, xǐhuan bǎ bǐjìběn diànnǎo fàng zài chuáng shàng, kànkan diànyǐng, shàngshang wǎng. Suīrán gōngzuò le yì tiān tǐng lèi de, dànshì yǒu shíhou yuè kàn yuè xiǎng kàn, jīngcháng yī liǎng diǎn cái shuìjiào, tèbié yǐngxiǎng xiūxi. Zuówǎn wǒ yòu kànle liǎng gè diànyǐng, měi gè dōu tèbié yǒuyìsi, kànwán dōu sān diǎn duō le. Jīntiān zǎoshang wǒ juéde bú tài shūfu, zhǐnéng gěi jīnglǐ fā yì fēng yóujiàn qǐngjià. Yǐhòu wǒ yídìng yào zǎodiǎnr xiūxi, bù yǐngxiǎng shàngbān.',
            vi: 'Trước khi đi ngủ buổi tối, tôi thích đặt máy tính xách tay trên giường, xem phim, lướt mạng. Tuy làm việc cả ngày khá mệt nhưng có lúc càng xem càng muốn xem, thường xuyên một hai giờ mới đi ngủ, ảnh hưởng rất nhiều đến việc nghỉ ngơi. Tối qua tôi lại xem hai bộ phim, bộ nào cũng cực kỳ thú vị, xem xong đã hơn ba giờ. Sáng nay tôi thấy trong người không được khỏe, đành phải gửi email cho giám đốc xin nghỉ phép. Sau này tôi nhất định phải nghỉ sớm hơn để không ảnh hưởng đến công việc.',
          },
        ],
        questionZh: '关于说话人，可以知道什么？',
        questionPinyin: 'Guānyú shuōhuàrén, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về người nói?',
        options: [
          { key: 'A', zh: '睡前常看电影', pinyin: 'shuìqián cháng kàn diànyǐng', vi: 'Thường xem phim trước khi ngủ' },
          { key: 'B', zh: '每天很早睡觉', pinyin: 'měitiān hěn zǎo shuìjiào', vi: 'Ngày nào cũng đi ngủ rất sớm' },
          { key: 'C', zh: '觉得上网挺累的', pinyin: 'juéde shàngwǎng tǐng lèi de', vi: 'Thấy lướt mạng khá mệt' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        lines: [
          {
            zh: '我晚上睡觉前，喜欢把笔记本电脑放在床上，看看电影，上上网。昨晚我又看了两个电影，看完都三点多了。今天早上我觉得不太舒服，只能给经理发一封邮件请假。以后我一定要早点儿休息，不影响上班。',
            pinyin:
              'Wǒ wǎnshang shuìjiào qián, xǐhuan bǎ bǐjìběn diànnǎo fàng zài chuáng shàng, kànkan diànyǐng, shàngshang wǎng. Zuówǎn wǒ yòu kànle liǎng gè diànyǐng, kànwán dōu sān diǎn duō le. Jīntiān zǎoshang wǒ juéde bú tài shūfu, zhǐnéng gěi jīnglǐ fā yì fēng yóujiàn qǐngjià. Yǐhòu wǒ yídìng yào zǎodiǎnr xiūxi, bù yǐngxiǎng shàngbān.',
            vi: 'Tối qua tôi xem hai bộ phim đến hơn 3 giờ sáng. Sáng nay cảm thấy không được khỏe nên đành gửi một bức email cho giám đốc để xin nghỉ phép.',
          },
        ],
        questionZh: '说话人为什么给经理发邮件？',
        questionPinyin: 'Shuōhuàrén wèishénme gěi jīnglǐ fā yóujiàn?',
        questionVi: 'Tại sao người nói gửi email cho giám đốc?',
        options: [
          { key: 'A', zh: '要请假', pinyin: 'yào qǐngjià', vi: 'Muốn xin nghỉ phép' },
          { key: 'B', zh: '要去医院', pinyin: 'yào qù yīyuàn', vi: 'Muốn đi bệnh viện' },
          { key: 'C', zh: '想去看电影', pinyin: 'xiǎng qù kàn diànyǐng', vi: 'Muốn đi xem phim' },
        ],
        correctKey: 'A',
      },
    ],
  },

  /* ===================== 模拟测练 · 二、阅读 (Trang 098–100) ===================== */
  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '对我来说，开心最重要。',
        pinyin: 'Duì wǒ lái shuō, kāixīn zuì zhòngyào.',
        vi: 'Đối với tôi, vui vẻ là quan trọng nhất.',
      },
      {
        key: 'B',
        zh: '我想我会把他们接到我这儿。',
        pinyin: 'Wǒ xiǎng wǒ huì bǎ tāmen jiēdào wǒ zhèr.',
        vi: 'Tôi nghĩ tôi sẽ đón họ đến chỗ tôi sống.',
      },
      {
        key: 'C',
        zh: '啊，不好意思，那应该在哪儿开会？',
        pinyin: 'À, bù hǎoyìsi, nà yīnggāi zài nǎr kāihuì?',
        vi: 'À, ngại quá, vậy cuộc họp nên tổ chức ở đâu?',
      },
      {
        key: 'D',
        zh: '是的，生活很方便，环境也不错，我很满意。',
        pinyin: 'Shì de, shēnghuó hěn fāngbiàn, huánjìng yě búcuò, wǒ hěn mǎnyì.',
        vi: 'Đúng vậy, sinh hoạt rất tiện lợi, môi trường cũng ổn, tôi rất hài lòng.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển tàu điện ngầm. (Ví dụ)',
      },
      {
        key: 'F',
        zh: '901室或902室都行，现在里面都有我的同事。',
        pinyin: '901 shì huò 902 shì dōu xíng, xiànzài lǐmiàn dōu yǒu wǒ de tóngshì.',
        vi: 'Phòng 901 hay 902 đều được, hiện trong đó đều có đồng nghiệp của tôi.',
      },
    ],

    part1: [
      {
        num: 11,
        zh: '小王，你把会议地点写错了。',
        pinyin: 'Xiǎo Wáng, nǐ bǎ huìyì dìdiǎn xiěcuò le.',
        vi: 'Tiểu Vương, cậu viết nhầm địa điểm họp rồi.',
        correctKey: 'C',
      },
      {
        num: 12,
        zh: '看来你很喜欢这个小区。',
        pinyin: 'Kànlái nǐ hěn xǐhuan zhège xiǎoqū.',
        vi: 'Xem ra bạn rất thích khu dân cư này.',
        correctKey: 'D',
      },
      {
        num: 13,
        zh: '请问，我把笔记本送到哪儿？',
        pinyin: 'Qǐngwèn, wǒ bǎ bǐjìběn sòngdào nǎr?',
        vi: 'Xin hỏi, tôi mang sổ ghi chép (hoặc laptop) gửi đến đâu?',
        correctKey: 'F',
      },
      {
        num: 14,
        zh: '你找工作的时候，最关心什么？',
        pinyin: 'Nǐ zhǎo gōngzuò de shíhou, zuì guānxīn shénme?',
        vi: 'Khi tìm việc làm, bạn quan tâm điều gì nhất?',
        correctKey: 'A',
      },
      {
        num: 15,
        zh: '你会为家人离开这里，回到他们住的城市吗？',
        pinyin: 'Nǐ huì wèi jiārén líkāi zhèlǐ, huídào tāmen zhù de chéngshì ma?',
        vi: 'Bạn có vì gia đình mà rời khỏi đây, quay về thành phố nơi họ sống không?',
        correctKey: 'B',
      },
    ],

    part2WordBank: [
      { key: 'A', zh: '城市', pinyin: 'chéngshì', vi: 'thành phố' },
      { key: 'B', zh: '邮箱', pinyin: 'yóuxiāng', vi: 'hộp thư điện tử' },
      { key: 'C', zh: '机会', pinyin: 'jīhuì', vi: 'cơ hội' },
      { key: 'D', zh: '办法', pinyin: 'bànfǎ', vi: 'cách, biện pháp' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '后天', pinyin: 'hòutiān', vi: 'ngày kia' },
    ],

    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '我今天得到了一个去上海工作的（ ），特别开心。',
            pinyin: 'Wǒ jīntiān dédào le yí gè qù Shànghǎi gōngzuò de (jīhuì), tèbié kāixīn.',
            vi: 'Hôm nay tôi nhận được một cơ hội đi Thượng Hải làm việc, cực kỳ vui.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 17,
        lines: [
          {
            zh: '我（ ）就休假了，这两天做不完这个工作，您还是让别人做吧。',
            pinyin: 'Wǒ (hòutiān) jiù xiūjià le, zhè liǎng tiān zuò bu wán zhège gōngzuò, nín háishi ràng biérén zuò ba.',
            vi: 'Ngày kia tôi đã nghỉ phép rồi, hai ngày nay không làm xong việc này được đâu, ngài vẫn nên giao cho người khác làm đi.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 18,
        lines: [
          {
            zh: '他们都收到公司发的邮件了，我的（ ）里怎么没有？',
            pinyin: 'Tāmen dōu shōudào gōngsī fā de yóujiàn le, wǒ de (yóuxiāng) lǐ zěnme méiyǒu?',
            vi: 'Họ đều nhận được email công ty gửi rồi, sao trong hộp thư của tôi lại không có?',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你去过哪些（ ）？',
            pinyin: 'Nǐ qùguo nǎxiē (chéngshì)?',
            vi: 'Bạn đã từng đi những thành phố nào?',
          },
          {
            speaker: 'B',
            zh: '我才来中国三个星期，除了北京，哪儿都没去过。',
            pinyin: 'Wǒ cái lái Zhōngguó sān gè xīngqī, chúle Běijīng, nǎr dōu méi qùguo.',
            vi: 'Tôi mới đến Trung Quốc được ba tuần, ngoài Bắc Kinh ra thì chưa đi đâu cả.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '会议室的电脑坏了，你有什么（ ）吗？',
            pinyin: 'Huìyìshì de diànnǎo huài le, nǐ yǒu shénme (bànfǎ) ma?',
            vi: 'Máy tính ở phòng họp hỏng rồi, bạn có cách nào không?',
          },
          {
            speaker: 'B',
            zh: '我去拿办公室的笔记本电脑吧，看看能不能接上。',
            pinyin: 'Wǒ qù ná bàngōngshì de bǐjìběn diànnǎo ba, kànkan néng bu néng jiēshàng.',
            vi: 'Để tôi đi lấy laptop ở văn phòng xem có kết nối được không.',
          },
        ],
        correctKey: 'D',
      },
    ],

    part3: [
      {
        num: 21,
        passageZh:
          '我最愿意教小学生，因为孩子的世界很简单，跟他们在一起，我觉得自己年轻了很多。',
        passagePinyin:
          'Wǒ zuì yuànyì jiāo xiǎoxuéshēng, yīnwèi háizi de shìjiè hěn jiǎndān, gēn tāmen zài yìqǐ, wǒ juéde zìjǐ niánqīng le hěn duō.',
        passageVi:
          'Tôi thích dạy học sinh tiểu học nhất, vì thế giới của trẻ con rất đơn giản, ở bên chúng tôi thấy mình trẻ ra rất nhiều.',
        questionZh: '他为什么喜欢教小孩子？',
        questionPinyin: 'Tā wèishénme xǐhuan jiāo xiǎo háizi?',
        questionVi: 'Tại sao anh ấy thích dạy trẻ con?',
        options: [
          { key: 'A', zh: '他现在很年轻', pinyin: 'tā xiànzài hěn niánqīng', vi: 'Hiện tại anh ấy rất trẻ' },
          { key: 'B', zh: '教的东西很简单', pinyin: 'jiāo de dōngxi hěn jiǎndān', vi: 'Nội dung giảng dạy rất đơn giản' },
          { key: 'C', zh: '孩子的世界很简单', pinyin: 'háizi de shìjiè hěn jiǎndān', vi: 'Thế giới của trẻ nhỏ rất đơn giản' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh:
          '今天会议上经理说的那两个办法，虽然同事们都觉得第一个好，但我觉得第二个更好，因为它能更快地解决问题。',
        passagePinyin:
          'Jīntiān huìyì shàng jīnglǐ shuō de nà liǎng gè bànfǎ, suīrán tóngshìmen dōu juéde dì-yī gè hǎo, dàn wǒ juéde dì-èr gè gèng hǎo, yīnwèi tā néng gèng kuài de jiějué wèntí.',
        passageVi:
          'Trong hai cách mà giám đốc nêu ra ở cuộc họp hôm nay, tuy các đồng nghiệp đều thấy cách thứ nhất tốt hơn, nhưng tôi thấy cách thứ hai tốt hơn vì nó có thể giải quyết vấn đề nhanh hơn.',
        questionZh: '关于第二个办法，可以知道什么？',
        questionPinyin: 'Guānyú dì-èr gè bànfǎ, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về cách thứ hai?',
        options: [
          { key: 'A', zh: '同事们觉得好', pinyin: 'tóngshìmen juéde hǎo', vi: 'Các đồng nghiệp thấy tốt' },
          { key: 'B', zh: '不能解决问题', pinyin: 'bù néng jiějué wèntí', vi: 'Không thể giải quyết vấn đề' },
          { key: 'C', zh: '能更快解决问题', pinyin: 'néng gèng kuài jiějué wèntí', vi: 'Có thể giải quyết vấn đề nhanh hơn' },
        ],
        correctKey: 'C',
      },
      {
        num: 23,
        passageZh:
          '请大家安静一下，听我说。我们明天早上七点在宾馆门口见，一起坐汽车去高铁站。大家今晚就把行李准备好，明早离开前一定要再认真检查一下，别忘了自己的东西。我会为大家准备好早饭，明天六点带过来。大家可以在宾馆里吃，或者到了高铁站再吃，但是不能在汽车上吃。',
        passagePinyin:
          'Qǐng dàjiā ānjìng yíxià, tīng wǒ shuō. Wǒmen míngtiān zǎoshang qī diǎn zài bīnguǎn ménkǒu jiàn, yìqǐ zuò qìchē qù gāotiězhàn. Dàjiā jīnwǎn jiù bǎ xíngli zhǔnbèihǎo, míngzǎo líkāi qián yídìng yào zài rènzhēn jiǎnchá yíxià, bié wàngle zìjǐ de dōngxi. Wǒ huì wèi dàjiā zhǔnbèihǎo zǎofàn, míngtiān liù diǎn dài guòlái. Dàjiā kěyǐ zài bīnguǎn lǐ chī, huòzhě dàole gāotiězhàn zài chī, dànshì bù néng zài qìchē shàng chī.',
        passageVi:
          'Mọi người giữ trật tự một chút, nghe tôi nói. 7 giờ sáng mai chúng ta gặp nhau ở cổng khách sạn, cùng đi xe ô tô ra ga tàu cao tốc. Tối nay mọi người hãy chuẩn bị sẵn hành lý, sáng mai trước khi đi nhớ kiểm tra kỹ lại một lần nữa để không quên đồ. Tôi sẽ chuẩn bị bữa sáng cho mọi người, 6 giờ sáng mai mang tới. Mọi người có thể ăn ở khách sạn hoặc ra đến ga tàu cao tốc rồi ăn, nhưng không được ăn trên xe ô tô.',
        questionZh: '大家应该什么时候把行李准备好？',
        questionPinyin: 'Dàjiā yīnggāi shénme shíhou bǎ xíngli zhǔnbèihǎo?',
        questionVi: 'Mọi người nên chuẩn bị sẵn hành lý khi nào?',
        options: [
          { key: 'A', zh: '今天晚上', pinyin: 'jīntiān wǎnshang', vi: 'Tối hôm nay' },
          { key: 'B', zh: '明早 6:00', pinyin: 'míngzǎo liù diǎn', vi: '6 giờ sáng mai' },
          { key: 'C', zh: '明早 7:00', pinyin: 'míngzǎo qī diǎn', vi: '7 giờ sáng mai' },
        ],
        correctKey: 'A',
      },
      {
        num: 24,
        passageZh:
          '请大家安静一下，听我说。我们明天早上七点在宾馆门口见，一起坐汽车去高铁站。大家今晚就把行李准备好，明早离开前一定要再认真检查一下，别忘了自己的东西。我会为大家准备好早饭，明天六点带过来。大家可以在宾馆里吃，或者到了高铁站再吃，但是不能在汽车上吃。',
        passagePinyin:
          'Wǒ huì wèi dàjiā zhǔnbèihǎo zǎofàn, míngtiān liù diǎn dài guòlái. Dàjiā kěyǐ zài bīnguǎn lǐ chī, huòzhě dàole gāotiězhàn zài chī, dànshì bù néng zài qìchē shàng chī.',
        passageVi:
          'Mọi người có thể ăn sáng trong khách sạn hoặc đến ga tàu cao tốc rồi ăn, nhưng không được ăn trên xe ô tô.',
        questionZh: '大家不能在哪儿吃早饭？',
        questionPinyin: 'Dàjiā bù néng zài nǎr chī zǎofàn?',
        questionVi: 'Mọi người không được ăn sáng ở đâu?',
        options: [
          { key: 'A', zh: '宾馆里', pinyin: 'bīnguǎn lǐ', vi: 'Trong khách sạn' },
          { key: 'B', zh: '汽车上', pinyin: 'qìchē shàng', vi: 'Trên xe ô tô' },
          { key: 'C', zh: '高铁站里', pinyin: 'gāotiězhàn lǐ', vi: 'Trong ga tàu cao tốc' },
        ],
        correctKey: 'B',
      },
    ],
  },

  /* ===================== 模拟测练 · 三、书写 (Trang 101–102) ===================== */
  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '你说话（',
        afterBlankZh: '）音大一点儿好吗？我听不清楚。',
        targetPinyin: 'shēng',
        fullPinyin: 'Nǐ shuōhuà shēngyīn dà yìdiǎnr hǎo ma? Wǒ tīng bu qīngchu.',
        meaningVi: 'Bạn nói to lên một chút được không? Tôi nghe không rõ.',
        answerChar: '声',
      },
      {
        num: 26,
        beforeBlankZh: '不好意思，我不太舒服，想请（',
        afterBlankZh: '）回去休息一下。',
        targetPinyin: 'jià',
        fullPinyin: 'Bù hǎoyìsi, wǒ bú tài shūfu, xiǎng qǐngjià huíqù xiūxi yíxià.',
        meaningVi: 'Ngại quá, tôi thấy không được khỏe, muốn xin nghỉ phép về nghỉ ngơi một chút.',
        answerChar: '假',
      },
      {
        num: 27,
        beforeBlankZh: '张经理，我（',
        afterBlankZh: '）您不在市里，给您打个电话，问一下您在哪儿。',
        targetPinyin: 'pà',
        fullPinyin: 'Zhāng jīnglǐ, wǒ pà nín bú zài shì lǐ, gěi nín dǎ gè diànhuà, wèn yíxià nín zài nǎr.',
        meaningVi: 'Giám đốc Trương, tôi sợ ngài không có ở trong thành phố nên gọi điện hỏi xem ngài đang ở đâu.',
        answerChar: '怕',
      },
    ],

    part2: [
      {
        num: 28,
        givenWord: '城市',
        givenWordPinyin: 'chéngshì',
        givenWordVi: 'thành phố',
        crop: { page: 102, x: 18.0, y: 42.1, w: 18.9, h: 10.6, alt: 'Toàn cảnh thành phố hiện đại ven sông lúc hoàng hôn' },
        sampleSentenceZh: '这个城市的晚上真漂亮。',
        sampleSentencePinyin: 'Zhège chéngshì de wǎnshang zhēn piàoliang.',
        sampleSentenceVi: 'Buổi tối ở thành phố này thật đẹp.',
      },
      {
        num: 29,
        givenWord: '声音',
        givenWordPinyin: 'shēngyīn',
        givenWordVi: 'âm thanh, giọng nói',
        crop: { page: 102, x: 18.0, y: 57.7, w: 18.9, h: 10.6, alt: 'Đôi nam nữ cùng nghe nhạc trên điện thoại qua tai nghe' },
        sampleSentenceZh: '手机的声音太小了，我听不清楚。',
        sampleSentencePinyin: 'Shǒujī de shēngyīn tài xiǎo le, wǒ tīng bu qīngchu.',
        sampleSentenceVi: 'Âm thanh điện thoại nhỏ quá, tôi nghe không rõ.',
      },
      {
        num: 30,
        givenWord: '笔记本（电脑）',
        givenWordPinyin: 'bǐjìběn (diànnǎo)',
        givenWordVi: 'máy tính xách tay (laptop)',
        crop: { page: 102, x: 18.0, y: 73.2, w: 18.9, h: 10.6, alt: 'Chiếc máy tính xách tay đặt trên bàn phòng họp' },
        sampleSentenceZh: '会议室的桌子上放着一台笔记本电脑。',
        sampleSentencePinyin: 'Huìyìshì de zhuōzi shàng fàngzhe yì tái bǐjìběn diànnǎo.',
        sampleSentenceVi: 'Trên bàn phòng họp có đặt một chiếc máy tính xách tay.',
      },
    ],
  },
};
