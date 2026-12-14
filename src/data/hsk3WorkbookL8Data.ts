import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L8_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 8,
  imageFolder: 'hsk3-wb-lesson8',
  titleZh: '今天我出院了',
  titlePinyin: 'Jīntiān wǒ chūyuàn le',
  titleEn: 'Today I was discharged from the hospital',
  titleVi: 'Hôm nay tôi xuất viện rồi',
  pageRange: '066–074',
  audioSrc: '/audio/hsk3-wb/lesson-08.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 8 (Câu 1–10 · Trang 68–69)',

  /* ===================== Section A: 小语讲堂 (Trang 066–067) ===================== */
  similarPair: {
    charA: '休',
    charAPinyin: 'xiū',
    charB: '体',
    charBPinyin: 'tǐ',
    diffHintVi:
      '“休” (nghỉ ngơi) gồm bộ Nhân đứng (亻) và chữ Mộc (木 — người tựa gốc cây nghỉ), còn “体” (cơ thể) gồm bộ Nhân đứng (亻) và chữ Bản (本 — có thêm một nét ngang ở dưới).',
    wordsA: ['休', '休息'],
    sentenceA: '你出院以后休息一个星期。',
    sentenceAVi: 'Sau khi xuất viện bạn nghỉ ngơi một tuần nhé.',
    wordsB: ['体', '体育馆', '身体'],
    sentenceB: '弟弟去体育馆看比赛了。',
    sentenceBVi: 'Em trai đi nhà thi đấu xem trận đấu rồi.',
  },

  polyphonic: {
    char: '教',
    readings: [
      {
        wordZh: '教室',
        pinyin: 'jiàoshì',
        meaningVi: 'phòng học, lớp học',
        sentenceZh: '他们到教室已经半个多小时了。',
        sentenceVi: 'Họ đến phòng học đã hơn nửa tiếng rồi.',
      },
      {
        wordZh: '教你',
        pinyin: 'jiāo nǐ',
        meaningVi: 'dạy bạn',
        sentenceZh: '我每天下班后教你打羽毛球吧。',
        sentenceVi: 'Mỗi ngày sau khi tan làm tôi dạy bạn đánh cầu lông nhé.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '身体与健康',
      themeEn: 'Body and Health',
      themeVi: 'Cơ thể và sức khỏe',
      words: ['腿', '耳朵', '牙', '牙刷', '洗澡', '健康', '胖', '瘦', '感冒', '发烧', '疼'],
    },
    {
      themeZh: '就医与心理',
      themeEn: 'Healthcare and Psychology',
      themeVi: 'Khám bệnh và tâm lý',
      words: [
        '生病',
        '看病',
        '检查',
        '住院',
        '出院',
        '开（药）',
        '药',
        '病人',
        '心里',
        '担心',
        '开心',
        '关心',
        '习惯',
        '注意',
        '方法',
      ],
    },
  ],

  wordBankDetails: [
    {
      zh: '洗澡',
      pinyin: 'xǐzǎo',
      pos: 'v.',
      meaningVi: 'tắm rửa',
      collocationZh: '洗一次澡',
      exampleZh: '我经常听着音乐洗澡。',
      dialogueA: '你的小狗真干净。',
      dialogueB: '我上午给它洗了个澡。',
    },
    {
      zh: '牙',
      pinyin: 'yá',
      pos: 'n.',
      meaningVi: 'răng',
      collocationZh: '刷牙',
      exampleZh: '我每天睡觉前都要刷牙。',
      dialogueA: '你怎么了？看起来不太舒服。',
      dialogueB: '我牙疼了好几天了。',
    },
    {
      zh: '牙刷',
      pinyin: 'yáshuā',
      pos: 'n.',
      meaningVi: 'bàn chải đánh răng',
      collocationZh: '换牙刷',
      exampleZh: '我每三个月换一次牙刷。',
      dialogueA: '这个牙刷好用吗？',
      dialogueB: '挺好用的，大小合适。',
    },
  ],

  /* ===================== Section B: 模拟测练 (Trang 068–074) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 68, x: 145, y: 294, w: 126, h: 72, alt: 'Người đàn ông đang chơi bóng rổ trong nhà thi đấu' },
        captionVi: 'Chơi bóng rổ trong nhà thi đấu',
      },
      {
        key: 'B',
        crop: { page: 68, x: 383, y: 294, w: 126, h: 72, alt: 'Bàn tay cầm thuốc bên cốc nước và các vỉ thuốc' },
        captionVi: 'Uống thuốc',
      },
      {
        key: 'C',
        crop: { page: 68, x: 145, y: 392, w: 126, h: 72, alt: 'Bác sĩ đang kiểm tra chân cho bệnh nhân nam' },
        captionVi: 'Bác sĩ kiểm tra chân',
      },
      {
        key: 'D',
        crop: { page: 68, x: 408, y: 394, w: 72, h: 72, alt: 'Người phụ nữ nghe điện thoại (Ví dụ)' },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],

    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '你常来体育馆运动吗？',
            pinyin: 'Nǐ cháng lái tǐyùguǎn yùndòng ma?',
            vi: 'Bạn thường đến nhà thi đấu tập thể dục à?',
          },
          {
            speaker: '男',
            zh: '对，我每天下午都来打两个小时球。',
            pinyin: 'Duì, wǒ měitiān xiàwǔ dōu lái dǎ liǎng gè xiǎoshí qiú.',
            vi: 'Đúng vậy, chiều nào tôi cũng đến chơi bóng hai tiếng.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '医生，我昨天跑完步以后，腿一直很疼。',
            pinyin: 'Yīshēng, wǒ zuótiān pǎowán bù yǐhòu, tuǐ yìzhí hěn téng.',
            vi: 'Bác sĩ ơi, sau khi chạy bộ hôm qua, chân tôi cứ đau mãi.',
          },
          {
            speaker: '女',
            zh: '我给你检查一下。',
            pinyin: 'Wǒ gěi nǐ jiǎnchá yíxià.',
            vi: 'Để tôi kiểm tra cho anh một chút.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '医生开的几种药，你知道怎么吃吗？',
            pinyin: 'Yīshēng kāi de jǐ zhǒng yào, nǐ zhīdào zěnme chī ma?',
            vi: 'Mấy loại thuốc bác sĩ kê, bạn biết cách uống không?',
          },
          {
            speaker: '男',
            zh: '我都记住了，谢谢你的关心。',
            pinyin: 'Wǒ dōu jìzhù le, xièxie nǐ de guānxīn.',
            vi: 'Tôi nhớ hết rồi, cảm ơn sự quan tâm của bạn.',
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
            zh: '听说医生让你明天出院。',
            pinyin: 'Tīngshuō yīshēng ràng nǐ míngtiān chūyuàn.',
            vi: 'Nghe nói bác sĩ cho bạn ngày mai xuất viện.',
          },
          {
            speaker: '女',
            zh: '对，我好多了，而且还有很多工作，不能再住下去了。',
            pinyin: 'Duì, wǒ hǎo duō le, érqiě hái yǒu hěn duō gōngzuò, bù néng zài zhù xiàqù le.',
            vi: 'Đúng rồi, tôi đỡ nhiều rồi, hơn nữa còn rất nhiều việc, không thể nằm viện tiếp được nữa.',
          },
        ],
        questionZh: '女的明天要做什么？',
        questionPinyin: 'Nǚde míngtiān yào zuò shénme?',
        questionVi: 'Ngày mai người nữ sẽ làm gì?',
        options: [
          { key: 'A', zh: '住院', pinyin: 'zhùyuàn', vi: 'Nhập viện' },
          { key: 'B', zh: '出院', pinyin: 'chūyuàn', vi: 'Xuất viện' },
          { key: 'C', zh: '看病', pinyin: 'kànbìng', vi: 'Khám bệnh' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '你最近身体怎么样？',
            pinyin: 'Nǐ zuìjìn shēntǐ zěnmeyàng?',
            vi: 'Dạo này sức khỏe của bạn thế nào?',
          },
          {
            speaker: '男',
            zh: '还可以，我上个月生病了，在家休息了几天就好了。',
            pinyin: 'Hái kěyǐ, wǒ shàng gè yuè shēngbìng le, zài jiā xiūxile jǐ tiān jiù hǎo le.',
            vi: 'Cũng tạm ổn, tháng trước tôi bị ốm, ở nhà nghỉ mấy hôm là khỏi rồi.',
          },
        ],
        questionZh: '男的现在身体怎么样？',
        questionPinyin: 'Nánde xiànzài shēntǐ zěnmeyàng?',
        questionVi: 'Sức khỏe hiện tại của người nam thế nào?',
        options: [
          { key: 'A', zh: '还可以', pinyin: 'hái kěyǐ', vi: 'Cũng tạm ổn' },
          { key: 'B', zh: '生病了', pinyin: 'shēngbìng le', vi: 'Bị ốm rồi' },
          { key: 'C', zh: '去医院了', pinyin: 'qù yīyuàn le', vi: 'Đi bệnh viện rồi' },
        ],
        correctKey: 'A',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '李老师，谢谢您来医院看我。',
            pinyin: 'Lǐ lǎoshī, xièxie nín lái yīyuàn kàn wǒ.',
            vi: 'Cô Lý ơi, cảm ơn cô đã đến bệnh viện thăm em ạ.',
          },
          {
            speaker: '女',
            zh: '别客气，这是同学们给你写的信。',
            pinyin: 'Bié kèqi, zhè shì tóngxuémen gěi nǐ xiě de xìn.',
            vi: 'Đừng khách sáo, đây là thư các bạn cùng lớp viết cho em.',
          },
          {
            speaker: '男',
            zh: '我真想马上回到学校去，但是医生说出院以后还得在家休息一周。',
            pinyin: 'Wǒ zhēn xiǎng mǎshàng huídào xuéxiào qù, dànshì yīshēng shuō chūyuàn yǐhòu hái děi zài jiā xiūxi yì zhōu.',
            vi: 'Em thực sự muốn quay lại trường ngay, nhưng bác sĩ nói sau khi xuất viện vẫn phải ở nhà nghỉ một tuần.',
          },
          {
            speaker: '女',
            zh: '别着急，大家都很关心你。我给你照张照片，明天让同学们看看。',
            pinyin: 'Bié zháojí, dàjiā dōu hěn guānxīn nǐ. Wǒ gěi nǐ zhào zhāng zhàopiàn, míngtiān ràng tóngxuémen kànkan.',
            vi: 'Đừng vội, mọi người đều rất quan tâm em. Cô chụp cho em một tấm ảnh, ngày mai cho các bạn xem nhé.',
          },
        ],
        questionZh: '男的出院以后得做什么？',
        questionPinyin: 'Nánde chūyuàn yǐhòu děi zuò shénme?',
        questionVi: 'Người nam sau khi xuất viện phải làm gì?',
        options: [
          { key: 'A', zh: '去看老师', pinyin: 'qù kàn lǎoshī', vi: 'Đi thăm cô giáo' },
          { key: 'B', zh: '给同学们写信', pinyin: 'gěi tóngxuémen xiě xìn', vi: 'Viết thư cho các bạn' },
          { key: 'C', zh: '在家休息一周', pinyin: 'zài jiā xiūxi yì zhōu', vi: 'Ở nhà nghỉ ngơi một tuần' },
        ],
        correctKey: 'C',
      },
    ],

    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '我哥哥以前不喜欢运动，后来他觉得自己有点胖，就开始跑步，还学了游泳。',
            pinyin: 'Wǒ gēge yǐqián bù xǐhuan yùndòng, hòulái tā juéde zìjǐ yǒudiǎn pàng, jiù kāishǐ pǎobù, hái xuéle yóuyǒng.',
            vi: 'Anh trai tôi trước đây không thích vận động, sau đó anh ấy thấy mình hơi béo nên bắt đầu chạy bộ, còn học bơi nữa.',
          },
        ],
        questionZh: '关于说话人的哥哥，可以知道什么？',
        questionPinyin: 'Guānyú shuōhuàrén de gēge, kěyǐ zhīdào shénme?',
        questionVi: 'Về anh trai của người nói, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '身体不好', pinyin: 'shēntǐ bù hǎo', vi: 'Sức khỏe không tốt' },
          { key: 'B', zh: '一直喜欢运动', pinyin: 'yìzhí xǐhuan yùndòng', vi: 'Luôn thích vận động' },
          { key: 'C', zh: '现在会跑步和游泳', pinyin: 'xiànzài huì pǎobù hé yóuyǒng', vi: 'Bây giờ biết chạy bộ và bơi lội' },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            zh: '陈老师上个星期生病了，感冒发高烧，休息了一个多星期才回学校。',
            pinyin: 'Chén lǎoshī shàng gè xīngqī shēngbìng le, gǎnmào fā gāoshāo, xiūxile yígè duō xīngqī cái huí xuéxiào.',
            vi: 'Thầy Trần tuần trước bị ốm, cảm cúm sốt cao, nghỉ hơn một tuần mới quay lại trường.',
          },
        ],
        questionZh: '陈老师现在怎么样？',
        questionPinyin: 'Chén lǎoshī xiànzài zěnmeyàng?',
        questionVi: 'Thầy Trần bây giờ thế nào?',
        options: [
          { key: 'A', zh: '生病了', pinyin: 'shēngbìng le', vi: 'Bị ốm rồi' },
          { key: 'B', zh: '发高烧', pinyin: 'fā gāoshāo', vi: 'Sốt cao' },
          { key: 'C', zh: '回学校了', pinyin: 'huí xuéxiào le', vi: 'Đã quay lại trường rồi' },
        ],
        correctKey: 'C',
      },
      {
        num: 9,
        lines: [
          {
            zh: '昨天下午，丽丽游完泳以后，耳朵有点疼。朋友让她去看医生，她没去，回家吃了点药就睡觉了。今天早上，她觉得更不舒服了，不但耳朵疼，而且头也开始疼了。她决定去医院做检查。到医院以后，医生告诉她，下次不舒服应该早一点来医院，不要自己在家吃药。',
            pinyin: 'Zuótiān xiàwǔ, Lìli yóuwán yǒng yǐhòu, ěrduo yǒudiǎn téng. Péngyou ràng tā qù kàn yīshēng, tā méi qù, huíjiā chīle diǎn yào jiù shuìjiào le. Jīntiān zǎoshang, tā juéde gèng bù shūfu le, búdàn ěrduo téng, érqiě tóu yě kāishǐ téng le. Tā juédìng qù yīyuàn zuò jiǎnchá. Dào yīyuàn yǐhòu, yīshēng gàosu tā, xiàcì bù shūfu yīnggāi zǎo yìdiǎn lái yīyuàn, búyào zìjǐ zài jiā chīyào.',
            vi: 'Chiều hôm qua, sau khi Lệ Lệ bơi xong, tai hơi đau. Bạn bảo cô ấy đi khám bác sĩ nhưng cô ấy không đi, về nhà uống chút thuốc rồi đi ngủ. Sáng nay cô ấy thấy khó chịu hơn, không những đau tai mà đầu cũng bắt đầu đau. Cô ấy quyết định đến bệnh viện kiểm tra. Đến bệnh viện, bác sĩ dặn cô lần sau không khỏe nên đến bệnh viện sớm một chút, đừng tự ở nhà uống thuốc.',
          },
        ],
        questionZh: '丽丽为什么决定去医院？',
        questionPinyin: 'Lìli wèishénme juédìng qù yīyuàn?',
        questionVi: 'Tại sao Lệ Lệ quyết định đi bệnh viện?',
        options: [
          { key: 'A', zh: '家里没药了', pinyin: 'jiālǐ méi yào le', vi: 'Nhà hết thuốc rồi' },
          { key: 'B', zh: '头也开始疼了', pinyin: 'tóu yě kāishǐ téng le', vi: 'Đầu cũng bắt đầu đau rồi' },
          { key: 'C', zh: '晚上睡得不好', pinyin: 'wǎnshang shuì de bù hǎo', vi: 'Buổi tối ngủ không ngon' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        lines: [
          {
            zh: '昨天下午，丽丽游完泳以后，耳朵有点疼。朋友让她去看医生，她没去，回家吃了点药就睡觉了。今天早上，她觉得更不舒服了，不但耳朵疼，而且头也开始疼了。她决定去医院做检查。到医院以后，医生告诉她，下次不舒服应该早一点来医院，不要自己在家吃药。',
            pinyin: 'Zuótiān xiàwǔ, Lìli yóuwán yǒng yǐhòu, ěrduo yǒudiǎn téng. Péngyou ràng tā qù kàn yīshēng, tā méi qù, huíjiā chīle diǎn yào jiù shuìjiào le. Jīntiān zǎoshang, tā juéde gèng bù shūfu le, búdàn ěrduo téng, érqiě tóu yě kāishǐ téng le. Tā juédìng qù yīyuàn zuò jiǎnchá. Dào yīyuàn yǐhòu, yīshēng gàosu tā, xiàcì bù shūfu yīnggāi zǎo yìdiǎn lái yīyuàn, búyào zìjǐ zài jiā chīyào.',
            vi: 'Chiều hôm qua, sau khi Lệ Lệ bơi xong, tai hơi đau. Bạn bảo cô ấy đi khám bác sĩ nhưng cô ấy không đi, về nhà uống chút thuốc rồi đi ngủ. Sáng nay cô ấy thấy khó chịu hơn, không những đau tai mà đầu cũng bắt đầu đau. Cô ấy quyết định đến bệnh viện kiểm tra. Đến bệnh viện, bác sĩ dặn cô lần sau không khỏe nên đến bệnh viện sớm một chút, đừng tự ở nhà uống thuốc.',
          },
        ],
        questionZh: '医生告诉丽丽什么了？',
        questionPinyin: 'Yīshēng gàosu Lìli shénme le?',
        questionVi: 'Bác sĩ đã dặn Lệ Lệ điều gì?',
        options: [
          { key: 'A', zh: '不用来医院', pinyin: 'búyòng lái yīyuàn', vi: 'Không cần đến bệnh viện' },
          { key: 'B', zh: '不用做检查', pinyin: 'búyòng zuò jiǎnchá', vi: 'Không cần làm kiểm tra' },
          { key: 'C', zh: '不要自己吃药', pinyin: 'búyào zìjǐ chīyào', vi: 'Đừng tự uống thuốc' },
        ],
        correctKey: 'C',
      },
    ],
  },

  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '我知道，咱们两点半以前走就行。',
        pinyin: 'Wǒ zhīdào, zánmen liǎng diǎn bàn yǐqián zǒu jiù xíng.',
        vi: 'Tôi biết rồi, chúng mình đi trước 2 giờ rưỡi là được.',
      },
      {
        key: 'B',
        zh: '好的，我少吃一点儿。',
        pinyin: 'Hǎo de, wǒ shǎo chī yìdiǎnr.',
        vi: 'Được rồi, tôi ăn ít đi một chút.',
      },
      {
        key: 'C',
        zh: '她们都喜欢这么说，因为关心我们。',
        pinyin: 'Tāmen dōu xǐhuan zhème shuō, yīnwèi guānxīn wǒmen.',
        vi: 'Các bà mẹ đều thích nói như vậy, vì quan tâm đến chúng ta.',
      },
      {
        key: 'D',
        zh: '我记住了，我一定不会吃错的。',
        pinyin: 'Wǒ jìzhù le, wǒ yídìng búhuì chīcuò de.',
        vi: 'Tôi nhớ rồi, tôi nhất định sẽ không uống nhầm đâu.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Đương nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển tàu điện ngầm.',
      },
      {
        key: 'F',
        zh: '有个好的习惯，身体一定会越来越好的。',
        pinyin: 'Yǒu gè hǎo de xíguàn, shēntǐ yídìng huì yuèláiyuè hǎo de.',
        vi: 'Có một thói quen tốt thì sức khỏe nhất định sẽ ngày càng tốt lên.',
      },
    ],

    part1: [
      {
        num: 11,
        zh: '你不能再吃冰激凌了，吃多了会不舒服。',
        pinyin: 'Nǐ bù néng zài chī bīngjīlíng le, chī duō le huì bù shūfu.',
        vi: 'Bạn không được ăn kem nữa đâu, ăn nhiều sẽ bị khó chịu đấy.',
        correctKey: 'B',
      },
      {
        num: 12,
        zh: '明天下午三点要去医院做检查。',
        pinyin: 'Míngtiān xiàwǔ sān diǎn yào qù yīyuàn zuò jiǎnchá.',
        vi: 'Ba giờ chiều mai phải đi bệnh viện kiểm tra.',
        correctKey: 'A',
      },
      {
        num: 13,
        zh: '我差不多运动了半年，现在健康多了。',
        pinyin: 'Wǒ chàbuduō yùndòngle bànnián, xiànzài jiànkāng duō le.',
        vi: 'Tôi tập thể dục được khoảng nửa năm rồi, bây giờ khỏe hơn nhiều.',
        correctKey: 'F',
      },
      {
        num: 14,
        zh: '这种药饭前吃，那种药饭后吃。',
        pinyin: 'Zhè zhǒng yào fànqián chī, nà zhǒng yào fànhòu chī.',
        vi: 'Loại thuốc này uống trước bữa ăn, loại thuốc kia uống sau bữa ăn.',
        correctKey: 'D',
      },
      {
        num: 15,
        zh: '我妈妈常说，多吃饭身体才能健康。',
        pinyin: 'Wǒ māma cháng shuō, duō chīfàn shēntǐ cái néng jiànkāng.',
        vi: 'Mẹ tôi thường nói, ăn nhiều cơm thì cơ thể mới khỏe mạnh được.',
        correctKey: 'C',
      },
    ],

    part2WordBank: [
      { key: 'A', zh: '其他', pinyin: 'qítā', vi: 'khác' },
      { key: 'B', zh: '常', pinyin: 'cháng', vi: 'thường xuyên' },
      { key: 'C', zh: '注意', pinyin: 'zhùyì', vi: 'chú ý' },
      { key: 'D', zh: '心里', pinyin: 'xīnli', vi: 'trong lòng' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày' },
      { key: 'F', zh: '担心', pinyin: 'dānxīn', vi: 'lo lắng' },
    ],

    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '医生说吃药的时候要（ ）时间和方法。',
            pinyin: 'Yīshēng shuō chīyào de shíhou yào ( ) shíjiān hé fāngfǎ.',
            vi: 'Bác sĩ nói lúc uống thuốc phải ( ) thời gian và cách uống.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 17,
        lines: [
          {
            zh: '你别（ ），我没事，睡一觉就好了。',
            pinyin: 'Nǐ bié ( ), wǒ méishì, shuì yí jiào jiù hǎo le.',
            vi: 'Bạn đừng ( ), tôi không sao đâu, ngủ một giấc là khỏi thôi.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 18,
        lines: [
          {
            zh: '虽然她没说，但我知道她（ ）一定很难过。',
            pinyin: 'Suīrán tā méi shuō, dàn wǒ zhīdào tā ( ) yídìng hěn nánguò.',
            vi: 'Tuy cô ấy không nói, nhưng tôi biết ( ) cô ấy nhất định rất buồn.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '我发现你（ ）来体育馆跑步。',
            pinyin: 'Wǒ fāxiàn nǐ ( ) lái tǐyùguǎn pǎobù.',
            vi: 'Tôi thấy bạn ( ) đến nhà thi đấu chạy bộ.',
          },
          {
            speaker: 'B',
            zh: '对，我每天下课以后都来跑一个小时步。',
            pinyin: 'Duì, wǒ měitiān xiàkè yǐhòu dōu lái pǎo yígè xiǎoshí bù.',
            vi: 'Đúng vậy, mỗi ngày sau khi tan học tôi đều đến chạy bộ một tiếng.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '除了羽毛球以外，你还喜欢（ ）运动吗？',
            pinyin: 'Chúle yǔmáoqiú yǐwài, nǐ hái xǐhuan ( ) yùndòng ma?',
            vi: 'Ngoài cầu lông ra, bạn còn thích môn thể thao nào ( ) không?',
          },
          {
            speaker: 'B',
            zh: '我什么运动都喜欢。',
            pinyin: 'Wǒ shénme yùndòng dōu xǐhuan.',
            vi: 'Môn thể thao nào tôi cũng thích.',
          },
        ],
        correctKey: 'A',
      },
    ],

    part3: [
      {
        num: 21,
        passageZh: '前几天妈妈发烧了，这几天她头疼，也没睡好。今天早上妈妈去医院了，医生给她开了药，让她多休息。',
        passagePinyin: 'Qián jǐ tiān māma fāshāo le, zhè jǐ tiān tā tóuténg, yě méi shuìhǎo. Jīntiān zǎoshang māma qù yīyuàn le, yīshēng gěi tā kāile yào, ràng tā duō xiūxi.',
        passageVi: 'Mấy hôm trước mẹ bị sốt, mấy ngày nay mẹ đau đầu, cũng ngủ không ngon. Sáng nay mẹ đi bệnh viện rồi, bác sĩ kê thuốc cho mẹ và dặn mẹ nghỉ ngơi nhiều.',
        questionZh: '妈妈为什么去医院？',
        questionPinyin: 'Māma wèishénme qù yīyuàn?',
        questionVi: 'Tại sao mẹ đi bệnh viện?',
        options: [
          { key: 'A', zh: '一直不舒服', pinyin: 'yìzhí bù shūfu', vi: 'Cứ không khỏe mãi' },
          { key: 'B', zh: '孩子生病了', pinyin: 'háizi shēngbìng le', vi: 'Con bị ốm rồi' },
          { key: 'C', zh: '今天发烧了', pinyin: 'jīntiān fāshāo le', vi: 'Hôm nay bị sốt' },
        ],
        correctKey: 'A',
      },
      {
        num: 22,
        passageZh: '张先生感冒以后没有去医院，他吃了两天药，今天觉得身体好多了。他准备明天去上班。',
        passagePinyin: 'Zhāng xiānsheng gǎnmào yǐhòu méiyǒu qù yīyuàn, tā chīle liǎng tiān yào, jīntiān juéde shēntǐ hǎo duō le. Tā zhǔnbèi míngtiān qù shàngbān.',
        passageVi: 'Anh Trương sau khi bị cảm đã không đi bệnh viện, anh ấy uống thuốc hai ngày, hôm nay thấy trong người khỏe hơn nhiều rồi. Anh ấy định ngày mai đi làm.',
        questionZh: '关于张先生，可以知道什么？',
        questionPinyin: 'Guānyú Zhāng xiānsheng, kěyǐ zhīdào shénme?',
        questionVi: 'Về anh Trương, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '感冒了', pinyin: 'gǎnmào le', vi: 'Bị cảm cúm rồi' },
          { key: 'B', zh: '去医院了', pinyin: 'qù yīyuàn le', vi: 'Đã đi bệnh viện' },
          { key: 'C', zh: '明天不上班', pinyin: 'míngtiān bú shàngbān', vi: 'Ngày mai không đi làm' },
        ],
        correctKey: 'A',
      },
      {
        num: 23,
        passageZh: '我爸爸以前不太喜欢运动，喜欢吃肉、喝饮料，今年他突然胖了不少。检查身体的时候医生告诉他，如果再胖下去，就会生病。最近他开始每天早上跑步，晚上也不吃太多。他现在不但自己运动，而且还常告诉我们要注意健康。',
        passagePinyin: 'Wǒ bàba yǐqián bútài xǐhuan yùndòng, xǐhuan chī ròu, hē yǐnliào, jīnnián tā tūrán pàngle bùshǎo. Jiǎnchá shēntǐ de shíhou yīshēng gàosu tā, rúguǒ zài pàng xiàqù, jiù huì shēngbìng. Zuìjìn tā kāishǐ měitiān zǎoshang pǎobù, wǎnshang yě bù chī tài duō. Tā xiànzài búdàn zìjǐ yùndòng, érqiě hái cháng gàosu wǒmen yào zhùyì jiànkāng.',
        passageVi: 'Bố tôi trước đây không thích tập thể dục lắm, thích ăn thịt, uống nước ngọt, năm nay bố bỗng béo lên khá nhiều. Khi khám sức khỏe bác sĩ nói với bố rằng nếu cứ béo tiếp thì sẽ bị bệnh. Gần đây bố bắt đầu chạy bộ mỗi sáng, buổi tối cũng không ăn quá nhiều. Bây giờ bố không những tự tập thể dục mà còn thường nhắc chúng tôi phải chú ý sức khỏe.',
        questionZh: '爸爸为什么开始跑步？',
        questionPinyin: 'Bàba wèishénme kāishǐ pǎobù?',
        questionVi: 'Tại sao bố bắt đầu chạy bộ?',
        options: [
          { key: 'A', zh: '他喜欢运动', pinyin: 'tā xǐhuan yùndòng', vi: 'Bố thích tập thể dục' },
          { key: 'B', zh: '他不想生病', pinyin: 'tā bù xiǎng shēngbìng', vi: 'Bố không muốn bị bệnh' },
          { key: 'C', zh: '家人让他跑步', pinyin: 'jiārén ràng tā pǎobù', vi: 'Người nhà bảo bố chạy bộ' },
        ],
        correctKey: 'B',
      },
      {
        num: 24,
        passageZh: '我爸爸以前不太喜欢运动，喜欢吃肉、喝饮料，今年他突然胖了不少。检查身体的时候医生告诉他，如果再胖下去，就会生病。最近他开始每天早上跑步，晚上也不吃太多。他现在不但自己运动，而且还常告诉我们要注意健康。',
        passagePinyin: 'Wǒ bàba yǐqián bútài xǐhuan yùndòng, xǐhuan chī ròu, hē yǐnliào, jīnnián tā tūrán pàngle bùshǎo. Jiǎnchá shēntǐ de shíhou yīshēng gàosu tā, rúguǒ zài pàng xiàqù, jiù huì shēngbìng. Zuìjìn tā kāishǐ měitiān zǎoshang pǎobù, wǎnshang yě bù chī tài duō. Tā xiànzài búdàn zìjǐ yùndòng, érqiě hái cháng gàosu wǒmen yào zhùyì jiànkāng.',
        passageVi: 'Bố tôi trước đây không thích tập thể dục lắm, thích ăn thịt, uống nước ngọt, năm nay bố bỗng béo lên khá nhiều. Khi khám sức khỏe bác sĩ nói với bố rằng nếu cứ béo tiếp thì sẽ bị bệnh. Gần đây bố bắt đầu chạy bộ mỗi sáng, buổi tối cũng không ăn quá nhiều. Bây giờ bố không những tự tập thể dục mà còn thường nhắc chúng tôi phải chú ý sức khỏe.',
        questionZh: '关于爸爸，可以知道什么？',
        questionPinyin: 'Guānyú bàba, kěyǐ zhīdào shénme?',
        questionVi: 'Về bố, có thể biết được điều gì?',
        options: [
          { key: 'A', zh: '生病了', pinyin: 'shēngbìng le', vi: 'Bị bệnh rồi' },
          { key: 'B', zh: '不吃肉了', pinyin: 'bù chī ròu le', vi: 'Không ăn thịt nữa' },
          { key: 'C', zh: '开始注意健康了', pinyin: 'kāishǐ zhùyì jiànkāng le', vi: 'Bắt đầu chú ý sức khỏe rồi' },
        ],
        correctKey: 'C',
      },
    ],
  },

  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '我一直很担',
        afterBlankZh: '爷爷的身体。',
        targetPinyin: 'xīn',
        fullPinyin: 'Wǒ yìzhí hěn dānxīn yéye de shēntǐ.',
        meaningVi: 'Tôi vẫn luôn rất lo lắng cho sức khỏe của ông nội.',
        answerChar: '心',
      },
      {
        num: 26,
        beforeBlankZh: '虽然问题有很多，但是方',
        afterBlankZh: '更多。',
        targetPinyin: 'fǎ',
        fullPinyin: 'Suīrán wèntí yǒu hěn duō, dànshì fāngfǎ gèng duō.',
        meaningVi: 'Tuy vấn đề có rất nhiều, nhưng cách giải quyết còn nhiều hơn.',
        answerChar: '法',
      },
      {
        num: 27,
        beforeBlankZh: '医生说我不能吃这种药，',
        afterBlankZh: '他的药都可以吃。',
        targetPinyin: 'qí',
        fullPinyin: 'Yīshēng shuō wǒ bù néng chī zhè zhǒng yào, qítā de yào dōu kěyǐ chī.',
        meaningVi: 'Bác sĩ nói tôi không thể uống loại thuốc này, các loại thuốc khác đều uống được.',
        answerChar: '其',
      },
    ],

    part2: [
      {
        num: 28,
        givenWord: '差不多',
        givenWordPinyin: 'chàbuduō',
        givenWordVi: 'xấp xỉ, gần như nhau',
        crop: { page: 74, x: 117, y: 361, w: 110, h: 88, alt: 'Hai bạn nhỏ đứng so chiều cao với nhau trong phòng' },
        sampleSentenceZh: '他们两个差不多高。',
        sampleSentencePinyin: 'Tāmen liǎng gè chàbuduō gāo.',
        sampleSentenceVi: 'Hai bạn ấy cao xấp xỉ nhau.',
      },
      {
        num: 29,
        givenWord: '发烧',
        givenWordPinyin: 'fāshāo',
        givenWordVi: 'bị sốt',
        crop: { page: 74, x: 117, y: 492, w: 110, h: 88, alt: 'Đo nhiệt kế trán hiển thị 38,5 độ C' },
        sampleSentenceZh: '她发烧了，体温三十八度五。',
        sampleSentencePinyin: 'Tā fāshāo le, tǐwēn sānshíbā dù wǔ.',
        sampleSentenceVi: 'Cô ấy bị sốt rồi, nhiệt độ cơ thể là 38,5 độ.',
      },
      {
        num: 30,
        givenWord: '健康',
        givenWordPinyin: 'jiànkāng',
        givenWordVi: 'khỏe mạnh, sức khỏe',
        crop: { page: 74, x: 117, y: 623, w: 110, h: 88, alt: 'Gia đình ba người vui vẻ chạy bộ trong công viên' },
        sampleSentenceZh: '每天一起跑步，身体会越来越健康。',
        sampleSentencePinyin: 'Měitiān yìqǐ pǎobù, shēntǐ huì yuèláiyuè jiànkāng.',
        sampleSentenceVi: 'Mỗi ngày cùng nhau chạy bộ, cơ thể sẽ ngày càng khỏe mạnh.',
      },
    ],
  },
};
