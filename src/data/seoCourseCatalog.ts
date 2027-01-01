import { HSK2_CATALOG_LIST } from './hsk2Catalog';
import { HSK3_CATALOG_LIST } from './hsk3Catalog';
import { hsk4LessonNumbers, loadHsk4Lesson } from './hsk4Catalog';
import type { FaqItem } from '../lib/seo';

export type SeoCourseLevel = 1 | 2 | 3 | 4;

export type SeoLessonOutline = {
  lessonNumber: number;
  volume?: string;
  pageRange: string;
  titleZh: string;
  titlePinyin: string;
  titleVi: string;
  grammarSummaryVi: string;
  href: string;
};

export type SeoCourseHubData = {
  level: SeoCourseLevel;
  slug: `/giao-trinh-hsk-${SeoCourseLevel}`;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  levelLabel: string;
  vocabTarget: string;
  audioInfo: string;
  reviewDeckSlug: string;
  highlights: string[];
  lessons: SeoLessonOutline[];
  faqs: FaqItem[];
};

const HSK1_LESSONS: SeoLessonOutline[] = [
  {
    lessonNumber: 1,
    pageRange: '001–004',
    titleZh: 'AI小语，你好！',
    titlePinyin: 'AI Xiǎoyǔ, nǐ hǎo!',
    titleVi: 'Chào AI Tiểu Ngữ!',
    grammarSummaryVi: 'Pinyin cơ bản, 4 thanh điệu và biến điệu thanh 3 (nǐ hǎo → ní hǎo)',
    href: '/learn?level=1&lesson=1',
  },
  {
    lessonNumber: 2,
    pageRange: '005–009',
    titleZh: '我叫李文',
    titlePinyin: 'Wǒ jiào Lǐ Wén',
    titleVi: 'Tôi tên là Lý Văn',
    grammarSummaryVi: 'Trật tự từ cơ bản trong tiếng Trung: Chủ ngữ + Vị ngữ + Tân ngữ',
    href: '/learn?level=1&lesson=2',
  },
  {
    lessonNumber: 3,
    pageRange: '010–017',
    titleZh: '我是中国人',
    titlePinyin: 'Wǒ shì Zhōngguó rén',
    titleVi: 'Tôi là người Trung Quốc',
    grammarSummaryVi: 'Câu chữ “是” (A là B / không phải B) · Câu hỏi với trợ từ “吗”',
    href: '/learn?level=1&lesson=3',
  },
  {
    lessonNumber: 4,
    pageRange: '018–026',
    titleZh: '我有两个孩子',
    titlePinyin: 'Wǒ yǒu liǎng gè háizi',
    titleVi: 'Tôi có hai người con',
    grammarSummaryVi: 'Câu chữ “有” (Có / Không có) · Câu hỏi tỉnh lược với “呢”',
    href: '/learn?level=1&lesson=4',
  },
  {
    lessonNumber: 5,
    pageRange: '027–034',
    titleZh: '今天我休息',
    titlePinyin: 'Jīntiān wǒ xiūxi',
    titleVi: 'Hôm nay tôi nghỉ ngơi',
    grammarSummaryVi: 'Cách nói ngày tháng, thứ trong tuần · Động từ năng nguyện “会”',
    href: '/learn?level=1&lesson=5',
  },
  {
    lessonNumber: 6,
    pageRange: '035–044',
    titleZh: '你的手机号是多少？',
    titlePinyin: 'Nǐ de shǒujīhào shì duōshao?',
    titleVi: 'Số điện thoại di động của bạn là bao nhiêu?',
    grammarSummaryVi: 'Động từ năng nguyện “想” · Câu liên động (1) diễn tả mục đích',
    href: '/learn?level=1&lesson=6',
  },
  {
    lessonNumber: 7,
    pageRange: '045–053',
    titleZh: '我晚上六点半下班',
    titlePinyin: 'Wǒ wǎnshang liù diǎn bàn xiàbān',
    titleVi: 'Tôi tan làm lúc 6 giờ rưỡi tối',
    grammarSummaryVi: 'Cách nói giờ, phút (“点、分”) · Vị trí trạng ngữ chỉ thời gian',
    href: '/learn?level=1&lesson=7',
  },
  {
    lessonNumber: 8,
    pageRange: '054–060',
    titleZh: '我爸爸也在医院工作',
    titlePinyin: 'Wǒ bàba yě zài yīyuàn gōngzuò',
    titleVi: 'Bố tôi cũng làm việc ở bệnh viện',
    grammarSummaryVi: 'Phương vị từ chỉ vị trí · Giới từ “在” (Chủ ngữ + 在 + Địa điểm + Động từ)',
    href: '/learn?level=1&lesson=8',
  },
  {
    lessonNumber: 9,
    pageRange: '061–069',
    titleZh: '我明天上午在学校学习',
    titlePinyin: 'Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí',
    titleVi: 'Sáng mai tôi học ở trường',
    grammarSummaryVi: 'Câu tồn tại với “有 / 是” · Tiền tố “第” biểu thị số thứ tự',
    href: '/learn?level=1&lesson=9',
  },
  {
    lessonNumber: 10,
    pageRange: '070–077',
    titleZh: '这儿的苹果真便宜！',
    titlePinyin: 'Zhèr de píngguǒ zhēn piányi!',
    titleVi: 'Táo ở đây thật rẻ!',
    grammarSummaryVi: 'Cách nói số tiền Nhân dân tệ · Câu vị ngữ tính từ · Đại từ “怎么样”',
    href: '/learn?level=1&lesson=10',
  },
  {
    lessonNumber: 11,
    pageRange: '078–085',
    titleZh: '我读大学呢',
    titlePinyin: 'Wǒ dú dàxué ne',
    titleVi: 'Tôi đang học đại học',
    grammarSummaryVi: 'Câu hỏi chính phản · Hành động đang diễn ra “在/正在” · Động từ “要”',
    href: '/learn?level=1&lesson=11',
  },
  {
    lessonNumber: 12,
    pageRange: '086–094',
    titleZh: '昨天下雪了',
    titlePinyin: 'Zuótiān xià xuě le',
    titleVi: 'Hôm qua tuyết rơi rồi',
    grammarSummaryVi: 'Câu phi chủ vị về thời tiết · Cấu trúc cảm thán “太……了”',
    href: '/learn?level=1&lesson=12',
  },
  {
    lessonNumber: 13,
    pageRange: '095–102',
    titleZh: '请给我一杯茶',
    titlePinyin: 'Qǐng gěi wǒ yì bēi chá',
    titleVi: 'Xin cho tôi một tách trà',
    grammarSummaryVi: 'Động từ năng nguyện “可以” · Câu hai tân ngữ với “给” và “问”',
    href: '/learn?level=1&lesson=13',
  },
  {
    lessonNumber: 14,
    pageRange: '103–111',
    titleZh: '我看了一个电影',
    titlePinyin: 'Wǒ kànle yí gè diànyǐng',
    titleVi: 'Tôi đã xem một bộ phim',
    grammarSummaryVi: 'Trợ từ động thái “了 (2)” chỉ hành động hoàn thành · Phó từ “都”',
    href: '/learn?level=1&lesson=14',
  },
  {
    lessonNumber: 15,
    pageRange: '112–121',
    titleZh: '大兴机场见！',
    titlePinyin: 'Dàxīng Jīchǎng jiàn!',
    titleVi: 'Hẹn gặp ở sân bay Đại Hưng!',
    grammarSummaryVi: 'Câu phức đẳng lập “……，还/也……” · Ôn tập giao tiếp tổng hợp HSK 1',
    href: '/learn?level=1&lesson=15',
  },
];

