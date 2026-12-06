export type CropRect = {
  page: number;
  /** Phần trăm từ mép trái trang sách (0 - 100) */
  x: number;
  /** Phần trăm từ mép trên trang sách (0 - 100) */
  y: number;
  /** Chiều rộng tính theo % chiều rộng trang sách */
  w: number;
  /** Chiều cao tính theo % chiều cao trang sách */
  h: number;
  alt: string;
};

export type Hsk1SpeakerId = 'wang_yifei' | 'xiaoyu' | 'students';

export type Hsk1SpeakerInfo = {
  id: Hsk1SpeakerId;
  nameZh: string;
  namePinyin: string;
  nameVi: string;
  roleVi: string;
  voiceIndex: number;
  avatarCrop: CropRect;
};

export type Hsk1DialogueTurn = {
  id: string;
  speakerId: Hsk1SpeakerId;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  meaningEn: string;
  highlightChar?: string;
};

export type Hsk1CharacterBreakdown = {
  character: string;
  pinyin: string;
  meaningVi: string;
  radical: string;
  radicalNameVi: string;
  radicalMeaningVi: string;
  structureVi: string;
  components: string;
  strokes: number;
  strokeNamesVi: string[];
  writingOrderVi: string;
  memoryTipVi: string;
};

export type Hsk1VocabEntry = {
  id: string;
  numberLabel: string;
  textIndex: 1 | 2 | 3 | 4;
  isProperNoun?: boolean;
  hanzi: string;
  pinyin: string;
  posAbbr: string;
  partOfSpeechVi: string;
  meaningVi: string;
  meaningEn: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleMeaningVi: string;
  characters: Hsk1CharacterBreakdown[];
  memoryTipVi: string;
};

export type Hsk1TextSlide = {
  textNumber: 1 | 2 | 3;
  pageNumber: '001' | '002' | '003';
  audioTrackLabel: string;
  newWordsAudioLabel: string;
  contextZh: string;
  contextPinyin: string;
  contextVi: string;
  contextEn: string;
  xiaoyuTip?: {
    hanzi: string;
    pinyin: string;
    meaningVi: string;
    meaningEn: string;
    targetChar: string;
  };
  sceneImage: CropRect;
  layoutStyle: 'side-by-side' | 'top-banner';
  turns: Hsk1DialogueTurn[];
  vocabIds: string[];
  activities: {
    zh: string;
    pinyin: string;
    vi: string;
    en: string;
  }[];
};

export const HSK1_L1_META = {
  course: 'HSK 1 (3.0) · 《新HSK教程 1》',
  lessonNumber: 1,
  pageRange: '001 – 004',
  titleZh: 'AI小语，你好！',
  titlePinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
  titleEn: 'Hello, AI Xiaoyu!',
  titleVi: 'Chào AI Tiểu Ngữ!',
};

export const HSK1_L1_SPEAKERS: Record<Hsk1SpeakerId, Hsk1SpeakerInfo> = {
  wang_yifei: {
    id: 'wang_yifei',
    nameZh: '王一飞',
    namePinyin: 'Wáng Yīfēi',
    nameVi: 'Vương Nhất Phi',
    roleVi: 'Giáo viên tiếng Trung tại trường đại học',
    voiceIndex: 0,
    avatarCrop: {
      page: 1,
      x: 11.2,
      y: 57.8,
      w: 6.7,
      h: 4.8,
      alt: 'Cô Vương Nhất Phi (王一飞)',
    },
  },
  xiaoyu: {
    id: 'xiaoyu',
    nameZh: '小语',
    namePinyin: 'Xiǎoyǔ',
    nameVi: 'Tiểu Ngữ (AI)',
    roleVi: 'Trợ giảng AI thông minh của khoá học',
    voiceIndex: 1,
    avatarCrop: {
      page: 1,
      x: 11.4,
      y: 66.5,
      w: 6.7,
      h: 4.8,
      alt: 'Trợ giảng AI Tiểu Ngữ (小语)',
    },
  },
  students: {
    id: 'students',
    nameZh: '学生们',
    namePinyin: 'xuéshengmen',
    nameVi: 'Các bạn học sinh',
    roleVi: 'Học viên trong lớp của cô Vương Nhất Phi',
    voiceIndex: 0,
    avatarCrop: {
      page: 2,
      x: 11.0,
      y: 41.9,
      w: 5.7,
      h: 4.0,
      alt: 'Các bạn học sinh (学生们)',
    },
  },
};

export const XIAOYU_TIP_AVATAR_CROP: CropRect = {
  page: 2,
  x: 12.5,
  y: 22.8,
  w: 6.4,
  h: 4.7,
  alt: '小语助力 - Mẹo của Tiểu Ngữ',
};

export const HSK1_L1_OBJECTIVES = [
  {
    id: 'obj-1',
    zh: '能听懂并使用礼貌用语打招呼、致谢、告别。',
    pinyin: 'Néng tīngdǒng bìng shǐyòng lǐmào yòngyǔ dǎ zhāohu, zhìxiè, gàobié.',
    vi: 'Nghe hiểu và sử dụng được các mẫu câu lịch sự để chào hỏi, cảm ơn và tạm biệt.',
    en: 'Be able to understand and use polite expressions for greetings, thanks, and farewells.',
  },
  {
    id: 'obj-2',
    zh: '了解中文交际礼仪，能听懂并使用第二人称代词敬称“您”。',
    pinyin: 'Liǎojiě Zhōngwén jiāojì lǐyí, néng tīngdǒng bìng shǐyòng dì-èr rénchēng dàicí jìngchēng “nín”.',
    vi: 'Hiểu nghi thức giao tiếp tiếng Trung, nghe hiểu và dùng được đại từ ngôi thứ hai kính trọng “您” (nín).',
    en: 'Understand Chinese communication etiquette, and be able to understand and use the honorific second-person pronoun “您”.',
  },
];

