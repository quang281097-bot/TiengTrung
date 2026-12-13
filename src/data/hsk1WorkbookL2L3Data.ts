import type { CropRect } from './hsk1Lesson1Data';
import type {
  WbDrillSyllable,
  WbFinalDictationItem,
  WbInitialDictationItem,
  WbPictureCard,
  WbToneDictationItem,
} from './hsk1WorkbookL1Data';

export const HSK1_WB_PAGE_WIDTH = 978;
export const HSK1_WB_PAGE_HEIGHT = 1417.5;

export type WbSoundItem = {
  label: string;
  speakChar: string;
};

export type WbSpellingSubRule = {
  id: string;
  numberLabel: string; // e.g. "(1)"
  titleZh: string;
  titleEn: string;
  titleVi: string;
  descZh: string;
  descEn: string;
  descVi: string;
  drillInstructionZh?: string;
  drillInstructionEn?: string;
  drillInstructionVi?: string;
  drillRows?: WbDrillSyllable[][];
  pictureInstructionZh?: string;
  pictureInstructionEn?: string;
  pictureInstructionVi?: string;
  pictures?: WbPictureCard[];
};

export type WbDialogueOption4 = {
  num: 1 | 2 | 3 | 4;
  badge: '①' | '②' | '③' | '④';
  lineAZh: string;
  lineAPinyin: string;
  lineAVi: string;
  lineBZh: string;
  lineBPinyin: string;
  lineBVi: string;
};

export type WbDialoguePictureItem4 = {
  id: string;
  label: string;
  crop: CropRect;
  correctDialogueNum: 1 | 2 | 3 | 4;
  explanationVi: string;
};

export type Hsk1WorkbookPhoneticLesson = {
  lessonNumber: 2 | 3;
  imageFolder: string;
  titleZh: string;
  titlePinyin: string;
  titleEn: string;
  pageRange: string;
  pronunciation: {
    trackLabel: string;
    audioSrc: string;
    audioTitleVi: string;
    pageRange: string;
    part1InitialsFinals: {
      titleZh: string;
      titleEn: string;
      titleVi: string;
      descZh: string;
      descEn: string;
      descVi: string;
      instructionZh: string;
      instructionEn: string;
      instructionVi: string;
      initialRows: WbSoundItem[][];
      finalRows: WbSoundItem[][];
      drillInstructionZh: string;
      drillInstructionEn: string;
      drillInstructionVi: string;
      drillRows: WbDrillSyllable[][];
      pictureInstructionZh: string;
      pictureInstructionEn: string;
      pictureInstructionVi: string;
      pictures: WbPictureCard[];
    };
    part2SpellingRules: {
      titleZh: string;
      titleEn: string;
      titleVi: string;
      subRules: WbSpellingSubRule[];
    };
  };
  practice: {
    trackLabel: string;
    audioSrc: string;
    audioTitleVi: string;
    pageRange: string;
    ex1WriteInitials: {
      titleZh: string;
      titleEn: string;
      titleVi: string;
      gridCols: 3 | 4;
      items: WbInitialDictationItem[];
    };
    ex2WriteFinals: {
      titleZh: string;
      titleEn: string;
      titleVi: string;
      items: WbFinalDictationItem[];
    };
    ex3MarkTones: {
      titleZh: string;
      titleEn: string;
      titleVi: string;
      gridCols: 4 | 5;
      items: WbToneDictationItem[];
    };
    ex4PictureDialogue: {
      titleZh: string;
      titleEn: string;
      titleVi: string;
      dialogues: WbDialogueOption4[];
      pictures: WbDialoguePictureItem4[];
    };
  };
};

/* ============================================================================
 * BÀI 2: 我叫李文 (Trang 005–008 · Audio 2-1 & 2-2)
 * ============================================================================ */
