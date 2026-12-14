import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L12_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 12,
  imageFolder: 'hsk3-wb-lesson12',
  titleZh: '这个季节天气变化很快',
  titlePinyin: 'Zhège jìjié tiānqì biànhuà hěn kuài',
  titleEn: 'The weather changes rapidly in this season',
  titleVi: 'Mùa này thời tiết thay đổi rất nhanh',
  pageRange: '103–111',
  audioSrc: '/audio/hsk3-wb/lesson-12.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 12 (Câu 1–10 · Trang 105–106)',

  /* ===================== 小语讲堂 (Trang 103–104) ===================== */
  similarPair: {
    charA: '办',
    charAPinyin: 'bàn',
    charB: '为',
    charBPinyin: 'wèi',
    diffHintVi:
      '“办” gồm chữ 力 ở giữa và hai dấu chấm hai bên — nghĩa là làm, giải quyết (办公室 văn phòng, 办法 biện pháp); “为” viết liền một nét phẩy dài từ trên xuống kèm hai chấm — nghĩa là vì, để (为了 để mà, 为什么 tại sao).',
    wordsA: ['办公室', '办法'],
    sentenceA: '我去办公室找李老师。',
    sentenceAVi: 'Tôi đến văn phòng tìm thầy Lý.',
    wordsB: ['为了', '为什么'],
    sentenceB: '为了得到好成绩，我要认真复习。',
    sentenceBVi: 'Để đạt được thành tích tốt, tôi phải ôn tập chăm chỉ.',
  },

  polyphonic: {
    char: '着',
    readings: [
      {
        wordZh: '着急',
        pinyin: 'zháojí',
        meaningVi: 'sốt ruột, lo lắng',
        sentenceZh: '大家都不担心，就你一个人这么着急。',
        sentenceVi: 'Mọi người đều không lo lắng, chỉ có mình bạn sốt ruột như vậy.',
      },
      {
        wordZh: '坐着',
        pinyin: 'zuòzhe',
        meaningVi: 'đang ngồi (trợ từ động thái)',
        sentenceZh: '我们在外面坐着喝茶，突然下起雨来了。',
        sentenceVi: 'Chúng tôi đang ngồi uống trà ngoài trời thì bỗng nhiên đổ mưa.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '季节变换',
      themeEn: 'Seasonal Changes',
      themeVi: 'Sự chuyển mùa',
      words: ['季节', '季', '四季', '春天', '夏天', '秋天', '冬天'],
    },
    {
      themeZh: '天气变化',
      themeEn: 'Weather Changes',
      themeVi: 'Thay đổi thời tiết',
      words: ['刮', '风', '下雨', '下雪', '阴', '晴', '冷', '热', '凉快', '冰', '变', '变化', '变成', '伞', '雨伞', '雨衣'],
    },
    {
      themeZh: '生活环境',
      themeEn: 'Living Environment',
      themeVi: 'Môi trường sống',
      words: ['开花', '街', '花园', '公园', '园', '船', '地方'],
    },
  ],

  wordBankDetails: [
    {
      zh: '季',
      pinyin: 'jì',
      pos: 'n.',
      meaningVi: 'mùa',
      collocationZh: '冬季',
      exampleZh: '北京一年四季都不一样。',
      dialogueA: '你喜欢什么季节？',
      dialogueB: '我喜欢春季和秋季，不冷也不热。',
    },
    {
      zh: '园',
      pinyin: 'yuán',
      pos: 'n.',
      meaningVi: 'vườn, công viên',
      collocationZh: '一个小花园',
      exampleZh: '这个小花园真漂亮！',
      dialogueA: '请问公园在哪儿？',
      dialogueB: '在那条街后面，走路五分钟就能到。',
    },
  ],

  /* ===================== 模拟测练 · 一、听力 (Trang 105–106) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 105, x: 21.3, y: 35.6, w: 21.2, h: 8.6, alt: 'Mặt trời nắng gắt và nhiệt kế chỉ nhiệt độ cao' },
        captionVi: 'Trời nắng gắt và nhiệt kế báo nhiệt độ cao',
      },
      {
        key: 'B',
        crop: { page: 105, x: 61.3, y: 35.6, w: 21.2, h: 8.6, alt: 'Cảnh mùa xuân hoa nở trên sườn đồi' },
        captionVi: 'Cảnh mùa xuân hoa nở rực rỡ trên đồi',
      },
      {
        key: 'C',
        crop: { page: 105, x: 21.3, y: 47.4, w: 21.2, h: 8.6, alt: 'Đôi nam nữ đang chọn mua ô trong cửa hàng' },
        captionVi: 'Đôi nam nữ đang chọn mua ô trong cửa hàng',
      },
      {
        key: 'D',
        crop: { page: 105, x: 61.3, y: 47.4, w: 21.2, h: 8.6, alt: 'Nhân viên nữ đang nghe điện thoại' },
        captionVi: 'Cô gái đang nghe điện thoại (Ví dụ)',
      },
    ],

    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '好像要下雨了，我没带雨伞。',
            pinyin: 'Hǎoxiàng yào xiàyǔ le, wǒ méi dài yǔsǎn.',
            vi: 'Hình như sắp mưa rồi, tôi không mang ô.',
          },
          {
            speaker: '男',
            zh: '没关系，前面有个商店，咱们去买一把。',
            pinyin: 'Méi guānxi, qiánmiàn yǒu gè shāngdiàn, zánmen qù mǎi yì bǎ.',
            vi: 'Không sao đâu, phía trước có một cửa hàng, chúng ta qua mua một chiếc.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '你最喜欢哪个季节？',
            pinyin: 'Nǐ zuì xǐhuan nǎge jìjié?',
            vi: 'Bạn thích mùa nào nhất?',
          },
          {
            speaker: '女',
            zh: '春天，天气不冷也不热，花也都开了。',
            pinyin: 'Chūntiān, tiānqì bù lěng yě bú rè, huā yě dōu kāi le.',
            vi: 'Mùa xuân, thời tiết không lạnh cũng không nóng, hoa cũng đều nở cả rồi.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '你看外面的大太阳，我觉得咱们不能去打球了。',
            pinyin: 'Nǐ kàn wàimiàn de dà tàiyáng, wǒ juéde zánmen bù néng qù dǎqiú le.',
            vi: 'Bạn nhìn nắng to ngoài kia kìa, tôi thấy chúng ta không thể đi đánh bóng được rồi.',
          },
          {
            speaker: '男',
            zh: '别去了，新闻说今天是最热的一天，或者去看电影，或者在家休息吧。',
            pinyin: 'Bié qù le, xīnwén shuō jīntiān shì zuì rè de yì tiān, huòzhě qù kàn diànyǐng, huòzhě zài jiā xiūxi ba.',
            vi: 'Đừng đi nữa, tin tức nói hôm nay là ngày nóng nhất, hoặc là đi xem phim, hoặc là ở nhà nghỉ ngơi đi.',
          },
        ],
        correctKey: 'A',
      },
    ],

    part2: [
      {
        num: 4,
        lines: [
          {
            speaker: '男',
            zh: '风越刮越大，咱们下午还去爬山吗？',
            pinyin: 'Fēng yuè guā yuè dà, zánmen xiàwǔ hái qù páshān ma?',
            vi: 'Gió thổi ngày càng lớn, chiều nay chúng ta còn đi leo núi không?',
          },
          {
            speaker: '女',
            zh: '换个时间吧。工作日的天气总是那么好，一休息就刮风下雨。',
            pinyin: 'Huàn gè shíjiān ba. Gōngzuòrì de tiānqì zǒngshì nàme hǎo, yì xiūxi jiù guāfēng xiàyǔ.',
            vi: 'Đổi hôm khác đi. Thời tiết ngày đi làm lúc nào cũng đẹp thế, cứ hễ được nghỉ là lại gió mưa.',
          },
        ],
        questionZh: '女的今天为什么不去爬山？',
        questionPinyin: 'Nǚ de jīntiān wèishénme bú qù páshān?',
        questionVi: 'Tại sao hôm nay người nữ không đi leo núi?',
        options: [
          { key: 'A', zh: '她想休息', pinyin: 'tā xiǎng xiūxi', vi: 'Cô ấy muốn nghỉ ngơi' },
          { key: 'B', zh: '她想工作日去', pinyin: 'tā xiǎng gōngzuòrì qù', vi: 'Cô ấy muốn đi vào ngày làm việc' },
          { key: 'C', zh: '今天天气不好', pinyin: 'jīntiān tiānqì bù hǎo', vi: 'Thời tiết hôm nay không tốt' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '这里一年只有一个季节，差不多每天都是夏天。北京也是这样吗？',
            pinyin: 'Zhèlǐ yì nián zhǐ yǒu yí gè jìjié, chàbuduō měitiān dōu shì xiàtiān. Běijīng yě shì zhèyàng ma?',
            vi: 'Ở đây một năm chỉ có một mùa, hầu như ngày nào cũng là mùa hè. Bắc Kinh cũng như vậy à?',
          },
          {
            speaker: '男',
            zh: '不是，北京夏天很热，冬天很冷，一年的每个季节都不一样。',
            pinyin: 'Bú shì, Běijīng xiàtiān hěn rè, dōngtiān hěn lěng, yì nián de měi gè jìjié dōu bù yíyàng.',
            vi: 'Không phải, mùa hè Bắc Kinh rất nóng, mùa đông rất lạnh, mỗi mùa trong năm đều khác nhau.',
          },
        ],
        questionZh: '关于北京，可以知道什么？',
        questionPinyin: 'Guānyú Běijīng, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về Bắc Kinh?',
        options: [
          { key: 'A', zh: '四季都不一样', pinyin: 'sìjì dōu bù yíyàng', vi: 'Bốn mùa đều khác nhau' },
          { key: 'B', zh: '每天都是夏天', pinyin: 'měitiān dōu shì xiàtiān', vi: 'Ngày nào cũng là mùa hè' },
          { key: 'C', zh: '一年有两个季节', pinyin: 'yì nián yǒu liǎng gè jìjié', vi: 'Một năm có hai mùa' },
        ],
        correctKey: 'A',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '你刚才为什么没接电话？',
            pinyin: 'Nǐ gāngcái wèishénme méi jiē diànhuà?',
            vi: 'Sao lúc nãy em không nghe điện thoại?',
          },
          {
            speaker: '女',
            zh: '你打电话的时候，我正在往家跑。',
            pinyin: 'Nǐ dǎ diànhuà de shíhou, wǒ zhèngzài wǎng jiā pǎo.',
            vi: 'Lúc anh gọi điện, em đang chạy về nhà.',
          },
          {
            speaker: '男',
            zh: '我想告诉你要下雨了，你没带雨伞，早点儿回家。',
            pinyin: 'Wǒ xiǎng gàosu nǐ yào xiàyǔ le, nǐ méi dài yǔsǎn, zǎodiǎnr huíjiā.',
            vi: 'Anh muốn báo cho em biết là sắp mưa rồi, em không mang ô nên về nhà sớm đi.',
          },
          {
            speaker: '女',
            zh: '我知道，雨已经下起来了。',
            pinyin: 'Wǒ zhīdào, yǔ yǐjīng xià qǐlái le.',
            vi: 'Em biết rồi, trời đã bắt đầu đổ mưa rồi.',
          },
        ],
        questionZh: '男的打电话想做什么？',
        questionPinyin: 'Nán de dǎ diànhuà xiǎng zuò shénme?',
        questionVi: 'Người nam gọi điện thoại muốn làm gì?',
        options: [
          { key: 'A', zh: '给她一把雨伞', pinyin: 'gěi tā yì bǎ yǔsǎn', vi: 'Đưa cho cô ấy một chiếc ô' },
          { key: 'B', zh: '让她早点儿回家', pinyin: 'ràng tā zǎodiǎnr huíjiā', vi: 'Bảo cô ấy về nhà sớm một chút' },
          { key: 'C', zh: '告诉她已经下雨了', pinyin: 'gàosu tā yǐjīng xiàyǔ le', vi: 'Báo cho cô ấy trời đã mưa rồi' },
        ],
        correctKey: 'B',
      },
    ],

    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '夏天到了，天气越来越热，我都是太阳下山以后才出去，或者吃晚饭，或者跟朋友一起玩。',
            pinyin:
              'Xiàtiān dào le, tiānqì yuèláiyuè rè, wǒ dōu shì tàiyáng xiàshān yǐhòu cái chūqù, huòzhě chī wǎnfàn, huòzhě gēn péngyou yìqǐ wán.',
            vi: 'Mùa hè đến rồi, thời tiết ngày càng nóng, tôi toàn đợi mặt trời lặn xong mới ra ngoài, hoặc là đi ăn tối, hoặc là đi chơi cùng bạn bè.',
          },
        ],
        questionZh: '关于夏天，可以知道什么？',
        questionPinyin: 'Guānyú xiàtiān, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về mùa hè?',
        options: [
          { key: 'A', zh: '天气热', pinyin: 'tiānqì rè', vi: 'Thời tiết nóng' },
          { key: 'B', zh: '太阳很早下山', pinyin: 'tàiyáng hěn zǎo xiàshān', vi: 'Mặt trời lặn rất sớm' },
          { key: 'C', zh: '很多人出去吃饭', pinyin: 'hěn duō rén chūqù chīfàn', vi: 'Rất nhiều người ra ngoài ăn cơm' },
        ],
        correctKey: 'A',
      },
      {
        num: 8,
        lines: [
          {
            zh: '今天下午突然阴天，刮起大风来了。我以为会下雨，但是很快天就晴了。',
            pinyin: 'Jīntiān xiàwǔ tūrán yīntiān, guāqǐ dàfēng lái le. Wǒ yǐwéi huì xiàyǔ, dànshì hěn kuài tiān jiù qíng le.',
            vi: 'Chiều nay trời bỗng nhiên âm u và nổi gió lớn. Tôi tưởng sẽ mưa nhưng rất nhanh sau đó trời lại quang đãng.',
          },
        ],
        questionZh: '今天下午的天气怎么样？',
        questionPinyin: 'Jīntiān xiàwǔ de tiānqì zěnmeyàng?',
        questionVi: 'Thời tiết chiều nay thế nào?',
        options: [
          { key: 'A', zh: '下大雨', pinyin: 'xià dàyǔ', vi: 'Mưa to' },
          { key: 'B', zh: '刮大风', pinyin: 'guā dàfēng', vi: 'Gió lớn' },
          { key: 'C', zh: '一直阴天', pinyin: 'yìzhí yīntiān', vi: 'Âm u suốt cả buổi' },
        ],
        correctKey: 'B',
      },
      {
        num: 9,
        lines: [
          {
            zh: '王老师已经在这儿住了一年多了。对他来说，这里除了天气以外，别的都很好。他以前住的地方，每天不冷也不热，穿一件衣服就可以出门，早上冷的时候就多穿一件衬衫。但是现在住的地方，一年里有半年的时间都很冷，而且冬天常常刮大风，他觉得不太习惯。',
            pinyin:
              'Wáng lǎoshī yǐjīng zài zhèr zhùle yì nián duō le. Duì tā lái shuō, zhèlǐ chúle tiānqì yǐwài, biéde dōu hěn hǎo. Tā yǐqián zhù de dìfang, měitiān bù lěng yě bú rè, chuān yí jiàn yīfu jiù kěyǐ chūmén, zǎoshang lěng de shíhou jiù duō chuān yí jiàn chènshān. Dànshì xiànzài zhù de dìfang, yì nián lǐ yǒu bànnián de shíjiān dōu hěn lěng, érqiě dōngtiān chángcháng guā dàfēng, tā juéde bú tài xíguàn.',
            vi: 'Thầy Vương đã sống ở đây hơn một năm rồi. Đối với thầy, ở đây ngoài thời tiết ra thì mọi thứ khác đều rất tốt. Nơi thầy sống trước đây mỗi ngày đều không lạnh cũng không nóng, mặc một chiếc áo là ra ngoài được, sáng nào lạnh thì mặc thêm một chiếc sơ mi. Nhưng nơi ở hiện tại thì trong một năm có đến nửa năm rất lạnh, lại hay có gió to vào mùa đông, thầy cảm thấy chưa quen lắm.',
          },
        ],
        questionZh: '王老师以前住的地方天气怎么样？',
        questionPinyin: 'Wáng lǎoshī yǐqián zhù de dìfang tiānqì zěnmeyàng?',
        questionVi: 'Thời tiết nơi thầy Vương sống trước đây như thế nào?',
        options: [
          { key: 'A', zh: '常常刮风', pinyin: 'chángcháng guāfēng', vi: 'Thường xuyên có gió' },
          { key: 'B', zh: '不冷也不热', pinyin: 'bù lěng yě bú rè', vi: 'Không lạnh cũng không nóng' },
          { key: 'C', zh: '每天都很冷', pinyin: 'měitiān dōu hěn lěng', vi: 'Ngày nào cũng rất lạnh' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        lines: [
          {
            zh: '王老师已经在这儿住了一年多了。但是现在住的地方，一年里有半年的时间都很冷，而且冬天常常刮大风，他觉得不太习惯。',
            pinyin:
              'Wáng lǎoshī yǐjīng zài zhèr zhùle yì nián duō le. Dànshì xiànzài zhù de dìfang, yì nián lǐ yǒu bànnián de shíjiān dōu hěn lěng, érqiě dōngtiān chángcháng guā dàfēng, tā juéde bú tài xíguàn.',
            vi: 'Nơi thầy Vương sống hiện tại có nửa năm trời rất lạnh và mùa đông thường xuyên có gió lớn, thầy cảm thấy không quen lắm.',
          },
        ],
        questionZh: '关于这里的天气，可以知道什么？',
        questionPinyin: 'Guānyú zhèlǐ de tiānqì, kěyǐ zhīdào shénme?',
        questionVi: 'Có thể biết điều gì về thời tiết ở đây?',
        options: [
          { key: 'A', zh: '一年都很冷', pinyin: 'yì nián dōu hěn lěng', vi: 'Cả năm đều rất lạnh' },
          { key: 'B', zh: '每天都很热', pinyin: 'měitiān dōu hěn rè', vi: 'Ngày nào cũng rất nóng' },
          { key: 'C', zh: '王老师还不习惯', pinyin: 'Wáng lǎoshī hái bù xíguàn', vi: 'Thầy Vương vẫn chưa quen' },
        ],
        correctKey: 'C',
      },
    ],
  },

  /* ===================== 模拟测练 · 二、阅读 (Trang 107–109) ===================== */
  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '是啊，每天都热得不想出门，还是房间里凉快。',
        pinyin: 'Shì a, měitiān dōu rè de bù xiǎng chūmén, háishi fángjiān lǐ liángkuai.',
        vi: 'Đúng vậy, ngày nào cũng nóng đến mức chẳng muốn ra ngoài, vẫn là trong phòng mát mẻ hơn.',
      },
      {
        key: 'B',
        zh: '李老师把雨伞借给我了，咱们一起走吧。',
        pinyin: 'Lǐ lǎoshī bǎ yǔsǎn jiègěi wǒ le, zánmen yìqǐ zǒu ba.',
        vi: 'Thầy Lý đã cho tôi mượn ô rồi, chúng ta đi chung đi.',
      },
      {
        key: 'C',
        zh: '希望越来越多的人关注这个问题。',
        pinyin: 'Xīwàng yuèláiyuè duō de rén guānzhù zhège wèntí.',
        vi: 'Hy vọng ngày càng có nhiều người quan tâm đến vấn đề này.',
      },
      {
        key: 'D',
        zh: '不一定，去年一次也没下。',
        pinyin: 'Bù yídìng, qùnián yí cì yě méi xià.',
        vi: 'Không chắc đâu, năm ngoái chẳng rơi lần nào.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển tàu điện ngầm. (Ví dụ)',
      },
      {
        key: 'F',
        zh: '医生也这么说，但是我已经习惯了。',
        pinyin: 'Yīshēng yě zhème shuō, dànshì wǒ yǐjīng xíguàn le.',
        vi: 'Bác sĩ cũng nói vậy, nhưng tôi đã quen mất rồi.',
      },
    ],

    part1: [
      {
        num: 11,
        zh: '这里冬天常下雪吗？',
        pinyin: 'Zhèlǐ dōngtiān cháng xiàxuě ma?',
        vi: 'Mùa đông ở đây có hay có tuyết rơi không?',
        correctKey: 'D',
      },
      {
        num: 12,
        zh: '雨越下越大，一会儿怎么回家？',
        pinyin: 'Yǔ yuè xià yuè dà, yíhuìr zěnme huíjiā?',
        vi: 'Mưa rơi ngày càng to, lát nữa về nhà kiểu gì đây?',
        correctKey: 'B',
      },
      {
        num: 13,
        zh: '最近天气太热，空调都快要卖完了。',
        pinyin: 'Zuìjìn tiānqì tài rè, kōngtiáo dōu kuàiyào màiwán le.',
        vi: 'Dạo này trời nóng quá, điều hòa sắp bán hết sạch rồi.',
        correctKey: 'A',
      },
      {
        num: 14,
        zh: '环境越来越差，我们得想想办法。',
        pinyin: 'Huánjìng yuèláiyuè chà, wǒmen děi xiǎngxiang bànfǎ.',
        vi: 'Môi trường ngày càng tệ đi, chúng ta phải nghĩ cách thôi.',
        correctKey: 'C',
      },
      {
        num: 15,
        zh: '虽然夏天运动完很热，但是你也不应该马上喝很多冰水。',
        pinyin: 'Suīrán xiàtiān yùndòng wán hěn rè, dànshì nǐ yě bù yīnggāi mǎshàng hē hěn duō bīngshuǐ.',
        vi: 'Tuy mùa hè tập thể dục xong rất nóng, nhưng bạn cũng không nên uống ngay nhiều nước đá.',
        correctKey: 'F',
      },
    ],

    part2WordBank: [
      { key: 'A', zh: '变成', pinyin: 'biànchéng', vi: 'trở thành, biến thành' },
      { key: 'B', zh: '刚才', pinyin: 'gāngcái', vi: 'vừa nãy, lúc nãy' },
      { key: 'C', zh: '常常', pinyin: 'chángcháng', vi: 'thường xuyên' },
      { key: 'D', zh: '关注', pinyin: 'guānzhù', vi: 'quan tâm, theo dõi' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '地方', pinyin: 'dìfang', vi: 'nơi, chỗ, địa điểm' },
    ],

    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '这个花园很安静，我吃完早饭（ ）一个人来这里走走。',
            pinyin: 'Zhège huāyuán hěn ānjìng, wǒ chīwán zǎofàn (chángcháng) yí gè rén lái zhèlǐ zǒuzou.',
            vi: 'Khu vườn này rất yên tĩnh, ăn sáng xong tôi thường một mình ra đây đi dạo.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 17,
        lines: [
          {
            zh: '（ ）还晴天呢，怎么突然就下起雨来了？',
            pinyin: '(Gāngcái) hái qíngtiān ne, zěnme tūrán jiù xiàqǐ yǔ lái le?',
            vi: 'Vừa nãy trời còn quang đãng mà, sao đột nhiên lại đổ mưa rồi?',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            zh: '他每天早上都看新闻，非常（ ）天气的变化。',
            pinyin: 'Tā měitiān zǎoshang dōu kàn xīnwén, fēicháng (guānzhù) tiānqì de biànhuà.',
            vi: 'Mỗi sáng ông ấy đều xem tin tức, rất quan tâm đến sự thay đổi của thời tiết.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你在这儿住了好几年了，早就习惯了吧？',
            pinyin: 'Nǐ zài zhèr zhùle hǎo jǐ nián le, zǎojiù xíguàn le ba?',
            vi: 'Bạn sống ở đây mấy năm rồi, chắc đã quen từ lâu rồi nhỉ?',
          },
          {
            speaker: 'B',
            zh: '是的。这里已经（ ）我的第二个家了，我会一直住下去。',
            pinyin: 'Shì de. Zhèlǐ yǐjīng (biànchéng) wǒ de dì-èr gè jiā le, wǒ huì yìzhí zhù xiàqù.',
            vi: 'Đúng vậy. Nơi này đã trở thành ngôi nhà thứ hai của tôi rồi, tôi sẽ tiếp tục sống ở đây.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '咱们找个（ ）休息一会儿吧，雨可能要下起来了。',
            pinyin: 'Zánmen zhǎo gè (dìfang) xiūxi yíhuìr ba, yǔ kěnéng yào xià qǐlái le.',
            vi: 'Chúng ta tìm một chỗ nghỉ ngơi chút đi, có lẽ sắp mưa rồi.',
          },
          {
            speaker: 'B',
            zh: '好。前面有一家咖啡店，马上就到了。',
            pinyin: 'Hǎo. Qiánmiàn yǒu yì jiā kāfēidiàn, mǎshàng jiù dào le.',
            vi: 'Được. Phía trước có một quán cà phê, sắp tới rồi.',
          },
        ],
        correctKey: 'F',
      },
    ],

    part3: [
      {
        num: 21,
        passageZh:
          '今天早上一出门，我就发现比昨天冷得多。走了一会儿天突然黑了，我马上决定回家去拿雨伞了。',
        passagePinyin:
          'Jīntiān zǎoshang yì chūmén, wǒ jiù fāxiàn bǐ zuótiān lěng de duō. Zǒule yíhuìr tiān tūrán hēi le, wǒ mǎshàng juédìng huíjiā qù ná yǔsǎn le.',
        passageVi:
          'Sáng nay vừa ra khỏi cửa, tôi đã thấy lạnh hơn hôm qua rất nhiều. Đi được một lúc trời đột nhiên tối sầm lại, tôi lập tức quyết định quay về nhà lấy ô.',
        questionZh: '今天早上的天气怎么样？',
        questionPinyin: 'Jīntiān zǎoshang de tiānqì zěnmeyàng?',
        questionVi: 'Thời tiết sáng nay thế nào?',
        options: [
          { key: 'A', zh: '下雨了', pinyin: 'xiàyǔ le', vi: 'Đã đổ mưa' },
          { key: 'B', zh: '一直阴天', pinyin: 'yìzhí yīntiān', vi: 'Âm u suốt' },
          { key: 'C', zh: '比昨天冷多了', pinyin: 'bǐ zuótiān lěng duō le', vi: 'Lạnh hơn hôm qua nhiều' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh:
          '下了好几天的雨，今天下午终于出太阳了，天气很舒服。我和朋友一起去公园走了走，公园里的花都开了，来看花的人挺多的。',
        passagePinyin:
          'Xiàle hǎo jǐ tiān de yǔ, jīntiān xiàwǔ zhōngyú chū tàiyáng le, tiānqì hěn shūfu. Wǒ hé péngyou yìqǐ qù gōngyuán zǒule zǒu, gōngyuán lǐ de huā dōu kāi le, lái kànhuā de rén tǐng duō de.',
        passageVi:
          'Mưa suốt mấy ngày liền, chiều nay cuối cùng cũng hửng nắng, thời tiết rất dễ chịu. Tôi và bạn cùng ra công viên đi dạo, hoa trong công viên đều đã nở, người đến ngắm hoa khá đông.',
        questionZh: '他为什么和朋友一起去公园？',
        questionPinyin: 'Tā wèishénme hé péngyou yìqǐ qù gōngyuán?',
        questionVi: 'Tại sao anh ấy cùng bạn đi công viên?',
        options: [
          { key: 'A', zh: '天气很舒服', pinyin: 'tiānqì hěn shūfu', vi: 'Thời tiết rất dễ chịu' },
          { key: 'B', zh: '公园里人不多', pinyin: 'gōngyuán lǐ rén bù duō', vi: 'Trong công viên không đông người' },
          { key: 'C', zh: '想找凉快的地方', pinyin: 'xiǎng zhǎo liángkuai de dìfang', vi: 'Muốn tìm chỗ mát mẻ' },
        ],
        correctKey: 'A',
      },
      {
        num: 23,
        passageZh:
          '这张照片很有意思，是我跟同学们爬山的时候照的。那天我们爬完山就住在山上了。虽然是夏天，但太阳下山以后天气特别冷，风也很大。别的同学或者带了长裤，或者带了大衣，我只穿了一条短裤和一件衬衫。因为太冷了，同学们把雨衣都借给我了。你看，照片上就我一个人穿着好几件雨衣。',
        passagePinyin:
          'Zhè zhāng zhàopiàn hěn yǒuyìsi, shì wǒ gēn tóngxuémen páshān de shíhou zhào de. Nà tiān wǒmen páwán shān jiù zhù zài shānshàng le. Suīrán shì xiàtiān, dàn tàiyáng xiàshān yǐhòu tiānqì tèbié lěng, fēng yě hěn dà. Biéde tóngxué huòzhě dàile chángkù, huòzhě dàile dàyī, wǒ zhǐ chuānle yì tiáo duǎnkù hé yí jiàn chènshān. Yīnwèi tài lěng le, tóngxuémen bǎ yǔyī dōu jiègěi wǒ le. Nǐ kàn, zhàopiàn shàng jiù wǒ yí gè rén chuānzhe hǎo jǐ jiàn yǔyī.',
        passageVi:
          'Bức ảnh này rất thú vị, là chụp lúc tôi đi leo núi cùng các bạn học. Hôm đó leo núi xong chúng tôi ngủ lại trên núi. Tuy là mùa hè nhưng sau khi mặt trời lặn trời lạnh kinh khủng, gió cũng rất lớn. Các bạn khác người thì mang quần dài, người thì mang áo khoác, chỉ có mình tôi mặc một chiếc quần đùi và một chiếc áo sơ mi. Vì lạnh quá nên các bạn đều cho tôi mượn áo mưa. Bạn xem, trên ảnh chỉ có mình tôi mặc liền mấy chiếc áo mưa.',
        questionZh: '那天山上的天气怎么样？',
        questionPinyin: 'Nà tiān shānshàng de tiānqì zěnmeyàng?',
        questionVi: 'Thời tiết trên núi hôm đó như thế nào?',
        options: [
          { key: 'A', zh: '很热', pinyin: 'hěn rè', vi: 'Rất nóng' },
          { key: 'B', zh: '下雨了', pinyin: 'xiàyǔ le', vi: 'Đã đổ mưa' },
          { key: 'C', zh: '太阳下山后很冷', pinyin: 'tàiyáng xiàshān hòu hěn lěng', vi: 'Sau khi mặt trời lặn rất lạnh' },
        ],
        correctKey: 'C',
      },
      {
        num: 24,
        passageZh:
          '别的同学或者带了长裤，或者带了大衣，我只穿了一条短裤和一件衬衫。因为太冷了，同学们把雨衣都借给我了。你看，照片上就我一个人穿着好几件雨衣。',
        passagePinyin:
          'Biéde tóngxué huòzhě dàile chángkù, huòzhě dàile dàyī, wǒ zhǐ chuānle yì tiáo duǎnkù hé yí jiàn chènshān. Yīnwèi tài lěng le, tóngxuémen bǎ yǔyī dōu jiègěi wǒ le.',
        passageVi:
          'Các bạn khác đều mang quần dài hoặc áo khoác, còn tôi chỉ mặc quần đùi và áo sơ mi nên lạnh quá, các bạn phải cho mượn áo mưa.',
        questionZh: '同学们为什么把雨衣借给他？',
        questionPinyin: 'Tóngxuémen wèishénme bǎ yǔyī jiègěi tā?',
        questionVi: 'Tại sao các bạn học lại cho cậu ấy mượn áo mưa?',
        options: [
          { key: 'A', zh: '因为拍照有意思', pinyin: 'yīnwèi pāizhào yǒuyìsi', vi: 'Vì chụp ảnh thấy thú vị' },
          { key: 'B', zh: '因为他没带大衣', pinyin: 'yīnwèi tā méi dài dàyī', vi: 'Vì cậu ấy không mang áo khoác' },
          { key: 'C', zh: '因为他雨衣丢了', pinyin: 'yīnwèi tā yǔyī diū le', vi: 'Vì cậu ấy làm mất áo mưa' },
        ],
        correctKey: 'B',
      },
    ],
  },

  /* ===================== 模拟测练 · 三、书写 (Trang 110–111) ===================== */
  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '今天（',
        afterBlankZh: '）刮得很大，我们别去坐船了。',
        targetPinyin: 'fēng',
        fullPinyin: 'Jīntiān fēng guā de hěn dà, wǒmen bié qù zuòchuán le.',
        meaningVi: 'Hôm nay gió thổi rất lớn, chúng ta đừng đi thuyền nữa.',
        answerChar: '风',
      },
      {
        num: 26,
        beforeBlankZh: '这几年住下来，我最喜欢的（',
        afterBlankZh: '）节还是秋天。',
        targetPinyin: 'jì',
        fullPinyin: 'Zhè jǐ nián zhù xiàlái, wǒ zuì xǐhuan de jìjié háishi qiūtiān.',
        meaningVi: 'Sống ở đây mấy năm qua, mùa mà tôi thích nhất vẫn là mùa thu.',
        answerChar: '季',
      },
      {
        num: 27,
        beforeBlankZh: '秋天来了，天气变（',
        afterBlankZh: '）快了。',
        targetPinyin: 'liáng',
        fullPinyin: 'Qiūtiān lái le, tiānqì biàn liángkuai le.',
        meaningVi: 'Mùa thu đến rồi, thời tiết trở nên mát mẻ hơn.',
        answerChar: '凉',
      },
    ],

    part2: [
      {
        num: 28,
        givenWord: '刚才',
        givenWordPinyin: 'gāngcái',
        givenWordVi: 'vừa nãy, lúc nãy',
        crop: { page: 111, x: 16.0, y: 42.3, w: 18.8, h: 10.6, alt: 'Cô bé cầm chiếc ô trong suốt đi dưới trời mưa' },
        sampleSentenceZh: '刚才突然下起雨来了。',
        sampleSentencePinyin: 'Gāngcái tūrán xiàqǐ yǔ lái le.',
        sampleSentenceVi: 'Vừa nãy trời bỗng nhiên đổ mưa.',
      },
      {
        num: 29,
        givenWord: '常常',
        givenWordPinyin: 'chángcháng',
        givenWordVi: 'thường xuyên',
        crop: { page: 111, x: 16.0, y: 58.0, w: 18.8, h: 10.6, alt: 'Ông cụ ngồi trên ghế băng công viên đọc sách' },
        sampleSentenceZh: '爷爷常常坐在公园里看书。',
        sampleSentencePinyin: 'Yéye chángcháng zuò zài gōngyuán lǐ kànshū.',
        sampleSentenceVi: 'Ông nội thường xuyên ngồi đọc sách trong công viên.',
      },
      {
        num: 30,
        givenWord: '关注',
        givenWordPinyin: 'guānzhù',
        givenWordVi: 'quan tâm, chú ý',
        crop: { page: 111, x: 16.0, y: 73.7, w: 18.8, h: 10.6, alt: 'Cô gái kéo rèm cửa sổ nhìn ra bầu trời thành phố' },
        sampleSentenceZh: '她每天早上都很关注天气变化。',
        sampleSentencePinyin: 'Tā měitiān zǎoshang dōu hěn guānzhù tiānqì biànhuà.',
        sampleSentenceVi: 'Mỗi sáng cô ấy đều rất quan tâm đến sự thay đổi của thời tiết.',
      },
    ],
  },
};
