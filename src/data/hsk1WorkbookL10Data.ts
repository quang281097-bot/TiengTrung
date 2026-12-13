import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 10: 这儿的苹果真便宜！(Trang 066–074 · Audio 10-1 & 10-2)
 * ============================================================================ */
export const HSK1_WB_L10_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 10,
  imageFolder: 'hsk1-wb-lesson10',
  titleZh: '这儿的苹果真便宜！',
  titlePinyin: 'Zhèr de píngguǒ zhēn piányi!',
  titleEn: 'The apples here are really affordable!',
  titleVi: 'Táo ở đây rẻ thật đấy!',
  pageRange: '066–074',

  classroomAudio: [
    {
      trackLabel: '10-1',
      src: '/audio/hsk1-wb/10-1.mp3',
      titleVi: 'Audio phòng thu gốc SBT Bài 10 · Tiểu Ngữ Giảng Đường: Ngữ âm (Trang 66)',
    },
  ],

  classroomBlocks: [
    {
      id: 'l10-tone-marking',
      badge: '1',
      titleZh: '声调标写',
      titleEn: 'Tone Marking',
      titleVi: 'Đánh dấu thanh điệu (Ngữ âm 1 · Trang 66)',
      descZh: '听录音，给音节标声调，并大声朗读。',
      descVi:
        'Nghe audio 10-1, đánh dấu thanh điệu cho các âm tiết dưới đây và đọc to theo mẫu.',
      tableHeaders: ['Âm tiết đề bài', 'Đáp án thanh điệu chuẩn (Audio 10-1)'],
      tableRows: [
        { col1Zh: '(1) dui', col2Text: 'duì（对）', meaningVi: 'đúng', speakText: '对' },
        { col1Zh: '(2) jia', col2Text: 'jiā（家）', meaningVi: 'nhà, gia đình', speakText: '家' },
        { col1Zh: '(3) guo', col2Text: 'guó（国）', meaningVi: 'nước, quốc gia', speakText: '国' },
        { col1Zh: '(4) xiang', col2Text: 'xiǎng（想）', meaningVi: 'muốn, nghĩ', speakText: '想' },
        { col1Zh: '(5) chaoshi', col2Text: 'chāoshì（超市）', meaningVi: 'siêu thị', speakText: '超市' },
        { col1Zh: '(6) niunai', col2Text: 'niúnǎi（牛奶）', meaningVi: 'sữa bò', speakText: '牛奶' },
        { col1Zh: '(7) shangwu', col2Text: 'shàngwǔ（上午）', meaningVi: 'buổi sáng', speakText: '上午' },
        { col1Zh: '(8) dianying', col2Text: 'diànyǐng（电影）', meaningVi: 'phim điện ảnh', speakText: '电影' },
      ],
    },
    {
      id: 'l10-tone-distinction',
      badge: '2',
      titleZh: '声调辨析',
      titleEn: 'Tone Distinction',
      titleVi: 'Phân biệt thanh điệu (Ngữ âm 2 · Trang 66)',
      descZh: '听录音，选出每组音节里声调不同的一个。',
      descVi:
        'Nghe audio 10-1 và chọn âm tiết/từ có thanh điệu khác với hai âm còn lại trong mỗi nhóm.',
      tableHeaders: ['Nhóm âm tiết (A · B · C)', 'Đáp án khác thanh điệu'],
      tableRows: [
        {
          col1Zh: '(1) A zuò · B zì · C zhuō',
          col2Text: 'C zhuō（桌）',
          meaningVi: 'Thanh 1 (A zuò và B zì đều là thanh 4)',
          speakText: '桌',
        },
        {
          col1Zh: '(2) A xiě · B chá · C jiě',
          col2Text: 'B chá（茶）',
          meaningVi: 'Thanh 2 (A xiě và C jiě đều là thanh 3)',
          speakText: '茶',
        },
        {
          col1Zh: '(3) A chuān · B qù · C fēn',
          col2Text: 'B qù（去）',
          meaningVi: 'Thanh 4 (A chuān và C fēn đều là thanh 1)',
          speakText: '去',
        },
        {
          col1Zh: '(4) A yǒu · B shuí · C rén',
          col2Text: 'A yǒu（有）',
          meaningVi: 'Thanh 3 (B shuí và C rén đều là thanh 2)',
          speakText: '有',
        },
        {
          col1Zh: '(5) A wàibian · B zhège · C yīyuàn',
          col2Text: 'C yīyuàn（医院）',
          meaningVi: 'Thanh 1 + 4 (A wàibian và B zhège đều là thanh 4 + thanh nhẹ)',
          speakText: '医院',
        },
      ],
    },
    {
      id: 'l10-characters',
      badge: '汉字',
      titleZh: '汉字书写（三）',
      titleEn: 'Chinese Character Writing (III)',
      titleVi: 'Luyện viết chữ Hán (3) · Nét, bút thuận & Tập chép (Trang 67–68)',
      descZh: '1. 学练笔画（横折、横撇、竖折、竖提）；2. 学练笔顺（从左到右、先外后里）；3. 抄写字词。',
      descVi:
        'Học 4 nét gập/hất cơ bản, 2 quy tắc bút thuận (từ trái sang phải; ngoài trước trong sau) và luyện viết chữ Hán kèm từ ghép.',
      tableHeaders: ['Nét viết / Quy tắc bút thuận', 'Tên gọi & Chữ mẫu'],
      tableRows: [
        { col1Zh: 'ㄱ  横折', col2Text: 'héng zhé', meaningVi: 'Nét ngang gập', speakText: '横折' },
        { col1Zh: 'フ  横撇', col2Text: 'héng piě', meaningVi: 'Nét ngang phẩy', speakText: '横撇' },
        { col1Zh: '∟  竖折', col2Text: 'shù zhé', meaningVi: 'Nét sổ gập', speakText: '竖折' },
        { col1Zh: 'し  竖提', col2Text: 'shù tí', meaningVi: 'Nét sổ hất', speakText: '竖提' },
        {
          col1Zh: '从左到右',
          col2Text: '例字：的（de）',
          meaningVi: 'Quy tắc bút thuận: Từ trái sang phải',
          speakText: '的',
        },
        {
          col1Zh: '先外后里',
          col2Text: '例字：月（yuè）',
          meaningVi: 'Quy tắc bút thuận: Ngoài trước trong sau',
          speakText: '月',
        },
      ],
      drillTitleZh: '抄写字词 Character and Word Writing',
      drillTitleVi: 'Tập chép chữ Hán và từ vựng (Trang 68)',
      drills: [
        { display: '日 · 星期日', pinyin: 'rì · xīngqīrì', meaningVi: 'ngày · Chủ nhật', speakText: '星期日' },
        { display: '友 · 朋友', pinyin: 'yǒu · péngyou', meaningVi: 'bạn · bạn bè', speakText: '朋友' },
        { display: '医 · 医生', pinyin: 'yī · yīshēng', meaningVi: 'y · bác sĩ', speakText: '医生' },
        { display: '以 · 可以', pinyin: 'yǐ · kěyǐ', meaningVi: 'lấy · có thể', speakText: '可以' },
      ],
    },
  ],

  listeningAudio: {
    trackLabel: '10-2',
    src: '/audio/hsk1-wb/10-2.mp3',
    titleVi: 'Audio phòng thu gốc SBT Bài 10 · Luyện thi mô phỏng: Nghe hiểu Q1–10 (Trang 69–71)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '水果便宜',
        transcriptPinyin: 'Shuǐguǒ piányi',
        transcriptVi: 'Hoa quả rẻ',
        options: [
          {
            key: 'A',
            crop: { page: 69, x: 17.5, y: 56.8, w: 21.8, h: 9.0, alt: 'Bắp cải thảo' },
          },
          {
            key: 'B',
            crop: { page: 69, x: 42.3, y: 56.8, w: 21.8, h: 9.0, alt: 'Quầy bán nhiều loại hoa quả' },
          },
          {
            key: 'C',
            crop: { page: 69, x: 67.3, y: 56.8, w: 21.8, h: 9.0, alt: 'Bánh mì vừng' },
          },
        ],
        correctKey: 'B',
      },
      {
        num: 2,
        transcriptZh: '三件衣服',
        transcriptPinyin: 'Sān jiàn yīfu',
        transcriptVi: 'Ba bộ quần áo',
        options: [
          {
            key: 'A',
            crop: { page: 69, x: 17.5, y: 69.8, w: 21.8, h: 9.2, alt: 'Một đôi giày thể thao trắng' },
          },
          {
            key: 'B',
            crop: { page: 69, x: 42.3, y: 69.8, w: 21.8, h: 9.2, alt: 'Chồng sách buộc nơ' },
          },
          {
            key: 'C',
            crop: { page: 69, x: 67.3, y: 69.8, w: 21.8, h: 9.2, alt: 'Ba chiếc quần áo phơi trên dây' },
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        transcriptZh: '买杯子',
        transcriptPinyin: 'Mǎi bēizi',
        transcriptVi: 'Mua cốc',
        options: [
          {
            key: 'A',
            crop: { page: 69, x: 17.5, y: 82.9, w: 21.8, h: 9.2, alt: 'Một đĩa salad rau quả' },
          },
          {
            key: 'B',
            crop: { page: 69, x: 42.3, y: 82.9, w: 21.8, h: 9.2, alt: 'Cô gái đang chọn mua cốc trên kệ' },
          },
          {
            key: 'C',
            crop: { page: 69, x: 67.3, y: 82.9, w: 21.8, h: 9.2, alt: 'Chiếc chăn trắng gấp gọn' },
          },
        ],
        correctKey: 'B',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '杯子多少钱一个？',
        promptPinyin: 'Bēizi duōshao qián yí gè?',
        promptVi: 'Cốc bao nhiêu tiền một chiếc?',
        options: [
          { key: 'A', zh: '10:00', pinyin: 'shí diǎn', vi: '10 giờ' },
          { key: 'B', zh: '十块钱', pinyin: 'shí kuài qián', vi: 'Mười tệ' },
          { key: 'C', zh: '十本书', pinyin: 'shí běn shū', vi: 'Mười quyển sách' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        promptZh: '我穿这件衣服怎么样？',
        promptPinyin: 'Wǒ chuān zhè jiàn yīfu zěnmeyàng?',
        promptVi: 'Tôi mặc bộ quần áo này thế nào?',
        options: [
          { key: 'A', zh: '不贵', pinyin: 'bú guì', vi: 'Không đắt' },
          { key: 'B', zh: '很好看', pinyin: 'hěn hǎokàn', vi: 'Rất đẹp' },
          { key: 'C', zh: '120元', pinyin: 'yìbǎi èrshí yuán', vi: '120 tệ' },
        ],
        correctKey: 'B',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: { page: 70, x: 24.0, y: 63.1, w: 20.5, h: 9.2, alt: 'Hai người bắt tay chào nhau' },
        captionVi: 'Hai người bắt tay chào hỏi (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 70, x: 64.4, y: 63.0, w: 22.0, h: 9.1, alt: 'Bốn quả táo đỏ trên đĩa' },
        captionVi: 'Bốn quả táo đỏ trên đĩa',
      },
      {
        key: 'C',
        crop: { page: 70, x: 23.5, y: 75.2, w: 21.5, h: 9.0, alt: 'Ba chiếc cốc nhiều màu sắc' },
        captionVi: 'Ba chiếc cốc nhiều màu',
      },
      {
        key: 'D',
        crop: { page: 70, x: 64.5, y: 75.1, w: 22.0, h: 9.0, alt: 'Cô gái đang cầm xem điện thoại trong cửa hàng' },
        captionVi: 'Cô gái xem điện thoại trong cửa hàng',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '请问，有杯子吗？',
            pinyin: 'Qǐngwèn, yǒu bēizi ma?',
            vi: 'Xin hỏi, ở đây có cốc không ạ?',
          },
          {
            speaker: '女',
            zh: '有，十二块钱一个。',
            pinyin: "Yǒu, shí'èr kuài qián yí gè.",
            vi: 'Có ạ, mười hai tệ một chiếc.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '我喜欢这个手机，多少钱？',
            pinyin: 'Wǒ xǐhuan zhège shǒujī, duōshao qián?',
            vi: 'Tôi thích chiếc điện thoại này, bao nhiêu tiền vậy?',
          },
          {
            speaker: '男',
            zh: '三千八百元。',
            pinyin: 'Sānqiān bābǎi yuán.',
            vi: 'Ba nghìn tám trăm tệ ạ.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '您好，您买点儿什么？',
            pinyin: 'Nín hǎo, nín mǎi diǎnr shénme?',
            vi: 'Xin chào, quý khách muốn mua gì ạ?',
          },
          {
            speaker: '女',
            zh: '我买四个苹果。',
            pinyin: 'Wǒ mǎi sì gè píngguǒ.',
            vi: 'Tôi mua bốn quả táo.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '这家商店衣服真多，还很便宜。',
        promptPinyin: 'Zhè jiā shāngdiàn yīfu zhēn duō, hái hěn piányi.',
        promptVi: 'Quần áo ở cửa hàng này thật nhiều, lại còn rất rẻ nữa.',
        questionZh: '那家商店的衣服怎么样？',
        questionPinyin: 'Nà jiā shāngdiàn de yīfu zěnmeyàng?',
        questionVi: 'Quần áo ở cửa hàng đó thế nào?',
        options: [
          { key: 'A', zh: '很多', pinyin: 'hěn duō', vi: 'Rất nhiều' },
          { key: 'B', zh: '真贵', pinyin: 'zhēn guì', vi: 'Đắt thật' },
          { key: 'C', zh: '不好看', pinyin: 'bù hǎokàn', vi: 'Không đẹp' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        promptZh: '这边的杯子六块钱一个，真便宜。',
        promptPinyin: 'Zhèbiān de bēizi liù kuài qián yí gè, zhēn piányi.',
        promptVi: 'Cốc ở bên này sáu tệ một chiếc, rẻ thật đấy.',
        questionZh: '那边的杯子怎么样？',
        questionPinyin: 'Nàbiān de bēizi zěnmeyàng?',
        questionVi: 'Cốc ở bên kia thế nào?',
        options: [
          { key: 'A', zh: '很少', pinyin: 'hěn shǎo', vi: 'Rất ít' },
          { key: 'B', zh: '很便宜', pinyin: 'hěn piányi', vi: 'Rất rẻ' },
          { key: 'C', zh: '很漂亮', pinyin: 'hěn piàoliang', vi: 'Rất đẹp' },
        ],
        correctKey: 'B',
      },
    ],
  },

  reading: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 72, x: 26.8, y: 22.3, w: 12.6, h: 9.2, alt: 'Cô gái đang đọc sách' },
        captionVi: 'Cô gái đang đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 72, x: 66.5, y: 22.6, w: 14.2, h: 8.8, alt: 'Một giỏ táo đỏ' },
        captionVi: 'Một giỏ táo đỏ',
      },
      {
        key: 'C',
        crop: { page: 72, x: 25.5, y: 34.4, w: 14.0, h: 9.0, alt: 'Ba chiếc bánh bao trong xửng hấp' },
        captionVi: 'Ba chiếc bánh bao trong xửng',
      },
      {
        key: 'D',
        crop: { page: 72, x: 62.7, y: 34.3, w: 21.8, h: 9.1, alt: 'Cậu bé đang xem quần áo trong cửa hàng' },
        captionVi: 'Bé trai xem quần áo trong cửa hàng',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '请问，包子多少钱一个？',
        sentencePinyin: 'Qǐngwèn, bāozi duōshao qián yí gè?',
        sentenceVi: 'Xin hỏi, bánh bao bao nhiêu tiền một cái?',
        correctKey: 'C',
      },
      {
        num: 12,
        sentenceZh: '这边的苹果真便宜。',
        sentencePinyin: 'Zhèbiān de píngguǒ zhēn piányi.',
        sentenceVi: 'Táo ở bên này rẻ thật đấy.',
        correctKey: 'B',
      },
      {
        num: 13,
        sentenceZh: '这些是男孩子穿的衣服。',
        sentencePinyin: 'Zhèxiē shì nán háizi chuān de yīfu.',
        sentenceVi: 'Những bộ này là quần áo của bé trai mặc.',
        correctKey: 'D',
      },
    ],

    part2Options: [
      { key: 'A', zh: '十块钱。', pinyin: 'Shí kuài qián.', vi: 'Mười tệ.' },
      { key: 'B', zh: '对不起，没有。', pinyin: 'Duìbuqǐ, méiyǒu.', vi: 'Xin lỗi, không có ạ.' },
      { key: 'C', zh: '在那边。', pinyin: 'Zài nàbiān.', vi: 'Ở bên kia.' },
      { key: 'D', zh: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', vi: 'Vâng, cảm ơn!' },
    ],

    part2: [
      {
        num: 14,
        zh: '女孩子的衣服在哪儿？',
        pinyin: 'Nǚ háizi de yīfu zài nǎr?',
        vi: 'Quần áo của bé gái ở đâu ạ?',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '杯子多少钱一个？',
        pinyin: 'Bēizi duōshao qián yí gè?',
        vi: 'Cốc bao nhiêu tiền một chiếc?',
        correctKey: 'A',
      },
      {
        num: 16,
        zh: '请问这儿有牛奶吗？',
        pinyin: 'Qǐngwèn zhèr yǒu niúnǎi ma?',
        vi: 'Xin hỏi ở đây có sữa bò không ạ?',
        correctKey: 'B',
      },
    ],

    part3Options: [
      { key: 'A', zh: '穿', pinyin: 'chuān', vi: 'mặc' },
      { key: 'B', zh: '块', pinyin: 'kuài', vi: 'đồng / tệ' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '那些苹果两（ ）钱一斤，很便宜。',
            pinyin: 'Nàxiē píngguǒ liǎng ( ) qián yì jīn, hěn piányi.',
            vi: 'Những quả táo kia hai ( ) một cân, rất rẻ.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '这件衣服怎么样？',
            pinyin: 'Zhè jiàn yīfu zěnmeyàng?',
            vi: 'Bộ quần áo này thế nào?',
          },
          {
            speaker: '女',
            zh: '很好看，10岁的男孩子能（ ）。',
            pinyin: 'Hěn hǎokàn, shí suì de nán háizi néng ( ).',
            vi: 'Rất đẹp, bé trai 10 tuổi có thể ( ).',
          },
        ],
        correctKey: 'A',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '我没有手机，今天想去商店买一个。',
        passagePinyin: 'Wǒ méiyǒu shǒujī, jīntiān xiǎng qù shāngdiàn mǎi yí gè.',
        passageVi: 'Tôi không có điện thoại, hôm nay muốn đi cửa hàng mua một chiếc.',
        questionZh: '说话人想买什么？',
        questionPinyin: 'Shuōhuàrén xiǎng mǎi shénme?',
        questionVi: 'Người nói muốn mua gì?',
        options: [
          { key: 'A', zh: '杯子', pinyin: 'bēizi', vi: 'Cốc' },
          { key: 'B', zh: '手机', pinyin: 'shǒujī', vi: 'Điện thoại' },
          { key: 'C', zh: '水果', pinyin: 'shuǐguǒ', vi: 'Hoa quả' },
        ],
        correctKey: 'B',
      },
      {
        num: 20,
        passageZh: '这件衣服很好看，你也能穿，买一件吧。',
        passagePinyin: 'Zhè jiàn yīfu hěn hǎokàn, nǐ yě néng chuān, mǎi yí jiàn ba.',
        passageVi: 'Bộ quần áo này rất đẹp, bạn cũng mặc vừa đấy, mua một bộ đi.',
        questionZh: '那件衣服：',
        questionPinyin: 'Nà jiàn yīfu:',
        questionVi: 'Bộ quần áo đó:',
        options: [
          { key: 'A', zh: '好看', pinyin: 'hǎokàn', vi: 'Đẹp' },
          { key: 'B', zh: '便宜', pinyin: 'piányi', vi: 'Rẻ' },
          { key: 'C', zh: '很贵', pinyin: 'hěn guì', vi: 'Rất đắt' },
        ],
        correctKey: 'A',
      },
    ],
  },
};