export const COURSE_OVERVIEW_CARDS = [
  {
    level: 1 as const,
    slug: '/giao-trinh-hsk-1' as const,
    startHref: '/learn?level=1&lesson=1',
    label: 'HSK 1 · Nhập môn',
    hanzi: '一',
    lessons: 15,
    summary: 'Pinyin, 4 thanh điệu, chào hỏi, gia đình, giờ giấc, mua sắm và sách bài tập tương tác.',
  },
  {
    level: 2 as const,
    slug: '/giao-trinh-hsk-2' as const,
    startHref: '/learn?level=2&lesson=1',
    label: 'HSK 2 · Sơ cấp',
    hanzi: '二',
    lessons: 15,
    summary: '60 bài khóa, 120 bản nghe, bổ ngữ kết quả, câu so sánh 比 và giao tiếp du lịch, đời sống.',
  },
  {
    level: 3 as const,
    slug: '/giao-trinh-hsk-3' as const,
    startHref: '/learn?level=3&lesson=1',
    label: 'HSK 3 · Sơ trung cấp',
    hanzi: '三',
    lessons: 18,
    summary: 'Câu chữ 把, câu bị động 被, bổ ngữ khả năng, hội thoại công việc và bài tập tổng hợp.',
  },
  {
    level: 4 as const,
    slug: '/giao-trinh-hsk-4' as const,
    startHref: '/learn?level=4&lesson=1',
    label: 'HSK 4 · Trung cấp',
    hanzi: '四',
    lessons: 20,
    summary: 'Trọn bộ Tập 4A & 4B với 80 bài khóa, 160 bản nghe phòng thu và cấu trúc câu phức trung cấp.',
  },
];

