import type { Metadata } from 'next';

export const SITE_URL = 'https://dodotiengtrung.com';
export const SITE_NAME = 'DoDo Tiếng Trung';
export const SITE_DESCRIPTION =
  'Web học tiếng Trung online miễn phí theo giáo trình HSK 3.0 (HSK 1 đến HSK 4). Hỗ trợ học HSK, luyện nghe tiếng Trung, luyện đọc tiếng Trung, luyện nói, luyện viết, tra từ điển và luyện thi HSK.';

export const SITE_KEYWORDS = [
  'các web học tiếng trung',
  'web học tiếng trung',
  'học tiếng trung online',
  'học tiếng trung miễn phí',
  'tự học tiếng trung tại nhà',
  'học tiếng trung từ con số 0',
  'học hsk',
  'giáo trình hsk 3.0',
  'giáo trình hsk3.0',
  'giáo trình chuẩn hsk 1',
  'giáo trình chuẩn hsk 2',
  'giáo trình chuẩn hsk 3',
  'giáo trình chuẩn hsk 4',
  'luyện nghe tiếng trung',
  'luyện đọc tiếng trung',
  'luyện nói tiếng trung',
  'luyện thi hsk',
  'thi thử hsk online miễn phí',
  'game học tiếng trung',
  'chơi game học tiếng trung',
  'trò chơi học tiếng trung',
  'game học tiếng trung online',
  'DoDo Tiếng Trung',
];

export const publicPageKeywords: Partial<Record<keyof typeof publicPages, string[]>> = {
  '/': ['web học tiếng trung miễn phí', 'học hsk 1 online', 'học hsk 2 online', 'học hsk 3 online', 'học hsk 4 online'],
  '/hoc-tieng-trung': ['học tiếng trung cho người mới bắt đầu', 'học pinyin tiếng trung', 'tự học tiếng trung từ con số 0'],
  '/lessons': ['sách bài tập hsk 1', 'sách bài tập hsk 2', 'sách bài tập hsk 3', 'học hsk 1 online', 'học hsk 2 online', 'học hsk 3 online'],
  '/lessons?level=4': ['học hsk 4 online', 'giáo trình chuẩn hsk 4', 'từ vựng hsk 4'],
  '/vocabulary': ['từ điển trung việt', 'học từ vựng hsk', 'từ vựng hsk 1', 'từ vựng hsk 2', 'từ vựng hsk 3', 'từ vựng hsk 4'],
  '/listening': ['luyện nghe tiếng trung qua video', 'luyện nghe hsk', 'nghe tiếng trung có phụ đề'],
  '/speaking': ['luyện phát âm tiếng trung', 'luyện nói tiếng trung online', 'chấm điểm phát âm tiếng trung'],
  '/practice': ['luyện đọc tiếng trung theo cấp độ hsk', 'đọc hiểu tiếng trung có pinyin'],
  '/writing': ['tập viết chữ hán', 'tạo phiếu tập viết chữ hán a4', 'luyện viết chữ hán online'],
  '/review': ['flashcard tiếng trung', 'ôn từ vựng hsk', 'học từ vựng hsk'],
  '/dialogues': ['hội thoại tiếng trung giao tiếp', 'giao tiếp tiếng trung hàng ngày'],
  '/hsk': ['đề thi thử hsk 5 online', 'thi thử hsk online miễn phí', 'luyện thi hsk 5'],
  '/game': [
    'game học tiếng trung',
    'chơi game học tiếng trung',
    'trò chơi học tiếng trung',
    'game học tiếng trung online',
    'game học tiếng trung miễn phí',
    'game học từ vựng tiếng trung',
    'game giao tiếp tiếng trung',
    'game học hsk',
  ],
  '/game/thanh-pho-dodo': [
    'game học tiếng trung',
    'Thành phố DoDo',
    'game nhập vai học tiếng trung',
    'game đi siêu thị học tiếng trung',
    'chơi game giao tiếp tiếng trung',
  ],
  '/game/cuoc-doi-tieng-trung': [
    'game học tiếng trung',
    'Cuộc đời tiếng Trung của tôi',
    'game cốt truyện học tiếng trung',
    'chơi game học từ vựng tiếng trung',
    'game luyện nghe nói tiếng trung',
  ],
};

