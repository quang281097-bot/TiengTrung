import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 14: 我看了一个电影 (Trang 102–110 · Audio 14-1 & 14-2)
 * Nguồn: 新HSK教程1 学练手册 (New HSK Course 1 Workbook)
 * ============================================================================ */
export const HSK1_WB_L14_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 14,
  imageFolder: 'hsk1-wb-lesson14',
  titleZh: '我看了一个电影',
  titlePinyin: 'Wǒ kànle yí gè diànyǐng',
  titleEn: 'I watched a movie',
  titleVi: 'Tôi đã xem một bộ phim',
  pageRange: '102–110',

  /* --------------------------------------------------------------------------
   * SECTION A: 小语讲堂 (Trang 102–104 · Audio 14-1)
   * -------------------------------------------------------------------------- */
  classroomAudio: [
    {
      trackLabel: '14-1',
      src: '/audio/hsk1-wb/14-1.mp3',
      titleVi: 'Audio phòng thu gốc SBT Bài 14 · Tiểu Ngữ giảng đường: Ngữ âm (Trang 102–103)',
    },
  ],

  classroomBlocks: [
    {
      id: 'l14-pron-1',
      badge: '1',
      titleZh: '听音节，匹配词语。',
      titleEn: 'Listen to the syllable and match the word.',
      titleVi: 'Nghe âm tiết, ghép với từ ngữ tương ứng.',
      descZh: '听录音，根据听到的音节选择对应的词语，并大声朗读。',
      descVi: 'Nghe băng ghi âm (14-1), chọn từ ngữ tương ứng với âm tiết nghe được rồi đọc to.',
      tableHeaders: ['音节 (Âm tiết)', '词语 (Từ ngữ)'],
      tableRows: [
        {
          col1Zh: '（1）nǐ hǎo',
          col2Text: '你好',
          meaningVi: 'xin chào',
          speakText: '你好',
        },
        {
          col1Zh: '（2）méi guānxi',
          col2Text: '没关系',
          meaningVi: 'không sao đâu',
          speakText: '没关系',
        },
        {
          col1Zh: '（3）nánpéngyou',
          col2Text: '男朋友',
          meaningVi: 'bạn trai',
          speakText: '男朋友',
        },
        {
          col1Zh: '（4）bú kèqi',
          col2Text: '不客气',
          meaningVi: 'đừng khách sáo',
          speakText: '不客气',
        },
        {
          col1Zh: '（5）nǚ’ér',
          col2Text: '女儿',
          meaningVi: 'con gái',
          speakText: '女儿',
        },
        {
          col1Zh: '（6）hǎowánr',
          col2Text: '好玩儿',
          meaningVi: 'vui, thú vị',
          speakText: '好玩儿',
        },
      ],
    },
    {
      id: 'l14-pron-2',
      badge: '2',
      titleZh: '听辨句调',
      titleEn: 'Sentence Intonation Identification',
      titleVi: 'Nghe phân biệt ngữ điệu câu',
      descZh:
        '按照不同表述功能和语气划分，汉语句子一般分为陈述句、疑问句、感叹句和祈使句四类。陈述句叙述事实，句尾音调平或略下降；疑问句提出问题，除了特指问句，句尾音调多上扬；感叹句表达强烈的情感，句尾音调拉长或加重；祈使句发出请求或命令，句尾音调下降。',
      descVi:
        'Theo chức năng biểu đạt và ngữ khí, câu tiếng Trung thường chia thành 4 loại: câu trần thuật (kể sự thật, cuối câu ngang hoặc hơi xuống giọng), câu nghi vấn (đặt câu hỏi, trừ câu hỏi có từ để hỏi thì cuối câu thường lên giọng), câu cảm thán (bày tỏ cảm xúc mạnh, cuối câu kéo dài hoặc nhấn mạnh) và câu cầu khiến (yêu cầu hoặc mệnh lệnh, cuối câu xuống giọng).',
      listenPairsTitleZh:
        '听录音，辨别听到的是陈述句还是疑问句。陈述句用A标出，疑问句用B标出，并大声朗读。',
      listenPairsTitleVi:
        'Nghe băng ghi âm (14-1), phân biệt câu trần thuật (A) hay câu nghi vấn (B), rồi đọc to.',
      listenPairs: [
        {
          id: 'l14-int-1',
          numLabel: '(1) Nǐ shì xuéshēng ma',
          optionA: 'A 陈述句 (Câu trần thuật)',
          optionB: 'B 疑问句 (Câu nghi vấn)',
          correctOption: 'B',
          speakText: '你是学生吗？',
          speakPinyin: 'Nǐ shì xuéshēng ma?',
        },
        {
          id: 'l14-int-2',
          numLabel: '(2) Nǐ shì nǎ guó rén',
          optionA: 'A 陈述句 (Câu trần thuật)',
          optionB: 'B 疑问句 (Câu nghi vấn)',
          correctOption: 'B',
          speakText: '你是哪国人？',
          speakPinyin: 'Nǐ shì nǎ guó rén?',
        },
        {
          id: 'l14-int-3',
          numLabel: '(3) Wǒ jiào Lǐ Wén',
          optionA: 'A 陈述句 (Câu trần thuật)',
          optionB: 'B 疑问句 (Câu nghi vấn)',
          correctOption: 'A',
          speakText: '我叫李文。',
          speakPinyin: 'Wǒ jiào Lǐ Wén.',
        },
        {
          id: 'l14-int-4',
          numLabel: '(4) Jīntiān wǒ xiūxi',
          optionA: 'A 陈述句 (Câu trần thuật)',
          optionB: 'B 疑问句 (Câu nghi vấn)',
          correctOption: 'A',
          speakText: '今天我休息。',
          speakPinyin: 'Jīntiān wǒ xiūxi.',
        },
        {
          id: 'l14-int-5',
          numLabel: '(5) Shéi shì lǎoshī',
          optionA: 'A 陈述句 (Câu trần thuật)',
          optionB: 'B 疑问句 (Câu nghi vấn)',
          correctOption: 'B',
          speakText: '谁是老师？',
          speakPinyin: 'Shéi shì lǎoshī?',
        },
        {
          id: 'l14-int-6',
          numLabel: '(6) Wǒ xiǎng qù chāoshì mǎi dōngxi',
          optionA: 'A 陈述句 (Câu trần thuật)',
          optionB: 'B 疑问句 (Câu nghi vấn)',
          correctOption: 'A',
          speakText: '我想去超市买东西。',
          speakPinyin: 'Wǒ xiǎng qù chāoshì mǎi dōngxi.',
        },
      ],
    },
    {
      id: 'l14-hanzi',
      badge: '汉字',
      titleZh: '汉字书写（七）：学练合体字结构',
      titleEn: 'Chinese Character Writing (VII): Compound Character Structure Practice',
      titleVi: 'Tập viết chữ Hán (7): Luyện kết cấu chữ hợp thể',
      descZh:
        '学习合体字的四种结构类型（上下结构、上中下结构、半包围结构、全包围结构），并抄写字词。',
      descVi:
        'Làm quen 4 kiểu kết cấu chữ hợp thể (trên–dưới, trên–giữa–dưới, bán bao vây, bao vây toàn bộ) và luyện viết chữ, từ ngữ (Trang 103–104).',
      tableHeaders: ['结构类型 (Kiểu kết cấu)', '例字 (Chữ mẫu)'],
      tableRows: [
        {
          col1Zh: '上下结构 · Top–Bottom Structure',
          col2Text: '分 (fēn)',
          meaningVi: 'Kết cấu trên–dưới · phút, chia',
          speakText: '分',
        },
        {
          col1Zh: '上中下结构 · Top–Middle–Bottom Structure',
          col2Text: '爱 (ài)',
          meaningVi: 'Kết cấu trên–giữa–dưới · yêu, thích',
          speakText: '爱',
        },
        {
          col1Zh: '半包围结构 · Semi-Enclosed Structure',
          col2Text: '同 (tóng)',
          meaningVi: 'Kết cấu bán bao vây · cùng, giống',
          speakText: '同',
        },
        {
          col1Zh: '全包围结构 · Fully Enclosed Structure',
          col2Text: '国 (guó)',
          meaningVi: 'Kết cấu bao vây toàn bộ · đất nước, quốc gia',
          speakText: '国',
        },
      ],
      drillTitleZh: '2. 抄写字词 Character and Word Writing',
      drillTitleVi: '2. Tập chép chữ Hán và từ ngữ (Trang 104)',
      drills: [
        { display: '苹', pinyin: 'píng', meaningVi: 'bình (trong quả táo)', speakText: '苹' },
        { display: '苹果', pinyin: 'píngguǒ', meaningVi: 'quả táo', speakText: '苹果' },
        { display: '爱', pinyin: 'ài', meaningVi: 'yêu, thích', speakText: '爱' },
        { display: '爱读书', pinyin: 'ài dúshū', meaningVi: 'thích đọc sách', speakText: '爱读书' },
        { display: '病', pinyin: 'bìng', meaningVi: 'bệnh, ốm', speakText: '病' },
        { display: '看病', pinyin: 'kànbìng', meaningVi: 'khám bệnh', speakText: '看病' },
        { display: '回', pinyin: 'huí', meaningVi: 'về, trở về', speakText: '回' },
        { display: '回家', pinyin: 'huí jiā', meaningVi: 'về nhà', speakText: '回家' },
      ],
    },
  ],

  /* --------------------------------------------------------------------------
   * SECTION B: 模拟测练 (Trang 105–110 · Audio 14-2)
   * -------------------------------------------------------------------------- */
  listeningAudio: {
    trackLabel: '14-2',
    src: '/audio/hsk1-wb/14-2.mp3',
    titleVi: 'Audio phòng thu gốc SBT Bài 14 · Luyện đề mô phỏng: Nghe hiểu (Câu 1–10)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '不要说话',
        transcriptPinyin: 'Búyào shuōhuà',
        transcriptVi: 'Đừng nói chuyện',
        options: [
          {
            key: 'A',
            crop: {
              page: 105,
              x: 18.0,
              y: 57.5,
              w: 21.7,
              h: 9.0,
              alt: 'Người đàn ông đang viết bài tại bàn học',
            },
          },
          {
            key: 'B',
            crop: {
              page: 105,
              x: 42.8,
              y: 57.5,
              w: 21.7,
              h: 9.0,
              alt: 'Nhóm bạn ngồi trên sofa trò chuyện',
            },
          },
          {
            key: 'C',
            crop: {
              page: 105,
              x: 67.6,
              y: 57.5,
              w: 21.7,
              h: 9.0,
              alt: 'Người phụ nữ đặt ngón tay lên môi ra hiệu im lặng',
            },
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        transcriptZh: '写汉字',
        transcriptPinyin: 'Xiě Hànzì',
        transcriptVi: 'Viết chữ Hán',
        options: [
          {
            key: 'A',
            crop: {
              page: 105,
              x: 18.0,
              y: 70.6,
              w: 21.7,
              h: 9.0,
              alt: 'Cô gái ngồi đánh đàn ukulele',
            },
          },
          {
            key: 'B',
            crop: {
              page: 105,
              x: 42.8,
              y: 70.6,
              w: 21.7,
              h: 9.0,
              alt: 'Ba người cùng xem điện thoại tại quán cà phê',
            },
          },
          {
            key: 'C',
            crop: {
              page: 105,
              x: 67.6,
              y: 70.6,
              w: 21.7,
              h: 9.0,
              alt: 'Bàn tay cầm bút viết chữ Hán trên giấy ô ly',
            },
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        transcriptZh: '在火车上',
        transcriptPinyin: 'Zài huǒchē shang',
        transcriptVi: 'Trên tàu hỏa',
        options: [
          {
            key: 'A',
            crop: {
              page: 105,
              x: 18.0,
              y: 83.6,
              w: 21.7,
              h: 9.0,
              alt: 'Hai người đạp xe đạp trên đường rợp bóng cây',
            },
          },
          {
            key: 'B',
            crop: {
              page: 105,
              x: 42.8,
              y: 83.6,
              w: 21.7,
              h: 9.0,
              alt: 'Người đàn ông ngồi cạnh cửa sổ trên tàu hỏa',
            },
          },
          {
            key: 'C',
            crop: {
              page: 105,
              x: 67.6,
              y: 83.6,
              w: 21.7,
              h: 9.0,
              alt: 'Cô gái đeo tai nghe ngồi trên tàu điện ngầm',
            },
          },
        ],
        correctKey: 'B',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '这些汉字你都会写了吗？',
        promptPinyin: 'Zhèxiē Hànzì nǐ dōu huì xiě le ma?',
        promptVi: 'Những chữ Hán này bạn đều biết viết hết chưa?',
        options: [
          { key: 'A', zh: '都写', pinyin: 'dōu xiě', vi: 'đều viết' },
          { key: 'B', zh: '听见了', pinyin: 'tīngjiàn le', vi: 'nghe thấy rồi' },
          { key: 'C', zh: '都会写了', pinyin: 'dōu huì xiě le', vi: 'đều biết viết rồi' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        promptZh: '你下了班去哪里？',
        promptPinyin: 'Nǐ xiàle bān qù nǎlǐ?',
        promptVi: 'Tan làm bạn đi đâu?',
        options: [
          { key: 'A', zh: '学习', pinyin: 'xuéxí', vi: 'học tập' },
          { key: 'B', zh: '超市', pinyin: 'chāoshì', vi: 'siêu thị' },
          { key: 'C', zh: '买面包', pinyin: 'mǎi miànbāo', vi: 'mua bánh mì' },
        ],
        correctKey: 'B',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: {
          page: 106,
          x: 23.5,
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
          page: 106,
          x: 64.2,
          y: 63.2,
          w: 21.6,
          h: 9.0,
          alt: 'Người đàn ông đang viết chữ bên cạnh máy tính xách tay',
        },
        captionVi: 'Viết chữ Hán',
      },
      {
        key: 'C',
        crop: {
          page: 106,
          x: 23.3,
          y: 75.3,
          w: 21.6,
          h: 9.0,
          alt: 'Người đàn ông đeo tai nghe vươn vai thư giãn nghỉ ngơi',
        },
        captionVi: 'Nghỉ ngơi thư giãn',
      },
      {
        key: 'D',
        crop: {
          page: 106,
          x: 64.2,
          y: 75.3,
          w: 21.6,
          h: 9.0,
          alt: 'Cô gái ngồi trên tàu hỏa xem phim trên điện thoại',
        },
        captionVi: 'Xem phim trên điện thoại trên tàu hỏa',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '你在火车上睡觉了吗？',
            pinyin: 'Nǐ zài huǒchē shang shuìjiào le ma?',
            vi: 'Bạn có ngủ trên tàu hỏa không?',
          },
          {
            speaker: '女',
            zh: '没睡觉，我在手机上看了个电影。',
            pinyin: 'Méi shuìjiào, wǒ zài shǒujī shang kànle gè diànyǐng.',
            vi: 'Không ngủ, tôi đã xem một bộ phim trên điện thoại.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '你能写一下这两个汉字吗？',
            pinyin: 'Nǐ néng xiě yíxià zhè liǎng gè Hànzì ma?',
            vi: 'Bạn có thể viết thử hai chữ Hán này không?',
          },
          {
            speaker: '男',
            zh: '可以，我都会写。',
            pinyin: 'Kěyǐ, wǒ dōu huì xiě.',
            vi: 'Được chứ, tôi đều biết viết.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '我下班了，现在想休息一下。',
            pinyin: 'Wǒ xiàbān le, xiànzài xiǎng xiūxi yíxià.',
            vi: 'Tôi tan làm rồi, bây giờ muốn nghỉ ngơi một chút.',
          },
          {
            speaker: '女',
            zh: '好的，你休息吧。',
            pinyin: 'Hǎo de, nǐ xiūxi ba.',
            vi: 'Được rồi, bạn nghỉ ngơi đi.',
          },
        ],
        correctKey: 'C',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '下课后，我去了商店。',
        promptPinyin: 'Xiàkè hòu, wǒ qùle shāngdiàn.',
        promptVi: 'Sau khi tan học, tôi đã đến cửa hàng.',
        questionZh: '说话人什么时候去了商店？',
        questionPinyin: 'Shuōhuàrén shénme shíhou qùle shāngdiàn?',
        questionVi: 'Người nói đã đến cửa hàng vào lúc nào?',
        options: [
          { key: 'A', zh: '下课后', pinyin: 'xiàkè hòu', vi: 'sau khi tan học' },
          { key: 'B', zh: '上课前', pinyin: 'shàngkè qián', vi: 'trước khi vào học' },
          { key: 'C', zh: '回家后', pinyin: 'huí jiā hòu', vi: 'sau khi về nhà' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        promptZh: '弟弟有一只小狗，他还想要一只小猫。',
        promptPinyin: 'Dìdi yǒu yì zhī xiǎo gǒu, tā hái xiǎng yào yì zhī xiǎo māo.',
        promptVi: 'Em trai có một chú chó con, em ấy còn muốn có thêm một chú mèo con nữa.',
        questionZh: '说话人的弟弟有什么？',
        questionPinyin: 'Shuōhuàrén de dìdi yǒu shénme?',
        questionVi: 'Em trai của người nói có con gì?',
        options: [
          { key: 'A', zh: '小狗', pinyin: 'xiǎo gǒu', vi: 'chó con' },
          { key: 'B', zh: '小猫', pinyin: 'xiǎo māo', vi: 'mèo con' },
          { key: 'C', zh: '小狗和小猫', pinyin: 'xiǎo gǒu hé xiǎo māo', vi: 'chó con và mèo con' },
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
          page: 108,
          x: 25.0,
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
          page: 108,
          x: 63.3,
          y: 22.2,
          w: 21.6,
          h: 9.0,
          alt: 'Trên tàu hỏa có ông lão đang ngủ và cậu bé đang đọc sách',
        },
        captionVi: 'Trên tàu hỏa: người đọc sách, người ngủ',
      },
      {
        key: 'C',
        crop: {
          page: 108,
          x: 22.5,
          y: 34.5,
          w: 21.6,
          h: 9.0,
          alt: 'Người đàn ông bị ốm quấn chăn và lau mũi',
        },
        captionVi: 'Bị ốm ở nhà',
      },
      {
        key: 'D',
        crop: {
          page: 108,
          x: 63.3,
          y: 34.4,
          w: 21.6,
          h: 9.0,
          alt: 'Người phụ nữ vừa nấu ăn trong bếp vừa nghe điện thoại',
        },
        captionVi: 'Gọi điện mời bạn đến nhà',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '王先生今天生病了，没来上班。',
        sentencePinyin: 'Wáng xiānsheng jīntiān shēngbìng le, méi lái shàngbān.',
        sentenceVi: 'Ông Vương hôm nay bị ốm rồi, không đến làm việc.',
        correctKey: 'C',
      },
      {
        num: 12,
        sentenceZh: '火车上，有的人在读书，有的人在睡觉。',
        sentencePinyin: 'Huǒchē shang, yǒude rén zài dúshū, yǒude rén zài shuìjiào.',
        sentenceVi: 'Trên tàu hỏa, có người đang đọc sách, có người đang ngủ.',
        correctKey: 'B',
      },
      {
        num: 13,
        sentenceZh: '喂，他们都来我家了，你也来吧。',
        sentencePinyin: 'Wèi, tāmen dōu lái wǒ jiā le, nǐ yě lái ba.',
        sentenceVi: 'Alô, họ đều đến nhà tôi rồi, bạn cũng đến đi nhé.',
        correctKey: 'D',
      },
    ],

    part2Options: [
      {
        key: 'A',
        zh: '是的，我睡了一觉。',
        pinyin: 'Shì de, wǒ shuìle yí jiào.',
        vi: 'Đúng vậy, tôi đã ngủ một giấc.',
      },
      {
        key: 'B',
        zh: '我们都去了。',
        pinyin: 'Wǒmen dōu qù le.',
        vi: 'Chúng tôi đều đã đi rồi.',
      },
      {
        key: 'C',
        zh: '写字、看书、吃饭。',
        pinyin: 'Xiě zì, kàn shū, chī fàn.',
        vi: 'Viết chữ, đọc sách, ăn cơm.',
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
        zh: '谁去学校了？',
        pinyin: 'Shéi qù xuéxiào le?',
        vi: 'Ai đã đến trường rồi?',
        correctKey: 'B',
      },
      {
        num: 15,
        zh: '你下午没去医院吗？',
        pinyin: 'Nǐ xiàwǔ méi qù yīyuàn ma?',
        vi: 'Buổi chiều bạn không đi bệnh viện à?',
        correctKey: 'A',
      },
      {
        num: 16,
        zh: '你今天上午都忙了些什么？',
        pinyin: 'Nǐ jīntiān shàngwǔ dōu mángle xiē shénme?',
        vi: 'Sáng nay bạn đã bận những việc gì vậy?',
        correctKey: 'C',
      },
    ],

    part3Options: [
      { key: 'A', zh: '都', pinyin: 'dōu', vi: 'đều' },
      { key: 'B', zh: '茶', pinyin: 'chá', vi: 'trà' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '我喝了一杯（　）。',
            pinyin: 'Wǒ hēle yì bēi ( ).',
            vi: 'Tôi đã uống một tách ( ).',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '上课了，请大家不要说话。',
            pinyin: 'Shàngkè le, qǐng dàjiā búyào shuōhuà.',
            vi: 'Vào học rồi, mời mọi người đừng nói chuyện.',
          },
          {
            speaker: '女',
            zh: '好的，老师，我们（　）不说话了。',
            pinyin: 'Hǎo de, lǎoshī, wǒmen ( ) bù shuōhuà le.',
            vi: 'Vâng thưa thầy, chúng em ( ) không nói chuyện nữa ạ.',
          },
        ],
        correctKey: 'A',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '服务员，我想问一下，我们的房间号是多少？',
        passagePinyin: 'Fúwùyuán, wǒ xiǎng wèn yíxià, wǒmen de fángjiānhào shì duōshao?',
        passageVi: 'Nhân viên phục vụ ơi, tôi muốn hỏi một chút, số phòng của chúng tôi là bao nhiêu?',
        questionZh: '说话人想知道什么？',
        questionPinyin: 'Shuōhuàrén xiǎng zhīdào shénme?',
        questionVi: 'Người nói muốn biết điều gì?',
        options: [
          { key: 'A', zh: '时间', pinyin: 'shíjiān', vi: 'thời gian' },
          { key: 'B', zh: '电话号', pinyin: 'diànhuàhào', vi: 'số điện thoại' },
          { key: 'C', zh: '房间号', pinyin: 'fángjiānhào', vi: 'số phòng' },
        ],
        correctKey: 'C',
      },
      {
        num: 20,
        passageZh: '儿子和女儿都上小学了，他们会写很多字了。',
        passagePinyin: 'Érzi hé nǚ’ér dōu shàng xiǎoxué le, tāmen huì xiě hěn duō zì le.',
        passageVi: 'Con trai và con gái đều đã học tiểu học rồi, chúng đã biết viết rất nhiều chữ rồi.',
        questionZh: '说话人的两个孩子是：',
        questionPinyin: 'Shuōhuàrén de liǎng gè háizi shì:',
        questionVi: 'Hai người con của người nói là:',
        options: [
          { key: 'A', zh: '小学生', pinyin: 'xiǎoxuéshēng', vi: 'học sinh tiểu học' },
          { key: 'B', zh: '中学生', pinyin: 'zhōngxuéshēng', vi: 'học sinh trung học' },
          { key: 'C', zh: '大学生', pinyin: 'dàxuéshēng', vi: 'sinh viên đại học' },
        ],
        correctKey: 'A',
      },
    ],
  },
};
