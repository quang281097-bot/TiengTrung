import type { Hsk1WorkbookFullLessonData } from './hsk1WorkbookFullTypes';

/* ============================================================================
 * BÀI 11: 我读大学呢 (Trang 075–083 · Audio 11-1 & 11-2)
 * ============================================================================ */
export const HSK1_WB_L11_DATA: Hsk1WorkbookFullLessonData = {
  lessonNumber: 11,
  imageFolder: 'hsk1-wb-lesson11',
  titleZh: '我读大学呢',
  titlePinyin: 'Wǒ dú dàxué ne',
  titleEn: "I'm studying at university",
  titleVi: 'Tôi đang học đại học',
  pageRange: '075–083',

  classroomAudio: [
    {
      trackLabel: '11-1',
      src: '/audio/hsk1-wb/11-1.mp3',
      titleVi: 'Audio phòng thu gốc SBT Bài 11 · Tiểu Ngữ Giảng Đường: Ngữ âm (Trang 75)',
    },
  ],

  classroomBlocks: [
    {
      id: 'l11-tone-marking',
      badge: '1',
      titleZh: '声调标写',
      titleEn: 'Tone Marking',
      titleVi: 'Đánh dấu thanh điệu (Ngữ âm 1 · Trang 75)',
      descZh: '听录音，给音节标声调，并大声朗读。',
      descVi:
        'Nghe audio 11-1, đánh dấu thanh điệu cho các âm tiết dưới đây và đọc to theo mẫu.',
      tableHeaders: ['Âm tiết đề bài', 'Đáp án thanh điệu chuẩn (Audio 11-1)'],
      tableRows: [
        { col1Zh: '(1) chang', col2Text: 'chàng（唱）', meaningVi: 'hát', speakText: '唱' },
        { col1Zh: '(2) leng', col2Text: 'lěng（冷）', meaningVi: 'lạnh', speakText: '冷' },
        { col1Zh: '(3) hui', col2Text: 'huí（回）', meaningVi: 'về, trở về', speakText: '回' },
        { col1Zh: '(4) shuijiao', col2Text: 'shuìjiào（睡觉）', meaningVi: 'đi ngủ', speakText: '睡觉' },
        { col1Zh: '(5) pingguo', col2Text: 'píngguǒ（苹果）', meaningVi: 'quả táo', speakText: '苹果' },
        { col1Zh: '(6) jidan', col2Text: 'jīdàn（鸡蛋）', meaningVi: 'trứng gà', speakText: '鸡蛋' },
        {
          col1Zh: '(7) daxuesheng',
          col2Text: 'dàxuéshēng（大学生）',
          meaningVi: 'sinh viên đại học',
          speakText: '大学生',
        },
        {
          col1Zh: '(8) dianyingyuan',
          col2Text: 'diànyǐngyuàn（电影院）',
          meaningVi: 'rạp chiếu phim',
          speakText: '电影院',
        },
      ],
    },
    {
      id: 'l11-tone-distinction',
      badge: '2',
      titleZh: '声调辨析',
      titleEn: 'Tone Distinction',
      titleVi: 'Phân biệt thanh điệu (Ngữ âm 2 · Trang 75)',
      descZh: '听录音，选出每组音节里声调不同的一个。',
      descVi:
        'Nghe audio 11-1 và chọn âm tiết/từ có thanh điệu khác với hai âm còn lại trong mỗi nhóm.',
      tableHeaders: ['Nhóm âm tiết (A · B · C)', 'Đáp án khác thanh điệu'],
      tableRows: [
        {
          col1Zh: '(1) A mǎi · B néng · C méi',
          col2Text: 'A mǎi（买）',
          meaningVi: 'Thanh 3 (B néng và C méi đều là thanh 2)',
          speakText: '买',
        },
        {
          col1Zh: '(2) A xīn · B zhēn · C rè',
          col2Text: 'C rè（热）',
          meaningVi: 'Thanh 4 (A xīn và B zhēn đều là thanh 1)',
          speakText: '热',
        },
        {
          col1Zh: '(3) A zuò fàn · B zhèngzài · C xiàbān',
          col2Text: 'C xiàbān（下班）',
          meaningVi: 'Thanh 4 + 1 (A zuò fàn và B zhèngzài đều là thanh 4 + 4)',
          speakText: '下班',
        },
        {
          col1Zh: '(4) A shíjiān · B hǎotīng · C míngtiān',
          col2Text: 'B hǎotīng（好听）',
          meaningVi: 'Thanh 3 + 1 (A shíjiān và C míngtiān đều là thanh 2 + 1)',
          speakText: '好听',
        },
        {
          col1Zh: '(5) A Xīngqītiān · B zhōngxuéshēng · C chūzūchē',
          col2Text: 'B zhōngxuéshēng（中学生）',
          meaningVi: 'Thanh 1 + 2 + 1 (A Xīngqītiān và C chūzūchē đều là 1 + 1 + 1)',
          speakText: '中学生',
        },
      ],
    },
    {
      id: 'l11-characters',
      badge: '汉字',
      titleZh: '汉字书写（四）',
      titleEn: 'Chinese Character Writing (IV)',
      titleVi: 'Luyện viết chữ Hán (4) · Nét móc, bút thuận & Tập chép (Trang 76–77)',
      descZh:
        '1. 学练笔画（横钩、竖钩、斜钩、弯钩、卧钩）；2. 学练笔顺（先外后里，再封口）；3. 抄写字词。',
      descVi:
        'Học 5 nét móc cơ bản, quy tắc bút thuận “ngoài trước trong sau, rồi đóng khung” và luyện viết chữ Hán kèm từ ghép.',
      tableHeaders: ['Nét viết / Quy tắc bút thuận', 'Tên gọi & Chữ mẫu'],
      tableRows: [
        { col1Zh: '乛  横钩', col2Text: 'héng gōu', meaningVi: 'Nét ngang móc', speakText: '横钩' },
        { col1Zh: '亅  竖钩', col2Text: 'shù gōu', meaningVi: 'Nét sổ móc', speakText: '竖钩' },
        { col1Zh: '㇂  斜钩', col2Text: 'xié gōu', meaningVi: 'Nét nghiêng móc', speakText: '斜钩' },
        { col1Zh: '㇁  弯钩', col2Text: 'wān gōu', meaningVi: 'Nét cong móc', speakText: '弯钩' },
        { col1Zh: '㇃  卧钩', col2Text: 'wò gōu', meaningVi: 'Nét nằm móc', speakText: '卧钩' },
        {
          col1Zh: '先外后里，再封口',
          col2Text: '例字：日（rì）',
          meaningVi: 'Quy tắc bút thuận: Ngoài trước trong sau, rồi đóng khung',
          speakText: '日',
        },
      ],
      drillTitleZh: '抄写字词 Character and Word Writing',
      drillTitleVi: 'Tập chép chữ Hán và từ vựng (Trang 77)',
      drills: [
        { display: '买 · 买卖', pinyin: 'mǎi · mǎimài', meaningVi: 'mua · mua bán', speakText: '买卖' },
        { display: '小 · 小学', pinyin: 'xiǎo · xiǎoxué', meaningVi: 'nhỏ · tiểu học', speakText: '小学' },
        { display: '飞 · 飞机', pinyin: 'fēi · fēijī', meaningVi: 'bay · máy bay', speakText: '飞机' },
        { display: '狗 · 小狗', pinyin: 'gǒu · xiǎogǒu', meaningVi: 'chó · chó con', speakText: '小狗' },
        { display: '怎 · 怎么样', pinyin: 'zěn · zěnmeyàng', meaningVi: 'sao · thế nào', speakText: '怎么样' },
        { display: '国 · 中国', pinyin: 'guó · Zhōngguó', meaningVi: 'nước · Trung Quốc', speakText: '中国' },
      ],
    },
  ],

  listeningAudio: {
    trackLabel: '11-2',
    src: '/audio/hsk1-wb/11-2.mp3',
    titleVi: 'Audio phòng thu gốc SBT Bài 11 · Luyện thi mô phỏng: Nghe hiểu Q1–10 (Trang 78–80)',
  },

  listening: {
    part1: [
      {
        num: 1,
        transcriptZh: '在开车',
        transcriptPinyin: 'Zài kāichē',
        transcriptVi: 'Đang lái xe',
        options: [
          {
            key: 'A',
            crop: { page: 78, x: 18.6, y: 56.8, w: 21.8, h: 9.0, alt: 'Cô gái ngồi đọc sách trong ô tô' },
          },
          {
            key: 'B',
            crop: { page: 78, x: 43.5, y: 56.8, w: 21.8, h: 9.0, alt: 'Cô gái xem điện thoại ở ghế sau ô tô' },
          },
          {
            key: 'C',
            crop: { page: 78, x: 68.4, y: 56.8, w: 21.8, h: 9.0, alt: 'Người đàn ông đang lái xe ô tô' },
          },
        ],
        correctKey: 'C',
      },
      {
        num: 2,
        transcriptZh: '真高兴',
        transcriptPinyin: 'Zhēn gāoxìng',
        transcriptVi: 'Thật vui mừng',
        options: [
          {
            key: 'A',
            crop: { page: 78, x: 18.6, y: 69.9, w: 21.8, h: 9.0, alt: 'Người đàn ông căng thẳng ôm đầu' },
          },
          {
            key: 'B',
            crop: { page: 78, x: 43.5, y: 69.9, w: 21.8, h: 9.0, alt: 'Hai cậu bé cười nói rất vui vẻ' },
          },
          {
            key: 'C',
            crop: { page: 78, x: 68.4, y: 69.9, w: 21.8, h: 9.0, alt: 'Cô gái trông có vẻ bực bội' },
          },
        ],
        correctKey: 'B',
      },
      {
        num: 3,
        transcriptZh: '读大学',
        transcriptPinyin: 'Dú dàxué',
        transcriptVi: 'Học đại học',
        options: [
          {
            key: 'A',
            crop: { page: 78, x: 18.6, y: 83.0, w: 21.8, h: 9.0, alt: 'Hai bạn nhỏ đang vẽ tranh tại bàn' },
          },
          {
            key: 'B',
            crop: { page: 78, x: 43.5, y: 83.0, w: 21.8, h: 9.0, alt: 'Người mẹ hướng dẫn bé học cùng máy tính' },
          },
          {
            key: 'C',
            crop: { page: 78, x: 68.4, y: 83.0, w: 21.8, h: 9.0, alt: 'Nhóm sinh viên đại học học tập trong thư viện' },
          },
        ],
        correctKey: 'C',
      },
    ],

    part2: [
      {
        num: 4,
        promptZh: '弟弟和小朋友们正在做什么呢？',
        promptPinyin: 'Dìdi hé xiǎopéngyoumen zhèngzài zuò shénme ne?',
        promptVi: 'Em trai và các bạn nhỏ đang làm gì thế?',
        options: [
          { key: 'A', zh: '不吃午饭', pinyin: 'bù chī wǔfàn', vi: 'Không ăn cơm trưa' },
          { key: 'B', zh: '在外边玩', pinyin: 'zài wàibian wán', vi: 'Đang chơi ở bên ngoài' },
          { key: 'C', zh: '水果便宜', pinyin: 'shuǐguǒ piányi', vi: 'Hoa quả rẻ' },
        ],
        correctKey: 'B',
      },
      {
        num: 5,
        promptZh: '喂，你到没到饭店呢？',
        promptPinyin: 'Wèi, nǐ dào méi dào fàndiàn ne?',
        promptVi: 'Alô, bạn đã đến nhà hàng chưa?',
        options: [
          { key: 'A', zh: '能到', pinyin: 'néng dào', vi: 'Có thể đến' },
          { key: 'B', zh: '想去呢', pinyin: 'xiǎng qù ne', vi: 'Đang muốn đi' },
          { key: 'C', zh: '没到呢', pinyin: 'méi dào ne', vi: 'Vẫn chưa đến' },
        ],
        correctKey: 'C',
      },
    ],

    part3Pictures: [
      {
        key: 'A',
        crop: { page: 79, x: 23.0, y: 63.3, w: 20.5, h: 9.0, alt: 'Hai người bắt tay chào nhau' },
        captionVi: 'Hai người bắt tay chào hỏi (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 79, x: 63.0, y: 63.1, w: 20.5, h: 9.1, alt: 'Em bé đang ngủ say' },
        captionVi: 'Em bé đang ngủ',
      },
      {
        key: 'C',
        crop: { page: 79, x: 22.3, y: 75.3, w: 21.8, h: 9.0, alt: 'Nam sinh viên đại học ôm sách mỉm cười' },
        captionVi: 'Nam sinh viên đại học cầm sách',
      },
      {
        key: 'D',
        crop: { page: 79, x: 63.1, y: 75.2, w: 21.8, h: 9.0, alt: 'Bên trong một cửa hàng quần áo' },
        captionVi: 'Cửa hàng bán quần áo',
      },
    ],

    part3: [
      {
        num: 6,
        lines: [
          {
            speaker: '男',
            zh: '我去看电影，你去不去？',
            pinyin: 'Wǒ qù kàn diànyǐng, nǐ qù bu qù?',
            vi: 'Tôi đi xem phim, bạn có đi không?',
          },
          {
            speaker: '女',
            zh: '我今天不去，我要去商店买衣服。',
            pinyin: 'Wǒ jīntiān bú qù, wǒ yào qù shāngdiàn mǎi yīfu.',
            vi: 'Hôm nay tôi không đi, tôi muốn đi cửa hàng mua quần áo.',
          },
        ],
        correctKey: 'D',
      },
      {
        num: 7,
        lines: [
          {
            speaker: '女',
            zh: '请问，你在读大学吗？',
            pinyin: 'Qǐngwèn, nǐ zài dú dàxué ma?',
            vi: 'Xin hỏi, bạn đang học đại học à?',
          },
          {
            speaker: '男',
            zh: '对，我是大学生。',
            pinyin: 'Duì, wǒ shì dàxuéshēng.',
            vi: 'Đúng vậy, tôi là sinh viên đại học.',
          },
        ],
        correctKey: 'C',
      },
      {
        num: 8,
        lines: [
          {
            speaker: '男',
            zh: '弟弟在做什么呢？',
            pinyin: 'Dìdi zài zuò shénme ne?',
            vi: 'Em trai đang làm gì thế?',
          },
          {
            speaker: '女',
            zh: '他在睡觉呢。',
            pinyin: 'Tā zài shuìjiào ne.',
            vi: 'Em ấy đang ngủ đấy.',
          },
        ],
        correctKey: 'B',
      },
    ],

    part4: [
      {
        num: 9,
        promptZh: '妹妹对我说，她要去外边玩儿。',
        promptPinyin: 'Mèimei duì wǒ shuō, tā yào qù wàibian wánr.',
        promptVi: 'Em gái nói với tôi rằng em ấy muốn ra ngoài chơi.',
        questionZh: '说话人的妹妹要去哪儿？',
        questionPinyin: 'Shuōhuàrén de mèimei yào qù nǎr?',
        questionVi: 'Em gái của người nói muốn đi đâu?',
        options: [
          { key: 'A', zh: '超市', pinyin: 'chāoshì', vi: 'Siêu thị' },
          { key: 'B', zh: '外边', pinyin: 'wàibian', vi: 'Bên ngoài' },
          { key: 'C', zh: '房间里', pinyin: 'fángjiān li', vi: 'Trong phòng' },
        ],
        correctKey: 'B',
      },
      {
        num: 10,
        promptZh: '这家饭店在超市的后边。',
        promptPinyin: 'Zhè jiā fàndiàn zài chāoshì de hòubian.',
        promptVi: 'Nhà hàng này ở phía sau siêu thị.',
        questionZh: '饭店在哪儿？',
        questionPinyin: 'Fàndiàn zài nǎr?',
        questionVi: 'Nhà hàng ở đâu?',
        options: [
          { key: 'A', zh: '学校后边', pinyin: 'xuéxiào hòubian', vi: 'Phía sau trường học' },
          { key: 'B', zh: '超市前边', pinyin: 'chāoshì qiánbian', vi: 'Phía trước siêu thị' },
          { key: 'C', zh: '超市后边', pinyin: 'chāoshì hòubian', vi: 'Phía sau siêu thị' },
        ],
        correctKey: 'C',
      },
    ],
  },

  reading: {
    part1Pictures: [
      {
        key: 'A',
        crop: { page: 81, x: 26.2, y: 22.5, w: 12.6, h: 9.1, alt: 'Cô gái đang đọc sách' },
        captionVi: 'Cô gái đang đọc sách (Ví dụ)',
      },
      {
        key: 'B',
        crop: { page: 81, x: 62.3, y: 22.5, w: 21.8, h: 9.1, alt: 'Mẹ nói chuyện với cậu bé đeo ba lô không muốn đi học' },
        captionVi: 'Mẹ dỗ cậu bé không muốn đi học',
      },
      {
        key: 'C',
        crop: { page: 81, x: 21.3, y: 34.7, w: 21.8, h: 9.1, alt: 'Người mẹ đang nấu cơm trong bếp cùng con gái' },
        captionVi: 'Mẹ đang nấu cơm trong bếp',
      },
      {
        key: 'D',
        crop: { page: 81, x: 62.3, y: 34.6, w: 21.8, h: 9.1, alt: 'Nhóm bạn đang cắm trại vui chơi ngoài trời' },
        captionVi: 'Nhóm bạn đi chơi cắm trại bên ngoài',
      },
    ],

    part1: [
      {
        num: 11,
        sentenceZh: '妈妈正在做饭呢。',
        sentencePinyin: 'Māma zhèngzài zuò fàn ne.',
        sentenceVi: 'Mẹ đang nấu cơm đấy.',
        correctKey: 'C',
      },
      {
        num: 12,
        sentenceZh: '你今天不想去学校吗？',
        sentencePinyin: 'Nǐ jīntiān bù xiǎng qù xuéxiào ma?',
        sentenceVi: 'Hôm nay con không muốn đi học à?',
        correctKey: 'B',
      },
      {
        num: 13,
        sentenceZh: '我和朋友们在外边玩呢。',
        sentencePinyin: 'Wǒ hé péngyoumen zài wàibian wán ne.',
        sentenceVi: 'Tôi và các bạn đang chơi ở bên ngoài đấy.',
        correctKey: 'D',
      },
    ],

    part2Options: [
      { key: 'A', zh: '不，我坐出租车。', pinyin: 'Bù, wǒ zuò chūzūchē.', vi: 'Không, tôi đi taxi.' },
      { key: 'B', zh: '非常忙。', pinyin: 'Fēicháng máng.', vi: 'Vô cùng bận.' },
      { key: 'C', zh: '没有，我在开车呢。', pinyin: 'Méiyǒu, wǒ zài kāichē ne.', vi: 'Không có, tôi đang lái xe đấy.' },
      { key: 'D', zh: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', vi: 'Vâng, cảm ơn!' },
    ],

    part2: [
      {
        num: 14,
        zh: '你开车去吗？',
        pinyin: 'Nǐ kāichē qù ma?',
        vi: 'Bạn lái xe đi à?',
        correctKey: 'A',
      },
      {
        num: 15,
        zh: '你们学习忙不忙？',
        pinyin: 'Nǐmen xuéxí máng bu máng?',
        vi: 'Việc học của các bạn có bận không?',
        correctKey: 'B',
      },
      {
        num: 16,
        zh: '你在吃午饭吗？',
        pinyin: 'Nǐ zài chī wǔfàn ma?',
        vi: 'Bạn đang ăn cơm trưa à?',
        correctKey: 'C',
      },
    ],

    part3Options: [
      { key: 'A', zh: '找', pinyin: 'zhǎo', vi: 'tìm' },
      { key: 'B', zh: '睡觉', pinyin: 'shuìjiào', vi: 'ngủ' },
      { key: 'C', zh: '名字', pinyin: 'míngzi', vi: 'tên' },
    ],

    part3: [
      {
        num: 17,
        lines: [
          {
            zh: '弟弟没起床，还在（ ）呢。',
            pinyin: 'Dìdi méi qǐchuáng, hái zài ( ) ne.',
            vi: 'Em trai chưa dậy, vẫn còn đang ( ) đấy.',
          },
        ],
        correctKey: 'B',
      },
      {
        num: 18,
        lines: [
          {
            speaker: '男',
            zh: '喂，你到没到饭店呢？',
            pinyin: 'Wèi, nǐ dào méi dào fàndiàn ne?',
            vi: 'Alô, bạn đã đến nhà hàng chưa?',
          },
          {
            speaker: '女',
            zh: '没到呢，我正在（ ）饭店在哪里呢。',
            pinyin: 'Méi dào ne, wǒ zhèngzài ( ) fàndiàn zài nǎlǐ ne.',
            vi: 'Chưa đến đâu, tôi đang ( ) xem nhà hàng ở đâu đây.',
          },
        ],
        correctKey: 'A',
      },
    ],

    part4: [
      {
        num: 19,
        passageZh: '我姐姐今年20岁，正在读大学呢，她学医。',
        passagePinyin: 'Wǒ jiějie jīnnián èrshí suì, zhèngzài dú dàxué ne, tā xué yī.',
        passageVi: 'Chị gái tôi năm nay 20 tuổi, đang học đại học, chị ấy học ngành y.',
        questionZh: '说话人的姐姐是：',
        questionPinyin: 'Shuōhuàrén de jiějie shì:',
        questionVi: 'Chị gái của người nói là:',
        options: [
          { key: 'A', zh: '老师', pinyin: 'lǎoshī', vi: 'Giáo viên' },
          { key: 'B', zh: '医生', pinyin: 'yīshēng', vi: 'Bác sĩ' },
          { key: 'C', zh: '大学生', pinyin: 'dàxuéshēng', vi: 'Sinh viên đại học' },
        ],
        correctKey: 'C',
      },
      {
        num: 20,
        passageZh: '我明天有事，要去学校找老师，不知道老师在不在。',
        passagePinyin: 'Wǒ míngtiān yǒu shì, yào qù xuéxiào zhǎo lǎoshī, bù zhīdào lǎoshī zài bu zài.',
        passageVi: 'Ngày mai tôi có việc, cần đến trường tìm thầy/cô giáo, không biết thầy/cô có ở đó không.',
        questionZh: '说话人明天要去学校见：',
        questionPinyin: 'Shuōhuàrén míngtiān yào qù xuéxiào jiàn:',
        questionVi: 'Ngày mai người nói cần đến trường gặp:',
        options: [
          { key: 'A', zh: '朋友', pinyin: 'péngyou', vi: 'Bạn bè' },
          { key: 'B', zh: '学生', pinyin: 'xuéshēng', vi: 'Học sinh' },
          { key: 'C', zh: '老师', pinyin: 'lǎoshī', vi: 'Thầy/cô giáo' },
        ],
        correctKey: 'C',
      },
    ],
  },
};