// Only public destinations belong in the sitemap. Each entry also owns its canonical URL.
export const publicPages = {
  '/': [`Học tiếng Trung online & Giáo trình HSK 3.0 | ${SITE_NAME}`, SITE_DESCRIPTION],
  '/hoc-tieng-trung': [
    'Học tiếng Trung cho người mới bắt đầu theo giáo trình HSK 3.0',
    'Tự học tiếng Trung tại nhà với lộ trình 7 ngày theo giáo trình HSK 3.0. Luyện nghe tiếng Trung, luyện đọc Pinyin, chào hỏi và giới thiệu tên ngay trên web.',
  ],
  '/lessons': [
    'Giáo trình HSK 3.0 & Lộ trình học HSK từ HSK 1 đến HSK 4',
    'Học HSK bài bản theo bộ giáo trình HSK 3.0 (HSK3.0) mới nhất với đầy đủ bài khóa, từ vựng, ngữ pháp, audio phòng thu và sách bài tập.',
  ],
  '/lessons?level=4': [
    'Khóa học HSK 4 · Giáo trình HSK 3.0',
    'Học 20 bài giáo trình HSK 4 (HSK 3.0) với từ vựng, luyện nghe tiếng Trung, ngữ pháp và luyện đọc hiểu.',
  ],
  '/vocabulary': ['Từ điển Trung Việt & Tra từ vựng HSK', 'Tra chữ Hán, phiên âm Pinyin, nghĩa tiếng Việt và cách phát âm từ vựng tiếng Trung theo cấp độ HSK.'],
  '/listening': [
    'Luyện nghe tiếng Trung qua video & audio HSK',
    'Luyện nghe tiếng Trung online qua video YouTube có phụ đề chữ Hán, Pinyin và dịch tiếng Việt. Nghe lại từng câu để nhớ từ mới nhanh hơn.',
  ],
  '/speaking': ['Luyện nói tiếng Trung & Chấm phát âm theo câu mẫu', 'Nghe câu mẫu, thu âm và chấm điểm phát âm thanh điệu tiếng Trung trực tiếp trên trình duyệt.'],
  '/practice': [
    'Luyện đọc tiếng Trung theo cấp độ HSK',
    'Luyện đọc tiếng Trung qua đoạn văn và hội thoại từ HSK 1 đến HSK 5 kèm phiên âm Pinyin, bản dịch tiếng Việt và âm thanh.',
  ],
  '/writing': ['Luyện viết chữ Hán và tạo phiếu tập viết A4', 'Tập viết chữ Hán theo từng nét trên màn hình hoặc tạo phiếu tập viết khổ A4 để in.'],
  '/review': ['Ôn từ vựng HSK bằng flashcard', 'Ôn từ vựng tiếng Trung theo sổ tay giáo trình HSK 3.0 với flashcard, trắc nghiệm, luyện phát âm và luyện viết chữ Hán.'],
  '/dialogues': ['Hội thoại tiếng Trung theo tình huống', 'Học các mẫu hội thoại giao tiếp tiếng Trung ngắn khi đi chợ, gọi món và hỏi đường.'],
  '/hsk': [
    'Luyện thi HSK & Thi thử HSK 5 online',
    'Luyện thi HSK với bộ đề thi thử HSK 5 online đầy đủ Nghe, Đọc, Viết, đồng hồ đếm ngược và chấm điểm ngay sau khi nộp bài.',
  ],
  '/game': [
    'Game học tiếng Trung online miễn phí · Thành phố DoDo & Cuộc đời tiếng Trung',
    'Chơi game học tiếng Trung trực tiếp trên web: nhập vai khám phá Thành phố DoDo, đi siêu thị, trò chuyện giao tiếp và luyện từ vựng HSK qua 20 màn chơi.',
  ],
  '/game/thanh-pho-dodo': [
    'Thành phố DoDo (多多城) · Game nhập vai học tiếng Trung online',
    'Chơi game học tiếng Trung Thành phố DoDo: tự do đi dạo cùng Tiểu Tuyết, ghé siêu thị, quán trà và trò chuyện tiếng Trung với người dân.',
  ],
  '/game/cuoc-doi-tieng-trung': [
    'Cuộc đời tiếng Trung của tôi (我的中文人生) · Game học tiếng Trung 20 màn',
    'Trò chơi học tiếng Trung theo cốt truyện cùng Nhất Tuyết qua 20 màn chơi từ sáng đến tối, luyện nghe, từ vựng và giao tiếp thực tế.',
  ],
} as const;

export const DEFAULT_OG_IMAGE = '/lessons/hsk1-lesson1/office-greeting.webp';

export function pageMetadata(path: string, title: string, description: string, extraKeywords: string[] = []): Metadata {
  const url = new URL(path, SITE_URL).href;
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    keywords: Array.from(new Set([...SITE_KEYWORDS, ...extraKeywords])),
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'vi_VN',
      url,
      title: fullTitle,
      description,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1536, height: 1024, alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function publicMetadata(path: keyof typeof publicPages) {
  const [title, description] = publicPages[path];
  return pageMetadata(path, title, description, publicPageKeywords[path] ?? []);
}