export const HSK1_WB_L2_DATA: Hsk1WorkbookPhoneticLesson = {
  lessonNumber: 2,
  imageFolder: 'hsk1-wb-lesson2',
  titleZh: '我叫李文',
  titlePinyin: 'Wǒ jiào Lǐ Wén',
  titleEn: 'My name is Li Wen',
  pageRange: '005–008',

  pronunciation: {
    trackLabel: '2-1',
    audioSrc: '/audio/hsk1-wb/2-1.mp3',
    audioTitleVi: 'Audio phòng thu gốc SBT Bài 2 · Phần 1: Ngữ âm (Trang 5–7)',
    pageRange: '005–007',

    part1InitialsFinals: {
      titleZh: '声母和韵母（2）',
      titleEn: 'Initials and Finals (2)',
      titleVi: 'Thanh mẫu và Vận mẫu (2)',
      descZh:
        '声母“j、q、x”只和下方表格中的韵母“i [i]、ü”及“i [i]、ü”开头的韵母相拼，不和韵母“a、u”及“a、u”开头的韵母直接相拼。',
      descEn:
        'The initials “j”, “q”, and “x” combine only with the finals “i [i]” and “ü”, and with the finals beginning with “i [i]” and “ü”. They do not combine with the finals “a” or “u”, or with the finals beginning with “a” or “u”.',
      descVi:
        'Các thanh mẫu “j, q, x” chỉ ghép với vận mẫu “i [i], ü” và các vận mẫu bắt đầu bằng “i [i], ü”; KHÔNG ghép trực tiếp với “a, u” hoặc các vận mẫu bắt đầu bằng “a, u”.',
      instructionZh: '先跟读声母和韵母，再大声朗读。',
      instructionEn: 'Listen and repeat the initials and finals, then read aloud.',
      instructionVi: 'Nghe và lặp lại các thanh mẫu và vận mẫu (bấm từng ô để nghe), sau đó đọc to:',
      initialRows: [
        [
          { label: 'j', speakChar: '鸡' },
          { label: 'q', speakChar: '七' },
          { label: 'x', speakChar: '西' },
        ],
      ],
      finalRows: [
        [
          { label: 'i [i]', speakChar: '衣' },
          { label: 'ü', speakChar: '迂' },
        ],
        [
          { label: 'ia', speakChar: '呀' },
          { label: 'ie', speakChar: '耶' },
          { label: 'iao', speakChar: '腰' },
          { label: 'iou (iu)', speakChar: '优' },
        ],
        [
          { label: 'ian', speakChar: '烟' },
          { label: 'in', speakChar: '因' },
        ],
        [
          { label: 'iang', speakChar: '央' },
          { label: 'ing', speakChar: '英' },
          { label: 'iong', speakChar: '拥' },
        ],
        [
          { label: 'üe', speakChar: '约' },
          { label: 'üan', speakChar: '冤' },
          { label: 'ün', speakChar: '晕' },
        ],
      ],
      drillInstructionZh: '先跟读音节，再大声朗读。注意“ü”的写法。',
      drillInstructionEn: 'Listen and repeat the syllables, then read aloud. Note the written form of “ü”.',
      drillInstructionVi: 'Nghe và lặp lại đủ 18 âm tiết (trang 005), chú ý cách viết của “ü” sau j/q/x:',
      drillRows: [
        [
          { pinyin: 'jī', speakChar: '鸡' },
          { pinyin: 'jí', speakChar: '级' },
          { pinyin: 'jǐ', speakChar: '几' },
          { pinyin: 'jì', speakChar: '记' },
        ],
        [
          { pinyin: 'qū', speakChar: '区' },
          { pinyin: 'qú', speakChar: '渠' },
          { pinyin: 'qǔ', speakChar: '取' },
          { pinyin: 'qù', speakChar: '去' },
        ],
        [
          { pinyin: 'xū', speakChar: '需' },
          { pinyin: 'xú', speakChar: '徐' },
          { pinyin: 'xǔ', speakChar: '许' },
          { pinyin: 'xù', speakChar: '续' },
        ],
        [
          { pinyin: 'jiā', speakChar: '家' },
          { pinyin: 'jiàn', speakChar: '见' },
          { pinyin: 'quán', speakChar: '全' },
          { pinyin: 'qǐng', speakChar: '请' },
          { pinyin: 'xiǎng', speakChar: '想' },
          { pinyin: 'xīn', speakChar: '新' },
        ],
      ],
      pictureInstructionZh: '看图片，先跟读音节，再大声朗读。',
      pictureInstructionEn: 'Look at the pictures, listen and repeat the syllables, then read aloud.',
      pictureInstructionVi: 'Nhìn hình ảnh, nghe và lặp lại đủ 8 từ vựng (trang 006), sau đó đọc to:',
      pictures: [
        {
          id: 'wb2-p6-ji',
          pinyin: 'jī',
          hanzi: '鸡',
          meaningVi: 'con gà',
          crop: { page: 6, x: 18.6, y: 12.6, w: 17.2, h: 9.8, alt: 'Con gà (鸡 jī)' },
        },
        {
          id: 'wb2-p6-qi',
          pinyin: 'qī',
          hanzi: '七',
          meaningVi: 'số bảy',
          crop: { page: 6, x: 37.5, y: 12.6, w: 17.2, h: 9.8, alt: 'Số 7 (七 qī)' },
        },
        {
          id: 'wb2-p6-xie',
          pinyin: 'xiě',
          hanzi: '写',
          meaningVi: 'viết',
          crop: { page: 6, x: 56.4, y: 12.6, w: 17.2, h: 9.8, alt: 'Viết (写 xiě)' },
        },
        {
          id: 'wb2-p6-qing',
          pinyin: 'qǐng',
          hanzi: '请',
          meaningVi: 'mời, xin mời',
          crop: { page: 6, x: 75.3, y: 12.6, w: 17.2, h: 9.8, alt: 'Mời (请 qǐng)' },
        },
        {
          id: 'wb2-p6-zaijian',
          pinyin: 'zàijiàn',
          hanzi: '再见',
          meaningVi: 'tạm biệt',
          crop: { page: 6, x: 18.6, y: 28.5, w: 17.2, h: 9.8, alt: 'Tạm biệt (再见 zàijiàn)' },
        },
        {
          id: 'wb2-p6-xiexie',
          pinyin: 'xièxie',
          hanzi: '谢谢',
          meaningVi: 'cảm ơn',
          crop: { page: 6, x: 37.5, y: 28.5, w: 17.2, h: 9.8, alt: 'Cảm ơn (谢谢 xièxie)' },
        },
        {
          id: 'wb2-p6-xingqi',
          pinyin: 'xīngqī',
          hanzi: '星期',
          meaningVi: 'tuần, thứ',
          crop: { page: 6, x: 56.4, y: 28.5, w: 17.2, h: 9.8, alt: 'Tuần / lịch (星期 xīngqī)' },
        },
        {
          id: 'wb2-p6-gaoxing',
          pinyin: 'gāoxìng',
          hanzi: '高兴',
          meaningVi: 'vui vẻ',
          crop: { page: 6, x: 75.3, y: 28.5, w: 17.2, h: 9.8, alt: 'Vui vẻ (高兴 gāoxìng)' },
        },
      ],
    },

    part2SpellingRules: {
      titleZh: '拼写规则',
      titleEn: 'Spelling Rules',
      titleVi: 'Quy tắc chính tả Pinyin (4 quy tắc · Trang 006–007)',
      subRules: [
        {
          id: 'wb2-rule-1',
          numberLabel: '(1)',
          titleZh: '韵母“i、u、ü”单独成音节时的写法',
          titleEn: 'Writing the finals “i”, “u”, and “ü” as independent syllables',
          titleVi: 'Cách viết vận mẫu “i, u, ü” khi đứng độc lập thành âm tiết',
          descZh: '韵母“i、u、ü”单独成音节时，写成“yi、wu、yu”。',
          descEn: 'When the finals “i”, “u”, and “ü” stand alone as syllables, they are written as “yi”, “wu”, and “yu” respectively.',
          descVi: 'Khi vận mẫu “i, u, ü” đứng một mình thành âm tiết, viết thành “yi, wu, yu”.',
          drillInstructionZh: '先跟读音节，再大声朗读。',
          drillInstructionEn: 'Listen and repeat the syllables, then read aloud.',
          drillInstructionVi: 'Nghe và lặp lại đủ 12 âm tiết:',
          drillRows: [
            [
              { pinyin: 'yī', speakChar: '一' },
              { pinyin: 'yí', speakChar: '移' },
              { pinyin: 'yǐ', speakChar: '椅' },
              { pinyin: 'yì', speakChar: '亿' },
            ],
            [
              { pinyin: 'wū', speakChar: '屋' },
              { pinyin: 'wú', speakChar: '无' },
              { pinyin: 'wǔ', speakChar: '五' },
              { pinyin: 'wù', speakChar: '物' },
            ],
            [
              { pinyin: 'yū', speakChar: '淤' },
              { pinyin: 'yú', speakChar: '鱼' },
              { pinyin: 'yǔ', speakChar: '雨' },
              { pinyin: 'yù', speakChar: '玉' },
            ],
          ],
          pictureInstructionZh: '看图片，先跟读音节，再大声朗读。',
          pictureInstructionEn: 'Look at the pictures, listen and repeat the syllables, then read aloud.',
          pictureInstructionVi: 'Nhìn hình ảnh, nghe và lặp lại 4 từ vựng (trang 006):',
          pictures: [
            {
              id: 'wb2-p6-yu',
              pinyin: 'yǔ',
              hanzi: '雨',
              meaningVi: 'mưa',
              crop: { page: 6, x: 18.8, y: 80.8, w: 17.2, h: 9.8, alt: 'Mưa (雨 yǔ)' },
            },
            {
              id: 'wb2-p6-wu',
              pinyin: 'wǔ',
              hanzi: '五',
              meaningVi: 'số năm',
              crop: { page: 6, x: 37.7, y: 80.8, w: 17.2, h: 9.8, alt: 'Số 5 (五 wǔ)' },
            },
            {
              id: 'wb2-p6-yi',
              pinyin: 'yī',
              hanzi: '一',
              meaningVi: 'số một',
              crop: { page: 6, x: 56.6, y: 80.8, w: 17.2, h: 9.8, alt: 'Số 1 (一 yī)' },
            },
            {
              id: 'wb2-p6-yizi',
              pinyin: 'yǐzi',
              hanzi: '椅子',
              meaningVi: 'cái ghế',
              crop: { page: 6, x: 75.5, y: 80.8, w: 17.2, h: 9.8, alt: 'Ghế (椅子 yǐzi)' },
            },
          ],
        },
        {
          id: 'wb2-rule-2',
          numberLabel: '(2)',
          titleZh: '声母“j、q、x”和韵母“ü”相拼的规则',
          titleEn: 'Rule for combining the initials “j”, “q”, and “x” with the final “ü”',
          titleVi: 'Quy tắc ghép thanh mẫu “j, q, x” với vận mẫu “ü”',
          descZh: '声母“j、q、x”和韵母“ü”相拼时，“ü”上边的两点儿省略，写作“u”。',
          descEn: 'When the initials “j”, “q”, and “x” combine with the final “ü”, the two dots of “ü” are omitted, and it is written as “u”.',
          descVi: 'Khi thanh mẫu “j, q, x” ghép với vận mẫu “ü”, bỏ hai dấu chấm trên đầu “ü”, viết thành “u”.',
          drillInstructionZh: '先跟读音节，再大声朗读。',
          drillInstructionEn: 'Listen and repeat the syllables, then read aloud.',
          drillInstructionVi: 'Nghe và lặp lại đủ 12 âm tiết (trang 007):',
          drillRows: [
            [
              { pinyin: 'jū', speakChar: '居' },
              { pinyin: 'jú', speakChar: '局' },
              { pinyin: 'jǔ', speakChar: '举' },
              { pinyin: 'jù', speakChar: '句' },
            ],
            [
              { pinyin: 'qū', speakChar: '区' },
              { pinyin: 'qú', speakChar: '渠' },
              { pinyin: 'qǔ', speakChar: '取' },
              { pinyin: 'qù', speakChar: '去' },
            ],
            [
              { pinyin: 'xū', speakChar: '需' },
              { pinyin: 'xú', speakChar: '徐' },
              { pinyin: 'xǔ', speakChar: '许' },
              { pinyin: 'xù', speakChar: '续' },
            ],
          ],
        },
        {
          id: 'wb2-rule-3',
          numberLabel: '(3)',
          titleZh: '韵母“iou”单独成音节时的写法',
          titleEn: 'Writing the final “iou” as an independent syllable',
          titleVi: 'Cách viết vận mẫu “iou” khi đứng độc lập thành âm tiết',
          descZh: '韵母“iou”单独成音节时，写作“you”。',
          descEn: 'When the final “iou” stands alone as a syllable, it is written as “you”.',
          descVi: 'Khi vận mẫu “iou” đứng độc lập thành một âm tiết, viết là “you”.',
          drillInstructionZh: '先跟读音节，再大声朗读。',
          drillInstructionEn: 'Listen and repeat the syllables, then read aloud.',
          drillInstructionVi: 'Nghe và lặp lại đủ 7 âm tiết / từ vựng (trang 007):',
          drillRows: [
            [
              { pinyin: 'yōu', speakChar: '优' },
              { pinyin: 'yóu', speakChar: '游' },
              { pinyin: 'yǒu', speakChar: '有' },
              { pinyin: 'yòu', speakChar: '又' },
            ],
            [
              { pinyin: 'yóuyǒng', speakChar: '游泳' },
              { pinyin: 'lǚyóu', speakChar: '旅游' },
              { pinyin: 'péngyou', speakChar: '朋友' },
            ],
          ],
        },
        {
          id: 'wb2-rule-4',
          numberLabel: '(4)',
          titleZh: '韵母“iou”在音节里的写法',
          titleEn: 'Writing the final “iou” in syllables',
          titleVi: 'Cách viết vận mẫu “iou” trong âm tiết',
          descZh: '韵母“iou”和声母“m、d、n、l、j、q、x”相拼时，写作“iu”。例如：“miu、diu、niu、liu、jiu、qiu、xiu”。“iu”的声调要标在“u”上。',
          descEn: 'When the final “iou” combines with the initials “m”, “d”, “n”, “l”, “j”, “q”, and “x”, it is written as “iu”. For example: “miu”, “diu”, “niu”, “liu”, “jiu”, “qiu”, and “xiu”. The tone mark for the “iu” is placed above the “u”.',
          descVi: 'Khi “iou” ghép với các thanh mẫu “m, d, n, l, j, q, x”, viết gọn thành “iu” (ví dụ: miu, diu, niu, liu, jiu, qiu, xiu). Dấu thanh luôn đánh trên chữ “u”.',
          drillInstructionZh: '先跟读音节，再大声朗读。',
          drillInstructionEn: 'Listen and repeat the syllables, then read aloud.',
          drillInstructionVi: 'Nghe và lặp lại đủ 8 âm tiết (trang 007):',
          drillRows: [
            [
              { pinyin: 'miù', speakChar: '谬' },
              { pinyin: 'diū', speakChar: '丢' },
              { pinyin: 'niú', speakChar: '牛' },
              { pinyin: 'liǔ', speakChar: '柳' },
              { pinyin: 'jiù', speakChar: '就' },
              { pinyin: 'qiū', speakChar: '秋' },
              { pinyin: 'qiú', speakChar: '球' },
              { pinyin: 'xiǔ', speakChar: '朽' },
            ],
          ],
          pictureInstructionZh: '看图片，先跟读音节，再大声朗读。',
          pictureInstructionEn: 'Look at the pictures, listen and repeat the syllables, then read aloud.',
          pictureInstructionVi: 'Nhìn hình ảnh, nghe và lặp lại 4 từ vựng (trang 007):',
          pictures: [
            {
              id: 'wb2-p7-jiu',
              pinyin: 'jiǔ',
              hanzi: '九',
              meaningVi: 'số chín',
              crop: { page: 7, x: 16.5, y: 83.6, w: 17.3, h: 6.7, alt: 'Số 9 (九 jiǔ)' },
            },
            {
              id: 'wb2-p7-pengyou',
              pinyin: 'péngyou',
              hanzi: '朋友',
              meaningVi: 'bạn bè',
              crop: { page: 7, x: 35.4, y: 83.6, w: 17.3, h: 6.7, alt: 'Bạn bè (朋友 péngyou)' },
            },
            {
              id: 'wb2-p7-niunai',
              pinyin: 'niúnǎi',
              hanzi: '牛奶',
              meaningVi: 'sữa bò',
              crop: { page: 7, x: 54.3, y: 83.6, w: 17.3, h: 6.7, alt: 'Sữa bò (牛奶 niúnǎi)' },
            },
            {
              id: 'wb2-p7-xiuxi',
              pinyin: 'xiūxi',
              hanzi: '休息',
              meaningVi: 'nghỉ ngơi',
              crop: { page: 7, x: 73.2, y: 83.6, w: 17.3, h: 6.7, alt: 'Nghỉ ngơi (休息 xiūxi)' },
            },
          ],
        },
      ],
    },
  },

  practice: {
    trackLabel: '2-2',
    audioSrc: '/audio/hsk1-wb/2-2.mp3',
    audioTitleVi: 'Audio phòng thu gốc SBT Bài 2 · Phần 2: Nghe, đọc và luyện tập (Trang 8)',
    pageRange: '008',

    ex1WriteInitials: {
      titleZh: '听录音，写出听到的声母并大声朗读。',
      titleEn: 'Listen, write down the initials you hear, then read aloud.',
      titleVi: 'Bài 1 · Nghe băng 2-2 (hoặc bấm loa từng ô), điền thanh mẫu (j, q, x) và đọc to (đủ 9 câu):',
      gridCols: 3,
      items: [
        { id: 'wb2-init-1', finalDisplay: 'ián', answerInitial: 'q', fullPinyin: 'qián', speakChar: '钱' },
        { id: 'wb2-init-2', finalDisplay: 'īn', answerInitial: 'j', fullPinyin: 'jīn', speakChar: '今' },
        { id: 'wb2-init-3', finalDisplay: 'iǎng', answerInitial: 'x', fullPinyin: 'xiǎng', speakChar: '想' },
        { id: 'wb2-init-4', finalDisplay: 'iào', answerInitial: 'j', fullPinyin: 'jiào', speakChar: '叫' },
        { id: 'wb2-init-5', finalDisplay: 'iè', answerInitial: 'x', fullPinyin: 'xiè', speakChar: '谢' },
        { id: 'wb2-init-6', finalDisplay: 'ǐng', answerInitial: 'q', fullPinyin: 'qǐng', speakChar: '请' },
        { id: 'wb2-init-7', finalDisplay: 'ǐ', answerInitial: 'j', fullPinyin: 'jǐ', speakChar: '几' },
        { id: 'wb2-init-8', finalDisplay: 'ù', answerInitial: 'q', fullPinyin: 'qù', speakChar: '去' },
        { id: 'wb2-init-9', finalDisplay: 'ià', answerInitial: 'x', fullPinyin: 'xià', speakChar: '下' },
      ],
    },

    ex2WriteFinals: {
      titleZh: '听录音，写出听到的韵母并大声朗读。',
      titleEn: 'Listen, write down the finals you hear, then read aloud.',
      titleVi: 'Bài 2 · Nghe băng 2-2 (hoặc bấm loa từng ô), điền vận mẫu nghe được (nhập không dấu hoặc có dấu đều được) và đọc to (đủ 15 câu):',
      items: [
        { id: 'wb2-fin-1', initialDisplay: 'j', answerFinal: 'iàn', acceptedFinals: ['ian', 'iàn'], fullPinyin: 'jiàn', speakChar: '见' },
        { id: 'wb2-fin-2', initialDisplay: 'x', answerFinal: 'ié', acceptedFinals: ['ie', 'ié'], fullPinyin: 'xié', speakChar: '鞋' },
        { id: 'wb2-fin-3', initialDisplay: 'q', answerFinal: 'ù', acceptedFinals: ['u', 'ù', 'ü', 'ǜ'], fullPinyin: 'qù', speakChar: '去' },
        { id: 'wb2-fin-4', initialDisplay: 'j', answerFinal: 'iào', acceptedFinals: ['iao', 'iào'], fullPinyin: 'jiào', speakChar: '叫' },
        { id: 'wb2-fin-5', initialDisplay: 'q', answerFinal: 'ǐng', acceptedFinals: ['ing', 'ǐng'], fullPinyin: 'qǐng', speakChar: '请' },
        { id: 'wb2-fin-6', initialDisplay: 'x', answerFinal: 'ué', acceptedFinals: ['ue', 'ué', 'üe', 'üé'], fullPinyin: 'xué', speakChar: '学' },
        { id: 'wb2-fin-7', initialDisplay: 'j', answerFinal: 'iǎo', acceptedFinals: ['iao', 'iǎo'], fullPinyin: 'jiǎo', speakChar: '脚' },
        { id: 'wb2-fin-8', initialDisplay: 'x', answerFinal: 'īng', acceptedFinals: ['ing', 'īng'], fullPinyin: 'xīng', speakChar: '星' },
        { id: 'wb2-fin-9', initialDisplay: 'j', answerFinal: 'iě', acceptedFinals: ['ie', 'iě'], fullPinyin: 'jiě', speakChar: '姐' },
        { id: 'wb2-fin-10', initialDisplay: 'q', answerFinal: 'ián', acceptedFinals: ['ian', 'ián'], fullPinyin: 'qián', speakChar: '钱' },
        { id: 'wb2-fin-11', initialDisplay: 'x', answerFinal: 'iàn', acceptedFinals: ['ian', 'iàn'], fullPinyin: 'xiàn', speakChar: '现' },
        { id: 'wb2-fin-12', initialDisplay: 'q', answerFinal: 'ǐ', acceptedFinals: ['i', 'ǐ'], fullPinyin: 'qǐ', speakChar: '起' },
        { id: 'wb2-fin-13', initialDisplay: 'j', answerFinal: 'iā', acceptedFinals: ['ia', 'iā'], fullPinyin: 'jiā', speakChar: '家' },
        { id: 'wb2-fin-14', initialDisplay: 'x', answerFinal: 'iū', acceptedFinals: ['iu', 'iū', 'iou', 'iōu'], fullPinyin: 'xiū', speakChar: '休' },
        { id: 'wb2-fin-15', initialDisplay: 'q', answerFinal: 'uán', acceptedFinals: ['uan', 'uán', 'üan', 'üán'], fullPinyin: 'quán', speakChar: '全' },
      ],
    },

    ex3MarkTones: {
      titleZh: '听录音，写出听到的声调并大声朗读。',
      titleEn: 'Listen, mark the tones you hear, then read aloud.',
      titleVi: 'Bài 3 · Nghe băng 2-2 (hoặc bấm loa từng ô), chọn đúng thanh điệu (1–4) và đọc to (đủ 12 câu):',
      gridCols: 4,
      items: [
        { id: 'wb2-tone-1', baseSyllable: 'xue', toneOptions: ['xuē', 'xué', 'xuě', 'xuè'], correctTone: 2, speakChar: '学' },
        { id: 'wb2-tone-2', baseSyllable: 'jiao', toneOptions: ['jiāo', 'jiáo', 'jiǎo', 'jiào'], correctTone: 4, speakChar: '叫' },
        { id: 'wb2-tone-3', baseSyllable: 'qun', toneOptions: ['qūn', 'qún', 'qǔn', 'qùn'], correctTone: 2, speakChar: '群' },
        { id: 'wb2-tone-4', baseSyllable: 'jiu', toneOptions: ['jiū', 'jiú', 'jiǔ', 'jiù'], correctTone: 3, speakChar: '九' },
        { id: 'wb2-tone-5', baseSyllable: 'xin', toneOptions: ['xīn', 'xín', 'xǐn', 'xìn'], correctTone: 1, speakChar: '新' },
        { id: 'wb2-tone-6', baseSyllable: 'qing', toneOptions: ['qīng', 'qíng', 'qǐng', 'qìng'], correctTone: 3, speakChar: '请' },
        { id: 'wb2-tone-7', baseSyllable: 'xia', toneOptions: ['xiā', 'xiá', 'xiǎ', 'xià'], correctTone: 4, speakChar: '下' },
        { id: 'wb2-tone-8', baseSyllable: 'jia', toneOptions: ['jiā', 'jiá', 'jiǎ', 'jià'], correctTone: 1, speakChar: '家' },
        { id: 'wb2-tone-9', baseSyllable: 'qu', toneOptions: ['qū', 'qú', 'qǔ', 'qù'], correctTone: 4, speakChar: '去' },
        { id: 'wb2-tone-10', baseSyllable: 'ji', toneOptions: ['jī', 'jí', 'jǐ', 'jì'], correctTone: 1, speakChar: '鸡' },
        { id: 'wb2-tone-11', baseSyllable: 'xiao', toneOptions: ['xiāo', 'xiáo', 'xiǎo', 'xiào'], correctTone: 3, speakChar: '小' },
        { id: 'wb2-tone-12', baseSyllable: 'jie', toneOptions: ['jiē', 'jié', 'jiě', 'jiè'], correctTone: 3, speakChar: '姐' },
      ],
    },

    ex4PictureDialogue: {
      titleZh: '看图片，选择正确的对话。',
      titleEn: 'Look at the pictures and choose the correct dialogue.',
      titleVi: 'Bài 4 · Nhìn 4 bức ảnh và chọn số hội thoại ① / ② / ③ / ④ tương ứng:',
      dialogues: [
        {
          num: 1,
          badge: '①',
          lineAZh: '老师，再见！',
          lineAPinyin: 'Lǎoshī, zàijiàn!',
          lineAVi: 'Thưa cô/thầy, tạm biệt ạ!',
          lineBZh: '再见！',
          lineBPinyin: 'Zàijiàn!',
          lineBVi: 'Tạm biệt!',
        },
        {
          num: 2,
          badge: '②',
          lineAZh: '对不起。',
          lineAPinyin: 'Duìbuqǐ.',
          lineAVi: 'Xin lỗi.',
          lineBZh: '没关系。',
          lineBPinyin: 'Méi guānxi.',
          lineBVi: 'Không có gì / Không sao đâu.',
        },
        {
          num: 3,
          badge: '③',
          lineAZh: '很高兴认识你。',
          lineAPinyin: 'Hěn gāoxìng rènshi nǐ.',
          lineAVi: 'Rất vui được làm quen với bạn.',
          lineBZh: '认识你我也很高兴。',
          lineBPinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng.',
          lineBVi: 'Làm quen với bạn tôi cũng rất vui.',
        },
        {
          num: 4,
          badge: '④',
          lineAZh: '大家好，我叫白家月。',
          lineAPinyin: 'Dàjiā hǎo, wǒ jiào Bái Jiāyuè.',
          lineAVi: 'Chào mọi người, tôi tên là Bạch Gia Nguyệt.',
          lineBZh: '白家月，你好。',
          lineBPinyin: 'Bái Jiāyuè, nǐ hǎo.',
          lineBVi: 'Bạch Gia Nguyệt, xin chào.',
        },
      ],
      pictures: [
        {
          id: 'wb2-p8-pic1',
          label: 'Hình 1',
          crop: { page: 8, x: 13.5, y: 61.2, w: 18.0, h: 14.0, alt: 'Hai người đàn ông bắt tay làm quen nhau' },
          correctDialogueNum: 3,
          explanationVi: 'Hai người bắt tay chào hỏi khi mới gặp → Hội thoại ③ (很高兴认识你 — 认识你我也很高兴).',
        },
        {
          id: 'wb2-p8-pic2',
          label: 'Hình 2',
          crop: { page: 8, x: 33.4, y: 61.2, w: 18.0, h: 14.0, alt: 'Hai nữ sinh vẫy tay chào tạm biệt cô giáo' },
          correctDialogueNum: 1,
          explanationVi: 'Hai học sinh vẫy tay chào tạm biệt cô giáo → Hội thoại ① (老师，再见！— 再见！).',
        },
        {
          id: 'wb2-p8-pic3',
          label: 'Hình 3',
          crop: { page: 8, x: 53.3, y: 61.2, w: 18.0, h: 14.0, alt: 'Cô gái tóc vàng mỉm cười tự giới thiệu bản thân' },
          correctDialogueNum: 4,
          explanationVi: 'Bạn nữ mỉm cười giới thiệu tên mình trước mọi người → Hội thoại ④ (大家好，我叫白家月).',
        },
        {
          id: 'wb2-p8-pic4',
          label: 'Hình 4',
          crop: { page: 8, x: 73.2, y: 61.2, w: 18.0, h: 14.0, alt: 'Người đàn ông đang xin lỗi cô gái trên ghế sofa' },
          correctDialogueNum: 2,
          explanationVi: 'Người nam đang xin lỗi làm lành với cô gái → Hội thoại ② (对不起 — 没关系).',
        },
      ],
    },
  },
};