export async function getSeoCourseHubData(level: SeoCourseLevel): Promise<SeoCourseHubData> {
  if (level === 1) {
    return {
      level: 1,
      slug: '/giao-trinh-hsk-1',
      eyebrow: 'Giáo trình HSK 3.0 · Sơ cấp 1',
      title: 'Giáo trình HSK 1 (Chuẩn HSK 3.0)',
      subtitle: 'Trọn bộ 15 bài học nhập môn cho người mới bắt đầu từ con số 0',
      description:
        'Khóa học HSK 1 chuẩn HSK 3.0 trên DoDo Tiếng Trung được thiết kế thống nhất 6 slide tương tác cho mỗi bài: 3 bài khóa có audio phòng thu, bảng từ vựng phân tích từng nét viết trên ô Mễ, vè luyện âm và sách bài tập chấm điểm ngay.',
      levelLabel: 'HSK 1 (Sơ cấp 1 · HSK 3.0)',
      vocabTarget: '~500 từ vựng HSK 3.0 bậc 1',
      audioInfo: 'Audio phòng thu bài khóa & sách bài tập',
      reviewDeckSlug: 'hsk-1',
      highlights: [
        'Học bài bản từ phát âm Pinyin, 4 thanh điệu đến 15 chủ đề giao tiếp thiết yếu hàng ngày.',
        'Phân tích bộ thủ, mẹo nhớ và thứ tự nét viết chuẩn xác cho từng chữ Hán kèm nút in phiếu tập viết A4.',
        'Tích hợp trọn bộ bài tập ngữ âm, nghe điền thanh điệu và bài tập tổng hợp chấm điểm tự động.',
        'Hoàn toàn miễn phí, học trực tiếp trên trình duyệt điện thoại và máy tính không cần cài ứng dụng.',
      ],
      lessons: HSK1_LESSONS,
      faqs: [
        {
          question: 'Người mới bắt đầu chưa biết gì có học ngay giáo trình HSK 1 trên DoDo được không?',
          answer:
            'Có. Bài 1 bắt đầu ngay từ lời chào, Pinyin và 4 thanh điệu kèm âm thanh đọc từng tiếng. Bạn cũng có thể xem trước trang Bảng Pinyin tiếng Trung hoặc Lộ trình 7 ngày nhập môn để làm quen nhanh hơn.',
        },
        {
          question: 'Giáo trình HSK 1 chuẩn HSK 3.0 có mấy bài và học trong bao lâu?',
          answer:
            'Khóa HSK 1 gồm 15 bài học chính kèm sách bài tập tương tác. Nếu mỗi ngày bạn dành 30–45 phút học và ôn flashcard, bạn có thể hoàn thành toàn bộ HSK 1 trong khoảng 5 đến 7 tuần.',
        },
        {
          question: 'Tôi có thể in giấy tập viết chữ Hán theo từ vựng HSK 1 không?',
          answer:
            'Được. Trong bảng từ vựng của mỗi bài học đều có nút mở ngay công cụ tạo phiếu tập viết chữ Hán khổ A4 theo đúng thứ tự nét trên ô Mễ để bạn in ra luyện viết tay.',
        },
      ],
    };
  }

  if (level === 2) {
    return {
      level: 2,
      slug: '/giao-trinh-hsk-2',
      eyebrow: 'Giáo trình HSK 3.0 · Sơ cấp 2',
      title: 'Giáo trình HSK 2 (Chuẩn HSK 3.0)',
      subtitle: 'Trọn bộ 15 bài học · 60 bài khóa hội thoại & 120 bản nghe phòng thu',
      description:
        'Khóa HSK 2 mở rộng vốn từ giao tiếp thực tế khi đi ăn, du lịch, mua sắm, chúc mừng sinh nhật và thể thao. Mỗi bài gồm 7 slide tương tác: 3 bài hội thoại, 1 bài tự sự, bảng từ vựng, điểm ngữ pháp trọng tâm và bài tập tổng hợp.',
      levelLabel: 'HSK 2 (Sơ cấp 2 · HSK 3.0)',
      vocabTarget: '~770 từ mới (tích lũy ~1.270 từ HSK 1–2)',
      audioInfo: '120 bản nghe phòng thu (8 track / bài)',
      reviewDeckSlug: 'hsk-2',
      highlights: [
        'Mỗi bài gồm 4 bài khóa ngắn gọn (3 hội thoại thực tế + 1 bài kể chuyện) giúp tăng tốc độ đọc hiểu.',
        'Hệ thống hóa đầy đủ ngữ pháp nền tảng: bổ ngữ kết quả, bổ ngữ trạng thái, bổ ngữ xu hướng và câu so sánh 比.',
        'Bật/tắt Pinyin và nghĩa tiếng Việt linh hoạt để rèn khả năng đọc mặt chữ Hán tự nhiên.',
        'Đồng bộ trực tiếp với sổ tay Flashcard HSK 2 để ôn tập từ mới mỗi ngày.',
      ],
      lessons: HSK2_CATALOG_LIST.map((item) => ({
        lessonNumber: item.lessonNumber,
        pageRange: item.pageRange,
        titleZh: item.titleZh,
        titlePinyin: item.titlePinyin,
        titleVi: item.titleVi,
        grammarSummaryVi: item.grammarSummaryVi,
        href: `/learn?level=2&lesson=${item.lessonNumber}`,
      })),
      faqs: [
        {
          question: 'Học xong HSK 2 theo giáo trình HSK 3.0 giao tiếp được ở mức nào?',
          answer:
            'Sau 15 bài HSK 2, bạn nắm được các cấu trúc so sánh, kể chuyện quá khứ với 过/了, diễn tả kết quả và trạng thái hành động, đủ tự tin giao tiếp trong du lịch, mua sắm, hỏi đường và sinh hoạt thường ngày.',
        },
        {
          question: 'Mỗi bài HSK 2 trên DoDo Tiếng Trung có đủ âm thanh không?',
          answer:
            'Đủ. Mỗi bài HSK 2 có 8 bản nghe phòng thu cho toàn bộ 4 bài khóa và 4 phần từ mới, kèm nút nghe từng câu riêng lẻ giúp bạn luyện nghe chép và nhại giọng dễ dàng.',
        },
        {
          question: 'Có cần học hết HSK 1 trước khi sang HSK 2 không?',
          answer:
            'Nên hoàn thành 15 bài HSK 1 và nắm vững khoảng 500 từ cơ bản trước khi học HSK 2 để đọc bài khóa trôi chảy và tiếp thu các dạng bổ ngữ hiệu quả hơn.',
        },
      ],
    };
  }

  if (level === 3) {
    return {
      level: 3,
      slug: '/giao-trinh-hsk-3',
      eyebrow: 'Giáo trình HSK 3.0 · Sơ trung cấp',
      title: 'Giáo trình HSK 3 (Chuẩn HSK 3.0)',
      subtitle: 'Trọn bộ 18 bài học · Làm chủ ngữ pháp câu chữ 把, câu bị động 被 và giao tiếp công việc',
      description:
        'Khóa HSK 3 giúp bạn bứt phá từ giao tiếp đơn giản sang diễn đạt mạch lạc bằng câu phức. Toàn bộ 18 bài đều có khởi động chủ đề, bài khóa kèm audio, bảng từ vựng, phân tích điểm ngữ pháp chuyên sâu và bài tập tổng hợp.',
      levelLabel: 'HSK 3 (Sơ trung cấp · HSK 3.0)',
      vocabTarget: '~970 từ mới (tích lũy ~2.245 từ HSK 1–3)',
      audioInfo: 'Audio phòng thu đầy đủ từng bài khóa & từ mới',
      reviewDeckSlug: 'hsk-3',
      highlights: [
        'Nắm chắc các chuyên đề ngữ pháp quan trọng nhất của tiếng Trung: câu chữ 把, câu bị động 被/叫/让, bổ ngữ khả năng và câu giả thiết.',
        'Chủ đề gần gũi đời sống hiện đại: tàu cao tốc, đặt đồ ăn, thuê nhà, đi khám bệnh, thời tiết và văn hóa ẩm thực.',
        'Tra từ trực tiếp một chạm ngay trong bài khóa mà không làm gián đoạn mạch đọc hiểu.',
        'Tích hợp bài tập khởi động và luyện tập tổng hợp cuối bài giúp củng cố kiến thức chắc chắn.',
      ],
      lessons: HSK3_CATALOG_LIST.map((item) => ({
        lessonNumber: item.lessonNumber,
        pageRange: item.pageRange,
        titleZh: item.titleZh,
        titlePinyin: item.titlePinyin,
        titleVi: item.titleVi,
        grammarSummaryVi: item.grammarSummaryVi,
        href: `/learn?level=3&lesson=${item.lessonNumber}`,
      })),
      faqs: [
        {
          question: 'Giáo trình HSK 3 trên DoDo có mấy bài học?',
          answer:
            'Giáo trình HSK 3 (chuẩn HSK 3.0) gồm trọn bộ 18 bài học tương tác, phủ đủ các cấu trúc ngữ pháp cốt lõi từ sơ cấp chuyển lên trung cấp.',
        },
        {
          question: 'Điểm khó nhất ở HSK 3 là gì và học cách nào cho dễ nhớ?',
          answer:
            'Người học HSK 3 thường hay nhầm câu chữ 把, câu bị động 被 và bổ ngữ xu hướng mở rộng. Bạn nên nghe lặp lại hội thoại trong từng bài, tắt Pinyin khi đọc lại lần hai và làm đủ bài tập tổng hợp cuối bài.',
        },
        {
          question: 'Hoàn thành HSK 3 có thể chuyển thẳng lên HSK 4 được không?',
          answer:
            'Có. DoDo Tiếng Trung đã mở sẵn trọn bộ 20 bài giáo trình HSK 4 (Tập 4A và 4B) nối tiếp trực tiếp chương trình HSK 3.',
        },
      ],
    };
  }

  const hsk4Lessons = await Promise.all(hsk4LessonNumbers.map(loadHsk4Lesson));
  return {
    level: 4,
    slug: '/giao-trinh-hsk-4',
    eyebrow: 'Giáo trình HSK 3.0 · Trung cấp',
    title: 'Giáo trình HSK 4 (Chuẩn HSK 3.0 · Tập 4A & 4B)',
    subtitle: 'Trọn bộ 20 bài học · 80 bài khóa hội thoại & đọc hiểu · 160 bản nghe phòng thu',
    description:
      'Khóa HSK 4 trên DoDo Tiếng Trung bao trọn cả Tập 4A (Bài 1–10) và Tập 4B (Bài 11–20) theo chuẩn HSK 3.0. Mỗi bài gồm phần khởi động, 2 bài hội thoại, 2 bài đọc chuyên sâu, 8 bản nghe phòng thu, giải thích ngữ pháp chi tiết và bài tập tổng hợp.',
    levelLabel: 'HSK 4 (Trung cấp · HSK 3.0)',
    vocabTarget: '~1.000 từ mới (tích lũy ~3.245 từ HSK 1–4)',
    audioInfo: '160 bản nghe phòng thu (8 track / bài)',
    reviewDeckSlug: 'hsk-4',
    highlights: [
      'Đủ 20 bài thuộc cả hai tập 4A và 4B với 80 bài khóa đa dạng: học tập, thuê nhà, công nghệ, công việc, phỏng vấn và sức khỏe.',
      'Giải thích cặn kẽ 80 điểm ngữ pháp trung cấp quan trọng kèm câu hỏi vận dụng và luyện đặt câu ngay trong slide.',
      '160 bản nghe phòng thu chia rõ theo từng bài khóa và danh sách từ mới, hỗ trợ luyện nghe hiểu trung cấp.',
      'Bước đệm trực tiếp để luyện tiếp kho 35 đề thi thử HSK 5 online miễn phí trên DoDo.',
    ],
    lessons: hsk4Lessons.map((item) => ({
      lessonNumber: item.lessonNumber,
      volume: item.volume,
      pageRange: item.pageRange,
      titleZh: item.titleZh,
      titlePinyin: item.titlePinyin ?? '',
      titleVi: item.titleVi,
      grammarSummaryVi: item.sections.map((s) => s.grammar?.form).filter(Boolean).join(' · '),
      href: `/learn?level=4&lesson=${item.lessonNumber}`,
    })),
    faqs: [
      {
        question: 'Giáo trình HSK 4 trên DoDo có đủ cả Tập 4A và Tập 4B không?',
        answer:
          'Có. Hệ thống cung cấp đầy đủ 20 bài gồm Tập 4A (Bài 1–10) và Tập 4B (Bài 11–20), kèm đủ 160 bản nghe phòng thu và bài tập tổng hợp cho từng bài.',
      },
      {
        question: 'Học xong HSK 4 có thể sử dụng tiếng Trung để làm việc hoặc du học không?',
        answer:
          'Đạt trình độ HSK 4 chuẩn HSK 3.0 cho phép bạn thảo luận khá trôi chảy về nhiều chủ đề công việc, xã hội, học tập và đủ điều kiện tiếng Trung cơ bản cho nhiều chương trình đại học.',
      },
      {
        question: 'Sau HSK 4 tôi có thể luyện thi tiếp lên HSK 5 ngay trên DoDo không?',
        answer:
          'Có. Bạn có thể mở ngay phòng thi thử HSK 5 tại mục Thi HSK với 35 đề thi chuẩn kèm audio, đáp án chi tiết và sổ tay flashcard HSK 5–9 để tiếp tục nâng trình.',
      },
    ],
  };
}
