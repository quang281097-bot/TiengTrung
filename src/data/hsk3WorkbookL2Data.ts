import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L2_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 2,
  imageFolder: 'hsk3-wb-lesson2',
  titleZh: '你们想吃什么就点什么',
  titlePinyin: 'Nǐmen xiǎng chī shénme jiù diǎn shénme',
  titleEn: 'You can order whatever you feel like',
  titleVi: 'Các bạn muốn ăn gì thì cứ gọi món đó',
  pageRange: '011–019',
  audioSrc: '/audio/hsk3-wb/lesson-02.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 2 (Câu 1–10 · Trang 13–14)',

  /* ===================== 小语讲堂 (Trang 011–012) ===================== */
  similarPair: {
    charA: '喝',
    charAPinyin: 'hē',
    charB: '渴',
    charBPinyin: 'kě',
    diffHintVi:
      'Cả hai chữ đều có phần bên phải giống nhau (曷). Chữ 喝 (uống) bên trái là bộ Khẩu (口 — dùng miệng để uống), còn chữ 渴 (khát) bên trái là bộ Ba chấm thủy (氵 — khát thì cần nước).',
    wordsA: ['喝', '喝茶', '喝水'],
    sentenceA: '你喝茶还是喝咖啡？',
    sentenceAVi: 'Bạn uống trà hay uống cà phê?',
    wordsB: ['渴', '很渴', '口渴'],
    sentenceB: '我很渴，想喝水。',
    sentenceBVi: 'Tôi rất khát, muốn uống nước.',
  },

  polyphonic: {
    char: '便',
    readings: [
      {
        wordZh: '便宜',
        pinyin: 'piányi',
        meaningVi: 'rẻ (pián)',
        sentenceZh: '这里的饭菜又好吃又便宜。',
        sentenceVi: 'Đồ ăn ở đây vừa ngon vừa rẻ.',
      },
      {
        wordZh: '方便',
        pinyin: 'fāngbiàn',
        meaningVi: 'tiện lợi, thuận tiện (biàn)',
        sentenceZh: '怎么去方便，咱们就怎么去。',
        sentenceVi: 'Đi thế nào tiện thì chúng ta đi thế ấy.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '食物和饮品',
      themeEn: 'Food and Drink',
      themeVi: 'Đồ ăn và thức uống',
      words: [
        '鸡肉',
        '包子',
        '饺子',
        '面条儿',
        '糖',
        '方便面',
        '冰激凌',
        '蛋糕',
        '饮料',
        '咖啡',
        '奶茶',
        '绿茶',
        '红茶',
        '酒',
        '红酒',
      ],
    },
    {
      themeZh: '餐厅和用餐',
      themeEn: 'Restaurants and Dining',
      themeVi: 'Nhà hàng và dùng bữa',
      words: [
        '菜单',
        '点',
        '服务员',
        '尝',
        '渴',
        '饿',
        '外卖',
        '碗',
        '瓶',
        '筷子',
        '勺子',
        '杯子',
        '瓶子',
      ],
    },
  ],

  wordBankDetails: [
    {
      zh: '糖',
      pinyin: 'táng',
      pos: 'n.',
      meaningVi: 'đường; kẹo',
      collocationZh: '一块糖',
      exampleZh: '我吃了两块糖。',
      dialogueA: '妹妹最喜欢吃什么？',
      dialogueB: '她最喜欢吃糖。',
    },
    {
      zh: '冰激凌',
      pinyin: 'bīngjīlíng',
      pos: 'n.',
      meaningVi: 'kem',
      collocationZh: '吃冰激凌',
      exampleZh: '我的生日蛋糕是冰激凌蛋糕。',
      dialogueA: '天气太热了，我想吃冰激凌。',
      dialogueB: '前面有一家超市，我们去看看。',
    },
    {
      zh: '瓶子',
      pinyin: 'píngzi',
      pos: 'n.',
      meaningVi: 'chai, lọ',
      collocationZh: '一个瓶子',
      exampleZh: '桌子上有两个瓶子。',
      dialogueA: '这些瓶子里是饮料吗？',
      dialogueB: '不是，这些瓶子里都是水。',
    },
  ],

  /* ===================== 模拟测练 · 听力 (Trang 013–014) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 13, x: 23.6, y: 34.8, w: 20.5, h: 8.5, alt: 'Đang nấu mì ăn liền trong nồi' },
        captionVi: 'Nấu mì ăn liền',
      },
      {
        key: 'B',
        crop: { page: 13, x: 62.5, y: 34.8, w: 20.6, h: 8.5, alt: 'Nhân viên giao đồ ăn ngoài trên đường' },
        captionVi: 'Nhân viên giao đồ ăn (giao外卖)',
      },
      {
        key: 'C',
        crop: { page: 13, x: 23.6, y: 46.5, w: 20.5, h: 8.5, alt: 'Một chiếc bát trắng và một đôi đũa' },
        captionVi: 'Một cái bát và một đôi đũa',
      },
      {
        key: 'D',
        crop: { page: 13, x: 64.5, y: 46.5, w: 17.0, h: 8.6, alt: 'Người phụ nữ đang nghe điện thoại (Ví dụ)' },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '你经常自己做饭吗？',
            pinyin: 'Nǐ jīngcháng zìjǐ zuòfàn ma?',
            vi: 'Bạn có thường tự nấu cơm không?',
          },
          {
            speaker: '男',
            zh: '不是，我什么都不会做，只会做方便面。',
            pinyin: 'Búshì, wǒ shénme dōu bú huì zuò, zhǐ huì zuò fāngbiànmiàn.',
            vi: 'Không, tôi chẳng biết nấu món gì cả, chỉ biết nấu mì ăn liền thôi.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '服务员，请帮我拿一双筷子和一个碗。',
            pinyin: 'Fúwùyuán, qǐng bāng wǒ ná yì shuāng kuàizi hé yí ge wǎn.',
            vi: 'Phục vụ ơi, vui lòng lấy giúp tôi một đôi đũa và một cái bát.',
          },
          {
            speaker: '女',
            zh: '好，我马上去，请等一会儿。',
            pinyin: 'Hǎo, wǒ mǎshàng qù, qǐng děng yíhuìr.',
            vi: 'Vâng, tôi đi ngay đây, xin quý khách đợi một lát.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '已经半个多小时了，外卖怎么还没送到？',
            pinyin: 'Yǐjīng bàn ge duō xiǎoshí le, wàimài zěnme hái méi sòngdào?',
            vi: 'Đã hơn nửa tiếng rồi, sao đồ ăn giao tận nơi vẫn chưa tới nhỉ?',
          },
          {
            speaker: '男',
            zh: '现在是晚饭时间，点外卖的人多，所以送得慢。',
            pinyin: 'Xiànzài shì wǎnfàn shíjiān, diǎn wàimài de rén duō, suǒyǐ sòng de màn.',
            vi: 'Bây giờ là giờ ăn tối, nhiều người đặt giao đồ ăn nên giao hơi chậm.',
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
            zh: '您做的菜很好吃，我最喜欢吃这个鸡肉。',
            pinyin: 'Nín zuò de cài hěn hǎochī, wǒ zuì xǐhuan chī zhège jīròu.',
            vi: 'Món bác nấu rất ngon, cháu thích ăn món thịt gà này nhất.',
          },
          {
            speaker: '女',
            zh: '这也是我儿子最爱吃的菜。你什么时候想吃，就来我家。',
            pinyin: 'Zhè yě shì wǒ érzi zuì ài chī de cài. Nǐ shénme shíhou xiǎng chī, jiù lái wǒ jiā.',
            vi: 'Đây cũng là món con trai bác thích ăn nhất. Khi nào cháu muốn ăn thì cứ đến nhà bác.',
          },
        ],
        questionZh: '下面哪个是对的？',
        questionPinyin: 'Xiàmiàn nǎge shì duì de?',
        questionVi: 'Câu nào dưới đây là đúng?',
        options: [
          { key: 'A', zh: '女的不会做饭', pinyin: 'nǚ de bú huì zuòfàn', vi: 'Người nữ không biết nấu ăn' },
          { key: 'B', zh: '男的喜欢吃鸡肉', pinyin: 'nán de xǐhuan chī jīròu', vi: 'Người nam thích ăn thịt gà' },
          { key: 'C', zh: '男的请女的去他家', pinyin: 'nán de qǐng nǚ de qù tā jiā', vi: 'Người nam mời người nữ đến nhà anh ấy' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '这个饭馆离你家不近，人还很多，你们为什么来这里吃饭？',
            pinyin: 'Zhège fànguǎn lí nǐ jiā bú jìn, rén hái hěn duō, nǐmen wèishénme lái zhèlǐ chīfàn?',
            vi: 'Quán ăn này không gần nhà bạn, người lại rất đông, sao các bạn lại đến đây ăn?',
          },
          {
            speaker: '男',
            zh: '这个饭馆的菜又好吃又便宜，所以我们每个月都来。',
            pinyin: 'Zhège fànguǎn de cài yòu hǎochī yòu piányi, suǒyǐ wǒmen měi ge yuè dōu lái.',
            vi: 'Đồ ăn ở quán này vừa ngon vừa rẻ, nên tháng nào chúng tôi cũng đến.',
          },
        ],
        questionZh: '男的为什么来这个饭馆吃饭？',
        questionPinyin: 'Nán de wèishénme lái zhège fànguǎn chīfàn?',
        questionVi: 'Tại sao người nam đến quán ăn này ăn cơm?',
        options: [
          { key: 'A', zh: '离家近', pinyin: 'lí jiā jìn', vi: 'Gần nhà' },
          { key: 'B', zh: '人不多', pinyin: 'rén bù duō', vi: 'Không đông người' },
          { key: 'C', zh: '菜好吃还便宜', pinyin: 'cài hǎochī hái piányi', vi: 'Món ăn ngon lại rẻ' },
        ],
        correctKey: 'C',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '家里没什么吃的，我点外卖吧。',
            pinyin: 'Jiālǐ méi shénme chī de, wǒ diǎn wàimài ba.',
            vi: 'Ở nhà chẳng có gì ăn, anh đặt đồ giao tận nơi nhé.',
          },
          {
            speaker: '女',
            zh: '已经九点多了，还有饭馆可以送外卖吗？',
            pinyin: 'Yǐjīng jiǔ diǎn duō le, hái yǒu fànguǎn kěyǐ sòng wàimài ma?',
            vi: 'Đã hơn chín giờ rồi, vẫn còn quán giao đồ ăn sao?',
          },
          {
            speaker: '男',
            zh: '什么时间都有外卖，你想吃什么？',
            pinyin: 'Shénme shíjiān dōu yǒu wàimài, nǐ xiǎng chī shénme?',
            vi: 'Giờ nào cũng có giao đồ ăn mà, em muốn ăn gì?',
          },
          {
            speaker: '女',
            zh: '你想吃什么就点什么吧，我今天不太饿。',
            pinyin: 'Nǐ xiǎng chī shénme jiù diǎn shénme ba, wǒ jīntiān bú tài è.',
            vi: 'Anh muốn ăn gì thì cứ đặt món đó đi, hôm nay em không đói lắm.',
          },
        ],
        questionZh: '女的为什么让男的点菜？',
        questionPinyin: 'Nǚ de wèishénme ràng nán de diǎncài?',
        questionVi: 'Tại sao người nữ để người nam gọi món?',
        options: [
          { key: 'A', zh: '她不太饿', pinyin: 'tā bú tài è', vi: 'Cô ấy không đói lắm' },
          { key: 'B', zh: '她不会点外卖', pinyin: 'tā bú huì diǎn wàimài', vi: 'Cô ấy không biết đặt đồ ăn' },
          { key: 'C', zh: '她不喜欢吃外卖', pinyin: 'tā bù xǐhuan chī wàimài', vi: 'Cô ấy không thích ăn đồ gọi ngoài' },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '那个饭馆晚上五点到九点不能送外卖，咱们明天中午再点吧。',
            pinyin: 'Nàge fànguǎn wǎnshang wǔ diǎn dào jiǔ diǎn bù néng sòng wàimài, zánmen míngtiān zhōngwǔ zài diǎn ba.',
            vi: 'Quán ăn đó từ 5 giờ đến 9 giờ tối không giao đồ ăn được, trưa mai chúng ta hãy đặt nhé.',
          },
        ],
        questionZh: '那个饭馆什么时候不送外卖？',
        questionPinyin: 'Nàge fànguǎn shénme shíhou bú sòng wàimài?',
        questionVi: 'Quán ăn đó không giao đồ ăn vào lúc nào?',
        options: [
          { key: 'A', zh: '上午', pinyin: 'shàngwǔ', vi: 'Buổi sáng' },
          { key: 'B', zh: '中午', pinyin: 'zhōngwǔ', vi: 'Buổi trưa' },
          { key: 'C', zh: '晚上', pinyin: 'wǎnshang', vi: 'Buổi tối' },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            zh: '饭馆的服务员很热情，我们吃完饭，他还送给我们一些水果。',
            pinyin: 'Fànguǎn de fúwùyuán hěn rèqíng, wǒmen chīwán fàn, tā hái sònggěi wǒmen yìxiē shuǐguǒ.',
            vi: 'Nhân viên phục vụ của quán ăn rất nhiệt tình, chúng tôi ăn xong cơm anh ấy còn tặng thêm một ít hoa quả.',
          },
        ],
        questionZh: '说话人觉得服务员怎么样？',
        questionPinyin: 'Shuōhuàrén juéde fúwùyuán zěnmeyàng?',
        questionVi: 'Người nói thấy nhân viên phục vụ thế nào?',
        options: [
          { key: 'A', zh: '很忙', pinyin: 'hěn máng', vi: 'Rất bận' },
          { key: 'B', zh: '很热情', pinyin: 'hěn rèqíng', vi: 'Rất nhiệt tình' },
          { key: 'C', zh: '很着急', pinyin: 'hěn zháojí', vi: 'Rất vội vàng / sốt ruột' },
        ],
        correctKey: 'B',
      },
      {
        num: 9,
        lines: [
          {
            zh: '今天下了课，我觉得又饿又渴，所以找了一个离学校不远的饭馆吃晚饭。第一次去那个饭馆吃饭，我什么都想尝一尝，所以点了一碗鸡肉面条、五个包子、一杯绿茶和一杯奶茶。服务员很热情，我点完菜，马上给我拿来了两个碗和两双筷子。他问我：“您的朋友还没到吗？”',
            pinyin:
              'Jīntiān xiàle kè, wǒ juéde yòu è yòu kě, suǒyǐ zhǎole yí ge lí xuéxiào bù yuǎn de fànguǎn chī wǎnfàn. Dì-yī cì qù nàge fànguǎn chīfàn, wǒ shénme dōu xiǎng cháng yì cháng, suǒyǐ diǎnle yì wǎn jīròu miàntiáo, wǔ ge bāozi, yì bēi lǜchá hé yì bēi nǎichá. Fúwùyuán hěn rèqíng, wǒ diǎnwán cài, mǎshàng gěi wǒ náláile liǎng ge wǎn hé liǎng shuāng kuàizi. Tā wèn wǒ: “Nín de péngyou hái méi dào ma?”',
            vi: 'Hôm nay tan học, tôi cảm thấy vừa đói vừa khát nên tìm một quán ăn gần trường ăn tối. Lần đầu đến quán đó ăn, món gì tôi cũng muốn nếm thử nên gọi một bát mì thịt gà, năm cái bánh bao, một ly trà xanh và một ly trà sữa. Nhân viên phục vụ rất nhiệt tình, tôi vừa gọi xong liền mang ngay cho tôi hai cái bát và hai đôi đũa, rồi hỏi: “Bạn của quý khách vẫn chưa tới ạ?”',
          },
        ],
        questionZh: '说话人为什么点很多菜？',
        questionPinyin: 'Shuōhuàrén wèishénme diǎn hěn duō cài?',
        questionVi: 'Tại sao người nói gọi rất nhiều món?',
        options: [
          { key: 'A', zh: '菜很好吃', pinyin: 'cài hěn hǎochī', vi: 'Món ăn rất ngon' },
          { key: 'B', zh: '朋友来了', pinyin: 'péngyou lái le', vi: 'Bạn đã đến' },
          { key: 'C', zh: '什么都想尝尝', pinyin: 'shénme dōu xiǎng chángchang', vi: 'Món gì cũng muốn nếm thử' },
        ],
        correctKey: 'C',
      },
      {
        num: 10,
        lines: [
          {
            zh: '服务员很热情，我点完菜，马上给我拿来了两个碗和两双筷子。他问我：“您的朋友还没到吗？”',
            pinyin:
              'Fúwùyuán hěn rèqíng, wǒ diǎnwán cài, mǎshàng gěi wǒ náláile liǎng ge wǎn hé liǎng shuāng kuàizi. Tā wèn wǒ: “Nín de péngyou hái méi dào ma?”',
            vi: '(Cùng đoạn văn câu 9) Nhân viên phục vụ mang ngay cho tôi hai cái bát và hai đôi đũa.',
          },
        ],
        questionZh: '服务员拿来了什么？',
        questionPinyin: 'Fúwùyuán náláile shénme?',
        questionVi: 'Nhân viên phục vụ đã mang tới thứ gì?',
        options: [
          { key: 'A', zh: '两双筷子', pinyin: 'liǎng shuāng kuàizi', vi: 'Hai đôi đũa' },
          { key: 'B', zh: '两个包子', pinyin: 'liǎng ge bāozi', vi: 'Hai cái bánh bao' },
          { key: 'C', zh: '两碗面条儿', pinyin: 'liǎng wǎn miàntiáor', vi: 'Hai bát mì' },
        ],
        correctKey: 'A',
      },
    ],
  },

  /* ===================== 模拟测练 · 阅读 (Trang 015–017) ===================== */
  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '别着急，现在是午饭时间，所以有点儿慢。',
        pinyin: 'Bié zháojí, xiànzài shì wǔfàn shíjiān, suǒyǐ yǒudiǎnr màn.',
        vi: 'Đừng lo, bây giờ đang là giờ ăn trưa nên hơi chậm một chút.',
      },
      {
        key: 'B',
        zh: '没有，但是每个菜都有一张照片，您可以看照片点菜。',
        pinyin: 'Méiyǒu, dànshì měi ge cài dōu yǒu yì zhāng zhàopiàn, nín kěyǐ kàn zhàopiàn diǎncài.',
        vi: 'Không có ạ, nhưng mỗi món đều có một tấm ảnh, quý khách có thể xem ảnh để gọi món.',
      },
      {
        key: 'C',
        zh: '没问题，我什么都会做。',
        pinyin: 'Méi wèntí, wǒ shénme dōu huì zuò.',
        vi: 'Không vấn đề gì, món gì tôi cũng biết làm.',
      },
      {
        key: 'D',
        zh: '我妈妈做的鸡肉面，谁吃了都说好吃。',
        pinyin: 'Wǒ māma zuò de jīròumiàn, shéi chīle dōu shuō hǎochī.',
        vi: 'Mì gà mẹ tôi nấu, ai ăn rồi cũng khen ngon.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, rồi chuyển tàu điện ngầm. (Ví dụ)',
      },
      {
        key: 'F',
        zh: '我家只有筷子，用筷子吃吧。',
        pinyin: 'Wǒ jiā zhǐ yǒu kuàizi, yòng kuàizi chī ba.',
        vi: 'Nhà tôi chỉ có đũa thôi, dùng đũa ăn đi nhé.',
      },
    ],
    part1: [
      {
        num: 11,
        zh: '我们用什么吃蛋糕？',
        pinyin: 'Wǒmen yòng shénme chī dàngāo?',
        vi: 'Chúng ta dùng gì để ăn bánh ngọt?',
        correctKey: 'F',
      },
      {
        num: 12,
        zh: '你吃过的最好吃的菜是什么？',
        pinyin: 'Nǐ chīguo de zuì hǎochī de cài shì shénme?',
        vi: 'Món ăn ngon nhất bạn từng ăn là gì?',
        correctKey: 'D',
      },
      {
        num: 13,
        zh: '外卖怎么还没送到？',
        pinyin: 'Wàimài zěnme hái méi sòngdào?',
        vi: 'Sao đồ ăn giao tận nơi vẫn chưa tới nhỉ?',
        correctKey: 'A',
      },
      {
        num: 14,
        zh: '你可以教我做中国菜吗？',
        pinyin: 'Nǐ kěyǐ jiāo wǒ zuò Zhōngguó cài ma?',
        vi: 'Bạn có thể dạy tôi nấu món Trung Quốc không?',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '服务员，请问有英文菜单吗？',
        pinyin: 'Fúwùyuán, qǐngwèn yǒu Yīngwén càidān ma?',
        vi: 'Phục vụ ơi, xin hỏi có thực đơn tiếng Anh không?',
        correctKey: 'B',
      },
    ],
    part2WordBank: [
      { key: 'A', zh: '好久', pinyin: 'hǎojiǔ', vi: 'lâu lắm rồi' },
      { key: 'B', zh: '尝', pinyin: 'cháng', vi: 'nếm thử' },
      { key: 'C', zh: '记', pinyin: 'jì', vi: 'nhớ, ghi nhớ' },
      { key: 'D', zh: '马上', pinyin: 'mǎshàng', vi: 'ngay lập tức' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '简单', pinyin: 'jiǎndān', vi: 'đơn giản' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '蛋糕已经卖完了，您可以（ ）一下我们的面包。',
            pinyin: 'Dàngāo yǐjīng màiwán le, nín kěyǐ ( ) yíxià wǒmen de miànbāo.',
            vi: 'Bánh ngọt đã bán hết rồi, quý khách có thể (nếm thử) bánh mì của chúng tôi.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 17,
        lines: [
          {
            zh: '今天的服务员很热情，但是我没（ ）住她的名字。',
            pinyin: 'Jīntiān de fúwùyuán hěn rèqíng, dànshì wǒ méi ( ) zhù tā de míngzi.',
            vi: 'Nhân viên phục vụ hôm nay rất nhiệt tình, nhưng tôi không (nhớ) được tên cô ấy.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 18,
        lines: [
          {
            zh: '用筷子吃面条儿很（ ），我来教你吧。',
            pinyin: 'Yòng kuàizi chī miàntiáor hěn ( ), wǒ lái jiāo nǐ ba.',
            vi: 'Dùng đũa ăn mì rất (đơn giản), để tôi dạy bạn nhé.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '我们（ ）没一起吃饭了，明天你有时间吗？',
            pinyin: 'Wǒmen ( ) méi yìqǐ chīfàn le, míngtiān nǐ yǒu shíjiān ma?',
            vi: 'Chúng ta (lâu lắm rồi) không ăn cơm cùng nhau, ngày mai bạn có rảnh không?',
          },
          {
            speaker: 'B',
            zh: '好啊，明天中午怎么样？',
            pinyin: 'Hǎo a, míngtiān zhōngwǔ zěnmeyàng?',
            vi: 'Được đấy, trưa mai thì sao?',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '你饿不饿？我（ ）去给你做晚饭。',
            pinyin: 'Nǐ è bu è? Wǒ ( ) qù gěi nǐ zuò wǎnfàn.',
            vi: 'Em có đói không? Anh đi nấu bữa tối cho em (ngay lập tức).',
          },
          {
            speaker: 'B',
            zh: '不用做，我吃完晚饭了。',
            pinyin: 'Búyòng zuò, wǒ chīwán wǎnfàn le.',
            vi: 'Không cần nấu đâu, em ăn tối xong rồi.',
          },
        ],
        correctKey: 'D',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh: '学校门口新开了一家饭馆，同学们说那里的菜又好吃又便宜，我明天中午想去尝一尝。',
        passagePinyin:
          'Xuéxiào ménkǒu xīn kāile yì jiā fànguǎn, tóngxuémen shuō nàlǐ de cài yòu hǎochī yòu piányi, wǒ míngtiān zhōngwǔ xiǎng qù cháng yì cháng.',
        passageVi:
          'Trước cổng trường mới mở một quán ăn, các bạn cùng lớp nói món ăn ở đó vừa ngon vừa rẻ, trưa mai tôi muốn đi nếm thử.',
        questionZh: '他想什么时候去那家饭馆？',
        questionPinyin: 'Tā xiǎng shénme shíhou qù nà jiā fànguǎn?',
        questionVi: 'Anh ấy muốn đi quán ăn đó vào lúc nào?',
        options: [
          { key: 'A', zh: '马上', pinyin: 'mǎshàng', vi: 'Ngay lập tức' },
          { key: 'B', zh: '今天', pinyin: 'jīntiān', vi: 'Hôm nay' },
          { key: 'C', zh: '明天中午', pinyin: 'míngtiān zhōngwǔ', vi: 'Trưa ngày mai' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh: '我爱吃中国菜，但是我不会用筷子。李老师让我下课后去他家吃饭，他要教我用筷子，我太高兴了。',
        passagePinyin:
          'Wǒ ài chī Zhōngguó cài, dànshì wǒ bú huì yòng kuàizi. Lǐ lǎoshī ràng wǒ xiàkè hòu qù tā jiā chīfàn, tā yào jiāo wǒ yòng kuàizi, wǒ tài gāoxìng le.',
        passageVi:
          'Tôi thích ăn món Trung Quốc nhưng không biết dùng đũa. Thầy Lý bảo tôi sau giờ học đến nhà thầy ăn cơm, thầy sẽ dạy tôi dùng đũa, tôi vui quá đi mất.',
        questionZh: '他高兴是因为：',
        questionPinyin: 'Tā gāoxìng shì yīnwèi:',
        questionVi: 'Cậu ấy vui là vì:',
        options: [
          { key: 'A', zh: '学做中国菜', pinyin: 'xué zuò Zhōngguó cài', vi: 'Học nấu món Trung Quốc' },
          { key: 'B', zh: '去饭馆吃饭', pinyin: 'qù fànguǎn chīfàn', vi: 'Đi nhà hàng ăn cơm' },
          { key: 'C', zh: '老师教他用筷子', pinyin: 'lǎoshī jiāo tā yòng kuàizi', vi: 'Thầy giáo dạy cậu ấy dùng đũa' },
        ],
        correctKey: 'C',
      },
      {
        num: 23,
        passageZh:
          '今天天气非常热，我和小王又渴又累，看到一家冰激凌店就走进去了。服务员介绍了几个卖得很好的冰激凌，我买了水果冰激凌，但是小王不知道选什么。服务员对他说：“您尝一尝绿茶冰激凌，谁吃了都说好吃。”',
        passagePinyin:
          'Jīntiān tiānqì fēicháng rè, wǒ hé Xiǎo Wáng yòu kě yòu lèi, kàndào yì jiā bīngjīlíng diàn jiù zǒu jìnqù le. Fúwùyuán jièshàole jǐ ge mài de hěn hǎo de bīngjīlíng, wǒ mǎile shuǐguǒ bīngjīlíng, dànshì Xiǎo Wáng bù zhīdào xuǎn shénme. Fúwùyuán duì tā shuō: “Nín cháng yì cháng lǜchá bīngjīlíng, shéi chīle dōu shuō hǎochī.”',
        passageVi:
          'Hôm nay trời vô cùng nóng, tôi và Tiểu Vương vừa khát vừa mệt, thấy một tiệm kem liền bước vào. Nhân viên giới thiệu vài vị kem bán rất chạy, tôi mua kem hoa quả nhưng Tiểu Vương không biết chọn vị gì. Nhân viên nói với cậu ấy: “Anh nếm thử kem trà xanh đi, ai ăn cũng khen ngon.”',
        questionZh: '小王：',
        questionPinyin: 'Xiǎo Wáng:',
        questionVi: 'Tiểu Vương:',
        options: [
          { key: 'A', zh: '想吃水果', pinyin: 'xiǎng chī shuǐguǒ', vi: 'Muốn ăn hoa quả' },
          { key: 'B', zh: '不知道选什么', pinyin: 'bù zhīdào xuǎn shénme', vi: 'Không biết chọn gì' },
          { key: 'C', zh: '想吃绿茶冰激凌', pinyin: 'xiǎng chī lǜchá bīngjīlíng', vi: 'Muốn ăn kem trà xanh' },
        ],
        correctKey: 'B',
      },
      {
        num: 24,
        passageZh:
          '今天天气非常热，我和小王又渴又累，看到一家冰激凌店就走进去了。服务员介绍了几个卖得很好的冰激凌，我买了水果冰激凌，但是小王不知道选什么。服务员对他说：“您尝一尝绿茶冰激凌，谁吃了都说好吃。”',
        passagePinyin:
          'Jīntiān tiānqì fēicháng rè, wǒ hé Xiǎo Wáng yòu kě yòu lèi, kàndào yì jiā bīngjīlíng diàn jiù zǒu jìnqù le. Fúwùyuán jièshàole jǐ ge mài de hěn hǎo de bīngjīlíng, wǒ mǎile shuǐguǒ bīngjīlíng, dànshì Xiǎo Wáng bù zhīdào xuǎn shénme. Fúwùyuán duì tā shuō: “Nín cháng yì cháng lǜchá bīngjīlíng, shéi chīle dōu shuō hǎochī.”',
        passageVi:
          '(Cùng đoạn văn câu 23) Nhân viên nói: “Anh nếm thử kem trà xanh đi, ai ăn cũng khen ngon.”',
        questionZh: '服务员为什么让小王尝尝绿茶冰激凌？',
        questionPinyin: 'Fúwùyuán wèishénme ràng Xiǎo Wáng chángchang lǜchá bīngjīlíng?',
        questionVi: 'Tại sao nhân viên bảo Tiểu Vương nếm thử kem trà xanh?',
        options: [
          { key: 'A', zh: '只有这个', pinyin: 'zhǐ yǒu zhège', vi: 'Chỉ có loại này' },
          { key: 'B', zh: '很多人都说好吃', pinyin: 'hěn duō rén dōu shuō hǎochī', vi: 'Rất nhiều người đều khen ngon' },
          { key: 'C', zh: '小王不爱吃水果', pinyin: 'Xiǎo Wáng bú ài chī shuǐguǒ', vi: 'Tiểu Vương không thích ăn hoa quả' },
        ],
        correctKey: 'B',
      },
    ],
  },

  /* ===================== 模拟测练 · 书写 (Trang 018–019) ===================== */
  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '我太',
        afterBlankZh: '了，请给我一杯水。',
        targetPinyin: 'kě',
        fullPinyin: 'Wǒ tài kě le, qǐng gěi wǒ yì bēi shuǐ.',
        meaningVi: 'Tôi khát quá rồi, vui lòng cho tôi một ly nước.',
        answerChar: '渴',
      },
      {
        num: 26,
        beforeBlankZh: '你想喝什么',
        afterBlankZh: '料？',
        targetPinyin: 'yǐn',
        fullPinyin: 'Nǐ xiǎng hē shénme yǐnliào?',
        meaningVi: 'Bạn muốn uống đồ uống gì?',
        answerChar: '饮',
      },
      {
        num: 27,
        beforeBlankZh: '这是我们的菜',
        afterBlankZh: '，请您看看。',
        targetPinyin: 'dān',
        fullPinyin: 'Zhè shì wǒmen de càidān, qǐng nín kànkan.',
        meaningVi: 'Đây là thực đơn của chúng tôi, xin quý khách xem qua.',
        answerChar: '单',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '马上',
        givenWordPinyin: 'mǎshàng',
        givenWordVi: 'ngay lập tức, sắp',
        crop: {
          page: 19,
          x: 18.1,
          y: 42.5,
          w: 18.2,
          h: 10.6,
          alt: 'Nhân viên giao đồ ăn đang lấy túi thức ăn từ thùng giao hàng',
        },
        sampleSentenceZh: '外卖马上就送到了。',
        sampleSentencePinyin: 'Wàimài mǎshàng jiù sòngdào le.',
        sampleSentenceVi: 'Đồ ăn giao tận nơi sắp được giao tới ngay rồi.',
      },
      {
        num: 29,
        givenWord: '热情',
        givenWordPinyin: 'rèqíng',
        givenWordVi: 'nhiệt tình',
        crop: {
          page: 19,
          x: 18.1,
          y: 58.1,
          w: 18.2,
          h: 10.6,
          alt: 'Đầu bếp và nhân viên nhà hàng niềm nở đón tiếp khách',
        },
        sampleSentenceZh: '这家饭馆的服务员很热情。',
        sampleSentencePinyin: 'Zhè jiā fànguǎn de fúwùyuán hěn rèqíng.',
        sampleSentenceVi: 'Nhân viên phục vụ của nhà hàng này rất nhiệt tình.',
      },
      {
        num: 30,
        givenWord: '选',
        givenWordPinyin: 'xuǎn',
        givenWordVi: 'chọn, lựa chọn',
        crop: {
          page: 19,
          x: 18.1,
          y: 73.7,
          w: 18.2,
          h: 10.6,
          alt: 'Đang dùng điện thoại xem hình ảnh món ăn để chọn món',
        },
        sampleSentenceZh: '我在手机上选想吃的菜。',
        sampleSentencePinyin: 'Wǒ zài shǒujī shàng xuǎn xiǎng chī de cài.',
        sampleSentenceVi: 'Tôi đang chọn món muốn ăn trên điện thoại.',
      },
    ],
  },
};