/* ============================================================================
 * BÀI 3: 我是中国人 (Trang 009–012 · Audio 3-1 & 3-2)
 * ============================================================================ */
export const HSK1_WB_L3_DATA: Hsk1WorkbookPhoneticLesson = {
  lessonNumber: 3,
  imageFolder: 'hsk1-wb-lesson3',
  titleZh: '我是中国人',
  titlePinyin: 'Wǒ shì Zhōngguó rén',
  titleEn: "I'm Chinese",
  pageRange: '009–012',

  pronunciation: {
    trackLabel: '3-1',
    audioSrc: '/audio/hsk1-wb/3-1.mp3',
    audioTitleVi: 'Audio phòng thu gốc SBT Bài 3 · Phần 1: Ngữ âm (Trang 9–11)',
    pageRange: '009–011',

    part1InitialsFinals: {
      titleZh: '声母和韵母（3）',
      titleEn: 'Initials and Finals (3)',
      titleVi: 'Thanh mẫu và Vận mẫu (3)',
      descZh:
        '声母“zh、ch、sh、r、z、c、s”主要和下方表格中列举的部分韵母相拼，不和韵母“i [i]、ü”及“i [i]、ü”开头的韵母相拼。',
      descEn:
        'The initials “zh”, “ch”, “sh”, “r”, “z”, “c”, and “s” primarily combine with some of the finals shown in the table below, but they do not combine with the finals “i [i]” or “ü”, or with the finals beginning with “i [i]” or “ü”.',
      descVi:
        'Các thanh mẫu uốn lưỡi “zh, ch, sh, r” và đầu lưỡi “z, c, s” chủ yếu ghép với các vận mẫu trong bảng dưới đây; KHÔNG ghép với “i [i], ü” hoặc các vận mẫu bắt đầu bằng “i [i], ü”.',
      instructionZh: '先跟读声母和韵母，再大声朗读。',
      instructionEn: 'Listen and repeat the initials and finals, then read aloud.',
      instructionVi: 'Nghe và lặp lại các thanh mẫu và vận mẫu (bấm từng ô để nghe), sau đó đọc to:',
      initialRows: [
        [
          { label: 'zh', speakChar: '知' },
          { label: 'ch', speakChar: '吃' },
          { label: 'sh', speakChar: '诗' },
          { label: 'r', speakChar: '日' },
        ],
        [
          { label: 'z', speakChar: '资' },
          { label: 'c', speakChar: '雌' },
          { label: 's', speakChar: '思' },
        ],
      ],
      finalRows: [
        [
          { label: 'a', speakChar: '阿' },
          { label: 'e', speakChar: '鹅' },
          { label: 'i [ʅ/ɿ]', speakChar: '知' },
          { label: 'u', speakChar: '乌' },
        ],
        [
          { label: 'ai', speakChar: '哀' },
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
        [
          { label: 'ua', speakChar: '蛙' },
          { label: 'uo', speakChar: '窝' },
          { label: 'uai', speakChar: '歪' },
          { label: 'uei (ui)', speakChar: '威' },
        ],
        [
          { label: 'uan', speakChar: '弯' },
          { label: 'uen (un)', speakChar: '温' },
        ],
        [
          { label: 'uang', speakChar: '汪' },
          { label: 'ueng', speakChar: '翁' },
        ],
      ],
      drillInstructionZh: '先跟读音节，再大声朗读。',
      drillInstructionEn: 'Listen and repeat the syllables, then read aloud.',
      drillInstructionVi: 'Nghe và lặp lại đủ 16 âm tiết theo 4 thanh điệu (trang 010):',
      drillRows: [
        [
          { pinyin: 'zhā', speakChar: '扎' },
          { pinyin: 'zhá', speakChar: '炸' },
          { pinyin: 'zhǎ', speakChar: '眨' },
          { pinyin: 'zhà', speakChar: '诈' },
        ],
        [
          { pinyin: 'shē', speakChar: '奢' },
          { pinyin: 'shé', speakChar: '蛇' },
          { pinyin: 'shě', speakChar: '舍' },
          { pinyin: 'shè', speakChar: '社' },
        ],
        [
          { pinyin: 'chuāng', speakChar: '窗' },
          { pinyin: 'chuáng', speakChar: '床' },
          { pinyin: 'chuǎng', speakChar: '闯' },
          { pinyin: 'chuàng', speakChar: '创' },
        ],
        [
          { pinyin: 'zuō', speakChar: '作' },
          { pinyin: 'zuó', speakChar: '昨' },
          { pinyin: 'zuǒ', speakChar: '左' },
          { pinyin: 'zuò', speakChar: '坐' },
        ],
      ],
      pictureInstructionZh: '看图片，先跟读音节，再大声朗读。',
      pictureInstructionEn: 'Look at the pictures, listen and repeat the syllables, then read aloud.',
      pictureInstructionVi: 'Nhìn hình ảnh, nghe và lặp lại đủ 8 từ vựng (trang 010), sau đó đọc to:',
      pictures: [
        {
          id: 'wb3-p10-ren',
          pinyin: 'rén',
          hanzi: '人',
          meaningVi: 'người',
          crop: { page: 10, x: 17.8, y: 32.3, w: 17.2, h: 9.8, alt: 'Mọi người (人 rén)' },
        },
        {
          id: 'wb3-p10-zuo',
          pinyin: 'zuò',
          hanzi: '坐',
          meaningVi: 'ngồi',
          crop: { page: 10, x: 36.7, y: 32.3, w: 17.2, h: 9.8, alt: 'Ngồi (坐 zuò)' },
        },
        {
          id: 'wb3-p10-cai',
          pinyin: 'cài',
          hanzi: '菜',
          meaningVi: 'rau củ / món ăn',
          crop: { page: 10, x: 55.5, y: 32.3, w: 17.2, h: 9.8, alt: 'Rau củ (菜 cài)' },
        },
        {
          id: 'wb3-p10-shu',
          pinyin: 'shū',
          hanzi: '书',
          meaningVi: 'sách',
          crop: { page: 10, x: 74.4, y: 32.3, w: 17.2, h: 9.8, alt: 'Sách (书 shū)' },
        },
        {
          id: 'wb3-p10-shouji',
          pinyin: 'shǒujī',
          hanzi: '手机',
          meaningVi: 'điện thoại di động',
          crop: { page: 10, x: 17.8, y: 48.2, w: 17.2, h: 9.8, alt: 'Điện thoại (手机 shǒujī)' },
        },
        {
          id: 'wb3-p10-yisheng',
          pinyin: 'yīshēng',
          hanzi: '医生',
          meaningVi: 'bác sĩ',
          crop: { page: 10, x: 36.7, y: 48.2, w: 17.2, h: 9.8, alt: 'Bác sĩ (医生 yīshēng)' },
        },
        {
          id: 'wb3-p10-zhuozi',
          pinyin: 'zhuōzi',
          hanzi: '桌子',
          meaningVi: 'cái bàn',
          crop: { page: 10, x: 55.5, y: 48.2, w: 17.2, h: 9.8, alt: 'Cái bàn (桌子 zhuōzi)' },
        },
        {
          id: 'wb3-p10-chuzuche',
          pinyin: 'chūzūchē',
          hanzi: '出租车',
          meaningVi: 'xe taxi',
          crop: { page: 10, x: 74.4, y: 48.2, w: 17.2, h: 9.8, alt: 'Xe taxi (出租车 chūzūchē)' },
        },
      ],
    },

    part2SpellingRules: {
      titleZh: '拼写规则',
      titleEn: 'Spelling Rules',
      titleVi: 'Quy tắc chính tả Pinyin (2 quy tắc · Trang 010–011)',
      subRules: [
        {
          id: 'wb3-rule-1',
          numberLabel: '(1)',
          titleZh: '“u+韵母”类单独成音节时的写法',
          titleEn: 'Writing the finals beginning with “u” as independent syllables',
          titleVi: 'Cách viết nhóm vận mẫu bắt đầu bằng “u” khi đứng độc lập',
          descZh: '韵母“ua、uo、uai、uei、uan、uen、uang、ueng”单独成音节时，“u”写作“w”，写成“wa、wo、wai、wei、wan、wen、wang、weng”。',
          descEn: 'For the finals beginning with “u”, replace the initial “u” with “w” to form independent syllables. Thus, “ua” changes to “wa”, “uo” to “wo”, “uai” to “wai”, “uei” to “wei”, “uan” to “wan”, “uen” to “wen”, “uang” to “wang”, and “ueng” to “weng”.',
          descVi: 'Các vận mẫu “ua, uo, uai, uei, uan, uen, uang, ueng” khi đứng độc lập thành âm tiết thì đổi “u” thành “w”: wa, wo, wai, wei, wan, wen, wang, weng.',
          drillInstructionZh: '先跟读音节，再大声朗读。',
          drillInstructionEn: 'Listen and repeat the syllables, then read aloud.',
          drillInstructionVi: 'Nghe và lặp lại đủ 8 âm tiết (trang 011):',
          drillRows: [
            [
              { pinyin: 'wā', speakChar: '蛙' },
              { pinyin: 'wá', speakChar: '娃' },
              { pinyin: 'wǎ', speakChar: '瓦' },
              { pinyin: 'wà', speakChar: '袜' },
            ],
            [
              { pinyin: 'wēi', speakChar: '威' },
              { pinyin: 'wéi', speakChar: '围' },
              { pinyin: 'wěi', speakChar: '伟' },
              { pinyin: 'wèi', speakChar: '位' },
            ],
          ],
        },
        {
          id: 'wb3-rule-2',
          numberLabel: '(2)',
          titleZh: '韵母“uei、uen”在音节里的写法',
          titleEn: 'Writing the finals “uei” and “uen” in syllables',
          titleVi: 'Cách viết vận mẫu “uei, uen” khi ghép với thanh mẫu',
          descZh: '韵母“uei、uen”和声母相拼时，写作“ui、un”。例如：“shuí、chǔn、suì、cūn”。',
          descEn: 'When the finals “uei” and “uen” combine with an initial, they are written as “ui” and “un”. For example: “shuí”, “chǔn”, “suì”, and “cūn”.',
          descVi: 'Khi vận mẫu “uei, uen” ghép với thanh mẫu, viết gọn thành “ui, un”. Ví dụ: shuí, chǔn, suì, cūn.',
          pictureInstructionZh: '看图片，先跟读音节，再大声朗读。',
          pictureInstructionEn: 'Look at the pictures, listen and repeat the syllables, then read aloud.',
          pictureInstructionVi: 'Nhìn hình ảnh, nghe và lặp lại 4 từ vựng (trang 011):',
          pictures: [
            {
              id: 'wb3-p11-chun',
              pinyin: 'chūn',
              hanzi: '春',
              meaningVi: 'mùa xuân',
              crop: { page: 11, x: 15.8, y: 39.0, w: 17.3, h: 9.8, alt: 'Mùa xuân (春 chūn)' },
            },
            {
              id: 'wb3-p11-cun',
              pinyin: 'cūn',
              hanzi: '村',
              meaningVi: 'ngôi làng',
              crop: { page: 11, x: 34.7, y: 39.0, w: 17.3, h: 9.8, alt: 'Ngôi làng (村 cūn)' },
            },
            {
              id: 'wb3-p11-shui',
              pinyin: 'shuì',
              hanzi: '睡',
              meaningVi: 'ngủ',
              crop: { page: 11, x: 53.6, y: 39.0, w: 17.3, h: 9.8, alt: 'Ngủ (睡 shuì)' },
            },
            {
              id: 'wb3-p11-zui',
              pinyin: 'zuǐ',
              hanzi: '嘴',
              meaningVi: 'miệng, môi',
              crop: { page: 11, x: 72.5, y: 39.0, w: 17.3, h: 9.8, alt: 'Miệng (嘴 zuǐ)' },
            },
          ],
        },
      ],
    },
  },

  practice: {
    trackLabel: '3-2',
    audioSrc: '/audio/hsk1-wb/3-2.mp3',
    audioTitleVi: 'Audio phòng thu gốc SBT Bài 3 · Phần 2: Nghe, đọc và luyện tập (Trang 11–12)',
    pageRange: '011–012',

    ex1WriteInitials: {
      titleZh: '听录音，写出听到的声母并大声朗读。',
      titleEn: 'Listen, write down the initials you hear, then read aloud.',
      titleVi: 'Bài 1 · Nghe băng 3-2 (hoặc bấm loa từng ô), điền thanh mẫu (zh, ch, sh, r, z, c, s) và đọc to (đủ 12 câu):',
      gridCols: 4,
      items: [
        { id: 'wb3-init-1', finalDisplay: 'ān', answerInitial: 's', fullPinyin: 'sān', speakChar: '三' },
        { id: 'wb3-init-2', finalDisplay: 'ī', answerInitial: 'ch', fullPinyin: 'chī', speakChar: '吃' },
        { id: 'wb3-init-3', finalDisplay: 'ǒu', answerInitial: 'z', fullPinyin: 'zǒu', speakChar: '走' },
        { id: 'wb3-init-4', finalDisplay: 'èng', answerInitial: 'zh', fullPinyin: 'zhèng', speakChar: '正' },
        { id: 'wb3-init-5', finalDisplay: 'ì', answerInitial: 'z', fullPinyin: 'zì', speakChar: '字' },
        { id: 'wb3-init-6', finalDisplay: 'àng', answerInitial: 'ch', fullPinyin: 'chàng', speakChar: '唱' },
        { id: 'wb3-init-7', finalDisplay: 'én', answerInitial: 'r', fullPinyin: 'rén', speakChar: '人' },
        { id: 'wb3-init-8', finalDisplay: 'uì', answerInitial: 's', fullPinyin: 'suì', speakChar: '岁' },
        { id: 'wb3-init-9', finalDisplay: 'ài', answerInitial: 'c', fullPinyin: 'cài', speakChar: '菜' },
        { id: 'wb3-init-10', finalDisplay: 'uǐ', answerInitial: 'sh', fullPinyin: 'shuǐ', speakChar: '水' },
        { id: 'wb3-init-11', finalDisplay: 'ì', answerInitial: 'r', fullPinyin: 'rì', speakChar: '日' },
        { id: 'wb3-init-12', finalDisplay: 'ōng', answerInitial: 'zh', fullPinyin: 'zhōng', speakChar: '中' },
      ],
    },

    ex2WriteFinals: {
      titleZh: '听录音，写出听到的韵母并大声朗读。',
      titleEn: 'Listen, write down the finals you hear, then read aloud.',
      titleVi: 'Bài 2 · Nghe băng 3-2 (hoặc bấm loa từng ô), điền vận mẫu nghe được (nhập không dấu hoặc có dấu đều được) và đọc to (đủ 15 câu):',
      items: [
        { id: 'wb3-fin-1', initialDisplay: 'z', answerFinal: 'ū', acceptedFinals: ['u', 'ū'], fullPinyin: 'zū', speakChar: '租' },
        { id: 'wb3-fin-2', initialDisplay: 'zh', answerFinal: 'ī', acceptedFinals: ['i', 'ī'], fullPinyin: 'zhī', speakChar: '知' },
        { id: 'wb3-fin-3', initialDisplay: 'c', answerFinal: 'ài', acceptedFinals: ['ai', 'ài'], fullPinyin: 'cài', speakChar: '菜' },
        { id: 'wb3-fin-4', initialDisplay: 'z', answerFinal: 'ì', acceptedFinals: ['i', 'ì'], fullPinyin: 'zì', speakChar: '字' },
        { id: 'wb3-fin-5', initialDisplay: 'ch', answerFinal: 'āo', acceptedFinals: ['ao', 'āo'], fullPinyin: 'chāo', speakChar: '超' },
        { id: 'wb3-fin-6', initialDisplay: 'r', answerFinal: 'èn', acceptedFinals: ['en', 'èn'], fullPinyin: 'rèn', speakChar: '认' },
        { id: 'wb3-fin-7', initialDisplay: 'sh', answerFinal: 'àng', acceptedFinals: ['ang', 'àng'], fullPinyin: 'shàng', speakChar: '上' },
        { id: 'wb3-fin-8', initialDisplay: 'z', answerFinal: 'ěn', acceptedFinals: ['en', 'ěn'], fullPinyin: 'zěn', speakChar: '怎' },
        { id: 'wb3-fin-9', initialDisplay: 'r', answerFinal: 'ì', acceptedFinals: ['i', 'ì'], fullPinyin: 'rì', speakChar: '日' },
        { id: 'wb3-fin-10', initialDisplay: 's', answerFinal: 'ān', acceptedFinals: ['an', 'ān'], fullPinyin: 'sān', speakChar: '三' },
        { id: 'wb3-fin-11', initialDisplay: 'ch', answerFinal: 'uān', acceptedFinals: ['uan', 'uān'], fullPinyin: 'chuān', speakChar: '穿' },
        { id: 'wb3-fin-12', initialDisplay: 'r', answerFinal: 'è', acceptedFinals: ['e', 'è'], fullPinyin: 'rè', speakChar: '热' },
        { id: 'wb3-fin-13', initialDisplay: 'zh', answerFinal: 'uō', acceptedFinals: ['uo', 'uō'], fullPinyin: 'zhuō', speakChar: '桌' },
        { id: 'wb3-fin-14', initialDisplay: 'c', answerFinal: 'óng', acceptedFinals: ['ong', 'óng'], fullPinyin: 'cóng', speakChar: '从' },
        { id: 'wb3-fin-15', initialDisplay: 'sh', answerFinal: 'éi', acceptedFinals: ['ei', 'éi', 'ui', 'uí'], fullPinyin: 'shéi', speakChar: '谁' },
      ],
    },

    ex3MarkTones: {
      titleZh: '听录音，写出听到的声调并大声朗读。',
      titleEn: 'Listen, mark the tones you hear, then read aloud.',
      titleVi: 'Bài 3 · Nghe băng 3-2 (hoặc bấm loa từng ô), chọn đúng thanh điệu (1–4) và đọc to (đủ 15 câu):',
      gridCols: 5,
      items: [
        { id: 'wb3-tone-1', baseSyllable: 'che', toneOptions: ['chē', 'ché', 'chě', 'chè'], correctTone: 1, speakChar: '车' },
        { id: 'wb3-tone-2', baseSyllable: 'ren', toneOptions: ['rēn', 'rén', 'rěn', 'rèn'], correctTone: 2, speakChar: '人' },
        { id: 'wb3-tone-3', baseSyllable: 'chang', toneOptions: ['chāng', 'cháng', 'chǎng', 'chàng'], correctTone: 4, speakChar: '唱' },
        { id: 'wb3-tone-4', baseSyllable: 'zao', toneOptions: ['zāo', 'záo', 'zǎo', 'zào'], correctTone: 3, speakChar: '早' },
        { id: 'wb3-tone-5', baseSyllable: 'shou', toneOptions: ['shōu', 'shóu', 'shǒu', 'shòu'], correctTone: 3, speakChar: '手' },
        { id: 'wb3-tone-6', baseSyllable: 'zhen', toneOptions: ['zhēn', 'zhén', 'zhěn', 'zhèn'], correctTone: 1, speakChar: '真' },
        { id: 'wb3-tone-7', baseSyllable: 'sui', toneOptions: ['suī', 'suí', 'suǐ', 'suì'], correctTone: 4, speakChar: '岁' },
        { id: 'wb3-tone-8', baseSyllable: 'sheng', toneOptions: ['shēng', 'shéng', 'shěng', 'shèng'], correctTone: 1, speakChar: '生' },
        { id: 'wb3-tone-9', baseSyllable: 'ri', toneOptions: ['rī', 'rí', 'rǐ', 'rì'], correctTone: 4, speakChar: '日' },
        { id: 'wb3-tone-10', baseSyllable: 'zhong', toneOptions: ['zhōng', 'zhóng', 'zhǒng', 'zhòng'], correctTone: 1, speakChar: '中' },
        { id: 'wb3-tone-11', baseSyllable: 'shui', toneOptions: ['shuī', 'shuí', 'shuǐ', 'shuì'], correctTone: 3, speakChar: '水' },
        { id: 'wb3-tone-12', baseSyllable: 'zuo', toneOptions: ['zuō', 'zuó', 'zuǒ', 'zuò'], correctTone: 4, speakChar: '坐' },
        { id: 'wb3-tone-13', baseSyllable: 'chuang', toneOptions: ['chuāng', 'chuáng', 'chuǎng', 'chuàng'], correctTone: 2, speakChar: '床' },
        { id: 'wb3-tone-14', baseSyllable: 'shu', toneOptions: ['shū', 'shú', 'shǔ', 'shù'], correctTone: 1, speakChar: '书' },
        { id: 'wb3-tone-15', baseSyllable: 'si', toneOptions: ['sī', 'sí', 'sǐ', 'sì'], correctTone: 4, speakChar: '四' },
      ],
    },

    ex4PictureDialogue: {
      titleZh: '看图片，选择正确的对话。',
      titleEn: 'Look at the pictures and choose the correct dialogue.',
      titleVi: 'Bài 4 · Nhìn 4 bức ảnh và chọn số hội thoại ① / ② / ③ / ④ tương ứng:',
      dialogues: [
        {
          num: 1,
          badge: '①',
          lineAZh: '我是法国人。',
          lineAPinyin: 'Wǒ shì Fǎguó rén.',
          lineAVi: 'Tôi là người Pháp.',
          lineBZh: '我也是法国人。',
          lineBPinyin: 'Wǒ yě shì Fǎguó rén.',
          lineBVi: 'Tôi cũng là người Pháp.',
        },
        {
          num: 2,
          badge: '②',
          lineAZh: '这是我女朋友。',
          lineAPinyin: 'Zhè shì wǒ nǚpéngyou.',
          lineAVi: 'Đây là bạn gái của tôi.',
          lineBZh: '你好，很高兴认识你。',
          lineBPinyin: 'Nǐ hǎo, hěn gāoxìng rènshi nǐ.',
          lineBVi: 'Xin chào, rất vui được làm quen với bạn.',
        },
        {
          num: 3,
          badge: '③',
          lineAZh: '王老师是你的中文老师吗？',
          lineAPinyin: 'Wáng lǎoshī shì nǐ de Zhōngwén lǎoshī ma?',
          lineAVi: 'Cô Vương là giáo viên tiếng Trung của bạn phải không?',
          lineBZh: '是的。',
          lineBPinyin: 'Shì de.',
          lineBVi: 'Đúng vậy.',
        },
        {
          num: 4,
          badge: '④',
          lineAZh: '喂，你工作忙吗？',
          lineAPinyin: 'Wèi, nǐ gōngzuò máng ma?',
          lineAVi: 'A-lô, công việc của bạn có bận không?',
          lineBZh: '我工作不忙。',
          lineBPinyin: 'Wǒ gōngzuò bù máng.',
          lineBVi: 'Công việc của tôi không bận.',
        },
      ],
      pictures: [
        {
          id: 'wb3-p12-pic1',
          label: 'Hình 1',
          crop: { page: 12, x: 15.8, y: 28.0, w: 18.0, h: 13.2, alt: 'Cô giáo đứng trước bảng xanh' },
          correctDialogueNum: 3,
          explanationVi: 'Cô giáo đứng trước bảng lớp → Hội thoại ③ (王老师是你的中文老师吗？— 是的。).',
        },
        {
          id: 'wb3-p12-pic2',
          label: 'Hình 2',
          crop: { page: 12, x: 35.7, y: 28.0, w: 18.0, h: 13.2, alt: 'Người đàn ông mặc vest đang nghe điện thoại' },
          correctDialogueNum: 4,
          explanationVi: 'Người đàn ông đang nghe điện thoại → Hội thoại ④ (喂，你工作忙吗？— 我工作不忙。).',
        },
        {
          id: 'wb3-p12-pic3',
          label: 'Hình 3',
          crop: { page: 12, x: 55.5, y: 28.0, w: 18.0, h: 13.2, alt: 'Hai hành khách trò chuyện trên máy bay' },
          correctDialogueNum: 1,
          explanationVi: 'Hai hành khách nói chuyện làm quen trên máy bay → Hội thoại ① (我是法国人 — 我也是法国人).',
        },
        {
          id: 'wb3-p12-pic4',
          label: 'Hình 4',
          crop: { page: 12, x: 75.4, y: 28.0, w: 18.0, h: 13.2, alt: 'Cặp đôi bắt tay giới thiệu với một người phụ nữ' },
          correctDialogueNum: 2,
          explanationVi: 'Bạn nam giới thiệu bạn gái mình với người đối diện → Hội thoại ② (这是我女朋友 — 你好，很高兴认识你).',
        },
      ],
    },
  },
};

export const HSK1_WB_PHONETIC_LESSONS: Record<2 | 3, Hsk1WorkbookPhoneticLesson> = {
  2: HSK1_WB_L2_DATA,
  3: HSK1_WB_L3_DATA,
};
