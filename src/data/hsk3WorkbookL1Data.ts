import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L1_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 1,
  imageFolder: 'hsk3-wb-lesson1',
  titleZh: '我们去机场接你们',
  titlePinyin: 'Wǒmen qù jīchǎng jiē nǐmen',
  titleEn: 'We will pick you up at the airport',
  titleVi: 'Chúng tôi đến sân bay đón các bạn',
  pageRange: '001–010',
  audioSrc: '/audio/hsk3-wb/lesson-01.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 1 (Câu 1–10 · Trang 4–5)',

  /* ===================== 小语讲堂 (Trang 001–003) ===================== */
  similarPair: {
    charA: '问',
    charAPinyin: 'wèn',
    charB: '间',
    charBPinyin: 'jiān',
    diffHintVi:
      'Cả hai chữ đều có khung ngoài là bộ Môn (门). Chữ 问 (hỏi) bên trong là bộ Khẩu (口 — dùng miệng để hỏi), còn chữ 间 (khoảng giữa, căn phòng) bên trong là bộ Nhật (日 — ánh nắng chiếu qua khe cửa).',
    wordsA: ['问', '问题', '请问'],
    sentenceA: '我去服务台问问。',
    sentenceAVi: 'Tôi ra quầy dịch vụ hỏi thử xem.',
    wordsB: ['间', '时间', '房间'],
    sentenceB: '站在中间的人是我弟弟。',
    sentenceBVi: 'Người đứng ở giữa là em trai tôi.',
  },

  polyphonic: {
    char: '发',
    readings: [
      {
        wordZh: '长发',
        pinyin: 'cháng fà',
        meaningVi: 'tóc dài (fà: tóc)',
        sentenceZh: '我觉得长发看起来很漂亮。',
        sentenceVi: 'Tôi thấy tóc dài trông rất đẹp.',
      },
      {
        wordZh: '发现',
        pinyin: 'fāxiàn',
        meaningVi: 'phát hiện (fā: phát ra, gửi, phát hiện)',
        sentenceZh: '我发现前面那个穿黑衣服的高个子的人是李老师。',
        sentenceVi: 'Tôi phát hiện người cao mặc áo đen phía trước chính là thầy Lý.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '人物信息',
      themeEn: 'Describing People',
      themeVi: 'Thông tin nhân vật',
      words: [
        '男人',
        '女人',
        '姐妹',
        '小孩儿',
        '爱人',
        '妻子',
        '丈夫',
        '身高',
        '头发',
        '瘦',
        '年轻',
        '高',
        '个子',
      ],
    },
    {
      themeZh: '物品信息',
      themeEn: 'Describing Object',
      themeVi: 'Thông tin đồ vật',
      words: ['行李', '箱子', '护照', '服务台', '照片', '上衣', '米', '重要', '中间', '长', '短'],
    },
  ],

  wordBankDetails: [
    {
      zh: '男人',
      pinyin: 'nánrén',
      pos: 'n.',
      meaningVi: 'đàn ông, nam giới',
      collocationZh: '高个子男人',
      exampleZh: '那个男人是我爸爸的朋友。',
      dialogueA: '你认识那个高个子的男人吗？',
      dialogueB: '他是新来的老师。',
    },
    {
      zh: '女人',
      pinyin: 'nǚrén',
      pos: 'n.',
      meaningVi: 'phụ nữ, nữ giới',
      collocationZh: '年轻的女人',
      exampleZh: '房间里有两个年轻的女人在唱歌。',
      dialogueA: '那个女人是谁？',
      dialogueB: '我也不认识。',
    },
    {
      zh: '姐妹',
      pinyin: 'jiěmèi',
      pos: 'n.',
      meaningVi: 'chị em gái',
      collocationZh: '两姐妹',
      exampleZh: '她们是姐妹，但是长得不太像。',
      dialogueA: '她们是同学吗？',
      dialogueB: '不是，她们是姐妹。',
    },
    {
      zh: '爱人',
      pinyin: 'àiren',
      pos: 'n.',
      meaningVi: 'vợ hoặc chồng, bạn đời',
      collocationZh: '我的爱人',
      exampleZh: '我的爱人在医院工作。',
      dialogueA: '这个高个子的男人是谁？',
      dialogueB: '他是我爱人。',
    },
    {
      zh: '上衣',
      pinyin: 'shàngyī',
      pos: 'n.',
      meaningVi: 'áo (mặc bên trên), áo khoác',
      collocationZh: '一件上衣',
      exampleZh: '她穿着一件白色的上衣。',
      dialogueA: '这个包里的衣服是谁的？',
      dialogueB: '是孩子的。这是我昨天给他买的新上衣。',
    },
  ],

  /* ===================== 模拟测练 · 听力 (Trang 004–005) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 4, x: 24.5, y: 34.7, w: 20.8, h: 8.5, alt: 'Người đàn ông đang tìm đồ trong ba lô' },
        captionVi: 'Tìm đồ trong ba lô / túi xách',
      },
      {
        key: 'B',
        crop: { page: 4, x: 63.6, y: 34.7, w: 20.8, h: 8.5, alt: 'Cô giáo trẻ tươi cười trong lớp học' },
        captionVi: 'Cô giáo trẻ đang dạy học',
      },
      {
        key: 'C',
        crop: { page: 4, x: 24.5, y: 46.3, w: 20.8, h: 8.5, alt: 'Một chiếc va li hành lý màu bạc' },
        captionVi: 'Chiếc va li hành lý',
      },
      {
        key: 'D',
        crop: { page: 4, x: 65.5, y: 46.3, w: 17.0, h: 8.6, alt: 'Người phụ nữ đang nghe điện thoại (Ví dụ)' },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '我不知道护照在哪儿，你帮我找找。',
            pinyin: 'Wǒ bù zhīdào hùzhào zài nǎr, nǐ bāng wǒ zhǎozhao.',
            vi: 'Em không biết hộ chiếu ở đâu rồi, anh tìm giúp em với.',
          },
          {
            speaker: '男',
            zh: '你别着急，我看看是不是在书包里。',
            pinyin: 'Nǐ bié zháojí, wǒ kànkan shì bu shì zài shūbāo lǐ.',
            vi: 'Em đừng lo, để anh xem có phải ở trong ba lô không.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '这是你的行李箱吗？',
            pinyin: 'Zhè shì nǐ de xínglǐxiāng ma?',
            vi: 'Đây là va li hành lý của bạn à?',
          },
          {
            speaker: '女',
            zh: '是的，我出去旅游的时候都带着它。',
            pinyin: 'Shì de, wǒ chūqù lǚyóu de shíhou dōu dàizhe tā.',
            vi: 'Đúng vậy, mỗi lần đi du lịch tôi đều mang theo nó.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '那是我们新来的老师吗？看上去很年轻。',
            pinyin: 'Nà shì wǒmen xīn lái de lǎoshī ma? Kàn shàngqù hěn niánqīng.',
            vi: 'Đó là cô giáo mới đến của chúng ta à? Trông rất trẻ.',
          },
          {
            speaker: '男',
            zh: '是，这个新来的老师三十多岁，但是看起来像大学生。',
            pinyin: 'Shì, zhège xīn lái de lǎoshī sānshí duō suì, dànshì kàn qǐlái xiàng dàxuéshēng.',
            vi: 'Đúng, cô giáo mới này hơn ba mươi tuổi rồi, nhưng trông cứ như sinh viên đại học vậy.',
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
            zh: '哪个是你的箱子，我帮你拿。',
            pinyin: 'Nǎge shì nǐ de xiāngzi, wǒ bāng nǐ ná.',
            vi: 'Chiếc nào là va li của bạn, để tôi cầm giúp bạn.',
          },
          {
            speaker: '女',
            zh: '那个画着花的红箱子就是。你看，在最下面。',
            pinyin: 'Nàge huàzhe huā de hóng xiāngzi jiùshì. Nǐ kàn, zài zuì xiàmiàn.',
            vi: 'Cái va li đỏ vẽ hoa kia kìa. Bạn xem, ở dưới cùng ấy.',
          },
        ],
        questionZh: '男的要帮女的做什么？',
        questionPinyin: 'Nán de yào bāng nǚ de zuò shénme?',
        questionVi: 'Người nam muốn giúp người nữ làm gì?',
        options: [
          { key: 'A', zh: '买箱子', pinyin: 'mǎi xiāngzi', vi: 'Mua va li' },
          { key: 'B', zh: '找箱子', pinyin: 'zhǎo xiāngzi', vi: 'Tìm va li' },
          { key: 'C', zh: '拿箱子', pinyin: 'ná xiāngzi', vi: 'Cầm / xách va li' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '你站在中间吧，你最高。',
            pinyin: 'Nǐ zhàn zài zhōngjiān ba, nǐ zuì gāo.',
            vi: 'Bạn đứng ở giữa đi, bạn cao nhất mà.',
          },
          {
            speaker: '男',
            zh: '还是女孩儿站在中间吧，男孩儿站旁边。',
            pinyin: 'Háishi nǚháir zhàn zài zhōngjiān ba, nánháir zhàn pángbiān.',
            vi: 'Hay là để con gái đứng ở giữa đi, con trai đứng bên cạnh.',
          },
        ],
        questionZh: '男的觉得应该让谁站在中间？',
        questionPinyin: 'Nán de juéde yīnggāi ràng shéi zhàn zài zhōngjiān?',
        questionVi: 'Người nam cảm thấy nên để ai đứng ở giữa?',
        options: [
          { key: 'A', zh: '男孩儿', pinyin: 'nánháir', vi: 'Con trai' },
          { key: 'B', zh: '女孩儿', pinyin: 'nǚháir', vi: 'Con gái' },
          { key: 'C', zh: '最高的人', pinyin: 'zuì gāo de rén', vi: 'Người cao nhất' },
        ],
        correctKey: 'B',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '飞机早就到了，他为什么还没出来？',
            pinyin: 'Fēijī zǎo jiù dào le, tā wèishénme hái méi chūlái?',
            vi: 'Máy bay đã hạ cánh từ sớm rồi, sao anh ấy vẫn chưa ra nhỉ?',
          },
          {
            speaker: '女',
            zh: '可能还在等行李吧。',
            pinyin: 'Kěnéng hái zài děng xíngli ba.',
            vi: 'Có lẽ vẫn đang đợi hành lý.',
          },
          {
            speaker: '男',
            zh: '那个拿着大包的男人是不是他？',
            pinyin: 'Nàge názhe dà bāo de nánrén shì bu shì tā?',
            vi: 'Người đàn ông cầm túi to kia có phải là anh ấy không?',
          },
          {
            speaker: '女',
            zh: '好像就是他。',
            pinyin: 'Hǎoxiàng jiùshì tā.',
            vi: 'Hình như đúng là anh ấy đấy.',
          },
        ],
        questionZh: '说话人在做什么？',
        questionPinyin: 'Shuōhuàrén zài zuò shénme?',
        questionVi: 'Người nói đang làm gì?',
        options: [
          { key: 'A', zh: '接人', pinyin: 'jiē rén', vi: 'Đón người' },
          { key: 'B', zh: '画画', pinyin: 'huàhuà', vi: 'Vẽ tranh' },
          { key: 'C', zh: '等行李', pinyin: 'děng xíngli', vi: 'Đợi hành lý' },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '我的好朋友下个星期从国外回来，我想去机场接他。',
            pinyin: 'Wǒ de hǎo péngyou xià ge xīngqī cóng guówài huílái, wǒ xiǎng qù jīchǎng jiē tā.',
            vi: 'Bạn thân của tôi tuần sau từ nước ngoài trở về, tôi muốn ra sân bay đón cậu ấy.',
          },
        ],
        questionZh: '说话人下周为什么要去机场？',
        questionPinyin: 'Shuōhuàrén xià zhōu wèishénme yào qù jīchǎng?',
        questionVi: 'Tại sao tuần sau người nói muốn ra sân bay?',
        options: [
          { key: 'A', zh: '去考试', pinyin: 'qù kǎoshì', vi: 'Đi thi' },
          { key: 'B', zh: '去国外', pinyin: 'qù guówài', vi: 'Đi nước ngoài' },
          { key: 'C', zh: '接朋友', pinyin: 'jiē péngyou', vi: 'Đón bạn' },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            zh: '虽然只出去住两天，但妻子自己就带了两个箱子的东西，丈夫还要再找一个行李箱带他的衣服。',
            pinyin:
              'Suīrán zhǐ chūqù zhù liǎng tiān, dàn qīzi zìjǐ jiù dàile liǎng ge xiāngzi de dōngxi, zhàngfu hái yào zài zhǎo yí ge xínglǐxiāng dài tā de yīfu.',
            vi: 'Tuy chỉ đi ở ngoài có hai ngày, nhưng một mình người vợ đã mang tận hai va li đồ, người chồng còn phải tìm thêm một chiếc va li nữa để đựng quần áo của anh ấy.',
          },
        ],
        questionZh: '他们一共要带几个行李箱？',
        questionPinyin: 'Tāmen yígòng yào dài jǐ ge xínglǐxiāng?',
        questionVi: 'Tổng cộng họ phải mang bao nhiêu chiếc va li?',
        options: [
          { key: 'A', zh: '一个', pinyin: 'yí ge', vi: 'Một chiếc' },
          { key: 'B', zh: '两个', pinyin: 'liǎng ge', vi: 'Hai chiếc' },
          { key: 'C', zh: '三个', pinyin: 'sān ge', vi: 'Ba chiếc' },
        ],
        correctKey: 'C',
      },
      {
        num: 9,
        lines: [
          {
            zh: '今天下午，我在学校门口接新来的王老师。我看过她的照片，看起来三十多岁，身高有一米七，有点儿瘦。我在学校门口等了十多分钟，一直没看到她。这个时候，站在我旁边的女人对我说，她就是我要接的人。她看起来比照片上年轻很多，头发也比照片上长。我以为她是一个学生呢。',
            pinyin:
              'Jīntiān xiàwǔ, wǒ zài xuéxiào ménkǒu jiē xīn lái de Wáng lǎoshī. Wǒ kànguo tā de zhàopiàn, kàn qǐlái sānshí duō suì, shēngāo yǒu yì mǐ qī, yǒudiǎnr shòu. Wǒ zài xuéxiào ménkǒu děngle shí duō fēnzhōng, yìzhí méi kàndào tā. Zhège shíhou, zhàn zài wǒ pángbiān de nǚrén duì wǒ shuō, tā jiùshì wǒ yào jiē de rén. Tā kàn qǐlái bǐ zhàopiàn shàng niánqīng hěn duō, tóufa yě bǐ zhàopiàn shàng cháng. Wǒ yǐwéi tā shì yí ge xuésheng ne.',
            vi: 'Chiều nay tôi đứng ở cổng trường đón cô Vương mới đến. Tôi từng xem ảnh của cô ấy, trông hơn ba mươi tuổi, cao khoảng một mét bảy, hơi gầy. Tôi đợi ở cổng trường hơn mười phút mà vẫn không thấy cô đâu. Lúc đó, người phụ nữ đứng bên cạnh nói với tôi rằng cô ấy chính là người tôi cần đón. Cô trông trẻ hơn trong ảnh rất nhiều, tóc cũng dài hơn trong ảnh. Tôi cứ tưởng cô là một sinh viên cơ.',
          },
        ],
        questionZh: '说话人在学校门口做什么？',
        questionPinyin: 'Shuōhuàrén zài xuéxiào ménkǒu zuò shénme?',
        questionVi: 'Người nói làm gì ở cổng trường?',
        options: [
          { key: 'A', zh: '看照片', pinyin: 'kàn zhàopiàn', vi: 'Xem ảnh' },
          { key: 'B', zh: '坐公交车', pinyin: 'zuò gōngjiāochē', vi: 'Đi xe buýt' },
          { key: 'C', zh: '接新老师', pinyin: 'jiē xīn lǎoshī', vi: 'Đón giáo viên mới' },
        ],
        correctKey: 'C',
      },
      {
        num: 10,
        lines: [
          {
            zh: '今天下午，我在学校门口接新来的王老师……她看起来比照片上年轻很多，头发也比照片上长。我以为她是一个学生呢。',
            pinyin:
              'Jīntiān xiàwǔ, wǒ zài xuéxiào ménkǒu jiē xīn lái de Wáng lǎoshī… Tā kàn qǐlái bǐ zhàopiàn shàng niánqīng hěn duō, tóufa yě bǐ zhàopiàn shàng cháng. Wǒ yǐwéi tā shì yí ge xuésheng ne.',
            vi: '(Cùng đoạn văn câu 9) Cô ấy trông trẻ hơn trên ảnh rất nhiều, tóc cũng dài hơn trên ảnh.',
          },
        ],
        questionZh: '新来的老师看起来怎么样？',
        questionPinyin: 'Xīn lái de lǎoshī kàn qǐlái zěnmeyàng?',
        questionVi: 'Cô giáo mới đến trông như thế nào?',
        options: [
          { key: 'A', zh: '比照片上瘦', pinyin: 'bǐ zhàopiàn shàng shòu', vi: 'Gầy hơn trong ảnh' },
          { key: 'B', zh: '比照片上年轻', pinyin: 'bǐ zhàopiàn shàng niánqīng', vi: 'Trẻ hơn trong ảnh' },
          { key: 'C', zh: '头发比照片上短', pinyin: 'tóufa bǐ zhàopiàn shàng duǎn', vi: 'Tóc ngắn hơn trong ảnh' },
        ],
        correctKey: 'B',
      },
    ],
  },

  /* ===================== 模拟测练 · 阅读 (Trang 006–008) ===================== */
  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '我们身高都是一米七，但是她比我瘦。',
        pinyin: 'Wǒmen shēngāo dōu shì yì mǐ qī, dànshì tā bǐ wǒ shòu.',
        vi: 'Chiều cao của chúng tôi đều là một mét bảy, nhưng cô ấy gầy hơn tôi.',
      },
      {
        key: 'B',
        zh: '别着急，我去服务台问问，会找到的。',
        pinyin: 'Bié zháojí, wǒ qù fúwùtái wènwen, huì zhǎodào de.',
        vi: 'Đừng lo lắng, tôi ra quầy dịch vụ hỏi thử xem, sẽ tìm thấy thôi.',
      },
      {
        key: 'C',
        zh: '左边第二个。他跟我长得不像。',
        pinyin: 'Zuǒbian dì-èr ge. Tā gēn wǒ zhǎng de bú xiàng.',
        vi: 'Người thứ hai từ bên trái. Anh ấy trông không giống tôi lắm.',
      },
      {
        key: 'D',
        zh: '那是我妹妹，我带她来的。',
        pinyin: 'Nà shì wǒ mèimei, wǒ dài tā lái de.',
        vi: 'Đó là em gái tôi, tôi đưa em ấy đến.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, rồi chuyển tàu điện ngầm. (Ví dụ)',
      },
      {
        key: 'F',
        zh: '不客气，我可以看一下您的护照吗？',
        pinyin: 'Bú kèqi, wǒ kěyǐ kàn yíxià nín de hùzhào ma?',
        vi: 'Không có gì, tôi có thể xem hộ chiếu của ngài một chút được không?',
      },
    ],
    part1: [
      {
        num: 11,
        zh: '那是谁？我怎么没有见过她？',
        pinyin: 'Nà shì shéi? Wǒ zěnme méiyǒu jiànguo tā?',
        vi: 'Đó là ai thế? Sao tôi chưa từng gặp cô ấy?',
        correctKey: 'D',
      },
      {
        num: 12,
        zh: '照片上哪个是你哥哥？我没找到。',
        pinyin: 'Zhàopiàn shàng nǎge shì nǐ gēge? Wǒ méi zhǎodào.',
        vi: 'Trên ảnh ai là anh trai bạn? Tôi không tìm thấy.',
        correctKey: 'C',
      },
      {
        num: 13,
        zh: '谢谢您，这就是我的箱子。',
        pinyin: 'Xièxie nín, zhè jiùshì wǒ de xiāngzi.',
        vi: 'Cảm ơn ngài, đây chính là va li của tôi.',
        correctKey: 'F',
      },
      {
        num: 14,
        zh: '她看起来好像比你高一些。',
        pinyin: 'Tā kàn qǐlái hǎoxiàng bǐ nǐ gāo yìxiē.',
        vi: 'Cô ấy trông có vẻ cao hơn bạn một chút.',
        correctKey: 'A',
      },
      {
        num: 15,
        zh: '我的箱子不见了，里面有很多重要的东西。',
        pinyin: 'Wǒ de xiāngzi bújiàn le, lǐmiàn yǒu hěn duō zhòngyào de dōngxi.',
        vi: 'Va li của tôi mất rồi, bên trong có rất nhiều đồ quan trọng.',
        correctKey: 'B',
      },
    ],
    part2WordBank: [
      { key: 'A', zh: '像', pinyin: 'xiàng', vi: 'giống' },
      { key: 'B', zh: '以为', pinyin: 'yǐwéi', vi: 'tưởng rằng' },
      { key: 'C', zh: '重要', pinyin: 'zhòngyào', vi: 'quan trọng' },
      { key: 'D', zh: '帮助', pinyin: 'bāngzhù', vi: 'giúp đỡ, sự giúp đỡ' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '应该', pinyin: 'yīnggāi', vi: 'nên, chắc hẳn' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '我的手机在国外不能用，你有（ ）的事情可以给我妈妈打电话。',
            pinyin: 'Wǒ de shǒujī zài guówài bù néng yòng, nǐ yǒu ( ) de shìqing kěyǐ gěi wǒ māma dǎ diànhuà.',
            vi: 'Điện thoại của tôi ở nước ngoài không dùng được, bạn có việc (quan trọng) thì có thể gọi cho mẹ tôi.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 17,
        lines: [
          {
            zh: '箱子就放在这里吧，谢谢你们的（ ）。',
            pinyin: 'Xiāngzi jiù fàng zài zhèlǐ ba, xièxie nǐmen de ( ).',
            vi: 'Va li cứ đặt ở đây đi, cảm ơn (sự giúp đỡ) của các bạn.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 18,
        lines: [
          {
            zh: '别着急，你的箱子（ ）可以找到。',
            pinyin: 'Bié zháojí, nǐ de xiāngzi ( ) kěyǐ zhǎodào.',
            vi: 'Đừng lo lắng, va li của bạn (chắc hẳn) có thể tìm thấy.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '这是我爱人的弟弟，叫刘东，在电脑公司工作。',
            pinyin: 'Zhè shì wǒ àiren de dìdi, jiào Liú Dōng, zài diànnǎo gōngsī gōngzuò.',
            vi: 'Đây là em trai của chồng/vợ tôi, tên Lưu Đông, làm việc ở công ty máy tính.',
          },
          {
            speaker: 'B',
            zh: '他们长得很（ ）。',
            pinyin: 'Tāmen zhǎng de hěn ( ).',
            vi: 'Họ trông rất (giống) nhau.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '你怎么这么高兴？',
            pinyin: 'Nǐ zěnme zhème gāoxìng?',
            vi: 'Sao bạn vui thế?',
          },
          {
            speaker: 'B',
            zh: '我（ ）钱包丢了，但是在书包里找到了。',
            pinyin: 'Wǒ ( ) qiánbāo diū le, dànshì zài shūbāo lǐ zhǎodào le.',
            vi: 'Tôi (tưởng rằng) mất ví rồi, nhưng lại tìm thấy trong ba lô.',
          },
        ],
        correctKey: 'B',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh: '照片上的人个子不高，穿着一件红色的上衣，头发很长也很黑。我好像在哪儿见过她。',
        passagePinyin:
          'Zhàopiàn shàng de rén gèzi bù gāo, chuānzhe yí jiàn hóngsè de shàngyī, tóufa hěn cháng yě hěn hēi. Wǒ hǎoxiàng zài nǎr jiànguo tā.',
        passageVi:
          'Người trong ảnh vóc dáng không cao, mặc một chiếc áo màu đỏ, tóc rất dài và cũng rất đen. Tôi hình như đã từng gặp cô ấy ở đâu đó.',
        questionZh: '照片上的人：',
        questionPinyin: 'Zhàopiàn shàng de rén:',
        questionVi: 'Người trong ảnh:',
        options: [
          { key: 'A', zh: '个子很高', pinyin: 'gèzi hěn gāo', vi: 'Dáng rất cao' },
          { key: 'B', zh: '长得很黑', pinyin: 'zhǎng de hěn hēi', vi: 'Da rất đen' },
          { key: 'C', zh: '他好像见过', pinyin: 'tā hǎoxiàng jiànguo', vi: 'Anh ấy hình như từng gặp' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh:
          '李先生以为护照不见了，着急地找了很长时间。没想到妻子一回家就帮他找到了，他忘了护照在箱子里了。',
        passagePinyin:
          'Lǐ xiānsheng yǐwéi hùzhào bújiàn le, zháojí de zhǎole hěn cháng shíjiān. Méi xiǎngdào qīzi yì huíjiā jiù bāng tā zhǎodào le, tā wàngle hùzhào zài xiāngzi lǐ le.',
        passageVi:
          'Ông Lý tưởng rằng hộ chiếu bị mất rồi, sốt ruột tìm suốt một thời gian dài. Không ngờ vợ vừa về nhà đã tìm giúp ông ấy, ông quên mất hộ chiếu nằm trong va li.',
        questionZh: '关于李先生，可以知道什么？',
        questionPinyin: 'Guānyú Lǐ xiānsheng, kěyǐ zhīdào shénme?',
        questionVi: 'Về ông Lý, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '护照在妻子那儿', pinyin: 'hùzhào zài qīzi nàr', vi: 'Hộ chiếu ở chỗ vợ' },
          { key: 'B', zh: '他的东西找到了', pinyin: 'tā de dōngxi zhǎodào le', vi: 'Đồ của ông ấy đã tìm thấy' },
          { key: 'C', zh: '他的行李箱丢了', pinyin: 'tā de xínglǐxiāng diū le', vi: 'Va li của ông ấy bị mất' },
        ],
        correctKey: 'B',
      },
      {
        num: 23,
        passageZh:
          '你们看，照片里那个短头发的男孩儿就是我，我站在中间。我左边是一个头发很长的年轻女孩儿，她穿着黑色的上衣、红色的裤子，正在看书；我右边是一个个子很高的男孩儿，他穿着白色的上衣，手里拿着一个大包，看起来有点儿不高兴。',
        passagePinyin:
          'Nǐmen kàn, zhàopiàn lǐ nàge duǎn tóufa de nánháir jiùshì wǒ, wǒ zhàn zài zhōngjiān. Wǒ zuǒbian shì yí ge tóufa hěn cháng de niánqīng nǚháir, tā chuānzhe hēisè de shàngyī, hóngsè de kùzi, zhèngzài kànshū; wǒ yòubian shì yí ge gèzi hěn gāo de nánháir, tā chuānzhe báisè de shàngyī, shǒulǐ názhe yí ge dà bāo, kàn qǐlái yǒudiǎnr bù gāoxìng.',
        passageVi:
          'Các bạn xem, cậu con trai tóc ngắn trong ảnh chính là tôi, tôi đứng ở giữa. Bên trái tôi là một cô gái trẻ tóc rất dài, mặc áo đen, quần đỏ, đang đọc sách; bên phải tôi là một cậu con trai rất cao, mặc áo trắng, tay cầm một chiếc túi to, trông có vẻ hơi không vui.',
        questionZh: '关于照片，可以知道什么？',
        questionPinyin: 'Guānyú zhàopiàn, kěyǐ zhīdào shénme?',
        questionVi: 'Về bức ảnh, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '照片里有四个人', pinyin: 'zhàopiàn lǐ yǒu sì ge rén', vi: 'Trong ảnh có bốn người' },
          { key: 'B', zh: '女孩儿穿着红裤子', pinyin: 'nǚháir chuānzhe hóng kùzi', vi: 'Cô gái mặc quần đỏ' },
          { key: 'C', zh: '男孩儿的个子不高', pinyin: 'nánháir de gèzi bù gāo', vi: 'Cậu con trai không cao' },
        ],
        correctKey: 'B',
      },
      {
        num: 24,
        passageZh:
          '你们看，照片里那个短头发的男孩儿就是我，我站在中间。我左边是一个头发很长的年轻女孩儿，她穿着黑色的上衣、红色的裤子，正在看书；我右边是一个个子很高的男孩儿，他穿着白色的上衣，手里拿着一个大包，看起来有点儿不高兴。',
        passagePinyin:
          'Nǐmen kàn, zhàopiàn lǐ nàge duǎn tóufa de nánháir jiùshì wǒ, wǒ zhàn zài zhōngjiān. Wǒ zuǒbian shì yí ge tóufa hěn cháng de niánqīng nǚháir, tā chuānzhe hēisè de shàngyī, hóngsè de kùzi, zhèngzài kànshū; wǒ yòubian shì yí ge gèzi hěn gāo de nánháir, tā chuānzhe báisè de shàngyī, shǒulǐ názhe yí ge dà bāo, kàn qǐlái yǒudiǎnr bù gāoxìng.',
        passageVi:
          '(Cùng đoạn văn câu 23) Bên phải tôi là một cậu con trai dáng rất cao, mặc áo trắng, tay cầm một chiếc túi to, trông hơi không vui.',
        questionZh: '关于他右边的男孩儿，可以知道什么？',
        questionPinyin: 'Guānyú tā yòubian de nánháir, kěyǐ zhīdào shénme?',
        questionVi: 'Về cậu con trai bên phải anh ấy, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '头发很短', pinyin: 'tóufa hěn duǎn', vi: 'Tóc rất ngắn' },
          { key: 'B', zh: '站在中间', pinyin: 'zhàn zài zhōngjiān', vi: 'Đứng ở giữa' },
          { key: 'C', zh: '拿着一个大包', pinyin: 'názhe yí ge dà bāo', vi: 'Đang cầm một cái túi to' },
        ],
        correctKey: 'C',
      },
    ],
  },

  /* ===================== 模拟测练 · 书写 (Trang 009–010) ===================== */
  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '他看上去很着',
        afterBlankZh: '。',
        targetPinyin: 'jí',
        fullPinyin: 'Tā kàn shàngqù hěn zháojí.',
        meaningVi: 'Anh ấy trông rất sốt ruột / lo lắng.',
        answerChar: '急',
      },
      {
        num: 26,
        beforeBlankZh: '这是我的',
        afterBlankZh: '照号码。',
        targetPinyin: 'hù',
        fullPinyin: 'Zhè shì wǒ de hùzhào hàomǎ.',
        meaningVi: 'Đây là số hộ chiếu của tôi.',
        answerChar: '护',
      },
      {
        num: 27,
        beforeBlankZh: '这件事很',
        afterBlankZh: '要，你不要忘了。',
        targetPinyin: 'zhòng',
        fullPinyin: 'Zhè jiàn shì hěn zhòngyào, nǐ búyào wàng le.',
        meaningVi: 'Việc này rất quan trọng, bạn đừng quên nhé.',
        answerChar: '重',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '以为',
        givenWordPinyin: 'yǐwéi',
        givenWordVi: 'tưởng rằng',
        crop: {
          page: 10,
          x: 20.4,
          y: 42.4,
          w: 18.3,
          h: 10.5,
          alt: 'Hai cô gái trẻ giống hệt nhau đang khoác vai cười tươi',
        },
        sampleSentenceZh: '我以为她们是两姐妹。',
        sampleSentencePinyin: 'Wǒ yǐwéi tāmen shì liǎng jiěmèi.',
        sampleSentenceVi: 'Tôi cứ tưởng họ là hai chị em gái.',
      },
      {
        num: 29,
        givenWord: '应该',
        givenWordPinyin: 'yīnggāi',
        givenWordVi: 'chắc hẳn, nên',
        crop: {
          page: 10,
          x: 20.4,
          y: 58.0,
          w: 18.3,
          h: 10.5,
          alt: 'Người đàn ông đang đứng nhìn băng chuyền hành lý ở sân bay',
        },
        sampleSentenceZh: '他的行李箱应该快出来了。',
        sampleSentencePinyin: 'Tā de xínglǐxiāng yīnggāi kuài chūlái le.',
        sampleSentenceVi: 'Va li hành lý của anh ấy chắc hẳn sắp ra rồi.',
      },
      {
        num: 30,
        givenWord: '好像',
        givenWordPinyin: 'hǎoxiàng',
        givenWordVi: 'hình như, có vẻ',
        crop: {
          page: 10,
          x: 20.4,
          y: 73.5,
          w: 18.3,
          h: 10.7,
          alt: 'Cô gái ngồi cạnh chiếc va li đỏ, ôm đầu vẻ lo lắng',
        },
        sampleSentenceZh: '她好像有点儿着急。',
        sampleSentencePinyin: 'Tā hǎoxiàng yǒudiǎnr zháojí.',
        sampleSentenceVi: 'Cô ấy hình như hơi lo lắng.',
      },
    ],
  },
};
