import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L15_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 15,
  imageFolder: 'hsk3-wb-lesson15',
  titleZh: '我是半个南京人',
  titlePinyin: 'Wǒ shì bàn gè Nánjīngrén',
  titleEn: 'I am basically half a Nanjing local',
  titleVi: 'Tôi là nửa người Nam Kinh',
  pageRange: '130–138',
  audioSrc: '/audio/hsk3-wb/lesson-15.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 15 (Câu 1–10 · Trang 132–133)',

  /* ===================== 小语讲堂 (Trang 130–131) ===================== */
  similarPair: {
    charA: '怕',
    charAPinyin: 'pà',
    charB: '拍',
    charBPinyin: 'pāi',
    diffHintVi: 'Chữ 怕 (pà — sợ) bên trái là bộ Tâm đứng (忄, liên quan đến tâm lý); chữ 拍 (pāi — vỗ, chụp ảnh) bên trái là bộ Tài gẩy (扌, liên quan đến động tác tay).',
    wordsA: ['怕', '不怕'],
    sentenceA: '我还有很多时间，不怕干不完。',
    sentenceAVi: 'Tôi vẫn còn rất nhiều thời gian, không sợ làm không xong.',
    wordsB: ['拍', '拍照'],
    sentenceB: '你能帮我们拍张照吗？',
    sentenceBVi: 'Bạn có thể giúp chúng tôi chụp một tấm ảnh không?',
  },

  polyphonic: {
    char: '了',
    readings: [
      {
        wordZh: '为了',
        pinyin: 'wèile',
        meaningVi: 'để, vì (biểu thị mục đích)',
        sentenceZh: '为了早点儿出去玩，孩子不一会儿就把作业写完了。',
        sentenceVi: 'Để được ra ngoài chơi sớm một chút, đứa trẻ chỉ một lát đã làm xong bài tập rồi.',
      },
      {
        wordZh: '了解',
        pinyin: 'liǎojiě',
        meaningVi: 'hiểu rõ, tìm hiểu',
        sentenceZh: '根据我对他的了解，他一定会想办法帮助你的。',
        sentenceVi: 'Theo sự hiểu biết của tôi về anh ấy, anh ấy nhất định sẽ tìm cách giúp đỡ bạn.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '社区与方位',
      themeEn: 'Community and Location',
      themeVi: 'Khu dân cư & Phương hướng',
      words: [
        '小区', '附近', '马路', '经过', '花园', '公园', '路边',
        '东', '南', '西', '北', '西北', '西南', '东北', '东南',
      ],
    },
    {
      themeZh: '旅行与景观',
      themeEn: 'Travel and Landscape',
      themeVi: 'Du lịch & Cảnh quan',
      words: ['旅游', '游客', '景点', '外地', '山', '河', '海', '黄河', '南京', '有名', '草地'],
    },
  ],

  wordBankDetails: [
    {
      zh: '路边',
      pinyin: 'lùbiān',
      pos: 'n.',
      meaningVi: 'ven đường, bên đường',
      collocationZh: '站在路边',
      exampleZh: '我把自行车放在路边了。',
      dialogueA: '我还没看见你，你在哪儿？',
      dialogueB: '我站在路边，穿着一件黄色的衣服。',
    },
    {
      zh: '西南',
      pinyin: 'xīnán',
      pos: 'n.',
      meaningVi: 'Tây Nam',
      collocationZh: '西南风',
      exampleZh: '中国的西南有很多高山。',
      dialogueA: '你去过中国的西南吗？',
      dialogueB: '没去过，我只去过上海。',
    },
    {
      zh: '东北',
      pinyin: 'dōngběi',
      pos: 'n.',
      meaningVi: 'Đông Bắc',
      collocationZh: '东北人',
      exampleZh: '冬天的时候，中国的东北特别冷。',
      dialogueA: '明天刮东北风，你多穿点儿。',
      dialogueB: '好，我会多穿一件衣服的。',
    },
    {
      zh: '东南',
      pinyin: 'dōngnán',
      pos: 'n.',
      meaningVi: 'Đông Nam',
      collocationZh: '东南方',
      exampleZh: '这个小区在城市的东南边。',
      dialogueA: '这个假期你打算去哪儿旅游？',
      dialogueB: '我打算往东南走，那边有很多旅游城市。',
    },
  ],

  /* ===================== 模拟测练 · 一、听力 (Trang 132–133) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 132, x: 24.2, y: 33.8, w: 21.3, h: 8.6, alt: 'Các em nhỏ đang chơi trò chơi cạnh chiếc lều trong phòng' },
        captionVi: 'Các em nhỏ đang chơi trò chơi trong phòng',
      },
      {
        key: 'B',
        crop: { page: 132, x: 64.2, y: 33.8, w: 21.3, h: 8.6, alt: 'Hai du khách đang giơ điện thoại chụp ảnh kiến trúc cổ ở điểm du lịch' },
        captionVi: 'Du khách đang chụp ảnh tại điểm tham quan',
      },
      {
        key: 'C',
        crop: { page: 132, x: 24.2, y: 45.4, w: 21.3, h: 8.6, alt: 'Người bố ngồi trên bãi cỏ công viên dạy các con vẽ tranh' },
        captionVi: 'Bố dạy các con vẽ tranh trên bãi cỏ',
      },
      {
        key: 'D',
        crop: { page: 132, x: 64.2, y: 45.4, w: 21.3, h: 8.6, alt: 'Nữ nhân viên văn phòng đang nghe điện thoại' },
        captionVi: 'Nhân viên đang nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '孩子们呢？叫他们过来吃饭。',
            pinyin: 'Háizimen ne? Jiào tāmen guòlái chīfàn.',
            vi: 'Mấy đứa trẻ đâu rồi? Gọi chúng qua ăn cơm đi.',
          },
          {
            speaker: '男',
            zh: '他们在房间里做游戏呢，我去叫他们。',
            pinyin: 'Tāmen zài fángjiān li zuò yóuxì ne, wǒ qù jiào tāmen.',
            vi: 'Chúng đang chơi trò chơi trong phòng đấy, để anh đi gọi chúng.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '这个景点很有名，很多外地游客都会来这儿。',
            pinyin: 'Zhège jǐngdiǎn hěn yǒumíng, hěn duō wàidì yóukè dōu huì lái zhèr.',
            vi: 'Điểm tham quan này rất nổi tiếng, rất nhiều du khách từ nơi khác đều đến đây.',
          },
          {
            speaker: '女',
            zh: '真的很漂亮，我照几张照片。',
            pinyin: 'Zhēn de hěn piàoliang, wǒ zhào jǐ zhāng zhàopiàn.',
            vi: 'Đẹp thật đấy, tôi chụp vài tấm ảnh nhé.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '今天下午你们去四季公园了吗？',
            pinyin: 'Jīntiān xiàwǔ nǐmen qù Sìjì Gōngyuán le ma?',
            vi: 'Chiều nay mọi người có đi công viên Bốn Mùa không?',
          },
          {
            speaker: '男',
            zh: '对，我在草地上教孩子们画画儿，我们玩了一个下午。',
            pinyin: 'Duì, wǒ zài cǎodì shang jiāo háizimen huàhuàr, wǒmen wán le yí gè xiàwǔ.',
            vi: 'Đúng rồi, tôi dạy bọn trẻ vẽ tranh trên bãi cỏ, chúng tôi chơi suốt cả buổi chiều.',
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
            zh: '我点了一个鱼、一个鸡肉，你还想吃什么？',
            pinyin: 'Wǒ diǎn le yí gè yú, yí gè jīròu, nǐ hái xiǎng chī shénme?',
            vi: 'Anh gọi một món cá và một món thịt gà rồi, em còn muốn ăn gì nữa?',
          },
          {
            speaker: '女',
            zh: '那我再点碗面吧，这家饭馆的鸡蛋面很有名。',
            pinyin: 'Nà wǒ zài diǎn wǎn miàn ba, zhè jiā fànguǎn de jīdànmiàn hěn yǒumíng.',
            vi: 'Vậy em gọi thêm một bát mì nhé, mì trứng của quán ăn này rất nổi tiếng.',
          },
        ],
        questionZh: '那家饭馆什么很有名？',
        questionPinyin: 'Nà jiā fànguǎn shénme hěn yǒumíng?',
        questionVi: 'Quán ăn đó nổi tiếng về món gì?',
        options: [
          { key: 'A', zh: '鱼', pinyin: 'yú', vi: 'Cá' },
          { key: 'B', zh: '鸡肉', pinyin: 'jīròu', vi: 'Thịt gà' },
          { key: 'C', zh: '鸡蛋面', pinyin: 'jīdànmiàn', vi: 'Mì trứng' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '您是西北人，为什么刚搬到这里一个星期就习惯了这里的天气？',
            pinyin: 'Nín shì Xīběirén, wèishénme gāng bāndào zhèlǐ yí gè xīngqī jiù xíguàn le zhèlǐ de tiānqì?',
            vi: 'Anh là người Tây Bắc, sao mới chuyển đến đây một tuần đã quen với thời tiết ở đây rồi?',
          },
          {
            speaker: '男',
            zh: '这跟我以前在南方上大学有关系。',
            pinyin: 'Zhè gēn wǒ yǐqián zài nánfāng shàng dàxué yǒu guānxi.',
            vi: 'Chuyện này có liên quan đến việc trước đây tôi học đại học ở miền Nam.',
          },
        ],
        questionZh: '关于男的，可以知道什么？',
        questionPinyin: 'Guānyú nán de, kěyǐ zhīdào shénme?',
        questionVi: 'Về người nam, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '是南方人', pinyin: 'shì nánfāngrén', vi: 'Là người miền Nam' },
          { key: 'B', zh: '来这儿很久了', pinyin: 'lái zhèr hěn jiǔ le', vi: 'Đã đến đây rất lâu rồi' },
          { key: 'C', zh: '在南方上的大学', pinyin: 'zài nánfāng shàng de dàxué', vi: 'Học đại học ở miền Nam' },
        ],
        correctKey: 'C',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '一会儿你去学校接儿子放学吧。',
            pinyin: 'Yíhuìr nǐ qù xuéxiào jiē érzi fàngxué ba.',
            vi: 'Lát nữa em đi đến trường đón con trai tan học nhé.',
          },
          {
            speaker: '女',
            zh: '行，你怎么了？不舒服吗？',
            pinyin: 'Xíng, nǐ zěnme le? Bù shūfu ma?',
            vi: 'Được, anh làm sao thế? Không khỏe à?',
          },
          {
            speaker: '男',
            zh: '今天太忙了，现在觉得有点儿累。',
            pinyin: 'Jīntiān tài máng le, xiànzài juéde yǒudiǎnr lèi.',
            vi: 'Hôm nay bận quá, giờ anh thấy hơi mệt.',
          },
          {
            speaker: '女',
            zh: '那你先睡会儿，休息休息。',
            pinyin: 'Nà nǐ xiān shuì huìr, xiūxi xiūxi.',
            vi: 'Vậy anh ngủ một lát đi, nghỉ ngơi chút nhé.',
          },
        ],
        questionZh: '男的怎么了？',
        questionPinyin: 'Nán de zěnme le?',
        questionVi: 'Người nam làm sao thế?',
        options: [
          { key: 'A', zh: '生病了', pinyin: 'shēngbìng le', vi: 'Bị ốm rồi' },
          { key: 'B', zh: '有点儿累', pinyin: 'yǒudiǎnr lèi', vi: 'Hơi mệt một chút' },
          { key: 'C', zh: '睡觉睡多了', pinyin: 'shuìjiào shuì duō le', vi: 'Ngủ nhiều quá' },
        ],
        correctKey: 'B',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '老人们常说，春天最好喝花茶，夏天最好喝绿茶，冬天最好喝红茶。很多中国人会根据季节的变化来决定喝什么茶。',
            pinyin: 'Lǎorénmen cháng shuō, chūntiān zuìhǎo hē huāchá, xiàtiān zuìhǎo hē lǜchá, dōngtiān zuìhǎo hē hóngchá. Hěn duō Zhōngguórén huì gēnjù jìjié de biànhuà lái juédìng hē shénme chá.',
            vi: 'Người lớn tuổi thường nói, mùa xuân tốt nhất nên uống trà hoa, mùa hè tốt nhất nên uống trà xanh, mùa đông tốt nhất nên uống trà đen. Rất nhiều người Trung Quốc sẽ căn cứ vào sự thay đổi của các mùa để quyết định uống loại trà nào.',
          },
        ],
        questionZh: '夏天最好喝什么茶？',
        questionPinyin: 'Xiàtiān zuìhǎo hē shénme chá?',
        questionVi: 'Mùa hè tốt nhất nên uống trà gì?',
        options: [
          { key: 'A', zh: '花茶', pinyin: 'huāchá', vi: 'Trà hoa' },
          { key: 'B', zh: '绿茶', pinyin: 'lǜchá', vi: 'Trà xanh' },
          { key: 'C', zh: '红茶', pinyin: 'hóngchá', vi: 'Trà đen (hồng trà)' },
        ],
        correctKey: 'B',
      },
      {
        num: 8,
        lines: [
          {
            zh: '那个地方很有名，有蓝天、绿草和一条大河。河边长着高高的树，河里游着一种黄色的小鱼，很多游客会去那里旅游。',
            pinyin: 'Nàge dìfang hěn yǒumíng, yǒu lántiān, lǜcǎo hé yì tiáo dàhé. Hébiān zhǎngzhe gāogāo de shù, héli yóuzhe yì zhǒng huángsè de xiǎoyú, hěn duō yóukè huì qù nàlǐ lǚyóu.',
            vi: 'Nơi đó rất nổi tiếng, có trời xanh, cỏ xanh và một con sông lớn. Ven sông mọc những hàng cây cao vút, dưới sông bơi lội một loài cá nhỏ màu vàng, rất nhiều du khách sẽ đến đó du lịch.',
          },
        ],
        questionZh: '关于那个地方，可以知道什么？',
        questionPinyin: 'Guānyú nàge dìfang, kěyǐ zhīdào shénme?',
        questionVi: 'Về nơi đó, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '有高高的山', pinyin: 'yǒu gāogāo de shān', vi: 'Có ngọn núi cao' },
          { key: 'B', zh: '有蓝色的鱼', pinyin: 'yǒu lánsè de yú', vi: 'Có loài cá màu xanh lam' },
          { key: 'C', zh: '有很多游客', pinyin: 'yǒu hěn duō yóukè', vi: 'Có rất nhiều du khách' },
        ],
        correctKey: 'C',
      },
      {
        num: 9,
        lines: [
          {
            zh: '很多孩子喜欢看电视或者玩电脑游戏。虽然这会给他们带来很多快乐，可是时间太长，不但会影响学习，还会影响身体健康。孩子如果没有这些习惯，他们就可以用这个时间看书、画画，或者和其他孩子在外面玩游戏。在我看来，这些都比长时间坐在电脑或者电视前好多了。',
            pinyin: 'Hěn duō háizi xǐhuan kàn diànshì huòzhě wán diànnǎo yóuxì. Suīrán zhè huì gěi tāmen dàilái hěn duō kuàilè, kěshì shíjiān tài cháng, búdàn huì yǐngxiǎng xuéxí, hái huì yǐngxiǎng shēntǐ jiànkāng. Háizi rúguǒ méiyǒu zhèxiē xíguàn, tāmen jiù kěyǐ yòng zhège shíjiān kànshū, huàhuà, huòzhě hé qítā háizi zài wàimiàn wán yóuxì. Zài wǒ kànlái, zhèxiē dōu bǐ cháng shíjiān zuò zài diànnǎo huòzhě diànshì qián hǎo duō le.',
            vi: 'Rất nhiều trẻ em thích xem TV hoặc chơi trò chơi điện tử trên máy tính. Tuy điều này mang lại cho chúng nhiều niềm vui, nhưng nếu thời gian quá dài thì không chỉ ảnh hưởng đến việc học mà còn ảnh hưởng đến sức khỏe thể chất. Nếu trẻ không có những thói quen này, chúng có thể dùng thời gian đó để đọc sách, vẽ tranh hoặc chơi trò chơi bên ngoài cùng các bạn khác. Theo tôi thấy, những việc này đều tốt hơn nhiều so với việc ngồi lâu trước máy tính hoặc TV.',
          },
        ],
        questionZh: '为什么孩子喜欢玩电脑游戏？',
        questionPinyin: 'Wèishénme háizi xǐhuan wán diànnǎo yóuxì?',
        questionVi: 'Tại sao trẻ em thích chơi trò chơi trên máy tính?',
        options: [
          { key: 'A', zh: '很快乐', pinyin: 'hěn kuàilè', vi: 'Rất vui vẻ' },
          { key: 'B', zh: '对学习好', pinyin: 'duì xuéxí hǎo', vi: 'Tốt cho việc học' },
          { key: 'C', zh: '对身体好', pinyin: 'duì shēntǐ hǎo', vi: 'Tốt cho sức khỏe' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        lines: [
          {
            zh: '（同第9题短文）他们就可以用这个时间看书、画画，或者和其他孩子在外面玩游戏。在我看来，这些都比长时间坐在电脑或者电视前好多了。',
            pinyin: '(Tóng dì 9 tí duǎnwén) Tāmen jiù kěyǐ yòng zhège shíjiān kànshū, huàhuà, huòzhě hé qítā háizi zài wàimiàn wán yóuxì. Zài wǒ kànlái, zhèxiē dōu bǐ cháng shíjiān zuò zài diànnǎo huòzhě diànshì qián hǎo duō le.',
            vi: '(Cùng đoạn văn câu 9) Trẻ có thể đọc sách, vẽ tranh hoặc ra ngoài chơi cùng các bạn khác — tốt hơn nhiều so với ngồi trước máy tính hay TV.',
          },
        ],
        questionZh: '说话人觉得孩子做什么更好？',
        questionPinyin: 'Shuōhuàrén juéde háizi zuò shénme gèng hǎo?',
        questionVi: 'Người nói cho rằng trẻ em làm gì sẽ tốt hơn?',
        options: [
          { key: 'A', zh: '看电视', pinyin: 'kàn diànshì', vi: 'Xem TV' },
          { key: 'B', zh: '在外面玩', pinyin: 'zài wàimiàn wán', vi: 'Chơi ở bên ngoài' },
          { key: 'C', zh: '玩电脑游戏', pinyin: 'wán diànnǎo yóuxì', vi: 'Chơi trò chơi máy tính' },
        ],
        correctKey: 'B',
      },
    ],
  },

  /* ===================== 模拟测练 · 二、阅读 (Trang 134–136) ===================== */
  reading: {
    part1Options: [
      { key: 'A', zh: '对，我去过中国十个以上的城市。', pinyin: 'Duì, wǒ qùguo Zhōngguó shí gè yǐshàng de chéngshì.', vi: 'Đúng vậy, tôi đã đi hơn mười thành phố của Trung Quốc rồi.' },
      { key: 'B', zh: '我不太了解他，只跟他见过几次。', pinyin: 'Wǒ bú tài liǎojiě tā, zhǐ gēn tā jiànguo jǐ cì.', vi: 'Tôi không hiểu rõ anh ấy lắm, chỉ mới gặp anh ấy vài lần thôi.' },
      { key: 'C', zh: '我知道有一位老人很了解那里。', pinyin: 'Wǒ zhīdào yǒu yí wèi lǎorén hěn liǎojiě nàlǐ.', vi: 'Tôi biết có một cụ già rất am hiểu nơi đó.' },
      { key: 'D', zh: '不是的，昨晚看足球比赛，睡得太晚了。', pinyin: 'Bú shì de, zuówǎn kàn zúqiú bǐsài, shuì de tài wǎn le.', vi: 'Không phải đâu, tối qua xem trận bóng đá nên ngủ muộn quá.' },
      { key: 'E', zh: '当然。我们先坐公交车，然后换地铁。', pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.', vi: 'Tất nhiên. Chúng ta đi xe buýt trước rồi đổi sang tàu điện ngầm. (Ví dụ)' },
      { key: 'F', zh: '我明天要去南京旅游，把它放到朋友家了。', pinyin: 'Wǒ míngtiān yào qù Nánjīng lǚyóu, bǎ tā fàngdào péngyou jiā le.', vi: 'Ngày mai tôi đi du lịch Nam Kinh nên đã gửi nó ở nhà bạn rồi.' },
    ],
    part1: [
      { num: 11, zh: '你和小王的关系怎么样？', pinyin: 'Nǐ hé Xiǎo Wáng de guānxi zěnmeyàng?', vi: 'Mối quan hệ giữa bạn và Tiểu Vương thế nào?', correctKey: 'B' },
      { num: 12, zh: '你平时也是十点多才起床吗？', pinyin: 'Nǐ píngshí yě shì shí diǎn duō cái qǐchuáng ma?', vi: 'Bình thường bạn cũng hơn mười giờ mới ngủ dậy à?', correctKey: 'D' },
      { num: 13, zh: '听说你对中国文化特别感兴趣？', pinyin: 'Tīngshuō nǐ duì Zhōngguó wénhuà tèbié gǎn xìngqù?', vi: 'Nghe nói bạn đặc biệt hứng thú với văn hóa Trung Quốc?', correctKey: 'A' },
      { num: 14, zh: '我记得你养了一条狗，怎么不见了？', pinyin: 'Wǒ jìde nǐ yǎng le yì tiáo gǒu, zěnme bújiàn le?', vi: 'Tôi nhớ bạn nuôi một con chó, sao không thấy đâu nữa?', correctKey: 'F' },
      { num: 15, zh: '我想找个人给我讲讲那个城市的历史。', pinyin: 'Wǒ xiǎng zhǎo gè rén gěi wǒ jiǎngjiang nàge chéngshì de lìshǐ.', vi: 'Tôi muốn tìm một người kể cho tôi nghe lịch sử của thành phố đó.', correctKey: 'C' },
    ],
    part2WordBank: [
      { key: 'A', zh: '了解', pinyin: 'liǎojiě', vi: 'hiểu rõ' },
      { key: 'B', zh: '游客', pinyin: 'yóukè', vi: 'du khách' },
      { key: 'C', zh: '根据', pinyin: 'gēnjù', vi: 'căn cứ theo, dựa vào' },
      { key: 'D', zh: '遇见', pinyin: 'yùjiàn', vi: 'gặp gỡ, tình cờ gặp' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '附近', pinyin: 'fùjìn', vi: 'gần đây, lân cận' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '大家可以（   ）自己的需要选择要买的东西。',
            pinyin: 'Dàjiā kěyǐ (gēnjù) zìjǐ de xūyào xuǎnzé yào mǎi de dōngxi.',
            vi: 'Mọi người có thể căn cứ theo nhu cầu của mình để chọn thứ cần mua.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 17,
        lines: [
          {
            zh: '这些（   ）不一会儿就把要送人的礼物买好了。',
            pinyin: 'Zhèxiē (yóukè) bùyīhuìr jiù bǎ yào sòngrén de lǐwù mǎihǎo le.',
            vi: 'Những du khách này chỉ một lát đã mua xong hết quà để tặng rồi.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            zh: '我家（   ）有个公园，我经常去公园的草地上看书。',
            pinyin: 'Wǒ jiā (fùjìn) yǒu gè gōngyuán, wǒ jīngcháng qù gōngyuán de cǎodì shang kànshū.',
            vi: 'Gần nhà tôi có một công viên, tôi thường ra bãi cỏ công viên đọc sách.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你（   ）黄河的历史吗？',
            pinyin: 'Nǐ (liǎojiě) Huánghé de lìshǐ ma?',
            vi: 'Bạn có hiểu rõ lịch sử của sông Hoàng Hà không?',
          },
          {
            speaker: 'B',
            zh: '当然，我们上课的时候学过。',
            pinyin: 'Dāngrán, wǒmen shàngkè de shíhou xuéguo.',
            vi: 'Tất nhiên, chúng tôi đã học lúc trên lớp rồi.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '你今天怎么回来这么晚？',
            pinyin: 'Nǐ jīntiān zěnme huílái zhème wǎn?',
            vi: 'Sao hôm nay bạn về muộn thế?',
          },
          {
            speaker: 'B',
            zh: '我在路上（   ）了一个老朋友，跟他聊了好久。',
            pinyin: 'Wǒ zài lùshang (yùjiàn) le yí gè lǎo péngyou, gēn tā liáo le hǎo jiǔ.',
            vi: 'Trên đường tôi tình cờ gặp một người bạn cũ, trò chuyện với anh ấy rất lâu.',
          },
        ],
        correctKey: 'D',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh: '你看课文的时候别着急，一段一段地看，一个词一个词地看，一定能看懂的。',
        passagePinyin: 'Nǐ kàn kèwén de shíhou bié zháojí, yí duàn yí duàn de kàn, yí gè cí yí gè cí de kàn, yídìng néng kàndǒng de.',
        passageVi: 'Khi bạn đọc bài khóa đừng vội vàng, cứ đọc từng đoạn từng đoạn một, từng từ từng từ một, nhất định sẽ đọc hiểu được.',
        questionZh: '看课文的时候应该怎么做？',
        questionPinyin: 'Kàn kèwén de shíhou yīnggāi zěnme zuò?',
        questionVi: 'Khi đọc bài khóa nên làm thế nào?',
        options: [
          { key: 'A', zh: '慢慢看', pinyin: 'mànmàn kàn', vi: 'Đọc từ từ' },
          { key: 'B', zh: '越看越快', pinyin: 'yuè kàn yuè kuài', vi: 'Đọc càng lúc càng nhanh' },
          { key: 'C', zh: '边写边看', pinyin: 'biān xiě biān kàn', vi: 'Vừa viết vừa đọc' },
        ],
        correctKey: 'A',
      },
      {
        num: 22,
        passageZh: '他爸爸是音乐学校的校长，妈妈是有名的音乐老师，可是他对音乐没什么兴趣。他想以后做个医生，帮助那些生病的人。',
        passagePinyin: 'Tā bàba shì yīnyuè xuéxiào de xiàozhǎng, māma shì yǒumíng de yīnyuè lǎoshī, kěshì tā duì yīnyuè méi shénme xìngqù. Tā xiǎng yǐhòu zuò gè yīshēng, bāngzhù nàxiē shēngbìng de rén.',
        passageVi: 'Bố cậu ấy là hiệu trưởng trường âm nhạc, mẹ là giáo viên âm nhạc nổi tiếng, nhưng cậu ấy chẳng mấy hứng thú với âm nhạc. Cậu ấy muốn sau này làm bác sĩ, giúp đỡ những người bị bệnh.',
        questionZh: '他以后想做什么工作？',
        questionPinyin: 'Tā yǐhòu xiǎng zuò shénme gōngzuò?',
        questionVi: 'Sau này cậu ấy muốn làm công việc gì?',
        options: [
          { key: 'A', zh: '校长', pinyin: 'xiàozhǎng', vi: 'Hiệu trưởng' },
          { key: 'B', zh: '医生', pinyin: 'yīshēng', vi: 'Bác sĩ' },
          { key: 'C', zh: '音乐老师', pinyin: 'yīnyuè lǎoshī', vi: 'Giáo viên âm nhạc' },
        ],
        correctKey: 'B',
      },
      {
        num: 23,
        passageZh: '我每天都刷牙，而且每次都刷三分钟以上，可是没想到还是牙疼。可能是因为最近一段时间，我吃了太多甜的东西。以后我应该少吃点儿甜的，有时间还要再去医院检查一下。',
        passagePinyin: 'Wǒ měitiān dōu shuāyá, érqiě měicì dōu shuā sān fēnzhōng yǐshàng, kěshì méi xiǎngdào háishì yáténg. Kěnéng shì yīnwèi zuìjìn yí duàn shíjiān, wǒ chī le tài duō tián de dōngxi. Yǐhòu wǒ yīnggāi shǎo chī diǎnr tián de, yǒu shíjiān hái yào zài qù yīyuàn jiǎnchá yíxià.',
        passageVi: 'Ngày nào tôi cũng đánh răng, hơn nữa lần nào cũng đánh trên ba phút, thế mà không ngờ vẫn bị đau răng. Có lẽ là vì một thời gian gần đây tôi ăn quá nhiều đồ ngọt. Sau này tôi nên ăn ít đồ ngọt lại, có thời gian còn phải đến bệnh viện kiểm tra thêm một chút.',
        questionZh: '他为什么会牙疼？',
        questionPinyin: 'Tā wèishénme huì yáténg?',
        questionVi: 'Tại sao anh ấy lại bị đau răng?',
        options: [
          { key: 'A', zh: '不是每天刷牙', pinyin: 'bú shì měitiān shuāyá', vi: 'Không phải ngày nào cũng đánh răng' },
          { key: 'B', zh: '吃了太多甜的', pinyin: 'chī le tài duō tián de', vi: 'Ăn quá nhiều đồ ngọt' },
          { key: 'C', zh: '刷牙时间太短了', pinyin: 'shuāyá shíjiān tài duǎn le', vi: 'Thời gian đánh răng quá ngắn' },
        ],
        correctKey: 'B',
      },
      {
        num: 24,
        passageZh: '（同第23题短文）以后我应该少吃点儿甜的，有时间还要再去医院检查一下。',
        passagePinyin: '(Tóng dì 23 tí duǎnwén) Yǐhòu wǒ yīnggāi shǎo chī diǎnr tián de, yǒu shíjiān hái yào zài qù yīyuàn jiǎnchá yíxià.',
        passageVi: '(Cùng đoạn văn câu 23) Sau này tôi nên ăn ít đồ ngọt lại, có thời gian còn phải đi bệnh viện kiểm tra một chút.',
        questionZh: '他要做什么？',
        questionPinyin: 'Tā yào zuò shénme?',
        questionVi: 'Anh ấy định làm gì?',
        options: [
          { key: 'A', zh: '多刷牙', pinyin: 'duō shuāyá', vi: 'Đánh răng nhiều hơn' },
          { key: 'B', zh: '少吃东西', pinyin: 'shǎo chī dōngxi', vi: 'Ăn ít đồ lại' },
          { key: 'C', zh: '去医院检查', pinyin: 'qù yīyuàn jiǎnchá', vi: 'Đi bệnh viện kiểm tra' },
        ],
        correctKey: 'C',
      },
    ],
  },

  /* ===================== 模拟测练 · 三、书写 (Trang 137–138) ===================== */
  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '这（',
        afterBlankZh: '）时间，我一直住在朋友家里。',
        targetPinyin: 'duàn',
        fullPinyin: 'Zhè duàn shíjiān, wǒ yìzhí zhù zài péngyou jiāli.',
        meaningVi: 'Khoảng thời gian này, tôi vẫn luôn ở nhờ nhà bạn.',
        answerChar: '段',
      },
      {
        num: 26,
        beforeBlankZh: '中国银行在（',
        afterBlankZh: '）路的北边还是南边？',
        targetPinyin: 'mǎ',
        fullPinyin: 'Zhōngguó Yínháng zài mǎlù de běibiān háishì nánbiān?',
        meaningVi: 'Ngân hàng Trung Quốc ở phía bắc hay phía nam đường cái?',
        answerChar: '马',
      },
      {
        num: 27,
        beforeBlankZh: '我家门前有一条小（',
        afterBlankZh: '），我常去游泳。',
        targetPinyin: 'hé',
        fullPinyin: 'Wǒ jiā ménqián yǒu yì tiáo xiǎohé, wǒ cháng qù yóuyǒng.',
        meaningVi: 'Trước cửa nhà tôi có một con sông nhỏ, tôi thường ra đó bơi.',
        answerChar: '河',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '聊',
        givenWordPinyin: 'liáo',
        givenWordVi: 'trò chuyện, nói chuyện phiếm',
        crop: { page: 138, x: 18.8, y: 42.1, w: 18.6, h: 10.6, alt: 'Hai người bạn nam ngồi ngoài trời vừa ăn nhẹ vừa trò chuyện vui vẻ' },
        sampleSentenceZh: '这两个朋友一边吃东西，一边高兴地聊着天。',
        sampleSentencePinyin: 'Zhè liǎng gè péngyou yìbiān chī dōngxi, yìbiān gāoxìng de liáozhe tiān.',
        sampleSentenceVi: 'Hai người bạn này vừa ăn đồ ăn vừa trò chuyện vui vẻ.',
      },
      {
        num: 29,
        givenWord: '经过',
        givenWordPinyin: 'jīngguò',
        givenWordVi: 'đi ngang qua',
        crop: { page: 138, x: 18.8, y: 57.5, w: 18.6, h: 10.6, alt: 'Ba cô gái xách nhiều túi mua sắm đi ngang qua cửa hàng' },
        sampleSentenceZh: '她们买完东西，经过一家漂亮的服装店。',
        sampleSentencePinyin: 'Tāmen mǎiwán dōngxi, jīngguò yì jiā piàoliang de fúzhuāngdiàn.',
        sampleSentenceVi: 'Họ mua sắm xong rồi đi ngang qua một cửa hàng quần áo đẹp.',
      },
      {
        num: 30,
        givenWord: '放学',
        givenWordPinyin: 'fàngxué',
        givenWordVi: 'tan học',
        crop: { page: 138, x: 18.8, y: 73.0, w: 18.6, h: 10.6, alt: 'Bố và mẹ nắm tay đón con nhỏ đeo ba lô đi bộ về nhà sau giờ tan học' },
        sampleSentenceZh: '放学后，爸爸妈妈一起接孩子回家。',
        sampleSentencePinyin: 'Fàngxué hòu, bàba māma yìqǐ jiē háizi huíjiā.',
        sampleSentenceVi: 'Sau giờ tan học, bố mẹ cùng nhau đón con về nhà.',
      },
    ],
  },
};
