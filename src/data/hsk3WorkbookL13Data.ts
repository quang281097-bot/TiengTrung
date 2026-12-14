import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L13_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 13,
  imageFolder: 'hsk3-wb-lesson13',
  titleZh: '我的新邻居来自英国',
  titlePinyin: 'Wǒ de xīn línjū láizì Yīngguó',
  titleEn: 'My new neighbors come from the UK',
  titleVi: 'Hàng xóm mới của tôi đến từ nước Anh',
  pageRange: '112–120',
  audioSrc: '/audio/hsk3-wb/lesson-13.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 13 (Câu 1–10 · Trang 114–115)',

  /* ===================== 小语讲堂 (Trang 112–113) ===================== */
  similarPair: {
    charA: '白',
    charAPinyin: 'bái',
    charB: '自',
    charBPinyin: 'zì',
    diffHintVi: 'Chữ 白 (bái — trắng) bên trong khung 日 chỉ có 1 nét ngang; chữ 自 (zì — tự, từ) bên trong khung 目 có 2 nét ngang.',
    wordsA: ['白', '明白', '白色'],
    sentenceA: '他说的意思你听明白了吗？',
    sentenceAVi: 'Ý anh ấy nói bạn đã nghe hiểu rõ chưa?',
    wordsB: ['自', '来自', '自行车'],
    sentenceB: '大家好，我来自英国。',
    sentenceBVi: 'Chào mọi người, tôi đến từ nước Anh.',
  },

  polyphonic: {
    char: '只',
    readings: [
      {
        wordZh: '一只',
        pinyin: 'yì zhī',
        meaningVi: 'một chiếc / một con (lượng từ)',
        sentenceZh: '这双鞋一只大一只小，不能穿。你把它们拿回去吧。',
        sentenceVi: 'Đôi giày này một chiếc to một chiếc nhỏ, không đi được. Bạn mang chúng về đi.',
      },
      {
        wordZh: '只能',
        pinyin: 'zhǐ néng',
        meaningVi: 'chỉ có thể, đành phải',
        sentenceZh: '明天下雨的话，就只能在家看电视了。',
        sentenceVi: 'Nếu ngày mai trời mưa thì đành chỉ có thể ở nhà xem TV thôi.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '请客与做客',
      themeEn: 'Hosting and Visiting',
      themeVi: 'Mời khách & Làm khách',
      words: [
        '请客', '做客', '客人', '邻居', '夫妻', '丈夫', '妻子', '老', '欢迎',
        '礼物', '酒', '咖啡', '茶', '饮料', '菜', '糖', '杯子', '盘子', '晚会', '聊天儿',
      ],
    },
    {
      themeZh: '地图与区域',
      themeEn: 'Maps and Regions',
      themeVi: 'Bản đồ & Khu vực',
      words: ['地图', '南方', '北方', '东方', '西方', '来自'],
    },
  ],

  wordBankDetails: [
    {
      zh: '老',
      pinyin: 'lǎo',
      pos: 'adj.',
      meaningVi: 'cũ, lâu năm, già',
      collocationZh: '老房子',
      exampleZh: '这个老城有几百年的历史。',
      dialogueA: '你认识王老师吗？',
      dialogueB: '认识，我们是很多年的老朋友。',
    },
    {
      zh: '子',
      pinyin: 'zi',
      pos: 'suf.',
      meaningVi: 'hậu tố danh từ',
      collocationZh: '杯子',
      exampleZh: '桌子上放着好几个盘子。',
      dialogueA: '你们先坐着聊天儿，我去把酒拿过来。',
      dialogueB: '我跟你一起去，也把杯子拿过来。',
    },
    {
      zh: '西方',
      pinyin: 'xīfāng',
      pos: 'n.',
      meaningVi: 'phương Tây',
      collocationZh: '西方人',
      exampleZh: '他对西方文化很感兴趣。',
      dialogueA: '我最近看了几个西方电影，都很好看。',
      dialogueB: '是吗？叫什么名字？我也看看。',
    },
  ],

  /* ===================== 模拟测练 · 一、听力 (Trang 114–115) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 114, x: 24.4, y: 33.8, w: 21.8, h: 8.5, alt: 'Nhóm bạn đội mũ sinh nhật cùng chiếc bánh kem có nến' },
        captionVi: 'Tiệc sinh nhật với bánh kem cùng bạn bè',
      },
      {
        key: 'B',
        crop: { page: 114, x: 65.3, y: 33.8, w: 21.8, h: 8.5, alt: 'Gia đình bốn người ngồi trên sofa xem TV và trò chuyện' },
        captionVi: 'Gia đình ngồi trên sofa xem TV, trò chuyện',
      },
      {
        key: 'C',
        crop: { page: 114, x: 24.4, y: 45.3, w: 21.8, h: 8.5, alt: 'Người chồng lớn tuổi tặng hộp quà cho vợ mỉm cười' },
        captionVi: 'Vợ chồng lớn tuổi tặng hộp quà cho nhau',
      },
      {
        key: 'D',
        crop: { page: 114, x: 65.3, y: 45.3, w: 21.8, h: 8.5, alt: 'Nữ nhân viên văn phòng đang nghe điện thoại' },
        captionVi: 'Nhân viên đang nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '你们能来参加我的生日晚会，我非常高兴。',
            pinyin: 'Nǐmen néng lái cānjiā wǒ de shēngrì wǎnhuì, wǒ fēicháng gāoxìng.',
            vi: 'Các bạn có thể đến tham gia tiệc sinh nhật của tôi, tôi rất vui.',
          },
          {
            speaker: '男',
            zh: '我们也玩得特别开心。',
            pinyin: 'Wǒmen yě wán de tèbié kāixīn.',
            vi: 'Chúng tôi cũng chơi vô cùng vui vẻ.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '你看，我给你带回来了什么礼物？',
            pinyin: 'Nǐ kàn, wǒ gěi nǐ dài huílai le shénme lǐwù?',
            vi: 'Em xem này, anh mang quà gì về cho em đây?',
          },
          {
            speaker: '女',
            zh: '都老夫老妻了，你还送我礼物啊？谢谢。',
            pinyin: 'Dōu lǎofū-lǎoqī le, nǐ hái sòng wǒ lǐwù a? Xièxie.',
            vi: 'Vợ chồng già cả rồi mà anh còn tặng quà cho em nữa à? Cảm ơn anh.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '你晚上常常做什么？',
            pinyin: 'Nǐ wǎnshang chángcháng zuò shénme?',
            vi: 'Buổi tối bạn thường làm gì?',
          },
          {
            speaker: '男',
            zh: '我常跟家人坐在沙发上，一边看电视，一边聊天儿。',
            pinyin: 'Wǒ cháng gēn jiārén zuò zài shāfā shang, yìbiān kàn diànshì, yìbiān liáotiānr.',
            vi: 'Tôi thường ngồi trên sofa cùng gia đình, vừa xem TV vừa trò chuyện.',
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
            zh: '你不会骑自行车吗？',
            pinyin: 'Nǐ bú huì qí zìxíngchē ma?',
            vi: 'Bạn không biết đi xe đạp à?',
          },
          {
            speaker: '女',
            zh: '是的，我住的地方跟这里不同，我们住在山上，很少有机会骑。',
            pinyin: 'Shì de, wǒ zhù de dìfang gēn zhèlǐ bù tóng, wǒmen zhù zài shānshang, hěn shǎo yǒu jīhuì qí.',
            vi: 'Đúng vậy, nơi tôi sống khác với ở đây, chúng tôi sống trên núi nên rất ít có cơ hội đạp xe.',
          },
        ],
        questionZh: '关于女的，可以知道什么？',
        questionPinyin: 'Guānyú nǚ de, kěyǐ zhīdào shénme?',
        questionVi: 'Về người nữ, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '常骑车', pinyin: 'cháng qíchē', vi: 'Thường xuyên đạp xe' },
          { key: 'B', zh: '不会骑车', pinyin: 'bú huì qíchē', vi: 'Không biết đi xe đạp' },
          { key: 'C', zh: '想买自行车', pinyin: 'xiǎng mǎi zìxíngchē', vi: 'Muốn mua xe đạp' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '你在找什么书？我帮你找。',
            pinyin: 'Nǐ zài zhǎo shénme shū? Wǒ bāng nǐ zhǎo.',
            vi: 'Anh đang tìm sách gì vậy? Em tìm giúp anh.',
          },
          {
            speaker: '男',
            zh: '我没找书，我找世界地图呢，你看见了吗？',
            pinyin: 'Wǒ méi zhǎo shū, wǒ zhǎo shìjiè dìtú ne, nǐ kànjiàn le ma?',
            vi: 'Anh không tìm sách, anh đang tìm bản đồ thế giới, em có thấy không?',
          },
        ],
        questionZh: '男的在做什么？',
        questionPinyin: 'Nán de zài zuò shénme?',
        questionVi: 'Người nam đang làm gì?',
        options: [
          { key: 'A', zh: '找书', pinyin: 'zhǎo shū', vi: 'Tìm sách' },
          { key: 'B', zh: '看地图', pinyin: 'kàn dìtú', vi: 'Xem bản đồ' },
          { key: 'C', zh: '找地图', pinyin: 'zhǎo dìtú', vi: 'Tìm bản đồ' },
        ],
        correctKey: 'C',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '女',
            zh: '您做过什么工作？',
            pinyin: 'Nín zuòguo shénme gōngzuò?',
            vi: 'Anh từng làm công việc gì rồi?',
          },
          {
            speaker: '男',
            zh: '我以前是大学老师，主要教东西方文化。',
            pinyin: 'Wǒ yǐqián shì dàxué lǎoshī, zhǔyào jiāo dōngxīfāng wénhuà.',
            vi: 'Trước đây tôi là giảng viên đại học, chủ yếu dạy văn hóa Đông Tây.',
          },
          {
            speaker: '女',
            zh: '那您现在为什么想来我们公司？',
            pinyin: 'Nà nín xiànzài wèishénme xiǎng lái wǒmen gōngsī?',
            vi: 'Vậy tại sao bây giờ anh muốn đến công ty chúng tôi?',
          },
          {
            speaker: '男',
            zh: '我喜欢学习新东西，也想换一个新的工作环境。',
            pinyin: 'Wǒ xǐhuan xuéxí xīn dōngxi, yě xiǎng huàn yí gè xīn de gōngzuò huánjìng.',
            vi: 'Tôi thích học những điều mới, cũng muốn đổi một môi trường làm việc mới.',
          },
        ],
        questionZh: '男的现在在做什么？',
        questionPinyin: 'Nán de xiànzài zài zuò shénme?',
        questionVi: 'Người nam hiện đang làm gì?',
        options: [
          { key: 'A', zh: '找工作', pinyin: 'zhǎo gōngzuò', vi: 'Tìm việc làm' },
          { key: 'B', zh: '学习新东西', pinyin: 'xuéxí xīn dōngxi', vi: 'Học điều mới' },
          { key: 'C', zh: '教东西方文化', pinyin: 'jiāo dōngxīfāng wénhuà', vi: 'Dạy văn hóa Đông Tây' },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '这辆自行车是我十二岁生日时妈妈送给我的礼物，直到现在我还骑着它上学。',
            pinyin: 'Zhè liàng zìxíngchē shì wǒ shí\'èr suì shēngrì shí māma sòng gěi wǒ de lǐwù, zhídào xiànzài wǒ hái qízhe tā shàngxué.',
            vi: 'Chiếc xe đạp này là món quà mẹ tặng tôi dịp sinh nhật 12 tuổi, cho đến tận bây giờ tôi vẫn đạp nó đi học.',
          },
        ],
        questionZh: '关于那辆自行车，可以知道什么？',
        questionPinyin: 'Guānyú nà liàng zìxíngchē, kěyǐ zhīdào shénme?',
        questionVi: 'Về chiếc xe đạp đó, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '她现在不骑了', pinyin: 'tā xiànzài bù qí le', vi: 'Bây giờ cô ấy không đạp nữa' },
          { key: 'B', zh: '是她的生日礼物', pinyin: 'shì tā de shēngrì lǐwù', vi: 'Là quà sinh nhật của cô ấy' },
          { key: 'C', zh: '是她送妈妈的礼物', pinyin: 'shì tā sòng māma de lǐwù', vi: 'Là quà cô ấy tặng mẹ' },
        ],
        correctKey: 'B',
      },
      {
        num: 8,
        lines: [
          {
            zh: '明天是我第一次去邻居家做客，我有点儿紧张。我准备好了一瓶酒，打算再去买点儿水果，不知道他们会不会喜欢。',
            pinyin: 'Míngtiān shì wǒ dì-yī cì qù línjū jiā zuòkè, wǒ yǒudiǎnr jǐnzhāng. Wǒ zhǔnbèi hǎo le yì píng jiǔ, dǎsuàn zài qù mǎi diǎnr shuǐguǒ, bù zhīdào tāmen huì bu huì xǐhuan.',
            vi: 'Ngày mai là lần đầu tiên tôi đến nhà hàng xóm làm khách, tôi hơi hồi hộp. Tôi đã chuẩn bị sẵn một chai rượu, dự định sẽ đi mua thêm ít hoa quả nữa, không biết họ có thích không.',
          },
        ],
        questionZh: '说话人已经准备好了什么礼物？',
        questionPinyin: 'Shuōhuàrén yǐjīng zhǔnbèi hǎo le shénme lǐwù?',
        questionVi: 'Người nói đã chuẩn bị sẵn món quà gì rồi?',
        options: [
          { key: 'A', zh: '酒', pinyin: 'jiǔ', vi: 'Rượu' },
          { key: 'B', zh: '花', pinyin: 'huā', vi: 'Hoa' },
          { key: 'C', zh: '水果', pinyin: 'shuǐguǒ', vi: 'Hoa quả' },
        ],
        correctKey: 'A',
      },
      {
        num: 9,
        lines: [
          {
            zh: '下周我们学校放假，我打算去中国北方旅游。我一放假就走，在那儿玩两个星期。除了北京以外，我还要去三个城市。虽然我去过一次北京了，但是上次只玩了一天，很多想去的地方都没有去，这次我要都玩一遍。',
            pinyin: 'Xià zhōu wǒmen xuéxiào fàngjià, wǒ dǎsuàn qù Zhōngguó běifāng lǚyóu. Wǒ yí fàngjià jiù zǒu, zài nàr wán liǎng gè xīngqī. Chúle Běijīng yǐwài, wǒ hái yào qù sān gè chéngshì. Suīrán wǒ qùguo yí cì Běijīng le, dànshì shàngcì zhǐ wán le yì tiān, hěn duō xiǎng qù de dìfang dōu méiyǒu qù, zhècì wǒ yào dōu wán yí biàn.',
            vi: 'Tuần sau trường chúng tôi nghỉ lễ, tôi dự định đi du lịch miền Bắc Trung Quốc. Hễ được nghỉ là tôi đi ngay, chơi ở đó hai tuần. Ngoài Bắc Kinh ra, tôi còn định đi ba thành phố nữa. Tuy tôi đã từng đi Bắc Kinh một lần rồi, nhưng lần trước chỉ chơi có một ngày, nhiều nơi muốn đi đều chưa kịp đi, lần này tôi muốn đi chơi hết một lượt.',
          },
        ],
        questionZh: '说话人这次要在中国北方玩多长时间？',
        questionPinyin: 'Shuōhuàrén zhècì yào zài Zhōngguó běifāng wán duō cháng shíjiān?',
        questionVi: 'Lần này người nói định chơi ở miền Bắc Trung Quốc bao lâu?',
        options: [
          { key: 'A', zh: '两天', pinyin: 'liǎng tiān', vi: 'Hai ngày' },
          { key: 'B', zh: '一周', pinyin: 'yì zhōu', vi: 'Một tuần' },
          { key: 'C', zh: '两个星期', pinyin: 'liǎng gè xīngqī', vi: 'Hai tuần lễ' },
        ],
        correctKey: 'C',
      },
      {
        num: 10,
        lines: [
          {
            zh: '（同第9题短文）除了北京以外，我还要去三个城市。这次我要都玩一遍。',
            pinyin: '(Tóng dì 9 tí duǎnwén) Chúle Běijīng yǐwài, wǒ hái yào qù sān gè chéngshì. Zhècì wǒ yào dōu wán yí biàn.',
            vi: '(Cùng đoạn văn câu 9) Ngoài Bắc Kinh ra, tôi còn đi thêm 3 thành phố nữa — tổng cộng 4 nơi.',
          },
        ],
        questionZh: '说话人这次要去几个地方？',
        questionPinyin: 'Shuōhuàrén zhècì yào qù jǐ gè dìfang?',
        questionVi: 'Lần này người nói định đi mấy nơi?',
        options: [
          { key: 'A', zh: '两个', pinyin: 'liǎng gè', vi: 'Hai nơi' },
          { key: 'B', zh: '三个', pinyin: 'sān gè', vi: 'Ba nơi' },
          { key: 'C', zh: '四个', pinyin: 'sì gè', vi: 'Bốn nơi' },
        ],
        correctKey: 'C',
      },
    ],
  },

  /* ===================== 模拟测练 · 二、阅读 (Trang 116–118) ===================== */
  reading: {
    part1Options: [
      { key: 'A', zh: '这些都是我去过的地方。', pinyin: 'Zhèxiē dōu shì wǒ qùguo de dìfang.', vi: 'Đây đều là những nơi tôi từng đi qua.' },
      { key: 'B', zh: '谢谢，我很喜欢这位画家。', pinyin: 'Xièxie, wǒ hěn xǐhuan zhè wèi huàjiā.', vi: 'Cảm ơn, tôi rất thích vị họa sĩ này.' },
      { key: 'C', zh: '不好意思，可能是糖放多了。', pinyin: 'Bù hǎoyìsi, kěnéng shì táng fàng duō le.', vi: 'Xin lỗi nhé, có lẽ là cho hơi nhiều đường rồi.' },
      { key: 'D', zh: '好的，没想到天气越来越冷了。', pinyin: 'Hǎo de, méi xiǎngdào tiānqì yuèláiyuè lěng le.', vi: 'Được rồi, không ngờ trời ngày càng lạnh thế.' },
      { key: 'E', zh: '当然。我们先坐公交车，然后换地铁。', pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.', vi: 'Tất nhiên. Chúng ta đi xe buýt trước rồi đổi sang tàu điện ngầm. (Ví dụ)' },
      { key: 'F', zh: '那是张先生和王女士，他们是夫妻。', pinyin: 'Nà shì Zhāng xiānsheng hé Wáng nǚshì, tāmen shì fūqī.', vi: 'Đó là ông Trương và bà Vương, họ là vợ chồng.' },
    ],
    part1: [
      { num: 11, zh: '那边的两个人是谁？', pinyin: 'Nàbiān de liǎng gè rén shì shéi?', vi: 'Hai người đằng kia là ai thế?', correctKey: 'F' },
      { num: 12, zh: '你把蛋糕做得太甜了。', pinyin: 'Nǐ bǎ dàngāo zuò de tài tián le.', vi: 'Bạn làm bánh ngọt quá rồi.', correctKey: 'C' },
      { num: 13, zh: '你的地图上怎么有这么多红点？', pinyin: 'Nǐ de dìtú shang zěnme yǒu zhème duō hóngdiǎn?', vi: 'Sao trên bản đồ của bạn có nhiều chấm đỏ thế?', correctKey: 'A' },
      { num: 14, zh: '我觉得你们家的这些画太漂亮了。', pinyin: 'Wǒ juéde nǐmen jiā de zhèxiē huà tài piàoliang le.', vi: 'Tôi thấy mấy bức tranh nhà bạn đẹp quá đi mất.', correctKey: 'B' },
      { num: 15, zh: '明天有雪，出去的话，就再加一件衣服吧。', pinyin: 'Míngtiān yǒu xuě, chūqù de huà, jiù zài jiā yí jiàn yīfu ba.', vi: 'Ngày mai có tuyết, nếu ra ngoài thì mặc thêm một chiếc áo nhé.', correctKey: 'D' },
    ],
    part2WordBank: [
      { key: 'A', zh: '请客', pinyin: 'qǐngkè', vi: 'mời khách, khao' },
      { key: 'B', zh: '感到', pinyin: 'gǎndào', vi: 'cảm thấy' },
      { key: 'C', zh: '不同', pinyin: 'bù tóng', vi: 'khác nhau' },
      { key: 'D', zh: '放心', pinyin: 'fàngxīn', vi: 'yên tâm' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '来自', pinyin: 'láizì', vi: 'đến từ' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '我在比赛中得到了好成绩，（   ）特别快乐。',
            pinyin: 'Wǒ zài bǐsài zhōng dédào le hǎo chéngjì, (gǎndào) tèbié kuàilè.',
            vi: 'Tôi đạt được thành tích tốt trong cuộc thi, cảm thấy vô cùng vui sướng.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 17,
        lines: [
          {
            zh: '老师，我有一个问题：这两个词有什么（   ）？',
            pinyin: 'Lǎoshī, wǒ yǒu yí gè wèntí: zhè liǎng gè cí yǒu shénme (bù tóng)?',
            vi: 'Thưa cô, em có một câu hỏi: hai từ này có điểm gì khác nhau ạ?',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 18,
        lines: [
          {
            zh: '大家好，我（   ）英国，欢迎你们有时间去旅游。',
            pinyin: 'Dàjiā hǎo, wǒ (láizì) Yīngguó, huānyíng nǐmen yǒu shíjiān qù lǚyóu.',
            vi: 'Chào mọi người, tôi đến từ nước Anh, hoan nghênh các bạn khi nào có thời gian đến du lịch.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '今天我（   ），您想吃什么就点什么。',
            pinyin: 'Jīntiān wǒ (qǐngkè), nín xiǎng chī shénme jiù diǎn shénme.',
            vi: 'Hôm nay tôi mời, anh/chị muốn ăn gì cứ gọi nhé.',
          },
          {
            speaker: 'B',
            zh: '您太客气了，我吃什么都可以。',
            pinyin: 'Nín tài kèqi le, wǒ chī shénme dōu kěyǐ.',
            vi: 'Anh/chị khách sáo quá, tôi ăn gì cũng được.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '下课后，别忘了把这些书放回办公室去。',
            pinyin: 'Xiàkè hòu, bié wàng le bǎ zhèxiē shū fàng huí bàngōngshì qù.',
            vi: 'Sau giờ học, đừng quên mang mấy cuốn sách này đặt lại về văn phòng nhé.',
          },
          {
            speaker: 'B',
            zh: '好的，李老师，您（   ）吧。',
            pinyin: 'Hǎo de, Lǐ lǎoshī, nín (fàngxīn) ba.',
            vi: 'Vâng ạ, thầy Lý, thầy cứ yên tâm nhé.',
          },
        ],
        correctKey: 'D',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh: '喂，我才看见您的电话，刚才我去楼下接几位客人，没带手机。您找我有什么事？',
        passagePinyin: 'Wéi, wǒ cái kànjiàn nín de diànhuà, gāngcái wǒ qù lóuxià jiē jǐ wèi kèrén, méi dài shǒujī. Nín zhǎo wǒ yǒu shénme shì?',
        passageVi: 'A lô, tôi mới thấy cuộc gọi của anh/chị, vừa nãy tôi xuống lầu đón mấy vị khách, không mang theo điện thoại. Anh/chị tìm tôi có việc gì thế?',
        questionZh: '他正在做什么？',
        questionPinyin: 'Tā zhèngzài zuò shénme?',
        questionVi: 'Anh ấy đang làm gì?',
        options: [
          { key: 'A', zh: '打电话', pinyin: 'dǎ diànhuà', vi: 'Gọi điện thoại' },
          { key: 'B', zh: '接客人', pinyin: 'jiē kèrén', vi: 'Đón khách' },
          { key: 'C', zh: '往楼下走', pinyin: 'wǎng lóuxià zǒu', vi: 'Đi xuống lầu' },
        ],
        correctKey: 'A',
      },
      {
        num: 22,
        passageZh: '你写作业以前先复习笔记吗？小安跟你不同，她是遇到不会做的题再看笔记。',
        passagePinyin: 'Nǐ xiě zuòyè yǐqián xiān fùxí bǐjì ma? Xiǎo Ān gēn nǐ bù tóng, tā shì yùdào bú huì zuò de tí zài kàn bǐjì.',
        passageVi: 'Trước khi làm bài tập bạn có ôn lại vở ghi trước không? Tiểu An khác với bạn, cô ấy là cứ gặp bài không biết làm mới xem lại vở ghi.',
        questionZh: '小安是怎么做的？',
        questionPinyin: 'Xiǎo Ān shì zěnme zuò de?',
        questionVi: 'Tiểu An làm như thế nào?',
        options: [
          { key: 'A', zh: '先复习', pinyin: 'xiān fùxí', vi: 'Ôn tập trước' },
          { key: 'B', zh: '先写作业', pinyin: 'xiān xiě zuòyè', vi: 'Làm bài tập trước' },
          { key: 'C', zh: '边看笔记边写作业', pinyin: 'biān kàn bǐjì biān xiě zuòyè', vi: 'Vừa xem vở ghi vừa làm bài tập' },
        ],
        correctKey: 'B',
      },
      {
        num: 23,
        passageZh: '明天晚上公司有一个晚会，小丽很想参加，但是她找不到合适的衣服，需要买一条新裙子。小丽希望同事明天有时间的话，能和她一起去买，但是同事明天白天要去开会，没有时间去商场，只能和小丽在晚会上见了。',
        passagePinyin: 'Míngtiān wǎnshang gōngsī yǒu yí gè wǎnhuì, Xiǎolì hěn xiǎng cānjiā, dànshì tā zhǎo bu dào héshì de yīfu, xūyào mǎi yì tiáo xīn qúnzi. Xiǎolì xīwàng tóngshì míngtiān yǒu shíjiān de huà, néng hé tā yìqǐ qù mǎi, dànshì tóngshì míngtiān báitiān yào qù kāihuì, méiyǒu shíjiān qù shāngchǎng, zhǐ néng hé Xiǎolì zài wǎnhuì shang jiàn le.',
        passageVi: 'Tối mai công ty có một buổi tiệc tối, Tiểu Lệ rất muốn tham gia, nhưng cô ấy không tìm được bộ quần áo phù hợp, cần mua một chiếc váy mới. Tiểu Lệ hy vọng nếu ngày mai đồng nghiệp có thời gian thì có thể đi mua cùng cô ấy, nhưng ban ngày mai đồng nghiệp phải đi họp, không có thời gian ra trung tâm thương mại, đành chỉ có thể gặp Tiểu Lệ ở buổi tiệc tối thôi.',
        questionZh: '小丽明天做什么？',
        questionPinyin: 'Xiǎolì míngtiān zuò shénme?',
        questionVi: 'Ngày mai Tiểu Lệ làm gì?',
        options: [
          { key: 'A', zh: '买衣服', pinyin: 'mǎi yīfu', vi: 'Mua quần áo' },
          { key: 'B', zh: '去开会', pinyin: 'qù kāihuì', vi: 'Đi họp' },
          { key: 'C', zh: '和朋友吃饭', pinyin: 'hé péngyou chīfàn', vi: 'Ăn cơm với bạn' },
        ],
        correctKey: 'A',
      },
      {
        num: 24,
        passageZh: '（同第23题短文）但是同事明天白天要去开会，没有时间去商场，只能和小丽在晚会上见了。',
        passagePinyin: '(Tóng dì 23 tí duǎnwén) Dànshì tóngshì míngtiān báitiān yào qù kāihuì, méiyǒu shíjiān qù shāngchǎng, zhǐ néng hé Xiǎolì zài wǎnhuì shang jiàn le.',
        passageVi: '(Cùng đoạn văn câu 23) Nhưng ban ngày mai đồng nghiệp phải đi họp, không có thời gian ra trung tâm thương mại, chỉ có thể gặp Tiểu Lệ ở buổi tiệc tối.',
        questionZh: '关于同事，可以知道什么？',
        questionPinyin: 'Guānyú tóngshì, kěyǐ zhīdào shénme?',
        questionVi: 'Về người đồng nghiệp, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '要去参加晚会', pinyin: 'yào qù cānjiā wǎnhuì', vi: 'Sẽ đi tham gia buổi tiệc tối' },
          { key: 'B', zh: '没有合适的衣服', pinyin: 'méiyǒu héshì de yīfu', vi: 'Không có quần áo phù hợp' },
          { key: 'C', zh: '要跟小丽去买裙子', pinyin: 'yào gēn Xiǎolì qù mǎi qúnzi', vi: 'Sẽ đi mua váy cùng Tiểu Lệ' },
        ],
        correctKey: 'A',
      },
    ],
  },

  /* ===================== 模拟测练 · 三、书写 (Trang 119–120) ===================== */
  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '我下周休假，打算去（',
        afterBlankZh: '）方旅游。',
        targetPinyin: 'nán',
        fullPinyin: 'Wǒ xià zhōu xiūjià, dǎsuàn qù nánfāng lǚyóu.',
        meaningVi: 'Tuần sau tôi nghỉ phép, dự định đi du lịch miền Nam.',
        answerChar: '南',
      },
      {
        num: 26,
        beforeBlankZh: '五个人点四个菜有点儿少，再（',
        afterBlankZh: '）两个吧。',
        targetPinyin: 'jiā',
        fullPinyin: 'Wǔ gè rén diǎn sì gè cài yǒudiǎnr shǎo, zài jiā liǎng gè ba.',
        meaningVi: 'Năm người gọi bốn món hơi ít, gọi thêm hai món nữa đi.',
        answerChar: '加',
      },
      {
        num: 27,
        beforeBlankZh: '今天是我的生日，这是妈妈送我的生日（',
        afterBlankZh: '）物。',
        targetPinyin: 'lǐ',
        fullPinyin: 'Jīntiān shì wǒ de shēngrì, zhè shì māma sòng wǒ de shēngrì lǐwù.',
        meaningVi: 'Hôm nay là sinh nhật tôi, đây là món quà sinh nhật mẹ tặng tôi.',
        answerChar: '礼',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '做客',
        givenWordPinyin: 'zuòkè',
        givenWordVi: 'làm khách, đến chơi nhà',
        crop: { page: 120, x: 18.6, y: 42.8, w: 19.3, h: 10.8, alt: 'Hai gia đình vui vẻ chào hỏi và tặng quà trước cửa nhà' },
        sampleSentenceZh: '周末我们一家人去朋友家做客，还带了礼物。',
        sampleSentencePinyin: 'Zhōumò wǒmen yìjiārén qù péngyou jiā zuòkè, hái dài le lǐwù.',
        sampleSentenceVi: 'Cuối tuần cả nhà chúng tôi đến nhà bạn làm khách, còn mang theo quà nữa.',
      },
      {
        num: 29,
        givenWord: '盘子',
        givenWordPinyin: 'pánzi',
        givenWordVi: 'cái đĩa',
        crop: { page: 120, x: 18.6, y: 58.8, w: 19.3, h: 10.8, alt: 'Người phụ nữ đang rửa đĩa ở bồn rửa bát' },
        sampleSentenceZh: '吃完饭以后，妈妈正在厨房洗盘子。',
        sampleSentencePinyin: 'Chīwán fàn yǐhòu, māma zhèngzài chúfáng xǐ pánzi.',
        sampleSentenceVi: 'Sau khi ăn cơm xong, mẹ đang rửa đĩa trong bếp.',
      },
      {
        num: 30,
        givenWord: '聊天儿',
        givenWordPinyin: 'liáotiānr',
        givenWordVi: 'trò chuyện, tán gẫu',
        crop: { page: 120, x: 18.6, y: 74.8, w: 19.3, h: 10.8, alt: 'Ba cô gái đang ngồi trong quán cà phê cười nói vui vẻ' },
        sampleSentenceZh: '她们三个人在咖啡店里一边喝咖啡，一边聊天儿。',
        sampleSentencePinyin: 'Tāmen sān gè rén zài kāfēidiàn li yìbiān hē kāfēi, yìbiān liáotiānr.',
        sampleSentenceVi: 'Ba người họ đang ở quán cà phê vừa uống cà phê vừa trò chuyện.',
      },
    ],
  },
};