export const HSK1_L1_VOCABULARY: Hsk1VocabEntry[] = [
  {
    id: 'ni-hao',
    numberLabel: '①',
    textIndex: 1,
    hanzi: '你好',
    pinyin: 'nǐ hǎo',
    posAbbr: 'intj.',
    partOfSpeechVi: 'Cụm từ chào hỏi',
    meaningVi: 'xin chào, chào bạn',
    meaningEn: 'hello',
    exampleHanzi: 'AI小语，你好！',
    examplePinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
    exampleMeaningVi: 'Chào AI Tiểu Ngữ!',
    memoryTipVi:
      'Ghép 你 (bạn) + 好 (tốt đẹp): lời chào phổ biến nhất trong tiếng Trung, mang ý chúc người đối diện luôn tốt lành. Lưu ý khi phát âm: hai thanh 3 đi liền nhau (nǐ + hǎo) thì chữ 你 đọc nâng lên thành thanh 2 → “ní hǎo”.',
    characters: [
      {
        character: '你',
        pinyin: 'nǐ',
        meaningVi: 'bạn, anh, chị (ngôi thứ 2 số ít)',
        radical: '亻',
        radicalNameVi: 'Bộ Nhân đứng (亻)',
        radicalMeaningVi: 'Liên quan đến con người',
        structureVi: 'Kết cấu Trái – Phải (左右结构)',
        components: '亻 (nhân đứng) + 尔 (nhĩ)',
        strokes: 7,
        strokeNamesVi: [
          '1. Phẩy (丿)',
          '2. Sổ (丨)',
          '3. Phẩy (丿)',
          '4. Ngang móc (乛)',
          '5. Sổ móc (亅)',
          '6. Phẩy chấm trái (丿)',
          '7. Chấm phải (丶)',
        ],
        writingOrderVi: 'Viết bộ Nhân đứng (亻) bên trái trước (phẩy → sổ), sau đó viết phần 尔 ở bên phải từ trên xuống dưới, giữa trước hai bên sau.',
        memoryTipVi: 'Có bộ Nhân đứng (亻) chỉ người ở bên trái và phần 尔 gợi âm đọc “nǐ” — chỉ người đang đứng đối diện nói chuyện với mình.',
      },
      {
        character: '好',
        pinyin: 'hǎo',
        meaningVi: 'tốt, đẹp, khỏe',
        radical: '女',
        radicalNameVi: 'Bộ Nữ (女)',
        radicalMeaningVi: 'Người phụ nữ, con gái',
        structureVi: 'Kết cấu Trái – Phải (左右结构)',
        components: '女 (nữ - mẹ/con gái) + 子 (tử - con trai)',
        strokes: 6,
        strokeNamesVi: [
          '1. Phẩy chấm bộ 女 (𡿨)',
          '2. Phẩy bộ 女 (丿)',
          '3. Hất bộ 女 (㇀)',
          '4. Ngang phẩy đầu chữ 子 (㇇)',
          '5. Cong móc trục giữa chữ 子 (㇁)',
          '6. Ngang dài cắt ngang chữ 子 (一)',
        ],
        writingOrderVi:
          'Bên trái viết bộ Nữ biến thể (女: 1. Phẩy chấm → 2. Phẩy → 3. Hất chéo lên, thu gọn không thò sang phải); bên phải viết chữ Tử (子: 4. Ngang phẩy → 5. Cong móc ở giữa → 6. Ngang dài cắt ngang qua).',
        memoryTipVi: 'Trong gia đình có cả Nữ (女) và Tử (子 - con cái) quây quần bên nhau là điều tốt đẹp, hạnh phúc (好).',
      },
    ],
  },
  {
    id: 'wang-laoshi',
    numberLabel: '①',
    textIndex: 1,
    isProperNoun: true,
    hanzi: '王老师',
    pinyin: 'Wáng lǎoshī',
    posAbbr: '專名',
    partOfSpeechVi: 'Danh từ riêng (Họ + Nghề nghiệp)',
    meaningVi: 'cô Vương / thầy Vương',
    meaningEn: 'Ms. Wang / Teacher Wang',
    exampleHanzi: '王老师，你好！',
    examplePinyin: 'Wáng lǎoshī, nǐ hǎo!',
    exampleMeaningVi: 'Em chào cô Vương ạ!',
    memoryTipVi:
      'Trong tiếng Trung, cấu trúc xưng hô lịch sự là đặt Họ trước danh xưng nghề nghiệp: Họ Vương (王) + Giáo viên (老师) = 王老师 (Cô/Thầy Vương).',
    characters: [
      {
        character: '王',
        pinyin: 'Wáng',
        meaningVi: 'họ Vương; vua',
        radical: '王',
        radicalNameVi: 'Bộ Vương / Ngọc (王)',
        radicalMeaningVi: 'Bậc quân vương hoặc viên ngọc quý',
        structureVi: 'Chữ độc thể (单一结构)',
        components: '三 (ba nét ngang: Thiên - Nhân - Địa) + 丨 (nét sổ nối liền)',
        strokes: 4,
        strokeNamesVi: ['1. Ngang trên (一)', '2. Ngang giữa (一)', '3. Sổ giữa (丨)', '4. Ngang đáy dài (一)'],
        writingOrderVi: 'Viết nét ngang trên → nét ngang giữa ngắn hơn → kéo nét sổ thẳng từ ngang trên xuống → khóa bằng nét ngang dài ở đáy.',
        memoryTipVi: 'Ba nét ngang tượng trưng cho Trời – Người – Đất, nét sổ thẳng ở giữa nối thông cả ba cõi chính là bậc Vương (王).',
      },
      {
        character: '老',
        pinyin: 'lǎo',
        meaningVi: 'già dặn, giàu kinh nghiệm, thầy',
        radical: '老',
        radicalNameVi: 'Bộ Lão (老)',
        radicalMeaningVi: 'Người lớn tuổi, bậc trưởng bối',
        structureVi: 'Kết cấu Trên – Dưới / Bán bao vây',
        components: '耂 (lão đầu: 土 + 丿) + 匕 (chủy)',
        strokes: 6,
        strokeNamesVi: ['1. Ngang (一)', '2. Sổ (丨)', '3. Ngang dài (一)', '4. Phẩy dài (丿)', '5. Phẩy ngắn (丿)', '6. Sổ cong móc (乚)'],
        writingOrderVi: 'Viết chữ Thổ (土) phía trên trước, kéo nét phẩy dài chéo từ phải qua trái, rồi viết bộ Chủy (匕) ở phía dưới.',
        memoryTipVi: 'Hình ảnh người trưởng bối tóc dài chống gậy (耂 + 匕), biểu thị người giàu tri thức và kinh nghiệm.',
      },
      {
        character: '师',
        pinyin: 'shī',
        meaningVi: 'thầy giáo, bậc thầy',
        radical: '巾',
        radicalNameVi: 'Bộ Cân (巾)',
        radicalMeaningVi: 'Khăn, vải, cờ hiệu chỉ huy',
        structureVi: 'Kết cấu Trái – Phải (左右结构)',
        components: '丨 + 丿 (hai nét bên trái) + 一 + 巾 (bên phải)',
        strokes: 6,
        strokeNamesVi: ['1. Sổ ngắn (丨)', '2. Phẩy (丿)', '3. Ngang (一)', '4. Sổ (丨)', '5. Ngang gập móc (𠃌)', '6. Sổ giữa (丨)'],
        writingOrderVi: 'Viết nét sổ và nét phẩy bên trái trước, sau đó sang bên phải viết nét ngang trên cùng rồi viết bộ Cân (巾) ở dưới.',
        memoryTipVi: 'Người cầm cờ hiệu (巾) dẫn dắt và truyền dạy kiến thức cho học trò chính là người thầy (师).',
      },
    ],
  },
  {
    id: 'dajia',
    numberLabel: '②',
    textIndex: 2,
    hanzi: '大家',
    pinyin: 'dàjiā',
    posAbbr: 'pron.',
    partOfSpeechVi: 'Đại từ',
    meaningVi: 'mọi người, cả nhà, cả lớp',
    meaningEn: 'everybody, everyone',
    exampleHanzi: '大家好！',
    examplePinyin: 'Dàjiā hǎo!',
    exampleMeaningVi: 'Chào mọi người! / Chào cả lớp!',
    memoryTipVi:
      '大 là to lớn, 家 là nhà: 大家 nghĩa đen là “cả đại gia đình”, dùng để gọi chung tất cả mọi người có mặt. “大家好！” là câu chào mở đầu cực kỳ tự nhiên khi bước vào lớp học hoặc cuộc họp.',
    characters: [
      {
        character: '大',
        pinyin: 'dà',
        meaningVi: 'to, lớn',
        radical: '大',
        radicalNameVi: 'Bộ Đại (大)',
        radicalMeaningVi: 'To lớn, rộng lớn',
        structureVi: 'Chữ độc thể (单一结构)',
        components: '一 (ngang) + 人 (nhân)',
        strokes: 3,
        strokeNamesVi: ['1. Ngang (一)', '2. Phẩy (丿)', '3. Mác (㇏)'],
        writingOrderVi: 'Viết nét ngang trước, sau đó viết nét phẩy từ trên xuyên qua giữa nét ngang sang trái, rồi kéo nét mác sang phải.',
        memoryTipVi: 'Hình ảnh một người (人) dang rộng cả hai tay (一) hết cỡ để diễn tả sự to lớn (大).',
      },
      {
        character: '家',
        pinyin: 'jiā',
        meaningVi: 'nhà, gia đình',
        radical: '宀',
        radicalNameVi: 'Bộ Miên (宀)',
        radicalMeaningVi: 'Mái nhà che chở',
        structureVi: 'Kết cấu Trên – Dưới (上下结构)',
        components: '宀 (mái nhà) + 豕 (thỉ - con lợn, tài sản sung túc)',
        strokes: 10,
        strokeNamesVi: [
          '1. Chấm đỉnh mái 宀 (丶)',
          '2. Chấm trái mái 宀 (丶)',
          '3. Ngang móc mái 宀 (乛)',
          '4. Ngang ngắn dưới mái (一)',
          '5. Phẩy trên sang trái (丿)',
          '6. Cong móc trục lưng giữa (㇁)',
          '7. Phẩy giữa bên trái (丿)',
          '8. Phẩy dài dưới bên trái (丿)',
          '9. Phẩy ngắn bên phải (丿)',
          '10. Mác sang phải (㇏)',
        ],
        writingOrderVi:
          'Ở trên viết bộ Miên (宀: 1. Chấm giữa trên đỉnh → 2. Chấm trái → 3. Ngang móc). Ở dưới phần 豕 (7 nét) viết theo đúng thứ tự: 4. Ngang ngắn → 5. Phẩy trên sang trái → 6. Cong móc làm trục lưng giữa → 7. Phẩy giữa trái → 8. Phẩy dài dưới trái → 9. Phẩy ngắn bên phải hướng vào trục lưng → 10. Mác sang phải.',
        memoryTipVi: 'Dưới mái nhà (宀) có chăn nuôi gia súc sung túc (豕) chính là tổ ấm gia đình (家).',
      },
    ],
  },
  {
    id: 'hao',
    numberLabel: '③',
    textIndex: 2,
    hanzi: '好',
    pinyin: 'hǎo',
    posAbbr: 'adj.',
    partOfSpeechVi: 'Tính từ',
    meaningVi: 'tốt, khỏe, hay, được',
    meaningEn: 'good; fine',
    exampleHanzi: '大家好！',
    examplePinyin: 'Dàjiā hǎo!',
    exampleMeaningVi: 'Chào mọi người!',
    memoryTipVi:
      'Đặt 好 sau bất kỳ đại từ hoặc danh từ chỉ người nào cũng tạo thành lời chào: 你好 (Chào bạn), 您好 (Chào thầy/cô), 你们好 (Chào các bạn), 大家好 (Chào mọi người), 王老师好 (Chào cô Vương).',
    characters: [
      {
        character: '好',
        pinyin: 'hǎo',
        meaningVi: 'tốt, khỏe, đẹp',
        radical: '女',
        radicalNameVi: 'Bộ Nữ (女)',
        radicalMeaningVi: 'Người phụ nữ',
        structureVi: 'Kết cấu Trái – Phải (左右结构)',
        components: '女 (nữ) + 子 (tử)',
        strokes: 6,
        strokeNamesVi: [
          '1. Phẩy chấm bộ 女 (𡿨)',
          '2. Phẩy bộ 女 (丿)',
          '3. Hất bộ 女 (㇀)',
          '4. Ngang phẩy đầu chữ 子 (㇇)',
          '5. Cong móc trục giữa chữ 子 (㇁)',
          '6. Ngang dài cắt ngang chữ 子 (一)',
        ],
        writingOrderVi:
          'Bên trái viết bộ Nữ biến thể (女: 1. Phẩy chấm → 2. Phẩy → 3. Hất gọn bên trái); bên phải viết chữ Tử (子: 4. Ngang phẩy → 5. Cong móc ở giữa → 6. Ngang dài cắt ngang qua).',
        memoryTipVi: 'Mẹ (女) bế con (子) là hình ảnh biểu trưng cho sự tốt lành, viên mãn (好).',
      },
    ],
  },
  {
    id: 'xuesheng',
    numberLabel: '④',
    textIndex: 2,
    hanzi: '学生',
    pinyin: 'xuésheng',
    posAbbr: 'n.',
    partOfSpeechVi: 'Danh từ',
    meaningVi: 'học sinh, sinh viên',
    meaningEn: 'student',
    exampleHanzi: '学生们学习打招呼用语。',
    examplePinyin: 'Xuéshengmen xuéxí dǎ zhāohu yòngyǔ.',
    exampleMeaningVi: 'Các bạn học sinh học các câu chào hỏi.',
    memoryTipVi:
      '学 là học tập, 生 là người/học trò (như tiên sinh, thư sinh). Ghép lại 学生 là học sinh, sinh viên. Lưu ý chữ 生 trong 学生 đọc thanh nhẹ (xuésheng).',
    characters: [
      {
        character: '学',
        pinyin: 'xué',
        meaningVi: 'học tập',
        radical: '子',
        radicalNameVi: 'Bộ Tử (子)',
        radicalMeaningVi: 'Đứa trẻ, con cái',
        structureVi: 'Kết cấu Trên – Dưới (上下结构)',
        components: '⺍ (ba nét chấm/phẩy) + 冖 (mịch - mái che trường học) + 子 (đứa trẻ)',
        strokes: 8,
        strokeNamesVi: [
          '1. Chấm trái trên (丶)',
          '2. Chấm giữa trên (丶)',
          '3. Phẩy phải trên (丿)',
          '4. Chấm trái mái 冖 (丶)',
          '5. Ngang móc mái 冖 (乛)',
          '6. Ngang phẩy đầu chữ 子 (㇇)',
          '7. Cong móc trục giữa chữ 子 (㇁)',
          '8. Ngang dài cắt ngang chữ 子 (一)',
        ],
        writingOrderVi:
          'Viết 3 nét nhỏ phía trên từ trái sang phải (1. Chấm trái → 2. Chấm giữa → 3. Phẩy phải) → viết mái 冖 (4. Chấm trái → 5. Ngang móc) → cuối cùng viết chữ Tử (子: 6. Ngang phẩy → 7. Cong móc → 8. Ngang dài) ở dưới.',
        memoryTipVi: 'Đứa trẻ (子) ngồi dưới mái trường (冖) tiếp thu ánh sáng tri thức (⺍) là đang học tập (学).',
      },
      {
        character: '生',
        pinyin: 'shēng',
        meaningVi: 'sinh sống, học trò, nảy mầm',
        radical: '生',
        radicalNameVi: 'Bộ Sinh (生)',
        radicalMeaningVi: 'Sinh sôi, nảy nở, sự sống',
        structureVi: 'Chữ độc thể (单一结构)',
        components: '丿 + 土 (cây non mọc lên từ mặt đất)',
        strokes: 5,
        strokeNamesVi: ['1. Phẩy ngắn (丿)', '2. Ngang trên (一)', '3. Ngang giữa (一)', '4. Sổ giữa (丨)', '5. Ngang đáy dài (一)'],
        writingOrderVi: 'Viết nét phẩy ngắn bên trái trước → nét ngang trên → nét ngang giữa → nét sổ thẳng ở giữa → khóa bằng nét ngang dài ở đáy.',
        memoryTipVi: 'Hình ảnh mầm cây (丿) vươn lên từ mặt đất (土) biểu thị sự sinh trưởng và người học trò đang lớn lên (生).',
      },
    ],
  },
  {
    id: 'men',
    numberLabel: '⑤',
    textIndex: 2,
    hanzi: '们',
    pinyin: 'men',
    posAbbr: 'suf.',
    partOfSpeechVi: 'Hậu tố số nhiều',
    meaningVi: 'các, những (hậu tố chỉ số nhiều cho người)',
    meaningEn: 'plural suffix for personal pronouns or human nouns',
    exampleHanzi: '同学们，再见！',
    examplePinyin: 'Tóngxuémen, zàijiàn!',
    exampleMeaningVi: 'Chào tạm biệt các em / các bạn học!',
    memoryTipVi:
      'Đặt 们 (đọc thanh nhẹ “men”) ngay sau đại từ nhân xưng hoặc danh từ chỉ người để chuyển sang số nhiều: 你 → 你们 (các bạn), 学生 → 学生们 (các học sinh), 同学 → 同学们 (các bạn học).',
    characters: [
      {
        character: '们',
        pinyin: 'men',
        meaningVi: 'các, những (chỉ nhóm người)',
        radical: '亻',
        radicalNameVi: 'Bộ Nhân đứng (亻)',
        radicalMeaningVi: 'Con người',
        structureVi: 'Kết cấu Trái – Phải (左右结构)',
        components: '亻 (nhân đứng - người) + 门 (môn - cánh cửa, gợi âm đọc “men”)',
        strokes: 5,
        strokeNamesVi: ['1. Phẩy (丿)', '2. Sổ (丨)', '3. Chấm (丶)', '4. Sổ (丨)', '5. Ngang gập móc (𠃌)'],
        writingOrderVi: 'Viết bộ Nhân đứng (亻) bên trái trước, sau đó viết bộ Môn (门: chấm → sổ trái → ngang gập móc phải).',
        memoryTipVi: 'Nhiều người (亻) cùng bước qua một cánh cửa (门 - môn, âm “mén”) → hậu tố 们 (men) chỉ số nhiều cho người!',
      },
    ],
  },
  {
    id: 'laoshi',
    numberLabel: '⑥',
    textIndex: 2,
    hanzi: '老师',
    pinyin: 'lǎoshī',
    posAbbr: 'n.',
    partOfSpeechVi: 'Danh từ',
    meaningVi: 'giáo viên, thầy giáo, cô giáo',
    meaningEn: 'teacher',
    exampleHanzi: '老师，您好！',
    examplePinyin: 'Lǎoshī, nín hǎo!',
    exampleMeaningVi: 'Em chào cô / thầy ạ!',
    memoryTipVi:
      '老师 dùng chung cho cả thầy giáo và cô giáo. Khi chào thầy cô, người Trung Quốc thường nói “老师好！” hoặc kính trọng hơn là “老师，您好！”.',
    characters: [
      {
        character: '老',
        pinyin: 'lǎo',
        meaningVi: 'già dặn, dày dặn kinh nghiệm',
        radical: '老',
        radicalNameVi: 'Bộ Lão (老)',
        radicalMeaningVi: 'Người trưởng bối',
        structureVi: 'Kết cấu Trên – Dưới',
        components: '耂 (lão đầu) + 匕 (chủy)',
        strokes: 6,
        strokeNamesVi: ['1. Ngang (一)', '2. Sổ (丨)', '3. Ngang dài (一)', '4. Phẩy dài (丿)', '5. Phẩy ngắn (丿)', '6. Sổ cong móc (乚)'],
        writingOrderVi: 'Viết 土 ở trên → nét phẩy dài chéo xuống trái → bộ 匕 ở dưới.',
        memoryTipVi: 'Bậc trưởng bối giàu kinh nghiệm, uyên bác (老).',
      },
      {
        character: '师',
        pinyin: 'shī',
        meaningVi: 'thầy dạy học, chuyên gia',
        radical: '巾',
        radicalNameVi: 'Bộ Cân (巾)',
        radicalMeaningVi: 'Khăn, cờ hiệu',
        structureVi: 'Kết cấu Trái – Phải',
        components: '丨 + 丿 + 一 + 巾',
        strokes: 6,
        strokeNamesVi: ['1. Sổ ngắn (丨)', '2. Phẩy (丿)', '3. Ngang (一)', '4. Sổ (丨)', '5. Ngang gập móc (𠃌)', '6. Sổ giữa (丨)'],
        writingOrderVi: 'Viết hai nét bên trái (sổ, phẩy) trước, rồi viết nét ngang và bộ Cân (巾) bên phải.',
        memoryTipVi: 'Người thầy (师) dẫn đường chỉ lối cho học trò.',
      },
    ],
  },
  {
    id: 'nin',
    numberLabel: '⑦',
    textIndex: 2,
    hanzi: '您',
    pinyin: 'nín',
    posAbbr: 'pron.',
    partOfSpeechVi: 'Đại từ kính ngữ',
    meaningVi: 'ngài, ông, bà, thầy, cô (ngôi thứ 2 kính trọng)',
    meaningEn: 'you (polite / honorific)',
    exampleHanzi: '老师，您好！',
    examplePinyin: 'Lǎoshī, nín hǎo!',
    exampleMeaningVi: 'Chúng em chào cô / thầy ạ!',
    memoryTipVi:
      'Đặt chữ 你 (bạn) lên trên chữ 心 (trái tim, tấm lòng): 您 là đặt người đối diện lên trên trái tim mình — dùng để xưng hô kính trọng với thầy cô, ông bà, cấp trên.',
    characters: [
      {
        character: '您',
        pinyin: 'nín',
        meaningVi: 'ngài, thầy/cô, ông/bà (kính칭)',
        radical: '心',
        radicalNameVi: 'Bộ Tâm (心)',
        radicalMeaningVi: 'Trái tim, tấm lòng, tình cảm',
        structureVi: 'Kết cấu Trên – Dưới (上下结构)',
        components: '你 (bạn) + 心 (tâm - trái tim)',
        strokes: 11,
        strokeNamesVi: [
          '1. Phẩy bộ 亻 (丿)',
          '2. Sổ bộ 亻 (丨)',
          '3. Phẩy trên của 尔 (丿)',
          '4. Ngang móc của 尔 (乛)',
          '5. Sổ móc trục giữa 尔 (亅)',
          '6. Phẩy trái dưới 尔 (丿)',
          '7. Chấm phải dưới 尔 (丶)',
          '8. Chấm trái bộ 心 (丶)',
          '9. Nằm móc bộ 心 (㇃)',
          '10. Chấm giữa bộ 心 (丶)',
          '11. Chấm phải bộ 心 (丶)',
        ],
        writingOrderVi: 'Viết hoàn chỉnh chữ 你 ở nửa trên trước (7 nét), sau đó viết bộ Tâm (心: chấm trái → nét nằm cong móc → chấm giữa → chấm phải) ở nửa dưới.',
        memoryTipVi: 'Chữ 你 ở trên, chữ 心 (trái tim) nâng đỡ ở dưới → thể hiện sự tôn kính từ tận đáy lòng (您)!',
      },
    ],
  },
  {
    id: 'nimen',
    numberLabel: '⑧',
    textIndex: 2,
    hanzi: '你们',
    pinyin: 'nǐmen',
    posAbbr: 'pron.',
    partOfSpeechVi: 'Đại từ số nhiều',
    meaningVi: 'các bạn, các em, các anh/chị',
    meaningEn: 'you (plural)',
    exampleHanzi: '你们好！',
    examplePinyin: 'Nǐmen hǎo!',
    exampleMeaningVi: 'Chào các bạn!',
    memoryTipVi:
      '你 (bạn - 1 người) + 们 (hậu tố số nhiều) = 你们 (các bạn - từ 2 người trở lên). Khi chào một nhóm bạn bè hoặc học sinh, nói “你们好！” (Chào các bạn!).',
    characters: [
      {
        character: '你',
        pinyin: 'nǐ',
        meaningVi: 'bạn (ngôi thứ 2)',
        radical: '亻',
        radicalNameVi: 'Bộ Nhân đứng (亻)',
        radicalMeaningVi: 'Con người',
        structureVi: 'Kết cấu Trái – Phải',
        components: '亻 + 尔',
        strokes: 7,
        strokeNamesVi: [
          '1. Phẩy bộ 亻 (丿)',
          '2. Sổ bộ 亻 (丨)',
          '3. Phẩy trên của 尔 (丿)',
          '4. Ngang móc của 尔 (乛)',
          '5. Sổ móc giữa của 尔 (亅)',
          '6. Phẩy trái dưới (丿)',
          '7. Chấm phải dưới (丶)',
        ],
        writingOrderVi: 'Viết bộ Nhân đứng (亻: phẩy → sổ) bên trái trước, sau đó viết phần 尔 bên phải (phẩy trên → ngang móc → sổ móc giữa → phẩy trái → chấm phải).',
        memoryTipVi: 'Đại từ ngôi thứ hai số ít (你).',
      },
      {
        character: '们',
        pinyin: 'men',
        meaningVi: 'các, những (số nhiều)',
        radical: '亻',
        radicalNameVi: 'Bộ Nhân đứng (亻)',
        radicalMeaningVi: 'Con người',
        structureVi: 'Kết cấu Trái – Phải',
        components: '亻 + 门',
        strokes: 5,
        strokeNamesVi: [
          '1. Phẩy bộ 亻 (丿)',
          '2. Sổ bộ 亻 (丨)',
          '3. Chấm trên trái bộ 门 (丶)',
          '4. Sổ trái bộ 门 (丨)',
          '5. Ngang gập móc phải bộ 门 (𠃌)',
        ],
        writingOrderVi: 'Viết bộ Nhân đứng (亻: phẩy → sổ) bên trái trước, bộ Môn (门: chấm trên trái → sổ trái → ngang gập móc phải) bên phải sau.',
        memoryTipVi: 'Hậu tố tạo số nhiều cho đại từ và danh từ chỉ người.',
      },
    ],
  },
  {
    id: 'xiexie',
    numberLabel: '⑨',
    textIndex: 3,
    hanzi: '谢谢',
    pinyin: 'xièxie',
    posAbbr: 'v.',
    partOfSpeechVi: 'Động từ',
    meaningVi: 'cảm ơn',
    meaningEn: 'thank you; to thank',
    exampleHanzi: '谢谢！',
    examplePinyin: 'Xièxie!',
    exampleMeaningVi: 'Cảm ơn!',
    memoryTipVi:
      'Chữ 谢 được lặp lại hai lần (chữ thứ hai đọc thanh nhẹ “xièxie”) giúp lời cảm ơn nghe mềm mại, lịch sự. Có thể ghép thêm người được cảm ơn ở sau: 谢谢你 (Cảm ơn bạn), 谢谢老师 (Cảm ơn cô/thầy).',
    characters: [
      {
        character: '谢',
        pinyin: 'xiè',
        meaningVi: 'cảm tạ, cảm ơn',
        radical: '讠',
        radicalNameVi: 'Bộ Ngôn (讠)',
        radicalMeaningVi: 'Lời nói, ngôn từ',
        structureVi: 'Kết cấu Trái – Giữa – Phải (左中右结构)',
        components: '讠 (ngôn - lời nói) + 身 (thân - cúi mình) + 寸 (thốn - phép tắc, chừng mực)',
        strokes: 12,
        strokeNamesVi: [
          '1. Chấm (丶)',
          '2. Ngang gập đề (㇊)',
          '3. Phẩy (丿)',
          '4. Sổ (丨)',
          '5. Ngang gập móc (𠃌)',
          '6. Ngang (一)',
          '7. Ngang (一)',
          '8. Ngang đề (㇀)',
          '9. Phẩy dài (丿)',
          '10. Ngang (一)',
          '11. Sổ móc (亅)',
          '12. Chấm (丶)',
        ],
        writingOrderVi: 'Viết bộ Ngôn (讠) bên trái trước → bộ Thân (身) ở giữa → bộ Thốn (寸) ở bên phải.',
        memoryTipVi: 'Dùng lời nói (讠), cúi tấm thân mình (身) đúng mực lễ nghĩa (寸) để bày tỏ lòng biết ơn (谢)!',
      },
    ],
  },
  {
    id: 'bu-keqi',
    numberLabel: '⑩',
    textIndex: 3,
    hanzi: '不客气',
    pinyin: 'bú kèqi',
    posAbbr: 'phr.',
    partOfSpeechVi: 'Cụm từ giao tiếp',
    meaningVi: 'không có gì, đừng khách sáo',
    meaningEn: "you're welcome; don't mention it",
    exampleHanzi: '不客气！',
    examplePinyin: 'Bú kèqi!',
    exampleMeaningVi: 'Không có gì! / Đừng khách sáo!',
    memoryTipVi:
      '不 là không, 客气 là khách sáo: 不客气 nghĩa là “đừng khách sáo / không có gì đâu”. Lưu ý biến điệu của 不: bình thường đọc thanh 4 (bù), nhưng khi đứng trước chữ thanh 4 như 客 (kè) thì 不 đổi thành thanh 2 → “bú kèqi”!',
    characters: [
      {
        character: '不',
        pinyin: 'bù / bú',
        meaningVi: 'không, chẳng',
        radical: '一',
        radicalNameVi: 'Bộ Nhất (一)',
        radicalMeaningVi: 'Số một, đường ngang',
        structureVi: 'Chữ độc thể (单一结构)',
        components: '一 (ngang) + 丿 (phẩy) + 丨 (sổ) + 丶 (chấm)',
        strokes: 4,
        strokeNamesVi: ['1. Ngang (一)', '2. Phẩy (丿)', '3. Sổ (丨)', '4. Chấm phải (丶)'],
        writingOrderVi: 'Viết nét ngang trên cùng → nét phẩy chéo sang trái → nét sổ thẳng từ giữa nét phẩy xuống → nét chấm bên phải.',
        memoryTipVi: 'Chim bay thẳng lên trời chạm mây (一) không xuống nữa → từ phủ định “không” (不).',
      },
      {
        character: '客',
        pinyin: 'kè',
        meaningVi: 'khách, khách khứa',
        radical: '宀',
        radicalNameVi: 'Bộ Miên (宀)',
        radicalMeaningVi: 'Mái nhà',
        structureVi: 'Kết cấu Trên – Dưới (上下结构)',
        components: '宀 (mái nhà) + 各 (các - mỗi người)',
        strokes: 9,
        strokeNamesVi: [
          '1. Chấm đỉnh mái 宀 (丶)',
          '2. Chấm trái mái 宀 (丶)',
          '3. Ngang móc mái 宀 (乛)',
          '4. Phẩy bộ 夂 (丿)',
          '5. Ngang phẩy bộ 夂 (㇇)',
          '6. Mác bộ 夂 (㇏)',
          '7. Sổ trái bộ 口 (丨)',
          '8. Ngang gập bộ 口 (𠃍)',
          '9. Ngang đóng đáy bộ 口 (一)',
        ],
        writingOrderVi:
          'Viết mái nhà 宀 (1. Chấm trên → 2. Chấm trái → 3. Ngang móc) ở trên trước, sau đó viết chữ Các (各): bộ Truy 夂 ở giữa (4. Phẩy → 5. Ngang phẩy → 6. Mác) rồi bộ Khẩu 口 ở đáy (7. Sổ trái → 8. Ngang gập → 9. Ngang đáy).',
        memoryTipVi: 'Người từ nơi khác (各) bước vào dưới mái nhà mình (宀) chính là vị khách quý (客).',
      },
      {
        character: '气',
        pinyin: 'qì',
        meaningVi: 'khí, thái độ, hơi thở',
        radical: '气',
        radicalNameVi: 'Bộ Khí (气)',
        radicalMeaningVi: 'Hơi thở, không khí, khí chất',
        structureVi: 'Kết cấu Bán bao vây',
        components: '𠂉 + 一 + 乁 (ba làn hơi bay lên)',
        strokes: 4,
        strokeNamesVi: ['1. Phẩy ngắn (丿)', '2. Ngang trên (一)', '3. Ngang ngắn giữa (一)', '4. Ngang cong móc nghiêng (⺄)'],
        writingOrderVi: 'Viết nét phẩy ngắn đầu tiên → nét ngang trên → nét ngang giữa → nét ngang uốn cong kéo xuống phải và móc lên.',
        memoryTipVi: 'Ba nét ngang uốn lượn như làn hơi nước và đám mây bay lên trời (气).',
      },
    ],
  },
  {
    id: 'tongxue',
    numberLabel: '⑪',
    textIndex: 3,
    hanzi: '同学',
    pinyin: 'tóngxué',
    posAbbr: 'n.',
    partOfSpeechVi: 'Danh từ',
    meaningVi: 'bạn học, bạn cùng lớp',
    meaningEn: 'classmate; schoolmate',
    exampleHanzi: '同学们，再见！',
    examplePinyin: 'Tóngxuémen, zàijiàn!',
    exampleMeaningVi: 'Chào tạm biệt các em / các bạn học!',
    memoryTipVi:
      '同 là cùng nhau (đồng), 学 là học tập: 同学 (đồng học) là người học cùng lớp, cùng trường. Thầy cô thường gọi cả lớp là “同学们” (Các em học sinh / Các bạn học).',
    characters: [
      {
        character: '同',
        pinyin: 'tóng',
        meaningVi: 'cùng, giống nhau (đồng)',
        radical: '口',
        radicalNameVi: 'Bộ Khẩu (口) / Bộ Quynh (冂)',
        radicalMeaningVi: 'Miệng nói / Khung bao quanh',
        structureVi: 'Kết cấu Bán bao vây (半包围结构)',
        components: '冂 (khung ngoài) + 一 (một) + 口 (miệng)',
        strokes: 6,
        strokeNamesVi: ['1. Sổ trái (丨)', '2. Ngang gập móc (𠃌)', '3. Ngang trong (一)', '4. Sổ (丨)', '5. Ngang gập (𠃍)', '6. Ngang đáy (一)'],
        writingOrderVi: 'Viết khung ngoài 冂 trước (sổ trái → ngang gập móc phải), rồi viết nét ngang 一 và chữ Khẩu 口 ở bên trong.',
        memoryTipVi: 'Dưới cùng một mái vòm (冂), mọi người cùng nói một lời (一 + 口) là đồng lòng, cùng nhau (同).',
      },
      {
        character: '学',
        pinyin: 'xué',
        meaningVi: 'học tập',
        radical: '子',
        radicalNameVi: 'Bộ Tử (子)',
        radicalMeaningVi: 'Con cái, học trò',
        structureVi: 'Kết cấu Trên – Dưới',
        components: '⺍ + 冖 + 子',
        strokes: 8,
        strokeNamesVi: [
          '1. Chấm trái trên (丶)',
          '2. Chấm giữa trên (丶)',
          '3. Phẩy phải trên (丿)',
          '4. Chấm trái mái 冖 (丶)',
          '5. Ngang móc mái 冖 (乛)',
          '6. Ngang phẩy đầu chữ 子 (㇇)',
          '7. Cong móc trục giữa chữ 子 (㇁)',
          '8. Ngang dài cắt ngang chữ 子 (一)',
        ],
        writingOrderVi: 'Viết 3 nét nhỏ phía trên (chấm trái → chấm giữa → phẩy phải) → mái 冖 (chấm trái → ngang móc) → chữ Tử (子: ngang phẩy → cong móc → ngang dài) ở dưới.',
        memoryTipVi: 'Cùng nhau học tập dưới một mái trường (同学).',
      },
    ],
  },
  {
    id: 'zaijian',
    numberLabel: '⑫',
    textIndex: 3,
    hanzi: '再见',
    pinyin: 'zàijiàn',
    posAbbr: 'v.',
    partOfSpeechVi: 'Động từ / Lời chào',
    meaningVi: 'tạm biệt, hẹn gặp lại',
    meaningEn: 'goodbye; see you again',
    exampleHanzi: '老师，再见！',
    examplePinyin: 'Lǎoshī, zàijiàn!',
    exampleMeaningVi: 'Chào tạm biệt cô ạ!',
    memoryTipVi:
      '再 là một lần nữa (lại), 见 là gặp gỡ/nhìn thấy (kiến): 再见 nghĩa đen là “hẹn gặp lại lần nữa” — lời chào tạm biệt ấm áp và lịch sự trong mọi hoàn cảnh.',
    characters: [
      {
        character: '再',
        pinyin: 'zài',
        meaningVi: 'lại, lần nữa (tái)',
        radical: '冂',
        radicalNameVi: 'Bộ Quynh (冂) / Bộ Nhất (一)',
        radicalMeaningVi: 'Khung vòm / Lặp lại',
        structureVi: 'Kết cấu Độc thể / Bán bao vây',
        components: '一 + 冂 + 土 (ngang trên, khung dưới và chữ Thổ ở giữa)',
        strokes: 6,
        strokeNamesVi: ['1. Ngang trên (一)', '2. Sổ trái (丨)', '3. Ngang gập móc (𠃌)', '4. Sổ giữa (丨)', '5. Ngang giữa (一)', '6. Ngang đáy dài (一)'],
        writingOrderVi: 'Viết nét ngang trên cùng → khung 冂 (sổ trái, ngang gập móc) → nét sổ ở giữa → nét ngang ngắn bên trong → nét ngang dài xuyên qua hai bên.',
        memoryTipVi: 'Nét ngang lặp lại hai tầng từ trên xuống dưới, biểu thị sự lặp lại thêm một lần nữa (再 - tái).',
      },
      {
        character: '见',
        pinyin: 'jiàn',
        meaningVi: 'gặp gỡ, nhìn thấy (kiến)',
        radical: '见',
        radicalNameVi: 'Bộ Kiến (见)',
        radicalMeaningVi: 'Nhìn thấy, gặp mặt',
        structureVi: 'Kết cấu Trên – Dưới',
        components: '冂 (con mắt giản lược) + 儿 (đôi chân người)',
        strokes: 4,
        strokeNamesVi: ['1. Sổ (丨)', '2. Ngang gập (𠃍)', '3. Phẩy (丿)', '4. Sổ cong móc (乚)'],
        writingOrderVi: 'Viết khung 冂 phía trên trước (sổ → ngang gập), sau đó viết nét phẩy sang trái và nét sổ cong móc sang phải (儿).',
        memoryTipVi: 'Đôi mắt ở trên (冂) đặt trên đôi chân bước đi (儿): bước tới để nhìn thấy và gặp nhau (见).',
      },
    ],
  },
];

