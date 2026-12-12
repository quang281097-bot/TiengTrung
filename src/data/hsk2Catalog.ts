import type { Hsk2CatalogEntry, Hsk2LessonBundle, SupportedHsk2LessonNumber } from './hsk2Types';

export const HSK2_CATALOG: Record<SupportedHsk2LessonNumber, Hsk2CatalogEntry> = {
  1: {
    lessonNumber: 1,
    pageRange: '001–009',
    titleZh: '她请我们吃了北京烤鸭',
    titlePinyin: 'Tā qǐng wǒmen chīle Běijīng Kǎoyā',
    titleEn: 'She treated us to Peking Duck',
    titleVi: 'Chị ấy đã mời chúng tôi ăn vịt quay Bắc Kinh',
    grammarSummaryVi: 'Trợ từ ngữ khí “吧”(2) · Câu “是……的” · Câu kiêm ngữ (请/让/叫)',
  },
  2: {
    lessonNumber: 2,
    pageRange: '010–018',
    titleZh: '还是打车去北大吧',
    titlePinyin: 'Háishi dǎchē qù Běidà ba',
    titleEn: "Let's take a taxi to Peking University instead",
    titleVi: 'Hay là bắt taxi đến Đại học Bắc Kinh đi',
    grammarSummaryVi: 'Mẫu câu “还是……吧” · Số ước lượng “多” · Động từ/Cụm C-V làm định ngữ',
  },
  3: {
    lessonNumber: 3,
    pageRange: '019–028',
    titleZh: '我想去西安旅游',
    titlePinyin: "Wǒ xiǎng qù Xī'ān lǚyóu",
    titleEn: "I want to visit Xi'an",
    titleVi: 'Tôi muốn đi Tây An du lịch',
    grammarSummaryVi: 'Bổ ngữ kết quả · Lặp lại động từ (1) & (2)',
  },
  4: {
    lessonNumber: 4,
    pageRange: '029–036',
    titleZh: '你穿红色的很好看',
    titlePinyin: 'Nǐ chuān hóngsè de hěn hǎokàn',
    titleEn: 'You look pretty good in red',
    titleVi: 'Bạn mặc màu đỏ rất đẹp',
    grammarSummaryVi: 'Trợ từ động thái “过” · Câu nhân quả “因为……，所以……” · Cụm từ chữ “的”',
  },
  5: {
    lessonNumber: 5,
    pageRange: '037–045',
    titleZh: '第一次去中国朋友家',
    titlePinyin: 'Dì-yī cì qù Zhōngguó péngyou jiā',
    titleEn: "Visiting a Chinese friend's home for the first time",
    titleVi: 'Lần đầu đến nhà bạn Trung Quốc',
    grammarSummaryVi: 'Bổ ngữ xu hướng đơn (1) & (2) · Mẫu câu “都……了”',
  },
  6: {
    lessonNumber: 6,
    pageRange: '046–055',
    titleZh: '小雪，生日快乐！',
    titlePinyin: 'Xiǎoxuě, shēngrì kuàilè!',
    titleEn: 'Happy birthday, Xiaoxue!',
    titleVi: 'Tiểu Tuyết, chúc mừng sinh nhật!',
    grammarSummaryVi: 'Lặp lại tính từ · Cụm cố định “什么的” · Trợ từ kết cấu “地”',
  },
  7: {
    lessonNumber: 7,
    pageRange: '056–063',
    titleZh: '他篮球打得很好',
    titlePinyin: 'Tā lánqiú dǎ de hěn hǎo',
    titleEn: 'He plays basketball very well',
    titleVi: 'Anh ấy chơi bóng rổ rất giỏi',
    grammarSummaryVi: 'Câu phức rút gọn “一……就……” · Bổ ngữ trạng thái (1) & (2)',
  },
  8: {
    lessonNumber: 8,
    pageRange: '064–072',
    titleZh: '虽然你忘了，但是我记得',
    titlePinyin: 'Suīrán nǐ wàngle, dànshì wǒ jìde',
    titleEn: 'Even though you forgot, I remembered',
    titleVi: 'Tuy bạn quên rồi, nhưng tôi vẫn nhớ',
    grammarSummaryVi: 'Câu so sánh (1) & (2) · Câu chuyển ngoặt “虽然……，但是……”',
  },
  9: {
    lessonNumber: 9,
    pageRange: '073–083',
    titleZh: '我去买杯奶茶',
    titlePinyin: 'Wǒ qù mǎi bēi nǎichá',
    titleEn: "I'm going to buy a cup of bubble tea",
    titleVi: 'Tôi đi mua một ly trà sữa',
    grammarSummaryVi: 'Câu so sánh (3) · Động từ “离” · Bổ ngữ thời lượng (1)',
  },
  10: {
    lessonNumber: 10,
    pageRange: '084–092',
    titleZh: '就要考试了',
    titlePinyin: 'Jiùyào kǎoshì le',
    titleEn: 'The exam is coming',
    titleVi: 'Sắp thi rồi',
    grammarSummaryVi: 'Câu vị ngữ chủ-vị · Câu hỏi lựa chọn (还是) · “要/快/快要/就要……了”',
  },
  11: {
    lessonNumber: 11,
    pageRange: '093–101',
    titleZh: '我最喜欢吃中国菜',
    titlePinyin: 'Wǒ zuì xǐhuan chī Zhōngguó cài',
    titleEn: 'I like Chinese food the most',
    titleVi: 'Tôi thích ăn món Trung Quốc nhất',
    grammarSummaryVi: 'Trợ từ động thái “着” (1) & (2) · Phó từ mức độ “最”',
  },
  12: {
    lessonNumber: 12,
    pageRange: '102–111',
    titleZh: '这里比北京冷多了',
    titlePinyin: 'Zhèlǐ bǐ Běijīng lěng duōle',
    titleEn: "It's much colder here than in Beijing",
    titleVi: 'Ở đây lạnh hơn Bắc Kinh nhiều',
    grammarSummaryVi: 'Câu so sánh (4), (5) & (6) với “比” + mức độ chênh lệch',
  },
  13: {
    lessonNumber: 13,
    pageRange: '112–120',
    titleZh: '我们爱上中文课',
    titlePinyin: 'Wǒmen ài shàng Zhōngwén kè',
    titleEn: 'We love attending Chinese class',
    titleVi: 'Chúng tôi thích học giờ tiếng Trung',
    grammarSummaryVi: 'Câu hai tân ngữ (2) · Câu so sánh (7) & (8) với “跟……一样”',
  },
  14: {
    lessonNumber: 14,
    pageRange: '121–129',
    titleZh: '一个人过年多没意思啊',
    titlePinyin: 'Yígè rén guònián duō méi yìsi a',
    titleEn: "It's boring to celebrate the Spring Festival alone",
    titleVi: 'Đón Tết một mình thật buồn chán',
    grammarSummaryVi: 'Câu tồn hiện (2) · Phó từ mức độ “多” · Bổ ngữ xu hướng kép',
  },
  15: {
    lessonNumber: 15,
    pageRange: '130–140',
    titleZh: '我想再去一次中国',
    titlePinyin: 'Wǒ xiǎng zài qù yí cì Zhōngguó',
    titleEn: 'I want to go to China again',
    titleVi: 'Tôi muốn đi Trung Quốc thêm một lần nữa',
    grammarSummaryVi: 'Bổ ngữ động lượng (1) & (2) · Câu chữ “有” (2) biểu thị số lượng',
  },
};

