import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 5: 今天我休息 (Trang 022–030 · Audio 5-1, 5-2, 5-3)
 * ============================================================================ */
export const HSK1_WB_L5_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 5,
  imageFolder: 'hsk1-wb-lesson5',
  titleZh: '今天我休息',
  titlePinyin: 'Jīntiān wǒ xiūxi',
  titleEn: 'I’m off today',
  titleVi: 'Hôm nay tôi nghỉ làm',
  pageRange: '022–030',

  classroomAudio: [
    {
      trackLabel: '5-1',
      src: '/audio/hsk1-wb/5-1.mp3',
      titleVi: 'Audio phòng thu SBT Bài 5 · Phần 1: Ngữ âm (Trang 022–023)',
    },
    {
      trackLabel: '5-2',
      src: '/audio/hsk1-wb/5-2.mp3',
      titleVi: 'Audio phòng thu SBT Bài 5 · Phần 2: Nghe – Đọc – Luyện tập (Trang 023–024)',
    },
  ],

  classroomBlocks: [
    {
      id: 'wb5-sandhi-bu',
      badge: '1',
      titleZh: '“不”的变调',
      titleEn: 'Tone Sandhi of “不”',
      titleVi: 'Biến điệu của “不”',
      descZh: '“不（bù）”单用或在一声、二声和三声音节前，不变调。在四声音节前读二声：不（bù）+ 四声 → 不（bú）+ 四声。',
      descVi:
        'Chữ “不 (bù)” khi đứng độc lập hoặc đứng trước âm tiết thanh 1, thanh 2, thanh 3 thì giữ nguyên thanh 4. Khi đứng trước âm tiết thanh 4 thì biến đọc thành thanh 2: bù + thanh 4 → bú + thanh 4.',
      tableHeaders: ['原调组合 (Thanh điệu gốc)', '变调读音 (Đọc biến điệu)'],
      tableRows: [
        { col1Zh: 'bù（不）+ shì（是）', col2Text: 'bú + shì（不是）', meaningVi: 'không phải', speakText: '不是' },
        { col1Zh: 'bù（不）+ huì（会）', col2Text: 'bú + huì（不会）', meaningVi: 'không biết (làm)', speakText: '不会' },
        { col1Zh: 'bù（不）+ dà（大）', col2Text: 'bú + dà（不大）', meaningVi: 'không lớn', speakText: '不大' },
        { col1Zh: 'bù（不）+ duì（对）', col2Text: 'bú + duì（不对）', meaningVi: 'không đúng', speakText: '不对' },
      ],
    },
    {
      id: 'wb5-sandhi-yi',
      badge: '2',
      titleZh: '“一”的变调',
      titleEn: 'Tone Sandhi of “一”',
      titleVi: 'Biến điệu của “一”',
      descZh:
        '“一（yī）”单用或表示序数时，不变调。有两种情况需变调：（1）在一声、二声和三声音节前，读四声（yì）；（2）在四声音节前，读二声（yí）。',
      descVi:
        'Chữ “一 (yī)” khi đứng độc lập hoặc chỉ số thứ tự thì không biến điệu. Có 2 trường hợp biến điệu: (1) Trước âm tiết thanh 1, 2, 3 đọc thành thanh 4 (yì); (2) Trước âm tiết thanh 4 đọc thành thanh 2 (yí).',
      tableHeaders: ['原调组合 (Thanh điệu gốc)', '变调读音 (Đọc biến điệu)'],
      tableRows: [
        { col1Zh: 'yī（一）+ xiē（些）', col2Text: 'yì + xiē（一些）· trước thanh 1', meaningVi: 'một ít, một vài', speakText: '一些' },
        { col1Zh: 'yī（一）+ nián（年）', col2Text: 'yì + nián（一年）· trước thanh 2', meaningVi: 'một năm', speakText: '一年' },
        { col1Zh: 'yī（一）+ kǒu（口）', col2Text: 'yì + kǒu（一口）· trước thanh 3', meaningVi: 'một khẩu / một ngụm', speakText: '一口' },
        { col1Zh: 'yī（一）+ gè（个）', col2Text: 'yí + gè（一个）· trước thanh 4', meaningVi: 'một cái / một người', speakText: '一个' },
        { col1Zh: 'yī（一）+ rì（日）', col2Text: 'yí + rì（一日）· trước thanh 4', meaningVi: 'một ngày', speakText: '一日' },
        { col1Zh: 'yī（一）+ suì（岁）', col2Text: 'yí + suì（一岁）· trước thanh 4', meaningVi: 'một tuổi', speakText: '一岁' },
      ],
    },
    {
      id: 'wb5-practice-1',
      badge: '练 1',
      titleZh: '听读练 1：听录音，选择听到的音节并大声朗读',
      titleEn: 'Listen, choose the syllables you hear, then read aloud',
      titleVi: 'Nghe – Đọc – Luyện 1: Nghe băng chọn âm tiết và đọc to',
      descZh: '听录音 5-2 第一题，分辨每组相似音节并选出听到的正确答案。',
      descVi: 'Nghe audio 5-2 Bài 1, phân biệt 8 cặp âm tiết dễ nhầm lẫn và chọn đáp án đúng.',
      listenPairsTitleZh: '听录音，选择听到的音节（音频 5-2）',
      listenPairsTitleVi: 'Chọn âm tiết bạn nghe được trong audio 5-2:',
      listenPairs: [
        { id: 'wb5-lp-1', numLabel: '(1)', optionA: 'gē', optionB: 'kē', correctOption: 'A', speakText: '哥', speakPinyin: 'gē' },
        { id: 'wb5-lp-2', numLabel: '(2)', optionA: 'jiǎng', optionB: 'qiǎng', correctOption: 'B', speakText: '抢', speakPinyin: 'qiǎng' },
        { id: 'wb5-lp-3', numLabel: '(3)', optionA: 'cóng', optionB: 'sóng', correctOption: 'B', speakText: '怂', speakPinyin: 'sóng' },
        { id: 'wb5-lp-4', numLabel: '(4)', optionA: 'nìng', optionB: 'lìng', correctOption: 'A', speakText: '宁', speakPinyin: 'nìng' },
        { id: 'wb5-lp-5', numLabel: '(5)', optionA: 'jiā', optionB: 'xiā', correctOption: 'A', speakText: '家', speakPinyin: 'jiā' },
        { id: 'wb5-lp-6', numLabel: '(6)', optionA: 'zuàn', optionB: 'cuàn', correctOption: 'B', speakText: '窜', speakPinyin: 'cuàn' },
        { id: 'wb5-lp-7', numLabel: '(7)', optionA: 'tōu', optionB: 'gōu', correctOption: 'A', speakText: '偷', speakPinyin: 'tōu' },
        { id: 'wb5-lp-8', numLabel: '(8)', optionA: 'zhí', optionB: 'shí', correctOption: 'B', speakText: '十', speakPinyin: 'shí' },
      ],
    },
    {
      id: 'wb5-practice-2',
      badge: '练 2',
      titleZh: '听读练 2：听录音，先跟读，再大声朗读。注意“不”的变调',
      titleEn: 'Listen and repeat the syllables, then read aloud. Note the tone sandhi of “不”',
      titleVi: 'Nghe – Đọc – Luyện 2: Luyện đọc biến điệu của “不”',
      descZh: '跟读音频 5-2 第二题共 8 个词语，注意“不”在四声前变读二声（bú），在其余声调前读四声（bù）。',
      descVi: 'Nghe và lặp lại theo audio 5-2 Bài 2 (8 từ), chú ý “不” trước thanh 4 đọc là bú, trước thanh 1/2/3 giữ nguyên bù.',
      drills: [
        { display: '(1) búyào', pinyin: 'búyào', meaningVi: 'đừng, không cần (不要)', speakText: '不要' },
        { display: '(2) bú kèqi', pinyin: 'bú kèqi', meaningVi: 'đừng khách sáo (不客气)', speakText: '不客气' },
        { display: '(3) bù hē', pinyin: 'bù hē', meaningVi: 'không uống (不喝)', speakText: '不喝' },
        { display: '(4) bù lái', pinyin: 'bù lái', meaningVi: 'không đến (不来)', speakText: '不来' },
        { display: '(5) bù lěng', pinyin: 'bù lěng', meaningVi: 'không lạnh (不冷)', speakText: '不冷' },
        { display: '(6) bù zhīdào', pinyin: 'bù zhīdào', meaningVi: 'không biết (不知道)', speakText: '不知道' },
        { display: '(7) bù xuéxí', pinyin: 'bù xuéxí', meaningVi: 'không học tập (不学习)', speakText: '不学习' },
        { display: '(8) bù hǎotīng', pinyin: 'bù hǎotīng', meaningVi: 'không hay (不好听)', speakText: '不好听' },
      ],
    },
    {
      id: 'wb5-practice-3',
      badge: '练 3',
      titleZh: '听读练 3：听录音，先跟读，再大声朗读。注意“一”的变调',
      titleEn: 'Listen and repeat the syllables, then read aloud. Note the tone sandhi of “一”',
      titleVi: 'Nghe – Đọc – Luyện 3: Luyện đọc biến điệu của “一”',
      descZh: '跟读音频 5-2 第三题共 8 个词语，注意“一”在一、二、三声前读四声（yì），在四声前读二声（yí）。',
      descVi: 'Nghe và lặp lại theo audio 5-2 Bài 3 (8 từ), chú ý “一” trước thanh 1/2/3 đọc là yì, trước thanh 4 đọc là yí.',
      drills: [
        { display: '(1) yìtiān', pinyin: 'yìtiān', meaningVi: 'một ngày (一天)', speakText: '一天' },
        { display: '(2) yì yuán', pinyin: 'yì yuán', meaningVi: 'một tệ (一元)', speakText: '一元' },
        { display: '(3) yìdiǎnr', pinyin: 'yìdiǎnr', meaningVi: 'một chút (一点儿)', speakText: '一点儿' },
        { display: '(4) yíbàn', pinyin: 'yíbàn', meaningVi: 'một nửa (一半)', speakText: '一半' },
        { display: '(5) yì chē', pinyin: 'yì chē', meaningVi: 'một xe (一车)', speakText: '一车' },
        { display: '(6) yì rén', pinyin: 'yì rén', meaningVi: 'một người (一人)', speakText: '一人' },
        { display: '(7) yì wǎn', pinyin: 'yì wǎn', meaningVi: 'một bát (一碗)', speakText: '一碗' },
        { display: '(8) yíxià', pinyin: 'yíxià', meaningVi: 'một lát, một chút (一下)', speakText: '一下' },
      ],
    },
  ],

  listeningAudio: {
    trackLabel: '5-3',
    src: '/audio/hsk1-wb/5-3.mp3',
    titleVi: 'Audio phòng thu SBT Bài 5 · Phần Nghe hiểu Câu 1–10 (Trang 025–027)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '做菜',
        transcriptPinyin: 'zuò cài',
        transcriptVi: 'nấu ăn / làm món ăn',
        options: [
          { key: 'A', crop: { page: 25, x: 17.8, y: 56.9, w: 21.6, h: 9.0, alt: 'Hai người đang chạy bộ' } },
          { key: 'B', crop: { page: 25, x: 42.5, y: 56.9, w: 21.6, h: 9.0, alt: 'Cô gái ngồi đọc sách ngoài trời' } },
          { key: 'C', crop: { page: 25, x: 67.2, y: 56.9, w: 21.6, h: 9.0, alt: 'Cặp đôi đang nấu ăn trong bếp' } },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        transcriptZh: '四个人',
        transcriptPinyin: 'sì gè rén',
        transcriptVi: 'bốn người',
        options: [
          { key: 'A', crop: { page: 25, x: 17.8, y: 70.0, w: 21.6, h: 9.0, alt: 'Bốn bác sĩ và y tá đang xem phim chụp' } },
          { key: 'B', crop: { page: 25, x: 42.5, y: 70.0, w: 21.6, h: 9.0, alt: 'Hai người đang cùng học bài' } },
          { key: 'C', crop: { page: 25, x: 67.2, y: 70.0, w: 21.6, h: 9.0, alt: 'Ba người đang trò chuyện bên bàn' } },
        ],
        correctKey: 'A',
      },
      {
        num: 3,
        transcriptZh: '6月12日',
        transcriptPinyin: 'liù yuè shí’èr rì',
        transcriptVi: 'ngày 12 tháng 6',
        options: [
          { key: 'A', crop: { page: 25, x: 18.6, y: 82.8, w: 19.8, h: 9.2, alt: 'Lịch tháng 6 khoanh tròn ngày 3' } },
          { key: 'B', crop: { page: 25, x: 43.3, y: 82.8, w: 19.8, h: 9.2, alt: 'Lịch tháng 6 khoanh tròn ngày 12' } },
          { key: 'C', crop: { page: 25, x: 68.0, y: 82.8, w: 19.8, h: 9.2, alt: 'Lịch tháng 6 khoanh tròn ngày 21' } },
        ],
        correctKey: 'B',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '你会做饭吗？',
        promptPinyin: 'Nǐ huì zuò fàn ma?',
        promptVi: 'Bạn có biết nấu cơm không?',
        options: [
          { key: 'A', zh: '我不会', pinyin: 'wǒ bú huì', vi: 'tôi không biết' },
          { key: 'B', zh: '我吃饺子', pinyin: 'wǒ chī jiǎozi', vi: 'tôi ăn sủi cảo' },
          { key: 'C', zh: '做面条儿', pinyin: 'zuò miàntiáor', vi: 'làm mì sợi' },
        ],
        correctKey: 'A',
      },
      {
        num: 5,
        promptZh: '今天星期几？',
        promptPinyin: 'Jīntiān xīngqī jǐ?',
        promptVi: 'Hôm nay là thứ mấy?',
        options: [
          { key: 'A', zh: '休息', pinyin: 'xiūxi', vi: 'nghỉ ngơi' },
          { key: 'B', zh: '星期四', pinyin: 'Xīngqīsì', vi: 'thứ Năm' },
          { key: 'C', zh: '五口人', pinyin: 'wǔ kǒu rén', vi: 'năm người (trong nhà)' },
        ],
        correctKey: 'B',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: { page: 26, x: 23.2, y: 63.1, w: 21.6, h: 9.0, alt: 'Hai người bắt tay chào hỏi (Ví dụ)' },
        captionVi: 'Bắt tay chào hỏi (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 26, x: 64.5, y: 62.9, w: 21.6, h: 9.2, alt: 'Lịch tháng 6 khoanh tròn ngày 8' },
        captionVi: 'Ngày 8 tháng 6',
      },
      {
        key: 'C',
        crop: { page: 26, x: 23.2, y: 75.2, w: 21.6, h: 9.0, alt: 'Đĩa tôm xào rau củ' },
        captionVi: 'Món ăn (tôm xào)',
      },
      {
        key: 'D',
        crop: { page: 26, x: 64.5, y: 75.2, w: 21.6, h: 9.0, alt: 'Chiếc máy tính xách tay mới' },
        captionVi: 'Máy tính xách tay mới',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          { speaker: '男', zh: '你会做这个菜吗？', pinyin: 'Nǐ huì zuò zhège cài ma?', vi: 'Bạn có biết nấu món này không?' },
          { speaker: '女', zh: '我不会做。', pinyin: 'Wǒ bú huì zuò.', vi: 'Tôi không biết nấu.' },
        ],
        correctKey: 'C',
      },
      {
        num: 7,
        lines: [
          { speaker: '女', zh: '今天几号？', pinyin: 'Jīntiān jǐ hào?', vi: 'Hôm nay ngày mấy?' },
          { speaker: '男', zh: '今天6月8号。', pinyin: 'Jīntiān liù yuè bā hào.', vi: 'Hôm nay ngày 8 tháng 6.' },
        ],
        correctKey: 'B',
      },
      {
        num: 8,
        lines: [
          { speaker: '男', zh: '这是我的新电脑。', pinyin: 'Zhè shì wǒ de xīn diànnǎo.', vi: 'Đây là máy tính mới của tôi.' },
          { speaker: '女', zh: '真好看！', pinyin: 'Zhēn hǎokàn!', vi: 'Đẹp quá!' },
        ],
        correctKey: 'D',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '我喜欢吃饺子。',
        promptPinyin: 'Wǒ xǐhuan chī jiǎozi.',
        promptVi: 'Tôi thích ăn sủi cảo.',
        questionZh: '说话人喜欢吃什么？',
        questionPinyin: 'Shuōhuàrén xǐhuan chī shénme?',
        questionVi: 'Người nói thích ăn gì?',
        options: [
          { key: 'A', zh: '菜', pinyin: 'cài', vi: 'món ăn / rau' },
          { key: 'B', zh: '饺子', pinyin: 'jiǎozi', vi: 'sủi cảo' },
          { key: 'C', zh: '面条儿', pinyin: 'miàntiáor', vi: 'mì sợi' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        promptZh: '明天10号，我休息。',
        promptPinyin: 'Míngtiān shí hào, wǒ xiūxi.',
        promptVi: 'Ngày mai mùng 10, tôi nghỉ làm.',
        questionZh: '说话人几号休息？',
        questionPinyin: 'Shuōhuàrén jǐ hào xiūxi?',
        questionVi: 'Người nói nghỉ vào ngày mấy?',
        options: [
          { key: 'A', zh: '4号', pinyin: 'sì hào', vi: 'mùng 4' },
          { key: 'B', zh: '10号', pinyin: 'shí hào', vi: 'mùng 10' },
          { key: 'C', zh: '14号', pinyin: 'shísì hào', vi: 'ngày 14' },
        ],
        correctKey: 'B',
      },
    ],
  },

  reading: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 28, x: 24.5, y: 22.6, w: 21.8, h: 9.0, alt: 'Cô gái đang đọc sách (Ví dụ)' },
        captionVi: 'Đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 28, x: 65.4, y: 22.6, w: 21.8, h: 9.0, alt: 'Cậu bé 7 tuổi đang viết bài' },
        captionVi: 'Con trai 7 tuổi',
      },
      {
        key: 'C',
        crop: { page: 28, x: 24.5, y: 34.7, w: 21.8, h: 9.0, alt: 'Người đàn ông nằm nghỉ ngơi trên ghế sofa' },
        captionVi: 'Nghỉ ngơi ở nhà',
      },
      {
        key: 'D',
        crop: { page: 28, x: 65.4, y: 34.7, w: 21.8, h: 9.0, alt: 'Nữ sinh vẫy tay chào tạm biệt thầy giáo' },
        captionVi: 'Chào tạm biệt thầy Vương',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '王老师，再见。',
        sentencePinyin: 'Wáng lǎoshī, zàijiàn.',
        sentenceVi: 'Em chào thầy Vương, tạm biệt thầy ạ.',
        correctKey: 'D',
      },
      {
        num: 12,
        sentenceZh: '今天我休息。',
        sentencePinyin: 'Jīntiān wǒ xiūxi.',
        sentenceVi: 'Hôm nay tôi nghỉ.',
        correctKey: 'C',
      },
      {
        num: 13,
        sentenceZh: '我有一个儿子，他今年7岁。',
        sentencePinyin: 'Wǒ yǒu yí gè érzi, tā jīnnián qī suì.',
        sentenceVi: 'Tôi có một con trai, năm nay cháu 7 tuổi.',
        correctKey: 'B',
      },
    ],

    part2Options: [
      { key: 'A', zh: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', vi: 'Vâng, cảm ơn!' },
      { key: 'B', zh: '我不会。', pinyin: 'Wǒ bú huì.', vi: 'Tôi không biết.' },
      { key: 'C', zh: '面条儿。', pinyin: 'Miàntiáor.', vi: 'Mì sợi.' },
      { key: 'D', zh: '5月6号。', pinyin: 'Wǔ yuè liù hào.', vi: 'Ngày 6 tháng 5.' },
    ],

    part2: [
      { num: 14, zh: '你去超市买什么？', pinyin: 'Nǐ qù chāoshì mǎi shénme?', vi: 'Bạn đi siêu thị mua gì?', correctKey: 'C' },
      { num: 15, zh: '你会做饭吗？', pinyin: 'Nǐ huì zuò fàn ma?', vi: 'Bạn có biết nấu cơm không?', correctKey: 'B' },
      { num: 16, zh: '今天几号？', pinyin: 'Jīntiān jǐ hào?', vi: 'Hôm nay ngày mấy?', correctKey: 'D' },
    ],

    part3Options: [
      { key: 'A', zh: '几', pinyin: 'jǐ', vi: 'mấy' },
      { key: 'B', zh: '好看', pinyin: 'hǎokàn', vi: 'đẹp' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '今天（　）号？',
            pinyin: 'Jīntiān ( ) hào?',
            vi: 'Hôm nay ngày ( )?',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '你的新电脑真（　）！',
            pinyin: 'Nǐ de xīn diànnǎo zhēn ( )!',
            vi: 'Máy tính mới của bạn thật ( )!',
          },
          {
            speaker: '女',
            zh: '谢谢，我也很喜欢。',
            pinyin: 'Xièxie, wǒ yě hěn xǐhuan.',
            vi: 'Cảm ơn, tôi cũng rất thích.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '我非常喜欢我的中文名字。',
        passagePinyin: 'Wǒ fēicháng xǐhuan wǒ de Zhōngwén míngzi.',
        passageVi: 'Tôi vô cùng thích tên tiếng Trung của mình.',
        questionZh: '说话人喜欢什么？',
        questionPinyin: 'Shuōhuàrén xǐhuan shénme?',
        questionVi: 'Người nói thích cái gì?',
        options: [
          { key: 'A', zh: '新电脑', pinyin: 'xīn diànnǎo', vi: 'máy tính mới' },
          { key: 'B', zh: '中国菜', pinyin: 'Zhōngguó cài', vi: 'món ăn Trung Quốc' },
          { key: 'C', zh: '中文名字', pinyin: 'Zhōngwén míngzi', vi: 'tên tiếng Trung' },
        ],
        correctKey: 'C',
      },
      {
        num: 20,
        passageZh: '今天8号，你几号休息？',
        passagePinyin: 'Jīntiān bā hào, nǐ jǐ hào xiūxi?',
        passageVi: 'Hôm nay mùng 8, bạn ngày mấy nghỉ?',
        questionZh: '说话人想知道什么？',
        questionPinyin: 'Shuōhuàrén xiǎng zhīdào shénme?',
        questionVi: 'Người nói muốn biết điều gì?',
        options: [
          { key: 'A', zh: '今天几号', pinyin: 'jīntiān jǐ hào', vi: 'hôm nay ngày mấy' },
          { key: 'B', zh: '哪天休息', pinyin: 'nǎ tiān xiūxi', vi: 'ngày nào nghỉ' },
          { key: 'C', zh: '星期几上班', pinyin: 'xīngqī jǐ shàngbān', vi: 'thứ mấy đi làm' },
        ],
        correctKey: 'B',
      },
    ],
  },
};
