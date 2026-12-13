import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 13: 请给我一杯茶 (Trang 093–101 · Audio 13-1 & 13-2)
 * ============================================================================ */
export const HSK1_WB_L13_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 13,
  imageFolder: 'hsk1-wb-lesson13',
  titleZh: '请给我一杯茶',
  titlePinyin: 'Qǐng gěi wǒ yì bēi chá',
  titleEn: "I'll have a cup of tea, please",
  titleVi: 'Xin cho tôi một cốc trà',
  pageRange: '093–101',

  classroomAudio: [
    {
      trackLabel: '13-1',
      src: '/audio/hsk1-wb/13-1.mp3',
      titleVi: 'Audio phòng thu gốc SBT Bài 13 · Phần 1: Ngữ âm (Trang 093)',
    },
  ],

  classroomBlocks: [
    {
      id: 'l13-pron-1',
      badge: '1',
      titleZh: '声调辨析',
      titleEn: 'Tone Distinction',
      titleVi: 'Phân biệt thanh điệu',
      descZh: '听录音，选出每组音节里声调不同的一个。',
      descVi:
        'Nghe ghi âm (Track 13-1), chọn âm tiết hoặc cụm từ có thanh điệu KHÁC với hai phương án còn lại trong mỗi nhóm.',
      tableHeaders: ['Nhóm âm tiết (A · B · C)', 'Đáp án khác thanh điệu & Giải thích'],
      tableRows: [
        {
          col1Zh: '(1) A jiǎozi · B shuǐguǒ · C zǎoshang',
          col2Text: 'Đáp án: B shuǐguǒ (thanh 3 + 3; A và C đều là thanh 3 + khinh thanh)',
          meaningVi: '饺子 (sủi cảo) · 水果 (hoa quả) · 早上 (buổi sáng)',
          speakText: '饺子，水果，早上',
        },
        {
          col1Zh: '(2) A xuéxí · B fángjiān · C míngtiān',
          col2Text: 'Đáp án: A xuéxí (thanh 2 + 2; B và C đều là thanh 2 + 1)',
          meaningVi: '学习 (học tập) · 房间 (phòng) · 明天 (ngày mai)',
          speakText: '学习，房间，明天',
        },
        {
          col1Zh: '(3) A mǎi bāozi · B xiě Hànzì · C yǒu bēizi',
          col2Text: 'Đáp án: B xiě Hànzì (thanh 3 + 4 + 4; A và C đều là thanh 3 + 1 + khinh thanh)',
          meaningVi: '买包子 (mua bánh bao) · 写汉字 (viết chữ Hán) · 有杯子 (có cốc)',
          speakText: '买包子，写汉字，有杯子',
        },
        {
          col1Zh: '(4) A máng gōngzuò · B lái shūdiàn · C zhǎo tóngxué',
          col2Text: 'Đáp án: C zhǎo tóngxué (thanh 3 + 2 + 2; A và B đều là thanh 2 + 1 + 4)',
          meaningVi: '忙工作 (bận công việc) · 来书店 (đến hiệu sách) · 找同学 (tìm bạn học)',
          speakText: '忙工作，来书店，找同学',
        },
      ],
    },
    {
      id: 'l13-pron-2',
      badge: '2',
      titleZh: '听音节，匹配词语。',
      titleEn: 'Listen to the syllable and match the word.',
      titleVi: 'Nghe âm tiết, ghép từ vựng',
      descZh: '听录音，根据听到的音节选择对应的词语，并大声朗读。',
      descVi:
        'Nghe ghi âm (Track 13-1), chọn từ tiếng Trung tương ứng với âm tiết nghe được và đọc to.',
      tableHeaders: ['Thứ tự âm tiết nghe được', 'Từ tương ứng & Nghĩa'],
      tableRows: [
        {
          col1Zh: '例如：(1) nǐ hǎo',
          col2Text: '你好 ( 1 )',
          meaningVi: 'Xin chào',
          speakText: '你好',
        },
        {
          col1Zh: '(2) gōngsī',
          col2Text: '公司 ( 2 )',
          meaningVi: 'Công ty',
          speakText: '公司',
        },
        {
          col1Zh: '(3) xiānsheng',
          col2Text: '先生 ( 3 )',
          meaningVi: 'Ngài, quý ông',
          speakText: '先生',
        },
        {
          col1Zh: '(4) gōngzuò',
          col2Text: '工作 ( 4 )',
          meaningVi: 'Công việc, làm việc',
          speakText: '工作',
        },
        {
          col1Zh: '(5) jiǎozi',
          col2Text: '饺子 ( 5 )',
          meaningVi: 'Sủi cảo',
          speakText: '饺子',
        },
        {
          col1Zh: '(6) péngyou',
          col2Text: '朋友 ( 6 )',
          meaningVi: 'Bạn bè',
          speakText: '朋友',
        },
      ],
      drillTitleZh: '大声朗读词语',
      drillTitleVi: 'Bấm từng thẻ từ để nghe và đọc to:',
      drills: [
        { display: '你好', pinyin: 'nǐ hǎo', meaningVi: 'xin chào', speakText: '你好' },
        { display: '饺子', pinyin: 'jiǎozi', meaningVi: 'sủi cảo', speakText: '饺子' },
        { display: '公司', pinyin: 'gōngsī', meaningVi: 'công ty', speakText: '公司' },
        { display: '朋友', pinyin: 'péngyou', meaningVi: 'bạn bè', speakText: '朋友' },
        { display: '先生', pinyin: 'xiānsheng', meaningVi: 'ngài, ông', speakText: '先生' },
        { display: '工作', pinyin: 'gōngzuò', meaningVi: 'công việc', speakText: '工作' },
      ],
    },
    {
      id: 'l13-char-1',
      badge: '汉字 1',
      titleZh: '认识汉字结构：独体字与合体字（汉字书写六）',
      titleEn: 'Introduction to Chinese Character Structures: Single-Component & Compound Characters',
      titleVi: 'Nhận biết kết cấu chữ Hán: Chữ độc thể & Chữ hợp thể',
      descZh:
        '独体字是由基本笔画构成、不能拆分为两个或两个以上部件或偏旁的汉字（如“人”）；合体字是由两个或两个以上部件或偏旁组成的汉字（如“认”由“讠”和“人”组成）。形声字由形旁（表意义类别）和声旁（提示字音）组成，如“奶、姥、妈、姐、妹”左旁“女”表女性相关，右旁“乃、老、马、且、未”提示读音。',
      descVi:
        'Chữ độc thể tạo từ các nét cơ bản, không thể tách thành hai bộ phận trở lên (VD: 人). Chữ hợp thể ghép từ hai bộ phận/bộ thủ trở lên (VD: 认 = 讠 + 人). Chữ hình thanh gồm hình bàng (biểu nghĩa) và thanh bàng (gợi âm): VD 奶, 姥, 妈, 姐, 妹 có bộ “女” bên trái chỉ nữ giới, phần bên phải (乃, 老, 马, 且, 未) gợi ý cách đọc (Trang 094).',
      tableHeaders: ['Loại kết cấu (类型)', 'Chữ mẫu (例字)'],
      tableRows: [
        {
          col1Zh: '独体字 (Chữ độc thể)',
          col2Text: '口、上、下……',
          meaningVi: 'kǒu (miệng), shàng (trên), xià (dưới)…',
          speakText: '口，上，下',
        },
        {
          col1Zh: '合体字 (Chữ hợp thể)',
          col2Text: '和、认、什……',
          meaningVi: 'hé (và), rèn (nhận biết), shén (gì)…',
          speakText: '和，认，什',
        },
        {
          col1Zh: '形声字 (Chữ hình thanh · bộ 女)',
          col2Text: '奶、姥、妈、姐、妹',
          meaningVi: 'nǎi (bà nội), lǎo (bà ngoại), mā (mẹ), jiě (chị), mèi (em gái)',
          speakText: '奶，姥，妈，姐，妹',
        },
      ],
    },
    {
      id: 'l13-char-2',
      badge: '汉字 2',
      titleZh: '学练合体字结构',
      titleEn: 'Compound Character Structure Practice',
      titleVi: 'Luyện tập kết cấu chữ hợp thể',
      descZh: '练习左右结构（例字：和）与左中右结构（例字：做）的书写。',
      descVi:
        'Luyện tập các kiểu kết cấu phổ biến của chữ hợp thể: Trái–Phải và Trái–Giữa–Phải (Trang 095).',
      tableHeaders: ['Kiểu kết cấu (结构类型)', 'Chữ mẫu (例字)'],
      tableRows: [
        {
          col1Zh: '左右结构 (Trái – Phải)',
          col2Text: '例字：和 (hé · 8 nét: 禾 + 口)',
          meaningVi: 'Và, cùng với',
          speakText: '和',
        },
        {
          col1Zh: '左中右结构 (Trái – Giữa – Phải)',
          col2Text: '例字：做 (zuò · 11 nét: 亻 + 古 + 攵)',
          meaningVi: 'Làm',
          speakText: '做',
        },
      ],
    },
    {
      id: 'l13-char-3',
      badge: '汉字 3',
      titleZh: '抄写字词',
      titleEn: 'Character and Word Writing',
      titleVi: 'Tập chép chữ Hán và từ vựng',
      descZh: '按正确笔顺抄写下列汉字及词语。',
      descVi: 'Tập chép các chữ Hán và từ ghép trọng tâm theo đúng thứ tự nét (Trang 095).',
      tableHeaders: ['Chữ Hán (số nét)', 'Từ ghép & Nghĩa tiếng Việt'],
      tableRows: [
        {
          col1Zh: '儿 (ér · 2 nét)',
          col2Text: "女儿 (nǚ'ér)",
          meaningVi: 'Con cái · Con gái',
          speakText: '女儿',
        },
        {
          col1Zh: '弟 (dì · 7 nét)',
          col2Text: '弟弟 (dìdi)',
          meaningVi: 'Em trai · Em trai',
          speakText: '弟弟',
        },
        {
          col1Zh: '汉 (hàn · 5 nét)',
          col2Text: '汉语 (Hànyǔ)',
          meaningVi: 'Hán · Tiếng Hán',
          speakText: '汉语',
        },
        {
          col1Zh: '谢 (xiè · 12 nét)',
          col2Text: '谢谢 (xièxie)',
          meaningVi: 'Cảm ơn · Cảm ơn',
          speakText: '谢谢',
        },
      ],
      drillTitleZh: '重点字词朗读',
      drillTitleVi: 'Bấm để nghe phát âm các từ vựng luyện viết:',
      drills: [
        { display: '女儿', pinyin: "nǚ'ér", meaningVi: 'con gái', speakText: '女儿' },
        { display: '弟弟', pinyin: 'dìdi', meaningVi: 'em trai', speakText: '弟弟' },
        { display: '汉语', pinyin: 'Hànyǔ', meaningVi: 'tiếng Hán', speakText: '汉语' },
        { display: '谢谢', pinyin: 'xièxie', meaningVi: 'cảm ơn', speakText: '谢谢' },
      ],
    },
  ],

  listeningAudio: {
    trackLabel: '13-2',
    src: '/audio/hsk1-wb/13-2.mp3',
    titleVi: 'Audio phòng thu gốc SBT Bài 13 · Phần 2: Mô phỏng thi Nghe (Trang 096–098)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '一些饺子',
        transcriptPinyin: 'yìxiē jiǎozi',
        transcriptVi: 'Một ít sủi cảo',
        options: [
          {
            key: 'A',
            crop: {
              page: 96,
              x: 17.8,
              y: 56.8,
              w: 21.6,
              h: 8.9,
              alt: 'Một bát mì đầy thịt và trứng',
            },
          },
          {
            key: 'B',
            crop: {
              page: 96,
              x: 42.7,
              y: 56.8,
              w: 21.6,
              h: 8.9,
              alt: 'Một bát cơm trắng',
            },
          },
          {
            key: 'C',
            crop: {
              page: 96,
              x: 67.6,
              y: 56.8,
              w: 21.6,
              h: 8.9,
              alt: 'Một đĩa sủi cảo nóng hổi (一些饺子)',
            },
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        transcriptZh: '给你书',
        transcriptPinyin: 'gěi nǐ shū',
        transcriptVi: 'Đưa sách cho bạn',
        options: [
          {
            key: 'A',
            crop: {
              page: 96,
              x: 17.8,
              y: 69.8,
              w: 21.6,
              h: 8.9,
              alt: 'Người đàn ông đưa quyển sách cho cậu bé (给你书)',
            },
          },
          {
            key: 'B',
            crop: {
              page: 96,
              x: 42.7,
              y: 69.8,
              w: 21.6,
              h: 8.9,
              alt: 'Rót trà từ ấm thủy tinh vào chén',
            },
          },
          {
            key: 'C',
            crop: {
              page: 96,
              x: 67.6,
              y: 69.8,
              w: 21.6,
              h: 8.9,
              alt: 'Các nhân viên công sở bắt tay chào nhau',
            },
          },
        ],
        correctKey: 'A',
      },
      {
        num: 3,
        transcriptZh: '打电话',
        transcriptPinyin: 'dǎ diànhuà',
        transcriptVi: 'Gọi điện thoại',
        options: [
          {
            key: 'A',
            crop: {
              page: 96,
              x: 17.8,
              y: 82.9,
              w: 21.6,
              h: 8.9,
              alt: 'Cô gái cầm chậu cây xanh ngắm nhìn',
            },
          },
          {
            key: 'B',
            crop: {
              page: 96,
              x: 42.7,
              y: 82.9,
              w: 21.6,
              h: 8.9,
              alt: 'Hai cô gái vừa đi bộ vừa trò chuyện',
            },
          },
          {
            key: 'C',
            crop: {
              page: 96,
              x: 67.6,
              y: 82.9,
              w: 21.6,
              h: 8.9,
              alt: 'Người đàn ông mặc vest đang nghe gọi điện thoại (打电话)',
            },
          },
        ],
        correctKey: 'C',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '请问，您喝什么？',
        promptPinyin: 'Qǐngwèn, nín hē shénme?',
        promptVi: 'Xin hỏi, ngài uống gì ạ?',
        options: [
          { key: 'A', zh: '给你', pinyin: 'gěi nǐ', vi: 'Cho bạn' },
          { key: 'B', zh: '吃早饭', pinyin: 'chī zǎofàn', vi: 'Ăn sáng' },
          { key: 'C', zh: '要一杯茶', pinyin: 'yào yì bēi chá', vi: 'Cho một cốc trà' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        promptZh: '我可以打电话吗？',
        promptPinyin: 'Wǒ kěyǐ dǎ diànhuà ma?',
        promptVi: 'Tôi có thể gọi điện thoại không?',
        options: [
          { key: 'A', zh: '学习', pinyin: 'xuéxí', vi: 'Học tập' },
          { key: 'B', zh: '不对', pinyin: 'bú duì', vi: 'Không đúng' },
          { key: 'C', zh: '没问题', pinyin: 'méi wèntí', vi: 'Không vấn đề gì' },
        ],
        correctKey: 'C',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: {
          page: 97,
          x: 25.0,
          y: 62.8,
          w: 18.0,
          h: 9.2,
          alt: 'Hai người bắt tay chào hỏi nhau (Ví dụ)',
        },
        captionVi: 'Bắt tay chào nhau (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 97,
          x: 64.0,
          y: 62.8,
          w: 21.6,
          h: 8.9,
          alt: 'Đĩa sủi cảo trên bàn ăn cùng đôi đũa',
        },
        captionVi: 'Ăn sủi cảo tại nhà hàng',
      },
      {
        key: 'C',
        crop: {
          page: 97,
          x: 23.2,
          y: 74.8,
          w: 21.6,
          h: 8.9,
          alt: 'Hai bàn tay bẻ đôi ổ bánh mì',
        },
        captionVi: 'Chia đôi ổ bánh mì',
      },
      {
        key: 'D',
        crop: {
          page: 97,
          x: 64.0,
          y: 74.8,
          w: 21.6,
          h: 8.9,
          alt: 'Nữ nhân viên phục vụ ghi đồ uống cho khách tại quán',
        },
        captionVi: 'Khách gọi đồ uống với nhân viên phục vụ',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '你吃早饭了吗？要不要吃面包？',
            pinyin: 'Nǐ chī zǎofàn le ma? Yào bu yào chī miànbāo?',
            vi: 'Bạn ăn sáng chưa? Có muốn ăn bánh mì không?',
          },
          {
            speaker: '女',
            zh: '谢谢，给我一半吧。',
            pinyin: 'Xièxie, gěi wǒ yíbàn ba.',
            vi: 'Cảm ơn, cho tôi một nửa nhé.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '请问，您要点儿什么？',
            pinyin: 'Qǐngwèn, nín yào diǎnr shénme?',
            vi: 'Xin hỏi, ngài muốn dùng chút gì ạ?',
          },
          {
            speaker: '男',
            zh: '请给我一杯茶吧。',
            pinyin: 'Qǐng gěi wǒ yì bēi chá ba.',
            vi: 'Xin cho tôi một cốc trà nhé.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '你觉得这家店怎么样？',
            pinyin: 'Nǐ juéde zhè jiā diàn zěnmeyàng?',
            vi: 'Bạn thấy quán này thế nào?',
          },
          {
            speaker: '女',
            zh: '我觉得这儿的饺子很好吃。',
            pinyin: 'Wǒ juéde zhèr de jiǎozi hěn hǎochī.',
            vi: 'Tôi thấy sủi cảo ở đây rất ngon.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '我明天休息，可以去找你玩吗？',
        promptPinyin: 'Wǒ míngtiān xiūxi, kěyǐ qù zhǎo nǐ wán ma?',
        promptVi: 'Ngày mai tôi nghỉ, có thể đến tìm bạn chơi không?',
        questionZh: '说话人明天想做什么？',
        questionPinyin: 'Shuōhuàrén míngtiān xiǎng zuò shénme?',
        questionVi: 'Ngày mai người nói muốn làm gì?',
        options: [
          { key: 'A', zh: '问问题', pinyin: 'wèn wèntí', vi: 'Hỏi câu hỏi' },
          { key: 'B', zh: '找人玩', pinyin: 'zhǎo rén wán', vi: 'Tìm người chơi' },
          { key: 'C', zh: '看医生', pinyin: 'kàn yīshēng', vi: 'Khám bác sĩ' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        promptZh: '晚上下班后，我和朋友们去饭店吃饭了。',
        promptPinyin: 'Wǎnshang xiàbān hòu, wǒ hé péngyoumen qù fàndiàn chīfàn le.',
        promptVi: 'Buổi tối sau khi tan làm, tôi và các bạn đã đến nhà hàng ăn cơm.',
        questionZh: '说话人下班后去哪儿吃饭了？',
        questionPinyin: 'Shuōhuàrén xiàbān hòu qù nǎr chīfàn le?',
        questionVi: 'Sau khi tan làm người nói đã đi ăn cơm ở đâu?',
        options: [
          { key: 'A', zh: '饭店', pinyin: 'fàndiàn', vi: 'Nhà hàng' },
          { key: 'B', zh: '学校', pinyin: 'xuéxiào', vi: 'Trường học' },
          { key: 'C', zh: '朋友家', pinyin: 'péngyou jiā', vi: 'Nhà bạn bè' },
        ],
        correctKey: 'A',
      },
    ],
  },

  reading: {
    part1Pictures: [
      {
        key: 'A',
        crop: {
          page: 99,
          x: 26.0,
          y: 22.4,
          w: 14.5,
          h: 9.3,
          alt: 'Cô gái đang cầm sách đọc (Ví dụ)',
        },
        captionVi: 'Cô gái đang đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 99,
          x: 63.0,
          y: 22.4,
          w: 20.0,
          h: 9.0,
          alt: 'Quả táo đỏ và nửa quả táo cắt đôi',
        },
        captionVi: 'Nửa quả táo đỏ',
      },
      {
        key: 'C',
        crop: {
          page: 99,
          x: 21.5,
          y: 34.4,
          w: 21.6,
          h: 9.0,
          alt: 'Bàn tay đang nhấc ống nghe bấm số điện thoại bàn',
        },
        captionVi: 'Đang bấm số gọi điện thoại',
      },
      {
        key: 'D',
        crop: {
          page: 99,
          x: 62.2,
          y: 34.4,
          w: 21.6,
          h: 8.9,
          alt: 'Đang rót sữa tươi vào cốc thủy tinh',
        },
        captionVi: 'Một cốc sữa bò',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '她太小了，这个苹果给她一半吧。',
        sentencePinyin: 'Tā tài xiǎo le, zhège píngguǒ gěi tā yíbàn ba.',
        sentenceVi: 'Cô bé còn nhỏ quá, quả táo này cho bé một nửa nhé.',
        correctKey: 'B',
      },
      {
        num: 12,
        sentenceZh: '请给我一杯牛奶，谢谢。',
        sentencePinyin: 'Qǐng gěi wǒ yì bēi niúnǎi, xièxie.',
        sentenceVi: 'Xin cho tôi một cốc sữa bò, cảm ơn.',
        correctKey: 'D',
      },
      {
        num: 13,
        sentenceZh: '我打电话问一下吧。',
        sentencePinyin: 'Wǒ dǎ diànhuà wèn yíxià ba.',
        sentenceVi: 'Để tôi gọi điện thoại hỏi một chút nhé.',
        correctKey: 'C',
      },
    ],

    part2Options: [
      { key: 'A', zh: '不客气。', pinyin: 'Bú kèqi.', vi: 'Không có gì / Đừng khách sáo.' },
      { key: 'B', zh: '一个面包。', pinyin: 'Yí gè miànbāo.', vi: 'Một cái bánh mì.' },
      { key: 'C', zh: '不知道。', pinyin: 'Bù zhīdào.', vi: 'Không biết.' },
      { key: 'D', zh: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', vi: 'Vâng, cảm ơn! (Ví dụ)' },
    ],

    part2: [
      {
        num: 14,
        zh: '那里卖不卖手机？',
        pinyin: 'Nàlǐ mài bu mài shǒujī?',
        vi: 'Ở đó có bán điện thoại di động không?',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '我会写了，谢谢老师。',
        pinyin: 'Wǒ huì xiě le, xièxie lǎoshī.',
        vi: 'Em biết viết rồi, cảm ơn thầy/cô giáo.',
        correctKey: 'A',
      },
      {
        num: 16,
        zh: '你要什么？',
        pinyin: 'Nǐ yào shénme?',
        vi: 'Bạn muốn gì?',
        correctKey: 'B',
      },
    ],

    part3Options: [
      { key: 'A', zh: '给', pinyin: 'gěi', vi: 'cho, đưa cho' },
      { key: 'B', zh: '一下', pinyin: 'yíxià', vi: 'một chút, một lát' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên (Ví dụ)' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '你看（ ），你要什么？',
            pinyin: 'Nǐ kàn ( ), nǐ yào shénme?',
            vi: 'Bạn xem ( ) đi, bạn muốn gì?',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '请坐，您要什么？',
            pinyin: 'Qǐng zuò, nín yào shénme?',
            vi: 'Mời ngồi, ngài muốn dùng gì ạ?',
          },
          {
            speaker: '女',
            zh: '请（ ）我一杯茶。',
            pinyin: 'Qǐng ( ) wǒ yì bēi chá.',
            vi: 'Xin ( ) tôi một cốc trà.',
          },
        ],
        correctKey: 'A',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '明天星期天，我们可以去饭店吃饺子吗？',
        passagePinyin: 'Míngtiān Xīngqītiān, wǒmen kěyǐ qù fàndiàn chī jiǎozi ma?',
        passageVi: 'Ngày mai là Chủ nhật, chúng ta có thể đi nhà hàng ăn sủi cảo không?',
        questionZh: '明天是：',
        questionPinyin: 'Míngtiān shì:',
        questionVi: 'Ngày mai là:',
        options: [
          { key: 'A', zh: '星期五', pinyin: 'Xīngqīwǔ', vi: 'Thứ Sáu' },
          { key: 'B', zh: '星期六', pinyin: 'Xīngqīliù', vi: 'Thứ Bảy' },
          { key: 'C', zh: '星期日', pinyin: 'Xīngqīrì', vi: 'Chủ nhật' },
        ],
        correctKey: 'C',
      },
      {
        num: 20,
        passageZh: '爸爸今天在家里工作，我们不要去他的房间。',
        passagePinyin: 'Bàba jīntiān zài jiā li gōngzuò, wǒmen búyào qù tā de fángjiān.',
        passageVi: 'Hôm nay bố làm việc ở nhà, chúng ta đừng vào phòng của bố.',
        questionZh: '爸爸今天：',
        questionPinyin: 'Bàba jīntiān:',
        questionVi: 'Hôm nay bố:',
        options: [
          { key: 'A', zh: '在家里工作', pinyin: 'zài jiā li gōngzuò', vi: 'Làm việc ở nhà' },
          { key: 'B', zh: '做了面条儿', pinyin: 'zuòle miàntiáor', vi: 'Đã nấu mì sợi' },
          { key: 'C', zh: '不能去公司', pinyin: 'bù néng qù gōngsī', vi: 'Không thể đến công ty' },
        ],
        correctKey: 'A',
      },
    ],
  },
};
