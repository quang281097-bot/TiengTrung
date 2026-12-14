import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L6_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 6,
  imageFolder: 'hsk3-wb-lesson6',
  titleZh: '高铁上还可以点外卖',
  titlePinyin: 'Gāotiě shang hái kěyǐ diǎn wàimài',
  titleEn: 'You can even order takeout on a high-speed train',
  titleVi: 'Trên tàu cao tốc còn có thể gọi đồ ăn ngoài',
  pageRange: '047–056',
  audioSrc: '/audio/hsk3-wb/lesson-06.mp3',
  audioTitleVi: 'Bài nghe học luyện HSK 3 — Bài 6 (Câu 1–10)',

  similarPair: {
    charA: '心',
    charAPinyin: 'xīn',
    charB: '必',
    charBPinyin: 'bì',
    diffHintVi:
      'Chữ 心 (xīn — trái tim, lòng) gồm nét nằm móc và 3 chấm; chữ 必 (bì — nhất định, phải) có thêm một nét phẩy dài 丿 xiên chéo xuyên qua chính giữa chữ 心.',
    wordsA: ['心', '小心'],
    sentenceA: '小心，前面有车！',
    sentenceAVi: 'Cẩn thận, phía trước có xe!',
    wordsB: ['必', '必须'],
    sentenceB: '这个工作今天必须做完。',
    sentenceBVi: 'Công việc này hôm nay bắt buộc phải làm xong.',
  },

  polyphonic: {
    char: '过',
    readings: [
      {
        wordZh: '去过',
        pinyin: 'qùguo',
        meaningVi: 'đã từng đi (trợ từ động thái, thanh nhẹ)',
        sentenceZh: '如果你去过北京，咱们就去西安。',
        sentenceVi: 'Nếu bạn đã từng đi Bắc Kinh rồi thì chúng mình đi Tây An nhé.',
      },
      {
        wordZh: '难过',
        pinyin: 'nánguò',
        meaningVi: 'buồn bã, khó chịu',
        sentenceZh: '听完后，我觉得越来越难过。',
        sentenceVi: 'Nghe xong, tôi cảm thấy càng ngày càng buồn.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '交通出行',
      themeEn: 'Transportation',
      themeVi: 'Giao thông đi lại',
      words: [
        '飞机',
        '高铁',
        '火车',
        '地铁',
        '汽车',
        '出租车',
        '公交车',
        '自行车',
        '走路',
        '车站',
        '机场',
        '机票',
        '起飞',
        '晚点',
        '检票',
        '路上',
        '路',
        '路口',
        '红绿灯',
        '等',
        '刷',
      ],
    },
    {
      themeZh: '方位方向',
      themeEn: 'Directions',
      themeVi: 'Phương hướng vị trí',
      words: ['东', '南', '西', '北', '前', '后', '左', '右', '上', '下', '里', '外'],
    },
  ],

  wordBankDetails: [
    {
      zh: '汽车',
      pinyin: 'qìchē',
      pos: 'n.',
      meaningVi: 'ô tô, xe hơi',
      collocationZh: '一辆汽车',
      exampleZh: '他开的是一辆黑色的汽车。',
      dialogueA: '听说你们家买了新汽车？',
      dialogueB: '是的，买了汽车后出门方便多了。',
    },
    {
      zh: '东',
      pinyin: 'dōng',
      pos: 'n.',
      meaningVi: 'phía đông',
      collocationZh: '东边',
      exampleZh: '银行在东边。',
      dialogueA: '请问，医院在哪儿？',
      dialogueB: '从这儿一直往东走，你就能看到。',
    },
    {
      zh: '南',
      pinyin: 'nán',
      pos: 'n.',
      meaningVi: 'phía nam',
      collocationZh: '南边',
      exampleZh: '书店在银行南边。',
      dialogueA: '请问，太阳花园怎么走？',
      dialogueB: '往前走，地铁站南边就是太阳花园。',
    },
    {
      zh: '西',
      pinyin: 'xī',
      pos: 'n.',
      meaningVi: 'phía tây',
      collocationZh: '西边',
      exampleZh: '高铁站在路西边。',
      dialogueA: '请问，398路公交车站在哪儿？',
      dialogueB: '往前走，到了路口再往西走。',
    },
    {
      zh: '北',
      pinyin: 'běi',
      pos: 'n.',
      meaningVi: 'phía bắc',
      collocationZh: '北边',
      exampleZh: '北边的那个楼里有一家不错的咖啡馆。',
      dialogueA: '您坐错了。您下一站下车，到路的北边坐车。',
      dialogueB: '好的，谢谢您。',
    },
  ],

  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 50, x: 150, y: 294, w: 125, h: 71, alt: 'Hình A: Nhóm người đứng đợi thang máy' },
        captionVi: 'Đứng đợi thang máy',
      },
      {
        key: 'B',
        crop: { page: 50, x: 386, y: 294, w: 125, h: 71, alt: 'Hình B: Chiếc tai nghe chụp tai màu đen' },
        captionVi: 'Tai nghe chụp tai',
      },
      {
        key: 'C',
        crop: { page: 50, x: 150, y: 391, w: 125, h: 71, alt: 'Hình C: Xem phim trên tivi ở nhà' },
        captionVi: 'Xem phim ở nhà',
      },
      {
        key: 'D',
        crop: { page: 50, x: 416, y: 391, w: 72, h: 71, alt: 'Hình D: Nghe điện thoại (Ví dụ)' },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '别等电梯了，咱们走上去吧。',
            pinyin: 'Bié děng diàntī le, zánmen zǒu shàngqù ba.',
            vi: 'Đừng đợi thang máy nữa, chúng mình đi bộ lên đi.',
          },
          {
            speaker: '男',
            zh: '还是坐电梯吧，走上去太累了。',
            pinyin: 'Háishi zuò diàntī ba, zǒu shàngqù tài lèi le.',
            vi: 'Thôi đi thang máy đi, đi bộ lên mệt lắm.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '昨天放假，你去哪儿玩了？',
            pinyin: 'Zuótiān fàngjià, nǐ qù nǎr wán le?',
            vi: 'Hôm qua nghỉ lễ, bạn đi đâu chơi thế?',
          },
          {
            speaker: '女',
            zh: '我没出去，在家看了几个电影。',
            pinyin: 'Wǒ méi chūqù, zài jiā kàn le jǐ gè diànyǐng.',
            vi: 'Tôi không ra ngoài, ở nhà xem mấy bộ phim.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '桌子上的耳机是谁的？',
            pinyin: 'Zhuōzi shang de ěrjī shì shéi de?',
            vi: 'Chiếc tai nghe trên bàn là của ai vậy?',
          },
          {
            speaker: '男',
            zh: '是小明的，常用的他已经带走了，这个不常用。',
            pinyin: 'Shì Xiǎomíng de, chángyòng de tā yǐjīng dàizǒu le, zhège bù chángyòng.',
            vi: 'Của Tiểu Minh đấy, cái hay dùng cậu ấy mang đi rồi, cái này ít dùng.',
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
            zh: '您好，我买一张到北京西站的地铁票。',
            pinyin: 'Nín hǎo, wǒ mǎi yì zhāng dào Běijīng Xīzhàn de dìtiěpiào.',
            vi: 'Xin chào, tôi mua một vé tàu điện ngầm đến ga Tây Bắc Kinh.',
          },
          {
            speaker: '女',
            zh: '四块钱一张。给您票，您刷一下就能进去了。',
            pinyin: 'Sì kuài qián yì zhāng. Gěi nín piào, nín shuā yíxià jiù néng jìnqù le.',
            vi: '4 tệ một vé. Vé của anh đây, anh quẹt một cái là có thể vào.',
          },
        ],
        questionZh: '男的正在做什么？',
        questionPinyin: 'Nán de zhèngzài zuò shénme?',
        questionVi: 'Người nam đang làm gì?',
        options: [
          { key: 'A', zh: '找人', pinyin: 'zhǎo rén', vi: 'Tìm người' },
          { key: 'B', zh: '检票', pinyin: 'jiǎnpiào', vi: 'Soát vé' },
          { key: 'C', zh: '买票', pinyin: 'mǎipiào', vi: 'Mua vé' },
        ],
        correctKey: 'C',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '现在已经很晚了，咱们该回家了。',
            pinyin: 'Xiànzài yǐjīng hěn wǎn le, zánmen gāi huíjiā le.',
            vi: 'Bây giờ đã muộn lắm rồi, chúng mình nên về nhà thôi.',
          },
          {
            speaker: '男',
            zh: '再玩儿一会儿吧，前面那个花园咱们还没去呢。',
            pinyin: 'Zài wánr yíhuìr ba, qiánmiàn nàge huāyuán zánmen hái méi qù ne.',
            vi: 'Chơi thêm chút nữa đi, khu vườn phía trước chúng mình vẫn chưa vào mà.',
          },
        ],
        questionZh: '女的要做什么？',
        questionPinyin: 'Nǚ de yào zuò shénme?',
        questionVi: 'Người nữ muốn làm gì?',
        options: [
          { key: 'A', zh: '回家', pinyin: 'huíjiā', vi: 'Về nhà' },
          { key: 'B', zh: '去花园', pinyin: 'qù huāyuán', vi: 'Đi vườn hoa' },
          { key: 'C', zh: '再玩一会儿', pinyin: 'zài wán yíhuìr', vi: 'Chơi thêm một lát' },
        ],
        correctKey: 'A',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '你们打算怎么去北京？坐高铁还是坐飞机？',
            pinyin: 'Nǐmen dǎsuàn zěnme qù Běijīng? Zuò gāotiě háishi zuò fēijī?',
            vi: 'Các bạn định đi Bắc Kinh bằng gì? Đi tàu cao tốc hay máy bay?',
          },
          {
            speaker: '女',
            zh: '如果有便宜的飞机票，我们想坐飞机去，快一些。',
            pinyin: 'Rúguǒ yǒu piányi de fēijīpiào, wǒmen xiǎng zuò fēijī qù, kuài yìxiē.',
            vi: 'Nếu có vé máy bay rẻ, chúng tôi muốn đi máy bay, nhanh hơn một chút.',
          },
          {
            speaker: '男',
            zh: '现在买机票有点儿晚了，你们应该一个月以前就买票。',
            pinyin: 'Xiànzài mǎi jīpiào yǒudiǎnr wǎn le, nǐmen yīnggāi yígè yuè yǐqián jiù mǎipiào.',
            vi: 'Giờ mới mua vé máy bay thì hơi muộn rồi, đáng lẽ các bạn phải mua từ một tháng trước.',
          },
          {
            speaker: '女',
            zh: '我看看。啊，你说的对，现在机票都两千多了，还是不买机票了。',
            pinyin: 'Wǒ kànkan. À, nǐ shuō de duì, xiànzài jīpiào dōu liǎngqiān duō le, háishi bù mǎi jīpiào le.',
            vi: 'Để tôi xem nào. Ồ, bạn nói đúng thật, giờ vé máy bay đều hơn hai nghìn rồi, thôi không mua vé máy bay nữa.',
          },
        ],
        questionZh: '女的为什么不买机票了？',
        questionPinyin: 'Nǚ de wèishénme bù mǎi jīpiào le?',
        questionVi: 'Tại sao người nữ không mua vé máy bay nữa?',
        options: [
          { key: 'A', zh: '飞机票太贵了', pinyin: 'fēijīpiào tài guì le', vi: 'Vé máy bay quá đắt' },
          { key: 'B', zh: '起飞时间太晚了', pinyin: 'qǐfēi shíjiān tài wǎn le', vi: 'Giờ cất cánh quá muộn' },
          { key: 'C', zh: '坐高铁比坐飞机快', pinyin: 'zuò gāotiě bǐ zuò fēijī kuài', vi: 'Đi tàu cao tốc nhanh hơn máy bay' },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '中国银行离这儿很近。你看见前面那个路口了吗？从那儿往西走一百米，就会看见一个白色的大楼，那个楼就是。',
            pinyin: 'Zhōngguó Yínháng lí zhèr hěn jìn. Nǐ kànjiàn qiánmiàn nàge lùkǒu le ma? Cóng nàr wǎng xī zǒu yìbǎi mǐ, jiù huì kànjiàn yígè báisè de dàlóu, nàge lóu jiùshì.',
            vi: 'Ngân hàng Trung Quốc rất gần đây. Bạn thấy ngã tư phía trước không? Từ đó đi về phía tây 100 mét sẽ thấy một tòa nhà màu trắng, chính là tòa nhà đó.',
          },
        ],
        questionZh: '中国银行在哪儿？',
        questionPinyin: 'Zhōngguó Yínháng zài nǎr?',
        questionVi: 'Ngân hàng Trung Quốc ở đâu?',
        options: [
          { key: 'A', zh: '白楼的西边', pinyin: 'báilóu de xībiān', vi: 'Phía tây tòa nhà trắng' },
          { key: 'B', zh: '路口的东边', pinyin: 'lùkǒu de dōngbiān', vi: 'Phía đông ngã tư' },
          { key: 'C', zh: '路口的西边', pinyin: 'lùkǒu de xībiān', vi: 'Phía tây ngã tư' },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            zh: '小杨是我最好的朋友，我们小时候就认识，后来还一起上小学、初中。他今年就要出国上学了，一想到要跟他分开，我就特别难过。',
            pinyin: 'Xiǎo Yáng shì wǒ zuì hǎo de péngyou, wǒmen xiǎoshíhou jiù rènshi, hòulái hái yìqǐ shàng xiǎoxué, chūzhōng. Tā jīnnián jiù yào chūguó shàngxué le, yì xiǎngdào yào gēn tā fēnkāi, wǒ jiù tèbié nánguò.',
            vi: 'Tiểu Dương là bạn thân nhất của tôi, chúng tôi quen nhau từ nhỏ, sau này còn học chung tiểu học và cấp hai. Năm nay cậu ấy sắp đi du học rồi, cứ nghĩ đến chuyện phải xa cậu ấy là tôi lại buồn lắm.',
          },
        ],
        questionZh: '关于小杨，可以知道什么？',
        questionPinyin: 'Guānyú Xiǎo Yáng, kěyǐ zhīdào shénme?',
        questionVi: 'Về Tiểu Dương, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '现在很难过', pinyin: 'xiànzài hěn nánguò', vi: 'Hiện tại rất buồn' },
          { key: 'B', zh: '要出国上学了', pinyin: 'yào chūguó shàngxué le', vi: 'Sắp ra nước ngoài du học' },
          { key: 'C', zh: '是他初中时认识的', pinyin: 'shì tā chūzhōng shí rènshi de', vi: 'Là người quen hồi cấp hai' },
        ],
        correctKey: 'B',
      },
      {
        num: 9,
        lines: [
          {
            zh: '小月，不好意思，我可能会迟到几分钟。我走到一半，发现忘了拿手机，回家拿好了手机，又忘了拿沙发上的相机了，所以我又回去了一次。我也不知道今天怎么了，总是忘带东西。要坐公交车的时候，我才发现钱包也没拿，我又跑回家拿钱包。你别急，如果先到了，就去花园旁边的咖啡馆坐一下，我要坐的公交车应该马上就到了。',
            pinyin: 'Xiǎoyuè, bù hǎoyìsi, wǒ kěnéng huì chídào jǐ fēnzhōng. Wǒ zǒudào yíbàn, fāxiàn wàng le ná shǒujī, huíjiā náhǎo le shǒujī, yòu wàng le ná shāfā shang de xiàngjī le, suǒyǐ wǒ yòu huíqù le yí cì. Wǒ yě bù zhīdào jīntiān zěnme le, zǒngshì wàng dài dōngxi. Yào zuò gōngjiāochē de shíhou, wǒ cái fāxiàn qiánbāo yě méi ná, wǒ yòu pǎo huíjiā ná qiánbāo. Nǐ bié jí, rúguǒ xiān dào le, jiù qù huāyuán pángbiān de kāfēiguǎn zuò yíxià, wǒ yào zuò de gōngjiāochē yīnggāi mǎshàng jiù dào le.',
            vi: 'Tiểu Nguyệt ơi, ngại quá, chắc mình sẽ đến muộn mấy phút. Mình đi được nửa đường thì phát hiện quên điện thoại, về nhà lấy điện thoại xong lại quên máy ảnh trên ghế sofa nên phải quay về lần nữa. Không hiểu hôm nay bị sao nữa, cứ quên đồ suốt. Lúc sắp lên xe buýt mình mới phát hiện ví tiền cũng chưa mang, lại phải chạy về nhà lấy ví. Bạn đừng vội nhé, nếu đến trước thì vào quán cà phê cạnh vườn hoa ngồi một lát, xe buýt mình định đi chắc sắp tới rồi.',
          },
        ],
        questionZh: '说话人回家拿了几次东西？',
        questionPinyin: 'Shuōhuàrén huíjiā ná le jǐ cì dōngxi?',
        questionVi: 'Người nói đã quay về nhà lấy đồ mấy lần?',
        options: [
          { key: 'A', zh: '一次', pinyin: 'yí cì', vi: 'Một lần' },
          { key: 'B', zh: '两次', pinyin: 'liǎng cì', vi: 'Hai lần' },
          { key: 'C', zh: '三次', pinyin: 'sān cì', vi: 'Ba lần' },
        ],
        correctKey: 'C',
      },
      {
        num: 10,
        lines: [
          {
            zh: '小月，不好意思，我可能会迟到几分钟。我走到一半，发现忘了拿手机，回家拿好了手机，又忘了拿沙发上的相机了，所以我又回去了一次。我也不知道今天怎么了，总是忘带东西。要坐公交车的时候，我才发现钱包也没拿，我又跑回家拿钱包。你别急，如果先到了，就去花园旁边的咖啡馆坐一下，我要坐的公交车应该马上就到了。',
            pinyin: 'Xiǎoyuè, bù hǎoyìsi, wǒ kěnéng huì chídào jǐ fēnzhōng. Wǒ zǒudào yíbàn, fāxiàn wàng le ná shǒujī, huíjiā náhǎo le shǒujī, yòu wàng le ná shāfā shang de xiàngjī le, suǒyǐ wǒ yòu huíqù le yí cì. Wǒ yě bù zhīdào jīntiān zěnme le, zǒngshì wàng dài dōngxi. Yào zuò gōngjiāochē de shíhou, wǒ cái fāxiàn qiánbāo yě méi ná, wǒ yòu pǎo huíjiā ná qiánbāo. Nǐ bié jí, rúguǒ xiān dào le, jiù qù huāyuán pángbiān de kāfēiguǎn zuò yíxià, wǒ yào zuò de gōngjiāochē yīnggāi mǎshàng jiù dào le.',
            vi: 'Tiểu Nguyệt ơi, ngại quá, chắc mình sẽ đến muộn mấy phút. Mình đi được nửa đường thì phát hiện quên điện thoại, về nhà lấy điện thoại xong lại quên máy ảnh trên ghế sofa nên phải quay về lần nữa. Không hiểu hôm nay bị sao nữa, cứ quên đồ suốt. Lúc sắp lên xe buýt mình mới phát hiện ví tiền cũng chưa mang, lại phải chạy về nhà lấy ví. Bạn đừng vội nhé, nếu đến trước thì vào quán cà phê cạnh vườn hoa ngồi một lát, xe buýt mình định đi chắc sắp tới rồi.',
          },
        ],
        questionZh: '说话人今天是怎么过来的？',
        questionPinyin: 'Shuōhuàrén jīntiān shì zěnme guòlái de?',
        questionVi: 'Hôm nay người nói đến bằng cách nào?',
        options: [
          { key: 'A', zh: '走路', pinyin: 'zǒulù', vi: 'Đi bộ' },
          { key: 'B', zh: '跑步', pinyin: 'pǎobù', vi: 'Chạy bộ' },
          { key: 'C', zh: '坐公交车', pinyin: 'zuò gōngjiāochē', vi: 'Đi xe buýt' },
        ],
        correctKey: 'C',
      },
    ],
  },

  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '好的，我会慢慢开的。',
        pinyin: 'Hǎo de, wǒ huì mànmàn kāi de.',
        vi: 'Vâng, tôi sẽ lái chậm thôi.',
      },
      {
        key: 'B',
        zh: '妈妈说她要带我去海边。',
        pinyin: 'Māma shuō tā yào dài wǒ qù hǎibiān.',
        vi: 'Mẹ nói mẹ sẽ đưa tôi đi biển.',
      },
      {
        key: 'C',
        zh: '不会，从这儿走过去只要十分钟。',
        pinyin: 'Bú huì, cóng zhèr zǒu guòqù zhǐ yào shí fēnzhōng.',
        vi: 'Không đâu, từ đây đi bộ sang chỉ mất 10 phút thôi.',
      },
      {
        key: 'D',
        zh: '爸爸让我晚上九点以前必须回家。',
        pinyin: 'Bàba ràng wǒ wǎnshang jiǔ diǎn yǐqián bìxū huíjiā.',
        vi: 'Bố bảo tôi trước 9 giờ tối bắt buộc phải về nhà.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển sang tàu điện ngầm.',
      },
      {
        key: 'F',
        zh: '从这儿往前走，到了第一个路口，往右走就是。',
        pinyin: 'Cóng zhèr wǎng qián zǒu, dào le dì-yī gè lùkǒu, wǎng yòu zǒu jiùshì.',
        vi: 'Từ đây đi thẳng phía trước, đến ngã tư đầu tiên rẽ phải là tới.',
      },
    ],
    part1: [
      {
        num: 11,
        zh: '就要放假了，你打算做什么？',
        pinyin: 'Jiùyào fàngjià le, nǐ dǎsuàn zuò shénme?',
        vi: 'Sắp được nghỉ rồi, bạn dự định làm gì?',
        correctKey: 'B',
      },
      {
        num: 12,
        zh: '下雪了，你路上一定要小心。',
        pinyin: 'Xiàxuě le, nǐ lùshang yídìng yào xiǎoxīn.',
        vi: 'Tuyết rơi rồi, đi đường bạn nhất định phải cẩn thận nhé.',
        correctKey: 'A',
      },
      {
        num: 13,
        zh: '不好意思，请问地铁站怎么走？',
        pinyin: 'Bù hǎoyìsi, qǐngwèn dìtiězhàn zěnme zǒu?',
        vi: 'Xin lỗi, cho hỏi ga tàu điện ngầm đi đường nào?',
        correctKey: 'F',
      },
      {
        num: 14,
        zh: '你一直看手表，有什么急事吗？',
        pinyin: 'Nǐ yìzhí kàn shǒubiǎo, yǒu shénme jíshì ma?',
        vi: 'Bạn cứ nhìn đồng hồ suốt, có việc gấp gì à?',
        correctKey: 'D',
      },
      {
        num: 15,
        zh: '还有30分钟电影就开始了，咱们会迟到吗？',
        pinyin: 'Hái yǒu sānshí fēnzhōng diànyǐng jiù kāishǐ le, zánmen huì chídào ma?',
        vi: 'Còn 30 phút nữa là chiếu phim rồi, chúng mình có bị muộn không?',
        correctKey: 'C',
      },
    ],
    part2WordBank: [
      { key: 'A', zh: '选择', pinyin: 'xuǎnzé', vi: 'lựa chọn' },
      { key: 'B', zh: '高铁', pinyin: 'gāotiě', vi: 'tàu cao tốc' },
      { key: 'C', zh: '小心', pinyin: 'xiǎoxīn', vi: 'cẩn thận' },
      { key: 'D', zh: '电梯', pinyin: 'diàntī', vi: 'thang máy' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày' },
      { key: 'F', zh: '检票', pinyin: 'jiǎnpiào', vi: 'soát vé' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '该（ ）了。拿好票，我们现在就过去吧。',
            pinyin: 'Gāi ( ) le. Náhǎo piào, wǒmen xiànzài jiù guòqù ba.',
            vi: 'Đến giờ (soát vé) rồi. Cầm kỹ vé, chúng mình đi qua ngay bây giờ nhé.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 17,
        lines: [
          {
            zh: '路上（ ）点儿，到了那儿就给我打电话。',
            pinyin: 'Lùshang ( ) diǎnr, dào le nàr jiù gěi wǒ dǎ diànhuà.',
            vi: 'Đi đường (cẩn thận) một chút, tới nơi thì gọi điện cho tôi nhé.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 18,
        lines: [
          {
            zh: '你可以（ ）这家宾馆，就在火车站旁边，方便得很。',
            pinyin: 'Nǐ kěyǐ ( ) zhè jiā bīnguǎn, jiù zài huǒchēzhàn pángbiān, fāngbiàn de hěn.',
            vi: 'Bạn có thể (chọn) khách sạn này, ở ngay cạnh ga tàu hỏa, tiện lắm.',
          },
        ],
        correctKey: 'A',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你怎么还没到？大家都在等你。',
            pinyin: 'Nǐ zěnme hái méi dào? Dàjiā dōu zài děng nǐ.',
            vi: 'Sao bạn vẫn chưa tới? Mọi người đều đang đợi bạn.',
          },
          {
            speaker: 'B',
            zh: '不好意思，我已经到楼下了，马上就坐（ ）上去。',
            pinyin: 'Bù hǎoyìsi, wǒ yǐjīng dào lóuxià le, mǎshàng jiù zuò ( ) shàngqù.',
            vi: 'Xin lỗi nhé, tôi đã xuống tới dưới lầu rồi, đi (thang máy) lên ngay đây.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '我们这次旅游还坐（ ），怎么样？',
            pinyin: 'Wǒmen zhè cì lǚyóu hái zuò ( ), zěnmeyàng?',
            vi: 'Chuyến du lịch lần này chúng mình vẫn đi (tàu cao tốc) nhé, được không?',
          },
          {
            speaker: 'B',
            zh: '行，又快又舒服，也比坐飞机方便。',
            pinyin: 'Xíng, yòu kuài yòu shūfu, yě bǐ zuò fēijī fāngbiàn.',
            vi: 'Được đấy, vừa nhanh vừa thoải mái, lại tiện hơn đi máy bay.',
          },
        ],
        correctKey: 'B',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh: '我爱人对现在住的房子比较满意。房子虽然不大，但很干净，也很安静，住着很舒服。',
        passagePinyin: 'Wǒ àirén duì xiànzài zhù de fángzi bǐjiào mǎnyì. Fángzi suīrán bú dà, dàn hěn gānjìng, yě hěn ānjìng, zhùzhe hěn shūfu.',
        passageVi: 'Vợ/chồng tôi khá hài lòng với căn nhà đang ở hiện tại. Nhà tuy không lớn nhưng rất sạch sẽ, cũng rất yên tĩnh, ở rất thoải mái.',
        questionZh: '他现在的房子怎么样？',
        questionPinyin: 'Tā xiànzài de fángzi zěnmeyàng?',
        questionVi: 'Căn nhà hiện tại của anh ấy thế nào?',
        options: [
          { key: 'A', zh: '很大', pinyin: 'hěn dà', vi: 'Rất rộng' },
          { key: 'B', zh: '很舒服', pinyin: 'hěn shūfu', vi: 'Rất thoải mái' },
          { key: 'C', zh: '不太安静', pinyin: 'bú tài ānjìng', vi: 'Không yên tĩnh lắm' },
        ],
        correctKey: 'B',
      },
      {
        num: 22,
        passageZh: '乐乐，你从酒店出来后往西走，到第一个红绿灯再往北走，就能看到咖啡馆了，我就在那儿等你。',
        passagePinyin: 'Lèle, nǐ cóng jiǔdiàn chūlái hòu wǎng xī zǒu, dào dì-yī gè hónglǜdēng zài wǎng běi zǒu, jiù néng kàndào kāfēiguǎn le, wǒ jiù zài nàr děng nǐ.',
        passageVi: 'Nhạc Nhạc ơi, bạn ra khỏi khách sạn rồi đi về phía tây, đến đèn giao thông đầu tiên thì rẽ về phía bắc là thấy quán cà phê, mình đợi bạn ở đó nhé.',
        questionZh: '他在哪儿等乐乐？',
        questionPinyin: 'Tā zài nǎr děng Lèle?',
        questionVi: 'Anh ấy đợi Nhạc Nhạc ở đâu?',
        options: [
          { key: 'A', zh: '酒店', pinyin: 'jiǔdiàn', vi: 'Khách sạn' },
          { key: 'B', zh: '咖啡馆', pinyin: 'kāfēiguǎn', vi: 'Quán cà phê' },
          { key: 'C', zh: '红绿灯路口', pinyin: 'hónglǜdēng lùkǒu', vi: 'Ngã tư đèn đỏ' },
        ],
        correctKey: 'B',
      },
      {
        num: 23,
        passageZh:
          '明天我是这么打算的：如果天气好，咱们就去爬山，在外面拍拍照、吃吃东西。这几天天气越来越热了，咱们早点儿去，下午就回来。如果明天下雨，咱们就在家里看电影吧。',
        passagePinyin:
          'Míngtiān wǒ shì zhème dǎsuàn de: rúguǒ tiānqì hǎo, zánmen jiù qù páshān, zài wàimiàn pāipaizhào, chīchi dōngxi. Zhè jǐ tiān tiānqì yuèláiyuè rè le, zánmen zǎodiǎnr qù, xiàwǔ jiù huílái. Rúguǒ míngtiān xiàyǔ, zánmen jiù zài jiālǐ kàn diànyǐng ba.',
        passageVi:
          'Ngày mai tôi dự định thế này: nếu thời tiết đẹp, chúng mình sẽ đi leo núi, chụp ảnh và ăn uống bên ngoài. Mấy hôm nay trời càng lúc càng nóng, chúng mình đi sớm một chút, chiều về. Nếu ngày mai trời mưa thì ở nhà xem phim vậy.',
        questionZh: '如果明天不下雨，他打算做什么？',
        questionPinyin: 'Rúguǒ míngtiān bú xiàyǔ, tā dǎsuàn zuò shénme?',
        questionVi: 'Nếu ngày mai không mưa, anh ấy định làm gì?',
        options: [
          { key: 'A', zh: '去外面爬山', pinyin: 'qù wàimiàn páshān', vi: 'Ra ngoài leo núi' },
          { key: 'B', zh: '在家看电影', pinyin: 'zài jiā kàn diànyǐng', vi: 'Ở nhà xem phim' },
          { key: 'C', zh: '去超市买东西', pinyin: 'qù chāoshì mǎi dōngxi', vi: 'Đi siêu thị mua đồ' },
        ],
        correctKey: 'A',
      },
      {
        num: 24,
        passageZh:
          '明天我是这么打算的：如果天气好，咱们就去爬山，在外面拍拍照、吃吃东西。这几天天气越来越热了，咱们早点儿去，下午就回来。如果明天下雨，咱们就在家里看电影吧。',
        passagePinyin:
          'Míngtiān wǒ shì zhème dǎsuàn de: rúguǒ tiānqì hǎo, zánmen jiù qù páshān, zài wàimiàn pāipaizhào, chīchi dōngxi. Zhè jǐ tiān tiānqì yuèláiyuè rè le, zánmen zǎodiǎnr qù, xiàwǔ jiù huílái. Rúguǒ míngtiān xiàyǔ, zánmen jiù zài jiālǐ kàn diànyǐng ba.',
        passageVi:
          'Ngày mai tôi dự định thế này: nếu thời tiết đẹp, chúng mình sẽ đi leo núi, chụp ảnh và ăn uống bên ngoài. Mấy hôm nay trời càng lúc càng nóng, chúng mình đi sớm một chút, chiều về. Nếu ngày mai trời mưa thì ở nhà xem phim vậy.',
        questionZh: '他为什么想下午回来？',
        questionPinyin: 'Tā wèishénme xiǎng xiàwǔ huílái?',
        questionVi: 'Tại sao anh ấy muốn buổi chiều quay về?',
        options: [
          { key: 'A', zh: '天气热', pinyin: 'tiānqì rè', vi: 'Thời tiết nóng' },
          { key: 'B', zh: '下午会下雨', pinyin: 'xiàwǔ huì xiàyǔ', vi: 'Buổi chiều sẽ mưa' },
          { key: 'C', zh: '想看个电影', pinyin: 'xiǎng kàn gè diànyǐng', vi: 'Muốn xem một bộ phim' },
        ],
        correctKey: 'A',
      },
    ],
  },

  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '你用',
        afterBlankZh: '机听音乐吧，我要学习了。',
        targetPinyin: 'ěr',
        fullPinyin: 'Nǐ yòng ěrjī tīng yīnyuè ba, wǒ yào xuéxí le.',
        meaningVi: 'Bạn đeo tai nghe nghe nhạc đi, tôi phải học bài rồi.',
        answerChar: '耳',
      },
      {
        num: 26,
        beforeBlankZh: '',
        afterBlankZh: '果您想换本书，就告诉我，我帮您拿。',
        targetPinyin: 'rú',
        fullPinyin: 'Rúguǒ nín xiǎng huàn běn shū, jiù gàosu wǒ, wǒ bāng nín ná.',
        meaningVi: 'Nếu ngài muốn đổi cuốn sách khác thì nói với tôi, tôi lấy giúp ngài.',
        answerChar: '如',
      },
      {
        num: 27,
        beforeBlankZh: '你再检',
        afterBlankZh: '一下，护照和机票都带好了吗？',
        targetPinyin: 'chá',
        fullPinyin: 'Nǐ zài jiǎnchá yíxià, hùzhào hé jīpiào dōu dàihǎo le ma?',
        meaningVi: 'Bạn kiểm tra lại một lần nữa xem hộ chiếu và vé máy bay đã mang đủ chưa?',
        answerChar: '查',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '电梯',
        givenWordPinyin: 'diàntī',
        givenWordVi: 'thang máy',
        crop: { page: 56, x: 114, y: 356, w: 112, h: 89, alt: 'Câu 28: Rất đông người đang đứng trong thang máy' },
        sampleSentenceZh: '电梯里人太多了。',
        sampleSentencePinyin: 'Diàntī lǐ rén tài duō le.',
        sampleSentenceVi: 'Trong thang máy đông người quá.',
      },
      {
        num: 29,
        givenWord: '安静',
        givenWordPinyin: 'ānjìng',
        givenWordVi: 'yên tĩnh',
        crop: { page: 56, x: 114, y: 488, w: 112, h: 89, alt: 'Câu 29: Người đàn ông ngồi uống cà phê làm việc trong quán yên tĩnh' },
        sampleSentenceZh: '这家咖啡馆很安静。',
        sampleSentencePinyin: 'Zhè jiā kāfēiguǎn hěn ānjìng.',
        sampleSentenceVi: 'Quán cà phê này rất yên tĩnh.',
      },
      {
        num: 30,
        givenWord: '检查',
        givenWordPinyin: 'jiǎnchá',
        givenWordVi: 'kiểm tra, khám',
        crop: { page: 56, x: 114, y: 620, w: 112, h: 89, alt: 'Câu 30: Bác sĩ đang kiểm tra mắt cho cô gái' },
        sampleSentenceZh: '医生正在给她检查眼睛。',
        sampleSentencePinyin: 'Yīshēng zhèngzài gěi tā jiǎnchá yǎnjing.',
        sampleSentenceVi: 'Bác sĩ đang kiểm tra mắt cho cô ấy.',
      },
    ],
  },
};
