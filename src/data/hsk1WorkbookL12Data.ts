import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 12: 昨天下雪了 (Trang 084–092 · Audio 12-1 & 12-2)
 * ============================================================================ */
export const HSK1_WB_L12_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 12,
  imageFolder: 'hsk1-wb-lesson12',
  titleZh: '昨天下雪了',
  titlePinyin: 'Zuótiān xià xuě le',
  titleEn: 'It snowed yesterday',
  titleVi: 'Hôm qua trời có tuyết rơi',
  pageRange: '084–092',

  classroomAudio: [
    {
      trackLabel: '12-1',
      src: '/audio/hsk1-wb/12-1.mp3',
      titleVi: 'Audio phòng thu gốc SBT Bài 12 · Phần 1: Ngữ âm (Trang 084)',
    },
  ],

  classroomBlocks: [
    {
      id: 'l12-pron-1',
      badge: '1',
      titleZh: '声调辨析',
      titleEn: 'Tone Distinction',
      titleVi: 'Phân biệt thanh điệu',
      descZh: '听录音，选出每组音节里声调不同的一个。',
      descVi:
        'Nghe ghi âm (Track 12-1), chọn âm tiết hoặc cụm từ có thanh điệu KHÁC với hai phương án còn lại trong mỗi nhóm.',
      tableHeaders: ['Nhóm âm tiết (A · B · C)', 'Đáp án khác thanh điệu & Giải thích'],
      tableRows: [
        {
          col1Zh: '(1) A shuǐ · B shuì · C hěn',
          col2Text: 'Đáp án: B shuì (thanh 4; A và C đều là thanh 3)',
          meaningVi: '水 (nước) · 睡 (ngủ) · 很 (rất)',
          speakText: '水，睡，很',
        },
        {
          col1Zh: '(2) A wèntí · B kànbìng · C diànshì',
          col2Text: 'Đáp án: A wèntí (thanh 4 + 2; B và C đều là thanh 4 + 4)',
          meaningVi: '问题 (vấn đề) · 看病 (khám bệnh) · 电视 (tivi)',
          speakText: '问题，看病，电视',
        },
        {
          col1Zh: '(3) A gāoxìng · B fēicháng · C zhīdào',
          col2Text: 'Đáp án: B fēicháng (thanh 1 + 2; A và C đều là thanh 1 + 4)',
          meaningVi: '高兴 (vui vẻ) · 非常 (vô cùng) · 知道 (biết)',
          speakText: '高兴，非常，知道',
        },
        {
          col1Zh: '(4) A qù chāoshì · B zài shāngdiàn · C duìbuqǐ',
          col2Text: 'Đáp án: C duìbuqǐ (thanh 4 + 0 + 3; A và B đều là thanh 4 + 1 + 4)',
          meaningVi: '去超市 (đi siêu thị) · 在商店 (ở cửa hàng) · 对不起 (xin lỗi)',
          speakText: '去超市，在商店，对不起',
        },
      ],
    },
    {
      id: 'l12-pron-2',
      badge: '2',
      titleZh: '听音节，匹配词语。',
      titleEn: 'Listen to the syllable and match the word.',
      titleVi: 'Nghe âm tiết, ghép từ vựng',
      descZh: '听录音，根据听到的音节选择对应的词语，并大声朗读。',
      descVi:
        'Nghe ghi âm (Track 12-1), chọn từ tiếng Trung tương ứng với âm tiết nghe được và đọc to.',
      tableHeaders: ['Thứ tự âm tiết nghe được', 'Từ tương ứng & Nghĩa'],
      tableRows: [
        {
          col1Zh: '例如：(1) nǐ hǎo',
          col2Text: '你好 ( 1 )',
          meaningVi: 'Xin chào',
          speakText: '你好',
        },
        {
          col1Zh: '(2) míngzi',
          col2Text: '名字 ( 2 )',
          meaningVi: 'Tên',
          speakText: '名字',
        },
        {
          col1Zh: '(3) Zhōngguó',
          col2Text: '中国 ( 3 )',
          meaningVi: 'Trung Quốc',
          speakText: '中国',
        },
        {
          col1Zh: '(4) lǎoshī',
          col2Text: '老师 ( 4 )',
          meaningVi: 'Giáo viên',
          speakText: '老师',
        },
        {
          col1Zh: '(5) háizi',
          col2Text: '孩子 ( 5 )',
          meaningVi: 'Trẻ em, con cái',
          speakText: '孩子',
        },
        {
          col1Zh: '(6) xièxie',
          col2Text: '谢谢 ( 6 )',
          meaningVi: 'Cảm ơn',
          speakText: '谢谢',
        },
      ],
      drillTitleZh: '大声朗读词语',
      drillTitleVi: 'Bấm từng thẻ từ để nghe và đọc to:',
      drills: [
        { display: '你好', pinyin: 'nǐ hǎo', meaningVi: 'xin chào', speakText: '你好' },
        { display: '老师', pinyin: 'lǎoshī', meaningVi: 'giáo viên', speakText: '老师' },
        { display: '谢谢', pinyin: 'xièxie', meaningVi: 'cảm ơn', speakText: '谢谢' },
        { display: '孩子', pinyin: 'háizi', meaningVi: 'trẻ em', speakText: '孩子' },
        { display: '名字', pinyin: 'míngzi', meaningVi: 'tên', speakText: '名字' },
        { display: '中国', pinyin: 'Zhōngguó', meaningVi: 'Trung Quốc', speakText: '中国' },
      ],
    },
    {
      id: 'l12-char-1',
      badge: '汉字 1',
      titleZh: '学练笔画（汉字书写五）',
      titleEn: 'Stroke Practice — Chinese Character Writing (V)',
      titleVi: 'Luyện tập nét chữ — Tập viết chữ Hán (5)',
      descZh: '学习四个复合笔画的笔形、名称、运笔方向并描写练习。',
      descVi:
        'Học 4 nét ghép cơ bản gồm hình dạng, tên gọi, hướng đi bút và tập tô theo mẫu (Trang 085).',
      tableHeaders: ['Hình nét & Tên nét', 'Pinyin & Mô tả'],
      tableRows: [
        {
          col1Zh: '㇆  横折钩',
          col2Text: 'héng zhé gōu',
          meaningVi: 'Nét ngang gập móc (ngang sang phải → gập sổ xuống → móc nhẹ lên trái)',
          speakText: '横折钩',
        },
        {
          col1Zh: '乚  竖弯钩',
          col2Text: 'shù wān gōu',
          meaningVi: 'Nét sổ cong móc (sổ thẳng xuống → uốn cong sang phải → móc thẳng lên)',
          speakText: '竖弯钩',
        },
        {
          col1Zh: '⺄  横折弯钩',
          col2Text: 'héng zhé wān gōu',
          meaningVi: 'Nét ngang gập cong móc (ngang → gập cong chéo sang phải → móc lên)',
          speakText: '横折弯钩',
        },
        {
          col1Zh: '㇉  竖折折钩',
          col2Text: 'shù zhé zhé gōu',
          meaningVi: 'Nét sổ gập gập móc (sổ xuống → gập ngang sang phải → gập sổ xuống → móc lên trái)',
          speakText: '竖折折钩',
        },
      ],
    },
    {
      id: 'l12-char-2',
      badge: '汉字 2',
      titleZh: '学练笔顺',
      titleEn: 'Stroke Order Practice',
      titleVi: 'Luyện tập quy tắc bút thuận',
      descZh: '笔顺规则：先中间后两边（例字：水）。',
      descVi:
        'Quy tắc bút thuận: Giữa trước, hai bên sau — viết phần giữa trước rồi mới viết hai bên trái phải (Trang 085).',
      tableHeaders: ['Quy tắc bút thuận', 'Chữ mẫu & Thứ tự nét'],
      tableRows: [
        {
          col1Zh: '先中间后两边',
          col2Text: '例字：水 (shuǐ · 4 nét: 亅 → ㇇ → ノ → ㇏)',
          meaningVi: 'Giữa trước, hai bên sau (nước)',
          speakText: '水',
        },
      ],
    },
    {
      id: 'l12-char-3',
      badge: '汉字 3',
      titleZh: '抄写字词',
      titleEn: 'Character and Word Writing',
      titleVi: 'Tập chép chữ Hán và từ vựng',
      descZh: '按正确笔顺抄写下列汉字及词语。',
      descVi: 'Tập chép các chữ Hán và từ ghép trọng tâm theo đúng thứ tự nét (Trang 086).',
      tableHeaders: ['Chữ Hán (số nét)', 'Từ ghép & Nghĩa tiếng Việt'],
      tableRows: [
        {
          col1Zh: '书 (shū · 4 nét)',
          col2Text: '读书 (dúshū)',
          meaningVi: 'Sách · Đọc sách, đi học',
          speakText: '读书',
        },
        {
          col1Zh: '几 (jǐ · 2 nét)',
          col2Text: '几岁 (jǐ suì)',
          meaningVi: 'Mấy · Mấy tuổi',
          speakText: '几岁',
        },
        {
          col1Zh: '吃 (chī · 6 nét)',
          col2Text: '吃饭 (chīfàn)',
          meaningVi: 'Ăn · Ăn cơm',
          speakText: '吃饭',
        },
        {
          col1Zh: '妈 (mā · 6 nét)',
          col2Text: '妈妈 (māma)',
          meaningVi: 'Mẹ · Mẹ',
          speakText: '妈妈',
        },
        {
          col1Zh: '少 (shǎo · 4 nét)',
          col2Text: '多少 (duōshao)',
          meaningVi: 'Ít · Bao nhiêu',
          speakText: '多少',
        },
      ],
      drillTitleZh: '重点字词朗读',
      drillTitleVi: 'Bấm để nghe phát âm các từ vựng luyện viết:',
      drills: [
        { display: '读书', pinyin: 'dúshū', meaningVi: 'đọc sách', speakText: '读书' },
        { display: '几岁', pinyin: 'jǐ suì', meaningVi: 'mấy tuổi', speakText: '几岁' },
        { display: '吃饭', pinyin: 'chīfàn', meaningVi: 'ăn cơm', speakText: '吃饭' },
        { display: '妈妈', pinyin: 'māma', meaningVi: 'mẹ', speakText: '妈妈' },
        { display: '多少', pinyin: 'duōshao', meaningVi: 'bao nhiêu', speakText: '多少' },
      ],
    },
  ],

  listeningAudio: {
    trackLabel: '12-2',
    src: '/audio/hsk1-wb/12-2.mp3',
    titleVi: 'Audio phòng thu gốc SBT Bài 12 · Phần 2: Mô phỏng thi Nghe (Trang 087–089)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '好天气',
        transcriptPinyin: 'hǎo tiānqì',
        transcriptVi: 'Thời tiết đẹp',
        options: [
          {
            key: 'A',
            crop: {
              page: 87,
              x: 18.0,
              y: 57.1,
              w: 21.5,
              h: 8.8,
              alt: 'Bãi biển trời xanh mây trắng nắng đẹp (好天气)',
            },
          },
          {
            key: 'B',
            crop: {
              page: 87,
              x: 42.7,
              y: 57.1,
              w: 21.5,
              h: 8.8,
              alt: 'Thành phố mây đen âm u sắp mưa',
            },
          },
          {
            key: 'C',
            crop: {
              page: 87,
              x: 67.5,
              y: 57.1,
              w: 21.5,
              h: 8.8,
              alt: 'Phòng khách có điều hòa và ghế sofa',
            },
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        transcriptZh: '下大雪',
        transcriptPinyin: 'xià dà xuě',
        transcriptVi: 'Tuyết rơi to',
        options: [
          {
            key: 'A',
            crop: {
              page: 87,
              x: 18.0,
              y: 70.1,
              w: 21.5,
              h: 8.8,
              alt: 'Ngọn núi xanh phủ sương mù',
            },
          },
          {
            key: 'B',
            crop: {
              page: 87,
              x: 42.7,
              y: 70.1,
              w: 21.5,
              h: 8.8,
              alt: 'Cánh đồng hoa vàng rực dưới trời nắng',
            },
          },
          {
            key: 'C',
            crop: {
              page: 87,
              x: 67.5,
              y: 70.1,
              w: 21.5,
              h: 8.8,
              alt: 'Tuyết rơi dày phủ trắng cây cối (下大雪)',
            },
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        transcriptZh: '太冷了',
        transcriptPinyin: 'tài lěng le',
        transcriptVi: 'Lạnh quá rồi',
        options: [
          {
            key: 'A',
            crop: {
              page: 87,
              x: 18.0,
              y: 83.1,
              w: 21.5,
              h: 8.8,
              alt: 'Cô gái lau mồ hôi cầm chai nước giữa trời nóng',
            },
          },
          {
            key: 'B',
            crop: {
              page: 87,
              x: 42.7,
              y: 83.1,
              w: 21.5,
              h: 8.8,
              alt: 'Cô gái đội mũ len quàng khăn rét run giữa trời tuyết (太冷了)',
            },
          },
          {
            key: 'C',
            crop: {
              page: 87,
              x: 67.5,
              y: 83.1,
              w: 21.5,
              h: 8.8,
              alt: 'Người nằm thư giãn trên võng ngoài vườn',
            },
          },
        ],
        correctKey: 'B',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '今天天气怎么样？',
        promptPinyin: 'Jīntiān tiānqì zěnmeyàng?',
        promptVi: 'Thời tiết hôm nay thế nào?',
        options: [
          { key: 'A', zh: '在吃药', pinyin: 'zài chī yào', vi: 'Đang uống thuốc' },
          { key: 'B', zh: '有点儿', pinyin: 'yǒudiǎnr', vi: 'Hơi một chút' },
          { key: 'C', zh: '不太好', pinyin: 'bú tài hǎo', vi: 'Không tốt lắm' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        promptZh: '外边热吗？',
        promptPinyin: 'Wàibian rè ma?',
        promptVi: 'Bên ngoài có nóng không?',
        options: [
          { key: 'A', zh: '下雪了', pinyin: 'xià xuě le', vi: 'Tuyết rơi rồi' },
          { key: 'B', zh: '太热了', pinyin: 'tài rè le', vi: 'Nóng quá rồi' },
          { key: 'C', zh: '不喝水', pinyin: 'bù hē shuǐ', vi: 'Không uống nước' },
        ],
        correctKey: 'B',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: {
          page: 88,
          x: 24.5,
          y: 63.0,
          w: 18.5,
          h: 9.5,
          alt: 'Hai người bắt tay chào hỏi nhau (Ví dụ)',
        },
        captionVi: 'Bắt tay chào nhau (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 88,
          x: 66.5,
          y: 63.0,
          w: 15.0,
          h: 9.5,
          alt: 'Người đàn ông ôm vai rét run vì lạnh',
        },
        captionVi: 'Người đàn ông cảm thấy rất lạnh',
      },
      {
        key: 'C',
        crop: {
          page: 88,
          x: 22.8,
          y: 75.4,
          w: 21.6,
          h: 8.9,
          alt: 'Trời mưa to ngoài công viên cây xanh',
        },
        captionVi: 'Trời đang mưa rất to',
      },
      {
        key: 'D',
        crop: {
          page: 88,
          x: 63.8,
          y: 75.4,
          w: 21.6,
          h: 8.9,
          alt: 'Nữ bác sĩ mặc áo blouse trắng khám bệnh cho bệnh nhân',
        },
        captionVi: 'Bác sĩ khám bệnh cho bệnh nhân',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '医生，我的病怎么样？',
            pinyin: 'Yīshēng, wǒ de bìng zěnmeyàng?',
            vi: 'Bác sĩ ơi, bệnh của tôi thế nào rồi?',
          },
          {
            speaker: '女',
            zh: '没大问题，回家喝些热水吧。',
            pinyin: 'Méi dà wèntí, huí jiā hē xiē rè shuǐ ba.',
            vi: 'Không có vấn đề lớn đâu, về nhà uống thêm chút nước nóng nhé.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '下雨了。',
            pinyin: 'Xià yǔ le.',
            vi: 'Trời mưa rồi.',
          },
          {
            speaker: '男',
            zh: '对，雨还很大。',
            pinyin: 'Duì, yǔ hái hěn dà.',
            vi: 'Đúng vậy, mưa còn rất to nữa.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '太冷了，你不觉得冷吗？',
            pinyin: 'Tài lěng le, nǐ bù juéde lěng ma?',
            vi: 'Lạnh quá rồi, bạn không thấy lạnh sao?',
          },
          {
            speaker: '女',
            zh: '我不冷，你穿的衣服太少了。',
            pinyin: 'Wǒ bù lěng, nǐ chuān de yīfu tài shǎo le.',
            vi: 'Tôi không lạnh, quần áo bạn mặc ít quá đấy.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '妈妈没在家，今天去医院看医生了。',
        promptPinyin: 'Māma méi zài jiā, jīntiān qù yīyuàn kàn yīshēng le.',
        promptVi: 'Mẹ không có ở nhà, hôm nay đến bệnh viện khám bác sĩ rồi.',
        questionZh: '说话人的妈妈今天去医院做什么了？',
        questionPinyin: 'Shuōhuàrén de māma jīntiān qù yīyuàn zuò shénme le?',
        questionVi: 'Mẹ của người nói hôm nay đến bệnh viện làm gì?',
        options: [
          { key: 'A', zh: '看医生', pinyin: 'kàn yīshēng', vi: 'Khám bác sĩ' },
          { key: 'B', zh: '看朋友', pinyin: 'kàn péngyou', vi: 'Thăm bạn bè' },
          { key: 'C', zh: '看病人', pinyin: 'kàn bìngrén', vi: 'Thăm người bệnh' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        promptZh: '我昨天非常忙，今天白天不忙，在家休息了。',
        promptPinyin: 'Wǒ zuótiān fēicháng máng, jīntiān báitiān bù máng, zài jiā xiūxi le.',
        promptVi: 'Hôm qua tôi vô cùng bận, ban ngày hôm nay không bận nên nghỉ ngơi ở nhà.',
        questionZh: '说话人今天白天做什么了？',
        questionPinyin: 'Shuōhuàrén jīntiān báitiān zuò shénme le?',
        questionVi: 'Ban ngày hôm nay người nói đã làm gì?',
        options: [
          { key: 'A', zh: '工作', pinyin: 'gōngzuò', vi: 'Làm việc' },
          { key: 'B', zh: '休息', pinyin: 'xiūxi', vi: 'Nghỉ ngơi' },
          { key: 'C', zh: '读书', pinyin: 'dúshū', vi: 'Đọc sách' },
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
          page: 90,
          x: 28.5,
          y: 23.0,
          w: 14.5,
          h: 9.4,
          alt: 'Cô gái đang cầm sách đọc (Ví dụ)',
        },
        captionVi: 'Cô gái đang đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: {
          page: 90,
          x: 64.7,
          y: 23.2,
          w: 21.3,
          h: 8.8,
          alt: 'Con đường và hàng cây phủ đầy tuyết rơi',
        },
        captionVi: 'Trời có tuyết rơi phủ trắng đường phố',
      },
      {
        key: 'C',
        crop: {
          page: 90,
          x: 24.5,
          y: 35.2,
          w: 21.3,
          h: 8.8,
          alt: 'Ba người ngồi trên ghế sofa xem tivi buổi tối',
        },
        captionVi: 'Mọi người đang ngồi xem tivi',
      },
      {
        key: 'D',
        crop: {
          page: 90,
          x: 70.0,
          y: 35.2,
          w: 16.5,
          h: 8.8,
          alt: 'Cô bé bị ốm ngồi trên giường dùng khăn giấy lau mũi',
        },
        captionVi: 'Cô bé bị ốm trên giường',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '我女儿生病了。',
        sentencePinyin: "Wǒ nǚ'ér shēngbìng le.",
        sentenceVi: 'Con gái tôi bị ốm rồi.',
        correctKey: 'D',
      },
      {
        num: 12,
        sentenceZh: '今天天不太好，下雪了。',
        sentencePinyin: 'Jīntiān tiān bú tài hǎo, xià xuě le.',
        sentenceVi: 'Hôm nay trời không đẹp lắm, có tuyết rơi rồi.',
        correctKey: 'B',
      },
      {
        num: 13,
        sentenceZh: '12:00了，你们怎么还在看电视？',
        sentencePinyin: '12:00 le, nǐmen zěnme hái zài kàn diànshì?',
        sentenceVi: '12 giờ rồi, sao các bạn vẫn còn đang xem tivi thế?',
        correctKey: 'C',
      },
    ],

    part2Options: [
      { key: 'A', zh: '热水。', pinyin: 'Rè shuǐ.', vi: 'Nước nóng.' },
      { key: 'B', zh: '我病了。', pinyin: 'Wǒ bìng le.', vi: 'Tôi bị ốm rồi.' },
      { key: 'C', zh: '对。', pinyin: 'Duì.', vi: 'Đúng vậy.' },
      { key: 'D', zh: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', vi: 'Vâng, cảm ơn! (Ví dụ)' },
    ],

    part2: [
      {
        num: 14,
        zh: '你怎么了？',
        pinyin: 'Nǐ zěnme le?',
        vi: 'Bạn làm sao thế?',
        correctKey: 'B',
      },
      {
        num: 15,
        zh: '你想喝点儿什么？',
        pinyin: 'Nǐ xiǎng hē diǎnr shénme?',
        vi: 'Bạn muốn uống chút gì?',
        correctKey: 'A',
      },
      {
        num: 16,
        zh: '你开车了？',
        pinyin: 'Nǐ kāichē le?',
        vi: 'Bạn lái xe rồi à?',
        correctKey: 'C',
      },
    ],

    part3Options: [
      { key: 'A', zh: '冷', pinyin: 'lěng', vi: 'lạnh' },
      { key: 'B', zh: '生病', pinyin: 'shēngbìng', vi: 'bị ốm' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên (Ví dụ)' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '他（ ）了，没来上班。',
            pinyin: 'Tā ( ) le, méi lái shàngbān.',
            vi: 'Anh ấy ( ) rồi, không đến đi làm.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '外边雨大吗？',
            pinyin: 'Wàibian yǔ dà ma?',
            vi: 'Bên ngoài mưa có to không?',
          },
          {
            speaker: '女',
            zh: '很大，我觉得有点儿（ ）。',
            pinyin: 'Hěn dà, wǒ juéde yǒudiǎnr ( ).',
            vi: 'Rất to, tôi thấy hơi ( ).',
          },
        ],
        correctKey: 'A',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '昨天的天气很好，我和朋友们去外边玩了。',
        passagePinyin: 'Zuótiān de tiānqì hěn hǎo, wǒ hé péngyoumen qù wàibian wán le.',
        passageVi: 'Thời tiết hôm qua rất đẹp, tôi và các bạn đã ra ngoài chơi.',
        questionZh: '说话人觉得昨天：',
        questionPinyin: 'Shuōhuàrén juéde zuótiān:',
        questionVi: 'Người nói cảm thấy hôm qua:',
        options: [
          { key: 'A', zh: '天气好', pinyin: 'tiānqì hǎo', vi: 'Thời tiết đẹp' },
          { key: 'B', zh: '雨不大', pinyin: 'yǔ bú dà', vi: 'Mưa không to' },
          { key: 'C', zh: '有点儿冷', pinyin: 'yǒudiǎnr lěng', vi: 'Hơi lạnh' },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        passageZh: '老张去看病，医生说他要吃三天药。',
        passagePinyin: 'Lǎo Zhāng qù kànbìng, yīshēng shuō tā yào chī sān tiān yào.',
        passageVi: 'Ông Trương đi khám bệnh, bác sĩ nói ông ấy phải uống thuốc ba ngày.',
        questionZh: '医生说老张：',
        questionPinyin: 'Yīshēng shuō Lǎo Zhāng:',
        questionVi: 'Bác sĩ nói ông Trương:',
        options: [
          { key: 'A', zh: '要吃药', pinyin: 'yào chī yào', vi: 'Phải uống thuốc' },
          { key: 'B', zh: '要多睡觉', pinyin: 'yào duō shuìjiào', vi: 'Phải ngủ nhiều' },
          { key: 'C', zh: '要多喝水', pinyin: 'yào duō hē shuǐ', vi: 'Phải uống nhiều nước' },
        ],
        correctKey: 'A',
      },
    ],
  },
};
