import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

export const HSK1_WB_L8_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 8,
  imageFolder: 'hsk1-wb-lesson8',
  titleZh: '我爸爸也在医院工作',
  titlePinyin: 'Wǒ bàba yě zài yīyuàn gōngzuò',
  titleEn: 'My father also works at a hospital',
  titleVi: 'Bố tôi cũng làm việc ở bệnh viện',
  pageRange: '048–056',

  classroomAudio: [
    {
      trackLabel: '8-1',
      src: '/audio/hsk1-wb/8-1.mp3',
      titleVi: 'Audio 8-1 · Ngữ âm (Phân biệt âm tiết 1 & 2)',
    },
  ],

  classroomBlocks: [
    {
      id: 'l8-pron-1',
      badge: '1',
      titleZh: '音节辨析（1）',
      titleEn: 'Syllable Distinction (1)',
      titleVi: 'Phân biệt âm tiết (1)',
      descZh: '听录音，选择听到的音节并大声朗读。',
      descVi: 'Nghe ghi âm (Audio 8-1), chọn âm tiết bạn nghe được rồi đọc to.',
      listenPairsTitleZh: '听录音选择听到的音节',
      listenPairsTitleVi: 'Nghe và chọn đúng âm tiết trong từng cặp',
      listenPairs: [
        {
          id: 'l8-p1-1',
          numLabel: '(1)',
          optionA: 'lián',
          optionB: 'nián',
          correctOption: 'B',
          speakText: '年',
          speakPinyin: 'nián',
        },
        {
          id: 'l8-p1-2',
          numLabel: '(2)',
          optionA: 'rěn',
          optionB: 'shěn',
          correctOption: 'A',
          speakText: '忍',
          speakPinyin: 'rěn',
        },
        {
          id: 'l8-p1-3',
          numLabel: '(3)',
          optionA: 'diē',
          optionB: 'tiē',
          correctOption: 'B',
          speakText: '贴',
          speakPinyin: 'tiē',
        },
        {
          id: 'l8-p1-4',
          numLabel: '(4)',
          optionA: 'chǎn',
          optionB: 'chǎng',
          correctOption: 'A',
          speakText: '产',
          speakPinyin: 'chǎn',
        },
        {
          id: 'l8-p1-5',
          numLabel: '(5)',
          optionA: 'liè',
          optionB: 'lüè',
          correctOption: 'B',
          speakText: '略',
          speakPinyin: 'lüè',
        },
        {
          id: 'l8-p1-6',
          numLabel: '(6)',
          optionA: 'hún',
          optionB: 'fén',
          correctOption: 'A',
          speakText: '魂',
          speakPinyin: 'hún',
        },
        {
          id: 'l8-p1-7',
          numLabel: '(7)',
          optionA: 'bīn',
          optionB: 'bīng',
          correctOption: 'B',
          speakText: '冰',
          speakPinyin: 'bīng',
        },
        {
          id: 'l8-p1-8',
          numLabel: '(8)',
          optionA: 'gǒng',
          optionB: 'kǒng',
          correctOption: 'B',
          speakText: '孔',
          speakPinyin: 'kǒng',
        },
      ],
    },
    {
      id: 'l8-pron-2',
      badge: '2',
      titleZh: '音节辨析（2）',
      titleEn: 'Syllable Distinction (2)',
      titleVi: 'Phân biệt âm tiết (2)',
      descZh: '听录音，选出不是叠音（或重叠式）的双音节。',
      descVi:
        'Nghe ghi âm (Audio 8-1), chọn từ song âm tiết KHÔNG phải từ láy hoặc dạng trùng điệp trong mỗi nhóm.',
      tableHeaders: ['Nhóm âm tiết (A · B · C)', 'Đáp án đúng (không trùng điệp)'],
      tableRows: [
        {
          col1Zh: '(1) A tīngting · B tīnglì · C jiějie',
          col2Text: 'B tīnglì（听力）',
          meaningVi: 'Nghe hiểu (A 听听 & C 姐姐 là trùng điệp)',
          speakText: '听听，听力，姐姐',
        },
        {
          col1Zh: '(2) A gēge · B gègè · C gè kè',
          col2Text: 'C gè kè（各课）',
          meaningVi: 'Các bài học (A 哥哥 & B 各个 là trùng điệp)',
          speakText: '哥哥，各个，各课',
        },
        {
          col1Zh: '(3) A kànkan · B kànjiàn · C xiǎngxiang',
          col2Text: 'B kànjiàn（看见）',
          meaningVi: 'Nhìn thấy (A 看看 & C 想想 là trùng điệp)',
          speakText: '看看，看见，想想',
        },
        {
          col1Zh: '(4) A méiyǒu · B mèimei · C xièxie',
          col2Text: 'A méiyǒu（没有）',
          meaningVi: 'Không có (B 妹妹 & C 谢谢 là trùng điệp)',
          speakText: '没有，妹妹，谢谢',
        },
      ],
      drillTitleZh: '朗读练习',
      drillTitleVi: 'Bấm nghe và đọc theo từng từ song âm tiết',
      drills: [
        { display: 'tīngting', pinyin: '听听', meaningVi: 'nghe thử', speakText: '听听' },
        { display: 'tīnglì', pinyin: '听力', meaningVi: 'nghe hiểu', speakText: '听力' },
        { display: 'jiějie', pinyin: '姐姐', meaningVi: 'chị gái', speakText: '姐姐' },
        { display: 'gēge', pinyin: '哥哥', meaningVi: 'anh trai', speakText: '哥哥' },
        { display: 'gègè', pinyin: '各个', meaningVi: 'mỗi / từng cái', speakText: '各个' },
        { display: 'gè kè', pinyin: '各课', meaningVi: 'các bài học', speakText: '各课' },
        { display: 'kànkan', pinyin: '看看', meaningVi: 'xem thử', speakText: '看看' },
        { display: 'kànjiàn', pinyin: '看见', meaningVi: 'nhìn thấy', speakText: '看见' },
        { display: 'xiǎngxiang', pinyin: '想想', meaningVi: 'nghĩ thử', speakText: '想想' },
        { display: 'méiyǒu', pinyin: '没有', meaningVi: 'không có', speakText: '没有' },
        { display: 'mèimei', pinyin: '妹妹', meaningVi: 'em gái', speakText: '妹妹' },
        { display: 'xièxie', pinyin: '谢谢', meaningVi: 'cảm ơn', speakText: '谢谢' },
      ],
    },
    {
      id: 'l8-hanzi-1',
      badge: '汉字 1',
      titleZh: '汉字结构简介',
      titleEn: 'Introduction to the Structure of Chinese Characters',
      titleVi: 'Giới thiệu kết cấu chữ Hán (Trang 049)',
      descZh:
        '汉字是记录汉语的符号，一个汉字基本由形、音、义构成。汉字结构主要包括笔画、部件和整字。笔画构成部件，部件构成整字；整字分为独体字和合体字，书写遵循一定笔顺。',
      descVi:
        'Chữ Hán là ký hiệu ghi chép tiếng Hán, gồm hình – âm – nghĩa. Kết cấu chữ Hán gồm 3 tầng: nét chữ (笔画) → bộ phận (部件) → chữ hoàn chỉnh (整字). Chữ hoàn chỉnh chia thành chữ độc thể (独体字) và chữ hợp thể (合体字), viết theo thứ tự nét quy định gọi là bút thuận (笔顺).',
      tableHeaders: ['Khái niệm chữ Hán', 'Giải thích & ví dụ'],
      tableRows: [
        {
          col1Zh: '笔画 (bǐhuà)',
          col2Text: '横、竖、撇、捺、点、提、折、钩',
          meaningVi: 'Nét chữ — đơn vị cấu tạo nhỏ nhất của chữ Hán (8 nét cơ bản)',
          speakText: '笔画：横、竖、撇、捺、点、提、折、钩',
        },
        {
          col1Zh: '部件 (bùjiàn)',
          col2Text: '由笔画组成，有的独立成字，有的需组合',
          meaningVi: 'Bộ phận — do các nét tạo thành, ghép lại tạo nên chữ hoàn chỉnh',
          speakText: '部件',
        },
        {
          col1Zh: '独体字 (dútǐzì)',
          col2Text: '由一个部件组成的整字',
          meaningVi: 'Chữ độc thể — chữ hoàn chỉnh chỉ gồm 1 bộ phận duy nhất',
          speakText: '独体字',
        },
        {
          col1Zh: '合体字 (hétǐzì)',
          col2Text: '由两个或两个以上部件组成的整字',
          meaningVi: 'Chữ hợp thể — chữ hoàn chỉnh gồm từ 2 bộ phận trở lên',
          speakText: '合体字',
        },
        {
          col1Zh: '笔顺 (bǐshùn)',
          col2Text: '汉字笔画的书写顺序',
          meaningVi: 'Bút thuận — quy tắc thứ tự viết các nét chữ Hán',
          speakText: '笔顺',
        },
      ],
    },
    {
      id: 'l8-hanzi-2',
      badge: '汉字 2–4',
      titleZh: '学练笔画、笔顺与抄写字词',
      titleEn: 'Strokes, Stroke Order & Character Writing (I)',
      titleVi: 'Tập viết nét, bút thuận & chép chữ từ (Trang 050)',
      descZh:
        '学练笔画“横（一）、竖（丨）”，掌握笔顺规则“先横后竖”（例字：十），并抄写字词“二、二十、工、工作”。',
      descVi:
        'Tập viết 2 nét cơ bản: ngang (横 一) và sổ (竖 丨); ghi nhớ quy tắc bút thuận “Ngang trước sổ sau” (先横后竖, chữ mẫu: 十); luyện chép chữ và từ: 二 (二十), 工 (工作).',
      tableHeaders: ['Nét / Quy tắc bút thuận', 'Hướng viết & Chữ mẫu'],
      tableRows: [
        {
          col1Zh: '一 · 横 (héng)',
          col2Text: 'Từ trái sang phải (→)',
          meaningVi: 'Nét ngang',
          speakText: '横',
        },
        {
          col1Zh: '丨 · 竖 (shù)',
          col2Text: 'Từ trên xuống dưới (↓)',
          meaningVi: 'Nét sổ thẳng',
          speakText: '竖',
        },
        {
          col1Zh: '先横后竖',
          col2Text: 'Ngang trước, sổ sau · Ví dụ: 十 (shí)',
          meaningVi: 'Horizontal preceding vertical',
          speakText: '先横后竖，十',
        },
      ],
      drillTitleZh: '抄写字词',
      drillTitleVi: 'Chữ và từ cần tập viết trong bài 8',
      drills: [
        { display: '十', pinyin: 'shí', meaningVi: 'mười (先横后竖)', speakText: '十' },
        { display: '二', pinyin: 'èr', meaningVi: 'hai', speakText: '二' },
        { display: '二十', pinyin: 'èrshí', meaningVi: 'hai mươi', speakText: '二十' },
        { display: '工', pinyin: 'gōng', meaningVi: 'công / làm việc', speakText: '工' },
        { display: '工作', pinyin: 'gōngzuò', meaningVi: 'công việc / làm việc', speakText: '工作' },
      ],
    },
  ],

  listeningAudio: {
    trackLabel: '8-2',
    src: '/audio/hsk1-wb/8-2.mp3',
    titleVi: 'Audio 8-2 · Mô phỏng HSK 1 — Nghe hiểu (Câu 1–10)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '书店里',
        transcriptPinyin: 'shūdiàn li',
        transcriptVi: 'Trong hiệu sách',
        options: [
          {
            key: 'A',
            crop: {
              page: 51,
              x: 17.2,
              y: 57.3,
              w: 22.4,
              h: 9.0,
              alt: 'Nhóm học sinh ngồi học quanh bàn',
            },
          },
          {
            key: 'B',
            crop: {
              page: 51,
              x: 42.1,
              y: 57.3,
              w: 22.4,
              h: 9.0,
              alt: 'Quầy bán rau củ tươi',
            },
          },
          {
            key: 'C',
            crop: {
              page: 51,
              x: 67.0,
              y: 57.3,
              w: 22.4,
              h: 9.0,
              alt: 'Bên trong hiệu sách nhiều kệ sách',
            },
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        transcriptZh: '桌子下的小猫',
        transcriptPinyin: 'zhuōzi xià de xiǎo māo',
        transcriptVi: 'Con mèo nhỏ dưới gầm bàn',
        options: [
          {
            key: 'A',
            crop: {
              page: 51,
              x: 17.2,
              y: 70.4,
              w: 22.4,
              h: 9.0,
              alt: 'Con mèo ngồi trên bàn làm việc',
            },
          },
          {
            key: 'B',
            crop: {
              page: 51,
              x: 42.1,
              y: 70.4,
              w: 22.4,
              h: 9.0,
              alt: 'Con mèo nằm dưới gầm bàn',
            },
          },
          {
            key: 'C',
            crop: {
              page: 51,
              x: 67.0,
              y: 70.4,
              w: 22.4,
              h: 9.0,
              alt: 'Con mèo ngồi trên ghế cạnh bàn',
            },
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        transcriptZh: '工作很忙',
        transcriptPinyin: 'gōngzuò hěn máng',
        transcriptVi: 'Công việc rất bận',
        options: [
          {
            key: 'A',
            crop: {
              page: 51,
              x: 17.2,
              y: 83.5,
              w: 22.4,
              h: 9.0,
              alt: 'Người phụ nữ đang làm việc bận rộn ở bàn máy tính',
            },
          },
          {
            key: 'B',
            crop: {
              page: 51,
              x: 42.1,
              y: 83.5,
              w: 22.4,
              h: 9.0,
              alt: 'Hai bố con đá bóng trên bãi cỏ',
            },
          },
          {
            key: 'C',
            crop: {
              page: 51,
              x: 67.0,
              y: 83.5,
              w: 22.4,
              h: 9.0,
              alt: 'Người đàn ông đang ngủ trên giường',
            },
          },
        ],
        correctKey: 'A',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '小猫在哪儿？',
        promptPinyin: 'Xiǎo māo zài nǎr?',
        promptVi: 'Con mèo nhỏ ở đâu?',
        options: [
          { key: 'A', zh: '去学校', pinyin: 'qù xuéxiào', vi: 'Đi đến trường' },
          { key: 'B', zh: '房间外', pinyin: 'fángjiān wài', vi: 'Ngoài phòng' },
          { key: 'C', zh: '在吃东西', pinyin: 'zài chī dōngxi', vi: 'Đang ăn đồ ăn' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        promptZh: '上午九点你能到学校吗？',
        promptPinyin: 'Shàngwǔ jiǔ diǎn nǐ néng dào xuéxiào ma?',
        promptVi: '9 giờ sáng bạn có thể đến trường không?',
        options: [
          { key: 'A', zh: '我能到', pinyin: 'wǒ néng dào', vi: 'Tôi có thể đến' },
          { key: 'B', zh: '我吃午饭', pinyin: 'wǒ chī wǔfàn', vi: 'Tôi ăn cơm trưa' },
          { key: 'C', zh: '我不能工作', pinyin: 'wǒ bù néng gōngzuò', vi: 'Tôi không thể làm việc' },
        ],
        correctKey: 'A',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: {
          page: 52,
          x: 24.0,
          y: 63.3,
          w: 21.8,
          h: 9.1,
          alt: 'Hai người bắt tay chào hỏi',
        },
        captionVi: 'Bắt tay chào hỏi (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 52,
          x: 65.0,
          y: 63.3,
          w: 21.8,
          h: 9.1,
          alt: 'Các gian hàng trong một siêu thị nhỏ',
        },
        captionVi: 'Siêu thị nhỏ',
      },
      {
        key: 'C',
        crop: {
          page: 52,
          x: 24.0,
          y: 75.5,
          w: 21.8,
          h: 9.1,
          alt: 'Học sinh ăn cơm trưa ở căng tin trường',
        },
        captionVi: 'Ăn cơm trưa ở trường',
      },
      {
        key: 'D',
        crop: {
          page: 52,
          x: 65.0,
          y: 75.5,
          w: 21.8,
          h: 9.1,
          alt: 'Người đàn ông ngồi đọc sách trong phòng',
        },
        captionVi: 'Bố ở trong phòng',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '爸爸在哪儿？',
            pinyin: 'Bàba zài nǎr?',
            vi: 'Bố ở đâu?',
          },
          {
            speaker: '女',
            zh: '他在房间里呢。',
            pinyin: 'Tā zài fángjiān li ne.',
            vi: 'Bố đang ở trong phòng ấy.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '我在学校吃午饭，你呢？',
            pinyin: 'Wǒ zài xuéxiào chī wǔfàn, nǐ ne?',
            vi: 'Mình ăn cơm trưa ở trường, còn bạn?',
          },
          {
            speaker: '男',
            zh: '我也在学校吃午饭。',
            pinyin: 'Wǒ yě zài xuéxiào chī wǔfàn.',
            vi: 'Mình cũng ăn cơm trưa ở trường.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '学校外有一个小超市。',
            pinyin: 'Xuéxiào wài yǒu yí gè xiǎo chāoshì.',
            vi: 'Bên ngoài trường có một siêu thị nhỏ.',
          },
          {
            speaker: '女',
            zh: '好的，我们去那里买。',
            pinyin: 'Hǎo de, wǒmen qù nàlǐ mǎi.',
            vi: 'Được thôi, chúng ta đến đó mua đi.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '我今天上午有课，下午在学校书店里见吧。',
        promptPinyin: 'Wǒ jīntiān shàngwǔ yǒu kè, xiàwǔ zài xuéxiào shūdiàn li jiàn ba.',
        promptVi: 'Sáng nay tôi có tiết học, buổi chiều gặp nhau ở hiệu sách trường nhé.',
        questionZh: '说话人想在哪儿见？',
        questionPinyin: 'Shuōhuàrén xiǎng zài nǎr jiàn?',
        questionVi: 'Người nói muốn gặp ở đâu?',
        options: [
          { key: 'A', zh: '超市', pinyin: 'chāoshì', vi: 'Siêu thị' },
          { key: 'B', zh: '饭店', pinyin: 'fàndiàn', vi: 'Nhà hàng / Quán ăn' },
          { key: 'C', zh: '学校书店', pinyin: 'xuéxiào shūdiàn', vi: 'Hiệu sách trường' },
        ],
        correctKey: 'C',
      },
      {
        num: 10,
        promptZh: '明天不上课，我们能去电影院看电影吗？',
        promptPinyin: 'Míngtiān bú shàngkè, wǒmen néng qù diànyǐngyuàn kàn diànyǐng ma?',
        promptVi: 'Ngày mai không có tiết, chúng ta có thể đi rạp chiếu phim xem phim không?',
        questionZh: '说话人想要做什么？',
        questionPinyin: 'Shuōhuàrén xiǎngyào zuò shénme?',
        questionVi: 'Người nói muốn làm gì?',
        options: [
          { key: 'A', zh: '去学校', pinyin: 'qù xuéxiào', vi: 'Đi đến trường' },
          { key: 'B', zh: '看电影', pinyin: 'kàn diànyǐng', vi: 'Xem phim' },
          { key: 'C', zh: '去上班', pinyin: 'qù shàngbān', vi: 'Đi làm' },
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
          page: 54,
          x: 24.0,
          y: 23.1,
          w: 21.5,
          h: 9.0,
          alt: 'Cô gái đang đọc sách',
        },
        captionVi: 'Đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 54,
          x: 64.5,
          y: 23.1,
          w: 21.5,
          h: 9.0,
          alt: 'Chiếc điện thoại đặt trên bàn',
        },
        captionVi: 'Điện thoại trên bàn',
      },
      {
        key: 'C',
        crop: {
          page: 54,
          x: 24.0,
          y: 35.1,
          w: 21.5,
          h: 9.0,
          alt: 'Các bác sĩ và y tá đang khám cho bệnh nhân trong bệnh viện',
        },
        captionVi: 'Bác sĩ và bệnh nhân ở bệnh viện',
      },
      {
        key: 'D',
        crop: {
          page: 54,
          x: 64.5,
          y: 35.1,
          w: 21.5,
          h: 9.0,
          alt: 'Cô gái đang vui vẻ ăn cơm trưa',
        },
        captionVi: 'Ăn cơm trưa',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '你的手机在桌子上呢。',
        sentencePinyin: 'Nǐ de shǒujī zài zhuōzi shang ne.',
        sentenceVi: 'Điện thoại của bạn ở trên bàn kìa.',
        correctKey: 'B',
      },
      {
        num: 12,
        sentenceZh: '我在学校吃午饭。',
        sentencePinyin: 'Wǒ zài xuéxiào chī wǔfàn.',
        sentenceVi: 'Tôi ăn cơm trưa ở trường.',
        correctKey: 'D',
      },
      {
        num: 13,
        sentenceZh: '这个医院里病人多，医生工作很忙。',
        sentencePinyin: 'Zhège yīyuàn li bìngrén duō, yīshēng gōngzuò hěn máng.',
        sentenceVi: 'Trong bệnh viện này có nhiều bệnh nhân, bác sĩ làm việc rất bận.',
        correctKey: 'C',
      },
    ],

    part2Options: [
      { key: 'A', zh: '医院。', pinyin: 'Yīyuàn.', vi: 'Bệnh viện.' },
      { key: 'B', zh: '我老师。', pinyin: 'Wǒ lǎoshī.', vi: 'Thầy/cô giáo của tôi.' },
      { key: 'C', zh: '饺子和面条儿。', pinyin: 'Jiǎozi hé miàntiáor.', vi: 'Sủi cảo và mì sợi.' },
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
        zh: '她是谁？',
        pinyin: 'Tā shì shéi?',
        vi: 'Cô ấy là ai?',
        correctKey: 'B',
      },
      {
        num: 16,
        zh: '你爸爸在哪儿工作？',
        pinyin: 'Nǐ bàba zài nǎr gōngzuò?',
        vi: 'Bố bạn làm việc ở đâu?',
        correctKey: 'A',
      },
    ],

    part3Options: [
      { key: 'A', zh: '能', pinyin: 'néng', vi: 'có thể' },
      { key: 'B', zh: '有', pinyin: 'yǒu', vi: 'có' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '我的房间里（　）一只小猫。',
            pinyin: 'Wǒ de fángjiān li ( ) yì zhī xiǎo māo.',
            vi: 'Trong phòng tôi ( ) một con mèo nhỏ.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '我们下午在书店见吧。',
            pinyin: 'Wǒmen xiàwǔ zài shūdiàn jiàn ba.',
            vi: 'Chiều nay chúng ta gặp nhau ở hiệu sách nhé.',
          },
          {
            speaker: '女',
            zh: '好的，我7:00（　）到。',
            pinyin: 'Hǎo de, wǒ 7:00 ( ) dào.',
            vi: 'Được thôi, 7:00 tôi ( ) đến.',
          },
        ],
        correctKey: 'A',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '昨天爸爸在医院工作，哥哥在家里休息，没去书店。',
        passagePinyin: 'Zuótiān bàba zài yīyuàn gōngzuò, gēge zài jiā li xiūxi, méi qù shūdiàn.',
        passageVi: 'Hôm qua bố làm việc ở bệnh viện, anh trai nghỉ ngơi ở nhà, không đi hiệu sách.',
        questionZh: '说话人的哥哥昨天：',
        questionPinyin: 'Shuōhuàrén de gēge zuótiān:',
        questionVi: 'Anh trai của người nói hôm qua:',
        options: [
          { key: 'A', zh: '在家里', pinyin: 'zài jiā li', vi: 'Ở nhà' },
          { key: 'B', zh: '在书店', pinyin: 'zài shūdiàn', vi: 'Ở hiệu sách' },
          { key: 'C', zh: '在医院工作', pinyin: 'zài yīyuàn gōngzuò', vi: 'Làm việc ở bệnh viện' },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        passageZh: '我喜欢吃米饭，我女朋友不喜欢。',
        passagePinyin: 'Wǒ xǐhuan chī mǐfàn, wǒ nǚpéngyou bù xǐhuan.',
        passageVi: 'Tôi thích ăn cơm, bạn gái tôi không thích.',
        questionZh: '说话人的女朋友不喜欢吃：',
        questionPinyin: 'Shuōhuàrén de nǚpéngyou bù xǐhuan chī:',
        questionVi: 'Bạn gái của người nói không thích ăn:',
        options: [
          { key: 'A', zh: '米饭', pinyin: 'mǐfàn', vi: 'Cơm' },
          { key: 'B', zh: '包子', pinyin: 'bāozi', vi: 'Bánh bao' },
          { key: 'C', zh: '面条儿', pinyin: 'miàntiáor', vi: 'Mì sợi' },
        ],
        correctKey: 'A',
      },
    ],
  },
};
