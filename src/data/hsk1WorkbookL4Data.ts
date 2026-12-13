import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 4: 我有两个孩子 (Trang 013–021 · Audio 4-1, 4-2, 4-3)
 * ============================================================================ */
export const HSK1_WB_L4_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 4,
  imageFolder: 'hsk1-wb-lesson4',
  titleZh: '我有两个孩子',
  titlePinyin: 'Wǒ yǒu liǎng gè háizi',
  titleEn: 'I have two children',
  titleVi: 'Tôi có hai người con',
  pageRange: '013–021',

  classroomAudio: [
    {
      trackLabel: '4-1',
      src: '/audio/hsk1-wb/4-1.mp3',
      titleVi: 'Audio phòng thu SBT Bài 4 · Phần 1: Ngữ âm (Trang 013–015)',
    },
    {
      trackLabel: '4-2',
      src: '/audio/hsk1-wb/4-2.mp3',
      titleVi: 'Audio phòng thu SBT Bài 4 · Phần 2: Nghe – Đọc – Luyện tập (Trang 015)',
    },
  ],

  classroomBlocks: [
    {
      id: 'wb4-tone-sandhi-3rd',
      badge: '1',
      titleZh: '两个三声音节的连读变调',
      titleEn: 'Tone Sandhi in Two Consecutive Third-Tone Syllables',
      titleVi: 'Biến điệu hai âm tiết thanh 3 đi liền nhau',
      descZh: '两个三声（ˇ）音节连读时，第一个三声读成二声，即 214+214→35+214。',
      descVi:
        'Khi hai âm tiết thanh 3 (ˇ) đi liền nhau, âm tiết thanh 3 thứ nhất đọc thành thanh 2 (ˊ), tức là 214 + 214 → 35 + 214.',
      tableHeaders: ['词语/短语 (Từ / Cụm từ)', '拼音 (Biến điệu: ˇ + ˇ → ˊ + ˇ)'],
      tableRows: [
        { col1Zh: '你好', col2Text: 'nǐ + hǎo → ní + hǎo', meaningVi: 'xin chào', speakText: '你好' },
        { col1Zh: '哪里', col2Text: 'nǎ + lǐ → ná + lǐ', meaningVi: 'ở đâu / đâu có', speakText: '哪里' },
        { col1Zh: '可以', col2Text: 'kě + yǐ → ké + yǐ', meaningVi: 'có thể', speakText: '可以' },
        { col1Zh: '小语', col2Text: 'Xiǎo + yǔ → Xiáo + yǔ', meaningVi: 'Tiểu Ngữ (tên riêng)', speakText: '小语' },
        { col1Zh: '很好', col2Text: 'hěn + hǎo → hén + hǎo', meaningVi: 'rất tốt', speakText: '很好' },
      ],
      drillTitleZh: '先跟读，再大声朗读。注意三声变调。',
      drillTitleVi: 'Nghe và lặp lại, sau đó đọc to. Chú ý biến điệu thanh 3:',
      drills: [
        { display: 'shuǐguǒ', pinyin: 'shuíguǒ', meaningVi: 'trái cây (水果)', speakText: '水果' },
        { display: 'nǐ hǎo', pinyin: 'ní hǎo', meaningVi: 'xin chào (你好)', speakText: '你好' },
        { display: 'kěyǐ', pinyin: 'kéyǐ', meaningVi: 'có thể (可以)', speakText: '可以' },
        { display: 'nǎlǐ', pinyin: 'nálǐ', meaningVi: 'ở đâu (哪里)', speakText: '哪里' },
        { display: 'hěn hǎo', pinyin: 'hén hǎo', meaningVi: 'rất tốt (很好)', speakText: '很好' },
        { display: 'suǒyǐ', pinyin: 'suóyǐ', meaningVi: 'cho nên (所以)', speakText: '所以' },
        { display: 'qǐng nǐ', pinyin: 'qíng nǐ', meaningVi: 'mời bạn (请你)', speakText: '请你' },
        { display: 'shǒubiǎo', pinyin: 'shóubiǎo', meaningVi: 'đồng hồ đeo tay (手表)', speakText: '手表' },
      ],
      pictures: [
        {
          id: 'wb4-p14-nihao',
          pinyin: 'nǐ hǎo',
          hanzi: '你好',
          meaningVi: 'xin chào',
          crop: { page: 14, x: 17.5, y: 12.1, w: 17.5, h: 10.1, alt: 'Nhóm bạn vẫy tay chào (你好 nǐ hǎo)' },
        },
        {
          id: 'wb4-p14-nali',
          pinyin: 'nǎlǐ',
          hanzi: '哪里',
          meaningVi: 'ở đâu',
          crop: { page: 14, x: 36.6, y: 12.1, w: 17.5, h: 10.1, alt: 'Cô gái xem bản đồ (哪里 nǎlǐ)' },
        },
        {
          id: 'wb4-p14-xiaoyu',
          pinyin: 'Xiǎoyǔ',
          hanzi: '小语',
          meaningVi: 'Tiểu Ngữ',
          crop: { page: 14, x: 55.6, y: 12.1, w: 17.5, h: 10.1, alt: 'Nhân vật Tiểu Ngữ (小语 Xiǎoyǔ)' },
        },
        {
          id: 'wb4-p14-shuiguo',
          pinyin: 'shuǐguǒ',
          hanzi: '水果',
          meaningVi: 'trái cây',
          crop: { page: 14, x: 74.6, y: 12.1, w: 17.5, h: 10.1, alt: 'Các loại trái cây (水果 shuǐguǒ)' },
        },
      ],
    },
    {
      id: 'wb4-neutral-tone',
      badge: '2',
      titleZh: '轻声',
      titleEn: 'Neutral Tone',
      titleVi: 'Thanh nhẹ',
      descZh:
        '除四个基本声调外，汉语中有些音节不带声调，读音又轻又短，被称为轻声。轻声通常不做声调标记。例如：“jiǎozi、bàba”。汉语中一些词语读不读轻声，意义会不一样。',
      descVi:
        'Ngoài bốn thanh điệu cơ bản, tiếng Hán có một số âm tiết không mang thanh điệu, đọc vừa nhẹ vừa ngắn, gọi là thanh nhẹ (thường không đánh dấu thanh, ví dụ: jiǎozi, bàba). Một số từ nếu đọc hoặc không đọc thanh nhẹ sẽ mang nghĩa khác nhau.',
      tableHeaders: ['词语与拼音 (Từ & Pinyin)', '词义对比 (Phân biệt ý nghĩa)'],
      tableRows: [
        {
          col1Zh: '东西 (dōngxī)',
          col2Text: '方位，东边和西边 (directions, east and west)',
          meaningVi: 'phương hướng: phía đông và phía tây',
          speakText: '东西',
        },
        {
          col1Zh: '东西 (dōngxi)',
          col2Text: '事物 (objects)',
          meaningVi: 'đồ vật, vật dụng',
          speakText: '东西',
        },
        {
          col1Zh: '买卖 (mǎi mài)',
          col2Text: '买和卖 (buying and selling)',
          meaningVi: 'mua và bán',
          speakText: '买卖',
        },
        {
          col1Zh: '买卖 (mǎimai)',
          col2Text: '生意 (business)',
          meaningVi: 'việc buôn bán, kinh doanh',
          speakText: '买卖',
        },
        {
          col1Zh: '孙子 (Sūnzǐ)',
          col2Text: '人名，中国古代军事家 (an ancient Chinese military strategist)',
          meaningVi: 'Tôn Tử (nhà quân sự cổ đại Trung Quốc)',
          speakText: '孙子',
        },
        {
          col1Zh: '孙子 (sūnzi)',
          col2Text: '儿子的儿子 (grandson)',
          meaningVi: 'cháu trai (con của con trai)',
          speakText: '孙子',
        },
      ],
      pictures: [
        {
          id: 'wb4-p14-mama',
          pinyin: 'māma',
          hanzi: '妈妈',
          meaningVi: 'mẹ',
          crop: { page: 14, x: 17.8, y: 79.5, w: 17.5, h: 9.7, alt: 'Mẹ ôm con gái (妈妈 māma)' },
        },
        {
          id: 'wb4-p14-baba',
          pinyin: 'bàba',
          hanzi: '爸爸',
          meaningVi: 'bố',
          crop: { page: 14, x: 36.8, y: 79.5, w: 17.5, h: 9.7, alt: 'Bố dạy con đi xe đạp (爸爸 bàba)' },
        },
        {
          id: 'wb4-p14-yizi',
          pinyin: 'yǐzi',
          hanzi: '椅子',
          meaningVi: 'cái ghế',
          crop: { page: 14, x: 55.9, y: 79.5, w: 17.5, h: 9.7, alt: 'Cái ghế tựa (椅子 yǐzi)' },
        },
        {
          id: 'wb4-p14-jiaozi',
          pinyin: 'jiǎozi',
          hanzi: '饺子',
          meaningVi: 'sủi cảo',
          crop: { page: 14, x: 75.0, y: 79.5, w: 17.5, h: 9.7, alt: 'Đĩa sủi cảo (饺子 jiǎozi)' },
        },
        {
          id: 'wb4-p15-xiexie',
          pinyin: 'xièxie',
          hanzi: '谢谢',
          meaningVi: 'cảm ơn',
          crop: { page: 15, x: 14.8, y: 6.5, w: 17.6, h: 10.0, alt: 'Bắt tay cảm ơn (谢谢 xièxie)' },
        },
        {
          id: 'wb4-p15-yifu',
          pinyin: 'yīfu',
          hanzi: '衣服',
          meaningVi: 'quần áo',
          crop: { page: 15, x: 34.0, y: 6.5, w: 17.6, h: 10.0, alt: 'Chồng quần áo gấp gọn (衣服 yīfu)' },
        },
        {
          id: 'wb4-p15-piaoliang',
          pinyin: 'piàoliang',
          hanzi: '漂亮',
          meaningVi: 'xinh đẹp',
          crop: { page: 15, x: 53.1, y: 6.5, w: 17.6, h: 10.0, alt: 'Cô gái ôm hoa giữa cánh đồng (漂亮 piàoliang)' },
        },
        {
          id: 'wb4-p15-zaoshang',
          pinyin: 'zǎoshang',
          hanzi: '早上',
          meaningVi: 'buổi sáng',
          crop: { page: 15, x: 72.3, y: 6.5, w: 17.6, h: 10.0, alt: 'Ánh nắng buổi sáng xuyên hàng cây (早上 zǎoshang)' },
        },
      ],
    },
    {
      id: 'wb4-practice-1',
      badge: '练 1',
      titleZh: '听读练 1：听录音，选择听到的音节并大声朗读',
      titleEn: 'Listen, choose the syllables you hear, then read aloud',
      titleVi: 'Nghe – Đọc – Luyện 1: Nghe băng chọn âm tiết và đọc to',
      descZh: '听录音 4-2 第一题，分辨每组相似音节并选出听到的正确答案。',
      descVi: 'Nghe audio 4-2 Bài 1, phân biệt 8 cặp âm tiết dễ nhầm lẫn và chọn đáp án đúng.',
      listenPairsTitleZh: '听录音，选择听到的音节（音频 4-2）',
      listenPairsTitleVi: 'Chọn âm tiết bạn nghe được trong audio 4-2:',
      listenPairs: [
        { id: 'wb4-lp-1', numLabel: '(1)', optionA: 'pā', optionB: 'bā', correctOption: 'A', speakText: '趴', speakPinyin: 'pā' },
        { id: 'wb4-lp-2', numLabel: '(2)', optionA: 'zì', optionB: 'cì', correctOption: 'A', speakText: '字', speakPinyin: 'zì' },
        { id: 'wb4-lp-3', numLabel: '(3)', optionA: 'náng', optionB: 'láng', correctOption: 'B', speakText: '狼', speakPinyin: 'láng' },
        { id: 'wb4-lp-4', numLabel: '(4)', optionA: 'jǔ', optionB: 'qǔ', correctOption: 'A', speakText: '举', speakPinyin: 'jǔ' },
        { id: 'wb4-lp-5', numLabel: '(5)', optionA: 'mén', optionB: 'méng', correctOption: 'A', speakText: '门', speakPinyin: 'mén' },
        { id: 'wb4-lp-6', numLabel: '(6)', optionA: 'rù', optionB: 'lù', correctOption: 'A', speakText: '入', speakPinyin: 'rù' },
        { id: 'wb4-lp-7', numLabel: '(7)', optionA: 'kè', optionB: 'rè', correctOption: 'A', speakText: '课', speakPinyin: 'kè' },
        { id: 'wb4-lp-8', numLabel: '(8)', optionA: 'qǐn', optionB: 'qǐng', correctOption: 'B', speakText: '请', speakPinyin: 'qǐng' },
      ],
    },
    {
      id: 'wb4-practice-2',
      badge: '练 2',
      titleZh: '听读练 2：听录音，先跟读，再大声朗读。注意三声变调',
      titleEn: 'Listen and repeat the syllables, then read aloud. Note the sandhi of the third tone',
      titleVi: 'Nghe – Đọc – Luyện 2: Luyện đọc biến điệu thanh 3',
      descZh: '跟读音频 4-2 第二题共 12 个词语，注意前一个三声变为二声。',
      descVi: 'Nghe và lặp lại theo audio 4-2 Bài 2 (12 từ), chú ý thanh 3 thứ nhất biến thành thanh 2.',
      drills: [
        { display: '(1) nǐ hǎo', pinyin: 'ní hǎo', meaningVi: 'xin chào (你好)', speakText: '你好' },
        { display: '(2) kěyǐ', pinyin: 'kéyǐ', meaningVi: 'có thể (可以)', speakText: '可以' },
        { display: '(3) nǎlǐ', pinyin: 'nálǐ', meaningVi: 'ở đâu (哪里)', speakText: '哪里' },
        { display: '(4) shuǐguǒ', pinyin: 'shuíguǒ', meaningVi: 'trái cây (水果)', speakText: '水果' },
        { display: '(5) shǒubiǎo', pinyin: 'shóubiǎo', meaningVi: 'đồng hồ đeo tay (手表)', speakText: '手表' },
        { display: '(6) suǒyǐ', pinyin: 'suóyǐ', meaningVi: 'cho nên (所以)', speakText: '所以' },
        { display: '(7) pěngchǎng', pinyin: 'péngchǎng', meaningVi: 'cổ vũ, ủng hộ (捧场)', speakText: '捧场' },
        { display: '(8) hǎojiǔ', pinyin: 'háojiǔ', meaningVi: 'rất lâu (好久)', speakText: '好久' },
        { display: '(9) wǎndiǎn', pinyin: 'wándiǎn', meaningVi: 'trễ giờ / muộn chuyến (晚点)', speakText: '晚点' },
        { display: '(10) liǎojiě', pinyin: 'liáojiě', meaningVi: 'hiểu rõ (了解)', speakText: '了解' },
        { display: '(11) xǐzǎo', pinyin: 'xízǎo', meaningVi: 'tắm rửa (洗澡)', speakText: '洗澡' },
        { display: '(12) zhǐyǒu', pinyin: 'zhíyǒu', meaningVi: 'chỉ có (只有)', speakText: '只有' },
      ],
    },
    {
      id: 'wb4-practice-3',
      badge: '练 3',
      titleZh: '听读练 3：听录音，先跟读，再大声朗读。注意轻声发音',
      titleEn: 'Listen and repeat the syllables, then read aloud. Note the neutral tone',
      titleVi: 'Nghe – Đọc – Luyện 3: Luyện đọc phát âm thanh nhẹ',
      descZh: '跟读音频 4-2 第三题共 8 个词语，注意轻声音节读得又轻又短。',
      descVi: 'Nghe và lặp lại theo audio 4-2 Bài 3 (8 từ), chú ý phát âm âm tiết thanh nhẹ thật nhẹ và ngắn.',
      drills: [
        { display: '(1) bāozi', pinyin: 'bāozi', meaningVi: 'bánh bao (包子)', speakText: '包子' },
        { display: '(2) xièxie', pinyin: 'xièxie', meaningVi: 'cảm ơn (谢谢)', speakText: '谢谢' },
        { display: '(3) piányi', pinyin: 'piányi', meaningVi: 'rẻ (便宜)', speakText: '便宜' },
        { display: '(4) dìdi', pinyin: 'dìdi', meaningVi: 'em trai (弟弟)', speakText: '弟弟' },
        { display: '(5) piàoliang', pinyin: 'piàoliang', meaningVi: 'xinh đẹp (漂亮)', speakText: '漂亮' },
        { display: '(6) méi guānxi', pinyin: 'méi guānxi', meaningVi: 'không sao đâu (没关系)', speakText: '没关系' },
        { display: '(7) duìbuqǐ', pinyin: 'duìbuqǐ', meaningVi: 'xin lỗi (对不起)', speakText: '对不起' },
        { display: '(8) rènshi', pinyin: 'rènshi', meaningVi: 'quen biết (认识)', speakText: '认识' },
      ],
    },
    {
      id: 'wb4-practice-4',
      badge: '练 4',
      titleZh: '听读练 4：听录音，分辨轻声与非轻声，再跟读、朗读',
      titleEn: 'Listen, distinguish between the neutral tone and the non-neutral tones, then repeat and read aloud',
      titleVi: 'Nghe – Đọc – Luyện 4: Phân biệt thanh nhẹ và không thanh nhẹ',
      descZh: '对比朗读以下 6 组词语，体会轻声与非轻声在读音和词义上的区别。',
      descVi: 'Đọc đối chiếu 6 cặp từ sau để phân biệt rõ cách đọc mang thanh điệu đầy đủ và cách đọc thanh nhẹ.',
      tableHeaders: ['非轻声 (Thanh điệu đầy đủ)', '轻声 (Đọc thanh nhẹ)'],
      tableRows: [
        { col1Zh: 'Sūnzǐ（孙子）', col2Text: 'sūnzi（孙子）', meaningVi: 'Tôn Tử ≠ cháu trai', speakText: '孙子' },
        { col1Zh: 'dōngxī（东西）', col2Text: 'dōngxi（东西）', meaningVi: 'đông tây ≠ đồ vật', speakText: '东西' },
        { col1Zh: 'yùnqì（运气）', col2Text: 'yùnqi（运气）', meaningVi: 'vận khí ≠ vận may', speakText: '运气' },
        { col1Zh: 'Lǎozǐ（老子）', col2Text: 'lǎozi（老子）', meaningVi: 'Lão Tử ≠ bố / ông đây', speakText: '老子' },
        { col1Zh: 'dìfāng（地方）', col2Text: 'dìfang（地方）', meaningVi: 'địa phương ≠ nơi chốn', speakText: '地方' },
        { col1Zh: 'mǎmǎhūhū（马马虎虎）', col2Text: 'mǎhu（马虎）', meaningVi: 'tàm tạm, qua loa ≠ cẩu thả', speakText: '马马虎虎' },
      ],
    },
  ],

  listeningAudio: {
    trackLabel: '4-3',
    src: '/audio/hsk1-wb/4-3.mp3',
    titleVi: 'Audio phòng thu SBT Bài 4 · Phần Nghe hiểu Câu 1–10 (Trang 016–018)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '老师好',
        transcriptPinyin: 'Lǎoshī hǎo',
        transcriptVi: 'Chào cô giáo / Chào thầy giáo',
        options: [
          { key: 'A', crop: { page: 16, x: 19.6, y: 57.1, w: 21.6, h: 8.9, alt: 'Tài xế xe tải đứng trước xe' } },
          { key: 'B', crop: { page: 16, x: 44.3, y: 57.1, w: 21.6, h: 8.9, alt: 'Cô giáo đứng trong lớp học' } },
          { key: 'C', crop: { page: 16, x: 69.0, y: 57.1, w: 21.6, h: 8.9, alt: 'Em bé ngồi trên giường' } },
        ],
        correctKey: 'B',
      },
      {
        num: 2,
        transcriptZh: '很高兴',
        transcriptPinyin: 'hěn gāoxìng',
        transcriptVi: 'rất vui mừng',
        options: [
          { key: 'A', crop: { page: 16, x: 19.6, y: 70.1, w: 21.6, h: 8.9, alt: 'Cô gái đang buồn bã' } },
          { key: 'B', crop: { page: 16, x: 44.3, y: 70.1, w: 21.6, h: 8.9, alt: 'Cậu bé đang tức giận' } },
          { key: 'C', crop: { page: 16, x: 69.0, y: 70.1, w: 21.6, h: 8.9, alt: 'Hai cô gái cười nói vui vẻ' } },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        transcriptZh: '两个孩子',
        transcriptPinyin: 'liǎng gè háizi',
        transcriptVi: 'hai đứa trẻ',
        options: [
          { key: 'A', crop: { page: 16, x: 19.6, y: 83.2, w: 21.6, h: 8.9, alt: 'Ba đứa trẻ đang chơi cùng nhau' } },
          { key: 'B', crop: { page: 16, x: 44.3, y: 83.2, w: 21.6, h: 8.9, alt: 'Hai đứa trẻ đang mỉm cười' } },
          { key: 'C', crop: { page: 16, x: 69.0, y: 83.2, w: 21.6, h: 8.9, alt: 'Hai chiếc cốc trắng' } },
        ],
        correctKey: 'B',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '他有多少个学生？',
        promptPinyin: 'Tā yǒu duōshao gè xuésheng?',
        promptVi: 'Anh ấy có bao nhiêu học sinh?',
        options: [
          { key: 'A', zh: '十人', pinyin: 'shí rén', vi: 'mười người' },
          { key: 'B', zh: '20个', pinyin: 'èrshí gè', vi: '20 người (học sinh)' },
          { key: 'C', zh: '三口人', pinyin: 'sān kǒu rén', vi: 'ba người (trong nhà)' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        promptZh: '您女儿多大？',
        promptPinyin: 'Nín nǚ’ér duō dà?',
        promptVi: 'Con gái của ngài bao nhiêu tuổi?',
        options: [
          { key: 'A', zh: '大', pinyin: 'dà', vi: 'lớn' },
          { key: 'B', zh: '12岁', pinyin: 'shí’èr suì', vi: '12 tuổi' },
          { key: 'C', zh: '两千', pinyin: 'liǎngqiān', vi: 'hai nghìn' },
        ],
        correctKey: 'B',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: { page: 17, x: 20.5, y: 63.3, w: 21.4, h: 8.9, alt: 'Hai người bắt tay chào hỏi (Ví dụ)' },
        captionVi: 'Bắt tay chào hỏi (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 17, x: 61.5, y: 63.3, w: 21.4, h: 8.9, alt: 'Cô bé chống cằm ngồi bên bàn' },
        captionVi: 'Một em gái nhỏ',
      },
      {
        key: 'C',
        crop: { page: 17, x: 20.5, y: 75.4, w: 21.4, h: 8.9, alt: 'Chàng trai giới thiệu bạn gái' },
        captionVi: 'Giới thiệu bạn gái',
      },
      {
        key: 'D',
        crop: { page: 17, x: 61.5, y: 75.4, w: 21.4, h: 8.9, alt: 'Thầy giáo tiếng Trung trước bảng đen' },
        captionVi: 'Thầy giáo tiếng Trung',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          { speaker: '男', zh: '你哥哥做什么工作？', pinyin: 'Nǐ gēge zuò shénme gōngzuò?', vi: 'Anh trai bạn làm công việc gì?' },
          { speaker: '女', zh: '他是中文老师。', pinyin: 'Tā shì Zhōngwén lǎoshī.', vi: 'Anh ấy là giáo viên tiếng Trung.' },
        ],
        correctKey: 'D',
      },
      {
        num: 7,
        lines: [
          { speaker: '女', zh: '请问，这是谁？', pinyin: 'Qǐngwèn, zhè shì shéi?', vi: 'Xin hỏi, đây là ai?' },
          { speaker: '男', zh: '这是我女朋友。', pinyin: 'Zhè shì wǒ nǚpéngyou.', vi: 'Đây là bạn gái của tôi.' },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          { speaker: '男', zh: '我有两个姐姐，你呢？', pinyin: 'Wǒ yǒu liǎng gè jiějie, nǐ ne?', vi: 'Tôi có hai chị gái, còn bạn?' },
          {
            speaker: '女',
            zh: '我没有姐姐，我有一个妹妹。',
            pinyin: 'Wǒ méiyǒu jiějie, wǒ yǒu yí gè mèimei.',
            vi: 'Tôi không có chị gái, tôi có một em gái.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '我叫李文，我是中国人。',
        promptPinyin: 'Wǒ jiào Lǐ Wén, wǒ shì Zhōngguó rén.',
        promptVi: 'Tôi tên là Lý Văn, tôi là người Trung Quốc.',
        questionZh: '说话人是哪国人？',
        questionPinyin: 'Shuōhuàrén shì nǎ guó rén?',
        questionVi: 'Người nói là người nước nào?',
        options: [
          { key: 'A', zh: '中国人', pinyin: 'Zhōngguó rén', vi: 'người Trung Quốc' },
          { key: 'B', zh: '泰国人', pinyin: 'Tàiguó rén', vi: 'người Thái Lan' },
          { key: 'C', zh: '法国人', pinyin: 'Fǎguó rén', vi: 'người Pháp' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        promptZh: '我不叫安妮，我叫白家月。',
        promptPinyin: 'Wǒ bú jiào Ānnī, wǒ jiào Bái Jiāyuè.',
        promptVi: 'Tôi không tên là An Ni, tôi tên là Bạch Gia Nguyệt.',
        questionZh: '说话人叫什么名字？',
        questionPinyin: 'Shuōhuàrén jiào shénme míngzi?',
        questionVi: 'Người nói tên là gì?',
        options: [
          { key: 'A', zh: '安妮', pinyin: 'Ānnī', vi: 'An Ni' },
          { key: 'B', zh: '王一飞', pinyin: 'Wáng Yīfēi', vi: 'Vương Nhất Phi' },
          { key: 'C', zh: '白家月', pinyin: 'Bái Jiāyuè', vi: 'Bạch Gia Nguyệt' },
        ],
        correctKey: 'C',
      },
    ],
  },

  reading: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 19, x: 22.0, y: 22.8, w: 21.5, h: 8.9, alt: 'Cô gái đang đọc sách (Ví dụ)' },
        captionVi: 'Đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 19, x: 62.5, y: 22.8, w: 21.5, h: 8.9, alt: 'Chàng trai trẻ ôm sách' },
        captionVi: 'Anh trai 20 tuổi',
      },
      {
        key: 'C',
        crop: { page: 19, x: 22.0, y: 34.8, w: 21.5, h: 8.9, alt: 'Học sinh giơ tay chào thầy giáo' },
        captionVi: 'Chào thầy giáo',
      },
      {
        key: 'D',
        crop: { page: 19, x: 62.5, y: 34.8, w: 21.5, h: 8.9, alt: 'Gia đình bốn người chụp ảnh ngoài trời' },
        captionVi: 'Gia đình bốn người',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '老师，您好！',
        sentencePinyin: 'Lǎoshī, nín hǎo!',
        sentenceVi: 'Em chào thầy ạ!',
        correctKey: 'C',
      },
      {
        num: 12,
        sentenceZh: '我家有四口人。',
        sentencePinyin: 'Wǒ jiā yǒu sì kǒu rén.',
        sentenceVi: 'Nhà tôi có bốn người.',
        correctKey: 'D',
      },
      {
        num: 13,
        sentenceZh: '我哥哥今年20岁。',
        sentencePinyin: 'Wǒ gēge jīnnián èrshí suì.',
        sentenceVi: 'Anh trai tôi năm nay 20 tuổi.',
        correctKey: 'B',
      },
    ],

    part2Options: [
      { key: 'A', zh: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', vi: 'Vâng, cảm ơn!' },
      { key: 'B', zh: '他今年5岁。', pinyin: 'Tā jīnnián wǔ suì.', vi: 'Cậu bé năm nay 5 tuổi.' },
      { key: 'C', zh: '我女朋友。', pinyin: 'Wǒ nǚpéngyou.', vi: 'Bạn gái của tôi.' },
      { key: 'D', zh: '是的。', pinyin: 'Shì de.', vi: 'Đúng vậy.' },
    ],

    part2: [
      { num: 14, zh: '她是谁？', pinyin: 'Tā shì shéi?', vi: 'Cô ấy là ai?', correctKey: 'C' },
      { num: 15, zh: '你是法国人吗？', pinyin: 'Nǐ shì Fǎguó rén ma?', vi: 'Bạn là người Pháp phải không?', correctKey: 'D' },
      { num: 16, zh: '您儿子多大？', pinyin: 'Nín érzi duō dà?', vi: 'Con trai của ngài bao nhiêu tuổi?', correctKey: 'B' },
    ],

    part3Options: [
      { key: 'A', zh: '想', pinyin: 'xiǎng', vi: 'nhớ / muốn' },
      { key: 'B', zh: '忙', pinyin: 'máng', vi: 'bận rộn' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '她工作很（　）。',
            pinyin: 'Tā gōngzuò hěn ( ).',
            vi: 'Công việc của cô ấy rất ( ).',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          { speaker: '男', zh: '你们好吗？', pinyin: 'Nǐmen hǎo ma?', vi: 'Các bạn khỏe không?' },
          {
            speaker: '女',
            zh: '很好，我们很（　）你。',
            pinyin: 'Hěn hǎo, wǒmen hěn ( ) nǐ.',
            vi: 'Rất khỏe, chúng tôi rất ( ) bạn.',
          },
        ],
        correctKey: 'A',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '我家有三口人，爸爸、妈妈和我。',
        passagePinyin: 'Wǒ jiā yǒu sān kǒu rén, bàba, māma hé wǒ.',
        passageVi: 'Nhà tôi có ba người: bố, mẹ và tôi.',
        questionZh: '说话人家里有：',
        questionPinyin: 'Shuōhuàrén jiā li yǒu:',
        questionVi: 'Trong nhà người nói có:',
        options: [
          { key: 'A', zh: '姐姐', pinyin: 'jiějie', vi: 'chị gái' },
          { key: 'B', zh: '三口人', pinyin: 'sān kǒu rén', vi: 'ba người' },
          { key: 'C', zh: '四口人', pinyin: 'sì kǒu rén', vi: 'bốn người' },
        ],
        correctKey: 'B',
      },
      {
        num: 20,
        passageZh: '她是法国人，我不是。',
        passagePinyin: 'Tā shì Fǎguó rén, wǒ bú shì.',
        passageVi: 'Cô ấy là người Pháp, còn tôi không phải.',
        questionZh: '“她”是：',
        questionPinyin: '“Tā” shì:',
        questionVi: '“Cô ấy” là:',
        options: [
          { key: 'A', zh: '法国人', pinyin: 'Fǎguó rén', vi: 'người Pháp' },
          { key: 'B', zh: '中国人', pinyin: 'Zhōngguó rén', vi: 'người Trung Quốc' },
          { key: 'C', zh: '泰国人', pinyin: 'Tàiguó rén', vi: 'người Thái Lan' },
        ],
        correctKey: 'A',
      },
    ],
  },
};
