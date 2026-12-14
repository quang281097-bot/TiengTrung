import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L17_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 17,
  imageFolder: 'hsk3-wb-lesson17',
  titleZh: '我要多向认真的人学习',
  titlePinyin: 'Wǒ yào duō xiàng rènzhēn de rén xuéxí',
  titleEn: 'I will learn from people who are careful',
  titleVi: 'Tôi muốn học hỏi nhiều hơn từ những người nghiêm túc',
  pageRange: '148–156',
  audioSrc: '/audio/hsk3-wb/lesson-17.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 17 (Câu 1–10 · Trang 150–151)',

  /* ===================== 小语讲堂 (Trang 148–149) ===================== */
  similarPair: {
    charA: '外',
    charAPinyin: 'wài',
    charB: '处',
    charBPinyin: 'chù',
    diffHintVi:
      'Chữ 外 (wài – bên ngoài) gồm bộ Tịch (夕) bên trái và bộ Bốc (卜) bên phải; chữ 处 (chù – nơi, chỗ) gồm bộ Truy (夂) với nét mác dài kéo qua dưới bộ Bốc (卜).',
    wordsA: ['外', '外卖', '外地'],
    sentenceA: '我只有忙的时候才点外卖。',
    sentenceAVi: 'Tôi chỉ đặt đồ ăn giao tận nơi khi bận thôi.',
    wordsB: ['处', '到处'],
    sentenceB: '同学们正到处找工作呢。',
    sentenceBVi: 'Các bạn học đang đi khắp nơi tìm việc làm.',
  },

  polyphonic: {
    char: '为',
    readings: [
      {
        wordZh: '为了',
        pinyin: 'wèile',
        meaningVi: 'để, vì (为 đọc wèi: vì, để)',
        sentenceZh: '为了学好中文，更为了了解中国，她决定去中国留学。',
        sentenceVi:
          'Để học giỏi tiếng Trung, càng để hiểu rõ về Trung Quốc, cô ấy quyết định đi Trung Quốc du học.',
      },
      {
        wordZh: '认为',
        pinyin: 'rènwéi',
        meaningVi: 'cho rằng (为 đọc wéi: làm, là, cho là)',
        sentenceZh: '你不是认为这个题很容易吗？怎么做错了？',
        sentenceVi: 'Chẳng phải bạn cho rằng câu này rất dễ sao? Sao lại làm sai rồi?',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '情绪与行为',
      themeEn: 'Emotions and Behaviors',
      themeVi: 'Cảm xúc và hành vi',
      words: [
        '害怕',
        '生气',
        '难过',
        '高兴',
        '快乐',
        '开心',
        '不好意思',
        '着急',
        '急',
        '担心',
        '满意',
        '紧张',
        '放心',
        '哭',
        '笑',
      ],
    },
    {
      themeZh: '问题与建议',
      themeEn: 'Problems and Suggestions',
      themeVi: 'Vấn đề và lời khuyên',
      words: [
        '难题',
        '有关',
        '认为',
        '以为',
        '同意',
        '比如',
        '查',
        '回答',
        '方向',
        '方法',
        '办法',
        '怎么办',
        '解决',
        '常见',
        '聪明',
        '有用',
        '容易',
        '简单',
        '难',
        '最好',
      ],
    },
  ],

  wordBankDetails: [
    {
      zh: '哭',
      pinyin: 'kū',
      pos: 'v.',
      meaningVi: 'khóc',
      collocationZh: '哭声',
      exampleZh: '妹妹一边哭，一边说她想妈妈了。',
      dialogueA: 'A：你怎么一会儿哭，一会儿笑？',
      dialogueB: 'B：这个电影太好看了，一会儿让你难过，一会儿让你开心。',
    },
  ],

  /* ===================== 模拟测练 (Trang 150–156) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: {
          page: 150,
          x: 24.4,
          y: 34.4,
          w: 20.8,
          h: 8.8,
          alt: 'Căn phòng mới trống trải chưa kê đồ đạc',
        },
        captionVi: 'Căn phòng mới trống',
      },
      {
        key: 'B',
        crop: {
          page: 150,
          x: 63.5,
          y: 34.4,
          w: 21.0,
          h: 8.8,
          alt: 'Chiếc điện thoại hiện biểu tượng hết pin',
        },
        captionVi: 'Điện thoại hết pin',
      },
      {
        key: 'C',
        crop: {
          page: 150,
          x: 24.4,
          y: 46.2,
          w: 20.8,
          h: 8.8,
          alt: 'Hai bạn gái trùm chăn sợ hãi khi xem phim trong phòng tối',
        },
        captionVi: 'Sợ hãi khi xem phim',
      },
      {
        key: 'D',
        crop: {
          page: 150,
          x: 63.5,
          y: 46.2,
          w: 21.0,
          h: 8.8,
          alt: 'Cô gái đang nghe điện thoại (Ví dụ)',
        },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '你的手机怎么关机了？',
            pinyin: 'Nǐ de shǒujī zěnme guānjī le?',
            vi: 'Sao điện thoại của anh lại tắt nguồn thế?',
          },
          {
            speaker: '男',
            zh: '手机没电了。你找我有什么事吗？',
            pinyin: 'Shǒujī méi diàn le. Nǐ zhǎo wǒ yǒu shénme shì ma?',
            vi: 'Điện thoại hết pin rồi. Em tìm anh có việc gì không?',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '你已经住到新家里了吗？',
            pinyin: 'Nǐ yǐjīng zhùdào xīn jiā lǐ le ma?',
            vi: 'Bạn đã dọn vào nhà mới ở chưa?',
          },
          {
            speaker: '女',
            zh: '我还没搬呢，屋子里还没打扫好。',
            pinyin: 'Wǒ hái méi bān ne, wūzi lǐ hái méi dǎsǎo hǎo.',
            vi: 'Mình vẫn chưa chuyển đâu, trong phòng vẫn chưa dọn dẹp xong.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '我很害怕，不想看这个电影了。',
            pinyin: 'Wǒ hěn hàipà, bù xiǎng kàn zhège diànyǐng le.',
            vi: 'Em sợ lắm, không muốn xem bộ phim này nữa đâu.',
          },
          {
            speaker: '男',
            zh: '那我们换个电影看吧。',
            pinyin: 'Nà wǒmen huàn gè diànyǐng kàn ba.',
            vi: 'Vậy chúng ta đổi sang xem bộ phim khác nhé.',
          },
        ],
        correctKey: 'C',
      },
    ],
    part2: [
      {
        num: 4,
        lines: [
          {
            speaker: '男',
            zh: '我认为，这样做客人是不会满意的。',
            pinyin: 'Wǒ rènwéi, zhèyàng zuò kèrén shì bú huì mǎnyì de.',
            vi: 'Tôi cho rằng làm như vậy khách hàng sẽ không hài lòng đâu.',
          },
          {
            speaker: '女',
            zh: '可你有更好的办法来解决这个问题吗？',
            pinyin: 'Kě nǐ yǒu gèng hǎo de bànfǎ lái jiějué zhège wèntí ma?',
            vi: 'Nhưng anh có cách nào tốt hơn để giải quyết vấn đề này không?',
          },
        ],
        questionZh: '男的觉得现在的办法怎么样？',
        questionPinyin: 'Nán de juéde xiànzài de bànfǎ zěnmeyàng?',
        questionVi: 'Người nam cảm thấy cách làm hiện tại thế nào?',
        options: [
          { key: 'A', zh: '是最好的', pinyin: 'shì zuì hǎo de', vi: 'Là tốt nhất' },
          { key: 'B', zh: '能解决问题', pinyin: 'néng jiějué wèntí', vi: 'Có thể giải quyết vấn đề' },
          { key: 'C', zh: '客人不会满意', pinyin: 'kèrén bú huì mǎnyì', vi: 'Khách hàng sẽ không hài lòng' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '听说你们开会的时候提了很多要求，经理生气了吗？',
            pinyin: 'Tīngshuō nǐmen kāihuì de shíhou tíle hěn duō yāoqiú, jīnglǐ shēngqì le ma?',
            vi: 'Nghe nói lúc họp các bạn đã đề xuất rất nhiều yêu cầu, giám đốc có tức giận không?',
          },
          {
            speaker: '男',
            zh: '没有，我们的那些要求，经理都同意了。',
            pinyin: 'Méiyǒu, wǒmen de nàxiē yāoqiú, jīnglǐ dōu tóngyì le.',
            vi: 'Không đâu, những yêu cầu đó của chúng tôi giám đốc đều đồng ý hết rồi.',
          },
        ],
        questionZh: '关于那些要求，可以知道什么？',
        questionPinyin: 'Guānyú nàxiē yāoqiú, kěyǐ zhīdào shénme?',
        questionVi: 'Về những yêu cầu đó, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '非常重要', pinyin: 'fēicháng zhòngyào', vi: 'Vô cùng quan trọng' },
          { key: 'B', zh: '让女的很生气', pinyin: 'ràng nǚ de hěn shēngqì', vi: 'Khiến người nữ rất tức giận' },
          { key: 'C', zh: '经理都同意了', pinyin: 'jīnglǐ dōu tóngyì le', vi: 'Giám đốc đều đồng ý rồi' },
        ],
        correctKey: 'C',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '刘经理是不是生气了？',
            pinyin: 'Liú jīnglǐ shì bu shì shēngqì le?',
            vi: 'Giám đốc Lưu có phải đang tức giận không?',
          },
          {
            speaker: '女',
            zh: '没有，他就是牙有点儿疼。',
            pinyin: 'Méiyǒu, tā jiùshì yá yǒudiǎnr téng.',
            vi: 'Không phải đâu, anh ấy chỉ bị hơi đau răng thôi.',
          },
          {
            speaker: '男',
            zh: '那就好，我以为他因为什么事不高兴了。',
            pinyin: 'Nà jiù hǎo, wǒ yǐwéi tā yīnwèi shénme shì bù gāoxìng le.',
            vi: 'Thế thì tốt rồi, tôi cứ tưởng anh ấy không vui vì chuyện gì.',
          },
          {
            speaker: '女',
            zh: '放心吧，他对我们的工作很满意。走，咱们去吃饭吧。',
            pinyin: 'Fàngxīn ba, tā duì wǒmen de gōngzuò hěn mǎnyì. Zǒu, zánmen qù chīfàn ba.',
            vi: 'Yên tâm đi, anh ấy rất hài lòng với công việc của chúng ta. Đi thôi, mình đi ăn cơm nào.',
          },
        ],
        questionZh: '刘经理怎么了？',
        questionPinyin: 'Liú jīnglǐ zěnme le?',
        questionVi: 'Giám đốc Lưu bị làm sao vậy?',
        options: [
          { key: 'A', zh: '牙疼', pinyin: 'yá téng', vi: 'Đau răng' },
          { key: 'B', zh: '生气了', pinyin: 'shēngqì le', vi: 'Tức giận rồi' },
          { key: 'C', zh: '对工作不满意', pinyin: 'duì gōngzuò bù mǎnyì', vi: 'Không hài lòng với công việc' },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '小明，这次考试很简单，你别害怕。一会儿你认真听题，回答的时候慢慢说就可以了。',
            pinyin:
              'Xiǎomíng, zhè cì kǎoshì hěn jiǎndān, nǐ bié hàipà. Yíhuìr nǐ rènzhēn tīng tí, huídá de shíhou mànmàn shuō jiù kěyǐ le.',
            vi: 'Tiểu Minh, kỳ thi lần này rất đơn giản, em đừng sợ. Lát nữa em nghe kỹ đề bài, lúc trả lời cứ từ từ nói là được.',
          },
        ],
        questionZh: '说话人让小明怎么做？',
        questionPinyin: 'Shuōhuàrén ràng Xiǎomíng zěnme zuò?',
        questionVi: 'Người nói bảo Tiểu Minh làm thế nào?',
        options: [
          { key: 'A', zh: '别害怕', pinyin: 'bié hàipà', vi: 'Đừng sợ hãi' },
          { key: 'B', zh: '记得带笔', pinyin: 'jìde dài bǐ', vi: 'Nhớ mang bút' },
          { key: 'C', zh: '快点儿回答', pinyin: 'kuài diǎnr huídá', vi: 'Trả lời nhanh một chút' },
        ],
        correctKey: 'A',
      },
      {
        num: 8,
        lines: [
          {
            zh: '我家住在七层，但是爸爸只有拿很多东西时才会坐电梯，因为他认为走楼梯可以锻炼身体。',
            pinyin:
              'Wǒ jiā zhù zài qī céng, dànshì bàba zhǐyǒu ná hěn duō dōngxi shí cái huì zuò diàntī, yīnwèi tā rènwéi zǒu lóutī kěyǐ duànliàn shēntǐ.',
            vi: 'Nhà tôi ở tầng bảy, nhưng bố chỉ đi thang máy khi mang rất nhiều đồ, vì bố cho rằng đi cầu thang bộ có thể rèn luyện sức khỏe.',
          },
        ],
        questionZh: '爸爸什么时候会坐电梯？',
        questionPinyin: 'Bàba shénme shíhou huì zuò diàntī?',
        questionVi: 'Khi nào bố sẽ đi thang máy?',
        options: [
          { key: 'A', zh: '早上上班时', pinyin: 'zǎoshang shàngbān shí', vi: 'Lúc đi làm buổi sáng' },
          { key: 'B', zh: '想锻炼身体时', pinyin: 'xiǎng duànliàn shēntǐ shí', vi: 'Lúc muốn rèn luyện sức khỏe' },
          { key: 'C', zh: '拿很多东西时', pinyin: 'ná hěn duō dōngxi shí', vi: 'Lúc mang nhiều đồ' },
        ],
        correctKey: 'C',
      },
      {
        num: 9,
        lines: [
          {
            zh: '这家网球馆的服务很不错。比如，他们会准备一些面包和饮料，还有冰激凌。我打球打累了，喝杯饮料，再吃个冰激凌，不但能很快休息好，还特别快乐。网球馆里还经常有比赛，参加比赛的都是在这里打球的人。大家一边比赛，一边聊天，变成了很好的朋友。',
            pinyin:
              'Zhè jiā wǎngqiúguǎn de fúwù hěn búcuò. Bǐrú, tāmen huì zhǔnbèi yìxiē miànbāo hé yǐnliào, hái yǒu bīngjilíng. Wǒ dǎqiú dǎ lèi le, hē bēi yǐnliào, zài chī gè bīngjilíng, búdàn néng hěn kuài xiūxi hǎo, hái tèbié kuàilè. Wǎngqiúguǎn lǐ hái jīngcháng yǒu bǐsài, cānjiā bǐsài de dōu shì zài zhèlǐ dǎqiú de rén. Dàjiā yìbiān bǐsài, yìbiān liáotiān, biànchéngle hěn hǎo de péngyou.',
            vi: 'Dịch vụ của nhà thi đấu quần vợt này rất tốt. Ví dụ, họ sẽ chuẩn bị một ít bánh mì và đồ uống, còn có cả kem nữa. Tôi đánh bóng mệt rồi thì uống ly đồ uống, ăn thêm cây kem, không những nhanh chóng nghỉ ngơi lại sức mà còn đặc biệt vui vẻ. Trong sân quần vợt còn thường xuyên có giải đấu, người tham gia đều là những người chơi bóng ở đây. Mọi người vừa thi đấu vừa trò chuyện, trở thành những người bạn rất thân.',
          },
        ],
        questionZh: '这家网球馆会给客人准备什么？',
        questionPinyin: 'Zhè jiā wǎngqiúguǎn huì gěi kèrén zhǔnbèi shénme?',
        questionVi: 'Nhà thi đấu quần vợt này sẽ chuẩn bị gì cho khách?',
        options: [
          { key: 'A', zh: '床', pinyin: 'chuáng', vi: 'Giường' },
          { key: 'B', zh: '面包', pinyin: 'miànbāo', vi: 'Bánh mì' },
          { key: 'C', zh: '饺子', pinyin: 'jiǎozi', vi: 'Sủi cảo' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        lines: [
          {
            zh: '（同第9题）我打球打累了，喝杯饮料，再吃个冰激凌，不但能很快休息好，还特别快乐。',
            pinyin:
              '(Tóng dì 9 tí) Wǒ dǎqiú dǎ lèi le, hē bēi yǐnliào, zài chī gè bīngjilíng, búdàn néng hěn kuài xiūxi hǎo, hái tèbié kuàilè.',
            vi: '(Cùng đoạn câu 9) Tôi đánh bóng mệt rồi thì uống ly đồ uống, ăn thêm cây kem, không những nhanh chóng hồi sức mà còn đặc biệt vui vẻ.',
          },
        ],
        questionZh: '关于网球馆，可以知道什么？',
        questionPinyin: 'Guānyú wǎngqiúguǎn, kěyǐ zhīdào shénme?',
        questionVi: 'Về nhà thi đấu quần vợt, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '每天都有比赛', pinyin: 'měitiān dōu yǒu bǐsài', vi: 'Ngày nào cũng có thi đấu' },
          { key: 'B', zh: '打累了可以吃冰激凌', pinyin: 'dǎ lèi le kěyǐ chī bīngjilíng', vi: 'Đánh mệt có thể ăn kem' },
          { key: 'C', zh: '只有朋友才能一起玩', pinyin: 'zhǐyǒu péngyou cái néng yìqǐ wán', vi: 'Chỉ có bạn bè mới chơi cùng nhau được' },
        ],
        correctKey: 'B',
      },
    ],
  },

  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '是的，大家都很喜欢她。',
        pinyin: 'Shì de, dàjiā dōu hěn xǐhuan tā.',
        vi: 'Đúng vậy, mọi người đều rất thích cô bé.',
      },
      {
        key: 'B',
        zh: '公司遇到的难题终于被我解决了。',
        pinyin: 'Gōngsī yùdào de nántí zhōngyú bèi wǒ jiějué le.',
        vi: 'Bài toán khó mà công ty gặp phải cuối cùng cũng đã được tôi giải quyết rồi.',
      },
      {
        key: 'C',
        zh: '对，前面过马路，马路西边就是。',
        pinyin: 'Duì, qiánmiàn guò mǎlù, mǎlù xībiān jiùshì.',
        vi: 'Đúng rồi, phía trước sang đường, bên phía tây con đường chính là nó.',
      },
      {
        key: 'D',
        zh: '不好意思，我查对了，可写错了。',
        pinyin: 'Bù hǎoyìsi, wǒ chá duì le, kě xiě cuò le.',
        vi: 'Ngại quá, mình tra đúng rồi nhưng lại viết sai.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển sang tàu điện ngầm. (Ví dụ)',
      },
      {
        key: 'F',
        zh: '我同意。只有这样，才能把事情做好。',
        pinyin: 'Wǒ tóngyì. Zhǐyǒu zhèyàng, cái néng bǎ shìqing zuò hǎo.',
        vi: 'Tôi đồng ý. Chỉ có như vậy mới có thể làm tốt mọi việc.',
      },
    ],
    part1: [
      {
        num: 11,
        zh: '你今天怎么这么高兴？',
        pinyin: 'Nǐ jīntiān zěnme zhème gāoxìng?',
        vi: 'Sao hôm nay bạn vui thế?',
        correctKey: 'B',
      },
      {
        num: 12,
        zh: '张先生做事很认真，我认为我们要向他学习。',
        pinyin: 'Zhāng xiānsheng zuòshì hěn rènzhēn, wǒ rènwéi wǒmen yào xiàng tā xuéxí.',
        vi: 'Ông Trương làm việc rất nghiêm túc, tôi cho rằng chúng ta phải học hỏi ông ấy.',
        correctKey: 'F',
      },
      {
        num: 13,
        zh: '那个小女孩儿真是又聪明又可爱！',
        pinyin: 'Nàge xiǎo nǚháir zhēn shì yòu cōngming yòu kě’ài!',
        vi: 'Cô bé kia thật vừa thông minh vừa đáng yêu!',
        correctKey: 'A',
      },
      {
        num: 14,
        zh: '你不是查词典了吗？怎么还写错了？',
        pinyin: 'Nǐ bú shì chá cídiǎn le ma? Zěnme hái xiě cuò le?',
        vi: 'Chẳng phải bạn đã tra từ điển rồi sao? Sao vẫn viết sai thế?',
        correctKey: 'D',
      },
      {
        num: 15,
        zh: '您好，请问去动物园是往这个方向走吗？',
        pinyin: 'Nín hǎo, qǐngwèn qù dòngwùyuán shì wǎng zhège fāngxiàng zǒu ma?',
        vi: 'Xin chào, cho hỏi đi sở thú là đi về hướng này phải không ạ?',
        correctKey: 'C',
      },
    ],
    part2WordBank: [
      { key: 'A', zh: '前天', pinyin: 'qiántiān', vi: 'hôm kia' },
      { key: 'B', zh: '有关', pinyin: 'yǒuguān', vi: 'có liên quan' },
      { key: 'C', zh: '常见', pinyin: 'chángjiàn', vi: 'thường thấy, phổ biến' },
      { key: 'D', zh: '国家', pinyin: 'guójiā', vi: 'đất nước, quốc gia' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '可', pinyin: 'kě', vi: 'nhưng, thế mà' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '这件衬衫大小合适，（　）颜色我不喜欢。',
            pinyin: 'Zhè jiàn chènshān dàxiǎo héshì, (kě) yánsè wǒ bù xǐhuan.',
            vi: 'Chiếc áo sơ mi này kích cỡ vừa vặn, (nhưng) màu sắc thì tôi không thích.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 17,
        lines: [
          {
            zh: '虽然这些花很（　），但是我不知道它们的名字。',
            pinyin: 'Suīrán zhèxiē huā hěn (chángjiàn), dànshì wǒ bù zhīdào tāmen de míngzi.',
            vi: 'Tuy những loài hoa này rất (phổ biến / thường thấy), nhưng tôi không biết tên của chúng.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 18,
        lines: [
          {
            zh: '现在很多人不常做饭了，这可能和人们工作越来越忙（　）。',
            pinyin: 'Xiànzài hěn duō rén bù cháng zuòfàn le, zhè kěnéng hé rénmen gōngzuò yuèláiyuè máng (yǒuguān).',
            vi: 'Hiện nay nhiều người không thường nấu cơm nữa, điều này có thể (có liên quan) đến việc mọi người ngày càng bận rộn.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你是来自哪个（　）的留学生？',
            pinyin: 'Nǐ shì láizì nǎge (guójiā) de liúxuéshēng?',
            vi: 'Bạn là du học sinh đến từ (quốc gia) nào?',
          },
          {
            speaker: 'B',
            zh: '我是法国人，很高兴能来中国留学。',
            pinyin: 'Wǒ shì Fǎguórén, hěn gāoxìng néng lái Zhōngguó liúxué.',
            vi: 'Tôi là người Pháp, rất vui được đến Trung Quốc du học.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '不好意思，（　）借了你的伞，昨天忘记还给你了。',
            pinyin: 'Bù hǎoyìsi, (qiántiān) jièle nǐ de sǎn, zuótiān wàngjì huán gěi nǐ le.',
            vi: 'Ngại quá, (hôm kia) mượn ô của bạn mà hôm qua quên trả lại bạn rồi.',
          },
          {
            speaker: 'B',
            zh: '没关系，你把伞放在我桌子上就行了。',
            pinyin: 'Méi guānxi, nǐ bǎ sǎn fàng zài wǒ zhuōzi shàng jiù xíng le.',
            vi: 'Không sao đâu, bạn cứ đặt ô lên bàn tôi là được.',
          },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh:
          '我认为，一个人做事的时候，虽然聪明和认真都很重要，但是只有相信自己，才能真正把事情做好。',
        passagePinyin:
          'Wǒ rènwéi, yí gè rén zuòshì de shíhou, suīrán cōngming hé rènzhēn dōu hěn zhòngyào, dànshì zhǐyǒu xiāngxìn zìjǐ, cái néng zhēnzhèng bǎ shìqing zuò hǎo.',
        passageVi:
          'Tôi cho rằng khi một người làm việc, tuy thông minh và nghiêm túc đều rất quan trọng, nhưng chỉ có tin vào bản thân mới có thể thật sự làm tốt mọi việc.',
        questionZh: '他认为要想把事情做好，什么最重要？',
        questionPinyin: 'Tā rènwéi yào xiǎng bǎ shìqing zuò hǎo, shénme zuì zhòngyào?',
        questionVi: 'Anh ấy cho rằng muốn làm tốt công việc thì điều gì quan trọng nhất?',
        options: [
          { key: 'A', zh: '聪明', pinyin: 'cōngming', vi: 'Thông minh' },
          { key: 'B', zh: '认真', pinyin: 'rènzhēn', vi: 'Nghiêm túc' },
          { key: 'C', zh: '相信自己', pinyin: 'xiāngxìn zìjǐ', vi: 'Tin vào bản thân' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh:
          '王老师告诉我一个学习汉语、了解中国的好办法，就是读中文报纸，这样能学到有用的句子，更能知道很多中国的新闻。',
        passagePinyin:
          'Wáng lǎoshī gàosu wǒ yí gè xuéxí Hànyǔ, liǎojiě Zhōngguó de hǎo bànfǎ, jiùshì dú Zhōngwén bàozhǐ, zhèyàng néng xuédào yǒuyòng de jùzi, gèng néng zhīdào hěn duō Zhōngguó de xīnwén.',
        passageVi:
          'Thầy Vương chỉ cho tôi một cách hay để học tiếng Hán và tìm hiểu Trung Quốc, đó là đọc báo tiếng Trung; như vậy vừa học được những câu hữu ích, lại càng biết thêm nhiều tin tức về Trung Quốc.',
        questionZh: '王老师介绍的方法是什么？',
        questionPinyin: 'Wáng lǎoshī jièshào de fāngfǎ shì shénme?',
        questionVi: 'Phương pháp mà thầy Vương giới thiệu là gì?',
        options: [
          { key: 'A', zh: '去中国旅游', pinyin: 'qù Zhōngguó lǚyóu', vi: 'Đi du lịch Trung Quốc' },
          { key: 'B', zh: '读中文报纸', pinyin: 'dú Zhōngwén bàozhǐ', vi: 'Đọc báo tiếng Trung' },
          { key: 'C', zh: '多写课本上的句子', pinyin: 'duō xiě kèběn shàng de jùzi', vi: 'Viết nhiều câu trong sách giáo khoa' },
        ],
        correctKey: 'B',
      },
      {
        num: 23,
        passageZh:
          '妈妈让我和弟弟学游泳。弟弟一个星期就能自己游了，可我一个月还没学会。我觉得很奇怪，妈妈告诉我：弟弟总是在水里玩，所以学得快；我因为害怕，只在旁边听别人讲、看别人游，那是学不会的。只有到水里多练习，才能真正学会游泳。',
        passagePinyin:
          'Māma ràng wǒ hé dìdi xué yóuyǒng. Dìdi yí gè xīngqī jiù néng zìjǐ yóu le, kě wǒ yí gè yuè hái méi xuéhuì. Wǒ juéde hěn qíguài, māma gàosu wǒ: dìdi zǒngshì zài shuǐlǐ wán, suǒyǐ xué de kuài; wǒ yīnwèi hàipà, zhǐ zài pángbiān tīng biérén jiǎng, kàn biérén yóu, nà shì xué bú huì de. Zhǐyǒu dào shuǐlǐ duō liànxí, cái néng zhēnzhèng xuéhuì yóuyǒng.',
        passageVi:
          'Mẹ cho tôi và em trai học bơi. Em trai chỉ một tuần là tự bơi được rồi, thế mà tôi một tháng vẫn chưa biết bơi. Tôi thấy rất lạ, mẹ bảo tôi: em trai luôn chơi đùa dưới nước nên học nhanh; còn tôi vì sợ nên chỉ đứng bên cạnh nghe người khác giảng, nhìn người khác bơi, thế thì không học được đâu. Chỉ có xuống nước luyện tập nhiều mới thật sự học được bơi.',
        questionZh: '谁学会游泳了？',
        questionPinyin: 'Shéi xuéhuì yóuyǒng le?',
        questionVi: 'Ai đã học được bơi rồi?',
        options: [
          { key: 'A', zh: '我', pinyin: 'wǒ', vi: 'Tôi' },
          { key: 'B', zh: '妈妈', pinyin: 'māma', vi: 'Mẹ' },
          { key: 'C', zh: '弟弟', pinyin: 'dìdi', vi: 'Em trai' },
        ],
        correctKey: 'C',
      },
      {
        num: 24,
        passageZh:
          '（同第23题）只有到水里多练习，才能真正学会游泳。',
        passagePinyin: '(Tóng dì 23 tí) Zhǐyǒu dào shuǐlǐ duō liànxí, cái néng zhēnzhèng xuéhuì yóuyǒng.',
        passageVi: '(Cùng đoạn câu 23) Chỉ có xuống nước luyện tập nhiều mới thật sự học được bơi.',
        questionZh: '妈妈认为学游泳什么最重要？',
        questionPinyin: 'Māma rènwéi xué yóuyǒng shénme zuì zhòngyào?',
        questionVi: 'Mẹ cho rằng học bơi điều gì là quan trọng nhất?',
        options: [
          { key: 'A', zh: '多练习', pinyin: 'duō liànxí', vi: 'Luyện tập nhiều' },
          { key: 'B', zh: '认真听别人讲', pinyin: 'rènzhēn tīng biérén jiǎng', vi: 'Chăm chú nghe người khác giảng' },
          { key: 'C', zh: '多看别人怎么游', pinyin: 'duō kàn biérén zěnme yóu', vi: 'Xem nhiều người khác bơi thế nào' },
        ],
        correctKey: 'A',
      },
    ],
  },

  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '你先慢慢',
        afterBlankZh: '前走，我买好票就去找你。',
        targetPinyin: 'xiàng',
        fullPinyin: 'Nǐ xiān mànmàn xiàng qián zǒu, wǒ mǎihǎo piào jiù qù zhǎo nǐ.',
        meaningVi: 'Bạn cứ từ từ đi về phía trước nhé, tôi mua vé xong sẽ đi tìm bạn.',
        answerChar: '向',
      },
      {
        num: 26,
        beforeBlankZh: '年轻的时候，我一有机会就到',
        afterBlankZh: '旅游。',
        targetPinyin: 'chù',
        fullPinyin: 'Niánqīng de shíhou, wǒ yì yǒu jīhuì jiù dàochù lǚyóu.',
        meaningVi: 'Hồi trẻ, hễ có cơ hội là tôi lại đi du lịch khắp nơi.',
        answerChar: '处',
      },
      {
        num: 27,
        beforeBlankZh: '这句话是什么意思？哪位同学来回',
        afterBlankZh: '一下？',
        targetPinyin: 'dá',
        fullPinyin: 'Zhè jù huà shì shénme yìsi? Nǎ wèi tóngxué lái huídá yíxià?',
        meaningVi: 'Câu này có nghĩa là gì? Bạn học nào trả lời giúp một chút?',
        answerChar: '答',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '生气',
        givenWordPinyin: 'shēngqì',
        givenWordVi: 'tức giận',
        crop: {
          page: 156,
          x: 19.3,
          y: 42.9,
          w: 18.2,
          h: 10.6,
          alt: 'Chàng trai mải chơi điện thoại trong quán cà phê khiến bạn gái khoanh tay tức giận',
        },
        sampleSentenceZh: '男朋友一直看手机，不跟她说话，她很生气。',
        sampleSentencePinyin: 'Nánpéngyou yìzhí kàn shǒujī, bù gēn tā shuōhuà, tā hěn shēngqì.',
        sampleSentenceVi: 'Bạn trai cứ nhìn điện thoại mãi không nói chuyện với cô ấy nên cô ấy rất tức giận.',
      },
      {
        num: 29,
        givenWord: '容易',
        givenWordPinyin: 'róngyì',
        givenWordVi: 'dễ dàng',
        crop: {
          page: 156,
          x: 19.3,
          y: 58.6,
          w: 18.2,
          h: 10.6,
          alt: 'Nữ sinh vui vẻ giơ bài kiểm tra lên mừng rỡ',
        },
        sampleSentenceZh: '这次考试很容易，她考得非常好。',
        sampleSentencePinyin: 'Zhè cì kǎoshì hěn róngyì, tā kǎo de fēicháng hǎo.',
        sampleSentenceVi: 'Kỳ thi lần này rất dễ, cô ấy thi đạt kết quả vô cùng tốt.',
      },
      {
        num: 30,
        givenWord: '留学',
        givenWordPinyin: 'liúxué',
        givenWordVi: 'du học',
        crop: {
          page: 156,
          x: 19.3,
          y: 73.9,
          w: 18.2,
          h: 10.6,
          alt: 'Nhóm du học sinh các nước đeo ba lô đi dạo cùng nhau trong khuôn viên trường',
        },
        sampleSentenceZh: '这些来自不同国家的学生都在中国留学。',
        sampleSentencePinyin: 'Zhèxiē láizì bùtóng guójiā de xuésheng dōu zài Zhōngguó liúxué.',
        sampleSentenceVi: 'Những sinh viên đến từ các quốc gia khác nhau này đều đang du học tại Trung Quốc.',
      },
    ],
  },
};
