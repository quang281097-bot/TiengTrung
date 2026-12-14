import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L4_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 4,
  imageFolder: 'hsk3-wb-lesson4',
  titleZh: '这家宾馆跟别的都不一样',
  titlePinyin: 'Zhè jiā bīnguǎn gēn biéde dōu bù yíyàng',
  titleEn: 'This hotel is unlike any other',
  titleVi: 'Khách sạn này khác hẳn những khách sạn khác',
  pageRange: '029–037',
  audioSrc: '/audio/hsk3-wb/lesson-04.mp3',
  audioTitleVi: 'Bài nghe học luyện HSK 3 — Bài 4 (Câu 1–10)',

  similarPair: {
    charA: '已',
    charAPinyin: 'yǐ',
    charB: '己',
    charBPinyin: 'jǐ',
    diffHintVi:
      'Chữ 已 (yǐ — đã) có nét sổ cong móc nhô lên một nửa so với nét ngang giữa; chữ 己 (jǐ — bản thân) có miệng mở hoàn toàn, nét sổ cong móc không chạm nét ngang trên.',
    wordsA: ['已', '已经'],
    sentenceA: '飞机票我已经买好了。',
    sentenceAVi: 'Vé máy bay tôi đã mua xong rồi.',
    wordsB: ['己', '自己'],
    sentenceB: '我自己去旅游。',
    sentenceBVi: 'Tôi tự mình đi du lịch.',
  },

  polyphonic: {
    char: '还',
    readings: [
      {
        wordZh: '还有',
        pinyin: 'hái yǒu',
        meaningVi: 'còn có (vẫn còn)',
        sentenceZh: '除了这个行李箱以外，还有别的东西吗？',
        sentenceVi: 'Ngoài chiếc vali này ra, còn có đồ gì khác không?',
      },
      {
        wordZh: '还书',
        pinyin: 'huán shū',
        meaningVi: 'trả sách',
        sentenceZh: '我下午去学校还书。',
        sentenceVi: 'Buổi chiều tôi đến trường trả sách.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '旅游度假',
      themeEn: 'Travel and Vacation',
      themeVi: 'Du lịch nghỉ dưỡng',
      words: ['假期', '旅游', '海', '草原', '骑', '马', '羊', '牛', '草', '地', '月亮'],
    },
    {
      themeZh: '出行体验',
      themeEn: 'Travel Experience',
      themeVi: 'Trải nghiệm di chuyển',
      words: ['起飞', '晚点', '司机', '机场', '接', '送', '宾馆', '主意', '干净', '满意', '安全', '特别', '一样', '久'],
    },
  ],

  wordBankDetails: [
    {
      zh: '草',
      pinyin: 'cǎo',
      pos: 'n.',
      meaningVi: 'cỏ',
      collocationZh: '小草',
      exampleZh: '这里有很多绿色的小草。',
      dialogueA: '你觉得草原怎么样？',
      dialogueB: '绿色的草，红色的花，太漂亮了！',
    },
    {
      zh: '地',
      pinyin: 'dì',
      pos: 'n.',
      meaningVi: 'mặt đất; sàn nhà',
      collocationZh: '地上',
      exampleZh: '咱们坐在地上吧。',
      dialogueA: '地上有一个手机，是你的吗？',
      dialogueB: '是我的，谢谢。',
    },
    {
      zh: '安全',
      pinyin: 'ānquán',
      pos: 'adj.',
      meaningVi: 'an toàn',
      collocationZh: '特别安全',
      exampleZh: '这个小区特别安全。',
      dialogueA: '我想走路回家。',
      dialogueB: '晚上一个人不太安全，还是我送你吧。',
    },
  ],

  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 31, x: 133, y: 288, w: 127, h: 72, alt: 'Hình A: Cưỡi ngựa trên thảo nguyên' },
        captionVi: 'Cưỡi ngựa trên thảo nguyên',
      },
      {
        key: 'B',
        crop: { page: 31, x: 371, y: 288, w: 125, h: 72, alt: 'Hình B: Phòng khách sạn hướng biển' },
        captionVi: 'Phòng khách sạn nhìn ra biển',
      },
      {
        key: 'C',
        crop: { page: 31, x: 133, y: 386, w: 127, h: 72, alt: 'Hình C: Xem bảng thông tin chuyến bay ở sân bay' },
        captionVi: 'Xem bảng giờ bay tại sân bay',
      },
      {
        key: 'D',
        crop: { page: 31, x: 390, y: 386, w: 90, h: 72, alt: 'Hình D: Nghe điện thoại (Ví dụ)' },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '飞机要晚点两个小时才能起飞。',
            pinyin: 'Fēijī yào wǎndiǎn liǎng gè xiǎoshí cái néng qǐfēi.',
            vi: 'Máy bay phải trễ hai tiếng mới có thể cất cánh.',
          },
          {
            speaker: '男',
            zh: '那我们就再等一会儿，先找个饭馆吃晚饭吧。',
            pinyin: 'Nà wǒmen jiù zài děng yíhuìr, xiān zhǎo gè fànguǎn chī wǎnfàn ba.',
            vi: 'Vậy chúng ta đợi thêm một lát, tìm quán ăn tối trước đi.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '这家宾馆真不错，离海很近，房间也很漂亮。',
            pinyin: 'Zhè jiā bīnguǎn zhēn búcuò, lí hǎi hěn jìn, fángjiān yě hěn piàoliang.',
            vi: 'Khách sạn này thật tuyệt, rất gần biển, phòng cũng rất đẹp.',
          },
          {
            speaker: '女',
            zh: '是啊，房间跟我想的一样漂亮，又大又干净。',
            pinyin: 'Shì a, fángjiān gēn wǒ xiǎng de yíyàng piàoliang, yòu dà yòu gānjìng.',
            vi: 'Đúng vậy, phòng đẹp hệt như tôi nghĩ, vừa rộng vừa sạch.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '假期你去哪儿了？',
            pinyin: 'Jiàqī nǐ qù nǎr le?',
            vi: 'Kỳ nghỉ bạn đã đi đâu thế?',
          },
          {
            speaker: '男',
            zh: '我跟朋友一起去草原了，我第一次骑马，还看到了很多牛和羊，特别有意思。',
            pinyin: 'Wǒ gēn péngyou yìqǐ qù cǎoyuán le, wǒ dì-yī cì qímǎ, hái kàndào le hěn duō niú hé yáng, tèbié yǒu yìsi.',
            vi: 'Tôi đi thảo nguyên cùng bạn, lần đầu tiên cưỡi ngựa, còn thấy rất nhiều trâu bò và cừu, thú vị lắm.',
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
            zh: '你假期去上海玩得怎么样？',
            pinyin: 'Nǐ jiàqī qù Shànghǎi wán de zěnmeyàng?',
            vi: 'Kỳ nghỉ bạn đi Thượng Hải chơi thế nào?',
          },
          {
            speaker: '女',
            zh: '特别好。除了我以外，别的人都是第一次去上海。',
            pinyin: 'Tèbié hǎo. Chúle wǒ yǐwài, biéde rén dōu shì dì-yī cì qù Shànghǎi.',
            vi: 'Vui lắm. Ngoài tôi ra, những người khác đều là lần đầu tiên đến Thượng Hải.',
          },
        ],
        questionZh: '别的人都是第几次去上海？',
        questionPinyin: 'Biéde rén dōu shì dì-jǐ cì qù Shànghǎi?',
        questionVi: 'Những người khác đều là lần thứ mấy đến Thượng Hải?',
        options: [
          { key: 'A', zh: '第一次', pinyin: 'dì-yī cì', vi: 'Lần thứ nhất' },
          { key: 'B', zh: '第二次', pinyin: 'dì-èr cì', vi: 'Lần thứ hai' },
          { key: 'C', zh: '第三次', pinyin: 'dì-sān cì', vi: 'Lần thứ ba' },
        ],
        correctKey: 'A',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '喂，飞机三点就应该起飞了，现在都四点了，你为什么还在机场？',
            pinyin: 'Wéi, fēijī sān diǎn jiù yīnggāi qǐfēi le, xiànzài dōu sì diǎn le, nǐ wèishénme hái zài jīchǎng?',
            vi: 'Alo, đáng lẽ 3 giờ máy bay đã cất cánh rồi, giờ đã 4 giờ rồi, sao anh vẫn còn ở sân bay?',
          },
          {
            speaker: '男',
            zh: '晚点了，五点一刻才能起飞。',
            pinyin: 'Wǎndiǎn le, wǔ diǎn yí kè cái néng qǐfēi.',
            vi: 'Bị trễ chuyến rồi, 5 giờ 15 mới cất cánh được.',
          },
        ],
        questionZh: '飞机什么时候能起飞？',
        questionPinyin: 'Fēijī shénme shíhou néng qǐfēi?',
        questionVi: 'Khi nào máy bay có thể cất cánh?',
        options: [
          { key: 'A', zh: '三点', pinyin: 'sān diǎn', vi: '3 giờ' },
          { key: 'B', zh: '四点', pinyin: 'sì diǎn', vi: '4 giờ' },
          { key: 'C', zh: '五点一刻', pinyin: 'wǔ diǎn yí kè', vi: '5 giờ 15' },
        ],
        correctKey: 'C',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '昨天晚上睡得怎么样？',
            pinyin: 'Zuótiān wǎnshang shuì de zěnmeyàng?',
            vi: 'Tối qua bạn ngủ có ngon không?',
          },
          {
            speaker: '女',
            zh: '非常好，房间很大，地上特别干净，床也很舒服。',
            pinyin: 'Fēicháng hǎo, fángjiān hěn dà, dìshang tèbié gānjìng, chuáng yě hěn shūfu.',
            vi: 'Rất ngon, phòng rất rộng, sàn nhà cực kỳ sạch sẽ, giường cũng rất êm.',
          },
          {
            speaker: '男',
            zh: '那你对这家宾馆满意吗？',
            pinyin: 'Nà nǐ duì zhè jiā bīnguǎn mǎnyì ma?',
            vi: 'Vậy bạn có hài lòng với khách sạn này không?',
          },
          {
            speaker: '女',
            zh: '很满意，下次我还想住在这里。',
            pinyin: 'Hěn mǎnyì, xià cì wǒ hái xiǎng zhù zài zhèlǐ.',
            vi: 'Rất hài lòng, lần sau tôi vẫn muốn ở đây.',
          },
        ],
        questionZh: '女的觉得那家宾馆怎么样？',
        questionPinyin: 'Nǚ de juéde nà jiā bīnguǎn zěnmeyàng?',
        questionVi: 'Người nữ thấy khách sạn đó như thế nào?',
        options: [
          { key: 'A', zh: '床很舒服', pinyin: 'chuáng hěn shūfu', vi: 'Giường rất thoải mái' },
          { key: 'B', zh: '房间不大', pinyin: 'fángjiān bú dà', vi: 'Phòng không rộng' },
          { key: 'C', zh: '不太干净', pinyin: 'bú tài gānjìng', vi: 'Không được sạch lắm' },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '这个假期，我想跟朋友一起去草原骑马、看月亮。',
            pinyin: 'Zhège jiàqī, wǒ xiǎng gēn péngyou yìqǐ qù cǎoyuán qímǎ, kàn yuèliang.',
            vi: 'Kỳ nghỉ này, tôi muốn cùng bạn đi thảo nguyên cưỡi ngựa, ngắm trăng.',
          },
        ],
        questionZh: '说话人假期要做什么？',
        questionPinyin: 'Shuōhuàrén jiàqī yào zuò shénme?',
        questionVi: 'Người nói định làm gì vào kỳ nghỉ?',
        options: [
          { key: 'A', zh: '吃羊肉', pinyin: 'chī yángròu', vi: 'Ăn thịt cừu' },
          { key: 'B', zh: '去海边', pinyin: 'qù hǎibiān', vi: 'Đi biển' },
          { key: 'C', zh: '看月亮', pinyin: 'kàn yuèliang', vi: 'Ngắm trăng' },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            zh: '我们的车路上坏了，到机场的时候，飞机已经起飞了。',
            pinyin: 'Wǒmen de chē lùshang huài le, dào jīchǎng de shíhou, fēijī yǐjīng qǐfēi le.',
            vi: 'Xe của chúng tôi bị hỏng giữa đường, lúc tới sân bay thì máy bay đã cất cánh rồi.',
          },
        ],
        questionZh: '他们为什么没坐上飞机？',
        questionPinyin: 'Tāmen wèishénme méi zuòshang fēijī?',
        questionVi: 'Tại sao họ không lên được máy bay?',
        options: [
          { key: 'A', zh: '车坏了', pinyin: 'chē huài le', vi: 'Xe bị hỏng' },
          { key: 'B', zh: '走错路了', pinyin: 'zǒucuò lù le', vi: 'Đi nhầm đường' },
          { key: 'C', zh: '飞机晚点了', pinyin: 'fēijī wǎndiǎn le', vi: 'Máy bay bị trễ' },
        ],
        correctKey: 'A',
      },
      {
        num: 9,
        lines: [
          {
            zh: '昨天，小丽和朋友一起去海边玩了。天气特别好，风不大，海的颜色也很漂亮。小丽特别高兴，她是在草原上长大的，昨天第一次看见大海。回到宾馆，她想给妈妈看看大海的照片，但是发现相机不见了。',
            pinyin: 'Zuótiān, Xiǎolì hé péngyou yìqǐ qù hǎibiān wán le. Tiānqì tèbié hǎo, fēng bú dà, hǎi de yánsè yě hěn piàoliang. Xiǎolì tèbié gāoxìng, tā shì zài cǎoyuán shang zhǎngdà de, zuótiān dì-yī cì kànjiàn dàhǎi. Huídào bīnguǎn, tā xiǎng gěi māma kànkan dàhǎi de zhàopiàn, dànshì fāxiàn xiàngjī bújiàn le.',
            vi: 'Hôm qua Tiểu Lệ đi biển chơi cùng bạn. Thời tiết cực kỳ đẹp, gió không lớn, màu nước biển cũng rất đẹp. Tiểu Lệ vô cùng vui mừng, cô ấy lớn lên ở thảo nguyên, hôm qua là lần đầu tiên nhìn thấy biển. Về tới khách sạn, cô ấy muốn cho mẹ xem ảnh biển nhưng phát hiện máy ảnh đã biến mất.',
          },
        ],
        questionZh: '小丽为什么特别高兴？',
        questionPinyin: 'Xiǎolì wèishénme tèbié gāoxìng?',
        questionVi: 'Tại sao Tiểu Lệ đặc biệt vui mừng?',
        options: [
          { key: 'A', zh: '看见草原了', pinyin: 'kànjiàn cǎoyuán le', vi: 'Nhìn thấy thảo nguyên' },
          { key: 'B', zh: '看见大海了', pinyin: 'kànjiàn dàhǎi le', vi: 'Nhìn thấy biển cả' },
          { key: 'C', zh: '拍了很多照片', pinyin: 'pāi le hěn duō zhàopiàn', vi: 'Chụp được rất nhiều ảnh' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        lines: [
          {
            zh: '昨天，小丽和朋友一起去海边玩了。天气特别好，风不大，海的颜色也很漂亮。小丽特别高兴，她是在草原上长大的，昨天第一次看见大海。回到宾馆，她想给妈妈看看大海的照片，但是发现相机不见了。',
            pinyin: 'Zuótiān, Xiǎolì hé péngyou yìqǐ qù hǎibiān wán le. Tiānqì tèbié hǎo, fēng bú dà, hǎi de yánsè yě hěn piàoliang. Xiǎolì tèbié gāoxìng, tā shì zài cǎoyuán shang zhǎngdà de, zuótiān dì-yī cì kànjiàn dàhǎi. Huídào bīnguǎn, tā xiǎng gěi māma kànkan dàhǎi de zhàopiàn, dànshì fāxiàn xiàngjī bújiàn le.',
            vi: 'Hôm qua Tiểu Lệ đi biển chơi cùng bạn. Thời tiết cực kỳ đẹp, gió không lớn, màu nước biển cũng rất đẹp. Tiểu Lệ vô cùng vui mừng, cô ấy lớn lên ở thảo nguyên, hôm qua là lần đầu tiên nhìn thấy biển. Về tới khách sạn, cô ấy muốn cho mẹ xem ảnh biển nhưng phát hiện máy ảnh đã biến mất.',
          },
        ],
        questionZh: '回到宾馆后，小丽发现什么了？',
        questionPinyin: 'Huídào bīnguǎn hòu, Xiǎolì fāxiàn shénme le?',
        questionVi: 'Sau khi về khách sạn, Tiểu Lệ phát hiện điều gì?',
        options: [
          { key: 'A', zh: '相机坏了', pinyin: 'xiàngjī huài le', vi: 'Máy ảnh bị hỏng' },
          { key: 'B', zh: '照片不好看', pinyin: 'zhàopiàn bù hǎokàn', vi: 'Ảnh không đẹp' },
          { key: 'C', zh: '相机不见了', pinyin: 'xiàngjī bújiàn le', vi: 'Máy ảnh bị mất rồi' },
        ],
        correctKey: 'C',
      },
    ],
  },

  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '我还在选宾馆呢，你先休息吧。',
        pinyin: 'Wǒ hái zài xuǎn bīnguǎn ne, nǐ xiān xiūxi ba.',
        vi: 'Tôi vẫn đang chọn khách sạn đây, bạn nghỉ trước đi.',
      },
      {
        key: 'B',
        zh: '您好，不好意思，让您久等了。',
        pinyin: 'Nín hǎo, bù hǎoyìsi, ràng nín jiǔděng le.',
        vi: 'Xin chào, ngại quá, để anh đợi lâu rồi.',
      },
      {
        key: 'C',
        zh: '别着急，过几个月，你就什么都会了。',
        pinyin: 'Bié zháojí, guò jǐ gè yuè, nǐ jiù shénme dōu huì le.',
        vi: 'Đừng lo lắng, qua vài tháng nữa bạn sẽ biết nói hết thôi.',
      },
      {
        key: 'D',
        zh: '我也特别喜欢这里，下次假期我还要来。',
        pinyin: 'Wǒ yě tèbié xǐhuan zhèlǐ, xià cì jiàqī wǒ hái yào lái.',
        vi: 'Tôi cũng đặc biệt thích nơi này, kỳ nghỉ lần sau tôi vẫn muốn đến.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển sang tàu điện ngầm.',
      },
      {
        key: 'F',
        zh: '我没带出来，一直在宾馆的房间里。',
        pinyin: 'Wǒ méi dài chūlái, yìzhí zài bīnguǎn de fángjiān lǐ.',
        vi: 'Tôi không mang ra ngoài, nó vẫn luôn để trong phòng khách sạn.',
      },
    ],
    part1: [
      {
        num: 11,
        zh: '你的相机在哪儿？',
        pinyin: 'Nǐ de xiàngjī zài nǎr?',
        vi: 'Máy ảnh của bạn ở đâu?',
        correctKey: 'F',
      },
      {
        num: 12,
        zh: '你为什么还不睡觉？',
        pinyin: 'Nǐ wèishénme hái bú shuìjiào?',
        vi: 'Sao bạn vẫn chưa đi ngủ?',
        correctKey: 'A',
      },
      {
        num: 13,
        zh: '欢迎您来北京，我是您的司机小王。',
        pinyin: 'Huānyíng nín lái Běijīng, wǒ shì nín de sījī Xiǎo Wáng.',
        vi: 'Chào mừng ngài đến Bắc Kinh, tôi là tài xế Tiểu Vương của ngài.',
        correctKey: 'B',
      },
      {
        num: 14,
        zh: '这里真是太好玩儿了。',
        pinyin: 'Zhèlǐ zhēn shì tài hǎowánr le.',
        vi: 'Nơi này thật sự quá vui.',
        correctKey: 'D',
      },
      {
        num: 15,
        zh: '除了“谢谢”以外，别的我一点儿都不会说。',
        pinyin: 'Chúle "xièxie" yǐwài, biéde wǒ yìdiǎnr dōu bú huì shuō.',
        vi: 'Ngoài từ "cảm ơn" ra, những từ khác tôi không biết nói chút nào.',
        correctKey: 'C',
      },
    ],
    part2WordBank: [
      { key: 'A', zh: '别的', pinyin: 'biéde', vi: 'khác' },
      { key: 'B', zh: '一样', pinyin: 'yíyàng', vi: 'giống nhau' },
      { key: 'C', zh: '一直', pinyin: 'yìzhí', vi: 'luôn luôn / suốt' },
      { key: 'D', zh: '一定', pinyin: 'yídìng', vi: 'nhất định' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày' },
      { key: 'F', zh: '特别', pinyin: 'tèbié', vi: 'đặc biệt' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '小丽想去草原看月亮、吃羊肉，但是（ ）没有时间去。',
            pinyin: 'Xiǎolì xiǎng qù cǎoyuán kàn yuèliang, chī yángròu, dànshì ( ) méiyǒu shíjiān qù.',
            vi: 'Tiểu Lệ muốn đi thảo nguyên ngắm trăng, ăn thịt cừu, nhưng (luôn) không có thời gian đi.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 17,
        lines: [
          {
            zh: '我和姐姐都喜欢大海，但是妹妹跟我们不（ ），她喜欢草原。',
            pinyin: 'Wǒ hé jiějie dōu xǐhuan dàhǎi, dànshì mèimei gēn wǒmen bù ( ), tā xǐhuan cǎoyuán.',
            vi: 'Tôi và chị gái đều thích biển, nhưng em gái không (giống) chúng tôi, em ấy thích thảo nguyên.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            zh: '我今天不舒服，不想吃这个，还有（ ）吗？',
            pinyin: 'Wǒ jīntiān bù shūfu, bù xiǎng chī zhège, hái yǒu ( ) ma?',
            vi: 'Hôm nay tôi không khỏe, không muốn ăn món này, còn món (khác) không?',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你要一个人开车去旅游吗？',
            pinyin: 'Nǐ yào yígè rén kāichē qù lǚyóu ma?',
            vi: 'Bạn định tự lái xe đi du lịch một mình à?',
          },
          {
            speaker: 'B',
            zh: '对，我一个人去，这次（ ）没问题。',
            pinyin: 'Duì, wǒ yígè rén qù, zhè cì ( ) méi wèntí.',
            vi: 'Đúng vậy, tôi đi một mình, lần này (nhất định) không sao đâu.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '昨天住的那家宾馆很（ ），服务也很好，你觉得呢？',
            pinyin: 'Zuótiān zhù de nà jiā bīnguǎn hěn ( ), fúwù yě hěn hǎo, nǐ juéde ne?',
            vi: 'Khách sạn hôm qua ở rất (đặc biệt), phục vụ cũng rất tốt, bạn thấy sao?',
          },
          {
            speaker: 'B',
            zh: '我也觉得不错，房间又大又舒服。',
            pinyin: 'Wǒ yě juéde búcuò, fángjiān yòu dà yòu shūfu.',
            vi: 'Tôi cũng thấy rất ổn, phòng vừa rộng vừa thoải mái.',
          },
        ],
        correctKey: 'F',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh: '小王要去国外旅游，但是飞机晚点了，他在机场等了六个小时，飞机才起飞。',
        passagePinyin: 'Xiǎo Wáng yào qù guówài lǚyóu, dànshì fēijī wǎndiǎn le, tā zài jīchǎng děng le liù gè xiǎoshí, fēijī cái qǐfēi.',
        passageVi: 'Tiểu Vương định đi du lịch nước ngoài, nhưng máy bay bị trễ, anh ấy đợi ở sân bay 6 tiếng đồng hồ thì máy bay mới cất cánh.',
        questionZh: '关于小王，可以知道什么？',
        questionPinyin: 'Guānyú Xiǎo Wáng, kěyǐ zhīdào shénme?',
        questionVi: 'Về Tiểu Vương, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '要回中国', pinyin: 'yào huí Zhōngguó', vi: 'Sắp về Trung Quốc' },
          { key: 'B', zh: '坐了六小时飞机', pinyin: 'zuò le liù xiǎoshí fēijī', vi: 'Ngồi máy bay 6 tiếng' },
          { key: 'C', zh: '在机场等了六小时', pinyin: 'zài jīchǎng děng le liù xiǎoshí', vi: 'Đợi ở sân bay 6 tiếng' },
        ],
        correctKey: 'C',
      },
      {
        num: 22,
        passageZh: '这个假期我们去中国旅游了，除了北京以外，还去了上海和西安。',
        passagePinyin: 'Zhège jiàqī wǒmen qù Zhōngguó lǚyóu le, chúle Běijīng yǐwài, hái qù le Shànghǎi hé Xī’ān.',
        passageVi: 'Kỳ nghỉ này chúng tôi đi du lịch Trung Quốc, ngoài Bắc Kinh ra còn đi Thượng Hải và Tây An.',
        questionZh: '他们假期：',
        questionPinyin: 'Tāmen jiàqī:',
        questionVi: 'Trong kỳ nghỉ họ đã:',
        options: [
          { key: 'A', zh: '去了上海', pinyin: 'qù le Shànghǎi', vi: 'Đi Thượng Hải' },
          { key: 'B', zh: '只去了北京', pinyin: 'zhǐ qù le Běijīng', vi: 'Chỉ đi Bắc Kinh' },
          { key: 'C', zh: '哪儿都没去', pinyin: 'nǎr dōu méi qù', vi: 'Chẳng đi đâu cả' },
        ],
        correctKey: 'A',
      },
      {
        num: 23,
        passageZh:
          '我们一家人一起旅游的时候，最大的问题就是选宾馆。我觉得住的宾馆一定要去哪儿都方便。我妻子希望房间和床都大一些，休息的时候舒服点儿。儿子和女儿说：“最重要的是宾馆的早饭要好吃。”怎么才能选到大家都满意的宾馆呢？',
        passagePinyin:
          'Wǒmen yìjiārén yìqǐ lǚyóu de shíhou, zuì dà de wèntí jiùshì xuǎn bīnguǎn. Wǒ juéde zhù de bīnguǎn yídìng yào qù nǎr dōu fāngbiàn. Wǒ qīzi xīwàng fángjiān hé chuáng dōu dà yìxiē, xiūxi de shíhou shūfu diǎnr. Érzi hé nǚ’ér shuō: "Zuì zhòngyào de shì bīnguǎn de zǎofàn yào hǎochī." Zěnme cái néng xuǎndào dàjiā dōu mǎnyì de bīnguǎn ne?',
        passageVi:
          'Khi cả nhà chúng tôi đi du lịch cùng nhau, vấn đề lớn nhất là chọn khách sạn. Tôi thấy khách sạn ở nhất định phải đi đâu cũng tiện. Vợ tôi hy vọng phòng và giường đều rộng hơn một chút, lúc nghỉ ngơi thoải mái hơn. Con trai và con gái nói: "Quan trọng nhất là bữa sáng của khách sạn phải ngon." Làm sao mới chọn được khách sạn ai cũng hài lòng đây?',
        questionZh: '谁希望选一个房间大的宾馆？',
        questionPinyin: 'Shéi xīwàng xuǎn yígè fángjiān dà de bīnguǎn?',
        questionVi: 'Ai hy vọng chọn một khách sạn có phòng rộng?',
        options: [
          { key: 'A', zh: '妻子', pinyin: 'qīzi', vi: 'Người vợ' },
          { key: 'B', zh: '女儿', pinyin: 'nǚ’ér', vi: 'Con gái' },
          { key: 'C', zh: '儿子', pinyin: 'érzi', vi: 'Con trai' },
        ],
        correctKey: 'A',
      },
      {
        num: 24,
        passageZh:
          '我们一家人一起旅游的时候，最大的问题就是选宾馆。我觉得住的宾馆一定要去哪儿都方便。我妻子希望房间和床都大一些，休息的时候舒服点儿。儿子和女儿说：“最重要的是宾馆的早饭要好吃。”怎么才能选到大家都满意的宾馆呢？',
        passagePinyin:
          'Wǒmen yìjiārén yìqǐ lǚyóu de shíhou, zuì dà de wèntí jiùshì xuǎn bīnguǎn. Wǒ juéde zhù de bīnguǎn yídìng yào qù nǎr dōu fāngbiàn. Wǒ qīzi xīwàng fángjiān hé chuáng dōu dà yìxiē, xiūxi de shíhou shūfu diǎnr. Érzi hé nǚ’ér shuō: "Zuì zhòngyào de shì bīnguǎn de zǎofàn yào hǎochī." Zěnme cái néng xuǎndào dàjiā dōu mǎnyì de bīnguǎn ne?',
        passageVi:
          'Khi cả nhà chúng tôi đi du lịch cùng nhau, vấn đề lớn nhất là chọn khách sạn. Tôi thấy khách sạn ở nhất định phải đi đâu cũng tiện. Vợ tôi hy vọng phòng và giường đều rộng hơn một chút, lúc nghỉ ngơi thoải mái hơn. Con trai và con gái nói: "Quan trọng nhất là bữa sáng của khách sạn phải ngon." Làm sao mới chọn được khách sạn ai cũng hài lòng đây?',
        questionZh: '儿子和女儿觉得宾馆最重要的是什么？',
        questionPinyin: 'Érzi hé nǚ’ér juéde bīnguǎn zuì zhòngyào de shì shénme?',
        questionVi: 'Con trai và con gái thấy điều quan trọng nhất ở khách sạn là gì?',
        options: [
          { key: 'A', zh: '舒服的床', pinyin: 'shūfu de chuáng', vi: 'Giường êm ái' },
          { key: 'B', zh: '大的房间', pinyin: 'dà de fángjiān', vi: 'Phòng rộng' },
          { key: 'C', zh: '好吃的早饭', pinyin: 'hǎochī de zǎofàn', vi: 'Bữa sáng ngon' },
        ],
        correctKey: 'C',
      },
    ],
  },

  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '今天的天气太热了，咱们下午去',
        afterBlankZh: '边玩吧。',
        targetPinyin: 'hǎi',
        fullPinyin: 'Jīntiān de tiānqì tài rè le, zánmen xiàwǔ qù hǎibiān wán ba.',
        meaningVi: 'Thời tiết hôm nay nóng quá, chiều nay chúng mình ra biển chơi đi.',
        answerChar: '海',
      },
      {
        num: 26,
        beforeBlankZh: '这个假期我一',
        afterBlankZh: '要去草原骑马。',
        targetPinyin: 'dìng',
        fullPinyin: 'Zhège jiàqī wǒ yídìng yào qù cǎoyuán qímǎ.',
        meaningVi: 'Kỳ nghỉ này tôi nhất định phải đi thảo nguyên cưỡi ngựa.',
        answerChar: '定',
      },
      {
        num: 27,
        beforeBlankZh: '昨天住的那家宾馆很特',
        afterBlankZh: '，服务也很好。',
        targetPinyin: 'bié',
        fullPinyin: 'Zuótiān zhù de nà jiā bīnguǎn hěn tèbié, fúwù yě hěn hǎo.',
        meaningVi: 'Khách sạn hôm qua ở rất đặc biệt, dịch vụ cũng rất tốt.',
        answerChar: '别',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '特别',
        givenWordPinyin: 'tèbié',
        givenWordVi: 'đặc biệt, vô cùng',
        crop: { page: 37, x: 98, y: 356, w: 112, h: 90, alt: 'Câu 28: Cả nhà thả diều trên bãi cỏ' },
        sampleSentenceZh: '他们一家人玩得特别开心。',
        sampleSentencePinyin: 'Tāmen yìjiārén wán de tèbié kāixīn.',
        sampleSentenceVi: 'Cả gia đình họ chơi vô cùng vui vẻ.',
      },
      {
        num: 29,
        givenWord: '一直',
        givenWordPinyin: 'yìzhí',
        givenWordVi: 'luôn luôn, suốt',
        crop: { page: 37, x: 98, y: 488, w: 112, h: 89, alt: 'Câu 29: Hành khách ngủ bên cửa sổ máy bay' },
        sampleSentenceZh: '他在飞机上一直睡觉。',
        sampleSentencePinyin: 'Tā zài fēijī shang yìzhí shuìjiào.',
        sampleSentenceVi: 'Anh ấy ngủ suốt trên máy bay.',
      },
      {
        num: 30,
        givenWord: '先',
        givenWordPinyin: 'xiān',
        givenWordVi: 'trước tiên',
        crop: { page: 37, x: 98, y: 620, w: 112, h: 89, alt: 'Câu 30: Hai cô gái xem bản đồ trên phố' },
        sampleSentenceZh: '她们先看地图，然后去旅游。',
        sampleSentencePinyin: 'Tāmen xiān kàn dìtú, ránhòu qù lǚyóu.',
        sampleSentenceVi: 'Họ xem bản đồ trước, rồi mới đi du lịch.',
      },
    ],
  },
};
