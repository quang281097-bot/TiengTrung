import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 6: 你的手机号是多少？ (Trang 031–038 · Audio 6-1, 6-2, 6-3)
 * ============================================================================ */
export const HSK1_WB_L6_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 6,
  imageFolder: 'hsk1-wb-lesson6',
  titleZh: '你的手机号是多少？',
  titlePinyin: 'Nǐ de shǒujīhào shì duōshao?',
  titleEn: "What's your cell phone number?",
  titleVi: 'Số điện thoại di động của bạn là bao nhiêu?',
  pageRange: '031–038',

  /* ── Section A: 小语讲堂 (Trang 031–032) ── */
  classroomAudio: [
    {
      trackLabel: '6-1',
      src: '/audio/hsk1-wb/6-1.mp3',
      titleVi: 'Audio phòng thu gốc SBT Bài 6 · Phần 1: Ngữ âm (Trang 031–032)',
    },
    {
      trackLabel: '6-2',
      src: '/audio/hsk1-wb/6-2.mp3',
      titleVi: 'Audio phòng thu gốc SBT Bài 6 · Phần 2: Nghe - Đọc - Luyện tập (Trang 032)',
    },
  ],

  classroomBlocks: [
    {
      id: 'wb6-erhua',
      badge: '1',
      titleZh: '儿化',
      titleEn: 'Retroflex Final',
      titleVi: 'Âm cuốn lưỡi (Nhi hóa · 儿化)',
      descZh:
        '汉语中一些词后边加上词尾“儿”，表示“细小、喜爱”的感情色彩，有时会改变词义、词性。有的词语直接加“儿”，相应地在原拼音后加“r”，例如：“这儿 zhèr、那儿 nàr、面条儿 miàntiáor”。有的词语后边不直接加“儿”，但口语里习惯上会儿化，例如：“茶馆 cháguǎnr、饭馆 fànguǎnr、名牌 míngpáir、照片 zhàopiānr”。',
      descVi:
        'Trong tiếng Trung, thêm hậu tố “儿” (ér) vào sau một số từ giúp biểu thị sắc thái “nhỏ bé, thân mật, yêu thích”, đôi khi làm thay đổi nghĩa hoặc từ loại. Một số từ viết trực tiếp chữ “儿” và thêm “r” vào sau pinyin gốc, ví dụ: “这儿 zhèr (ở đây), 那儿 nàr (ở kia), 面条儿 miàntiáor (mì sợi)”. Một số từ không viết chữ “儿” nhưng trong khẩu ngữ thường đọc cuốn lưỡi, ví dụ: “茶馆 cháguǎnr (quán trà), 饭馆 fànguǎnr (nhà hàng), 名牌 míngpáir (thương hiệu nổi tiếng), 照片 zhàopiānr (bức ảnh)”.',
      tableHeaders: ['原词 · 词性 (Từ gốc · Từ loại)', '儿化 · 词性 (Âm cuốn lưỡi · Từ loại)'],
      tableRows: [
        {
          col1Zh: '这 zhè (pron.)',
          col2Text: '这儿 zhèr (pron.)',
          meaningVi: 'cái này → ở đây',
          speakText: '这，这儿',
        },
        {
          col1Zh: '哪 nǎ (pron.)',
          col2Text: '哪儿 nǎr (pron.)',
          meaningVi: 'nào → ở đâu',
          speakText: '哪，哪儿',
        },
        {
          col1Zh: '画 huà (v.)',
          col2Text: '画儿 huàr (n.)',
          meaningVi: 'vẽ (động từ) → bức tranh (danh từ)',
          speakText: '画，画儿',
        },
        {
          col1Zh: '盖 gài (v.)',
          col2Text: '盖儿 gàir (n.)',
          meaningVi: 'đậy, che (động từ) → cái nắp (danh từ)',
          speakText: '盖，盖儿',
        },
        {
          col1Zh: '个 gè (m.)',
          col2Text: '个儿 gèr (n.)',
          meaningVi: 'cái, chiếc (lượng từ) → vóc dáng, chiều cao (danh từ)',
          speakText: '个，个儿',
        },
        {
          col1Zh: '眼 yǎn (n.)',
          col2Text: '眼儿 yǎnr (n.)',
          meaningVi: 'con mắt → cái lỗ nhỏ',
          speakText: '眼，眼儿',
        },
      ],
      pictures: [
        {
          id: 'wb6-p32-miantiaor',
          pinyin: 'miàntiáor',
          hanzi: '面条儿',
          meaningVi: 'mì sợi',
          crop: { page: 32, x: 18.2, y: 14.2, w: 17.2, h: 9.8, alt: 'Mì sợi (面条儿 miàntiáor)' },
        },
        {
          id: 'wb6-p32-haowanr',
          pinyin: 'hǎowánr',
          hanzi: '好玩儿',
          meaningVi: 'vui, thú vị',
          crop: { page: 32, x: 37.3, y: 14.2, w: 17.2, h: 9.8, alt: 'Vui, thú vị (好玩儿 hǎowánr)' },
        },
        {
          id: 'wb6-p32-yidianr',
          pinyin: 'yìdiǎnr',
          hanzi: '一点儿',
          meaningVi: 'một chút, một ít',
          crop: { page: 32, x: 56.3, y: 14.2, w: 17.2, h: 9.8, alt: 'Một chút (一点儿 yìdiǎnr)' },
        },
        {
          id: 'wb6-p32-fanguanr',
          pinyin: 'fànguǎnr',
          hanzi: '饭馆（儿）',
          meaningVi: 'nhà hàng, quán ăn',
          crop: { page: 32, x: 75.4, y: 14.2, w: 17.2, h: 9.8, alt: 'Nhà hàng (饭馆儿 fànguǎnr)' },
        },
        {
          id: 'wb6-p32-nar',
          pinyin: 'nàr',
          hanzi: '那儿',
          meaningVi: 'ở kia, chỗ đó',
          crop: { page: 32, x: 18.2, y: 30.2, w: 17.2, h: 9.8, alt: 'Ở kia (那儿 nàr)' },
        },
        {
          id: 'wb6-p32-zher',
          pinyin: 'zhèr',
          hanzi: '这儿',
          meaningVi: 'ở đây, chỗ này',
          crop: { page: 32, x: 37.3, y: 30.2, w: 17.2, h: 9.8, alt: 'Ở đây (这儿 zhèr)' },
        },
        {
          id: 'wb6-p32-wanr',
          pinyin: 'wánr',
          hanzi: '玩（儿）',
          meaningVi: 'chơi',
          crop: { page: 32, x: 56.3, y: 30.2, w: 17.2, h: 9.8, alt: 'Chơi (玩儿 wánr)' },
        },
        {
          id: 'wb6-p32-ger',
          pinyin: 'gēr',
          hanzi: '歌（儿）',
          meaningVi: 'bài hát',
          crop: { page: 32, x: 75.4, y: 30.2, w: 17.2, h: 9.8, alt: 'Bài hát (歌儿 gēr)' },
        },
      ],
    },
    {
      id: 'wb6-geyin',
      badge: '2',
      titleZh: '拼写规则——隔音符号',
      titleEn: 'Spelling Rule—The Syllable-Dividing Mark',
      titleVi: 'Quy tắc viết Pinyin — Dấu cách âm (’)',
      descZh:
        '“a、o、e”开头的音节与前面的音节相接时，为了避免音节界限不清楚，要在两个音节间使用隔音符号（’）进行区分。例如：“shí’èr（十二）、Xī’ān（西安）、Tiān’ān Mén（天安门）”。',
      descVi:
        'Khi âm tiết bắt đầu bằng “a, o, e” đứng ngay sau một âm tiết khác, để tránh nhầm lẫn ranh giới giữa hai âm tiết, cần đặt dấu cách âm (’) ở giữa. Ví dụ: “shí’èr (十二 – mười hai), Xī’ān (西安 – Tây An), Tiān’ān Mén (天安门 – Thiên An Môn)”.',
      drillTitleZh: '例词朗读',
      drillTitleVi: 'Bấm vào từng từ ví dụ để nghe cách đọc có dấu cách âm:',
      drills: [
        { display: '十二', pinyin: 'shí’èr', meaningVi: 'mười hai (12)', speakText: '十二' },
        { display: '西安', pinyin: 'Xī’ān', meaningVi: 'Tây An', speakText: '西安' },
        { display: '天安门', pinyin: 'Tiān’ān Mén', meaningVi: 'Thiên An Môn', speakText: '天安门' },
      ],
    },
    {
      id: 'wb6-tingdulian-1',
      badge: '听读练 1',
      titleZh: '听录音，选择听到的双音节并大声朗读',
      titleEn: 'Listen, choose the disyllables you hear, then read aloud.',
      titleVi: 'Nghe ghi âm (6-2), chọn từ song âm tiết bạn nghe được rồi đọc to',
      descZh: '听录音 6-2 第一题，在每组两个双音节中选择正确的一项并大声跟读。',
      descVi: 'Nghe file âm thanh 6-2 (Bài 1), chọn đúng âm tiết được đọc trong mỗi cặp và đọc to theo.',
      listenPairsTitleZh: '双音节听辨（6题）',
      listenPairsTitleVi: 'Nghe và chọn đáp án đúng cho 6 câu (đã đối chiếu audio 6-2):',
      listenPairs: [
        {
          id: 'wb6-lp1-1',
          numLabel: '(1)',
          optionA: 'nà piān',
          optionB: 'nàbiān',
          correctOption: 'B',
          speakText: '那边',
          speakPinyin: 'nàbiān',
        },
        {
          id: 'wb6-lp1-2',
          numLabel: '(2)',
          optionA: 'dōngxi',
          optionB: 'dōngxī',
          correctOption: 'A',
          speakText: '东西',
          speakPinyin: 'dōngxi',
        },
        {
          id: 'wb6-lp1-3',
          numLabel: '(3)',
          optionA: 'chāoshì',
          optionB: 'cháoshī',
          correctOption: 'A',
          speakText: '超市',
          speakPinyin: 'chāoshì',
        },
        {
          id: 'wb6-lp1-4',
          numLabel: '(4)',
          optionA: 'wǎnfàn',
          optionB: 'wǎnfēng',
          correctOption: 'A',
          speakText: '晚饭',
          speakPinyin: 'wǎnfàn',
        },
        {
          id: 'wb6-lp1-5',
          numLabel: '(5)',
          optionA: 'shǒují',
          optionB: 'shǒujī',
          correctOption: 'B',
          speakText: '手机',
          speakPinyin: 'shǒujī',
        },
        {
          id: 'wb6-lp1-6',
          numLabel: '(6)',
          optionA: 'diànhuà',
          optionB: 'biànhuà',
          correctOption: 'A',
          speakText: '电话',
          speakPinyin: 'diànhuà',
        },
      ],
    },
    {
      id: 'wb6-tingdulian-2',
      badge: '听读练 2',
      titleZh: '听录音，分辨儿化与非儿化发音的不同，再跟读、朗读',
      titleEn: 'Listen, distinguish between the retroflex and non-retroflex pronunciations, then repeat and read aloud.',
      titleVi: 'Nghe ghi âm (6-2), phân biệt âm cuốn lưỡi và không cuốn lưỡi rồi đọc to',
      descZh: '听录音 6-2 第二题，对比每组儿化与非儿化读音的差异，跟读并大声朗读。',
      descVi: 'Nghe file âm thanh 6-2 (Bài 2), so sánh sự khác nhau giữa cách đọc cuốn lưỡi và không cuốn lưỡi trong 6 cặp từ sau.',
      tableHeaders: ['第一词 (Từ 1)', '第二词 (Từ 2)'],
      tableRows: [
        {
          col1Zh: '(1) nà (那)',
          col2Text: 'nàr (那儿)',
          meaningVi: 'kia / ở kia',
          speakText: '那，那儿',
        },
        {
          col1Zh: '(2) cí (词)',
          col2Text: 'cír (词儿)',
          meaningVi: 'từ ngữ (không cuốn lưỡi / cuốn lưỡi)',
          speakText: '词，词儿',
        },
        {
          col1Zh: '(3) huàr (画儿)',
          col2Text: 'huà (画)',
          meaningVi: 'bức tranh (n.) / vẽ (v.)',
          speakText: '画儿，画',
        },
        {
          col1Zh: '(4) yíkuàir (一块儿)',
          col2Text: 'yí kuài (一块)',
          meaningVi: 'cùng nhau / một miếng, một tệ',
          speakText: '一块儿，一块',
        },
        {
          col1Zh: '(5) jiāyóu (加油)',
          col2Text: 'jiāyóur (加油儿)',
          meaningVi: 'cố lên, đổ xăng (không cuốn lưỡi / cuốn lưỡi)',
          speakText: '加油，加油儿',
        },
        {
          col1Zh: '(6) chàng gēr (唱歌儿)',
          col2Text: 'chàng gē (唱歌)',
          meaningVi: 'ca hát (cuốn lưỡi / không cuốn lưỡi)',
          speakText: '唱歌儿，唱歌',
        },
      ],
    },
  ],

  /* ── Section B: 模拟测练 (Trang 033–038 · 20 câu chuẩn HSK 1) ── */
  listeningAudio: {
    trackLabel: '6-3',
    src: '/audio/hsk1-wb/6-3.mp3',
    titleVi: 'Audio phòng thu gốc SBT Bài 6 · Đề thi mô phỏng HSK 1 (Câu 1–10 · Trang 033–035)',
  },

  listening: {
    /* 第一部分 (Câu 1–3 · Trang 033) */
    part1: [
      {
        num: 1,
        transcriptZh: '我的手机',
        transcriptPinyin: 'Wǒ de shǒujī',
        transcriptVi: 'Điện thoại di động của tôi',
        options: [
          {
            key: 'A',
            crop: { page: 33, x: 16.3, y: 56.8, w: 21.8, h: 8.8, alt: 'Điện thoại bàn (电话)' },
          },
          {
            key: 'B',
            crop: { page: 33, x: 41.2, y: 56.8, w: 21.8, h: 8.8, alt: 'Điện thoại di động (手机)' },
          },
          {
            key: 'C',
            crop: { page: 33, x: 66.0, y: 56.8, w: 21.8, h: 8.8, alt: 'Xe ô tô màu đỏ (车)' },
          },
        ],
        correctKey: 'B',
      },
      {
        num: 2,
        transcriptZh: '一杯牛奶',
        transcriptPinyin: 'Yì bēi niúnǎi',
        transcriptVi: 'Một ly sữa bò',
        options: [
          {
            key: 'A',
            crop: { page: 33, x: 16.3, y: 69.9, w: 21.8, h: 8.8, alt: 'Ba ly sữa bò (三杯牛奶)' },
          },
          {
            key: 'B',
            crop: { page: 33, x: 41.2, y: 69.9, w: 21.8, h: 8.8, alt: 'Một ly sữa bò (一杯牛奶)' },
          },
          {
            key: 'C',
            crop: { page: 33, x: 66.0, y: 69.9, w: 21.8, h: 8.8, alt: 'Nước ép trái cây (果汁)' },
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        transcriptZh: '吃面条',
        transcriptPinyin: 'Chī miàntiáo',
        transcriptVi: 'Ăn mì sợi',
        options: [
          {
            key: 'A',
            crop: { page: 33, x: 16.3, y: 83.0, w: 21.8, h: 8.8, alt: 'Ăn bánh mì / bữa sáng' },
          },
          {
            key: 'B',
            crop: { page: 33, x: 41.2, y: 83.0, w: 21.8, h: 8.8, alt: 'Nấu ăn (做饭)' },
          },
          {
            key: 'C',
            crop: { page: 33, x: 66.0, y: 83.0, w: 21.8, h: 8.8, alt: 'Ăn mì sợi (吃面条)' },
          },
        ],
        correctKey: 'C',
      },
    ],

    /* 第二部分 (Câu 4–5 · Trang 034) */
    part2: [
      {
        num: 4,
        promptZh: '明天你去哪儿买牛奶？',
        promptPinyin: 'Míngtiān nǐ qù nǎr mǎi niúnǎi?',
        promptVi: 'Ngày mai bạn đi đâu mua sữa bò?',
        options: [
          { key: 'A', zh: '超市', pinyin: 'chāoshì', vi: 'siêu thị' },
          { key: 'B', zh: '做饭', pinyin: 'zuò fàn', vi: 'nấu cơm' },
          { key: 'C', zh: '东西', pinyin: 'dōngxi', vi: 'đồ đạc, đồ vật' },
        ],
        correctKey: 'A',
      },
      {
        num: 5,
        promptZh: '你们怎么去？',
        promptPinyin: 'Nǐmen zěnme qù?',
        promptVi: 'Các bạn đi bằng cách nào?',
        options: [
          { key: 'A', zh: '去', pinyin: 'qù', vi: 'đi' },
          { key: 'B', zh: '西安饭店', pinyin: 'Xī’ān Fàndiàn', vi: 'Nhà hàng Tây An' },
          { key: 'C', zh: '坐出租车', pinyin: 'zuò chūzūchē', vi: 'đi xe taxi' },
        ],
        correctKey: 'C',
      },
    ],

    /* 第三部分 (Câu 6–8 · Trang 034–035) */
    part3Pictures: [
      {
        key: 'A',
        crop: { page: 34, x: 23.5, y: 63.4, w: 22.0, h: 9.2, alt: 'Bắt tay chào hỏi (ví dụ)' },
        captionVi: 'Bắt tay chào hỏi (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 34, x: 64.5, y: 63.4, w: 21.8, h: 9.2, alt: 'Nhà hàng (饭店)' },
        captionVi: 'Nhà hàng',
      },
      {
        key: 'C',
        crop: { page: 34, x: 23.8, y: 75.4, w: 21.8, h: 9.2, alt: 'Xem số điện thoại trên di động' },
        captionVi: 'Trao đổi số điện thoại di động',
      },
      {
        key: 'D',
        crop: { page: 34, x: 64.5, y: 75.4, w: 21.8, h: 9.2, alt: 'Cô giáo đứng trên bục giảng' },
        captionVi: 'Giáo viên đứng lớp',
      },
    ],
    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '你的手机号是多少？',
            pinyin: 'Nǐ de shǒujīhào shì duōshao?',
            vi: 'Số điện thoại di động của bạn là bao nhiêu?',
          },
          {
            speaker: '女',
            zh: '我的手机号是33601493190。',
            pinyin: 'Wǒ de shǒujīhào shì sān sān liù líng yī sì jiǔ sān yī jiǔ líng.',
            vi: 'Số điện thoại di động của tôi là 33601493190.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '我们去那边的饭店吃晚饭吧。',
            pinyin: 'Wǒmen qù nàbiān de fàndiàn chī wǎnfàn ba.',
            vi: 'Chúng ta đến nhà hàng bên kia ăn tối đi.',
          },
          {
            speaker: '男',
            zh: '好的。',
            pinyin: 'Hǎo de.',
            vi: 'Được thôi.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '你也是老师吗？',
            pinyin: 'Nǐ yě shì lǎoshī ma?',
            vi: 'Bạn cũng là giáo viên phải không?',
          },
          {
            speaker: '女',
            zh: '是的，我也是老师。',
            pinyin: 'Shì de, wǒ yě shì lǎoshī.',
            vi: 'Đúng vậy, tôi cũng là giáo viên.',
          },
        ],
        correctKey: 'D',
      },
    ],

    /* 第四部分 (Câu 9–10 · Trang 035) */
    part4: [
      {
        num: 9,
        promptZh: '我的电话号是5362805。',
        promptPinyin: 'Wǒ de diànhuàhào shì wǔ sān liù èr bā líng wǔ.',
        promptVi: 'Số điện thoại của tôi là 5362805.',
        questionZh: '说话人的电话号是多少？',
        questionPinyin: 'Shuōhuàrén de diànhuàhào shì duōshao?',
        questionVi: 'Số điện thoại của người nói là bao nhiêu?',
        options: [
          { key: 'A', zh: '5362805', pinyin: 'wǔ sān liù èr bā líng wǔ', vi: '5362805' },
          { key: 'B', zh: '5398205', pinyin: 'wǔ sān jiǔ bā èr líng wǔ', vi: '5398205' },
          { key: 'C', zh: '5326085', pinyin: 'wǔ sān èr liù líng bā wǔ', vi: '5326085' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        promptZh: '我想吃面条，不想吃包子和饺子。',
        promptPinyin: 'Wǒ xiǎng chī miàntiáo, bù xiǎng chī bāozi hé jiǎozi.',
        promptVi: 'Tôi muốn ăn mì sợi, không muốn ăn bánh bao và sủi cảo.',
        questionZh: '说话人想吃什么？',
        questionPinyin: 'Shuōhuàrén xiǎng chī shénme?',
        questionVi: 'Người nói muốn ăn gì?',
        options: [
          { key: 'A', zh: '包子', pinyin: 'bāozi', vi: 'bánh bao' },
          { key: 'B', zh: '饺子', pinyin: 'jiǎozi', vi: 'sủi cảo' },
          { key: 'C', zh: '面条儿', pinyin: 'miàntiáor', vi: 'mì sợi' },
        ],
        correctKey: 'C',
      },
    ],
  },

  /* ── 二、阅读 Reading (Trang 036–038 · Câu 11–20) ── */
  reading: {
    /* 第一部分 (Câu 11–13 · Trang 036) */
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 36, x: 28.0, y: 23.0, w: 14.5, h: 9.2, alt: 'Đọc sách (ví dụ)' },
        captionVi: 'Đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 36, x: 68.5, y: 23.0, w: 14.5, h: 8.8, alt: 'Thứ Ba (星期二)' },
        captionVi: 'Giấy ghi chú Thứ Ba (星期二)',
      },
      {
        key: 'C',
        crop: { page: 36, x: 27.5, y: 35.0, w: 16.0, h: 8.8, alt: 'Máy tính xách tay (电脑)' },
        captionVi: 'Máy tính xách tay',
      },
      {
        key: 'D',
        crop: { page: 36, x: 64.8, y: 34.8, w: 21.8, h: 9.0, alt: 'Siêu thị (超市)' },
        captionVi: 'Siêu thị',
      },
    ],
    part1: [
      {
        num: 11,
        sentenceZh: '我有一个新电脑。',
        sentencePinyin: 'Wǒ yǒu yí gè xīn diànnǎo.',
        sentenceVi: 'Tôi có một chiếc máy tính mới.',
        correctKey: 'C',
      },
      {
        num: 12,
        sentenceZh: '今天星期二。',
        sentencePinyin: 'Jīntiān Xīngqī’èr.',
        sentenceVi: 'Hôm nay là thứ Ba.',
        correctKey: 'B',
      },
      {
        num: 13,
        sentenceZh: '我想去超市买东西。',
        sentencePinyin: 'Wǒ xiǎng qù chāoshì mǎi dōngxi.',
        sentenceVi: 'Tôi muốn đi siêu thị mua đồ.',
        correctKey: 'D',
      },
    ],

    /* 第二部分 (Câu 14–16 · Trang 037) */
    part2Options: [
      { key: 'A', zh: '坐出租车。', pinyin: 'Zuò chūzūchē.', vi: 'Đi xe taxi.' },
      { key: 'B', zh: '真好看！', pinyin: 'Zhēn hǎokàn!', vi: 'Đẹp thật đấy!' },
      { key: 'C', zh: '包子。', pinyin: 'Bāozi.', vi: 'Bánh bao.' },
      { key: 'D', zh: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', vi: 'Vâng, cảm ơn!' },
    ],
    part2: [
      {
        num: 14,
        zh: '你吃什么？',
        pinyin: 'Nǐ chī shénme?',
        vi: 'Bạn ăn gì?',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '我们怎么去？',
        pinyin: 'Wǒmen zěnme qù?',
        vi: 'Chúng ta đi bằng cách nào?',
        correctKey: 'A',
      },
      {
        num: 16,
        zh: '这是老师的新电脑。',
        pinyin: 'Zhè shì lǎoshī de xīn diànnǎo.',
        vi: 'Đây là chiếc máy tính mới của thầy/cô giáo.',
        correctKey: 'B',
      },
    ],

    /* 第三部分 (Câu 17–18 · Trang 037–038) */
    part3Options: [
      { key: 'A', zh: '有', pinyin: 'yǒu', vi: 'có' },
      { key: 'B', zh: '牛奶', pinyin: 'niúnǎi', vi: 'sữa bò' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],
    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '我想买（　　）。',
            pinyin: 'Wǒ xiǎng mǎi (　　).',
            vi: 'Tôi muốn mua (　　).',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '我的手机号是 +86 13552721160。',
            pinyin: 'Wǒ de shǒujīhào shì +86 13552721160.',
            vi: 'Số điện thoại di động của tôi là +86 13552721160.',
          },
          {
            speaker: '女',
            zh: '我（　　）你的手机号，你的电话号呢？',
            pinyin: 'Wǒ (　　) nǐ de shǒujīhào, nǐ de diànhuàhào ne?',
            vi: 'Tôi (　　) số di động của bạn rồi, còn số điện thoại bàn của bạn thì sao?',
          },
        ],
        correctKey: 'A',
      },
    ],

    /* 第四部分 (Câu 19–20 · Trang 038) */
    part4: [
      {
        num: 19,
        passageZh: '我家有三口人：爸爸、妈妈和我。',
        passagePinyin: 'Wǒ jiā yǒu sān kǒu rén: bàba, māma hé wǒ.',
        passageVi: 'Nhà tôi có ba người: bố, mẹ và tôi.',
        questionZh: '说话人家里有几口人？',
        questionPinyin: 'Shuōhuàrén jiā li yǒu jǐ kǒu rén?',
        questionVi: 'Nhà người nói có mấy người?',
        options: [
          { key: 'A', zh: '三口人', pinyin: 'sān kǒu rén', vi: 'ba người' },
          { key: 'B', zh: '四口人', pinyin: 'sì kǒu rén', vi: 'bốn người' },
          { key: 'C', zh: '六口人', pinyin: 'liù kǒu rén', vi: 'sáu người' },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        passageZh: '明天星期天，我休息，想去超市买牛奶。',
        passagePinyin: 'Míngtiān Xīngqītiān, wǒ xiūxi, xiǎng qù chāoshì mǎi niúnǎi.',
        passageVi: 'Ngày mai là Chủ nhật, tôi được nghỉ, muốn đi siêu thị mua sữa bò.',
        questionZh: '说话人想买什么？',
        questionPinyin: 'Shuōhuàrén xiǎng mǎi shénme?',
        questionVi: 'Người nói muốn mua gì?',
        options: [
          { key: 'A', zh: '菜', pinyin: 'cài', vi: 'rau, thức ăn' },
          { key: 'B', zh: '牛奶', pinyin: 'niúnǎi', vi: 'sữa bò' },
          { key: 'C', zh: '饺子', pinyin: 'jiǎozi', vi: 'sủi cảo' },
        ],
        correctKey: 'B',
      },
    ],
  },
};
