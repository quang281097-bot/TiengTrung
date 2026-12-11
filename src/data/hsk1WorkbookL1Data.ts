import type { CropRect } from './hsk1Lesson1Data';

export const HSK1_WB_L1_PAGE_WIDTH = 978;
export const HSK1_WB_L1_PAGE_HEIGHT = 1417.5;

export type WbSyllableRow = {
  initial: string;
  final: string;
  toneMark: string;
  syllable: string;
  exampleChar: string;
  meaningVi: string;
};

export type WbPictureCard = {
  id: string;
  pinyin: string;
  hanzi: string;
  meaningVi: string;
  crop: CropRect;
};

export type WbDrillSyllable = {
  pinyin: string;
  speakChar: string;
};

export type WbInitialDictationItem = {
  id: string;
  finalDisplay: string;
  answerInitial: string;
  fullPinyin: string;
  speakChar: string;
};

export type WbFinalDictationItem = {
  id: string;
  initialDisplay: string;
  answerFinal: string;
  acceptedFinals: string[];
  fullPinyin: string;
  speakChar: string;
};

export type WbToneDictationItem = {
  id: string;
  baseSyllable: string;
  toneOptions: [string, string, string, string]; // tone 1, 2, 3, 4 display
  correctTone: 1 | 2 | 3 | 4;
  speakChar: string;
};

export type WbDialogueOption = {
  num: 1 | 2 | 3;
  badge: '①' | '②' | '③';
  lineAZh: string;
  lineAPinyin: string;
  lineAVi: string;
  lineBZh: string;
  lineBPinyin: string;
  lineBVi: string;
};

export type WbDialoguePictureItem = {
  id: string;
  label: string;
  crop: CropRect;
  correctDialogueNum: 1 | 2 | 3;
  explanationVi: string;
};