export const HSK2_CATALOG_LIST: Hsk2CatalogEntry[] = Object.values(HSK2_CATALOG);

/**
 * Nạp động đúng 1 bài học HSK 2 ở phía Server (hoặc theo yêu cầu) để không phình bundle client.
 */
export async function loadHsk2Lesson(lessonNumber: SupportedHsk2LessonNumber): Promise<Hsk2LessonBundle> {
  switch (lessonNumber) {
    case 1:
      return (await import('./hsk2Lesson1Data')).HSK2_LESSON_1_BUNDLE;
    case 2:
      return (await import('./hsk2Lesson2Data')).HSK2_LESSON_2_BUNDLE;
    case 3:
      return (await import('./hsk2Lesson3Data')).HSK2_LESSON_3_BUNDLE;
    case 4:
      return (await import('./hsk2Lesson4Data')).HSK2_LESSON_4_BUNDLE;
    case 5:
      return (await import('./hsk2Lesson5Data')).HSK2_LESSON_5_BUNDLE;
    case 6:
      return (await import('./hsk2Lesson6Data')).HSK2_LESSON_6_BUNDLE;
    case 7:
      return (await import('./hsk2Lesson7Data')).HSK2_LESSON_7_BUNDLE;
    case 8:
      return (await import('./hsk2Lesson8Data')).HSK2_LESSON_8_BUNDLE;
    case 9:
      return (await import('./hsk2Lesson9Data')).HSK2_LESSON_9_BUNDLE;
    case 10:
      return (await import('./hsk2Lesson10Data')).HSK2_LESSON_10_BUNDLE;
    case 11:
      return (await import('./hsk2Lesson11Data')).HSK2_LESSON_11_BUNDLE;
    case 12:
      return (await import('./hsk2Lesson12Data')).HSK2_LESSON_12_BUNDLE;
    case 13:
      return (await import('./hsk2Lesson13Data')).HSK2_LESSON_13_BUNDLE;
    case 14:
      return (await import('./hsk2Lesson14Data')).HSK2_LESSON_14_BUNDLE;
    case 15:
      return (await import('./hsk2Lesson15Data')).HSK2_LESSON_15_BUNDLE;
  }
}
