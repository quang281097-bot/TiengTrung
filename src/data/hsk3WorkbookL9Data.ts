import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L9_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 9,
  imageFolder: 'hsk3-wb-lesson9',
  titleZh: '打不好没关系',
  titlePinyin: 'Dǎ bu hǎo méi guānxi',
  titleEn: "It doesn't matter if you don't play well",
  titleVi: 'Đánh không giỏi cũng không sao',
  pageRange: '075–084',
  audioSrc: '/audio/hsk3-wb/lesson-09.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 9 (Câu 1–10 · Trang 78–79)',

  /* ===================== Section A: 小语讲堂 (Trang 075–077) ===================== */
  similarPair: {
    charA: '爱',
    charAPinyin: 'ài',
    charB: '受',
    charBPinyin: 'shòu',
    diffHintVi:
      '“爱” (yêu, thích) ở phía dưới bộ Mịch (冖) là chữ Hữu (友 — bạn bè), còn “受” (nhận, chịu) ở phía dưới bộ Mịch (冖) là chữ Hựu (又 — bàn tay đón nhận).',
    wordsA: ['爱', '爱好', '爱人'],
    sentenceA: '你有什么爱好？',
    sentenceAVi: 'Bạn có sở thích gì?',
    wordsB: ['受', '受到'],
    sentenceB: '我受到姐姐的影响，也喜欢拍照了。',
    sentenceBVi: 'Tôi chịu ảnh hưởng của chị gái nên cũng thích chụp ảnh rồi.',
  },

  polyphonic: {
    char: '几',
    readings: [
      {
        wordZh: '几个',
        pinyin: 'jǐ gè',
        meaningVi: 'vài, mấy',
        sentenceZh: '为了准备篮球比赛，我们几个每天都练习。',
        sentenceVi: 'Để chuẩn bị cho trận đấu bóng rổ, mấy đứa chúng tôi ngày nào cũng luyện tập.',
      },
      {
        wordZh: '几乎',
        pinyin: 'jīhū',
        meaningVi: 'hầu như, gần như',
        sentenceZh: '天太黑了，我几乎看不见前面的路。',
        sentenceVi: 'Trời tối quá rồi, tôi hầu như không nhìn thấy con đường phía trước.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '比赛与成绩',
      themeEn: 'Competition and Results',
      themeVi: 'Thi đấu và thành tích',
      words: [
        '比赛',
        '奥运会',
        '运动会',
        '运动员',
        '球场',
        '体育馆',
        '练',
        '练习',
        '参加',
        '受到',
        '受',
        '影响',
        '得到',
        '得',
        '成绩',
        '得分',
        '分',
        '名单',
      ],
    },
    {
      themeZh: '运动与锻炼',
      themeEn: 'Sports and Exercise',
      themeVi: 'Thể thao và rèn luyện',
      words: ['体育', '运动', '锻炼', '网球', '羽毛球', '篮球', '足球', '跑步', '跑', '跳舞', '爬山'],
    },
  ],

  wordBankDetails: [
    {
      zh: '受',
      pinyin: 'shòu',
      pos: 'v.',
      meaningVi: 'nhận, chịu',
      collocationZh: '受影响',
      exampleZh: '选择朋友很重要，因为我们会受他们的影响。',
      dialogueA: '听说很多中国人都喜欢看这个电影。',
      dialogueB: '对，这个电影在中国很受欢迎。',
    },
    {
      zh: '得',
      pinyin: 'dé',
      pos: 'v.',
      meaningVi: 'đạt được, giành được',
      collocationZh: '得第一',
      exampleZh: '为了得第一，她每天都练习很久。',
      dialogueA: '你怎么这么高兴？',
      dialogueB: '今天上体育课，我跑得最快，得了第一名。',
    },
    {
      zh: '分',
      pinyin: 'fēn',
      pos: 'v.',
      meaningVi: 'chia, phân phát',
      collocationZh: '分给朋友',
      exampleZh: '这些东西，你打算怎么分给大家？',
      dialogueA: '这么多吃的，我一个人吃不完。',
      dialogueB: '那咱们分一下吧，我拿走一半，可以吗？',
    },
    {
      zh: '分',
      pinyin: 'fēn',
      pos: 'n.',
      meaningVi: 'điểm (số điểm)',
      collocationZh: '100分',
      exampleZh: '这次考试，你考了多少分？',
      dialogueA: '我得了90分，你呢？',
      dialogueB: '我跟你一样，也是90分。',
    },
    {
      zh: '名单',
      pinyin: 'míngdān',
      pos: 'n.',
      meaningVi: 'danh sách tên',
      collocationZh: '运动员名单',
      exampleZh: '这是参加这次运动会的学生名单。',
      dialogueA: '你有咱们班学生的名单吗？',
      dialogueB: '有，我拿给您。',
    },
  ],

  /* ===================== Section B: 模拟测练 (Trang 078–084) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 78, x: 147, y: 290, w: 126, h: 72, alt: 'Các bạn nam đang đá bóng trên sân' },
        captionVi: 'Đá bóng trên sân',
      },
      {
        key: 'B',
        crop: { page: 78, x: 386, y: 290, w: 129, h: 72, alt: 'Vận động viên đang chạy trên đường đua sân vận động' },
        captionVi: 'Vận động viên chạy thi',
      },
      {
        key: 'C',
        crop: { page: 78, x: 147, y: 388, w: 126, h: 72, alt: 'Nam sinh vui mừng xem bài thi trong lớp học' },
        captionVi: 'Hài lòng với kết quả thi',
      },
      {
        key: 'D',
        crop: { page: 78, x: 420, y: 390, w: 72, h: 72, alt: 'Người phụ nữ nghe điện thoại (Ví dụ)' },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],

    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '这次考试的成绩怎么样？',
            pinyin: 'Zhè cì kǎoshì de chéngjì zěnmeyàng?',
            vi: 'Thành tích kỳ thi lần này thế nào?',
          },
          {
            speaker: '男',
            zh: '考得不错，我非常满意。',
            pinyin: 'Kǎo de búcuò, wǒ fēicháng mǎnyì.',
            vi: 'Thi khá tốt, tôi rất hài lòng.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '你们班的男生怎么都没在教室？',
            pinyin: 'Nǐmen bān de nánshēng zěnme dōu méi zài jiàoshì?',
            vi: 'Sao con trai lớp bạn chẳng ai ở trong lớp thế?',
          },
          {
            speaker: '女',
            zh: '他们都在球场踢球呢。',
            pinyin: 'Tāmen dōu zài qiúchǎng tīqiú ne.',
            vi: 'Họ đều đang đá bóng ngoài sân ấy.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '你看，那是我最喜欢的运动员。',
            pinyin: 'Nǐ kàn, nà shì wǒ zuì xǐhuan de yùndòngyuán.',
            vi: 'Bạn nhìn kìa, đó là vận động viên tôi thích nhất.',
          },
          {
            speaker: '男',
            zh: '比赛结束以后，咱们找他拍张照吧。',
            pinyin: 'Bǐsài jiéshù yǐhòu, zánmen zhǎo tā pāi zhāng zhào ba.',
            vi: 'Sau khi trận đấu kết thúc, chúng mình tìm anh ấy chụp một tấm ảnh nhé.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part2: [
      {
        num: 4,
        lines: [
          {
            speaker: '男',
            zh: '你昨晚看比赛了吗？得分是多少？',
            pinyin: 'Nǐ zuówǎn kàn bǐsài le ma? Défēn shì duōshao?',
            vi: 'Tối qua bạn có xem trận đấu không? Tỉ số là bao nhiêu?',
          },
          {
            speaker: '女',
            zh: '不知道怎么回事，球员总是踢不进去，我越看越着急，看了一半就没看了。',
            pinyin: 'Bù zhīdào zěnme huí shì, qiúyuán zǒngshì tī bu jìnqù, wǒ yuè kàn yuè zháojí, kànle yíbàn jiù méi kàn le.',
            vi: 'Không hiểu sao các cầu thủ cứ sút mãi không vào, tôi càng xem càng sốt ruột, xem được một nửa là không xem nữa.',
          },
        ],
        questionZh: '关于女的，可以知道什么？',
        questionPinyin: 'Guānyú nǚde, kěyǐ zhīdào shénme?',
        questionVi: 'Về người nữ, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '球踢得不好', pinyin: 'qiú tī de bù hǎo', vi: 'Đá bóng không giỏi' },
          { key: 'B', zh: '没看完比赛', pinyin: 'méi kànwán bǐsài', vi: 'Chưa xem hết trận đấu' },
          { key: 'C', zh: '现在很着急', pinyin: 'xiànzài hěn zháojí', vi: 'Bây giờ rất sốt ruột' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '我好多天没看到你了，你是去旅游了吗？',
            pinyin: 'Wǒ hǎo duō tiān méi kàndào nǐ le, nǐ shì qù lǚyóu le ma?',
            vi: 'Mấy hôm nay tôi không thấy bạn, bạn đi du lịch à?',
          },
          {
            speaker: '男',
            zh: '没有，我出国比赛了，昨天晚上才回家。',
            pinyin: 'Méiyǒu, wǒ chūguó bǐsài le, zuótiān wǎnshang cái huíjiā.',
            vi: 'Không, tôi ra nước ngoài thi đấu, tối hôm qua mới về nhà.',
          },
        ],
        questionZh: '男的这些天为什么不在家？',
        questionPinyin: 'Nánde zhèxiē tiān wèishénme bú zài jiā?',
        questionVi: 'Tại sao mấy ngày nay người nam không có ở nhà?',
        options: [
          { key: 'A', zh: '去旅游了', pinyin: 'qù lǚyóu le', vi: 'Đi du lịch rồi' },
          { key: 'B', zh: '在公司工作', pinyin: 'zài gōngsī gōngzuò', vi: 'Làm việc ở công ty' },
          { key: 'C', zh: '出国比赛了', pinyin: 'chūguó bǐsài le', vi: 'Ra nước ngoài thi đấu rồi' },
        ],
        correctKey: 'C',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '还有一个星期就要参加运动会了，我真紧张。',
            pinyin: 'Hái yǒu yígè xīngqī jiù yào cānjiā yùndònghuì le, wǒ zhēn jǐnzhāng.',
            vi: 'Còn một tuần nữa là phải tham gia đại hội thể thao rồi, tôi căng thẳng quá.',
          },
          {
            speaker: '女',
            zh: '别担心，你网球打得不错。',
            pinyin: 'Bié dānxīn, nǐ wǎngqiú dǎ de búcuò.',
            vi: 'Đừng lo, bạn đánh quần vợt khá tốt mà.',
          },
          {
            speaker: '男',
            zh: '我一比赛就紧张，一紧张就打不好。',
            pinyin: 'Wǒ yì bǐsài jiù jǐnzhāng, yì jǐnzhāng jiù dǎ bu hǎo.',
            vi: 'Tôi cứ thi đấu là căng thẳng, hễ căng thẳng là đánh không tốt.',
          },
          {
            speaker: '女',
            zh: '别想太多，注意打好每一个球，这样就能得到好成绩。',
            pinyin: 'Bié xiǎng tài duō, zhùyì dǎhǎo měi yígè qiú, zhèyàng jiù néng dédào hǎo chéngjì.',
            vi: 'Đừng nghĩ nhiều quá, tập trung đánh tốt từng đường bóng một, như vậy sẽ đạt được thành tích tốt thôi.',
          },
        ],
        questionZh: '女的让男的怎么做？',
        questionPinyin: 'Nǚde ràng nánde zěnme zuò?',
        questionVi: 'Người nữ bảo người nam làm như thế nào?',
        options: [
          { key: 'A', zh: '注意打球', pinyin: 'zhùyì dǎqiú', vi: 'Chú ý đánh bóng' },
          { key: 'B', zh: '别去比赛了', pinyin: 'bié qù bǐsài le', vi: 'Đừng đi thi đấu nữa' },
          { key: 'C', zh: '现在多练习', pinyin: 'xiànzài duō liànxí', vi: 'Bây giờ luyện tập nhiều hơn' },
        ],
        correctKey: 'A',
      },
    ],

    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '我昨天看了奥运会100米短跑比赛，真是太好看了，没想到中国运动员跑得那么快。',
            pinyin: 'Wǒ zuótiān kànle Àoyùnhuì yìbǎi mǐ duǎnpǎo bǐsài, zhēn shì tài hǎokàn le, méi xiǎngdào Zhōngguó yùndòngyuán pǎo de nàme kuài.',
            vi: 'Hôm qua tôi xem cuộc thi chạy nước rút 100 mét ở Thế vận hội, thật sự quá hấp dẫn, không ngờ vận động viên Trung Quốc chạy nhanh đến thế.',
          },
        ],
        questionZh: '说话人昨天做什么了？',
        questionPinyin: 'Shuōhuàrén zuótiān zuò shénme le?',
        questionVi: 'Hôm qua người nói đã làm gì?',
        options: [
          { key: 'A', zh: '跑步', pinyin: 'pǎobù', vi: 'Chạy bộ' },
          { key: 'B', zh: '参加比赛', pinyin: 'cānjiā bǐsài', vi: 'Tham gia thi đấu' },
          { key: 'C', zh: '看奥运会', pinyin: 'kàn Àoyùnhuì', vi: 'Xem Thế vận hội' },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            zh: '这个星期六，丽丽不能跟我们去打网球了。她准备参加学校的唱歌比赛，周六她想练习一下。',
            pinyin: 'Zhège xīngqīliù, Lìli bù néng gēn wǒmen qù dǎ wǎngqiú le. Tā zhǔnbèi cānjiā xuéxiào de chànggē bǐsài, zhōuliù tā xiǎng liànxí yíxià.',
            vi: 'Thứ Bảy tuần này, Lệ Lệ không thể đi đánh quần vợt cùng chúng ta được rồi. Cô ấy chuẩn bị tham gia cuộc thi hát của trường, thứ Bảy cô ấy muốn luyện tập một chút.',
          },
        ],
        questionZh: '丽丽星期六要做什么？',
        questionPinyin: 'Lìli xīngqīliù yào zuò shénme?',
        questionVi: 'Thứ Bảy Lệ Lệ định làm gì?',
        options: [
          { key: 'A', zh: '练唱歌', pinyin: 'liàn chànggē', vi: 'Tập hát' },
          { key: 'B', zh: '打网球', pinyin: 'dǎ wǎngqiú', vi: 'Đánh quần vợt' },
          { key: 'C', zh: '参加唱歌比赛', pinyin: 'cānjiā chànggē bǐsài', vi: 'Tham gia cuộc thi hát' },
        ],
        correctKey: 'A',
      },
      {
        num: 9,
        lines: [
          {
            zh: '我女儿从小就喜欢体育运动，游泳、踢球、打球，什么都会。每天下课以后，她都要去体育馆运动一会儿。她还很喜欢参加比赛，几乎每次比赛都能得到好成绩。运动让她身体健康，而且每天都很快乐。',
            pinyin: 'Wǒ nǚ’ér cóngxiǎo jiù xǐhuan tǐyù yùndòng, yóuyǒng, tīqiú, dǎqiú, shénme dōu huì. Měitiān xiàkè yǐhòu, tā dōu yào qù tǐyùguǎn yùndòng yíhuìr. Tā hái hěn xǐhuan cānjiā bǐsài, jīhū měi cì bǐsài dōu néng dédào hǎo chéngjì. Yùndòng ràng tā shēntǐ jiànkāng, érqiě měitiān dōu hěn kuàilè.',
            vi: 'Con gái tôi từ nhỏ đã thích thể dục thể thao, bơi lội, đá bóng, đánh bóng, môn gì cũng biết. Mỗi ngày sau giờ học, con bé đều đến nhà thi đấu vận động một lúc. Con bé còn rất thích tham gia thi đấu, hầu như lần thi nào cũng đạt thành tích tốt. Vận động giúp cơ thể con bé khỏe mạnh, hơn nữa ngày nào cũng rất vui vẻ.',
          },
        ],
        questionZh: '说话人的女儿每天下课后要做什么？',
        questionPinyin: 'Shuōhuàrén de nǚ’ér měitiān xiàkè hòu yào zuò shénme?',
        questionVi: 'Con gái của người nói mỗi ngày sau giờ học phải làm gì?',
        options: [
          { key: 'A', zh: '运动', pinyin: 'yùndòng', vi: 'Vận động / tập thể dục' },
          { key: 'B', zh: '去商场', pinyin: 'qù shāngchǎng', vi: 'Đi trung tâm thương mại' },
          { key: 'C', zh: '参加比赛', pinyin: 'cānjiā bǐsài', vi: 'Tham gia thi đấu' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        lines: [
          {
            zh: '我女儿从小就喜欢体育运动，游泳、踢球、打球，什么都会。每天下课以后，她都要去体育馆运动一会儿。她还很喜欢参加比赛，几乎每次比赛都能得到好成绩。运动让她身体健康，而且每天都很快乐。',
            pinyin: 'Wǒ nǚ’ér cóngxiǎo jiù xǐhuan tǐyù yùndòng, yóuyǒng, tīqiú, dǎqiú, shénme dōu huì. Měitiān xiàkè yǐhòu, tā dōu yào qù tǐyùguǎn yùndòng yíhuìr. Tā hái hěn xǐhuan cānjiā bǐsài, jīhū měi cì bǐsài dōu néng dédào hǎo chéngjì. Yùndòng ràng tā shēntǐ jiànkāng, érqiě měitiān dōu hěn kuàilè.',
            vi: 'Con gái tôi từ nhỏ đã thích thể dục thể thao, bơi lội, đá bóng, đánh bóng, môn gì cũng biết. Mỗi ngày sau giờ học, con bé đều đến nhà thi đấu vận động một lúc. Con bé còn rất thích tham gia thi đấu, hầu như lần thi nào cũng đạt thành tích tốt. Vận động giúp cơ thể con bé khỏe mạnh, hơn nữa ngày nào cũng rất vui vẻ.',
          },
        ],
        questionZh: '关于说话人的女儿，可以知道什么？',
        questionPinyin: 'Guānyú shuōhuàrén de nǚ’ér, kěyǐ zhīdào shénme?',
        questionVi: 'Về con gái của người nói, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '爱唱歌跳舞', pinyin: 'ài chànggē tiàowǔ', vi: 'Thích ca hát nhảy múa' },
          { key: 'B', zh: '不喜欢运动', pinyin: 'bù xǐhuan yùndòng', vi: 'Không thích vận động' },
          { key: 'C', zh: '喜欢参加比赛', pinyin: 'xǐhuan cānjiā bǐsài', vi: 'Thích tham gia thi đấu' },
        ],
        correctKey: 'C',
      },
    ],
  },

  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '我有点儿不舒服，就先回来了。',
        pinyin: 'Wǒ yǒudiǎnr bù shūfu, jiù xiān huílai le.',
        vi: 'Tôi thấy trong người hơi không khỏe nên về trước rồi.',
      },
      {
        key: 'B',
        zh: '晚上还要开车呢，来杯饮料吧。',
        pinyin: 'Wǎnshang hái yào kāichē ne, lái bēi yǐnliào ba.',
        vi: 'Buổi tối còn phải lái xe nữa, cho tôi một ly nước ngọt đi.',
      },
      {
        key: 'C',
        zh: '他搬家了，现在住的地方离公司很远。',
        pinyin: 'Tā bānjiā le, xiànzài zhù de dìfang lí gōngsī hěn yuǎn.',
        vi: 'Anh ấy chuyển nhà rồi, chỗ ở hiện tại cách công ty rất xa.',
      },
      {
        key: 'D',
        zh: '真的吗？那我多做一些练习，希望能考好。',
        pinyin: 'Zhēn de ma? Nà wǒ duō zuò yìxiē liànxí, xīwàng néng kǎohǎo.',
        vi: 'Thật không? Thế thì tôi làm thêm nhiều bài tập, hy vọng có thể thi tốt.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Đương nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển tàu điện ngầm.',
      },
      {
        key: 'F',
        zh: '是啊，从南边走到北边要一个小时呢。',
        pinyin: 'Shì a, cóng nánbian zǒu dào běibian yào yígè xiǎoshí ne.',
        vi: 'Đúng vậy, đi bộ từ phía nam sang phía bắc mất cả một tiếng đấy.',
      },
    ],

    part1: [
      {
        num: 11,
        zh: '你们的校园真大啊！',
        pinyin: 'Nǐmen de xiàoyuán zhēn dà a!',
        vi: 'Khuôn viên trường các bạn rộng thật đấy!',
        correctKey: 'F',
      },
      {
        num: 12,
        zh: '大家都去上体育课了，你怎么没去？',
        pinyin: 'Dàjiā dōu qù shàng tǐyùkè le, nǐ zěnme méi qù?',
        vi: 'Mọi người đều đi học tiết thể dục rồi, sao bạn không đi?',
        correctKey: 'A',
      },
      {
        num: 13,
        zh: '小李最近经常迟到，你知道怎么回事吗？',
        pinyin: 'Xiǎo Lǐ zuìjìn jīngcháng chídào, nǐ zhīdào zěnme huí shì ma?',
        vi: 'Tiểu Lý dạo này thường xuyên đi muộn, bạn có biết chuyện gì không?',
        correctKey: 'C',
      },
      {
        num: 14,
        zh: '菜点好了，你想喝点儿什么？来瓶啤酒？',
        pinyin: 'Cài diǎnhǎo le, nǐ xiǎng hē diǎnr shénme? Lái píng píjiǔ?',
        vi: 'Gọi món xong rồi, bạn muốn uống chút gì? Làm chai bia nhé?',
        correctKey: 'B',
      },
      {
        num: 15,
        zh: '如果你这次考试能得到好成绩，我就送你一个相机。',
        pinyin: 'Rúguǒ nǐ zhè cì kǎoshì néng dédào hǎo chéngjì, wǒ jiù sòng nǐ yígè xiàngjī.',
        vi: 'Nếu kỳ thi lần này con đạt thành tích tốt, bố sẽ tặng con một chiếc máy ảnh.',
        correctKey: 'D',
      },
    ],

    part2WordBank: [
      { key: 'A', zh: '卡', pinyin: 'kǎ', vi: 'thẻ' },
      { key: 'B', zh: '只是', pinyin: 'zhǐshì', vi: 'chỉ là, chỉ có điều' },
      { key: 'C', zh: '网球', pinyin: 'wǎngqiú', vi: 'quần vợt' },
      { key: 'D', zh: '练习', pinyin: 'liànxí', vi: 'luyện tập' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày' },
      { key: 'F', zh: '运动会', pinyin: 'yùndònghuì', vi: 'đại hội thể thao' },
    ],

    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '老师让我们参加完（ ）回教室。',
            pinyin: 'Lǎoshī ràng wǒmen cānjiāwán ( ) huí jiàoshì.',
            vi: 'Thầy giáo bảo chúng tôi tham gia xong ( ) thì quay về lớp học.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 17,
        lines: [
          {
            zh: '我听得懂中国人说话，（ ）看不懂汉字。',
            pinyin: 'Wǒ tīng de dǒng Zhōngguórén shuōhuà, ( ) kàn bu dǒng Hànzì.',
            vi: 'Tôi nghe hiểu người Trung Quốc nói chuyện, ( ) không đọc hiểu chữ Hán.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            zh: '很多事情都是这样：（ ）得越多，得到的成绩就会越好。',
            pinyin: 'Hěn duō shìqing dōu shì zhèyàng: ( ) de yuè duō, dédào de chéngjì jiù huì yuè hǎo.',
            vi: 'Rất nhiều việc đều như vậy: ( ) càng nhiều thì thành tích đạt được sẽ càng tốt.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你会打（ ）吗？',
            pinyin: 'Nǐ huì dǎ ( ) ma?',
            vi: 'Bạn biết chơi ( ) không?',
          },
          {
            speaker: 'B',
            zh: '我不会打，但是我经常去看比赛。',
            pinyin: 'Wǒ bú huì dǎ, dànshì wǒ jīngcháng qù kàn bǐsài.',
            vi: 'Tôi không biết chơi, nhưng tôi thường xuyên đi xem thi đấu.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '张老师，还您公交（ ），谢谢您。',
            pinyin: 'Zhāng lǎoshī, huán nín gōngjiāo ( ), xièxie nín.',
            vi: 'Thầy Trương, em trả thầy ( ) xe buýt, cảm ơn thầy ạ.',
          },
          {
            speaker: 'B',
            zh: '别客气。我有两张，如果以后忘带了，就告诉我。',
            pinyin: 'Bié kèqi. Wǒ yǒu liǎng zhāng, rúguǒ yǐhòu wàng dài le, jiù gàosu wǒ.',
            vi: 'Đừng khách sáo. Thầy có hai chiếc, sau này nếu quên mang thì cứ nói với thầy.',
          },
        ],
        correctKey: 'A',
      },
    ],

    part3: [
      {
        num: 21,
        passageZh: '儿子最近天天上网看电影，影响了学习成绩，我和妻子都很着急。',
        passagePinyin: 'Érzi zuìjìn tiāntiān shàngwǎng kàn diànyǐng, yǐngxiǎngle xuéxí chéngjì, wǒ hé qīzi dōu hěn zháojí.',
        passageVi: 'Con trai dạo này ngày nào cũng lên mạng xem phim, ảnh hưởng đến kết quả học tập, tôi và vợ đều rất lo lắng.',
        questionZh: '关于儿子，可以知道什么？',
        questionPinyin: 'Guānyú érzi, kěyǐ zhīdào shénme?',
        questionVi: 'Về người con trai, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '很着急', pinyin: 'hěn zháojí', vi: 'Rất lo lắng' },
          { key: 'B', zh: '不喜欢看电影', pinyin: 'bù xǐhuan kàn diànyǐng', vi: 'Không thích xem phim' },
          { key: 'C', zh: '最近总是上网', pinyin: 'zuìjìn zǒngshì shàngwǎng', vi: 'Dạo này lúc nào cũng lên mạng' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh: '大家注意，山路越来越难走，都小心一点儿。大家可以穿上大衣，因为越高越冷，别感冒了。',
        passagePinyin: 'Dàjiā zhùyì, shānlù yuèláiyuè nán zǒu, dōu xiǎoxīn yìdiǎnr. Dàjiā kěyǐ chuānshàng dàyī, yīnwèi yuè gāo yuè lěng, bié gǎnmào le.',
        passageVi: 'Mọi người chú ý, đường núi càng ngày càng khó đi, đều cẩn thận một chút. Mọi người có thể mặc áo khoác vào vì càng lên cao càng lạnh, đừng để bị cảm.',
        questionZh: '他们在做什么？',
        questionPinyin: 'Tāmen zài zuò shénme?',
        questionVi: 'Họ đang làm gì?',
        options: [
          { key: 'A', zh: '爬山', pinyin: 'páshān', vi: 'Leo núi' },
          { key: 'B', zh: '看病', pinyin: 'kànbìng', vi: 'Khám bệnh' },
          { key: 'C', zh: '买大衣', pinyin: 'mǎi dàyī', vi: 'Mua áo khoác' },
        ],
        correctKey: 'A',
      },
      {
        num: 23,
        passageZh: '为了参加唱歌比赛，妹妹准备了一个多月，每天晚饭后都给我们唱一个小时，我们觉得她唱得好极了。比赛那天，妹妹穿上漂亮的衣服，高高兴兴地去了。晚上我下课回到家，发现妹妹难过得很，我以为她没有得到好成绩，没想到她告诉我，她记错时间了，她到的时候，比赛早就结束了。',
        passagePinyin: 'Wèile cānjiā chànggē bǐsài, mèimei zhǔnbèile yígè duō yuè, měitiān wǎnfàn hòu dōu gěi wǒmen chàng yígè xiǎoshí, wǒmen juéde tā chàng de hǎo jíle. Bǐsài nà tiān, mèimei chuānshàng piàoliang de yīfu, gāogāoxìngxìng de qù le. Wǎnshang wǒ xiàkè huídào jiā, fāxiàn mèimei nánguò de hěn, wǒ yǐwéi tā méiyǒu dédào hǎo chéngjì, méi xiǎngdào tā gàosu wǒ, tā jìcuò shíjiān le, tā dào de shíhou, bǐsài zǎo jiù jiéshù le.',
        passageVi: 'Để tham gia cuộc thi hát, em gái đã chuẩn bị hơn một tháng, tối nào sau bữa cơm cũng hát cho chúng tôi nghe một tiếng, chúng tôi thấy em hát hay vô cùng. Hôm thi, em gái mặc quần áo đẹp, vui vẻ đi thi. Buổi tối tôi tan học về nhà, thấy em gái buồn lắm, tôi tưởng em không đạt thành tích tốt, không ngờ em nói với tôi rằng em nhớ nhầm giờ, lúc em đến thì cuộc thi đã kết thúc từ lâu rồi.',
        questionZh: '关于妹妹，可以知道什么？',
        questionPinyin: 'Guānyú mèimei, kěyǐ zhīdào shénme?',
        questionVi: 'Về em gái, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '没有漂亮的衣服', pinyin: 'méiyǒu piàoliang de yīfu', vi: 'Không có quần áo đẹp' },
          { key: 'B', zh: '没时间准备比赛', pinyin: 'méi shíjiān zhǔnbèi bǐsài', vi: 'Không có thời gian chuẩn bị thi' },
          { key: 'C', zh: '每天在家练习唱歌', pinyin: 'měitiān zài jiā liànxí chànggē', vi: 'Mỗi ngày ở nhà luyện hát' },
        ],
        correctKey: 'C',
      },
      {
        num: 24,
        passageZh: '为了参加唱歌比赛，妹妹准备了一个多月，每天晚饭后都给我们唱一个小时，我们觉得她唱得好极了。比赛那天，妹妹穿上漂亮的衣服，高高兴兴地去了。晚上我下课回到家，发现妹妹难过得很，我以为她没有得到好成绩，没想到她告诉我，她记错时间了，她到的时候，比赛早就结束了。',
        passagePinyin: 'Wèile cānjiā chànggē bǐsài, mèimei zhǔnbèile yígè duō yuè, měitiān wǎnfàn hòu dōu gěi wǒmen chàng yígè xiǎoshí, wǒmen juéde tā chàng de hǎo jíle. Bǐsài nà tiān, mèimei chuānshàng piàoliang de yīfu, gāogāoxìngxìng de qù le. Wǎnshang wǒ xiàkè huídào jiā, fāxiàn mèimei nánguò de hěn, wǒ yǐwéi tā méiyǒu dédào hǎo chéngjì, méi xiǎngdào tā gàosu wǒ, tā jìcuò shíjiān le, tā dào de shíhou, bǐsài zǎo jiù jiéshù le.',
        passageVi: 'Để tham gia cuộc thi hát, em gái đã chuẩn bị hơn một tháng, tối nào sau bữa cơm cũng hát cho chúng tôi nghe một tiếng, chúng tôi thấy em hát hay vô cùng. Hôm thi, em gái mặc quần áo đẹp, vui vẻ đi thi. Buổi tối tôi tan học về nhà, thấy em gái buồn lắm, tôi tưởng em không đạt thành tích tốt, không ngờ em nói với tôi rằng em nhớ nhầm giờ, lúc em đến thì cuộc thi đã kết thúc từ lâu rồi.',
        questionZh: '妹妹为什么很难过？',
        questionPinyin: 'Mèimei wèishénme hěn nánguò?',
        questionVi: 'Tại sao em gái rất buồn?',
        options: [
          { key: 'A', zh: '她唱错了', pinyin: 'tā chàngcuò le', vi: 'Em ấy hát sai rồi' },
          { key: 'B', zh: '比赛迟到了', pinyin: 'bǐsài chídào le', vi: 'Đến muộn giờ thi rồi' },
          { key: 'C', zh: '比赛成绩不好', pinyin: 'bǐsài chéngjì bù hǎo', vi: 'Thành tích thi không tốt' },
        ],
        correctKey: 'B',
      },
    ],
  },

  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '这本书',
        afterBlankZh: '要介绍了中国人的姓名。',
        targetPinyin: 'zhǔ',
        fullPinyin: 'Zhè běn shū zhǔyào jièshàole Zhōngguórén de xìngmíng.',
        meaningVi: 'Cuốn sách này chủ yếu giới thiệu về họ tên của người Trung Quốc.',
        answerChar: '主',
      },
      {
        num: 26,
        beforeBlankZh: '你感冒好了吗？会不会影响你',
        afterBlankZh: '加比赛？',
        targetPinyin: 'cān',
        fullPinyin: 'Nǐ gǎnmào hǎo le ma? Huì bu huì yǐngxiǎng nǐ cānjiā bǐsài?',
        meaningVi: 'Bạn đã khỏi cảm chưa? Có ảnh hưởng đến việc bạn tham gia thi đấu không?',
        answerChar: '参',
      },
      {
        num: 27,
        beforeBlankZh: '',
        afterBlankZh: '界很大，很多人都想走出去看看。',
        targetPinyin: 'shì',
        fullPinyin: 'Shìjiè hěn dà, hěn duō rén dōu xiǎng zǒu chūqù kànkan.',
        meaningVi: 'Thế giới rất rộng lớn, rất nhiều người đều muốn đi ra ngoài xem thử.',
        answerChar: '世',
      },
    ],

    part2: [
      {
        num: 28,
        givenWord: '校园',
        givenWordPinyin: 'xiàoyuán',
        givenWordVi: 'khuôn viên trường',
        crop: { page: 84, x: 105, y: 356, w: 116, h: 90, alt: 'Nhóm bạn trẻ cổ vũ hò reo khi xem trận đấu' },
        sampleSentenceZh: '他们在校园里看比赛，非常开心。',
        sampleSentencePinyin: 'Tāmen zài xiàoyuán li kàn bǐsài, fēicháng kāixīn.',
        sampleSentenceVi: 'Họ xem thi đấu trong khuôn viên trường, vô cùng vui vẻ.',
      },
      {
        num: 29,
        givenWord: '练习',
        givenWordPinyin: 'liànxí',
        givenWordVi: 'luyện tập',
        crop: { page: 84, x: 105, y: 490, w: 116, h: 92, alt: 'Cô gái đang luyện tập đánh quần vợt trên sân' },
        sampleSentenceZh: '她每天都在球场练习打网球。',
        sampleSentencePinyin: 'Tā měitiān dōu zài qiúchǎng liànxí dǎ wǎngqiú.',
        sampleSentenceVi: 'Cô ấy ngày nào cũng luyện tập đánh quần vợt trên sân.',
      },
      {
        num: 30,
        givenWord: '运动会',
        givenWordPinyin: 'yùndònghuì',
        givenWordVi: 'đại hội thể thao',
        crop: { page: 84, x: 105, y: 624, w: 116, h: 92, alt: 'Các vận động viên đang chạy đua trên đường chạy đỏ' },
        sampleSentenceZh: '学校正在开运动会，运动员们跑得很快。',
        sampleSentencePinyin: 'Xuéxiào zhèngzài kāi yùndònghuì, yùndòngyuánmen pǎo de hěn kuài.',
        sampleSentenceVi: 'Trường đang tổ chức đại hội thể thao, các vận động viên chạy rất nhanh.',
      },
    ],
  },
};
