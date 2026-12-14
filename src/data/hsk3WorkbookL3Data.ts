import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L3_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 3,
  imageFolder: 'hsk3-wb-lesson3',
  titleZh: '这个小区挺好的',
  titlePinyin: 'Zhège xiǎoqū tǐng hǎo de',
  titleEn: 'This neighborhood is pretty nice',
  titleVi: 'Khu dân cư này khá tốt',
  pageRange: '020–028',
  audioSrc: '/audio/hsk3-wb/lesson-03.mp3',
  audioTitleVi: 'Audio phòng thu gốc SBT HSK 3 · Bài 3 (Câu 1–10 · Trang 22–23)',

  /* ===================== 小语讲堂 (Trang 020–021) ===================== */
  similarPair: {
    charA: '坏',
    charAPinyin: 'huài',
    charB: '环',
    charBPinyin: 'huán',
    diffHintVi:
      'Cả hai chữ đều có phần bên phải là chữ 不. Chữ 坏 (hỏng, xấu) bên trái là bộ Thổ (土 — 3 nét), còn chữ 环 (vòng, môi trường) bên trái là bộ Vương/Ngọc (王 — 4 nét).',
    wordsA: ['坏', '坏了', '坏人'],
    sentenceA: '家里的洗衣机坏了。',
    sentenceAVi: 'Máy giặt ở nhà hỏng rồi.',
    wordsB: ['环', '环境'],
    sentenceB: '这个小区的环境很好。',
    sentenceBVi: 'Môi trường của khu dân cư này rất tốt.',
  },

  polyphonic: {
    char: '行',
    readings: [
      {
        wordZh: '行李',
        pinyin: 'xíngli',
        meaningVi: 'hành lý (xíng: đi, hành trình)',
        sentenceZh: '我的行李挺多的。',
        sentenceVi: 'Hành lý của tôi khá nhiều.',
      },
      {
        wordZh: '银行',
        pinyin: 'yínháng',
        meaningVi: 'ngân hàng (háng: hàng ngũ, ngành nghề, ngân hàng)',
        sentenceZh: '我明天才有时间去银行。',
        sentenceVi: 'Ngày mai tôi mới có thời gian đi ngân hàng.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '居家生活',
      themeEn: 'Home Life',
      themeVi: 'Đời sống gia đình',
      words: [
        '小区',
        '楼',
        '房子',
        '层',
        '环境',
        '花园',
        '房间',
        '卫生间',
        '洗手间',
        '门',
        '门口',
        '灯',
        '空调',
        '洗衣机',
        '冰箱',
        '电视',
        '电脑',
        '搬家',
        '搬',
        '打扫',
        '扫',
      ],
    },
    {
      themeZh: '银行业务',
      themeEn: 'Banking',
      themeVi: 'Nghiệp vụ ngân hàng',
      words: ['银行卡', '信用卡', '办', '还'],
    },
  ],

  wordBankDetails: [
    {
      zh: '扫',
      pinyin: 'sǎo',
      pos: 'v.',
      meaningVi: 'quét',
      collocationZh: '扫一扫',
      exampleZh: '你能帮我扫一扫这里吗？',
      dialogueA: '这里有很多纸，你扫扫吧。',
      dialogueB: '好的，没问题。',
    },
    {
      zh: '银行卡',
      pinyin: 'yínhángkǎ',
      pos: 'n.',
      meaningVi: 'thẻ ngân hàng',
      collocationZh: '一张银行卡',
      exampleZh: '我想办一张银行卡。',
      dialogueA: '这是您的银行卡和钱，请拿好。',
      dialogueB: '谢谢您，再见。',
    },
  ],

  /* ===================== 模拟测练 · 听力 (Trang 022–023) ===================== */
  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 22, x: 24.6, y: 35.1, w: 21.4, h: 8.5, alt: 'Người phụ nữ cầm điều khiển bật điều hòa' },
        captionVi: 'Bật điều hòa trong phòng',
      },
      {
        key: 'B',
        crop: { page: 22, x: 68.0, y: 35.1, w: 14.5, h: 8.5, alt: 'Tủ lạnh đang mở cửa' },
        captionVi: 'Tủ lạnh đang mở cửa',
      },
      {
        key: 'C',
        crop: { page: 22, x: 24.6, y: 46.7, w: 21.4, h: 8.6, alt: 'Người đàn ông đang ôm chồng sách lớn' },
        captionVi: 'Bê chồng sách lớn',
      },
      {
        key: 'D',
        crop: { page: 22, x: 67.5, y: 46.7, w: 16.5, h: 8.6, alt: 'Người phụ nữ đang nghe điện thoại (Ví dụ)' },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '冰箱门怎么打开了？',
            pinyin: 'Bīngxiāng mén zěnme dǎkāi le?',
            vi: 'Sao cửa tủ lạnh lại mở thế này?',
          },
          {
            speaker: '男',
            zh: '不好意思，我拿完饮料就忘关了。',
            pinyin: 'Bù hǎoyìsi, wǒ náwán yǐnliào jiù wàng guān le.',
            vi: 'Xin lỗi nhé, tôi lấy nước uống xong thì quên đóng lại.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '房间里挺热的，咱们打开空调吧。',
            pinyin: 'Fángjiān lǐ tǐng rè de, zánmen dǎkāi kōngtiáo ba.',
            vi: 'Trong phòng khá nóng đấy, chúng ta bật điều hòa đi.',
          },
          {
            speaker: '女',
            zh: '好，我来开空调，你关上门吧。',
            pinyin: 'Hǎo, wǒ lái kāi kōngtiáo, nǐ guānshàng mén ba.',
            vi: 'Được, để tôi bật điều hòa, bạn đóng cửa lại nhé.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '这些书太多了，你能帮我一下吗？',
            pinyin: 'Zhèxiē shū tài duō le, nǐ néng bāng wǒ yíxià ma?',
            vi: 'Chỗ sách này nhiều quá, bạn giúp tôi một tay được không?',
          },
          {
            speaker: '男',
            zh: '没问题，我帮你搬一些。',
            pinyin: 'Méi wèntí, wǒ bāng nǐ bān yìxiē.',
            vi: 'Không vấn đề gì, tôi bê giúp bạn một ít.',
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
            zh: '你知道银行几点关门吗？我要去办张信用卡。',
            pinyin: 'Nǐ zhīdào yínháng jǐ diǎn guānmén ma? Wǒ yào qù bàn zhāng xìnyòngkǎ.',
            vi: 'Bạn có biết ngân hàng mấy giờ đóng cửa không? Tôi muốn đi làm một cái thẻ tín dụng.',
          },
          {
            speaker: '女',
            zh: '不用去银行，用手机就能办。',
            pinyin: 'Búyòng qù yínháng, yòng shǒujī jiù néng bàn.',
            vi: 'Không cần ra ngân hàng đâu, dùng điện thoại là làm được rồi.',
          },
        ],
        questionZh: '男的要做什么？',
        questionPinyin: 'Nán de yào zuò shénme?',
        questionVi: 'Người nam muốn làm gì?',
        options: [
          { key: 'A', zh: '关门', pinyin: 'guānmén', vi: 'Đóng cửa' },
          { key: 'B', zh: '买手机', pinyin: 'mǎi shǒujī', vi: 'Mua điện thoại' },
          { key: 'C', zh: '办信用卡', pinyin: 'bàn xìnyòngkǎ', vi: 'Làm thẻ tín dụng' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '家里的洗衣机坏了吗？不能洗衣服了。',
            pinyin: 'Jiālǐ de xǐyījī huài le ma? Bù néng xǐ yīfu le.',
            vi: 'Máy giặt ở nhà hỏng rồi à? Không giặt quần áo được nữa rồi.',
          },
          {
            speaker: '男',
            zh: '对，上个星期就不能用了，咱们明天去买一个新的吧。',
            pinyin: 'Duì, shàng ge xīngqī jiù bù néng yòng le, zánmen míngtiān qù mǎi yí ge xīn de ba.',
            vi: 'Đúng rồi, từ tuần trước đã không dùng được nữa, ngày mai chúng ta đi mua cái mới nhé.',
          },
        ],
        questionZh: '关于洗衣机，可以知道什么？',
        questionPinyin: 'Guānyú xǐyījī, kěyǐ zhīdào shénme?',
        questionVi: 'Về chiếc máy giặt, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '坏了', pinyin: 'huài le', vi: 'Đã hỏng rồi' },
          { key: 'B', zh: '还能用', pinyin: 'hái néng yòng', vi: 'Vẫn còn dùng được' },
          { key: 'C', zh: '是新买的', pinyin: 'shì xīn mǎi de', vi: 'Là mới mua' },
        ],
        correctKey: 'A',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '昨天看的两个房子，你喜欢哪个？',
            pinyin: 'Zuótiān kàn de liǎng ge fángzi, nǐ xǐhuan nǎge?',
            vi: 'Hai căn nhà xem hôm qua, em thích căn nào?',
          },
          {
            speaker: '女',
            zh: '我喜欢那个带花园的。',
            pinyin: 'Wǒ xǐhuan nàge dài huāyuán de.',
            vi: 'Em thích căn có vườn hoa ấy.',
          },
          {
            speaker: '男',
            zh: '我也很喜欢，但是房子里面还有人住着，要下个月才能搬家。',
            pinyin: 'Wǒ yě hěn xǐhuan, dànshì fángzi lǐmiàn hái yǒu rén zhùzhe, yào xià ge yuè cái néng bānjiā.',
            vi: 'Anh cũng rất thích, nhưng trong nhà vẫn đang có người ở, phải tháng sau mới chuyển vào được.',
          },
          {
            speaker: '女',
            zh: '没关系，咱们可以再等一个月。',
            pinyin: 'Méi guānxi, zánmen kěyǐ zài děng yí ge yuè.',
            vi: 'Không sao đâu, chúng ta có thể đợi thêm một tháng nữa.',
          },
        ],
        questionZh: '关于他们喜欢的房子，可以知道什么？',
        questionPinyin: 'Guānyú tāmen xǐhuan de fángzi, kěyǐ zhīdào shénme?',
        questionVi: 'Về căn nhà họ thích, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '带个花园', pinyin: 'dài ge huāyuán', vi: 'Có một khu vườn' },
          { key: 'B', zh: '现在没人住', pinyin: 'xiànzài méi rén zhù', vi: 'Hiện tại không có ai ở' },
          { key: 'C', zh: '能马上搬进去', pinyin: 'néng mǎshàng bān jìnqù', vi: 'Có thể chuyển vào ngay' },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '孩子马上就要上初中了，咱们家离学校挺远的，咱们搬到离学校近一点儿的小区吧。',
            pinyin:
              'Háizi mǎshàng jiù yào shàng chūzhōng le, zánmen jiā lí xuéxiào tǐng yuǎn de, zánmen bāndào lí xuéxiào jìn yìdiǎnr de xiǎoqū ba.',
            vi: 'Con sắp lên cấp hai rồi, nhà chúng ta cách trường khá xa, mình chuyển đến khu dân cư gần trường hơn chút đi.',
          },
        ],
        questionZh: '说话人为什么想搬家？',
        questionPinyin: 'Shuōhuàrén wèishénme xiǎng bānjiā?',
        questionVi: 'Tại sao người nói muốn chuyển nhà?',
        options: [
          { key: 'A', zh: '家离学校远', pinyin: 'jiā lí xuéxiào yuǎn', vi: 'Nhà cách xa trường học' },
          { key: 'B', zh: '孩子上高中了', pinyin: 'háizi shàng gāozhōng le', vi: 'Con đã lên cấp ba' },
          { key: 'C', zh: '家离商场太近', pinyin: 'jiā lí shāngchǎng tài jìn', vi: 'Nhà quá gần trung tâm thương mại' },
        ],
        correctKey: 'A',
      },
      {
        num: 8,
        lines: [
          {
            zh: '我下周搬家，这几天在准备搬家的东西，累坏了。明天我要休息一下，什么都不做了。',
            pinyin:
              'Wǒ xià zhōu bānjiā, zhè jǐ tiān zài zhǔnbèi bānjiā de dōngxi, lèihuài le. Míngtiān wǒ yào xiūxi yíxià, shénme dōu bú zuò le.',
            vi: 'Tuần sau tôi chuyển nhà, mấy hôm nay chuẩn bị đồ đạc chuyển nhà mệt bở hơi tai. Ngày mai tôi phải nghỉ ngơi một chút, chẳng làm gì nữa.',
          },
        ],
        questionZh: '说话人明天要做什么？',
        questionPinyin: 'Shuōhuàrén míngtiān yào zuò shénme?',
        questionVi: 'Ngày mai người nói muốn làm gì?',
        options: [
          { key: 'A', zh: '搬家', pinyin: 'bānjiā', vi: 'Chuyển nhà' },
          { key: 'B', zh: '休息', pinyin: 'xiūxi', vi: 'Nghỉ ngơi' },
          { key: 'C', zh: '准备搬家的东西', pinyin: 'zhǔnbèi bānjiā de dōngxi', vi: 'Chuẩn bị đồ chuyển nhà' },
        ],
        correctKey: 'B',
      },
      {
        num: 9,
        lines: [
          {
            zh: '我没有银行卡，不能在手机上买东西，挺不方便的。听说中国银行的服务不错，我想去办张银行卡。到了银行，他们告诉我，可以办一张信用卡，每个月还一次钱，更方便。现在，我每个月都用手机买很多东西。花钱的时候是挺方便的，但是花的钱太多了，所以我想，下个月还是不用信用卡了。',
            pinyin:
              'Wǒ méiyǒu yínhángkǎ, bù néng zài shǒujī shàng mǎi dōngxi, tǐng bù fāngbiàn de. Tīngshuō Zhōngguó Yínháng de fúwù búcuò, wǒ xiǎng qù bàn zhāng yínhángkǎ. Dàole yínháng, tāmen gàosu wǒ, kěyǐ bàn yì zhāng xìnyòngkǎ, měi ge yuè huán yí cì qián, gèng fāngbiàn. Xiànzài, wǒ měi ge yuè dōu yòng shǒujī mǎi hěn duō dōngxi. Huāqián de shíhou shì tǐng fāngbiàn de, dànshì huā de qián tài duō le, suǒyǐ wǒ xiǎng, xià ge yuè háishi bú yòng xìnyòngkǎ le.',
            vi: 'Tôi không có thẻ ngân hàng, không mua đồ trên điện thoại được, khá bất tiện. Nghe nói dịch vụ của Ngân hàng Trung Quốc rất tốt nên tôi muốn đi làm một chiếc thẻ ngân hàng. Đến ngân hàng, họ bảo tôi có thể làm thẻ tín dụng, mỗi tháng trả tiền một lần, tiện hơn nữa. Bây giờ tháng nào tôi cũng dùng điện thoại mua rất nhiều đồ. Lúc tiêu tiền thì tiện thật, nhưng tiêu nhiều tiền quá, nên tôi nghĩ tháng sau thôi không dùng thẻ tín dụng nữa.',
          },
        ],
        questionZh: '说话人为什么要办银行卡？',
        questionPinyin: 'Shuōhuàrén wèishénme yào bàn yínhángkǎ?',
        questionVi: 'Tại sao người nói muốn làm thẻ ngân hàng?',
        options: [
          { key: 'A', zh: '要还信用卡', pinyin: 'yào huán xìnyòngkǎ', vi: 'Phải trả tiền thẻ tín dụng' },
          { key: 'B', zh: '买东西能便宜点儿', pinyin: 'mǎi dōngxi néng piányi diǎnr', vi: 'Mua đồ có thể rẻ hơn một chút' },
          { key: 'C', zh: '想在手机上买东西', pinyin: 'xiǎng zài shǒujī shàng mǎi dōngxi', vi: 'Muốn mua đồ trên điện thoại' },
        ],
        correctKey: 'C',
      },
      {
        num: 10,
        lines: [
          {
            zh: '现在，我每个月都用手机买很多东西。花钱的时候是挺方便的，但是花的钱太多了，所以我想，下个月还是不用信用卡了。',
            pinyin:
              'Xiànzài, wǒ měi ge yuè dōu yòng shǒujī mǎi hěn duō dōngxi. Huāqián de shíhou shì tǐng fāngbiàn de, dànshì huā de qián tài duō le, suǒyǐ wǒ xiǎng, xià ge yuè háishi bú yòng xìnyòngkǎ le.',
            vi: '(Cùng đoạn văn câu 9) Lúc tiêu tiền thì khá tiện, nhưng tiêu quá nhiều tiền rồi nên tháng sau thôi không dùng thẻ tín dụng nữa.',
          },
        ],
        questionZh: '说话人为什么不想用信用卡了？',
        questionPinyin: 'Shuōhuàrén wèishénme bù xiǎng yòng xìnyòngkǎ le?',
        questionVi: 'Tại sao người nói không muốn dùng thẻ tín dụng nữa?',
        options: [
          { key: 'A', zh: '花了很多钱', pinyin: 'huāle hěn duō qián', vi: 'Đã tiêu rất nhiều tiền' },
          { key: 'B', zh: '每个月都要还钱', pinyin: 'měi ge yuè dōu yào huánqián', vi: 'Tháng nào cũng phải trả tiền' },
          { key: 'C', zh: '银行离家挺远的', pinyin: 'yínháng lí jiā tǐng yuǎn de', vi: 'Ngân hàng khá xa nhà' },
        ],
        correctKey: 'A',
      },
    ],
  },

  /* ===================== 模拟测练 · 阅读 (Trang 024–026) ===================== */
  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '我很喜欢这里的环境。',
        pinyin: 'Wǒ hěn xǐhuan zhèlǐ de huánjìng.',
        vi: 'Tôi rất thích môi trường ở đây.',
      },
      {
        key: 'B',
        zh: '好，我马上让小王去买。',
        pinyin: 'Hǎo, wǒ mǎshàng ràng Xiǎo Wáng qù mǎi.',
        vi: 'Được, tôi bảo Tiểu Vương đi mua ngay.',
      },
      {
        key: 'C',
        zh: '那我去外面再看一会儿书。',
        pinyin: 'Nà wǒ qù wàimiàn zài kàn yíhuìr shū.',
        vi: 'Vậy tôi ra ngoài đọc sách thêm một lát nữa.',
      },
      {
        key: 'D',
        zh: '对，我看电视看到两点多才休息。',
        pinyin: 'Duì, wǒ kàn diànshì kàndào liǎng diǎn duō cái xiūxi.',
        vi: 'Đúng vậy, tôi xem ti vi đến hơn hai giờ mới đi ngủ.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, rồi chuyển tàu điện ngầm. (Ví dụ)',
      },
      {
        key: 'F',
        zh: '周五到下周一不上班，可以休息休息。',
        pinyin: 'Zhōuwǔ dào xià zhōuyī bú shàngbān, kěyǐ xiūxi xiūxi.',
        vi: 'Từ thứ Sáu đến thứ Hai tuần sau không phải đi làm, có thể nghỉ ngơi một chút.',
      },
    ],
    part1: [
      {
        num: 11,
        zh: '公司里没有白纸了。',
        pinyin: 'Gōngsī lǐ méiyǒu báizhǐ le.',
        vi: 'Trong công ty hết giấy trắng rồi.',
        correctKey: 'B',
      },
      {
        num: 12,
        zh: '这几天大家都忙坏了。',
        pinyin: 'Zhè jǐ tiān dàjiā dōu mánghuài le.',
        vi: 'Mấy hôm nay mọi người đều bận tối mắt tối mũi.',
        correctKey: 'F',
      },
      {
        num: 13,
        zh: '我要睡觉了，你关一下灯吧。',
        pinyin: 'Wǒ yào shuìjiào le, nǐ guān yíxià dēng ba.',
        vi: 'Tôi đi ngủ đây, bạn tắt đèn giúp một chút nhé.',
        correctKey: 'C',
      },
      {
        num: 14,
        zh: '你觉得咱们搬到这个小区怎么样？',
        pinyin: 'Nǐ juéde zánmen bāndào zhège xiǎoqū zěnmeyàng?',
        vi: 'Bạn thấy chúng ta chuyển đến khu dân cư này thế nào?',
        correctKey: 'A',
      },
      {
        num: 15,
        zh: '你看起来有点儿累，是不是昨天睡得很晚？',
        pinyin: 'Nǐ kàn qǐlái yǒudiǎnr lèi, shì bu shì zuótiān shuì de hěn wǎn?',
        vi: 'Trông bạn hơi mệt, có phải hôm qua ngủ rất muộn không?',
        correctKey: 'D',
      },
    ],
    part2WordBank: [
      { key: 'A', zh: '需要', pinyin: 'xūyào', vi: 'cần' },
      { key: 'B', zh: '冰箱', pinyin: 'bīngxiāng', vi: 'tủ lạnh' },
      { key: 'C', zh: '听说', pinyin: 'tīngshuō', vi: 'nghe nói' },
      { key: 'D', zh: '花园', pinyin: 'huāyuán', vi: 'vườn hoa' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày (Ví dụ)' },
      { key: 'F', zh: '卫生间', pinyin: 'wèishēngjiān', vi: 'nhà vệ sinh' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '（ ）你护照丢了，找到了吗？',
            pinyin: '( ) nǐ hùzhào diū le, zhǎodào le ma?',
            vi: '(Nghe nói) hộ chiếu của bạn bị mất, tìm thấy chưa?',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 17,
        lines: [
          {
            zh: '那边有一个（ ），咱们去走走吧。',
            pinyin: 'Nàbiān yǒu yí ge ( ), zánmen qù zǒuzou ba.',
            vi: 'Đằng kia có một (vườn hoa), chúng ta ra đó đi dạo nhé.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 18,
        lines: [
          {
            zh: '我家离公司太远了，我（ ）换个近点儿的小区。',
            pinyin: 'Wǒ jiā lí gōngsī tài yuǎn le, wǒ ( ) huàn ge jìn diǎnr de xiǎoqū.',
            vi: 'Nhà tôi xa công ty quá, tôi (cần) đổi sang khu dân cư gần hơn một chút.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '（ ）在哪儿？你知道吗？',
            pinyin: '( ) zài nǎr? Nǐ zhīdào ma?',
            vi: '(Nhà vệ sinh) ở đâu thế? Bạn có biết không?',
          },
          {
            speaker: 'B',
            zh: '知道，在二层，你从这儿上去就能看到。',
            pinyin: 'Zhīdào, zài èr céng, nǐ cóng zhèr shàngqù jiù néng kàndào.',
            vi: 'Biết chứ, ở tầng hai, bạn đi lên từ đây là thấy ngay.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '妈妈，我回来了，现在又热又渴。',
            pinyin: 'Māma, wǒ huílái le, xiànzài yòu rè yòu kě.',
            vi: 'Mẹ ơi, con về rồi, giờ vừa nóng vừa khát.',
          },
          {
            speaker: 'B',
            zh: '我买了冰激凌，在（ ）里，你自己去拿。',
            pinyin: 'Wǒ mǎile bīngjīlíng, zài ( ) lǐ, nǐ zìjǐ qù ná.',
            vi: 'Mẹ mua kem rồi, để trong (tủ lạnh), con tự ra lấy nhé.',
          },
        ],
        correctKey: 'B',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh: '我们小区的环境挺好的，里面还有一个花园，很多人吃完晚饭后都会去那里走一走，休息休息。',
        passagePinyin:
          'Wǒmen xiǎoqū de huánjìng tǐng hǎo de, lǐmiàn hái yǒu yí ge huāyuán, hěn duō rén chīwán wǎnfàn hòu dōu huì qù nàlǐ zǒu yì zǒu, xiūxi xiūxi.',
        passageVi:
          'Môi trường khu dân cư chúng tôi khá tốt, bên trong còn có một vườn hoa, nhiều người ăn tối xong đều ra đó đi dạo, nghỉ ngơi.',
        questionZh: '那个小区：',
        questionPinyin: 'Nàge xiǎoqū:',
        questionVi: 'Khu dân cư đó:',
        options: [
          { key: 'A', zh: '不能休息', pinyin: 'bù néng xiūxi', vi: 'Không thể nghỉ ngơi' },
          { key: 'B', zh: '环境不错', pinyin: 'huánjìng búcuò', vi: 'Môi trường rất ổn' },
          { key: 'C', zh: '旁边有个花园', pinyin: 'pángbiān yǒu ge huāyuán', vi: 'Bên cạnh có một vườn hoa' },
        ],
        correctKey: 'B',
      },
      {
        num: 22,
        passageZh: '下周就要搬新家了，咱们明天去打扫一下吧。还要再买几个纸箱，你看，这些东西都需要放在箱子里。',
        passagePinyin:
          'Xià zhōu jiù yào bān xīnjiā le, zánmen míngtiān qù dǎsǎo yíxià ba. Hái yào zài mǎi jǐ ge zhǐxiāng, nǐ kàn, zhèxiē dōngxi dōu xūyào fàng zài xiāngzi lǐ.',
        passageVi:
          'Tuần sau là chuyển sang nhà mới rồi, ngày mai chúng ta qua dọn dẹp một chút nhé. Còn phải mua thêm mấy thùng giấy nữa, nhìn xem, chỗ đồ này đều cần xếp vào thùng.',
        questionZh: '他们明天要做什么？',
        questionPinyin: 'Tāmen míngtiān yào zuò shénme?',
        questionVi: 'Ngày mai họ định làm gì?',
        options: [
          { key: 'A', zh: '搬家', pinyin: 'bānjiā', vi: 'Chuyển nhà' },
          { key: 'B', zh: '拿箱子', pinyin: 'ná xiāngzi', vi: 'Cầm thùng' },
          { key: 'C', zh: '打扫新家', pinyin: 'dǎsǎo xīnjiā', vi: 'Dọn dẹp nhà mới' },
        ],
        correctKey: 'C',
      },
      {
        num: 23,
        passageZh:
          '下个星期我就要搬家了，我今天给搬家公司打了一个电话，没想到搬家那么贵。我现在住在四层，新家在十层，搬一个箱子要50块钱。看着我那30多个箱子，我想今天晚上我就在家给朋友们打电话吧。',
        passagePinyin:
          'Xià ge xīngqī wǒ jiù yào bānjiā le, wǒ jīntiān gěi bānjiā gōngsī dǎle yí ge diànhuà, méi xiǎngdào bānjiā nàme guì. Wǒ xiànzài zhù zài sì céng, xīnjiā zài shí céng, bān yí ge xiāngzi yào wǔshí kuài qián. Kànzhe wǒ nà sānshí duō ge xiāngzi, wǒ xiǎng jīntiān wǎnshang wǒ jiù zài jiā gěi péngyoumen dǎ diànhuà ba.',
        passageVi:
          'Tuần sau tôi sẽ chuyển nhà, hôm nay tôi gọi điện cho công ty chuyển nhà, không ngờ chuyển nhà lại đắt như vậy. Hiện tôi ở tầng bốn, nhà mới ở tầng mười, chuyển một thùng mất 50 tệ. Nhìn hơn 30 thùng đồ của mình, tôi nghĩ tối nay ở nhà gọi điện cho bạn bè thôi.',
        questionZh: '他的新家在几层？',
        questionPinyin: 'Tā de xīnjiā zài jǐ céng?',
        questionVi: 'Nhà mới của anh ấy ở tầng mấy?',
        options: [
          { key: 'A', zh: '一层', pinyin: 'yì céng', vi: 'Tầng 1' },
          { key: 'B', zh: '四层', pinyin: 'sì céng', vi: 'Tầng 4' },
          { key: 'C', zh: '十层', pinyin: 'shí céng', vi: 'Tầng 10' },
        ],
        correctKey: 'C',
      },
      {
        num: 24,
        passageZh:
          '下个星期我就要搬家了，我今天给搬家公司打了一个电话，没想到搬家那么贵。我现在住在四层，新家在十层，搬一个箱子要50块钱。看着我那30多个箱子，我想今天晚上我就在家给朋友们打电话吧。',
        passagePinyin:
          'Xià ge xīngqī wǒ jiù yào bānjiā le, wǒ jīntiān gěi bānjiā gōngsī dǎle yí ge diànhuà, méi xiǎngdào bānjiā nàme guì. Wǒ xiànzài zhù zài sì céng, xīnjiā zài shí céng, bān yí ge xiāngzi yào wǔshí kuài qián. Kànzhe wǒ nà sānshí duō ge xiāngzi, wǒ xiǎng jīntiān wǎnshang wǒ jiù zài jiā gěi péngyoumen dǎ diànhuà ba.',
        passageVi:
          '(Cùng đoạn văn câu 23) Nhìn hơn 30 thùng đồ của mình, tôi nghĩ tối nay ở nhà gọi điện cho bạn bè thôi.',
        questionZh: '他可能会怎么搬家？',
        questionPinyin: 'Tā kěnéng huì zěnme bānjiā?',
        questionVi: 'Anh ấy có khả năng sẽ chuyển nhà bằng cách nào?',
        options: [
          { key: 'A', zh: '自己搬家', pinyin: 'zìjǐ bānjiā', vi: 'Tự mình chuyển nhà' },
          { key: 'B', zh: '请朋友帮忙', pinyin: 'qǐng péngyou bāngmáng', vi: 'Nhờ bạn bè giúp đỡ' },
          { key: 'C', zh: '找搬家公司', pinyin: 'zhǎo bānjiā gōngsī', vi: 'Tìm công ty chuyển nhà' },
        ],
        correctKey: 'B',
      },
    ],
  },

  /* ===================== 模拟测练 · 书写 (Trang 027–028) ===================== */
  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '银行',
        afterBlankZh: '明天就能办好。',
        targetPinyin: 'kǎ',
        fullPinyin: 'Yínhángkǎ míngtiān jiù néng bànhǎo.',
        meaningVi: 'Thẻ ngân hàng ngày mai là làm xong.',
        answerChar: '卡',
      },
      {
        num: 26,
        beforeBlankZh: '家里的',
        afterBlankZh: '坏了，你去买个新的吧。',
        targetPinyin: 'dēng',
        fullPinyin: 'Jiālǐ de dēng huài le, nǐ qù mǎi ge xīn de ba.',
        meaningVi: 'Đèn ở nhà hỏng rồi, bạn đi mua cái mới nhé.',
        answerChar: '灯',
      },
      {
        num: 27,
        beforeBlankZh: '我家住在三',
        afterBlankZh: '，302号。',
        targetPinyin: 'céng',
        fullPinyin: 'Wǒ jiā zhù zài sān céng, sān líng èr hào.',
        meaningVi: 'Nhà tôi ở tầng 3, phòng 302.',
        answerChar: '层',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '关',
        givenWordPinyin: 'guān',
        givenWordVi: 'tắt, đóng',
        crop: {
          page: 28,
          x: 19.7,
          y: 42.7,
          w: 18.4,
          h: 10.6,
          alt: 'Máy tính trên bàn làm việc vẫn đang bật trong phòng tối',
        },
        sampleSentenceZh: '离开的时候别忘了关电脑。',
        sampleSentencePinyin: 'Líkāi de shíhou bié wàngle guān diànnǎo.',
        sampleSentenceVi: 'Lúc rời đi đừng quên tắt máy tính nhé.',
      },
      {
        num: 29,
        givenWord: '搬',
        givenWordPinyin: 'bān',
        givenWordVi: 'chuyển, bê, khuân',
        crop: {
          page: 28,
          x: 19.7,
          y: 58.1,
          w: 18.4,
          h: 10.6,
          alt: 'Hai người đàn ông đang cùng nhau khiêng một thùng các-tông lớn',
        },
        sampleSentenceZh: '他们正在一起搬箱子。',
        sampleSentencePinyin: 'Tāmen zhèngzài yìqǐ bān xiāngzi.',
        sampleSentenceVi: 'Họ đang cùng nhau khuân thùng đồ.',
      },
      {
        num: 30,
        givenWord: '打扫',
        givenWordPinyin: 'dǎsǎo',
        givenWordVi: 'dọn dẹp, quét dọn',
        crop: {
          page: 28,
          x: 19.7,
          y: 73.6,
          w: 18.4,
          h: 10.6,
          alt: 'Cả gia đình đang cùng nhau dọn dẹp phòng ốc',
        },
        sampleSentenceZh: '他们正在打扫房间。',
        sampleSentencePinyin: 'Tāmen zhèngzài dǎsǎo fángjiān.',
        sampleSentenceVi: 'Họ đang dọn dẹp phòng.',
      },
    ],
  },
};
