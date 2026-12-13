import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

export const HSK1_WB_L9_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 9,
  imageFolder: 'hsk1-wb-lesson9',
  titleZh: '我明天上午在学校学习',
  titlePinyin: 'Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí',
  titleEn: "I'll be studying at school tomorrow morning",
  titleVi: 'Sáng mai tôi học ở trường',
  pageRange: '057–065',

  classroomAudio: [
    {
      trackLabel: '9-1',
      src: '/audio/hsk1-wb/9-1.mp3',
      titleVi: 'Audio 9-1 · Ngữ âm (Đánh dấu thanh điệu & Phân biệt thanh điệu)',
    },
  ],

  classroomBlocks: [
    {
      id: 'l9-pron-1',
      badge: '1',
      titleZh: '声调标写',
      titleEn: 'Tone Marking',
      titleVi: 'Đánh dấu thanh điệu',
      descZh: '听录音，给音节标声调，并大声朗读。',
      descVi: 'Nghe ghi âm (Audio 9-1), đánh dấu thanh điệu cho từng âm tiết rồi đọc to.',
      tableHeaders: ['Âm tiết chưa có dấu', 'Đáp án thanh điệu đúng'],
      tableRows: [
        {
          col1Zh: '(1) hao',
          col2Text: 'hǎo（好）',
          meaningVi: 'Thanh 3 · Tốt / khỏe',
          speakText: '好',
        },
        {
          col1Zh: '(2) xie',
          col2Text: 'xiè（谢）',
          meaningVi: 'Thanh 4 · Cảm ơn',
          speakText: '谢',
        },
        {
          col1Zh: '(3) nin',
          col2Text: 'nín（您）',
          meaningVi: 'Thanh 2 · Ngài / ông / bà (kính ngữ)',
          speakText: '您',
        },
        {
          col1Zh: '(4) zhong',
          col2Text: 'zhōng（中）',
          meaningVi: 'Thanh 1 · Giữa / Trung',
          speakText: '中',
        },
        {
          col1Zh: '(5) tongxue',
          col2Text: 'tóngxué（同学）',
          meaningVi: 'Thanh 2 + Thanh 2 · Bạn học',
          speakText: '同学',
        },
        {
          col1Zh: '(6) dajia',
          col2Text: 'dàjiā（大家）',
          meaningVi: 'Thanh 4 + Thanh 1 · Mọi người',
          speakText: '大家',
        },
        {
          col1Zh: '(7) zaijian',
          col2Text: 'zàijiàn（再见）',
          meaningVi: 'Thanh 4 + Thanh 4 · Tạm biệt',
          speakText: '再见',
        },
        {
          col1Zh: '(8) renshi',
          col2Text: 'rènshi（认识）',
          meaningVi: 'Thanh 4 + Thanh nhẹ · Quen biết',
          speakText: '认识',
        },
      ],
      drillTitleZh: '大声朗读',
      drillTitleVi: 'Bấm nghe và đọc to theo đúng thanh điệu',
      drills: [
        { display: 'hǎo', pinyin: '好', meaningVi: 'tốt', speakText: '好' },
        { display: 'xiè', pinyin: '谢', meaningVi: 'cảm ơn', speakText: '谢' },
        { display: 'nín', pinyin: '您', meaningVi: 'ngài', speakText: '您' },
        { display: 'zhōng', pinyin: '中', meaningVi: 'giữa / Trung', speakText: '中' },
        { display: 'tóngxué', pinyin: '同学', meaningVi: 'bạn học', speakText: '同学' },
        { display: 'dàjiā', pinyin: '大家', meaningVi: 'mọi người', speakText: '大家' },
        { display: 'zàijiàn', pinyin: '再见', meaningVi: 'tạm biệt', speakText: '再见' },
        { display: 'rènshi', pinyin: '认识', meaningVi: 'quen biết', speakText: '认识' },
      ],
    },
    {
      id: 'l9-pron-2',
      badge: '2',
      titleZh: '声调辨析',
      titleEn: 'Tone Distinction',
      titleVi: 'Phân biệt thanh điệu',
      descZh: '听录音，选出每组音节里声调不同的一个。',
      descVi:
        'Nghe ghi âm (Audio 9-1), chọn âm tiết có thanh điệu KHÁC với hai âm còn lại trong mỗi nhóm.',
      tableHeaders: ['Nhóm âm tiết (A · B · C)', 'Đáp án đúng (khác thanh điệu)'],
      tableRows: [
        {
          col1Zh: '(1) A qián · B xiǎo · C nián',
          col2Text: 'B xiǎo（小 · thanh 3）',
          meaningVi: 'A qián (钱) & C nián (年) đều là thanh 2',
          speakText: '钱，小，年',
        },
        {
          col1Zh: '(2) A chàng · B shū · C zhōng',
          col2Text: 'A chàng（唱 · thanh 4）',
          meaningVi: 'B shū (书) & C zhōng (中) đều là thanh 1',
          speakText: '唱，书，中',
        },
        {
          col1Zh: '(3) A gǒu · B běn · C xué',
          col2Text: 'C xué（学 · thanh 2）',
          meaningVi: 'A gǒu (狗) & B běn (本) đều là thanh 3',
          speakText: '狗，本，学',
        },
        {
          col1Zh: '(4) A biān · B gē · C dì',
          col2Text: 'C dì（第 · thanh 4）',
          meaningVi: 'A biān (边) & B gē (歌) đều là thanh 1',
          speakText: '边，歌，第',
        },
      ],
      drillTitleZh: '声调跟读',
      drillTitleVi: 'Nghe và đọc lại từng âm tiết để phân biệt rõ thanh điệu',
      drills: [
        { display: 'qián', pinyin: '钱', meaningVi: 'tiền (thanh 2)', speakText: '钱' },
        { display: 'xiǎo', pinyin: '小', meaningVi: 'nhỏ (thanh 3)', speakText: '小' },
        { display: 'nián', pinyin: '年', meaningVi: 'năm (thanh 2)', speakText: '年' },
        { display: 'chàng', pinyin: '唱', meaningVi: 'hát (thanh 4)', speakText: '唱' },
        { display: 'shū', pinyin: '书', meaningVi: 'sách (thanh 1)', speakText: '书' },
        { display: 'zhōng', pinyin: '中', meaningVi: 'giữa (thanh 1)', speakText: '中' },
        { display: 'gǒu', pinyin: '狗', meaningVi: 'chó (thanh 3)', speakText: '狗' },
        { display: 'běn', pinyin: '本', meaningVi: 'quyển (thanh 3)', speakText: '本' },
        { display: 'xué', pinyin: '学', meaningVi: 'học (thanh 2)', speakText: '学' },
        { display: 'biān', pinyin: '边', meaningVi: 'bên (thanh 1)', speakText: '边' },
        { display: 'gē', pinyin: '歌', meaningVi: 'bài hát (thanh 1)', speakText: '歌' },
        { display: 'dì', pinyin: '第', meaningVi: 'thứ (thanh 4)', speakText: '第' },
      ],
    },
    {
      id: 'l9-hanzi-1',
      badge: '汉字 1–2',
      titleZh: '学练笔画与笔顺',
      titleEn: 'Stroke & Stroke Order Practice (II)',
      titleVi: 'Tập viết nét & bút thuận (Trang 058)',
      descZh:
        '学练笔画“撇（丿）、捺（㇏）、点（丶）、提（㇀）”，掌握笔顺规则“先撇后捺”（例字：人）与“从上到下”（例字：文）。',
      descVi:
        'Tập viết 4 nét cơ bản: phẩy (撇), mác (捺), chấm (点), hất (提); nắm 2 quy tắc bút thuận: “Phẩy trước mác sau” (先撇后捺, chữ mẫu: 人) và “Từ trên xuống dưới” (从上到下, chữ mẫu: 文).',
      tableHeaders: ['Nét / Quy tắc bút thuận', 'Hướng viết & Chữ mẫu'],
      tableRows: [
        {
          col1Zh: '丿 · 撇 (piě)',
          col2Text: 'Từ trên phải kéo xuống dưới trái (↙)',
          meaningVi: 'Nét phẩy',
          speakText: '撇',
        },
        {
          col1Zh: '㇏ · 捺 (nà)',
          col2Text: 'Từ trên trái kéo xuống dưới phải (↘)',
          meaningVi: 'Nét mác',
          speakText: '捺',
        },
        {
          col1Zh: '丶 · 点 (diǎn)',
          col2Text: 'Chấm nhẹ từ trên xuống dưới phải (↘)',
          meaningVi: 'Nét chấm',
          speakText: '点',
        },
        {
          col1Zh: '㇀ · 提 (tí)',
          col2Text: 'Từ dưới trái hất nhanh lên trên phải (↗)',
          meaningVi: 'Nét hất',
          speakText: '提',
        },
        {
          col1Zh: '先撇后捺',
          col2Text: 'Phẩy trước, mác sau · Ví dụ: 人 (rén)',
          meaningVi: 'Left-falling stroke preceding right-falling stroke',
          speakText: '先撇后捺，人',
        },
        {
          col1Zh: '从上到下',
          col2Text: 'Từ trên xuống dưới · Ví dụ: 文 (wén)',
          meaningVi: 'From top to bottom',
          speakText: '从上到下，文',
        },
      ],
      drillTitleZh: '笔顺例字',
      drillTitleVi: 'Chữ mẫu luyện quy tắc bút thuận',
      drills: [
        { display: '人', pinyin: 'rén', meaningVi: 'người (先撇后捺)', speakText: '人' },
        { display: '文', pinyin: 'wén', meaningVi: 'văn / chữ viết (从上到下)', speakText: '文' },
      ],
    },
    {
      id: 'l9-hanzi-3',
      badge: '汉字 3',
      titleZh: '抄写字词',
      titleEn: 'Character and Word Writing',
      titleVi: 'Chép chữ và từ (Trang 059)',
      descZh: '按正确笔顺抄写汉字“个、今、认、打”及词语“那个、今天、认识、打电话”。',
      descVi:
        'Chép theo đúng thứ tự nét 4 chữ Hán “个、今、认、打” cùng các từ ghép “那个、今天、认识、打电话”.',
      tableHeaders: ['Chữ đơn', 'Từ ghép luyện viết'],
      tableRows: [
        {
          col1Zh: '个 (gè)',
          col2Text: '那个 (nàge)',
          meaningVi: 'cái kia',
          speakText: '个，那个',
        },
        {
          col1Zh: '今 (jīn)',
          col2Text: '今天 (jīntiān)',
          meaningVi: 'hôm nay',
          speakText: '今，今天',
        },
        {
          col1Zh: '认 (rèn)',
          col2Text: '认识 (rènshi)',
          meaningVi: 'quen biết',
          speakText: '认，认识',
        },
        {
          col1Zh: '打 (dǎ)',
          col2Text: '打电话 (dǎ diànhuà)',
          meaningVi: 'gọi điện thoại',
          speakText: '打，打电话',
        },
      ],
      drillTitleZh: '字词朗读',
      drillTitleVi: 'Nghe và đọc lại các chữ và từ luyện viết',
      drills: [
        { display: '个', pinyin: 'gè', meaningVi: 'cái / chiếc', speakText: '个' },
        { display: '那个', pinyin: 'nàge', meaningVi: 'cái kia', speakText: '那个' },
        { display: '今', pinyin: 'jīn', meaningVi: 'nay', speakText: '今' },
        { display: '今天', pinyin: 'jīntiān', meaningVi: 'hôm nay', speakText: '今天' },
        { display: '认', pinyin: 'rèn', meaningVi: 'nhận biết', speakText: '认' },
        { display: '认识', pinyin: 'rènshi', meaningVi: 'quen biết', speakText: '认识' },
        { display: '打', pinyin: 'dǎ', meaningVi: 'đánh / gọi', speakText: '打' },
        { display: '打电话', pinyin: 'dǎ diànhuà', meaningVi: 'gọi điện thoại', speakText: '打电话' },
      ],
    },
  ],

  listeningAudio: {
    trackLabel: '9-2',
    src: '/audio/hsk1-wb/9-2.mp3',
    titleVi: 'Audio 9-2 · Mô phỏng HSK 1 — Nghe hiểu (Câu 1–10)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '看电视',
        transcriptPinyin: 'kàn diànshì',
        transcriptVi: 'Xem tivi',
        options: [
          {
            key: 'A',
            crop: {
              page: 60,
              x: 19.3,
              y: 57.1,
              w: 22.0,
              h: 9.0,
              alt: 'Mọi người đá bóng trên sân cỏ',
            },
          },
          {
            key: 'B',
            crop: {
              page: 60,
              x: 43.9,
              y: 57.1,
              w: 22.0,
              h: 9.0,
              alt: 'Mọi người ngồi xem tivi trong phòng khách',
            },
          },
          {
            key: 'C',
            crop: {
              page: 60,
              x: 68.7,
              y: 57.1,
              w: 22.0,
              h: 9.0,
              alt: 'Khán giả xem phim trong rạp chiếu phim',
            },
          },
        ],
        correctKey: 'B',
      },
      {
        num: 2,
        transcriptZh: '一本中文书',
        transcriptPinyin: 'yì běn Zhōngwén shū',
        transcriptVi: 'Một quyển sách tiếng Trung',
        options: [
          {
            key: 'A',
            crop: {
              page: 60,
              x: 19.3,
              y: 70.1,
              w: 22.0,
              h: 9.0,
              alt: 'Chồng sách đặt chồng lên nhau',
            },
          },
          {
            key: 'B',
            crop: {
              page: 60,
              x: 43.9,
              y: 70.1,
              w: 22.0,
              h: 9.0,
              alt: 'Chiếc điện thoại bàn',
            },
          },
          {
            key: 'C',
            crop: {
              page: 60,
              x: 68.7,
              y: 70.1,
              w: 22.0,
              h: 9.0,
              alt: 'Một quyển sách đang mở',
            },
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        transcriptZh: '在家读书',
        transcriptPinyin: 'zài jiā dúshū',
        transcriptVi: 'Đọc sách ở nhà',
        options: [
          {
            key: 'A',
            crop: {
              page: 60,
              x: 19.3,
              y: 83.1,
              w: 22.0,
              h: 9.0,
              alt: 'Cô gái đang ngồi đọc sách ở nhà',
            },
          },
          {
            key: 'B',
            crop: {
              page: 60,
              x: 43.9,
              y: 83.1,
              w: 22.0,
              h: 9.0,
              alt: 'Người đàn ông đang nghe điện thoại',
            },
          },
          {
            key: 'C',
            crop: {
              page: 60,
              x: 68.7,
              y: 83.1,
              w: 22.0,
              h: 9.0,
              alt: 'Cô gái cầm micro đang hát',
            },
          },
        ],
        correctKey: 'A',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '那是谁的手机？',
        promptPinyin: 'Nà shì shéi de shǒujī?',
        promptVi: 'Kia là điện thoại của ai?',
        options: [
          { key: 'A', zh: '书', pinyin: 'shū', vi: 'Sách' },
          { key: 'B', zh: '我的', pinyin: 'wǒ de', vi: 'Của tôi' },
          { key: 'C', zh: '他的电脑', pinyin: 'tā de diànnǎo', vi: 'Máy tính của anh ấy' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        promptZh: '你星期日晚上做什么？',
        promptPinyin: 'Nǐ Xīngqīrì wǎnshang zuò shénme?',
        promptVi: 'Tối Chủ nhật bạn làm gì?',
        options: [
          { key: 'A', zh: '星期天', pinyin: 'Xīngqītiān', vi: 'Chủ nhật' },
          { key: 'B', zh: '孩子们', pinyin: 'háizimen', vi: 'Các em nhỏ' },
          { key: 'C', zh: '去外边唱歌', pinyin: 'qù wàibian chànggē', vi: 'Ra ngoài hát' },
        ],
        correctKey: 'C',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: {
          page: 61,
          x: 21.3,
          y: 63.3,
          w: 21.5,
          h: 9.0,
          alt: 'Hai người bắt tay chào hỏi',
        },
        captionVi: 'Bắt tay chào hỏi (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 61,
          x: 61.9,
          y: 63.3,
          w: 21.5,
          h: 9.0,
          alt: 'Nam sinh ngồi học trong thư viện trường',
        },
        captionVi: 'Học tập ở trường',
      },
      {
        key: 'C',
        crop: {
          page: 61,
          x: 21.3,
          y: 75.3,
          w: 21.5,
          h: 9.0,
          alt: 'Hai bố con đi siêu thị mua rau củ',
        },
        captionVi: 'Bố và con gái đi siêu thị',
      },
      {
        key: 'D',
        crop: {
          page: 61,
          x: 61.9,
          y: 75.3,
          w: 21.5,
          h: 9.0,
          alt: 'Chú chó trắng nhỏ ngồi bên ngoài cửa phòng',
        },
        captionVi: 'Chú chó nhỏ ngoài cửa phòng',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '房间外边的小狗是谁的？',
            pinyin: 'Fángjiān wàibian de xiǎo gǒu shì shéi de?',
            vi: 'Chú chó nhỏ bên ngoài phòng là của ai?',
          },
          {
            speaker: '女',
            zh: '是我的。',
            pinyin: 'Shì wǒ de.',
            vi: 'Là của tôi.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '你星期六去哪儿？',
            pinyin: 'Nǐ Xīngqīliù qù nǎr?',
            vi: 'Thứ Bảy anh đi đâu?',
          },
          {
            speaker: '男',
            zh: '我和女儿去超市买东西。',
            pinyin: 'Wǒ hé nǚ’ér qù chāoshì mǎi dōngxi.',
            vi: 'Tôi và con gái đi siêu thị mua đồ.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '我下午在学校学习，你呢？',
            pinyin: 'Wǒ xiàwǔ zài xuéxiào xuéxí, nǐ ne?',
            vi: 'Buổi chiều mình học ở trường, còn bạn?',
          },
          {
            speaker: '女',
            zh: '我下午有事，不在学校。',
            pinyin: 'Wǒ xiàwǔ yǒu shì, bú zài xuéxiào.',
            vi: 'Buổi chiều mình có việc, không ở trường.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '我哥哥上午八点上课，姐姐十点上课。',
        promptPinyin: 'Wǒ gēge shàngwǔ bā diǎn shàngkè, jiějie shí diǎn shàngkè.',
        promptVi: 'Anh trai tôi 8 giờ sáng vào học, chị gái 10 giờ vào học.',
        questionZh: '说话人的哥哥几点上课？',
        questionPinyin: 'Shuōhuàrén de gēge jǐ diǎn shàngkè?',
        questionVi: 'Anh trai của người nói mấy giờ vào học?',
        options: [
          { key: 'A', zh: '上午 8:00', pinyin: 'shàngwǔ 8:00', vi: '8:00 sáng' },
          { key: 'B', zh: '上午 10:00', pinyin: 'shàngwǔ 10:00', vi: '10:00 sáng' },
          { key: 'C', zh: '晚上 8:00', pinyin: 'wǎnshang 8:00', vi: '8:00 tối' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        promptZh: '我想买书，我们下午在书店见吧。',
        promptPinyin: 'Wǒ xiǎng mǎi shū, wǒmen xiàwǔ zài shūdiàn jiàn ba.',
        promptVi: 'Tôi muốn mua sách, buổi chiều chúng ta gặp nhau ở hiệu sách nhé.',
        questionZh: '说话人下午想去哪儿？',
        questionPinyin: 'Shuōhuàrén xiàwǔ xiǎng qù nǎr?',
        questionVi: 'Buổi chiều người nói muốn đi đâu?',
        options: [
          { key: 'A', zh: '菜店', pinyin: 'càidiàn', vi: 'Cửa hàng rau' },
          { key: 'B', zh: '书店', pinyin: 'shūdiàn', vi: 'Hiệu sách' },
          { key: 'C', zh: '超市', pinyin: 'chāoshì', vi: 'Siêu thị' },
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
          page: 63,
          x: 22.3,
          y: 22.2,
          w: 21.7,
          h: 9.0,
          alt: 'Cô gái đang đọc sách',
        },
        captionVi: 'Đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 63,
          x: 63.4,
          y: 22.2,
          w: 21.7,
          h: 9.0,
          alt: 'Cô gái cầm chiếc máy tính xách tay',
        },
        captionVi: 'Máy tính xách tay',
      },
      {
        key: 'C',
        crop: {
          page: 63,
          x: 22.3,
          y: 34.2,
          w: 21.7,
          h: 9.0,
          alt: 'Con mèo nhỏ ngồi bên ngoài cửa phòng',
        },
        captionVi: 'Con mèo nhỏ ngoài phòng',
      },
      {
        key: 'D',
        crop: {
          page: 63,
          x: 63.4,
          y: 34.2,
          w: 21.7,
          h: 9.0,
          alt: 'Em gái chơi cùng chú chó nhỏ trên ghế sofa ở nhà',
        },
        captionVi: 'Em gái và chú chó nhỏ ở nhà',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '妹妹和小狗今天在家里玩。',
        sentencePinyin: 'Mèimei hé xiǎo gǒu jīntiān zài jiā li wán.',
        sentenceVi: 'Em gái và chú chó nhỏ hôm nay chơi ở nhà.',
        correctKey: 'D',
      },
      {
        num: 12,
        sentenceZh: '房间外有一只小猫。',
        sentencePinyin: 'Fángjiān wài yǒu yì zhī xiǎo māo.',
        sentenceVi: 'Bên ngoài phòng có một con mèo nhỏ.',
        correctKey: 'C',
      },
      {
        num: 13,
        sentenceZh: '这是我的第三个电脑。',
        sentencePinyin: 'Zhè shì wǒ de dì-sān gè diànnǎo.',
        sentenceVi: 'Đây là chiếc máy tính thứ ba của tôi.',
        correctKey: 'B',
      },
    ],

    part2Options: [
      { key: 'A', zh: '在家里。', pinyin: 'Zài jiā li.', vi: 'Ở nhà.' },
      { key: 'B', zh: '我女朋友。', pinyin: 'Wǒ nǚpéngyou.', vi: 'Bạn gái tôi.' },
      { key: 'C', zh: '一只小猫。', pinyin: 'Yì zhī xiǎo māo.', vi: 'Một con mèo nhỏ.' },
      { key: 'D', zh: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', vi: 'Được, cảm ơn!' },
    ],

    part2: [
      {
        num: 14,
        zh: '桌子上有什么？',
        pinyin: 'Zhuōzi shang yǒu shénme?',
        vi: 'Trên bàn có gì?',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '你今天下午在哪儿？',
        pinyin: 'Nǐ jīntiān xiàwǔ zài nǎr?',
        vi: 'Chiều nay bạn ở đâu?',
        correctKey: 'A',
      },
      {
        num: 16,
        zh: '你和谁在超市呢？',
        pinyin: 'Nǐ hé shéi zài chāoshì ne?',
        vi: 'Bạn đang ở siêu thị với ai thế?',
        correctKey: 'B',
      },
    ],

    part3Options: [
      { key: 'A', zh: '2:00', pinyin: 'liǎng diǎn', vi: '2 giờ' },
      { key: 'B', zh: '上课', pinyin: 'shàngkè', vi: 'lên lớp / vào học' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '我上午在学校（　），我们下午去看电影吧。',
            pinyin: 'Wǒ shàngwǔ zài xuéxiào ( ), wǒmen xiàwǔ qù kàn diànyǐng ba.',
            vi: 'Buổi sáng tôi ( ) ở trường, buổi chiều chúng ta đi xem phim nhé.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '我们下午几点在学校见？',
            pinyin: 'Wǒmen xiàwǔ jǐ diǎn zài xuéxiào jiàn?',
            vi: 'Chiều nay mấy giờ chúng ta gặp nhau ở trường?',
          },
          {
            speaker: '女',
            zh: '下午（　）吧。',
            pinyin: 'Xiàwǔ ( ) ba.',
            vi: 'Chiều ( ) nhé.',
          },
        ],
        correctKey: 'A',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '我有一只小狗，很漂亮，它是我的好朋友。',
        passagePinyin: 'Wǒ yǒu yì zhī xiǎo gǒu, hěn piàoliang, tā shì wǒ de hǎo péngyou.',
        passageVi: 'Tôi có một chú chó nhỏ, rất xinh đẹp, nó là bạn tốt của tôi.',
        questionZh: '说话人有几只小狗？',
        questionPinyin: 'Shuōhuàrén yǒu jǐ zhī xiǎo gǒu?',
        questionVi: 'Người nói có mấy con chó nhỏ?',
        options: [
          { key: 'A', zh: '一', pinyin: 'yī', vi: 'Một' },
          { key: 'B', zh: '四', pinyin: 'sì', vi: 'Bốn' },
          { key: 'C', zh: '十一', pinyin: 'shíyī', vi: 'Mười một' },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        passageZh: '星期天中午妈妈在做饭，我和妹妹在房间里玩。',
        passagePinyin: 'Xīngqītiān zhōngwǔ māma zài zuò fàn, wǒ hé mèimei zài fángjiān li wán.',
        passageVi: 'Trưa Chủ nhật mẹ đang nấu cơm, tôi và em gái chơi trong phòng.',
        questionZh: '说话人和妹妹在哪儿？',
        questionPinyin: 'Shuōhuàrén hé mèimei zài nǎr?',
        questionVi: 'Người nói và em gái ở đâu?',
        options: [
          { key: 'A', zh: '外边', pinyin: 'wàibian', vi: 'Bên ngoài' },
          { key: 'B', zh: '房间里', pinyin: 'fángjiān li', vi: 'Trong phòng' },
          { key: 'C', zh: '超市里', pinyin: 'chāoshì li', vi: 'Trong siêu thị' },
        ],
        correctKey: 'B',
      },
    ],
  },
};