export const HSK1_L1_TEXT_SLIDES: Hsk1TextSlide[] = [
  {
    textNumber: 1,
    pageNumber: '001',
    audioTrackLabel: '1-1',
    newWordsAudioLabel: '1-2',
    contextZh: '开学第一天，在办公室里，王一飞和AI助教小语打招呼。',
    contextPinyin: 'Kāixué dì-yī tiān, zài bàngōngshì lǐ, Wáng Yīfēi hé AI zhùjiào Xiǎoyǔ dǎ zhāohu.',
    contextVi: 'Ngày đầu tiên khai giảng, trong văn phòng, cô Vương Nhất Phi chào trợ giảng AI Tiểu Ngữ.',
    contextEn: 'On the first day of school, in the office, Wang Yifei was greeting the AI assistant Xiaoyu.',
    sceneImage: {
      page: 1,
      x: 54.0,
      y: 57.5,
      w: 35.8,
      h: 17.8,
      alt: 'Cô Vương Nhất Phi chào trợ giảng AI Tiểu Ngữ trong văn phòng',
    },
    layoutStyle: 'side-by-side',
    turns: [
      {
        id: 't1-1',
        speakerId: 'wang_yifei',
        hanzi: 'AI小语，你好！',
        pinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
        meaningVi: 'Chào AI Tiểu Ngữ!',
        meaningEn: 'Hello, AI Xiaoyu!',
      },
      {
        id: 't1-2',
        speakerId: 'xiaoyu',
        hanzi: '王老师，你好！',
        pinyin: 'Wáng lǎoshī, nǐ hǎo!',
        meaningVi: 'Em chào cô Vương ạ!',
        meaningEn: 'Hello, Ms. Wang!',
      },
    ],
    vocabIds: ['ni-hao', 'wang-laoshi'],
    activities: [
      {
        zh: '朗读对话。',
        pinyin: 'Lǎngdú duìhuà.',
        vi: 'Đọc to đoạn hội thoại theo giọng đọc mẫu.',
        en: 'Read the dialogue aloud.',
      },
    ],
  },
  {
    textNumber: 2,
    pageNumber: '002',
    audioTrackLabel: '1-3',
    newWordsAudioLabel: '1-4',
    contextZh: '开学第一天，课堂上，学生们学习打招呼用语。',
    contextPinyin: 'Kāixué dì-yī tiān, kètáng shàng, xuéshengmen xuéxí dǎ zhāohu yòngyǔ.',
    contextVi: 'Ngày đầu tiên khai giảng, trên lớp học, các bạn học sinh học các câu chào hỏi.',
    contextEn: 'On the first day of school, in class, the students were learning greeting expressions.',
    xiaoyuTip: {
      hanzi: '“您”，敬称，对年长者或尊敬的人使用。',
      pinyin: '“Nín”, jìngchēng, duì niánzhǎngzhě huò zūnjìng de rén shǐyòng.',
      meaningVi: '“您” (nín) là đại từ xưng hô kính trọng, dùng khi nói chuyện với người lớn tuổi hoặc người mà mình tôn kính (như thầy cô, cấp trên).',
      meaningEn: '“您” is an honorific pronoun used to address elders or individuals you respect.',
      targetChar: '您',
    },
    sceneImage: {
      page: 2,
      x: 41.4,
      y: 32.7,
      w: 49.2,
      h: 18.7,
      alt: 'Các bạn học sinh trên lớp học vẫy tay chào cô giáo và Tiểu Ngữ',
    },
    layoutStyle: 'side-by-side',
    turns: [
      {
        id: 't2-1',
        speakerId: 'wang_yifei',
        hanzi: '大家好！',
        pinyin: 'Dàjiā hǎo!',
        meaningVi: 'Chào cả lớp! / Chào mọi người!',
        meaningEn: 'Hello, everyone!',
      },
      {
        id: 't2-2',
        speakerId: 'students',
        hanzi: '老师，您好！',
        pinyin: 'Lǎoshī, nín hǎo!',
        meaningVi: 'Chúng em chào cô ạ!',
        meaningEn: 'Hello, teacher!',
        highlightChar: '您',
      },
      {
        id: 't2-3',
        speakerId: 'xiaoyu',
        hanzi: '你们好！',
        pinyin: 'Nǐmen hǎo!',
        meaningVi: 'Chào các bạn!',
        meaningEn: 'Hello, all!',
      },
      {
        id: 't2-4',
        speakerId: 'students',
        hanzi: '你好，小语！',
        pinyin: 'Nǐ hǎo, Xiǎoyǔ!',
        meaningVi: 'Chào bạn, Tiểu Ngữ!',
        meaningEn: 'Hello, Xiaoyu!',
      },
    ],
    vocabIds: ['dajia', 'hao', 'xuesheng', 'men', 'laoshi', 'nin', 'nimen'],
    activities: [
      {
        zh: '分角色朗读对话。',
        pinyin: 'Fēn juésè lǎngdú duìhuà.',
        vi: 'Đọc phân vai đoạn hội thoại.',
        en: 'Role-play the dialogue.',
      },
      {
        zh: '两人一组或多人一组，用真实姓名对话。',
        pinyin: 'Liǎng rén yì zǔ huò duō rén yì zǔ, yòng zhēnshí xìngmíng duìhuà.',
        vi: 'Ghép cặp hoặc lập nhóm, dùng tên thật của mình để thực hành chào hỏi.',
        en: 'Work in pairs or groups and have a dialogue using your real names.',
      },
    ],
  },
  {
    textNumber: 3,
    pageNumber: '003',
    audioTrackLabel: '1-5',
    newWordsAudioLabel: '1-6',
    contextZh: '开学第一天，课堂上，学生们学习致谢语、告别语。',
    contextPinyin: 'Kāixué dì-yī tiān, kètáng shàng, xuéshengmen xuéxí zhìxièyǔ, gàobiéyǔ.',
    contextVi: 'Ngày đầu tiên khai giảng, trên lớp học, các bạn học sinh học câu cảm ơn và chào tạm biệt.',
    contextEn: 'On the first day of school, in class, the students were learning expressions of gratitude and farewell.',
    sceneImage: {
      page: 3,
      x: 10.6,
      y: 24.5,
      w: 78.8,
      h: 24.8,
      alt: 'Cô Vương Nhất Phi và Tiểu Ngữ vẫy tay chào tạm biệt các bạn học sinh',
    },
    layoutStyle: 'top-banner',
    turns: [
      {
        id: 't3-1',
        speakerId: 'students',
        hanzi: '谢谢！',
        pinyin: 'Xièxie!',
        meaningVi: 'Cảm ơn!',
        meaningEn: 'Thank you!',
      },
      {
        id: 't3-2',
        speakerId: 'xiaoyu',
        hanzi: '不客气！',
        pinyin: 'Bú kèqi!',
        meaningVi: 'Không có gì! / Đừng khách sáo!',
        meaningEn: "You're welcome!",
      },
      {
        id: 't3-3',
        speakerId: 'wang_yifei',
        hanzi: '同学们，再见！',
        pinyin: 'Tóngxuémen, zàijiàn!',
        meaningVi: 'Chào tạm biệt các em!',
        meaningEn: 'Goodbye, class!',
      },
      {
        id: 't3-4',
        speakerId: 'students',
        hanzi: '老师，再见！',
        pinyin: 'Lǎoshī, zàijiàn!',
        meaningVi: 'Chào tạm biệt cô ạ!',
        meaningEn: 'Goodbye, teacher!',
      },
    ],
    vocabIds: ['xiexie', 'bu-keqi', 'tongxue', 'zaijian'],
    activities: [
      {
        zh: '分角色朗读对话。',
        pinyin: 'Fēn juésè lǎngdú duìhuà.',
        vi: 'Đọc phân vai đoạn hội thoại.',
        en: 'Role-play the dialogue.',
      },
      {
        zh: '两人一组，用对方的名字对话。',
        pinyin: 'Liǎng rén yì zǔ, yòng duìfāng de míngzi duìhuà.',
        vi: 'Hai người một nhóm, dùng tên của nhau để hội thoại cảm ơn và tạm biệt.',
        en: "Work in pairs and have a dialogue using each other's names.",
      },
    ],
  },
];

