import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L14_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 14,
  imageFolder: 'hsk3-wb-lesson14',
  titleZh: '这本书被别人借走了',
  titlePinyin: 'Zhè běn shū bèi biérén jiè zǒu le',
  titleEn: 'This book is checked out',
  titleVi: 'Cuốn sách này đã bị người khác mượn mất rồi',
  pageRange: '121–129',
  audioSrc: '/audio/hsk3-wb/lesson-14.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 14 (Câu 1–10 · Trang 123–124)',

  /* ===================== 小语讲堂 (Trang 121–122) ===================== */
  similarPair: {
    charA: '听',
    charAPinyin: 'tīng',
    charB: '诉',
    charBPinyin: 'sù',
    diffHintVi: 'Chữ 听 (tīng — nghe) bên trái là bộ Khẩu (口), bên phải là 斤; chữ 诉 (sù — kể, báo) bên trái là bộ Ngôn (讠), bên phải là 斥 (斤 thêm một nét chấm).',
    wordsA: ['听', '听说', '听见'],
    sentenceA: '听说你们要表演一个节目。',
    sentenceAVi: 'Nghe nói các bạn sắp biểu diễn một tiết mục.',
    wordsB: ['诉', '告诉'],
    sentenceB: '老师告诉我们明天不上课。',
    sentenceBVi: 'Thầy/cô giáo báo cho chúng tôi biết ngày mai không lên lớp.',
  },

  polyphonic: {
    char: '相',
    readings: [
      {
        wordZh: '相信',
        pinyin: 'xiāngxìn',
        meaningVi: 'tin tưởng',
        sentenceZh: '你要先相信自己，然后才能找到解决问题的方法。',
        sentenceVi: 'Bạn phải tin tưởng vào bản thân trước, sau đó mới có thể tìm ra cách giải quyết vấn đề.',
      },
      {
        wordZh: '照相',
        pinyin: 'zhàoxiàng',
        meaningVi: 'chụp ảnh',
        sentenceZh: '晚会结束后，同学们找到校长，和他一起照相。',
        sentenceVi: 'Sau khi buổi tiệc kết thúc, các bạn học sinh tìm gặp hiệu trưởng và chụp ảnh cùng thầy.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '校园生活',
      themeEn: 'Campus Life',
      themeVi: 'Đời sống học đường',
      words: [
        '留学生', '女生', '男生', '校长', '名人', '班级', '节',
        '网站', '视频', '报纸', '电子书', '词典', '字典', '图书馆', '语言',
      ],
    },
    {
      themeZh: '文艺活动',
      themeEn: 'Arts and Culture',
      themeVi: 'Hoạt động văn nghệ',
      words: ['故事', '表演', '节目', '新年', '难听', '难看', '好听', '好看'],
    },
  ],

  wordBankDetails: [
    {
      zh: '字典',
      pinyin: 'zìdiǎn',
      pos: 'n.',
      meaningVi: 'tự điển (tra từng chữ Hán)',
      collocationZh: '一本字典',
      exampleZh: '我每天上课都用汉语字典。',
      dialogueA: '李老师，我不会写这个汉字。',
      dialogueB: '你可以看一下字典。',
    },
    {
      zh: '语言',
      pinyin: 'yǔyán',
      pos: 'n.',
      meaningVi: 'ngôn ngữ',
      collocationZh: '一种语言',
      exampleZh: '汉语是一种很有意思的语言。',
      dialogueA: '你会说几种语言？',
      dialogueB: '我会说两种语言。',
    },
    {
      zh: '难听',
      pinyin: 'nántīng',
      pos: 'adj.',
      meaningVi: 'khó nghe, không hay',
      collocationZh: '难听的歌',
      exampleZh: '外面是什么声音？太难听了！',
      dialogueA: '你喜欢这个音乐吗？',
      dialogueB: '挺难听的，我不喜欢这样的音乐。',
    },
  ],

  /* ===================== 模拟测练 · 一、听力 (Trang 123–124) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 123, x: 21.7, y: 34.5, w: 21.2, h: 8.6, alt: 'Một cuốn từ điển dày đang mở ra trên bàn' },
        captionVi: 'Cuốn từ điển dày đang mở trên bàn',
      },
      {
        key: 'B',
        crop: { page: 123, x: 61.8, y: 34.5, w: 21.2, h: 8.6, alt: 'Cô gái cầm micro hát trên sân khấu' },
        captionVi: 'Cô gái cầm micro hát ca khúc',
      },
      {
        key: 'C',
        crop: { page: 123, x: 21.7, y: 46.0, w: 21.2, h: 8.6, alt: 'Nhóm học sinh đang biểu diễn tiết mục trên sân khấu' },
        captionVi: 'Các bạn học sinh biểu diễn tiết mục trên sân khấu',
      },
      {
        key: 'D',
        crop: { page: 123, x: 61.8, y: 46.0, w: 21.2, h: 8.6, alt: 'Nữ nhân viên văn phòng đang nghe điện thoại' },
        captionVi: 'Nhân viên đang nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '这本词典是你的吗？',
            pinyin: 'Zhè běn cídiǎn shì nǐ de ma?',
            vi: 'Cuốn từ điển này là của bạn à?',
          },
          {
            speaker: '男',
            zh: '不是，是我在图书馆借的。',
            pinyin: 'Bú shì, shì wǒ zài túshūguǎn jiè de.',
            vi: 'Không phải, là tôi mượn ở thư viện đấy.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '你想在晚会上表演什么节目？',
            pinyin: 'Nǐ xiǎng zài wǎnhuì shang biǎoyǎn shénme jiémù?',
            vi: 'Bạn muốn biểu diễn tiết mục gì trong buổi tiệc tối?',
          },
          {
            speaker: '女',
            zh: '我想唱中文歌。',
            pinyin: 'Wǒ xiǎng chàng Zhōngwén gē.',
            vi: 'Tôi muốn hát bài hát tiếng Trung.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '听说你们班的节目最后得了第一名。',
            pinyin: 'Tīngshuō nǐmen bān de jiémù zuìhòu dé le dì-yī míng.',
            vi: 'Nghe nói tiết mục của lớp các bạn cuối cùng đã giành giải nhất.',
          },
          {
            speaker: '男',
            zh: '对，李老师帮我们一起准备了很长时间，真要谢谢他。',
            pinyin: 'Duì, Lǐ lǎoshī bāng wǒmen yìqǐ zhǔnbèi le hěn cháng shíjiān, zhēn yào xièxie tā.',
            vi: 'Đúng vậy, thầy Lý đã cùng chúng tôi chuẩn bị suốt thời gian dài, thật sự phải cảm ơn thầy.',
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
            zh: '昨天你们班表演了什么节目？唱歌吗？',
            pinyin: 'Zuótiān nǐmen bān biǎoyǎn le shénme jiémù? Chànggē ma?',
            vi: 'Hôm qua lớp các bạn biểu diễn tiết mục gì thế? Hát à?',
          },
          {
            speaker: '女',
            zh: '不是，我们表演的是不同地方的历史故事，特别受欢迎。',
            pinyin: 'Bú shì, wǒmen biǎoyǎn de shì bù tóng dìfang de lìshǐ gùshi, tèbié shòu huānyíng.',
            vi: 'Không phải, chúng tôi diễn các câu chuyện lịch sử của nhiều vùng miền khác nhau, rất được yêu thích.',
          },
        ],
        questionZh: '女的班级在晚会上表演了什么节目？',
        questionPinyin: 'Nǚ de bānjí zài wǎnhuì shang biǎoyǎn le shénme jiémù?',
        questionVi: 'Lớp của người nữ đã biểu diễn tiết mục gì trong buổi tiệc tối?',
        options: [
          { key: 'A', zh: '跳舞', pinyin: 'tiàowǔ', vi: 'Múa / Khiêu vũ' },
          { key: 'B', zh: '唱外语歌', pinyin: 'chàng wàiyǔ gē', vi: 'Hát bài hát ngoại ngữ' },
          { key: 'C', zh: '历史故事', pinyin: 'lìshǐ gùshi', vi: 'Câu chuyện lịch sử' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '下了这节课，我想去书店看看，你去吗？',
            pinyin: 'Xià le zhè jié kè, wǒ xiǎng qù shūdiàn kànkan, nǐ qù ma?',
            vi: 'Hết tiết học này tôi muốn qua hiệu sách xem chút, bạn có đi không?',
          },
          {
            speaker: '男',
            zh: '去，我很久没去过书店了，我现在都是用手机听书或者看电子书。',
            pinyin: 'Qù, wǒ hěn jiǔ méi qùguo shūdiàn le, wǒ xiànzài dōu shì yòng shǒujī tīngshū huòzhě kàn diànzǐshū.',
            vi: 'Đi chứ, lâu lắm rồi tôi không đến hiệu sách, bây giờ tôi toàn dùng điện thoại nghe sách nói hoặc đọc sách điện tử thôi.',
          },
        ],
        questionZh: '男的常怎么读书？',
        questionPinyin: 'Nán de cháng zěnme dúshū?',
        questionVi: 'Người nam thường đọc sách bằng cách nào?',
        options: [
          { key: 'A', zh: '用手机听书', pinyin: 'yòng shǒujī tīngshū', vi: 'Dùng điện thoại nghe sách nói' },
          { key: 'B', zh: '去书店买书', pinyin: 'qù shūdiàn mǎi shū', vi: 'Đến hiệu sách mua sách' },
          { key: 'C', zh: '去图书馆借书', pinyin: 'qù túshūguǎn jiè shū', vi: 'Đến thư viện mượn sách' },
        ],
        correctKey: 'A',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '我还是不知道怎么用这本字典，太难了。',
            pinyin: 'Wǒ háishì bù zhīdào zěnme yòng zhè běn zìdiǎn, tài nán le.',
            vi: 'Tôi vẫn không biết cách dùng cuốn tự điển này, khó quá.',
          },
          {
            speaker: '女',
            zh: '难什么呀，我教你。如果你不会读这个汉字，可以这样。',
            pinyin: 'Nán shénme ya, wǒ jiāo nǐ. Rúguǒ nǐ bú huì dú zhège Hànzì, kěyǐ zhèyàng.',
            vi: 'Có gì khó đâu, tôi chỉ cho bạn. Nếu bạn không biết đọc chữ Hán này thì làm thế này.',
          },
          {
            speaker: '男',
            zh: '这些号码是什么意思？',
            pinyin: 'Zhèxiē hàomǎ shì shénme yìsi?',
            vi: 'Những con số này nghĩa là gì thế?',
          },
          {
            speaker: '女',
            zh: '这是告诉你去看第几页，你去看第48页。',
            pinyin: 'Zhè shì gàosu nǐ qù kàn dì jǐ yè, nǐ qù kàn dì sìshíbā yè.',
            vi: 'Đây là báo cho bạn biết xem trang số mấy, bạn mở trang 48 ra xem đi.',
          },
        ],
        questionZh: '女的在教男的做什么？',
        questionPinyin: 'Nǚ de zài jiāo nán de zuò shénme?',
        questionVi: 'Người nữ đang dạy người nam làm gì?',
        options: [
          { key: 'A', zh: '用字典', pinyin: 'yòng zìdiǎn', vi: 'Sử dụng tự điển' },
          { key: 'B', zh: '选字典', pinyin: 'xuǎn zìdiǎn', vi: 'Chọn tự điển' },
          { key: 'C', zh: '参加考试', pinyin: 'cānjiā kǎoshì', vi: 'Tham gia kỳ thi' },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '我虽然不常看外语书，但是我喜欢听外语故事，我相信多听对学外语有帮助。',
            pinyin: 'Wǒ suīrán bù cháng kàn wàiyǔ shū, dànshì wǒ xǐhuan tīng wàiyǔ gùshi, wǒ xiāngxìn duō tīng duì xué wàiyǔ yǒu bāngzhù.',
            vi: 'Tuy tôi không thường đọc sách ngoại ngữ, nhưng tôi thích nghe truyện ngoại ngữ, tôi tin nghe nhiều sẽ có ích cho việc học ngoại ngữ.',
          },
        ],
        questionZh: '说话人是怎么学外语的？',
        questionPinyin: 'Shuōhuàrén shì zěnme xué wàiyǔ de?',
        questionVi: 'Người nói học ngoại ngữ bằng cách nào?',
        options: [
          { key: 'A', zh: '看书', pinyin: 'kànshū', vi: 'Đọc sách' },
          { key: 'B', zh: '听外语故事', pinyin: 'tīng wàiyǔ gùshi', vi: 'Nghe truyện ngoại ngữ' },
          { key: 'C', zh: '找人帮助她', pinyin: 'zhǎo rén bāngzhù tā', vi: 'Tìm người giúp đỡ cô ấy' },
        ],
        correctKey: 'B',
      },
      {
        num: 8,
        lines: [
          {
            zh: '今天老师给我们介绍了几本好书，但是等我去图书馆后，发现这几本书都被别的班级的留学生借走了。',
            pinyin: 'Jīntiān lǎoshī gěi wǒmen jièshào le jǐ běn hǎo shū, dànshì děng wǒ qù túshūguǎn hòu, fāxiàn zhè jǐ běn shū dōu bèi bié de bānjí de liúxuéshēng jiè zǒu le.',
            vi: 'Hôm nay thầy giáo giới thiệu cho chúng tôi mấy cuốn sách hay, nhưng đợi đến lúc tôi ra thư viện thì phát hiện mấy cuốn sách đó đều đã bị lưu học sinh lớp khác mượn đi hết rồi.',
          },
        ],
        questionZh: '那些书现在在哪儿？',
        questionPinyin: 'Nàxiē shū xiànzài zài nǎr?',
        questionVi: 'Những cuốn sách đó hiện đang ở đâu?',
        options: [
          { key: 'A', zh: '在老师那儿', pinyin: 'zài lǎoshī nàr', vi: 'Ở chỗ thầy/cô giáo' },
          { key: 'B', zh: '在图书馆里', pinyin: 'zài túshūguǎn li', vi: 'Ở trong thư viện' },
          { key: 'C', zh: '被别人借走了', pinyin: 'bèi biérén jiè zǒu le', vi: 'Đã bị người khác mượn mất rồi' },
        ],
        correctKey: 'C',
      },
      {
        num: 9,
        lines: [
          {
            zh: '现在，年轻人的学习方法跟以前不一样了，他们更喜欢在网上学习。可以选择自己合适的时间，在网上看视频、做练习题、查词典、看电子书，走到哪儿就学到哪儿。他们觉得这样学习不但特别方便，而且也更有意思。',
            pinyin: 'Xiànzài, niánqīngrén de xuéxí fāngfǎ gēn yǐqián bù yíyàng le, tāmen gèng xǐhuan zài wǎngshang xuéxí. Kěyǐ xuǎnzé zìjǐ héshì de shíjiān, zài wǎngshang kàn shìpín, zuò liànxítí, chá cídiǎn, kàn diànzǐshū, zǒudào nǎr jiù xuédào nǎr. Tāmen juéde zhèyàng xuéxí búdàn tèbié fāngbiàn, érqiě yě gèng yǒu yìsi.',
            vi: 'Hiện nay, phương pháp học tập của người trẻ đã khác trước đây rồi, họ thích học trên mạng hơn. Có thể chọn thời gian phù hợp với bản thân, xem video, làm bài tập, tra từ điển, đọc sách điện tử trên mạng, đi đến đâu học đến đó. Họ cảm thấy học như vậy không những vô cùng tiện lợi mà còn thú vị hơn nữa.',
          },
        ],
        questionZh: '现在的年轻人喜欢怎么学习？',
        questionPinyin: 'Xiànzài de niánqīngrén xǐhuan zěnme xuéxí?',
        questionVi: 'Người trẻ hiện nay thích học theo cách nào?',
        options: [
          { key: 'A', zh: '边走边学', pinyin: 'biān zǒu biān xué', vi: 'Vừa đi bộ vừa học' },
          { key: 'B', zh: '在网上学习', pinyin: 'zài wǎngshang xuéxí', vi: 'Học trên mạng' },
          { key: 'C', zh: '在教室里学习', pinyin: 'zài jiàoshì li xuéxí', vi: 'Học trong lớp học' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        lines: [
          {
            zh: '（同第9题短文）他们觉得这样学习不但特别方便，而且也更有意思。',
            pinyin: '(Tóng dì 9 tí duǎnwén) Tāmen juéde zhèyàng xuéxí búdàn tèbié fāngbiàn, érqiě yě gèng yǒu yìsi.',
            vi: '(Cùng đoạn văn câu 9) Họ cảm thấy học như vậy không những vô cùng tiện lợi mà còn thú vị hơn.',
          },
        ],
        questionZh: '那样学习怎么样？',
        questionPinyin: 'Nàyàng xuéxí zěnmeyàng?',
        questionVi: 'Học theo cách đó như thế nào?',
        options: [
          { key: 'A', zh: '很方便', pinyin: 'hěn fāngbiàn', vi: 'Rất tiện lợi' },
          { key: 'B', zh: '没意思', pinyin: 'méi yìsi', vi: 'Không thú vị' },
          { key: 'C', zh: '让人不开心', pinyin: 'ràng rén bù kāixīn', vi: 'Khiến người ta không vui' },
        ],
        correctKey: 'A',
      },
    ],
  },

  /* ===================== 模拟测练 · 二、阅读 (Trang 125–127) ===================== */
  reading: {
    part1Options: [
      { key: 'A', zh: '我有一个，不常用，我借给你吧。', pinyin: 'Wǒ yǒu yí gè, bù cháng yòng, wǒ jiègěi nǐ ba.', vi: 'Tôi có một cái, ít dùng lắm, để tôi cho bạn mượn nhé.' },
      { key: 'B', zh: '我也不知道，我有事很早就离开了。', pinyin: 'Wǒ yě bù zhīdào, wǒ yǒu shì hěn zǎo jiù líkāi le.', vi: 'Tôi cũng không biết, tôi có việc nên về từ rất sớm rồi.' },
      { key: 'C', zh: '我的电脑打不开那个视频，怎么办？', pinyin: 'Wǒ de diànnǎo dǎ bu kāi nàge shìpín, zěnmebàn?', vi: 'Máy tính của tôi không mở được video đó, phải làm sao đây?' },
      { key: 'D', zh: '我昨天去找了，这几本书都被别人借走了。', pinyin: 'Wǒ zuótiān qù zhǎo le, zhè jǐ běn shū dōu bèi biérén jiè zǒu le.', vi: 'Hôm qua tôi đã đi tìm rồi, mấy cuốn sách này đều bị người khác mượn mất rồi.' },
      { key: 'E', zh: '当然。我们先坐公交车，然后换地铁。', pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.', vi: 'Tất nhiên. Chúng ta đi xe buýt trước rồi đổi sang tàu điện ngầm. (Ví dụ)' },
      { key: 'F', zh: '一本介绍中国历史和文化的电子书。', pinyin: 'Yì běn jièshào Zhōngguó lìshǐ hé wénhuà de diànzǐshū.', vi: 'Một cuốn sách điện tử giới thiệu về lịch sử và văn hóa Trung Quốc.' },
    ],
    part1: [
      { num: 11, zh: '你在看什么呢？', pinyin: 'Nǐ zài kàn shénme ne?', vi: 'Bạn đang xem gì thế?', correctKey: 'F' },
      { num: 12, zh: '这本词典太旧了，我想买个电子词典。', pinyin: 'Zhè běn cídiǎn tài jiù le, wǒ xiǎng mǎi gè diànzǐ cídiǎn.', vi: 'Cuốn từ điển này cũ quá rồi, tôi muốn mua một cái từ điển điện tử.', correctKey: 'A' },
      { num: 13, zh: '昨天的新年晚会是几点结束的？', pinyin: 'Zuótiān de xīnnián wǎnhuì shì jǐ diǎn jiéshù de?', vi: 'Buổi tiệc năm mới hôm qua kết thúc lúc mấy giờ thế?', correctKey: 'B' },
      { num: 14, zh: '老师说先看视频，再开始写作业。', pinyin: 'Lǎoshī shuō xiān kàn shìpín, zài kāishǐ xiě zuòyè.', vi: 'Thầy/cô nói xem video trước rồi mới bắt đầu làm bài tập.', correctKey: 'C' },
      { num: 15, zh: '你不用去书店，图书馆有这些书。', pinyin: 'Nǐ búyòng qù shūdiàn, túshūguǎn yǒu zhèxiē shū.', vi: 'Bạn không cần ra hiệu sách đâu, thư viện có những cuốn sách này.', correctKey: 'D' },
    ],
    part2WordBank: [
      { key: 'A', zh: '最好', pinyin: 'zuìhǎo', vi: 'tốt nhất là' },
      { key: 'B', zh: '忘记', pinyin: 'wàngjì', vi: 'quên' },
      { key: 'C', zh: '怎么办', pinyin: 'zěnmebàn', vi: 'làm sao đây' },
      { key: 'D', zh: '面前', pinyin: 'miànqián', vi: 'trước mặt' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '有些', pinyin: 'yǒuxiē', vi: 'hơi, có chút' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '昨天的作业我（   ）写了，老师会不会不高兴？',
            pinyin: 'Zuótiān de zuòyè wǒ (wàngjì) xiě le, lǎoshī huì bu huì bù gāoxìng?',
            vi: 'Bài tập hôm qua tôi quên làm rồi, liệu thầy/cô có không vui không?',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 17,
        lines: [
          {
            zh: '来看我们表演节目的人太多了，我们都（   ）紧张。',
            pinyin: 'Lái kàn wǒmen biǎoyǎn jiémù de rén tài duō le, wǒmen dōu (yǒuxiē) jǐnzhāng.',
            vi: 'Người đến xem chúng tôi biểu diễn tiết mục đông quá, chúng tôi ai cũng hơi căng thẳng.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 18,
        lines: [
          {
            zh: '昨天的晚会上，我第一次在同学们（   ）跳了一个舞。',
            pinyin: 'Zuótiān de wǎnhuì shang, wǒ dì-yī cì zài tóngxuémen (miànqián) tiào le yí gè wǔ.',
            vi: 'Ở buổi tiệc tối hôm qua, lần đầu tiên tôi nhảy một điệu múa trước mặt các bạn cùng lớp.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '我借的那本书不见了，（   ）？',
            pinyin: 'Wǒ jiè de nà běn shū bújiàn le, (zěnmebàn)?',
            vi: 'Cuốn sách tôi mượn bị mất rồi, phải làm sao đây?',
          },
          {
            speaker: 'B',
            zh: '我刚才还看见了，我跟你一块儿去教室里找找。',
            pinyin: 'Wǒ gāngcái hái kànjiàn le, wǒ gēn nǐ yíkuàir qù jiàoshì li zhǎozhao.',
            vi: 'Vừa nãy tôi vẫn còn thấy mà, tôi cùng bạn vào lớp học tìm thử xem.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '我想学好中文，你有什么好办法？',
            pinyin: 'Wǒ xiǎng xuéhǎo Zhōngwén, nǐ yǒu shénme hǎo bànfǎ?',
            vi: 'Tôi muốn học giỏi tiếng Trung, bạn có cách nào hay không?',
          },
          {
            speaker: 'B',
            zh: '你（   ）每天读一会儿中文书，或者看一些中文视频。',
            pinyin: 'Nǐ (zuìhǎo) měitiān dú yíhuìr Zhōngwén shū, huòzhě kàn yìxiē Zhōngwén shìpín.',
            vi: 'Tốt nhất là mỗi ngày bạn đọc sách tiếng Trung một lúc, hoặc xem một ít video tiếng Trung.',
          },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh: '我们班的新年晚会很有意思，有很多节目。除了同学们表演了节目，老师们也一起跳了一个舞。',
        passagePinyin: 'Wǒmen bān de xīnnián wǎnhuì hěn yǒu yìsi, yǒu hěn duō jiémù. Chúle tóngxuémen biǎoyǎn le jiémù, lǎoshīmen yě yìqǐ tiào le yí gè wǔ.',
        passageVi: 'Tiệc năm mới của lớp chúng tôi rất thú vị, có rất nhiều tiết mục. Ngoài các bạn học sinh biểu diễn tiết mục, các thầy cô giáo cũng cùng nhau nhảy một điệu múa.',
        questionZh: '关于新年晚会，可以知道什么？',
        questionPinyin: 'Guānyú xīnnián wǎnhuì, kěyǐ zhīdào shénme?',
        questionVi: 'Về buổi tiệc năm mới, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '节目不多', pinyin: 'jiémù bù duō', vi: 'Tiết mục không nhiều' },
          { key: 'B', zh: '老师唱歌了', pinyin: 'lǎoshī chànggē le', vi: 'Thầy cô đã hát' },
          { key: 'C', zh: '晚会有意思', pinyin: 'wǎnhuì yǒu yìsi', vi: 'Buổi tiệc rất thú vị' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh: '我的汉语词典被弟弟拿走了，老师让我们用词典学汉字，我现在不知道怎么办。',
        passagePinyin: 'Wǒ de Hànyǔ cídiǎn bèi dìdi názǒu le, lǎoshī ràng wǒmen yòng cídiǎn xué Hànzì, wǒ xiànzài bù zhīdào zěnmebàn.',
        passageVi: 'Cuốn từ điển tiếng Hán của tôi bị em trai lấy đi rồi, thầy giáo bảo chúng tôi dùng từ điển học chữ Hán, giờ tôi không biết phải làm sao.',
        questionZh: '他遇到什么问题了？',
        questionPinyin: 'Tā yùdào shénme wèntí le?',
        questionVi: 'Cậu ấy gặp phải vấn đề gì?',
        options: [
          { key: 'A', zh: '他不想写作业', pinyin: 'tā bù xiǎng xiě zuòyè', vi: 'Cậu ấy không muốn làm bài tập' },
          { key: 'B', zh: '老师不让用词典', pinyin: 'lǎoshī bú ràng yòng cídiǎn', vi: 'Thầy giáo không cho dùng từ điển' },
          { key: 'C', zh: '词典被弟弟拿走了', pinyin: 'cídiǎn bèi dìdi názǒu le', vi: 'Từ điển bị em trai lấy đi rồi' },
        ],
        correctKey: 'C',
      },
      {
        num: 23,
        passageZh: '我们学校的图书馆很大，有很多种语言的书，中文书是最多的。有的书我们可以借回家看，有的书只能在图书馆里看。现在越来越多的学生喜欢看电子书，所以图书馆的网站上也准备了很多电子书。学生不用来图书馆，在家里打开电脑或者手机就可以借到自己想看的书。',
        passagePinyin: 'Wǒmen xuéxiào de túshūguǎn hěn dà, yǒu hěn duō zhǒng yǔyán de shū, Zhōngwén shū shì zuì duō de. Yǒude shū wǒmen kěyǐ jiè huíjiā kàn, yǒude shū zhǐ néng zài túshūguǎn li kàn. Xiànzài yuèláiyuè duō de xuésheng xǐhuan kàn diànzǐshū, suǒyǐ túshūguǎn de wǎngzhàn shang yě zhǔnbèi le hěn duō diànzǐshū. Xuésheng búyòng lái túshūguǎn, zài jiāli dǎkāi diànnǎo huòzhě shǒujī jiù kěyǐ jièdào zìjǐ xiǎng kàn de shū.',
        passageVi: 'Thư viện trường chúng tôi rất lớn, có sách bằng rất nhiều ngôn ngữ, trong đó sách tiếng Trung là nhiều nhất. Có sách chúng tôi có thể mượn mang về nhà đọc, có sách chỉ được đọc trong thư viện. Hiện nay ngày càng nhiều sinh viên thích đọc sách điện tử, nên trên trang web thư viện cũng chuẩn bị rất nhiều sách điện tử. Sinh viên không cần đến thư viện, ở nhà mở máy tính hoặc điện thoại ra là có thể mượn được cuốn sách mình muốn đọc.',
        questionZh: '关于图书馆，可以知道：',
        questionPinyin: 'Guānyú túshūguǎn, kěyǐ zhīdào:',
        questionVi: 'Về thư viện, có thể biết:',
        options: [
          { key: 'A', zh: '比较小', pinyin: 'bǐjiào xiǎo', vi: 'Khá nhỏ' },
          { key: 'B', zh: '有不少中文书', pinyin: 'yǒu bù shǎo Zhōngwén shū', vi: 'Có không ít sách tiếng Trung' },
          { key: 'C', zh: '书都可以借回家', pinyin: 'shū dōu kěyǐ jiè huíjiā', vi: 'Sách đều có thể mượn về nhà' },
        ],
        correctKey: 'B',
      },
      {
        num: 24,
        passageZh: '（同第23题短文）图书馆的网站上也准备了很多电子书。学生不用来图书馆，在家里打开电脑或者手机就可以借到自己想看的书。',
        passagePinyin: '(Tóng dì 23 tí duǎnwén) Túshūguǎn de wǎngzhàn shang yě zhǔnbèi le hěn duō diànzǐshū. Xuésheng búyòng lái túshūguǎn, zài jiāli dǎkāi diànnǎo huòzhě shǒujī jiù kěyǐ jièdào zìjǐ xiǎng kàn de shū.',
        passageVi: '(Cùng đoạn văn câu 23) Trên trang web thư viện chuẩn bị nhiều sách điện tử, sinh viên chỉ cần mở máy tính hoặc điện thoại ở nhà là tự mượn được.',
        questionZh: '学生可以怎么借电子书？',
        questionPinyin: 'Xuésheng kěyǐ zěnme jiè diànzǐshū?',
        questionVi: 'Sinh viên có thể mượn sách điện tử bằng cách nào?',
        options: [
          { key: 'A', zh: '去书店借', pinyin: 'qù shūdiàn jiè', vi: 'Đến hiệu sách mượn' },
          { key: 'B', zh: '去图书馆借', pinyin: 'qù túshūguǎn jiè', vi: 'Đến thư viện mượn' },
          { key: 'C', zh: '自己在网站上借', pinyin: 'zìjǐ zài wǎngzhàn shang jiè', vi: 'Tự mượn trên trang web' },
        ],
        correctKey: 'C',
      },
    ],
  },

  /* ===================== 模拟测练 · 三、书写 (Trang 128–129) ===================== */
  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '老师一直相（',
        afterBlankZh: '）我们能学好中文。',
        targetPinyin: 'xìn',
        fullPinyin: 'Lǎoshī yìzhí xiāngxìn wǒmen néng xuéhǎo Zhōngwén.',
        meaningVi: 'Thầy/cô giáo luôn tin rằng chúng tôi có thể học tốt tiếng Trung.',
        answerChar: '信',
      },
      {
        num: 26,
        beforeBlankZh: '我很喜欢听妈妈讲我小时候的（',
        afterBlankZh: '）事。',
        targetPinyin: 'gù',
        fullPinyin: 'Wǒ hěn xǐhuan tīng māma jiǎng wǒ xiǎoshíhou de gùshi.',
        meaningVi: 'Tôi rất thích nghe mẹ kể những câu chuyện hồi nhỏ của tôi.',
        answerChar: '故',
      },
      {
        num: 27,
        beforeBlankZh: '那个女生在电影里表演得特别好，所以她（',
        afterBlankZh: '）大家记住了。',
        targetPinyin: 'bèi',
        fullPinyin: 'Nàge nǚshēng zài diànyǐng li biǎoyǎn de tèbié hǎo, suǒyǐ tā bèi dàjiā jìzhù le.',
        meaningVi: 'Cô gái đó diễn xuất trong phim rất hay nên cô ấy được mọi người nhớ mãi.',
        answerChar: '被',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '一块儿',
        givenWordPinyin: 'yíkuàir',
        givenWordVi: 'cùng nhau',
        crop: { page: 129, x: 14.1, y: 42.3, w: 19.2, h: 10.7, alt: 'Nhóm sinh viên ngồi quây quần quanh bàn trong thư viện cùng nhau học bài' },
        sampleSentenceZh: '同学们一块儿在图书馆里讨论学习问题。',
        sampleSentencePinyin: 'Tóngxuémen yíkuàir zài túshūguǎn li tǎolùn xuéxí wèntí.',
        sampleSentenceVi: 'Các bạn học sinh cùng nhau thảo luận bài học trong thư viện.',
      },
      {
        num: 29,
        givenWord: '最后',
        givenWordPinyin: 'zuìhòu',
        givenWordVi: 'cuối cùng',
        crop: { page: 129, x: 14.1, y: 57.9, w: 19.2, h: 10.7, alt: 'Các diễn viên mặc trang phục biểu diễn đứng trên sân khấu chào khán giả' },
        sampleSentenceZh: '晚会最后，大家一起在台上照了一张相。',
        sampleSentencePinyin: 'Wǎnhuì zuìhòu, dàjiā yìqǐ zài táishang zhào le yì zhāng xiàng.',
        sampleSentenceVi: 'Cuối buổi tiệc, mọi người cùng nhau chụp một bức ảnh trên sân khấu.',
      },
      {
        num: 30,
        givenWord: '忘记',
        givenWordPinyin: 'wàngjì',
        givenWordVi: 'quên',
        crop: { page: 129, x: 14.1, y: 73.5, w: 19.2, h: 10.7, alt: 'Hai cô gái đang cúi xuống lục tìm đồ trong chiếc cặp sách' },
        sampleSentenceZh: '她忘记把作业本放进书包里了。',
        sampleSentencePinyin: 'Tā wàngjì bǎ zuòyèběn fàngjìn shūbāo li le.',
        sampleSentenceVi: 'Cô ấy quên bỏ vở bài tập vào trong cặp sách rồi.',
      },
    ],
  },
};
