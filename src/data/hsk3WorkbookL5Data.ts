import type { Hsk3WorkbookLessonData } from './hsk3WorkbookTypes';

export const HSK3_WB_L5_DATA: Hsk3WorkbookLessonData = {
  lessonNumber: 5,
  imageFolder: 'hsk3-wb-lesson5',
  titleZh: '这样的照片才好看',
  titlePinyin: 'Zhèyàng de zhàopiàn cái hǎokàn',
  titleEn: 'Photos like these are the best',
  titleVi: 'Những bức ảnh như thế này mới đẹp',
  pageRange: '038–046',
  audioSrc: '/audio/hsk3-wb/lesson-05.mp3',
  audioTitleVi: 'Bài nghe học luyện HSK 3 — Bài 5 (Câu 1–10)',

  similarPair: {
    charA: '晴',
    charAPinyin: 'qíng',
    charB: '情',
    charBPinyin: 'qíng',
    diffHintVi:
      'Chữ 晴 (qíng — trời nắng) có bộ Nhật 日 bên trái, liên quan đến ánh mặt trời và thời tiết; chữ 情 (qíng — tình cảm) có bộ Tâm đứng 忄 bên trái, liên quan đến tâm trạng, tình cảm.',
    wordsA: ['晴', '晴天'],
    sentenceA: '今天是一个大晴天。',
    sentenceAVi: 'Hôm nay là một ngày nắng rất đẹp.',
    wordsB: ['情', '热情'],
    sentenceB: '这个服务员很热情。',
    sentenceBVi: 'Nhân viên phục vụ này rất nhiệt tình.',
  },

  polyphonic: {
    char: '乐',
    readings: [
      {
        wordZh: '快乐',
        pinyin: 'kuàilè',
        meaningVi: 'vui vẻ, hạnh phúc',
        sentenceZh: '她看起来快乐得很。',
        sentenceVi: 'Cô ấy trông vui vẻ lắm.',
      },
      {
        wordZh: '音乐',
        pinyin: 'yīnyuè',
        meaningVi: 'âm nhạc',
        sentenceZh: '我下了课就去听音乐会了。',
        sentenceVi: 'Tan học xong tôi liền đi nghe buổi hòa nhạc.',
      },
    ],
  },

  wordBankThemes: [
    {
      themeZh: '休闲生活',
      themeEn: 'Leisure Life',
      themeVi: 'Cuộc sống giải trí',
      words: ['爬', '山', '锻炼', '运动', '音乐', '音乐会', '电视', '电影', '照', '照片', '拍照', '照相', '相机'],
    },
    {
      themeZh: '沟通联系',
      themeEn: 'Communication and Connection',
      themeVi: 'Giao tiếp và liên lạc',
      words: ['信', '邮件', '电话', '写', '收到', '打', '封'],
    },
  ],

  wordBankDetails: [
    {
      zh: '信',
      pinyin: 'xìn',
      pos: 'n.',
      meaningVi: 'thư, bức thư',
      collocationZh: '一封信',
      exampleZh: '我收到了朋友给我写的一封信。',
      dialogueA: '你是在写信吗？',
      dialogueB: '对，我朋友说她喜欢收到手写的信。',
    },
    {
      zh: '信',
      pinyin: 'xìn',
      pos: 'v.',
      meaningVi: 'tin, tin tưởng',
      collocationZh: '不信',
      exampleZh: '他说的话，你信吗？',
      dialogueA: '小李说他明天一定会来。',
      dialogueB: '我不太信，上次他也这样说过，但是没来。',
    },
  ],

  listening: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 40, x: 144, y: 292, w: 129, h: 72, alt: 'Hình A: Cửa hàng bán giày' },
        captionVi: 'Quầy giày trong cửa hàng',
      },
      {
        key: 'B',
        crop: { page: 40, x: 389, y: 292, w: 129, h: 72, alt: 'Hình B: Bầu trời xanh nắng đẹp' },
        captionVi: 'Trời nắng đẹp có mặt trời',
      },
      {
        key: 'C',
        crop: { page: 40, x: 144, y: 389, w: 129, h: 72, alt: 'Hình C: Chiếc máy ảnh trên ba lô' },
        captionVi: 'Chiếc máy ảnh',
      },
      {
        key: 'D',
        crop: { page: 40, x: 416, y: 389, w: 80, h: 72, alt: 'Hình D: Nghe điện thoại (Ví dụ)' },
        captionVi: 'Nghe điện thoại (Ví dụ)',
      },
    ],
    part1: [
      {
        num: 1,
        lines: [
          {
            speaker: '女',
            zh: '你怎么看起来有点儿难过？',
            pinyin: 'Nǐ zěnme kànqǐlái yǒudiǎnr nánguò?',
            vi: 'Sao trông bạn có vẻ hơi buồn thế?',
          },
          {
            speaker: '男',
            zh: '我的相机坏了，不能拍照了。',
            pinyin: 'Wǒ de xiàngjī huài le, bù néng pāizhào le.',
            vi: 'Máy ảnh của tôi hỏng rồi, không chụp ảnh được nữa.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        lines: [
          {
            speaker: '男',
            zh: '你看外面，终于出太阳了。',
            pinyin: 'Nǐ kàn wàimiàn, zhōngyú chū tàiyáng le.',
            vi: 'Bạn nhìn bên ngoài kìa, cuối cùng mặt trời cũng ra rồi.',
          },
          {
            speaker: '女',
            zh: '是啊，好久没有大晴天了，咱们出去走走吧。',
            pinyin: 'Shì a, hǎojiǔ méiyǒu dà qíngtiān le, zánmen chūqù zǒuzou ba.',
            vi: 'Đúng vậy, lâu lắm rồi mới có ngày nắng đẹp, chúng mình ra ngoài đi dạo đi.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        lines: [
          {
            speaker: '女',
            zh: '天气冷了，我需要买一双鞋。',
            pinyin: 'Tiānqì lěng le, wǒ xūyào mǎi yì shuāng xié.',
            vi: 'Trời lạnh rồi, tôi cần mua một đôi giày.',
          },
          {
            speaker: '男',
            zh: '前面就有一家鞋店，咱们进去看看吧。',
            pinyin: 'Qiánmiàn jiù yǒu yì jiā xiédiàn, zánmen jìnqù kànkan ba.',
            vi: 'Phía trước có ngay một cửa hàng giày, chúng mình vào xem đi.',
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
            zh: '小李应该马上就到了。前面走过来一个人，你看看是他吗？',
            pinyin: 'Xiǎo Lǐ yīnggāi mǎshàng jiù dào le. Qiánmiàn zǒu guòlái yígè rén, nǐ kànkan shì tā ma?',
            vi: 'Tiểu Lý chắc sắp tới ngay rồi. Phía trước có một người đang đi tới, bạn xem có phải anh ấy không?',
          },
          {
            speaker: '女',
            zh: '好像不是他，小李的个子没有这么高。',
            pinyin: 'Hǎoxiàng bú shì tā, Xiǎo Lǐ de gèzi méiyǒu zhème gāo.',
            vi: 'Hình như không phải anh ấy, Tiểu Lý không cao thế này.',
          },
        ],
        questionZh: '他们最可能在做什么？',
        questionPinyin: 'Tāmen zuì kěnéng zài zuò shénme?',
        questionVi: 'Họ có khả năng nhất đang làm gì?',
        options: [
          { key: 'A', zh: '等人', pinyin: 'děng rén', vi: 'Đợi người' },
          { key: 'B', zh: '拍照', pinyin: 'pāizhào', vi: 'Chụp ảnh' },
          { key: 'C', zh: '比较个子', pinyin: 'bǐjiào gèzi', vi: 'So chiều cao' },
        ],
        correctKey: 'A',
      },
      {
        num: 5,
        lines: [
          {
            speaker: '女',
            zh: '你怎么才来？电影都结束了。',
            pinyin: 'Nǐ zěnme cái lái? Diànyǐng dōu jiéshù le.',
            vi: 'Sao bây giờ anh mới tới? Phim chiếu xong hết rồi.',
          },
          {
            speaker: '男',
            zh: '不好意思，工作太多，我忘了时间了。走，我请你吃饭吧。',
            pinyin: 'Bù hǎoyìsi, gōngzuò tài duō, wǒ wàng le shíjiān le. Zǒu, wǒ qǐng nǐ chīfàn ba.',
            vi: 'Xin lỗi nhé, nhiều việc quá nên tôi quên mất giờ. Đi thôi, tôi mời bạn ăn cơm.',
          },
        ],
        questionZh: '他们现在要做什么？',
        questionPinyin: 'Tāmen xiànzài yào zuò shénme?',
        questionVi: 'Bây giờ họ định làm gì?',
        options: [
          { key: 'A', zh: '工作', pinyin: 'gōngzuò', vi: 'Làm việc' },
          { key: 'B', zh: '吃饭', pinyin: 'chīfàn', vi: 'Ăn cơm' },
          { key: 'C', zh: '看电影', pinyin: 'kàn diànyǐng', vi: 'Xem phim' },
        ],
        correctKey: 'B',
      },
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '你照的这些照片，张张都非常好看。',
            pinyin: 'Nǐ zhào de zhèxiē zhàopiàn, zhāngzhāng dōu fēicháng hǎokàn.',
            vi: 'Những bức ảnh bạn chụp, tấm nào cũng cực kỳ đẹp.',
          },
          {
            speaker: '女',
            zh: '这不是我照的，是我男朋友用我的相机照的。',
            pinyin: 'Zhè bú shì wǒ zhào de, shì wǒ nánpéngyou yòng wǒ de xiàngjī zhào de.',
            vi: 'Không phải tôi chụp đâu, là bạn trai tôi dùng máy ảnh của tôi chụp đấy.',
          },
          {
            speaker: '男',
            zh: '他的照相水平很高。星期六咱们公司出去玩儿，叫他一起去吧。',
            pinyin: 'Tā de zhàoxiàng shuǐpíng hěn gāo. Xīngqīliù zánmen gōngsī chūqù wánr, jiào tā yìqǐ qù ba.',
            vi: 'Trình độ chụp ảnh của anh ấy cao quá. Thứ Bảy công ty mình đi chơi, rủ anh ấy đi cùng nhé.',
          },
          {
            speaker: '女',
            zh: '好啊，他可以给大家多照几张漂亮的照片。',
            pinyin: 'Hǎo a, tā kěyǐ gěi dàjiā duō zhào jǐ zhāng piàoliang de zhàopiàn.',
            vi: 'Được thôi, anh ấy có thể chụp cho mọi người thêm nhiều ảnh đẹp.',
          },
        ],
        questionZh: '他们为什么让女的的男朋友照相？',
        questionPinyin: 'Tāmen wèishénme ràng nǚ de de nánpéngyou zhàoxiàng?',
        questionVi: 'Tại sao họ muốn bạn trai của người nữ chụp ảnh?',
        options: [
          { key: 'A', zh: '他喜欢出去玩', pinyin: 'tā xǐhuan chūqù wán', vi: 'Anh ấy thích đi chơi' },
          { key: 'B', zh: '这是他的相机', pinyin: 'zhè shì tā de xiàngjī', vi: 'Đây là máy ảnh của anh ấy' },
          { key: 'C', zh: '他照相水平很高', pinyin: 'tā zhàoxiàng shuǐpíng hěn gāo', vi: 'Trình độ chụp ảnh của anh ấy rất cao' },
        ],
        correctKey: 'C',
      },
    ],
    part3: [
      {
        num: 7,
        lines: [
          {
            zh: '你们都收到公司的邮件了吗？我的电脑坏了，现在不能看邮件。',
            pinyin: 'Nǐmen dōu shōudào gōngsī de yóujiàn le ma? Wǒ de diànnǎo huài le, xiànzài bù néng kàn yóujiàn.',
            vi: 'Mọi người đều nhận được email của công ty chưa? Máy tính của tôi hỏng rồi, bây giờ không xem được email.',
          },
        ],
        questionZh: '说话人为什么不能看邮件？',
        questionPinyin: 'Shuōhuàrén wèishénme bù néng kàn yóujiàn?',
        questionVi: 'Tại sao người nói không xem được email?',
        options: [
          { key: 'A', zh: '电脑坏了', pinyin: 'diànnǎo huài le', vi: 'Máy tính bị hỏng' },
          { key: 'B', zh: '没收到邮件', pinyin: 'méi shōudào yóujiàn', vi: 'Chưa nhận được email' },
          { key: 'C', zh: '没给她写邮件', pinyin: 'méi gěi tā xiě yóujiàn', vi: 'Không gửi email cho cô ấy' },
        ],
        correctKey: 'A',
      },
      {
        num: 8,
        lines: [
          {
            zh: '下午阴天，山上会很冷。你们去爬山的时候带上大衣吧，晚上早点儿回家。',
            pinyin: 'Xiàwǔ yīntiān, shānshang huì hěn lěng. Nǐmen qù páshān de shíhou dàishang dàyī ba, wǎnshang zǎodiǎnr huíjiā.',
            vi: 'Buổi chiều trời âm u, trên núi sẽ rất lạnh. Lúc đi leo núi các bạn nhớ mang áo khoác nhé, tối về nhà sớm chút.',
          },
        ],
        questionZh: '他们要做什么？',
        questionPinyin: 'Tāmen yào zuò shénme?',
        questionVi: 'Họ định làm gì?',
        options: [
          { key: 'A', zh: '回家', pinyin: 'huíjiā', vi: 'Về nhà' },
          { key: 'B', zh: '爬山', pinyin: 'páshān', vi: 'Leo núi' },
          { key: 'C', zh: '买大衣', pinyin: 'mǎi dàyī', vi: 'Mua áo khoác' },
        ],
        correctKey: 'B',
      },
      {
        num: 9,
        lines: [
          {
            zh: '你看，这张照片照得不太好，我在前面，后面走过来几个人，都不知道你照的是我还是他们。这张照片也不好，人太小了，你拍照的时候应该离我近一点儿。再看这张，我正在说话，你就照了，难看得很。下次拍照前，你跟我说一下，我准备好了，你再照。',
            pinyin: 'Nǐ kàn, zhè zhāng zhàopiàn zhào de bú tài hǎo, wǒ zài qiánmiàn, hòumiàn zǒu guòlái jǐ gè rén, dōu bù zhīdào nǐ zhào de shì wǒ háishi tāmen. Zhè zhāng zhàopiàn yě bù hǎo, rén tài xiǎo le, nǐ pāizhào de shíhou yīnggāi lí wǒ jìn yìdiǎnr. Zài kàn zhè zhāng, wǒ zhèngzài shuōhuà, nǐ jiù zhào le, nánkàn de hěn. Xià cì pāizhào qián, nǐ gēn wǒ shuō yíxià, wǒ zhǔnbèi hǎo le, nǐ zài zhào.',
            vi: 'Anh nhìn xem, tấm ảnh này chụp không được đẹp lắm, em ở phía trước, đằng sau có mấy người đi tới, chẳng biết anh chụp em hay chụp họ nữa. Tấm này cũng không đẹp, người bé quá, lúc chụp ảnh anh nên đứng gần em hơn một chút. Xem tấm này nữa, em đang nói chuyện anh đã bấm chụp rồi, xấu lắm. Lần sau trước khi chụp anh bảo em một tiếng, em chuẩn bị xong rồi anh hãy chụp.',
          },
        ],
        questionZh: '关于这些照片，可以知道什么？',
        questionPinyin: 'Guānyú zhèxiē zhàopiàn, kěyǐ zhīdào shénme?',
        questionVi: 'Về những bức ảnh này, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '女的不满意', pinyin: 'nǚ de bù mǎnyì', vi: 'Người nữ không hài lòng' },
          { key: 'B', zh: '张张都很好看', pinyin: 'zhāngzhāng dōu hěn hǎokàn', vi: 'Tấm nào cũng rất đẹp' },
          { key: 'C', zh: '照片里的人太少', pinyin: 'zhàopiàn lǐ de rén tài shǎo', vi: 'Người trong ảnh quá ít' },
        ],
        correctKey: 'A',
      },
      {
        num: 10,
        lines: [
          {
            zh: '你看，这张照片照得不太好，我在前面，后面走过来几个人，都不知道你照的是我还是他们。这张照片也不好，人太小了，你拍照的时候应该离我近一点儿。再看这张，我正在说话，你就照了，难看得很。下次拍照前，你跟我说一下，我准备好了，你再照。',
            pinyin: 'Nǐ kàn, zhè zhāng zhàopiàn zhào de bú tài hǎo, wǒ zài qiánmiàn, hòumiàn zǒu guòlái jǐ gè rén, dōu bù zhīdào nǐ zhào de shì wǒ háishi tāmen. Zhè zhāng zhàopiàn yě bù hǎo, rén tài xiǎo le, nǐ pāizhào de shíhou yīnggāi lí wǒ jìn yìdiǎnr. Zài kàn zhè zhāng, wǒ zhèngzài shuōhuà, nǐ jiù zhào le, nánkàn de hěn. Xià cì pāizhào qián, nǐ gēn wǒ shuō yíxià, wǒ zhǔnbèi hǎo le, nǐ zài zhào.',
            vi: 'Anh nhìn xem, tấm ảnh này chụp không được đẹp lắm, em ở phía trước, đằng sau có mấy người đi tới, chẳng biết anh chụp em hay chụp họ nữa. Tấm này cũng không đẹp, người bé quá, lúc chụp ảnh anh nên đứng gần em hơn một chút. Xem tấm này nữa, em đang nói chuyện anh đã bấm chụp rồi, xấu lắm. Lần sau trước khi chụp anh bảo em một tiếng, em chuẩn bị xong rồi anh hãy chụp.',
          },
        ],
        questionZh: '说话人希望下次照相的时候怎么做？',
        questionPinyin: 'Shuōhuàrén xīwàng xià cì zhàoxiàng de shíhou zěnme zuò?',
        questionVi: 'Người nói mong lần sau chụp ảnh sẽ làm thế nào?',
        options: [
          { key: 'A', zh: '多照几张照片', pinyin: 'duō zhào jǐ zhāng zhàopiàn', vi: 'Chụp thêm vài tấm' },
          { key: 'B', zh: '离自己远一点儿', pinyin: 'lí zìjǐ yuǎn yìdiǎnr', vi: 'Đứng xa mình một chút' },
          { key: 'C', zh: '先告诉自己一下', pinyin: 'xiān gàosu zìjǐ yíxià', vi: 'Báo trước cho mình một tiếng' },
        ],
        correctKey: 'C',
      },
    ],
  },

  reading: {
    part1Options: [
      {
        key: 'A',
        zh: '不好意思，我的没电了。',
        pinyin: 'Bù hǎoyìsi, wǒ de méi diàn le.',
        vi: 'Xin lỗi, điện thoại tôi hết pin rồi.',
      },
      {
        key: 'B',
        zh: '我要去旅游，你呢？',
        pinyin: 'Wǒ yào qù lǚyóu, nǐ ne?',
        vi: 'Tôi định đi du lịch, còn bạn thì sao?',
      },
      {
        key: 'C',
        zh: '这里不好看，我们去那边吧。',
        pinyin: 'Zhèlǐ bù hǎokàn, wǒmen qù nàbiān ba.',
        vi: 'Chỗ này không đẹp, chúng mình sang bên kia đi.',
      },
      {
        key: 'D',
        zh: '不好意思，我在听音乐，没听见。',
        pinyin: 'Bù hǎoyìsi, wǒ zài tīng yīnyuè, méi tīngjiàn.',
        vi: 'Xin lỗi nhé, tôi đang nghe nhạc nên không nghe thấy.',
      },
      {
        key: 'E',
        zh: '当然。我们先坐公交车，然后换地铁。',
        pinyin: 'Dāngrán. Wǒmen xiān zuò gōngjiāochē, ránhòu huàn dìtiě.',
        vi: 'Tất nhiên rồi. Chúng ta đi xe buýt trước, sau đó chuyển sang tàu điện ngầm.',
      },
      {
        key: 'F',
        zh: '除了爬山以外，别的我都不喜欢。',
        pinyin: 'Chúle páshān yǐwài, biéde wǒ dōu bù xǐhuan.',
        vi: 'Ngoài leo núi ra, những môn khác tôi đều không thích.',
      },
    ],
    part1: [
      {
        num: 11,
        zh: '你对什么运动感兴趣？',
        pinyin: 'Nǐ duì shénme yùndòng gǎn xìngqù?',
        vi: 'Bạn hứng thú với môn thể thao nào?',
        correctKey: 'F',
      },
      {
        num: 12,
        zh: '你站在树前面，我给你拍张照。',
        pinyin: 'Nǐ zhàn zài shù qiánmiàn, wǒ gěi nǐ pāi zhāng zhào.',
        vi: 'Bạn đứng trước cái cây đi, tôi chụp cho bạn một tấm ảnh.',
        correctKey: 'C',
      },
      {
        num: 13,
        zh: '我能用你的手机打个电话吗？',
        pinyin: 'Wǒ néng yòng nǐ de shǒujī dǎ gè diànhuà ma?',
        vi: 'Tôi có thể dùng điện thoại của bạn gọi một cuộc không?',
        correctKey: 'A',
      },
      {
        num: 14,
        zh: '终于考完了，你假期要做什么？',
        pinyin: 'Zhōngyú kǎowán le, nǐ jiàqī yào zuò shénme?',
        vi: 'Cuối cùng cũng thi xong rồi, kỳ nghỉ bạn định làm gì?',
        correctKey: 'B',
      },
      {
        num: 15,
        zh: '你在房间里干什么呢？我叫你好几次了。',
        pinyin: 'Nǐ zài fángjiān lǐ gàn shénme ne? Wǒ jiào nǐ hǎo jǐ cì le.',
        vi: 'Bạn đang làm gì trong phòng thế? Tôi gọi bạn mấy lần rồi đấy.',
        correctKey: 'D',
      },
    ],
    part2WordBank: [
      { key: 'A', zh: '总是', pinyin: 'zǒngshì', vi: 'luôn luôn' },
      { key: 'B', zh: '兴趣', pinyin: 'xìngqù', vi: 'hứng thú, sở thích' },
      { key: 'C', zh: '锻炼', pinyin: 'duànliàn', vi: 'rèn luyện' },
      { key: 'D', zh: '照相', pinyin: 'zhàoxiàng', vi: 'chụp ảnh' },
      { key: 'E', zh: '鞋', pinyin: 'xié', vi: 'giày' },
      { key: 'F', zh: '难过', pinyin: 'nánguò', vi: 'buồn bã' },
    ],
    part2: [
      {
        num: 16,
        lines: [
          {
            zh: '假期我们要去海边玩，你有没有（ ）一起去？',
            pinyin: 'Jiàqī wǒmen yào qù hǎibiān wán, nǐ yǒu méiyǒu ( ) yìqǐ qù?',
            vi: 'Kỳ nghỉ chúng tôi định ra biển chơi, bạn có (hứng thú) đi cùng không?',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 17,
        lines: [
          {
            zh: '很久没有（ ）身体了，今天我要出去运动运动。',
            pinyin: 'Hěn jiǔ méiyǒu ( ) shēntǐ le, jīntiān wǒ yào chūqù yùndòng yùndòng.',
            vi: 'Lâu lắm rồi không (rèn luyện) thân thể, hôm nay tôi phải ra ngoài vận động một chút.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 18,
        lines: [
          {
            zh: '前面走过来几个人，我去问问他们能不能帮我们（ ）。',
            pinyin: 'Qiánmiàn zǒu guòlái jǐ gè rén, wǒ qù wènwen tāmen néng bu néng bāng wǒmen ( ).',
            vi: 'Phía trước có mấy người đang đi tới, tôi ra hỏi họ có thể giúp chúng mình (chụp ảnh) không.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 19,
        lines: [
          {
            speaker: 'A',
            zh: '你怎么了？看起来有点儿（ ）。',
            pinyin: 'Nǐ zěnme le? Kànqǐlái yǒudiǎnr ( ).',
            vi: 'Bạn làm sao thế? Trông hơi (buồn).',
          },
          {
            speaker: 'B',
            zh: '今天的考试我考得不太好。',
            pinyin: 'Jīntiān de kǎoshì wǒ kǎo de bú tài hǎo.',
            vi: 'Kỳ thi hôm nay tôi làm bài không tốt lắm.',
          },
        ],
        correctKey: 'F',
      },
      {
        num: 20,
        lines: [
          {
            speaker: 'A',
            zh: '你怎么（ ）吃外卖？',
            pinyin: 'Nǐ zěnme ( ) chī wàimài?',
            vi: 'Sao bạn (luôn) ăn đồ gọi ngoài thế?',
          },
          {
            speaker: 'B',
            zh: '我这几天忙得很，没有时间自己做饭。',
            pinyin: 'Wǒ zhè jǐ tiān máng de hěn, méiyǒu shíjiān zìjǐ zuòfàn.',
            vi: 'Mấy hôm nay tôi bận lắm, không có thời gian tự nấu ăn.',
          },
        ],
        correctKey: 'A',
      },
    ],
    part3: [
      {
        num: 21,
        passageZh: '这些大衣件件都非常好看，我都想买，但一看多少钱，就一件也不想买了。',
        passagePinyin: 'Zhèxiē dàyī jiànjiàn dōu fēicháng hǎokàn, wǒ dōu xiǎng mǎi, dàn yí kàn duōshao qián, jiù yí jiàn yě bù xiǎng mǎi le.',
        passageVi: 'Những chiếc áo khoác này chiếc nào cũng cực kỳ đẹp, tôi đều muốn mua, nhưng vừa nhìn giá tiền thì chẳng muốn mua chiếc nào nữa.',
        questionZh: '他为什么不想买大衣？',
        questionPinyin: 'Tā wèishénme bù xiǎng mǎi dàyī?',
        questionVi: 'Tại sao anh ấy không muốn mua áo khoác?',
        options: [
          { key: 'A', zh: '很难看', pinyin: 'hěn nánkàn', vi: 'Rất xấu' },
          { key: 'B', zh: '太贵了', pinyin: 'tài guì le', vi: 'Quá đắt' },
          { key: 'C', zh: '不需要', pinyin: 'bù xūyào', vi: 'Không cần' },
        ],
        correctKey: 'B',
      },
      {
        num: 22,
        passageZh: '我送给小白一张音乐会的票，她收到票特别高兴。她告诉我，她对音乐非常感兴趣，明年读大学时要学音乐。',
        passagePinyin: 'Wǒ sònggěi Xiǎobái yì zhāng yīnyuèhuì de piào, tā shōudào piào tèbié gāoxìng. Tā gàosu wǒ, tā duì yīnyuè fēicháng gǎn xìngqù, míngnián dú dàxué shí yào xué yīnyuè.',
        passageVi: 'Tôi tặng Tiểu Bạch một tấm vé hòa nhạc, cô ấy nhận được vé thì vô cùng vui mừng. Cô ấy nói với tôi rằng cô ấy rất hứng thú với âm nhạc, sang năm học đại học sẽ học ngành âm nhạc.',
        questionZh: '关于小白，可以知道什么？',
        questionPinyin: 'Guānyú Xiǎobái, kěyǐ zhīdào shénme?',
        questionVi: 'Về Tiểu Bạch, có thể biết điều gì?',
        options: [
          { key: 'A', zh: '喜欢音乐', pinyin: 'xǐhuan yīnyuè', vi: 'Thích âm nhạc' },
          { key: 'B', zh: '正在学习音乐', pinyin: 'zhèngzài xuéxí yīnyuè', vi: 'Đang học âm nhạc' },
          { key: 'C', zh: '买了音乐会的票', pinyin: 'mǎi le yīnyuèhuì de piào', vi: 'Đã mua vé hòa nhạc' },
        ],
        correctKey: 'A',
      },
      {
        num: 23,
        passageZh:
          '上个星期六，我和姐姐一起去爬山，还照了很多照片，有站在树下的，还有坐在地上的。我们想比较一下拍照水平，所以回到家就让妈妈在电脑上看我们的照片，妈妈觉得我照的照片比姐姐的好看，姐姐听了有点儿难过。',
        passagePinyin:
          'Shàng gè xīngqīliù, wǒ hé jiějie yìqǐ qù páshān, hái zhào le hěn duō zhàopiàn, yǒu zhàn zài shùxià de, hái yǒu zuò zài dìshang de. Wǒmen xiǎng bǐjiào yíxià pāizhào shuǐpíng, suǒyǐ huídào jiā jiù ràng māma zài diànnǎo shang kàn wǒmen de zhàopiàn, māma juéde wǒ zhào de zhàopiàn bǐ jiějie de hǎokàn, jiějie tīng le yǒudiǎnr nánguò.',
        passageVi:
          'Thứ Bảy tuần trước, tôi và chị gái cùng đi leo núi, còn chụp rất nhiều ảnh, có tấm đứng dưới gốc cây, có tấm ngồi trên mặt đất. Chúng tôi muốn so xem trình độ chụp ảnh của ai tốt hơn nên về nhà liền nhờ mẹ xem ảnh trên máy tính. Mẹ thấy ảnh tôi chụp đẹp hơn ảnh chị gái, chị gái nghe xong hơi buồn.',
        questionZh: '他和姐姐没有做什么？',
        questionPinyin: 'Tā hé jiějie méiyǒu zuò shénme?',
        questionVi: 'Cậu ấy và chị gái đã KHÔNG làm gì?',
        options: [
          { key: 'A', zh: '爬山', pinyin: 'páshān', vi: 'Leo núi' },
          { key: 'B', zh: '拍照', pinyin: 'pāizhào', vi: 'Chụp ảnh' },
          { key: 'C', zh: '玩电脑', pinyin: 'wán diànnǎo', vi: 'Chơi máy tính' },
        ],
        correctKey: 'C',
      },
      {
        num: 24,
        passageZh:
          '上个星期六，我和姐姐一起去爬山，还照了很多照片，有站在树下的，还有坐在地上的。我们想比较一下拍照水平，所以回到家就让妈妈在电脑上看我们的照片，妈妈觉得我照的照片比姐姐的好看，姐姐听了有点儿难过。',
        passagePinyin:
          'Shàng gè xīngqīliù, wǒ hé jiějie yìqǐ qù páshān, hái zhào le hěn duō zhàopiàn, yǒu zhàn zài shùxià de, hái yǒu zuò zài dìshang de. Wǒmen xiǎng bǐjiào yíxià pāizhào shuǐpíng, suǒyǐ huídào jiā jiù ràng māma zài diànnǎo shang kàn wǒmen de zhàopiàn, māma juéde wǒ zhào de zhàopiàn bǐ jiějie de hǎokàn, jiějie tīng le yǒudiǎnr nánguò.',
        passageVi:
          'Thứ Bảy tuần trước, tôi và chị gái cùng đi leo núi, còn chụp rất nhiều ảnh, có tấm đứng dưới gốc cây, có tấm ngồi trên mặt đất. Chúng tôi muốn so xem trình độ chụp ảnh của ai tốt hơn nên về nhà liền nhờ mẹ xem ảnh trên máy tính. Mẹ thấy ảnh tôi chụp đẹp hơn ảnh chị gái, chị gái nghe xong hơi buồn.',
        questionZh: '妈妈：',
        questionPinyin: 'Māma:',
        questionVi: 'Người mẹ:',
        options: [
          { key: 'A', zh: '也去爬山了', pinyin: 'yě qù páshān le', vi: 'Cũng đi leo núi' },
          { key: 'B', zh: '照了很多照片', pinyin: 'zhào le hěn duō zhàopiàn', vi: 'Chụp rất nhiều ảnh' },
          { key: 'C', zh: '觉得他照的照片好', pinyin: 'juéde tā zhào de zhàopiàn hǎo', vi: 'Thấy ảnh cậu ấy chụp đẹp' },
        ],
        correctKey: 'C',
      },
    ],
  },

  writing: {
    part1: [
      {
        num: 25,
        beforeBlankZh: '你看，太',
        afterBlankZh: '出来了，天气很好，咱们出去走走吧。',
        targetPinyin: 'yáng',
        fullPinyin: 'Nǐ kàn, tàiyáng chūlái le, tiānqì hěn hǎo, zánmen chūqù zǒuzou ba.',
        meaningVi: 'Bạn xem kìa, mặt trời ra rồi, thời tiết đẹp quá, chúng mình ra ngoài đi dạo đi.',
        answerChar: '阳',
      },
      {
        num: 26,
        beforeBlankZh: '在这里，你可以爬',
        afterBlankZh: '，也可以去海里游泳，想干什么就干什么。',
        targetPinyin: 'shān',
        fullPinyin: 'Zài zhèlǐ, nǐ kěyǐ páshān, yě kěyǐ qù hǎi lǐ yóuyǒng, xiǎng gàn shénme jiù gàn shénme.',
        meaningVi: 'Ở đây bạn có thể leo núi, cũng có thể xuống biển bơi lội, muốn làm gì thì làm.',
        answerChar: '山',
      },
      {
        num: 27,
        beforeBlankZh: '今天我',
        afterBlankZh: '到了姐姐的邮件，她告诉了我很多大学里的事情。',
        targetPinyin: 'shōu',
        fullPinyin: 'Jīntiān wǒ shōudào le jiějie de yóujiàn, tā gàosu le wǒ hěn duō dàxué lǐ de shìqing.',
        meaningVi: 'Hôm nay tôi nhận được email của chị gái, chị kể cho tôi rất nhiều chuyện ở trường đại học.',
        answerChar: '收',
      },
    ],
    part2: [
      {
        num: 28,
        givenWord: '锻炼',
        givenWordPinyin: 'duànliàn',
        givenWordVi: 'rèn luyện, tập thể dục',
        crop: { page: 46, x: 116, y: 359, w: 110, h: 89, alt: 'Câu 28: Hai người chạy bộ rèn luyện sức khỏe trong công viên mùa thu' },
        sampleSentenceZh: '他们每天早上都去公园锻炼身体。',
        sampleSentencePinyin: 'Tāmen měitiān zǎoshang dōu qù gōngyuán duànliàn shēntǐ.',
        sampleSentenceVi: 'Sáng nào họ cũng ra công viên tập thể dục.',
      },
      {
        num: 29,
        givenWord: '结束',
        givenWordPinyin: 'jiéshù',
        givenWordVi: 'kết thúc',
        crop: { page: 46, x: 116, y: 490, w: 110, h: 89, alt: 'Câu 29: Khán giả đứng dậy vỗ tay khi buổi diễn kết thúc' },
        sampleSentenceZh: '音乐会结束了，大家都很高兴。',
        sampleSentencePinyin: 'Yīnyuèhuì jiéshù le, dàjiā dōu hěn gāoxìng.',
        sampleSentenceVi: 'Buổi hòa nhạc kết thúc rồi, mọi người đều rất vui.',
      },
      {
        num: 30,
        givenWord: '拍照',
        givenWordPinyin: 'pāizhào',
        givenWordVi: 'chụp ảnh',
        crop: { page: 46, x: 116, y: 622, w: 110, h: 89, alt: 'Câu 30: Cô gái dùng điện thoại chụp ảnh tháp Eiffel' },
        sampleSentenceZh: '她正在用手机拍照。',
        sampleSentencePinyin: 'Tā zhèngzài yòng shǒujī pāizhào.',
        sampleSentenceVi: 'Cô ấy đang dùng điện thoại chụp ảnh.',
      },
    ],
  },
};