export const HSK1_L1_TONGUE_TWISTER = {
  pageNumber: '004' as const,
  audioTrackLabel: '1-7',
  lines: [
    {
      id: 'tt-1',
      hanzi: '妈种麻，我放马。',
      pinyin: 'Mā zhòng má, wǒ fàng mǎ.',
      vi: 'Mẹ trồng cây gai, tôi chăn ngựa.',
      en: 'Mom plants flax. I tend the horse.',
      words: [
        { hanzi: '妈', pinyin: 'Mā', tone: 1 },
        { hanzi: '种', pinyin: 'zhòng', tone: 4 },
        { hanzi: '麻', pinyin: 'má', tone: 2 },
        { hanzi: '，', pinyin: '', tone: 0 },
        { hanzi: '我', pinyin: 'wǒ', tone: 3 },
        { hanzi: '放', pinyin: 'fàng', tone: 4 },
        { hanzi: '马', pinyin: 'mǎ', tone: 3 },
        { hanzi: '。', pinyin: '', tone: 0 },
      ],
    },
    {
      id: 'tt-2',
      hanzi: '马吃麻，妈骂马。',
      pinyin: 'Mǎ chī má, mā mà mǎ.',
      vi: 'Ngựa ăn cây gai, mẹ mắng ngựa.',
      en: 'The horse eats the flax. Mom scolds the horse.',
      words: [
        { hanzi: '马', pinyin: 'Mǎ', tone: 3 },
        { hanzi: '吃', pinyin: 'chī', tone: 1 },
        { hanzi: '麻', pinyin: 'má', tone: 2 },
        { hanzi: '，', pinyin: '', tone: 0 },
        { hanzi: '妈', pinyin: 'mā', tone: 1 },
        { hanzi: '骂', pinyin: 'mà', tone: 4 },
        { hanzi: '马', pinyin: 'mǎ', tone: 3 },
        { hanzi: '。', pinyin: '', tone: 0 },
      ],
    },
  ],
  xiaoyuTip: {
    hanzi: '你还想学习更多的汉语拼音知识吗？那就去敲敲“小语的彩蛋”吧，惊喜等着你。',
    pinyin: 'Nǐ hái xiǎng xuéxí gèng duō de Hànyǔ Pīnyīn zhīshi ma? Nà jiù qù qiāoqiao “Xiǎoyǔ de cǎidàn” ba, jīngxǐ děngzhe nǐ.',
    vi: 'Bạn có muốn học thêm kiến thức về Pinyin tiếng Trung không? Vậy hãy gõ vào “Trứng phục sinh của Tiểu Ngữ” nhé, điều bất ngờ đang chờ bạn!',
    en: 'Would you like to learn more about Pinyin? Then go to “Xiaoyu’s Bonus Content”. A surprise awaits you.',
  },
  bonusContent: {
    videoLabel: '1-1',
    titleZh: '汉语拼音',
    titleEn: 'Pinyin',
    titleVi: 'Hệ thống Phiên âm Pinyin & 4 Thanh điệu',
    easelCrop: {
      page: 4 as const,
      x: 11.2,
      y: 52.3,
      w: 58.2,
      h: 24.4,
      alt: '小语的彩蛋 1-1: 汉语拼音 - Bảng phấn 你好 nǐ hǎo',
    },
    tones: [
      { tone: 1, mark: 'mā', hanzi: '妈', meaningVi: 'Mẹ (Thanh 1 — cao và bằng phẳng 55)' },
      { tone: 2, mark: 'má', hanzi: '麻', meaningVi: 'Cây gai (Thanh 2 — đi lên từ vừa lên cao 35)' },
      { tone: 3, mark: 'mǎ', hanzi: '马', meaningVi: 'Con ngựa (Thanh 3 — xuống thấp rồi lên 214)' },
      { tone: 4, mark: 'mà', hanzi: '骂', meaningVi: 'La mắng (Thanh 4 — rơi nhanh và dứt khoát 51)' },
    ],
    sandhiRule: {
      titleVi: 'Quy tắc biến điệu hai thanh 3 (三声变调)',
      formula: 'nǐ (thanh 3) + hǎo (thanh 3)  ➔  đọc là  ní hǎo (thanh 2 + thanh 3)',
      explanationVi:
        'Khi hai âm tiết mang thanh 3 đứng liền nhau (như 你好 nǐ hǎo), âm tiết thứ nhất tự động đọc nâng lên thành thanh 2 (ní hǎo), nhưng khi viết Pinyin vẫn giữ nguyên dấu thanh 3 gốc (nǐ hǎo).',
      sampleHanzi: '你好',
      examples: [
        { hanzi: '你好', pinyin: 'nǐ hǎo ➔ ní hǎo', speakPinyin: 'ní hǎo', vi: 'Xin chào (3 + 3 ➔ 2 + 3)' },
        { hanzi: '很好', pinyin: 'hěn hǎo ➔ hén hǎo', speakPinyin: 'hén hǎo', vi: 'Rất khỏe / rất tốt (3 + 3 ➔ 2 + 3)' },
        { hanzi: '可以', pinyin: 'kěyǐ ➔ kéyǐ', speakPinyin: 'kéyǐ', vi: 'Có thể / được (3 + 3 ➔ 2 + 3)' },
        { hanzi: '辅导', pinyin: 'fǔdǎo ➔ fúdǎo', speakPinyin: 'fúdǎo', vi: 'Phụ đạo, hướng dẫn (3 + 3 ➔ 2 + 3)' },
      ],
    },
  },
};

