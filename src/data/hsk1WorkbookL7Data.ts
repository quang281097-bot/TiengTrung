import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 7: 我晚上六点半下班 (Trang 039–047 · Audio 7-1, 7-2)
 * ============================================================================ */
export const HSK1_WB_L7_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 7,
  imageFolder: 'hsk1-wb-lesson7',
  titleZh: '我晚上六点半下班',
  titlePinyin: 'Wǒ wǎnshang liù diǎn bàn xiàbān',
  titleEn: "I'll finish work at 6:30 in the evening",
  titleVi: 'Tôi tan làm lúc 6 giờ rưỡi tối',
  pageRange: '039–047',

  /* ── Section A: 小语讲堂 (Trang 039–041) ── */
  classroomAudio: [
    {
      trackLabel: '7-1',
      src: '/audio/hsk1-wb/7-1.mp3',
      titleVi: 'Audio phòng thu gốc SBT Bài 7 · Phần 1: Ngữ âm (Trang 039–040)',
    },
  ],

  classroomBlocks: [
    {
      id: 'wb7-aspirated',
      badge: '1',
      titleZh: '送气声母和不送气声母辨析',
      titleEn: 'Distinction Between Aspirated and Unaspirated Initials',
      titleVi: 'Phân biệt thanh mẫu bật hơi và không bật hơi',
      descZh:
        '送气声母和不送气声母是汉语语音的一大特色，送气声母和不送气声母都是成对的，共六组：“b和p、d和t、g和k、j和q、zh和ch、z和c”。',
      descVi:
        'Thanh mẫu bật hơi và không bật hơi là một đặc trưng lớn của ngữ âm tiếng Trung. Chúng luôn đi thành từng cặp, gồm tất cả 6 cặp: “b và p, d và t, g và k, j và q, zh và ch, z và c”. Nghe ghi âm 7-1, phân biệt rồi đọc to 12 cặp âm tiết dưới đây:',
      tableHeaders: ['不送气 (Không bật hơi)', '送气 (Bật hơi)'],
      tableRows: [
        { col1Zh: 'gǔ', col2Text: 'kǔ', meaningVi: 'g / k (古 cổ – 苦 đắng)', speakText: '古，苦' },
        { col1Zh: 'diān', col2Text: 'tiān', meaningVi: 'd / t (颠 lắc – 天 trời)', speakText: '颠，天' },
        { col1Zh: 'dòng', col2Text: 'tòng', meaningVi: 'd / t (动 động – 痛 đau)', speakText: '动，痛' },
        { col1Zh: 'jiǔ', col2Text: 'qiǔ', meaningVi: 'j / q (九 chín – 糗 ngượng)', speakText: '九，糗' },
        { col1Zh: 'zēng', col2Text: 'cēng', meaningVi: 'z / c (增 tăng – 蹭 cọ, ké)', speakText: '增，蹭' },
        { col1Zh: 'zhǔn', col2Text: 'chǔn', meaningVi: 'zh / ch (准 chuẩn – 蠢 ngốc)', speakText: '准，蠢' },
        { col1Zh: 'zhí', col2Text: 'chí', meaningVi: 'zh / ch (直 thẳng – 迟 muộn)', speakText: '直，迟' },
        { col1Zh: 'zì', col2Text: 'cì', meaningVi: 'z / c (字 chữ – 次 lần)', speakText: '字，次' },
        { col1Zh: 'bái', col2Text: 'pái', meaningVi: 'b / p (白 trắng – 排 xếp hàng)', speakText: '白，排' },
        { col1Zh: 'bēn', col2Text: 'pēn', meaningVi: 'b / p (奔 chạy – 喷 phun)', speakText: '奔，喷' },
        { col1Zh: 'jǔ', col2Text: 'qǔ', meaningVi: 'j / q (举 giơ – 取 lấy)', speakText: '举，取' },
        { col1Zh: 'guā', col2Text: 'kuā', meaningVi: 'g / k (瓜 dưa – 夸 khen)', speakText: '瓜，夸' },
      ],
    },
    {
      id: 'wb7-nasals',
      badge: '2',
      titleZh: '前鼻音韵母和后鼻音韵母辨析',
      titleEn: 'Distinction Between Front Nasal and Back Nasal Finals',
      titleVi: 'Phân biệt vận mẫu âm mũi trước (-n) và âm mũi sau (-ng)',
      descZh:
        '汉语中前鼻音韵母是指以“-n”结尾的韵母，后鼻音韵母是指以“-ng”结尾的韵母。',
      descVi:
        'Trong tiếng Trung, vận mẫu âm mũi trước là các vận mẫu kết thúc bằng “-n”, còn vận mẫu âm mũi sau là các vận mẫu kết thúc bằng “-ng”. Nghe ghi âm 7-1, phân biệt rồi đọc to 16 cặp âm tiết dưới đây:',
      tableHeaders: ['前鼻音 -n (Âm mũi trước)', '后鼻音 -ng (Âm mũi sau)'],
      tableRows: [
        { col1Zh: 'pén', col2Text: 'péng', meaningVi: '-en / -eng (盆 chậu – 朋 bạn)', speakText: '盆，朋' },
        { col1Zh: 'rǎn', col2Text: 'rǎng', meaningVi: '-an / -ang (染 nhuộm – 嚷 la hét)', speakText: '染，嚷' },
        { col1Zh: 'nián', col2Text: 'niáng', meaningVi: '-ian / -iang (年 năm – 娘 mẹ, cô)', speakText: '年，娘' },
        { col1Zh: 'jiàn', col2Text: 'jiàng', meaningVi: '-ian / -iang (见 gặp – 酱 nước sốt)', speakText: '见，酱' },
        { col1Zh: 'gǎn', col2Text: 'gǎng', meaningVi: '-an / -ang (敢 dám – 港 cảng)', speakText: '敢，港' },
        { col1Zh: 'mén', col2Text: 'méng', meaningVi: '-en / -eng (门 cửa – 萌 nảy mầm)', speakText: '门，萌' },
        { col1Zh: 'sēn', col2Text: 'sēng', meaningVi: '-en / -eng (森 rừng rậm – 僧 nhà sư)', speakText: '森，僧' },
        { col1Zh: 'zàn', col2Text: 'zàng', meaningVi: '-an / -ang (赞 khen – 藏 Tây Tạng)', speakText: '赞，藏' },
        { col1Zh: 'shěn', col2Text: 'shěng', meaningVi: '-en / -eng (审 xét duyệt – 省 tỉnh)', speakText: '审，省' },
        { col1Zh: 'huán', col2Text: 'huáng', meaningVi: '-uan / -uang (还 trả lại – 黄 vàng)', speakText: '还，黄' },
        { col1Zh: 'fàn', col2Text: 'fàng', meaningVi: '-an / -ang (饭 cơm – 放 đặt, để)', speakText: '饭，放' },
        { col1Zh: 'chēn', col2Text: 'chēng', meaningVi: '-en / -eng (嗔 giận dỗi – 撑 chống đỡ)', speakText: '嗔，撑' },
        { col1Zh: 'lín', col2Text: 'líng', meaningVi: '-in / -ing (林 rừng – 零 số 0)', speakText: '林，零' },
        { col1Zh: 'xiǎn', col2Text: 'xiǎng', meaningVi: '-ian / -iang (显 hiện rõ – 想 nghĩ, muốn)', speakText: '显，想' },
        { col1Zh: 'bìn', col2Text: 'bìng', meaningVi: '-in / -ing (鬓 tóc mai – 病 bệnh)', speakText: '鬓，病' },
        { col1Zh: 'qīn', col2Text: 'qīng', meaningVi: '-in / -ing (亲 thân thiết – 轻 nhẹ)', speakText: '亲，轻' },
      ],
    },
    {
      id: 'wb7-hanzi-intro',
      badge: '汉字',
      titleZh: '汉字简介',
      titleEn: 'Introduction to Chinese Characters',
      titleVi: 'Giới thiệu chung về chữ Hán',
      descZh:
        '汉字发祥于古老的中国，是世界上最古老的文字之一，也是世界上唯一一个从古代演变至今、从未间断使用的文字。\n汉字是记录汉语的符号。历史上，汉字经历了甲骨文、金文、篆书、隶书、楷书、草书、行书等形式，这些形式至今仍在书法艺术中被使用。其中，楷书是汉字的标准字体。\n汉字以象形字为基础，以形声字为主体，现代汉字中形声字比例高达90%左右，为人们学习汉字提供了便利。\n汉字是形、音、义一体的文字形式。一般情况下，根据文字形式，就可推知其意义和读音。例如：“材”，“才”提示该字的读音，“木”（木字旁）是偏旁，表明与树木相关；“花”，“化”提示该字的读音，“艹”（草字头）是偏旁，表明与花草植物相关。\n随着数字时代的到来，借助汉语拼音来识读汉字的途径和方式更加丰富，进一步方便了学习者掌握汉字，提升汉语阅读水平。',
      descVi:
        'Chữ Hán bắt nguồn từ Trung Quốc cổ đại, là một trong những hệ thống chữ viết cổ xưa nhất thế giới, đồng thời là hệ chữ duy nhất trên thế giới phát triển liên tục từ thời cổ đại đến ngày nay mà chưa từng bị gián đoạn.\nChữ Hán là ký hiệu ghi lại tiếng Hán. Trong lịch sử, chữ Hán đã trải qua các thể chữ như Giáp cốt văn, Kim văn, Triện thư, Lệ thư, Khải thư, Thảo thư và Hành thư — các thể chữ này ngày nay vẫn được dùng trong nghệ thuật thư pháp. Trong đó, Khải thư là kiểu chữ tiêu chuẩn của chữ Hán.\nChữ Hán lấy chữ tượng hình làm nền tảng và chữ hình thanh làm chủ thể; trong chữ Hán hiện đại, chữ hình thanh chiếm tới khoảng 90%, giúp việc học chữ Hán trở nên thuận lợi hơn.\nChữ Hán kết hợp hài hòa cả hình dáng, âm đọc và ý nghĩa. Thông thường dựa vào cấu tạo chữ có thể suy ra nghĩa và cách đọc. Ví dụ: chữ “材” (cái – gỗ, vật liệu) có thành phần “才” gợi ý âm đọc và bộ “木” (mùzìpáng – bộ Mộc) biểu thị ý nghĩa liên quan đến cây gỗ; chữ “花” (huā – hoa) có thành phần “化” gợi ý âm đọc và bộ “艹” (cǎozìtóu – bộ Thảo) biểu thị ý nghĩa liên quan đến hoa cỏ thực vật.\nCùng với thời đại kỹ thuật số, các cách nhận biết và đọc chữ Hán thông qua phiên âm Pinyin ngày càng phong phú, giúp người học nắm vững chữ Hán và nâng cao trình độ đọc hiểu thuận tiện hơn.',
      tableHeaders: ['例字 (Chữ hình thanh ví dụ)', '结构解析 (Phân tích bộ thủ & âm đọc)'],
      tableRows: [
        {
          col1Zh: '材 (cái)',
          col2Text: '木（木字旁 mùzìpáng · 树木）+ 才（提示读音）',
          meaningVi: 'gỗ, vật liệu — bộ Mộc (木) chỉ nghĩa cây gỗ, “才” gợi ý cách đọc',
          speakText: '材',
        },
        {
          col1Zh: '花 (huā)',
          col2Text: '艹（草字头 cǎozìtóu · 花草植物）+ 化（提示读音）',
          meaningVi: 'bông hoa — bộ Thảo (艹) chỉ nghĩa hoa cỏ thực vật, “化” gợi ý cách đọc',
          speakText: '花',
        },
      ],
      drillTitleZh: '汉字七种历史字体',
      drillTitleVi: '7 thể chữ trong lịch sử phát triển chữ Hán (bấm để nghe):',
      drills: [
        { display: '甲骨文', pinyin: 'jiǎgǔwén', meaningVi: 'Giáp cốt văn', speakText: '甲骨文' },
        { display: '金文', pinyin: 'jīnwén', meaningVi: 'Kim văn', speakText: '金文' },
        { display: '篆书', pinyin: 'zhuànshū', meaningVi: 'Triện thư', speakText: '篆书' },
        { display: '隶书', pinyin: 'lìshū', meaningVi: 'Lệ thư', speakText: '隶书' },
        { display: '楷书', pinyin: 'kǎishū', meaningVi: 'Khải thư (chữ tiêu chuẩn)', speakText: '楷书' },
        { display: '草书', pinyin: 'cǎoshū', meaningVi: 'Thảo thư', speakText: '草书' },
        { display: '行书', pinyin: 'xíngshū', meaningVi: 'Hành thư', speakText: '行书' },
      ],
    },
  ],

  /* ── Section B: 模拟测练 (Trang 042–047 · 20 câu chuẩn HSK 1) ── */
  listeningAudio: {
    trackLabel: '7-2',
    src: '/audio/hsk1-wb/7-2.mp3',
    titleVi: 'Audio phòng thu gốc SBT Bài 7 · Đề thi mô phỏng HSK 1 (Câu 1–10 · Trang 042–044)',
  },

  listening: {
    /* 第一部分 (Câu 1–3 · Trang 042) */
    part1: [
      {
        num: 1,
        transcriptZh: '晚上八点',
        transcriptPinyin: 'Wǎnshang bā diǎn',
        transcriptVi: '8 giờ tối',
        options: [
          {
            key: 'A',
            crop: { page: 42, x: 19.0, y: 56.9, w: 21.8, h: 9.0, alt: 'Đồng hồ báo thức chỉ 2 giờ 25' },
          },
          {
            key: 'B',
            crop: { page: 42, x: 43.8, y: 56.9, w: 21.8, h: 9.0, alt: 'Đồng hồ treo tường xanh chỉ 8 giờ 10' },
          },
          {
            key: 'C',
            crop: { page: 42, x: 68.7, y: 56.9, w: 21.8, h: 9.0, alt: 'Đồng hồ báo thức chỉ đúng 8 giờ (八点)' },
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        transcriptZh: '下午上课',
        transcriptPinyin: 'Xiàwǔ shàngkè',
        transcriptVi: 'Buổi chiều lên lớp (đi học)',
        options: [
          {
            key: 'A',
            crop: { page: 42, x: 19.0, y: 70.0, w: 21.8, h: 9.0, alt: 'Học sinh giơ tay phát biểu trong lớp (上课)' },
          },
          {
            key: 'B',
            crop: { page: 42, x: 43.8, y: 70.0, w: 21.8, h: 9.0, alt: 'Đá bóng trên sân cỏ (踢足球)' },
          },
          {
            key: 'C',
            crop: { page: 42, x: 68.7, y: 70.0, w: 21.8, h: 9.0, alt: 'Làm việc tại bàn làm việc (工作)' },
          },
        ],
        correctKey: 'A',
      },
      {
        num: 3,
        transcriptZh: '买菜',
        transcriptPinyin: 'Mǎi cài',
        transcriptVi: 'Mua rau (đi chợ)',
        options: [
          {
            key: 'A',
            crop: { page: 42, x: 19.0, y: 83.2, w: 21.8, h: 9.0, alt: 'Hát và đánh đàn guitar (唱歌)' },
          },
          {
            key: 'B',
            crop: { page: 42, x: 43.8, y: 83.2, w: 21.8, h: 9.0, alt: 'Em bé vẽ tranh (画画儿)' },
          },
          {
            key: 'C',
            crop: { page: 42, x: 68.7, y: 83.2, w: 21.8, h: 9.0, alt: 'Người phụ nữ chọn mua rau củ ở chợ (买菜)' },
          },
        ],
        correctKey: 'C',
      },
    ],

    /* 第二部分 (Câu 4–5 · Trang 043) */
    part2: [
      {
        num: 4,
        promptZh: '你们中午几点下课？',
        promptPinyin: 'Nǐmen zhōngwǔ jǐ diǎn xiàkè?',
        promptVi: 'Buổi trưa mấy giờ các bạn tan học?',
        options: [
          { key: 'A', zh: '10:00', pinyin: 'shí diǎn', vi: '10 giờ' },
          { key: 'B', zh: '12:00', pinyin: 'shí’èr diǎn', vi: '12 giờ (trưa)' },
          { key: 'C', zh: '12号', pinyin: 'shí’èr hào', vi: 'ngày 12' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        promptZh: '现在几点？',
        promptPinyin: 'Xiànzài jǐ diǎn?',
        promptVi: 'Bây giờ là mấy giờ?',
        options: [
          { key: 'A', zh: '8月', pinyin: 'bā yuè', vi: 'tháng 8' },
          { key: 'B', zh: '三分钟', pinyin: 'sān fēnzhōng', vi: 'ba phút' },
          { key: 'C', zh: '7:10', pinyin: 'qī diǎn shí fēn', vi: '7 giờ 10 phút' },
        ],
        correctKey: 'C',
      },
    ],

    /* 第三部分 (Câu 6–8 · Trang 043–044) */
    part3Pictures: [
      {
        key: 'A',
        crop: { page: 43, x: 22.0, y: 63.4, w: 22.0, h: 9.2, alt: 'Bắt tay chào hỏi (ví dụ)' },
        captionVi: 'Bắt tay chào hỏi (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 43, x: 63.0, y: 63.4, w: 21.8, h: 9.2, alt: 'Đồng hồ báo thức chỉ 7 giờ 15' },
        captionVi: 'Đồng hồ chỉ 7 giờ 15',
      },
      {
        key: 'C',
        crop: { page: 43, x: 22.0, y: 75.5, w: 21.8, h: 9.2, alt: 'Xửng bánh bao (包子)' },
        captionVi: 'Bánh bao hấp',
      },
      {
        key: 'D',
        crop: { page: 43, x: 63.0, y: 75.5, w: 21.8, h: 9.2, alt: 'Xe taxi màu vàng (出租车)' },
        captionVi: 'Xe taxi',
      },
    ],
    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '我想吃西安饭店的包子，你去买吧。',
            pinyin: 'Wǒ xiǎng chī Xī’ān Fàndiàn de bāozi, nǐ qù mǎi ba.',
            vi: 'Tôi muốn ăn bánh bao của Nhà hàng Tây An, bạn đi mua nhé.',
          },
          {
            speaker: '女',
            zh: '好，我下班去买。',
            pinyin: 'Hǎo, wǒ xiàbān qù mǎi.',
            vi: 'Được, tan làm tôi sẽ đi mua.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '你怎么去超市？',
            pinyin: 'Nǐ zěnme qù chāoshì?',
            vi: 'Bạn đi siêu thị bằng cách nào?',
          },
          {
            speaker: '男',
            zh: '我坐出租车去。',
            pinyin: 'Wǒ zuò chūzūchē qù.',
            vi: 'Tôi đi bằng xe taxi.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '我们星期日早上7点15见吧。',
            pinyin: 'Wǒmen Xīngqīrì zǎoshang qī diǎn shíwǔ jiàn ba.',
            vi: 'Chúng ta gặp nhau lúc 7 giờ 15 sáng Chủ nhật nhé.',
          },
          {
            speaker: '女',
            zh: '好的。',
            pinyin: 'Hǎo de.',
            vi: 'Được thôi.',
          },
        ],
        correctKey: 'B',
      },
    ],

    /* 第四部分 (Câu 9–10 · Trang 044) */
    part4: [
      {
        num: 9,
        promptZh: '我晚上还上课呢，不能去看电影。',
        promptPinyin: 'Wǒ wǎnshang hái shàngkè ne, bù néng qù kàn diànyǐng.',
        promptVi: 'Buổi tối tôi vẫn còn lên lớp, không thể đi xem phim được.',
        questionZh: '说话人晚上做什么？',
        questionPinyin: 'Shuōhuàrén wǎnshang zuò shénme?',
        questionVi: 'Buổi tối người nói làm gì?',
        options: [
          { key: 'A', zh: '上课', pinyin: 'shàngkè', vi: 'lên lớp, đi học' },
          { key: 'B', zh: '上班', pinyin: 'shàngbān', vi: 'đi làm' },
          { key: 'C', zh: '看电影', pinyin: 'kàn diànyǐng', vi: 'xem phim' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        promptZh: '我现在去超市买些牛奶。',
        promptPinyin: 'Wǒ xiànzài qù chāoshì mǎi xiē niúnǎi.',
        promptVi: 'Bây giờ tôi đi siêu thị mua một ít sữa bò.',
        questionZh: '说话人现在去哪儿？',
        questionPinyin: 'Shuōhuàrén xiànzài qù nǎr?',
        questionVi: 'Bây giờ người nói đi đâu?',
        options: [
          { key: 'A', zh: '饭店', pinyin: 'fàndiàn', vi: 'nhà hàng' },
          { key: 'B', zh: '菜店', pinyin: 'càidiàn', vi: 'cửa hàng rau' },
          { key: 'C', zh: '超市', pinyin: 'chāoshì', vi: 'siêu thị' },
        ],
        correctKey: 'C',
      },
    ],
  },

  /* ── 二、阅读 Reading (Trang 045–047 · Câu 11–20) ── */
  reading: {
    /* 第一部分 (Câu 11–13 · Trang 045) */
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 45, x: 26.5, y: 22.8, w: 14.5, h: 9.0, alt: 'Đọc sách (ví dụ)' },
        captionVi: 'Đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 45, x: 62.6, y: 22.6, w: 21.8, h: 9.0, alt: 'Mua sắm trong siêu thị (超市)' },
        captionVi: 'Đi siêu thị mua đồ',
      },
      {
        key: 'C',
        crop: { page: 45, x: 21.8, y: 34.6, w: 21.8, h: 9.0, alt: 'Đồng hồ báo thức chỉ 7 giờ đúng' },
        captionVi: 'Đồng hồ chỉ 7:00',
      },
      {
        key: 'D',
        crop: { page: 45, x: 62.6, y: 34.6, w: 21.8, h: 9.0, alt: 'Giờ học trên lớp (上课)' },
        captionVi: 'Đang lên lớp',
      },
    ],
    part1: [
      {
        num: 11,
        sentenceZh: '我在上课呢。',
        sentencePinyin: 'Wǒ zài shàngkè ne.',
        sentenceVi: 'Tôi đang lên lớp.',
        correctKey: 'D',
      },
      {
        num: 12,
        sentenceZh: '我下午有事，晚上 7:00 见吧。',
        sentencePinyin: 'Wǒ xiàwǔ yǒu shì, wǎnshang qī diǎn jiàn ba.',
        sentenceVi: 'Buổi chiều tôi có việc, 7 giờ tối gặp nhau nhé.',
        correctKey: 'C',
      },
      {
        num: 13,
        sentenceZh: '今天不上班，我去超市买东西。',
        sentencePinyin: 'Jīntiān bú shàngbān, wǒ qù chāoshì mǎi dōngxi.',
        sentenceVi: 'Hôm nay không đi làm, tôi đi siêu thị mua đồ.',
        correctKey: 'B',
      },
    ],

    /* 第二部分 (Câu 14–16 · Trang 046) */
    part2Options: [
      { key: 'A', zh: '早上七点半。', pinyin: 'Zǎoshang qī diǎn bàn.', vi: '7 giờ rưỡi sáng.' },
      { key: 'B', zh: '对不起，我有课。', pinyin: 'Duìbuqǐ, wǒ yǒu kè.', vi: 'Xin lỗi, tôi có tiết học.' },
      { key: 'C', zh: '电影院。', pinyin: 'Diànyǐngyuàn.', vi: 'Rạp chiếu phim.' },
      { key: 'D', zh: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', vi: 'Vâng, cảm ơn!' },
    ],
    part2: [
      {
        num: 14,
        zh: '我们在哪儿见？',
        pinyin: 'Wǒmen zài nǎr jiàn?',
        vi: 'Chúng ta gặp nhau ở đâu?',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '现在几点？',
        pinyin: 'Xiànzài jǐ diǎn?',
        vi: 'Bây giờ là mấy giờ?',
        correctKey: 'A',
      },
      {
        num: 16,
        zh: '我们下午去超市吧。',
        pinyin: 'Wǒmen xiàwǔ qù chāoshì ba.',
        vi: 'Chiều nay chúng ta đi siêu thị nhé.',
        correctKey: 'B',
      },
    ],

    /* 第三部分 (Câu 17–18 · Trang 046–047) */
    part3Options: [
      { key: 'A', zh: '医院', pinyin: 'yīyuàn', vi: 'bệnh viện' },
      { key: 'B', zh: '中午', pinyin: 'zhōngwǔ', vi: 'buổi trưa' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],
    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '我们（　　）12:00 下课。',
            pinyin: 'Wǒmen (　　) shí’èr diǎn xiàkè.',
            vi: 'Chúng tôi tan học lúc 12 giờ (　　).',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '你现在在哪儿？',
            pinyin: 'Nǐ xiànzài zài nǎr?',
            vi: 'Bây giờ bạn đang ở đâu?',
          },
          {
            speaker: '女',
            zh: '我在（　　）呢。',
            pinyin: 'Wǒ zài (　　) ne.',
            vi: 'Tôi đang ở (　　).',
          },
        ],
        correctKey: 'A',
      },
    ],

    /* 第四部分 (Câu 19–20 · Trang 047) */
    part4: [
      {
        num: 19,
        passageZh: '我今天早上八点半上课，十点十分下课。',
        passagePinyin: 'Wǒ jīntiān zǎoshang bā diǎn bàn shàngkè, shí diǎn shí fēn xiàkè.',
        passageVi: 'Sáng nay tôi vào lớp lúc 8 giờ rưỡi, tan học lúc 10 giờ 10 phút.',
        questionZh: '说话人今天几点下课？',
        questionPinyin: 'Shuōhuàrén jīntiān jǐ diǎn xiàkè?',
        questionVi: 'Hôm nay người nói tan học lúc mấy giờ?',
        options: [
          { key: 'A', zh: '8:30', pinyin: 'bā diǎn bàn', vi: '8 giờ 30' },
          { key: 'B', zh: '10:10', pinyin: 'shí diǎn shí fēn', vi: '10 giờ 10' },
          { key: 'C', zh: '10:20', pinyin: 'shí diǎn èrshí fēn', vi: '10 giờ 20' },
        ],
        correctKey: 'B',
      },
      {
        num: 20,
        passageZh: '妈妈今天休息，下午想去菜店买些菜。',
        passagePinyin: 'Māma jīntiān xiūxi, xiàwǔ xiǎng qù càidiàn mǎi xiē cài.',
        passageVi: 'Hôm nay mẹ được nghỉ, buổi chiều muốn đến cửa hàng rau mua một ít rau.',
        questionZh: '妈妈下午想去菜店买：',
        questionPinyin: 'Māma xiàwǔ xiǎng qù càidiàn mǎi:',
        questionVi: 'Buổi chiều mẹ muốn đến cửa hàng rau mua:',
        options: [
          { key: 'A', zh: '菜', pinyin: 'cài', vi: 'rau' },
          { key: 'B', zh: '饺子', pinyin: 'jiǎozi', vi: 'sủi cảo' },
          { key: 'C', zh: '牛奶', pinyin: 'niúnǎi', vi: 'sữa bò' },
        ],
        correctKey: 'A',
      },
    ],
  },
};
