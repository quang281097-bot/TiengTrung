import type { Metadata } from 'next';

export const SITE_URL = 'https://dodotiengtrung.com';
export const SITE_NAME = 'DoDo Tiếng Trung';
export const SITE_TAGLINE = 'Web học tiếng Trung online miễn phí chuẩn HSK 3.0';
export const SITE_DESCRIPTION =
  'Web học tiếng Trung online miễn phí theo giáo trình HSK 3.0 với 68 bài học HSK 1 đến HSK 4 có audio, 79 đề thi thử HSK 1–5, từ điển 100.000+ từ, flashcard 11.462 từ HSK 1–9, tạo phiếu tập viết chữ Hán A4 và game nhập vai Thành phố DoDo.'

export const DEFAULT_OG_IMAGE = '/og/home.png';

export const OG_IMAGES = {
  home: '/og/home.png',
  courses: '/og/courses.png',
  hsk5: '/og/hsk5.png',
  dictionary: '/og/dictionary.png',
  pinyin: '/og/pinyin.png',
  writing: '/og/writing.png',
  game: '/og/game.png',
} as const;

export const SITE_KEYWORDS = [
  'học tiếng trung online',
  'web học tiếng trung miễn phí',
  'các web học tiếng trung',
  'tự học tiếng trung tại nhà',
  'học tiếng trung từ con số 0',
  'học tiếng trung cho người mới bắt đầu',
  'giáo trình hsk 3.0',
  'giáo trình hsk3.0',
  'học hsk 1 online',
  'học hsk 2 online',
  'học hsk 3 online',
  'học hsk 4 online',
  'bảng pinyin tiếng trung',
  'luyện nghe tiếng trung',
  'luyện đọc tiếng trung',
  'luyện nói tiếng trung',
  'tạo phiếu tập viết chữ hán a4',
  'từ điển trung việt online',
  'flashcard từ vựng hsk',
  'thi thử hsk 5 online miễn phí',
  'đề thi thử hsk 5 có đáp án',
  'game học tiếng trung',
  'Thành phố DoDo',
  'DoDo Tiếng Trung',
];

export type PublicPageConfig = {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  priority?: number;
  changeFrequency?: 'daily' | 'weekly' | 'monthly';
};