export const HSK1_L1_QUIZ = [
  {
    id: 'hsk1-l1-q1',
    prompt: 'Khi học sinh chào cô giáo Vương Nhất Phi trên lớp để thể hiện sự kính trọng, câu nào đúng chuẩn Bài khóa 2?',
    options: ['老师，你好吗？', '老师，您好！', '同学们，再见！', '不客气！'],
    answer: 1,
  },
  {
    id: 'hsk1-l1-q2',
    prompt: 'Hậu tố “们” (men) trong các từ “你们”, “学生们”, “同学们” có tác dụng gì?',
    options: [
      'Biểu thị câu hỏi',
      'Thêm sau đại từ nhân xưng hoặc danh từ chỉ người để chỉ số nhiều',
      'Dùng để chào tạm biệt',
      'Biểu thị sự phủ định',
    ],
    answer: 1,
  },
  {
    id: 'hsk1-l1-q3',
    prompt: 'Khi các bạn học sinh nói “谢谢！” (Cảm ơn!), trợ giảng AI Tiểu Ngữ đáp lại như thế nào?',
    options: ['大家好！', '你好！', '不客气！', '再见！'],
    answer: 2,
  },
  {
    id: 'hsk1-l1-q4',
    prompt: 'Chữ “您” (nín) có cấu tạo gồm chữ “你” ở trên và bộ thủ nào ở dưới để thể hiện lòng tôn kính?',
    options: ['Bộ Tâm (心 — trái tim)', 'Bộ Khẩu (口 — cái miệng)', 'Bộ Nữ (女 — phụ nữ)', 'Bộ Miên (宀 — mái nhà)'],
    answer: 0,
  },
  {
    id: 'hsk1-l1-q5',
    prompt: 'Khi kết thúc buổi học, cô Vương Nhất Phi chào cả lớp bằng câu nào?',
    options: ['AI小语，你好！', '同学们，再见！', '王老师，你好！', '妈种麻，我放马。'],
    answer: 1,
  },
];