export const HSK1_WB_L1_DATA = {
  lessonNumber: 1,
  titleZh: 'AI小语，你好！',
  titlePinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
  titleEn: 'Hello, AI Xiaoyu!',
  titleVi: 'Bài tập Sách bài tập Bài 1 · 新HSK教程 1 学练手册 (Trang 001–004)',
  pageRange: '001–004',

  /* ===================== 一、语音 (Pronunciation · 1-1) ===================== */
  pronunciation: {
    trackLabel: '1-1',
    audioSrc: '/audio/hsk1-wb/1-1.mp3',
    audioTitleVi: 'Audio phòng thu gốc SBT Bài 1 · Phần 1: Ngữ âm (Trang 1–3)',
    part1Syllables: {
      titleZh: '汉语音节',
      titleEn: 'Chinese Syllables',
      titleVi: 'Âm tiết tiếng Trung',
      descZh:
        '汉语一个汉字通常对应一个音节，汉语音节一般由声母、韵母和声调组成，有时由韵母和声调组成。例如：',
      descEn:
        'In Chinese, each character typically corresponds to one syllable. A Chinese character-syllable generally consists of an initial, a final, and a tone, though sometimes it contains only a final and a tone. For example:',
      descVi:
        'Trong tiếng Trung, mỗi chữ Hán thường ứng với một âm tiết. Một âm tiết thường gồm Thanh mẫu, Vận mẫu và Thanh điệu, đôi khi chỉ gồm Vận mẫu và Thanh điệu. Ví dụ:',
      tableRows: [
        { initial: 'b', final: 'a', toneMark: 'ˉ', syllable: 'bā', exampleChar: '八', meaningVi: 'số 8' },
        { initial: 'b', final: 'a', toneMark: 'ˊ', syllable: 'bá', exampleChar: '拔', meaningVi: 'nhổ, kéo' },
        { initial: 'b', final: 'a', toneMark: 'ˇ', syllable: 'bǎ', exampleChar: '把', meaningVi: 'nắm, cầm' },
        { initial: 'b', final: 'a', toneMark: 'ˋ', syllable: 'bà', exampleChar: '爸', meaningVi: 'bố, ba' },
        { initial: '', final: 'a', toneMark: 'ˉ', syllable: 'ā', exampleChar: '阿', meaningVi: 'a (tiền tố xưng hô)' },
        { initial: '', final: 'a', toneMark: 'ˊ', syllable: 'á', exampleChar: '啊', meaningVi: 'á (thán từ)' },
      ] as WbSyllableRow[],
      pictureInstructionZh: '看图片，先跟读音节，再大声朗读。',
      pictureInstructionEn: 'Look at the pictures, listen and repeat the syllables, then read aloud.',
      pictureInstructionVi: 'Nhìn hình ảnh, nghe và lặp lại âm tiết, sau đó đọc to (đủ 8 từ trang 001–002):',
      pictures: [
        {
          id: 'wb1-p1-cha',
          pinyin: 'chá',
          hanzi: '茶',
          meaningVi: 'trà',
          crop: { page: 1, x: 15.2, y: 80.2, w: 17.8, h: 10.2, alt: 'Trà (茶 chá)' },
        },
        {
          id: 'wb1-p1-gou',
          pinyin: 'gǒu',
          hanzi: '狗',
          meaningVi: 'chó',
          crop: { page: 1, x: 34.4, y: 80.2, w: 17.8, h: 10.2, alt: 'Chó (狗 gǒu)' },
        },
        {
          id: 'wb1-p1-mao',
          pinyin: 'māo',
          hanzi: '猫',
          meaningVi: 'mèo',
          crop: { page: 1, x: 53.6, y: 80.2, w: 17.8, h: 10.2, alt: 'Mèo (猫 māo)' },
        },
        {
          id: 'wb1-p1-cai',
          pinyin: 'cài',
          hanzi: '菜',
          meaningVi: 'rau / món ăn',
          crop: { page: 1, x: 72.8, y: 80.2, w: 17.8, h: 10.2, alt: 'Rau củ (菜 cài)' },
        },
        {
          id: 'wb1-p2-beizi',
          pinyin: 'bēizi',
          hanzi: '杯子',
          meaningVi: 'cốc, ly',
          crop: { page: 2, x: 16.5, y: 7.2, w: 17.2, h: 10.2, alt: 'Cốc (杯子 bēizi)' },
        },
        {
          id: 'wb1-p2-xuesheng',
          pinyin: 'xuéshēng',
          hanzi: '学生',
          meaningVi: 'học sinh',
          crop: { page: 2, x: 35.6, y: 7.2, w: 17.2, h: 10.2, alt: 'Học sinh (学生 xuéshēng)' },
        },
        {
          id: 'wb1-p2-laoshi',
          pinyin: 'lǎoshī',
          hanzi: '老师',
          meaningVi: 'giáo viên',
          crop: { page: 2, x: 54.6, y: 7.2, w: 17.2, h: 10.2, alt: 'Giáo viên (老师 lǎoshī)' },
        },
        {
          id: 'wb1-p2-jidan',
          pinyin: 'jīdàn',
          hanzi: '鸡蛋',
          meaningVi: 'trứng gà',
          crop: { page: 2, x: 73.6, y: 7.2, w: 17.2, h: 10.2, alt: 'Trứng gà (鸡蛋 jīdàn)' },
        },
      ] as WbPictureCard[],
    },

    part2InitialsFinals: {
      titleZh: '声母和韵母（1）',
      titleEn: 'Initials and Finals (1)',
      titleVi: 'Thanh mẫu và Vận mẫu (1)',
      rulesZh: [
        '汉语声母和韵母拼合组成音节，但是声母和韵母不是都能相拼的。',
        '在下方表格的部分声母中，除了声母“n、l”，其他声母都不能和韵母“ü”及“ü”开头的韵母相拼。另外，声母“b、p、f”不和韵母“e”相拼；声母“f、g、k、h”不和韵母“i”相拼。',
        '韵母“er”不和任何声母相拼，而是单独作为一个音节。',
      ],
      rulesVi: [
        'Thanh mẫu và vận mẫu ghép với nhau tạo thành âm tiết, nhưng không phải thanh mẫu và vận mẫu nào cũng ghép được với nhau.',
        'Trong bảng dưới đây, ngoại trừ “n, l”, các thanh mẫu khác không ghép với “ü” và các vận mẫu bắt đầu bằng “ü”. Ngoài ra, “b, p, f” không ghép với “e”; “f, g, k, h” không ghép với “i”.',
        'Vận mẫu “er” không ghép với bất kỳ thanh mẫu nào mà đứng độc lập tạo thành một âm tiết.',
      ],
      instructionZh: '先跟读声母和韵母，再大声朗读。',
      instructionEn: 'Listen and repeat the initials and finals, then read aloud.',
      instructionVi: 'Nghe và lặp lại các thanh mẫu và vận mẫu, sau đó đọc to (bấm từng ô để nghe):',
      initialRows: [
        [
          { label: 'b', speakChar: '波' },
          { label: 'p', speakChar: '坡' },
          { label: 'm', speakChar: '摸' },
          { label: 'f', speakChar: '佛' },
        ],
        [
          { label: 'd', speakChar: '得' },
          { label: 't', speakChar: '特' },
          { label: 'n', speakChar: '呢' },
          { label: 'l', speakChar: '勒' },
        ],
        [
          { label: 'g', speakChar: '哥' },
          { label: 'k', speakChar: '科' },
          { label: 'h', speakChar: '喝' },
        ],
      ],
      finalRows: [
        [
          { label: 'a', speakChar: '阿' },
          { label: 'o', speakChar: '哦' },
          { label: 'e', speakChar: '鹅' },
          { label: 'i [i]', speakChar: '衣' },
          { label: 'u', speakChar: '乌' },
          { label: 'er', speakChar: '儿' },
        ],
        [
          { label: 'ai', speakChar: '哀' },
          { label: 'ei', speakChar: '诶' },
          { label: 'ao', speakChar: '熬' },
          { label: 'ou', speakChar: '欧' },
        ],
        [
          { label: 'an', speakChar: '安' },
          { label: 'en', speakChar: '恩' },
        ],
        [
          { label: 'ang', speakChar: '昂' },
          { label: 'eng', speakChar: '鞥' },
          { label: 'ong', speakChar: '翁' },
        ],
      ],
    },

    part3Tones: {
      titleZh: '声调',
      titleEn: 'Tones',
      titleVi: 'Thanh điệu (4 thanh cơ bản)',
      descZh:
        '汉语有4个基本声调，包括第一声（55）、第二声（35）、第三声（214）和第四声（51），也称一声、二声、三声、四声。声调要标在韵母的主要元音上。声调不同，意义也不同。',
      descEn:
        'There are four basic tones in Chinese: the first tone (55), the second tone (35), the third tone (214), and the fourth tone (51). Tone marks are placed above the main vowel of the final. Different tones can change the meaning of a syllable.',
      descVi:
        'Tiếng Trung có 4 thanh điệu cơ bản: Thanh 1 (55 — cao đều), Thanh 2 (35 — lên cao), Thanh 3 (214 — xuống rồi lên), Thanh 4 (51 — dứt khoát đi xuống). Dấu thanh đánh trên nguyên âm chính của vận mẫu; khác thanh điệu sẽ khác nghĩa.',
      toneChartCrop: {
        page: 3,
        x: 13.5,
        y: 6.2,
        w: 77.5,
        h: 13.8,
        alt: 'Biểu đồ cao độ 4 thanh điệu tiếng Trung (55, 35, 214, 51)',
      } as CropRect,
      drillInstructionZh: '先跟读音节，再大声朗读。',
      drillInstructionEn: 'Listen and repeat the syllables, then read aloud.',
      drillInstructionVi: 'Nghe và lặp lại đủ 19 âm tiết theo 4 thanh điệu, sau đó đọc to:',
      drillRows: [
        [
          { pinyin: 'ā', speakChar: '阿' },
          { pinyin: 'á', speakChar: '啊' },
          { pinyin: 'ǎ', speakChar: '啊' },
          { pinyin: 'à', speakChar: '啊' },
        ],
        [
          { pinyin: 'ē', speakChar: '阿' },
          { pinyin: 'é', speakChar: '鹅' },
          { pinyin: 'ě', speakChar: '恶' },
          { pinyin: 'è', speakChar: '饿' },
        ],
        [
          null,
          { pinyin: 'ér', speakChar: '儿' },
          { pinyin: 'ěr', speakChar: '耳' },
          { pinyin: 'èr', speakChar: '二' },
        ],
        [
          { pinyin: 'dā', speakChar: '搭' },
          { pinyin: 'dá', speakChar: '答' },
          { pinyin: 'dǎ', speakChar: '打' },
          { pinyin: 'dà', speakChar: '大' },
        ],
        [
          { pinyin: 'kē', speakChar: '科' },
          { pinyin: 'ké', speakChar: '咳' },
          { pinyin: 'kě', speakChar: '可' },
          { pinyin: 'kè', speakChar: '课' },
        ],
      ] as (WbDrillSyllable | null)[][],
      pictureInstructionZh: '看图片，先跟读音节，再大声朗读。',
      pictureInstructionEn: 'Look at the pictures, listen and repeat the syllables, then read aloud.',
      pictureInstructionVi: 'Nhìn hình ảnh, nghe và lặp lại đủ 12 từ vựng (trang 003), sau đó đọc to:',
      pictures: [
        {
          id: 'wb1-p3-kou',
          pinyin: 'kǒu',
          hanzi: '口',
          meaningVi: 'miệng',
          crop: { page: 3, x: 15.2, y: 48.2, w: 17.5, h: 10.0, alt: 'Miệng (口 kǒu)' },
        },
        {
          id: 'wb1-p3-fan',
          pinyin: 'fàn',
          hanzi: '饭',
          meaningVi: 'cơm',
          crop: { page: 3, x: 34.2, y: 48.2, w: 17.5, h: 10.0, alt: 'Cơm (饭 fàn)' },
        },
        {
          id: 'wb1-p3-he',
          pinyin: 'hē',
          hanzi: '喝',
          meaningVi: 'uống',
          crop: { page: 3, x: 53.2, y: 48.2, w: 17.5, h: 10.0, alt: 'Uống (喝 hē)' },
        },
        {
          id: 'wb1-p3-er',
          pinyin: 'èr',
          hanzi: '二',
          meaningVi: 'số hai',
          crop: { page: 3, x: 72.2, y: 48.2, w: 17.5, h: 10.0, alt: 'Số 2 (二 èr)' },
        },
        {
          id: 'wb1-p3-nihao',
          pinyin: 'nǐ hǎo',
          hanzi: '你好',
          meaningVi: 'xin chào',
          crop: { page: 3, x: 15.2, y: 64.2, w: 17.5, h: 10.0, alt: 'Xin chào (你好 nǐ hǎo)' },
        },
        {
          id: 'wb1-p3-pengyou',
          pinyin: 'péngyou',
          hanzi: '朋友',
          meaningVi: 'bạn bè',
          crop: { page: 3, x: 34.2, y: 64.2, w: 17.5, h: 10.0, alt: 'Bạn bè (朋友 péngyou)' },
        },
        {
          id: 'wb1-p3-mianbao',
          pinyin: 'miànbāo',
          hanzi: '面包',
          meaningVi: 'bánh mì',
          crop: { page: 3, x: 53.2, y: 64.2, w: 17.5, h: 10.0, alt: 'Bánh mì (面包 miànbāo)' },
        },
        {
          id: 'wb1-p3-meimei',
          pinyin: 'mèimei',
          hanzi: '妹妹',
          meaningVi: 'em gái',
          crop: { page: 3, x: 72.2, y: 64.2, w: 17.5, h: 10.0, alt: 'Em gái (妹妹 mèimei)' },
        },
        {
          id: 'wb1-p3-fangjian',
          pinyin: 'fángjiān',
          hanzi: '房间',
          meaningVi: 'căn phòng',
          crop: { page: 3, x: 15.2, y: 80.2, w: 17.5, h: 10.0, alt: 'Căn phòng (房间 fángjiān)' },
        },
        {
          id: 'wb1-p3-baitian',
          pinyin: 'báitiān',
          hanzi: '白天',
          meaningVi: 'ban ngày',
          crop: { page: 3, x: 34.2, y: 80.2, w: 17.5, h: 10.0, alt: 'Ban ngày (白天 báitiān)' },
        },
        {
          id: 'wb1-p3-fandian',
          pinyin: 'fàndiàn',
          hanzi: '饭店',
          meaningVi: 'nhà hàng / khách sạn',
          crop: { page: 3, x: 53.2, y: 80.2, w: 17.5, h: 10.0, alt: 'Nhà hàng (饭店 fàndiàn)' },
        },
        {
          id: 'wb1-p3-diannao',
          pinyin: 'diànnǎo',
          hanzi: '电脑',
          meaningVi: 'máy tính',
          crop: { page: 3, x: 72.2, y: 80.2, w: 17.5, h: 10.0, alt: 'Máy tính (电脑 diànnǎo)' },
        },
      ] as WbPictureCard[],
    },
  },

  /* ===================== 二、听读练 (Listen, Read, and Practice · 1-2, p. 004) ===================== */
  practice: {
    trackLabel: '1-2',
    audioSrc: '/audio/hsk1-wb/1-2.mp3',
    audioTitleVi: 'Audio phòng thu gốc SBT Bài 1 · Phần 2: Nghe, đọc và luyện tập (Trang 4)',
    ex1ReadAloud: {
      titleZh: '听录音，朗读音节。',
      titleEn: 'Listen and read the syllables aloud.',
      titleVi: 'Bài 1 · Nghe phát âm và đọc to đủ 32 âm tiết (2 bảng × 4 hàng):',
      leftTable: [
        [
          { pinyin: 'mō', speakChar: '摸' },
          { pinyin: 'mó', speakChar: '磨' },
          { pinyin: 'mǒ', speakChar: '抹' },
          { pinyin: 'mò', speakChar: '末' },
        ],
        [
          { pinyin: 'fū', speakChar: '夫' },
          { pinyin: 'fú', speakChar: '福' },
          { pinyin: 'fǔ', speakChar: '府' },
          { pinyin: 'fù', speakChar: '父' },
        ],
        [
          { pinyin: 'dī', speakChar: '低' },
          { pinyin: 'dí', speakChar: '敌' },
          { pinyin: 'dǐ', speakChar: '底' },
          { pinyin: 'dì', speakChar: '弟' },
        ],
        [
          { pinyin: 'tāo', speakChar: '涛' },
          { pinyin: 'táo', speakChar: '桃' },
          { pinyin: 'tǎo', speakChar: '讨' },
          { pinyin: 'tào', speakChar: '套' },
        ],
      ] as WbDrillSyllable[][],
      rightTable: [
        [
          { pinyin: 'lōu', speakChar: '搂' },
          { pinyin: 'lóu', speakChar: '楼' },
          { pinyin: 'lǒu', speakChar: '篓' },
          { pinyin: 'lòu', speakChar: '漏' },
        ],
        [
          { pinyin: 'hān', speakChar: '酣' },
          { pinyin: 'hán', speakChar: '寒' },
          { pinyin: 'hǎn', speakChar: '喊' },
          { pinyin: 'hàn', speakChar: '汉' },
        ],
        [
          { pinyin: 'pāng', speakChar: '乓' },
          { pinyin: 'páng', speakChar: '旁' },
          { pinyin: 'pǎng', speakChar: '膀' },
          { pinyin: 'pàng', speakChar: '胖' },
        ],
        [
          { pinyin: 'gēn', speakChar: '跟' },
          { pinyin: 'gén', speakChar: '哏' },
          { pinyin: 'gěn', speakChar: '艮' },
          { pinyin: 'gèn', speakChar: '亘' },
        ],
      ] as WbDrillSyllable[][],
    },

    ex2WriteInitials: {
      titleZh: '听录音，写出听到的声母并大声朗读。',
      titleEn: 'Listen, write down the initials you hear, then read aloud.',
      titleVi: 'Bài 2 · Nghe băng 1-2 (hoặc bấm loa từng ô), điền thanh mẫu (b, p, m, f, d, t, n, l, g, k, h) và đọc to (đủ 15 câu):',
      items: [
        { id: 'init-1', finalDisplay: 'à', answerInitial: 'd', fullPinyin: 'dà', speakChar: '大' },
        { id: 'init-2', finalDisplay: 'ěi', answerInitial: 'g', fullPinyin: 'gěi', speakChar: '给' },
        { id: 'init-3', finalDisplay: 'án', answerInitial: 'p', fullPinyin: 'pán', speakChar: '盘' },
        { id: 'init-4', finalDisplay: 'ù', answerInitial: 'b', fullPinyin: 'bù', speakChar: '不' },
        { id: 'init-5', finalDisplay: 'ǎi', answerInitial: 'm', fullPinyin: 'mǎi', speakChar: '买' },
        { id: 'init-6', finalDisplay: 'ěng', answerInitial: 'l', fullPinyin: 'lěng', speakChar: '冷' },
        { id: 'init-7', finalDisplay: 'ó', answerInitial: 'f', fullPinyin: 'fó', speakChar: '佛' },
        { id: 'init-8', finalDisplay: 'ǎo', answerInitial: 'h', fullPinyin: 'hǎo', speakChar: '好' },
        { id: 'init-9', finalDisplay: 'óng', answerInitial: 't', fullPinyin: 'tóng', speakChar: '同' },
        { id: 'init-10', finalDisplay: 'ěn', answerInitial: 'h', fullPinyin: 'hěn', speakChar: '很' },
        { id: 'init-11', finalDisplay: 'ān', answerInitial: 'b', fullPinyin: 'bān', speakChar: '班' },
        { id: 'init-12', finalDisplay: 'ōu', answerInitial: 'd', fullPinyin: 'dōu', speakChar: '都' },
        { id: 'init-13', finalDisplay: 'è', answerInitial: 'k', fullPinyin: 'kè', speakChar: '课' },
        { id: 'init-14', finalDisplay: 'ǐ', answerInitial: 'n', fullPinyin: 'nǐ', speakChar: '你' },
        { id: 'init-15', finalDisplay: 'áng', answerInitial: 'm', fullPinyin: 'máng', speakChar: '忙' },
      ] as WbInitialDictationItem[],
    },

    ex3WriteFinals: {
      titleZh: '听录音，写出听到的韵母并大声朗读。',
      titleEn: 'Listen, write down the finals you hear, then read aloud.',
      titleVi: 'Bài 3 · Nghe băng 1-2 (hoặc bấm loa từng ô), điền vận mẫu nghe được (nhập không dấu hoặc có dấu đều được) và đọc to (đủ 15 câu):',
      items: [
        { id: 'fin-1', initialDisplay: 't', answerFinal: 'ā', acceptedFinals: ['a', 'ā'], fullPinyin: 'tā', speakChar: '他' },
        { id: 'fin-2', initialDisplay: 'h', answerFinal: 'ěn', acceptedFinals: ['en', 'ěn'], fullPinyin: 'hěn', speakChar: '很' },
        { id: 'fin-3', initialDisplay: 'm', answerFinal: 'āo', acceptedFinals: ['ao', 'āo'], fullPinyin: 'māo', speakChar: '猫' },
        { id: 'fin-4', initialDisplay: 'd', answerFinal: 'ì', acceptedFinals: ['i', 'ì'], fullPinyin: 'dì', speakChar: '弟' },
        { id: 'fin-5', initialDisplay: 'f', answerFinal: 'áng', acceptedFinals: ['ang', 'áng'], fullPinyin: 'fáng', speakChar: '房' },
        { id: 'fin-6', initialDisplay: 'd', answerFinal: 'ōng', acceptedFinals: ['ong', 'ōng'], fullPinyin: 'dōng', speakChar: '东' },
        { id: 'fin-7', initialDisplay: 'h', answerFinal: 'àn', acceptedFinals: ['an', 'àn'], fullPinyin: 'hàn', speakChar: '汉' },
        { id: 'fin-8', initialDisplay: 'g', answerFinal: 'ǒu', acceptedFinals: ['ou', 'ǒu'], fullPinyin: 'gǒu', speakChar: '狗' },
        { id: 'fin-9', initialDisplay: 'p', answerFinal: 'éng', acceptedFinals: ['eng', 'éng'], fullPinyin: 'péng', speakChar: '朋' },
        { id: 'fin-10', initialDisplay: 'g', answerFinal: 'ē', acceptedFinals: ['e', 'ē'], fullPinyin: 'gē', speakChar: '哥' },
        { id: 'fin-11', initialDisplay: 'k', answerFinal: 'āi', acceptedFinals: ['ai', 'āi'], fullPinyin: 'kāi', speakChar: '开' },
        { id: 'fin-12', initialDisplay: 'f', answerFinal: 'ēi', acceptedFinals: ['ei', 'ēi'], fullPinyin: 'fēi', speakChar: '飞' },
        { id: 'fin-13', initialDisplay: 'n', answerFinal: 'ù', acceptedFinals: ['u', 'ù'], fullPinyin: 'nù', speakChar: '怒' },
        { id: 'fin-14', initialDisplay: 'l', answerFinal: 'ěng', acceptedFinals: ['eng', 'ěng'], fullPinyin: 'lěng', speakChar: '冷' },
        { id: 'fin-15', initialDisplay: 'b', answerFinal: 'ō', acceptedFinals: ['o', 'ō'], fullPinyin: 'bō', speakChar: '波' },
      ] as WbFinalDictationItem[],
    },

    ex4MarkTones: {
      titleZh: '听录音，写出听到的声调并大声朗读。',
      titleEn: 'Listen, mark the tones you hear, then read aloud.',
      titleVi: 'Bài 4 · Nghe băng 1-2 (hoặc bấm loa từng ô), chọn đúng thanh điệu (1–4) và đọc to (đủ 12 câu):',
      items: [
        { id: 'tone-1', baseSyllable: 'lao', toneOptions: ['lāo', 'láo', 'lǎo', 'lào'], correctTone: 3, speakChar: '老' },
        { id: 'tone-2', baseSyllable: 'neng', toneOptions: ['nēng', 'néng', 'něng', 'nèng'], correctTone: 2, speakChar: '能' },
        { id: 'tone-3', baseSyllable: 'ge', toneOptions: ['gē', 'gé', 'gě', 'gè'], correctTone: 4, speakChar: '个' },
        { id: 'tone-4', baseSyllable: 'ba', toneOptions: ['bā', 'bá', 'bǎ', 'bà'], correctTone: 1, speakChar: '八' },
        { id: 'tone-5', baseSyllable: 'fen', toneOptions: ['fēn', 'fén', 'fěn', 'fèn'], correctTone: 1, speakChar: '分' },
        { id: 'tone-6', baseSyllable: 'kan', toneOptions: ['kān', 'kán', 'kǎn', 'kàn'], correctTone: 4, speakChar: '看' },
        { id: 'tone-7', baseSyllable: 'bai', toneOptions: ['bāi', 'bái', 'bǎi', 'bài'], correctTone: 2, speakChar: '白' },
        { id: 'tone-8', baseSyllable: 'li', toneOptions: ['lī', 'lí', 'lǐ', 'lì'], correctTone: 3, speakChar: '李' },
        { id: 'tone-9', baseSyllable: 'gong', toneOptions: ['gōng', 'góng', 'gǒng', 'gòng'], correctTone: 1, speakChar: '工' },
        { id: 'tone-10', baseSyllable: 'mang', toneOptions: ['māng', 'máng', 'mǎng', 'màng'], correctTone: 2, speakChar: '忙' },
        { id: 'tone-11', baseSyllable: 'gou', toneOptions: ['gōu', 'góu', 'gǒu', 'gòu'], correctTone: 3, speakChar: '狗' },
        { id: 'tone-12', baseSyllable: 'hou', toneOptions: ['hōu', 'hóu', 'hǒu', 'hòu'], correctTone: 4, speakChar: '后' },
      ] as WbToneDictationItem[],
    },

    ex5PictureDialogue: {
      titleZh: '看图片，选择正确的对话。',
      titleEn: 'Look at the pictures and choose the correct dialogue.',
      titleVi: 'Bài 5 · Nhìn 3 bức ảnh và chọn số hội thoại ① / ② / ③ tương ứng:',
      dialogues: [
        {
          num: 1,
          badge: '①',
          lineAZh: '你好！',
          lineAPinyin: 'Nǐ hǎo!',
          lineAVi: 'Xin chào!',
          lineBZh: '你好！',
          lineBPinyin: 'Nǐ hǎo!',
          lineBVi: 'Xin chào!',
        },
        {
          num: 2,
          badge: '②',
          lineAZh: '你好！',
          lineAPinyin: 'Nǐ hǎo!',
          lineAVi: 'Xin chào!',
          lineBZh: '你们好！',
          lineBPinyin: 'Nǐmen hǎo!',
          lineBVi: 'Chào các bạn!',
        },
        {
          num: 3,
          badge: '③',
          lineAZh: '谢谢！',
          lineAPinyin: 'Xièxie!',
          lineAVi: 'Cảm ơn!',
          lineBZh: '不客气！',
          lineBPinyin: 'Bú kèqi!',
          lineBVi: 'Không có gì!',
        },
      ] as WbDialogueOption[],
      pictures: [
        {
          id: 'wb1-p4-pic1',
          label: 'Hình 1',
          crop: { page: 4, x: 13.0, y: 78.3, w: 25.0, h: 9.2, alt: 'Hai người chào nhau ở quầy lễ tân' },
          correctDialogueNum: 1,
          explanationVi: 'Hai người (1 nam, 1 nữ) vẫy tay chào nhau ở quầy lễ tân → Hội thoại ① (你好！— 你好！).',
        },
        {
          id: 'wb1-p4-pic2',
          label: 'Hình 2',
          crop: { page: 4, x: 39.2, y: 78.3, w: 25.0, h: 9.2, alt: 'Một bạn giúp đỡ bạn bị ngã trên sân trượt băng' },
          correctDialogueNum: 3,
          explanationVi: 'Một người đỡ bạn bị ngã trên sân trượt băng → Hội thoại ③ (谢谢！— 不客气！).',
        },
        {
          id: 'wb1-p4-pic3',
          label: 'Hình 3',
          crop: { page: 4, x: 65.5, y: 78.3, w: 25.2, h: 9.2, alt: 'Thầy giáo chào hai bạn học sinh' },
          correctDialogueNum: 2,
          explanationVi: 'Thầy giáo chào 2 học sinh (số nhiều) → Hội thoại ② (你好！— 你们好！).',
        },
      ] as WbDialoguePictureItem[],
    },
  },
};