// Danh mục đầy đủ các trang công khai được lập chỉ mục và đưa vào sitemap.
export const publicPages: Record<string, PublicPageConfig> = {
  '/': {
    title: `Học tiếng Trung online miễn phí · Giáo trình HSK 3.0 & Thi thử HSK 5 | ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    image: OG_IMAGES.home,
    imageAlt: `${SITE_NAME} — Web học tiếng Trung online miễn phí theo giáo trình HSK 3.0`,
    keywords: [
      'web học tiếng trung miễn phí',
      'học tiếng trung online miễn phí',
      'giáo trình hsk 3.0 online',
      'tự học tiếng trung hsk 1 đến hsk 4',
    ],
    priority: 1.0,
    changeFrequency: 'daily',
  },
  '/hoc-tieng-trung': {
    title: 'Học tiếng Trung cho người mới bắt đầu · Lộ trình 7 ngày HSK 3.0',
    description:
      'Tự học tiếng Trung tại nhà từ con số 0 với lộ trình 7 ngày (15 phút/ngày): nghe hội thoại đầu tiên, đọc Pinyin 4 thanh điệu, tập viết chữ Hán và giao tiếp cơ bản miễn phí.',
    image: OG_IMAGES.courses,
    imageAlt: 'Lộ trình tự học tiếng Trung 7 ngày cho người mới bắt đầu',
    keywords: [
      'học tiếng trung cho người mới bắt đầu',
      'tự học tiếng trung từ con số 0',
      'lộ trình tự học tiếng trung tại nhà',
      'học pinyin tiếng trung cơ bản',
    ],
    priority: 0.95,
    changeFrequency: 'weekly',
  },
  '/bang-pinyin-tieng-trung': {
    title: 'Bảng Pinyin tiếng Trung đầy đủ · Cách đọc 21 âm đầu, 36 vần & 4 thanh điệu',
    description:
      'Tra cứu bảng Pinyin tiếng Trung chuẩn kèm phát âm trực tiếp từng âm tiết, hướng dẫn 4 thanh điệu, thanh nhẹ và quy tắc biến điệu thanh 3, 不, 一 cho người mới bắt đầu.',
    image: OG_IMAGES.pinyin,
    imageAlt: 'Bảng chữ cái Pinyin tiếng Trung đầy đủ có âm thanh phát âm',
    keywords: [
      'bảng pinyin tiếng trung',
      'bảng chữ cái tiếng trung pinyin',
      'cách đọc pinyin tiếng trung',
      'học phát âm tiếng trung cho người mới bắt đầu',
      '4 thanh điệu tiếng trung',
      'biến điệu tiếng trung',
    ],
    priority: 0.95,
    changeFrequency: 'monthly',
  },
  '/lessons': {
    title: 'Giáo trình HSK 3.0 · Trọn bộ 68 bài học HSK 1 đến HSK 4 online miễn phí',
    description:
      'Học trọn bộ 68 bài giáo trình HSK 3.0 (HSK 1: 15 bài, HSK 2: 15 bài, HSK 3: 18 bài, HSK 4: 20 bài) với hội thoại, audio phòng thu, bảng từ vựng, bút thuận chữ Hán và sách bài tập tương tác.',
    image: OG_IMAGES.courses,
    imageAlt: 'Giáo trình HSK 3.0 trọn bộ HSK 1 đến HSK 4 trên DoDo Tiếng Trung',
    keywords: [
      'giáo trình hsk 3.0',
      'giáo trình chuẩn hsk 1',
      'giáo trình chuẩn hsk 2',
      'giáo trình chuẩn hsk 3',
      'giáo trình chuẩn hsk 4',
      'sách bài tập hsk 1',
      'học hsk online miễn phí',
    ],
    priority: 0.95,
    changeFrequency: 'weekly',
  },
  '/giao-trinh-hsk-1': {
    title: 'Giáo trình HSK 1 (HSK 3.0) · Trọn bộ 15 bài học, từ vựng & sách bài tập',
    description:
      'Học trọn bộ 15 bài giáo trình HSK 1 mới nhất (chuẩn HSK 3.0) miễn phí: bài khóa có audio phòng thu, phân tích nét viết từng chữ Hán, ngữ pháp căn bản và sách bài tập chấm điểm ngay.',
    image: OG_IMAGES.courses,
    imageAlt: 'Giáo trình HSK 1 trọn bộ 15 bài chuẩn HSK 3.0',
    keywords: [
      'giáo trình hsk 1',
      'giáo trình hsk 1 bản 3.0',
      'học hsk 1 online miễn phí',
      'từ vựng hsk 1',
      'sách bài tập hsk 1',
      '15 bài hsk 1',
    ],
    priority: 0.92,
    changeFrequency: 'weekly',
  },
  '/giao-trinh-hsk-2': {
    title: 'Giáo trình HSK 2 (HSK 3.0) · Trọn bộ 15 bài học, ngữ pháp & audio phòng thu',
    description:
      'Học 15 bài giáo trình HSK 2 (chuẩn HSK 3.0) miễn phí với 60 bài khóa hội thoại và bài đọc, 120 bản nghe phòng thu, tổng hợp ngữ pháp bổ ngữ, câu so sánh và bài tập luyện tập.',
    image: OG_IMAGES.courses,
    imageAlt: 'Giáo trình HSK 2 trọn bộ 15 bài chuẩn HSK 3.0',
    keywords: [
      'giáo trình hsk 2',
      'giáo trình hsk 2 bản 3.0',
      'học hsk 2 online miễn phí',
      'từ vựng hsk 2',
      'ngữ pháp hsk 2',
    ],
    priority: 0.92,
    changeFrequency: 'weekly',
  },
  '/giao-trinh-hsk-3': {
    title: 'Giáo trình HSK 3 (HSK 3.0) · Trọn bộ 18 bài học, ngữ pháp câu chữ 把 & 被',
    description:
      'Học trọn bộ 18 bài giáo trình HSK 3 (chuẩn HSK 3.0) miễn phí: làm chủ câu chữ 把, câu bị động 被, bổ ngữ khả năng, hội thoại đời sống có audio và bài tập tổng hợp.',
    image: OG_IMAGES.courses,
    imageAlt: 'Giáo trình HSK 3 trọn bộ 18 bài chuẩn HSK 3.0',
    keywords: [
      'giáo trình hsk 3',
      'giáo trình hsk 3 bản 3.0',
      'học hsk 3 online miễn phí',
      'từ vựng hsk 3',
      'ngữ pháp hsk 3',
    ],
    priority: 0.92,
    changeFrequency: 'weekly',
  },
  '/giao-trinh-hsk-4': {
    title: 'Giáo trình HSK 4 (HSK 3.0) · Trọn bộ 20 bài Tập 4A & 4B kèm 160 bản nghe',
    description:
      'Học đủ 20 bài giáo trình HSK 4 (Tập 4A và 4B chuẩn HSK 3.0) miễn phí với 80 bài khóa hội thoại và đọc hiểu, 160 bản nghe phòng thu, giải thích ngữ pháp chi tiết và bài tập tổng hợp.',
    image: OG_IMAGES.courses,
    imageAlt: 'Giáo trình HSK 4 trọn bộ 20 bài Tập 4A và 4B chuẩn HSK 3.0',
    keywords: [
      'giáo trình hsk 4',
      'giáo trình hsk 4 bản 3.0',
      'học hsk 4 online miễn phí',
      'từ vựng hsk 4',
      'giáo trình hsk 4 tập 1 tập 2',
    ],
    priority: 0.92,
    changeFrequency: 'weekly',
  },
  '/lessons?level=4': {
    title: 'Khóa học HSK 4 · Giáo trình HSK 3.0 (20 bài Tập 4A & 4B)',
    description:
      'Học 20 bài giáo trình HSK 4 (HSK 3.0) với từ vựng, 160 bản nghe phòng thu, giải thích ngữ pháp và luyện đọc hiểu.',
    image: OG_IMAGES.courses,
    keywords: ['học hsk 4 online', 'giáo trình chuẩn hsk 4', 'từ vựng hsk 4'],
    priority: 0.75,
    changeFrequency: 'weekly',
  },
  '/hsk': {
    title: '79 đề thi thử HSK 1–5 online có audio và đáp án · HSK 2.0 và 3.0',
    description:
      'Thi thử HSK 1–5 với 75 đề HSK 2.0 và 4 đề HSK 3.0, có audio, đáp án, hẹn giờ từng phần và lịch sử làm bài. Luyện nói riêng cho HSK 3 và 4 phiên bản 3.0.',
    image: OG_IMAGES.hsk5,
    imageAlt: 'Phòng thi thử 35 đề HSK 5 Hanban online miễn phí có audio và đáp án',
    keywords: [
      'đề thi HSK 3.0',
      'thi thử HSK 1 2 3 4',
      'đề thi thử hsk 5 online',
      'thi thử hsk 5 online miễn phí',
      'hanban hsk5',
      'đề thi hsk 5 hanban',
      'luyện thi hsk 5',
      'đề thi hsk 5 có đáp án',
      'đề thi hsk 5 h51001',
      'h51113',
      'đề thi hsk 5 hanban 2018',
      'thi thử hsk online miễn phí',
    ],
    priority: 0.95,
    changeFrequency: 'weekly',
  },
  '/vocabulary': {
    title: 'Từ Điển Trung Việt Online (100.000+ Từ) · Tra Chữ Hán, Pinyin & HSK 1–9',
    description:
      'Từ điển Trung – Việt online miễn phí hơn 100.000 mục từ. Tra nhanh theo chữ Hán giản thể, phồn thể, Pinyin không dấu hoặc tiếng Việt, kèm phát âm và gắn cấp độ từ vựng HSK 1–9.',
    image: OG_IMAGES.dictionary,
    imageAlt: 'Từ điển Trung Việt online miễn phí tra chữ Hán và Pinyin',
    keywords: [
      'từ điển trung việt',
      'từ điển tiếng trung online',
      'tra từ tiếng trung',
      'học từ vựng hsk',
      'từ vựng hsk 1',
      'từ vựng hsk 2',
      'từ vựng hsk 3',
      'từ vựng hsk 4',
      'từ vựng hsk 5',
    ],
    priority: 0.92,
    changeFrequency: 'weekly',
  },
  '/writing': {
    title: 'Tạo File Luyện Viết Chữ Hán PDF Khổ A4 & Tập Viết Theo Nét Online Miễn Phí',
    description:
      'Tạo và tải file luyện viết chữ Hán PDF khổ A4 miễn phí theo ô Mễ, ô Điền kèm Pinyin và nghĩa tiếng Việt. Tra cách viết chữ Hán online theo đúng thứ tự nét cho từ vựng HSK 1–9 hoặc chữ tự chọn.',
    image: OG_IMAGES.writing,
    imageAlt: 'Công cụ tạo file luyện viết chữ Hán PDF khổ A4 và tra cách viết theo nét miễn phí',
    keywords: [
      'luyện viết chữ hán pdf',
      'file luyện viết chữ hán',
      'tạo phiếu tập viết chữ hán a4',
      'tập viết chữ hán',
      'tập viết chữ trung quốc',
      'tra cách viết chữ hán online',
      'file luyện viết tiếng trung',
      'luyện viết chữ hán online',
      'bút thuận chữ hán',
      'ô mễ tập viết chữ hán',
    ],
    priority: 0.92,
    changeFrequency: 'weekly',
  },
  '/review': {
    title: 'Flashcard Từ Vựng HSK 1–9 (11.462 Từ) · Ôn Từ Vựng Tiếng Trung Miễn Phí',
    description:
      'Ôn tập 11.462 từ vựng tiếng Trung theo sổ tay chuẩn HSK 1 đến HSK 9 với 5 chế độ: Flashcard lật thẻ, Trắc nghiệm, Luyện phát âm, Luyện viết chữ Hán và Danh sách từ theo từng bài.',
    image: OG_IMAGES.dictionary,
    imageAlt: 'Ôn từ vựng HSK 1 đến HSK 9 bằng flashcard miễn phí',
    keywords: [
      'flashcard tiếng trung',
      'flashcard từ vựng hsk',
      'ôn từ vựng hsk',
      '11000 từ vựng hsk 3.0',
      'sổ tay từ vựng hsk',
    ],
    priority: 0.88,
    changeFrequency: 'weekly',
  },
  '/listening': {
    title: 'Luyện Nghe Tiếng Trung Qua Video Có Phụ Đề Song Ngữ & Audio HSK',
    description:
      'Luyện nghe tiếng Trung online qua video có phụ đề chữ Hán, Pinyin và dịch tiếng Việt từng câu. Bấm tra từ ngay trên phụ đề, nghe lặp lại từng câu và làm bài tập nghe hiểu HSK.',
    image: OG_IMAGES.courses,
    imageAlt: 'Luyện nghe tiếng Trung qua video có phụ đề chữ Hán và Pinyin',
    keywords: [
      'luyện nghe tiếng trung',
      'luyện nghe tiếng trung qua video',
      'luyện nghe hsk',
      'nghe tiếng trung có phụ đề song ngữ',
    ],
    priority: 0.88,
    changeFrequency: 'weekly',
  },
  '/speaking': {
    title: 'Luyện Nói Tiếng Trung & Chấm Điểm Phát Âm Thanh Điệu Online',
    description:
      'Luyện nói tiếng Trung trực tiếp trên trình duyệt: nghe phát âm chuẩn từng câu giao tiếp, thu âm giọng đọc của bạn và nhận phân tích thanh điệu để sửa phát âm tự nhiên hơn.',
    image: OG_IMAGES.pinyin,
    imageAlt: 'Luyện nói tiếng Trung và chấm điểm phát âm online miễn phí',
    keywords: [
      'luyện nói tiếng trung',
      'luyện phát âm tiếng trung',
      'chấm điểm phát âm tiếng trung',
      'luyện nói tiếng trung online',
    ],
    priority: 0.85,
    changeFrequency: 'weekly',
  },
  '/practice': {
    title: 'Luyện Đọc Tiếng Trung Theo Cấp Độ HSK · Có Pinyin, Audio & Dịch Việt',
    description:
      'Luyện đọc hiểu tiếng Trung qua đoạn văn và hội thoại phân cấp từ HSK 1 đến HSK 5 kèm phiên âm Pinyin, bản dịch tiếng Việt, nghe đọc từng câu và tra từ một chạm.',
    image: OG_IMAGES.courses,
    imageAlt: 'Luyện đọc tiếng Trung theo cấp độ HSK có Pinyin và âm thanh',
    keywords: [
      'luyện đọc tiếng trung',
      'luyện đọc tiếng trung theo cấp độ hsk',
      'đọc hiểu tiếng trung có pinyin',
      'bài đọc tiếng trung song ngữ',
    ],
    priority: 0.85,
    changeFrequency: 'weekly',
  },
  '/dialogues': {
    title: 'Hội Thoại Tiếng Trung Giao Tiếp Hàng Ngày Theo Tình Huống',
    description:
      'Học các đoạn hội thoại giao tiếp tiếng Trung ngắn gọn, dễ ứng dụng trong đời sống: chào hỏi, đi chợ, gọi món, mua sắm, hỏi đường và công việc.',
    image: OG_IMAGES.courses,
    imageAlt: 'Hội thoại tiếng Trung giao tiếp hàng ngày theo tình huống',
    keywords: [
      'hội thoại tiếng trung giao tiếp',
      'giao tiếp tiếng trung hàng ngày',
      'tiếng trung giao tiếp cơ bản',
    ],
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  '/game/thanh-pho-dodo': {
    title: 'Thành phố DoDo (多多城) · Game Nhập Vai Học Tiếng Trung Online Miễn Phí',
    description:
      'Chơi game học tiếng Trung Thành phố DoDo hoàn toàn miễn phí ngay trên trình duyệt: nhập vai Tiểu Tuyết khám phá 4 khu phố, trò chuyện với 43 cư dân, đi siêu thị, quán trà và hoàn thành 50 nhiệm vụ giao tiếp.',
    image: OG_IMAGES.game,
    imageAlt: 'Thành phố DoDo — Game nhập vai học tiếng Trung online miễn phí',
    keywords: [
      'game học tiếng trung',
      'chơi game học tiếng trung',
      'trò chơi học tiếng trung',
      'game học tiếng trung online',
      'game học tiếng trung miễn phí',
      'game học từ vựng tiếng trung',
      'game giao tiếp tiếng trung',
      'game học hsk',
      'Thành phố DoDo',
      'game nhập vai học tiếng trung',
      'game đi siêu thị học tiếng trung',
    ],
    priority: 0.92,
    changeFrequency: 'weekly',
  },
};

export type PageMetadataOptions = {
  image?: string;
  imageAlt?: string;
  canonicalPath?: string;
  type?: 'website' | 'article';
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  extraKeywords: string[] = [],
  options: PageMetadataOptions = {},
): Metadata {
  const canonicalUrl = new URL(options.canonicalPath ?? path, SITE_URL).href;
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`;
  const ogImage = options.image ?? DEFAULT_OG_IMAGE;
  const ogAlt = options.imageAlt ?? fullTitle;

  return {
    title: { absolute: fullTitle },
    description,
    keywords: Array.from(new Set([...SITE_KEYWORDS, ...extraKeywords])),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'vi-VN': canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: options.type ?? 'website',
      siteName: SITE_NAME,
      locale: 'vi_VN',
      url: canonicalUrl,
      title: fullTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export function publicMetadata(path: keyof typeof publicPages): Metadata {
  const config = publicPages[path];
  return pageMetadata(path, config.title, config.description, config.keywords ?? [], {
    image: config.image,
    imageAlt: config.imageAlt,
  });
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).href,
    })),
  };
}

export type FaqItem = {
  question: string;
  answer: string;
};

export function faqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function courseJsonLd(params: {
  name: string;
  description: string;
  path: string;
  level: string;
  lessonCount: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: params.name,
    description: params.description,
    url: new URL(params.path, SITE_URL).href,
    inLanguage: ['vi', 'zh-CN'],
    educationalLevel: params.level,
    isAccessibleForFree: true,
    numberOfCredits: params.lessonCount,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'VND',
      category: 'Miễn phí',
    },
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      sameAs: SITE_URL,
    },
  };
}

export function webAppJsonLd(params: {
  name: string;
  description: string;
  path: string;
  category?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: params.name,
    description: params.description,
    url: new URL(params.path, SITE_URL).href,
    applicationCategory: params.category ?? 'EducationalApplication',
    operatingSystem: 'Web Browser',
    inLanguage: ['vi', 'zh-CN'],
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'VND',
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}
