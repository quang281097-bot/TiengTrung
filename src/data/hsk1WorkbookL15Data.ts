import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 15: 大兴机场见！(Trang 111–119 · Audio 15-1 & 15-2)
 * Nguồn: 新HSK教程1 学练手册 (New HSK Course 1 Workbook)
 * ============================================================================ */
export const HSK1_WB_L15_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 15,
  imageFolder: 'hsk1-wb-lesson15',
  titleZh: '大兴机场见！',
  titlePinyin: 'Dàxīng Jīchǎng jiàn!',
  titleEn: 'See you at Daxing Airport!',
  titleVi: 'Hẹn gặp ở sân bay Đại Hưng!',
  pageRange: '111–119',

  /* --------------------------------------------------------------------------
   * SECTION A: 小语讲堂 (Trang 111–113 · Audio 15-1)
   * -------------------------------------------------------------------------- */
  classroomAudio: [
    {
      trackLabel: '15-1',
      src: '/audio/hsk1-wb/15-1.mp3',
      titleVi: 'Audio phòng thu gốc SBT Bài 15 · Tiểu Ngữ giảng đường: Ngữ âm (Trang 111–112)',
    },
  ],

  classroomBlocks: [
    {
      id: 'l15-pron-1',
      badge: '1',
      titleZh: '听音节，匹配词语。',
      titleEn: 'Listen to the syllable and match the word.',
      titleVi: 'Nghe âm tiết, ghép với từ ngữ tương ứng.',
      descZh: '听录音，根据听到的音节选择对应的词语，并大声朗读。',
      descVi: 'Nghe băng ghi âm (15-1), chọn từ ngữ tương ứng với âm tiết nghe được rồi đọc to.',
      tableHeaders: ['音节 (Âm tiết)', '词语 (Từ ngữ)'],
      tableRows: [
        {
          col1Zh: '（1）nǐ hǎo',
          col2Text: '你好',
          meaningVi: 'xin chào',
          speakText: '你好',
        },
        {
          col1Zh: '（2）méi kànjiàn',
          col2Text: '没看见',
          meaningVi: 'không nhìn thấy',
          speakText: '没看见',
        },
        {
          col1Zh: '（3）nǎxiē rén',
          col2Text: '哪些人',
          meaningVi: 'những người nào',
          speakText: '哪些人',
        },
        {
          col1Zh: '（4）shuōhuà',
          col2Text: '说话',
          meaningVi: 'nói chuyện',
          speakText: '说话',
        },
        {
          col1Zh: '（5）shénme shíhou',
          col2Text: '什么时候',
          meaningVi: 'khi nào, bao giờ',
          speakText: '什么时候',
        },
        {
          col1Zh: '（6）zuò fēijī',
          col2Text: '坐飞机',
          meaningVi: 'đi máy bay',
          speakText: '坐飞机',
        },
      ],
    },
    {
      id: 'l15-pron-2',
      badge: '2',
      titleZh: '听辨句调',
      titleEn: 'Sentence Intonation Identification',
      titleVi: 'Nghe phân biệt ngữ điệu câu',
      descZh:
        '听录音，辨别听到的句子类型。陈述句用A标出，疑问句用B标出，感叹句用C标出，祈使句用D标出，并大声朗读。',
      descVi:
        'Nghe băng ghi âm (15-1), phân biệt 4 loại câu: câu trần thuật (A), câu nghi vấn (B), câu cảm thán (C) và câu cầu khiến (D), sau đó đọc to (Trang 111–112).',
      tableHeaders: ['句子 (Câu nghe được)', '句子类型 (Loại câu · Đáp án)'],
      tableRows: [
        {
          col1Zh: '（1）Nǐ shì xuéshēng ma',
          col2Text: 'B · 疑问句（你是学生吗？）',
          meaningVi: 'Câu nghi vấn · Bạn là học sinh phải không?',
          speakText: '你是学生吗？',
        },
        {
          col1Zh: '（2）Wǒ ài chī shuǐguǒ',
          col2Text: 'A · 陈述句（我爱吃水果。）',
          meaningVi: 'Câu trần thuật · Tôi thích ăn hoa quả.',
          speakText: '我爱吃水果。',
        },
        {
          col1Zh: '（3）Zhè jiàn yīfu zhēn piàoliang',
          col2Text: 'C · 感叹句（这件衣服真漂亮！）',
          meaningVi: 'Câu cảm thán · Chiếc áo này thật đẹp!',
          speakText: '这件衣服真漂亮！',
        },
        {
          col1Zh: '（4）Nǐmen qù nǎlǐ',
          col2Text: 'B · 疑问句（你们去哪里？）',
          meaningVi: 'Câu nghi vấn · Các bạn đi đâu?',
          speakText: '你们去哪里？',
        },
        {
          col1Zh: '（5）Qǐng zuò',
          col2Text: 'D · 祈使句（请坐。）',
          meaningVi: 'Câu cầu khiến · Mời ngồi.',
          speakText: '请坐。',
        },
        {
          col1Zh: '（6）Yǔ dà ma',
          col2Text: 'B · 疑问句（雨大吗？）',
          meaningVi: 'Câu nghi vấn · Mưa có to không?',
          speakText: '雨大吗？',
        },
      ],
    },
    {
      id: 'l15-hanzi',
      badge: '汉字',
      titleZh: '汉字书写（八）：学练合体字及其偏旁',
      titleEn: 'Chinese Character Writing (VIII): Compound Character and Radical Practice',
      titleVi: 'Tập viết chữ Hán (8): Luyện chữ hợp thể và bộ thủ',
      descZh:
        '学习六个常见偏旁（口字旁、单人旁、言字旁、日字旁、木字旁、女字旁）及其例字，并抄写字词。',
      descVi:
        'Học 6 bộ thủ thông dụng (bộ Khẩu, bộ Nhân đứng, bộ Ngôn, bộ Nhật, bộ Mộc, bộ Nữ) cùng các chữ mẫu, sau đó luyện chép chữ và từ ngữ (Trang 112–113).',
      tableHeaders: ['名称 (Tên bộ thủ)', '偏旁 · 例字 (Bộ thủ · Chữ mẫu)'],
      tableRows: [
        {
          col1Zh: '口字旁 (kǒuzìpáng)',
          col2Text: '口 · 喝 (hē)',
          meaningVi: 'Bộ Khẩu (liên quan đến miệng) · uống',
          speakText: '喝',
        },
        {
          col1Zh: '单人旁 (dānrénpáng)',
          col2Text: '亻 · 你 (nǐ)',
          meaningVi: 'Bộ Nhân đứng (liên quan đến người) · bạn',
          speakText: '你',
        },
        {
          col1Zh: '言字旁 (yánzìpáng)',
          col2Text: '讠 · 认 (rèn)',
          meaningVi: 'Bộ Ngôn (liên quan đến lời nói) · nhận biết',
          speakText: '认',
        },
        {
          col1Zh: '日字旁 (rìzìpáng)',
          col2Text: '日 · 明 (míng)',
          meaningVi: 'Bộ Nhật (liên quan đến mặt trời, thời gian) · sáng, ngày mai',
          speakText: '明',
        },
        {
          col1Zh: '木字旁 (mùzìpáng)',
          col2Text: '木 · 杯 (bēi)',
          meaningVi: 'Bộ Mộc (liên quan đến cây, gỗ) · cái cốc',
          speakText: '杯',
        },
        {
          col1Zh: '女字旁 (nǚzìpáng)',
          col2Text: '女 · 姐 (jiě)',
          meaningVi: 'Bộ Nữ (liên quan đến phụ nữ) · chị gái',
          speakText: '姐',
        },
      ],
      drillTitleZh: '2. 抄写字词 Character and Word Writing',
      drillTitleVi: '2. Tập chép chữ Hán và từ ngữ (Trang 113)',
      drills: [
        { display: '喝', pinyin: 'hē', meaningVi: 'uống', speakText: '喝' },
        { display: '喝茶', pinyin: 'hē chá', meaningVi: 'uống trà', speakText: '喝茶' },
        { display: '你', pinyin: 'nǐ', meaningVi: 'bạn', speakText: '你' },
        { display: '你们', pinyin: 'nǐmen', meaningVi: 'các bạn', speakText: '你们' },
        { display: '认', pinyin: 'rèn', meaningVi: 'nhận, quen', speakText: '认' },
        { display: '认识', pinyin: 'rènshi', meaningVi: 'quen biết', speakText: '认识' },
        { display: '明', pinyin: 'míng', meaningVi: 'sáng, rõ', speakText: '明' },
        { display: '明天', pinyin: 'míngtiān', meaningVi: 'ngày mai', speakText: '明天' },
        { display: '杯', pinyin: 'bēi', meaningVi: 'cái cốc, chén', speakText: '杯' },
        { display: '杯子', pinyin: 'bēizi', meaningVi: 'cái cốc, cái ly', speakText: '杯子' },
        { display: '姐', pinyin: 'jiě', meaningVi: 'chị', speakText: '姐' },
        { display: '姐姐', pinyin: 'jiějie', meaningVi: 'chị gái', speakText: '姐姐' },
      ],
    },
  ],

  /* --------------------------------------------------------------------------
   * SECTION B: 模拟测练 (Trang 114–119 · Audio 15-2)
   * -------------------------------------------------------------------------- */
  listeningAudio: {
    trackLabel: '15-2',
    src: '/audio/hsk1-wb/15-2.mp3',
    titleVi: 'Audio phòng thu gốc SBT Bài 15 · Luyện đề mô phỏng: Nghe hiểu (Câu 1–10)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '喝茶',
        transcriptPinyin: 'Hē chá',
        transcriptVi: 'Uống trà',
        options: [
          {
            key: 'A',
            crop: {
              page: 114,
              x: 18.2,
              y: 57.2,
              w: 21.7,
              h: 9.0,
              alt: 'Ấm trà và hai tách trà trên khay gỗ',
            },
          },
          {
            key: 'B',
            crop: {
              page: 114,
              x: 43.0,
              y: 57.2,
              w: 21.7,
              h: 9.0,
              alt: 'Hai bé gái ngồi trên bãi cỏ ăn táo',
            },
          },
          {
            key: 'C',
            crop: {
              page: 114,
              x: 67.8,
              y: 57.2,
              w: 21.7,
              h: 9.0,
              alt: 'Một tách cà phê latte trên bàn',
            },
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        transcriptZh: '上飞机',
        transcriptPinyin: 'Shàng fēijī',
        transcriptVi: 'Lên máy bay',
        options: [
          {
            key: 'A',
            crop: {
              page: 114,
              x: 18.2,
              y: 70.3,
              w: 21.7,
              h: 9.0,
              alt: 'Các bạn nhỏ chuẩn bị lên xe ô tô trắng',
            },
          },
          {
            key: 'B',
            crop: {
              page: 114,
              x: 43.0,
              y: 70.3,
              w: 21.7,
              h: 9.0,
              alt: 'Hành khách đi cầu thang lên máy bay',
            },
          },
          {
            key: 'C',
            crop: {
              page: 114,
              x: 67.8,
              y: 70.3,
              w: 21.7,
              h: 9.0,
              alt: 'Cô gái bước lên xe buýt màu hồng',
            },
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        transcriptZh: '吃晚饭',
        transcriptPinyin: 'Chī wǎnfàn',
        transcriptVi: 'Ăn cơm tối',
        options: [
          {
            key: 'A',
            crop: {
              page: 114,
              x: 18.2,
              y: 83.3,
              w: 21.7,
              h: 9.0,
              alt: 'Hai mẹ con ngồi đọc sách trên sàn nhà',
            },
          },
          {
            key: 'B',
            crop: {
              page: 114,
              x: 43.0,
              y: 83.3,
              w: 21.7,
              h: 9.0,
              alt: 'Nhóm đồng nghiệp họp quanh bàn làm việc',
            },
          },
          {
            key: 'C',
            crop: {
              page: 114,
              x: 67.8,
              y: 83.3,
              w: 21.7,
              h: 9.0,
              alt: 'Gia đình quây quần ăn cơm tối quanh bàn ăn',
            },
          },
        ],
        correctKey: 'C',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '明天早上五点起床，早不早？',
        promptPinyin: 'Míngtiān zǎoshang wǔ diǎn qǐchuáng, zǎo bù zǎo?',
        promptVi: 'Sáng mai 5 giờ thức dậy, có sớm không?',
        options: [
          { key: 'A', zh: '太早了', pinyin: 'tài zǎo le', vi: 'sớm quá rồi' },
          { key: 'B', zh: '没睡觉', pinyin: 'méi shuìjiào', vi: 'không ngủ / chưa ngủ' },
          { key: 'C', zh: '不想去', pinyin: 'bù xiǎng qù', vi: 'không muốn đi' },
        ],
        correctKey: 'A',
      },
      {
        num: 5,
        promptZh: '这件衣服好看，那件呢？',
        promptPinyin: 'Zhè jiàn yīfu hǎokàn, nà jiàn ne?',
        promptVi: 'Chiếc áo này đẹp, còn chiếc kia thì sao?',
        options: [
          { key: 'A', zh: '很多', pinyin: 'hěn duō', vi: 'rất nhiều' },
          { key: 'B', zh: '也不贵', pinyin: 'yě bú guì', vi: 'cũng không đắt' },
          { key: 'C', zh: '也很好看', pinyin: 'yě hěn hǎokàn', vi: 'cũng rất đẹp' },
        ],
        correctKey: 'C',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: {
          page: 115,
          x: 23.0,
          y: 63.2,
          w: 21.5,
          h: 9.0,
          alt: 'Hai người bắt tay chào hỏi nhau',
        },
        captionVi: 'Bắt tay chào hỏi (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 115,
          x: 63.4,
          y: 63.2,
          w: 21.7,
          h: 9.0,
          alt: 'Khay thưởng trà gồm ấm trà trắng và các chén trà',
        },
        captionVi: 'Thưởng thức các loại trà',
      },
      {
        key: 'C',
        crop: {
          page: 115,
          x: 22.1,
          y: 75.3,
          w: 21.7,
          h: 9.0,
          alt: 'Toàn cảnh thành phố Bắc Kinh với nhiều tòa nhà cao tầng',
        },
        captionVi: 'Thành phố Bắc Kinh',
      },
      {
        key: 'D',
        crop: {
          page: 115,
          x: 63.3,
          y: 75.3,
          w: 21.7,
          h: 9.0,
          alt: 'Người đàn ông đang chọn mua quần áo trong cửa hàng',
        },
        captionVi: 'Mua quần áo ở cửa hàng',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '这个茶好喝，那个茶也好喝。',
            pinyin: 'Zhège chá hǎohē, nàge chá yě hǎohē.',
            vi: 'Loại trà này ngon, loại trà kia cũng ngon.',
          },
          {
            speaker: '女',
            zh: '是的，我们也都喜欢喝。',
            pinyin: 'Shì de, wǒmen yě dōu xǐhuan hē.',
            vi: 'Đúng vậy, chúng tôi cũng đều thích uống.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '昨天下课后，我去超市买了一些菜和鸡蛋。',
            pinyin: 'Zuótiān xiàkè hòu, wǒ qù chāoshì mǎile yìxiē cài hé jīdàn.',
            vi: 'Hôm qua sau khi tan học, tôi đến siêu thị mua một ít rau và trứng gà.',
          },
          {
            speaker: '男',
            zh: '我去商店买了件衣服。',
            pinyin: 'Wǒ qù shāngdiàn mǎile jiàn yīfu.',
            vi: 'Tôi đến cửa hàng mua một chiếc áo.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '王老师说北京很大、很漂亮。',
            pinyin: 'Wáng lǎoshī shuō Běijīng hěn dà, hěn piàoliang.',
            vi: 'Thầy Vương nói Bắc Kinh rất rộng, rất đẹp.',
          },
          {
            speaker: '女',
            zh: '是吗？我很想去。',
            pinyin: 'Shì ma? Wǒ hěn xiǎng qù.',
            vi: 'Thật sao? Tôi rất muốn đi.',
          },
        ],
        correctKey: 'C',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '去年我们去了西安，今年想去北京。',
        promptPinyin: 'Qùnián wǒmen qùle Xī’ān, jīnnián xiǎng qù Běijīng.',
        promptVi: 'Năm ngoái chúng tôi đã đi Tây An, năm nay muốn đi Bắc Kinh.',
        questionZh: '说话人去年去了哪里？',
        questionPinyin: 'Shuōhuàrén qùnián qùle nǎlǐ?',
        questionVi: 'Năm ngoái người nói đã đi đâu?',
        options: [
          { key: 'A', zh: '西安', pinyin: 'Xī’ān', vi: 'Tây An' },
          { key: 'B', zh: '北京', pinyin: 'Běijīng', vi: 'Bắc Kinh' },
          { key: 'C', zh: '上海', pinyin: 'Shànghǎi', vi: 'Thượng Hải' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        promptZh: '坐飞机太贵了，我想坐火车去。',
        promptPinyin: 'Zuò fēijī tài guì le, wǒ xiǎng zuò huǒchē qù.',
        promptVi: 'Đi máy bay đắt quá, tôi muốn đi tàu hỏa.',
        questionZh: '说话人想怎么去？',
        questionPinyin: 'Shuōhuàrén xiǎng zěnme qù?',
        questionVi: 'Người nói muốn đi bằng phương tiện gì?',
        options: [
          { key: 'A', zh: '坐飞机', pinyin: 'zuò fēijī', vi: 'đi máy bay' },
          { key: 'B', zh: '坐火车', pinyin: 'zuò huǒchē', vi: 'đi tàu hỏa' },
          { key: 'C', zh: '坐出租车', pinyin: 'zuò chūzūchē', vi: 'đi taxi' },
        ],
        correctKey: 'B',
      },
    ],
  },

  reading: {
    part1Pictures: [
      {
        key: 'A',
        crop: {
          page: 117,
          x: 24.5,
          y: 22.2,
          w: 17.0,
          h: 9.2,
          alt: 'Cô gái đang cầm sách đọc',
        },
        captionVi: 'Đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 117,
          x: 62.1,
          y: 22.2,
          w: 21.6,
          h: 9.0,
          alt: 'Đu quay ngựa gỗ rực rỡ trong khu vui chơi',
        },
        captionVi: 'Khu vui chơi giải trí',
      },
      {
        key: 'C',
        crop: {
          page: 117,
          x: 21.3,
          y: 34.4,
          w: 21.6,
          h: 9.0,
          alt: 'Trang vở tập viết chữ Hán có phiên âm',
        },
        captionVi: 'Tập viết chữ Hán',
      },
      {
        key: 'D',
        crop: {
          page: 117,
          x: 62.1,
          y: 34.4,
          w: 21.6,
          h: 9.0,
          alt: 'Gia đình năm người ngồi trên ghế sofa',
        },
        captionVi: 'Gia đình năm người',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '我家有五口人，我们现在住在北京。',
        sentencePinyin: 'Wǒ jiā yǒu wǔ kǒu rén, wǒmen xiànzài zhù zài Běijīng.',
        sentenceVi: 'Nhà tôi có năm người, hiện tại chúng tôi sống ở Bắc Kinh.',
        correctKey: 'D',
      },
      {
        num: 12,
        sentenceZh: '这里有好吃的，还有好玩儿的。',
        sentencePinyin: 'Zhèlǐ yǒu hǎochī de, hái yǒu hǎowánr de.',
        sentenceVi: 'Ở đây có đồ ăn ngon, lại còn có trò chơi vui nữa.',
        correctKey: 'B',
      },
      {
        num: 13,
        sentenceZh: '现在我会说一点儿汉语，也会写一些汉字了。',
        sentencePinyin: 'Xiànzài wǒ huì shuō yìdiǎnr Hànyǔ, yě huì xiě yìxiē Hànzì le.',
        sentenceVi: 'Bây giờ tôi đã biết nói một chút tiếng Trung, cũng biết viết một số chữ Hán rồi.',
        correctKey: 'C',
      },
    ],

    part2Options: [
      {
        key: 'A',
        zh: '我女儿。',
        pinyin: 'Wǒ nǚ’ér.',
        vi: 'Con gái tôi.',
      },
      {
        key: 'B',
        zh: '十个。',
        pinyin: 'Shí gè.',
        vi: 'Mười chữ.',
      },
      {
        key: 'C',
        zh: '苹果。',
        pinyin: 'Píngguǒ.',
        vi: 'Quả táo.',
      },
      {
        key: 'D',
        zh: '好的，谢谢！',
        pinyin: 'Hǎo de, xièxie!',
        vi: 'Được ạ, cảm ơn!',
      },
    ],

    part2: [
      {
        num: 14,
        zh: '你会写几个汉字？',
        pinyin: 'Nǐ huì xiě jǐ gè Hànzì?',
        vi: 'Bạn biết viết mấy chữ Hán?',
        correctKey: 'B',
      },
      {
        num: 15,
        zh: '谁上中学了？',
        pinyin: 'Shéi shàng zhōngxué le?',
        vi: 'Ai đã lên cấp trung học rồi?',
        correctKey: 'A',
      },
      {
        num: 16,
        zh: '你爱吃什么？',
        pinyin: 'Nǐ ài chī shénme?',
        vi: 'Bạn thích ăn gì?',
        correctKey: 'C',
      },
    ],

    part3Options: [
      { key: 'A', zh: '电视', pinyin: 'diànshì', vi: 'ti vi' },
      { key: 'B', zh: '北京', pinyin: 'Běijīng', vi: 'Bắc Kinh' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '今年我们都想去（　）。',
            pinyin: 'Jīnnián wǒmen dōu xiǎng qù ( ).',
            vi: 'Năm nay chúng tôi đều muốn đi ( ).',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '我爱看电影，也爱唱歌。你呢？',
            pinyin: 'Wǒ ài kàn diànyǐng, yě ài chàng gē. Nǐ ne?',
            vi: 'Tôi thích xem phim, cũng thích hát. Còn bạn thì sao?',
          },
          {
            speaker: '女',
            zh: '我喜欢看（　）。',
            pinyin: 'Wǒ xǐhuan kàn ( ).',
            vi: 'Tôi thích xem ( ).',
          },
        ],
        correctKey: 'A',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '明天星期天，儿子想去看一个电影。',
        passagePinyin: 'Míngtiān Xīngqītiān, érzi xiǎng qù kàn yí gè diànyǐng.',
        passageVi: 'Ngày mai là Chủ nhật, con trai muốn đi xem một bộ phim.',
        questionZh: '儿子明天想：',
        questionPinyin: 'Érzi míngtiān xiǎng:',
        questionVi: 'Con trai ngày mai muốn:',
        options: [
          { key: 'A', zh: '买电脑', pinyin: 'mǎi diànnǎo', vi: 'mua máy tính' },
          { key: 'B', zh: '打电话', pinyin: 'dǎ diànhuà', vi: 'gọi điện thoại' },
          { key: 'C', zh: '看电影', pinyin: 'kàn diànyǐng', vi: 'xem phim' },
        ],
        correctKey: 'C',
      },
      {
        num: 20,
        passageZh: '下小雨了，小狗非常高兴，它喜欢小雨。',
        passagePinyin: 'Xià xiǎoyǔ le, xiǎo gǒu fēicháng gāoxìng, tā xǐhuan xiǎoyǔ.',
        passageVi: 'Trời mưa nhỏ rồi, chú chó con vô cùng vui mừng, nó thích mưa nhỏ.',
        questionZh: '小狗喜欢：',
        questionPinyin: 'Xiǎo gǒu xǐhuan:',
        questionVi: 'Chú chó con thích:',
        options: [
          { key: 'A', zh: '下小雨', pinyin: 'xià xiǎoyǔ', vi: 'mưa nhỏ' },
          { key: 'B', zh: '下大雨', pinyin: 'xià dàyǔ', vi: 'mưa to' },
          { key: 'C', zh: '下小雪', pinyin: 'xià xiǎoxuě', vi: 'tuyết rơi nhỏ' },
        ],
        correctKey: 'A',
      },
    ],
  },
};
