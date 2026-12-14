import type { Metadata } from 'next';

export const SITE_URL = 'https://dodotiengtrung.com';
export const SITE_NAME = 'DoDo Tiếng Trung';
export const SITE_DESCRIPTION =
  'Học tiếng Trung online theo giáo trình HSK 1 đến HSK 4 cùng DoDo Tiếng Trung. Luyện nghe, nói, đọc, viết, tra từ điển và ôn từ vựng bằng flashcard.';

// Only public destinations belong in the sitemap. Each entry also owns its canonical URL.
export const publicPages = {
  '/': [`Học tiếng Trung online từ HSK 1 đến HSK 4 | ${SITE_NAME}`, SITE_DESCRIPTION],
  '/hoc-tieng-trung': [
    'Học tiếng Trung cho người mới bắt đầu',
    'Tự học tiếng Trung tại nhà với lộ trình 7 ngày. Nghe hội thoại HSK 1, đọc Pinyin, tập chào hỏi và giới thiệu tên bằng tiếng Trung ngay trên trang.',
  ],
  '/lessons': ['Lộ trình học tiếng Trung theo chủ đề', 'Khám phá các chủ đề tiếng Trung từ câu chào hỏi đầu tiên đến hội thoại trong đời sống.'],
  '/lessons?level=4': ['Khóa học HSK 4', 'Học 20 bài trong hai tập giáo trình HSK 4 với từ vựng, bài nghe, ngữ pháp và câu hỏi đọc hiểu.'],
  '/vocabulary': ['Từ điển Trung Việt', 'Tra chữ Hán, phiên âm Pinyin, nghĩa tiếng Việt và cách phát âm từ vựng tiếng Trung.'],
  '/listening': ['Luyện nghe tiếng Trung qua video', 'Luyện nghe tiếng Trung với video YouTube và phụ đề. Nghe lại từng đoạn để nhận ra từ mới trong câu.'],
  '/speaking': ['Luyện nói tiếng Trung theo câu mẫu', 'Nghe câu mẫu, thu âm và nghe lại giọng nói của bạn để luyện phát âm và thanh điệu tiếng Trung.'],
  '/practice': ['Luyện đọc tiếng Trung theo cấp độ HSK', 'Đọc đoạn văn và hội thoại tiếng Trung theo cấp độ HSK với phiên âm Pinyin, bản dịch và âm thanh.'],
  '/writing': ['Luyện viết chữ Hán và tạo phiếu tập viết A4', 'Tập viết chữ Hán theo từng nét trên màn hình hoặc tạo phiếu tập viết khổ A4 để in.'],
  '/review': ['Ôn từ vựng HSK bằng flashcard', 'Ôn từ vựng tiếng Trung theo sổ tay HSK với thẻ ghi nhớ, trắc nghiệm, luyện phát âm và luyện viết chữ Hán.'],
  '/dialogues': ['Hội thoại tiếng Trung theo tình huống', 'Học các mẫu hội thoại ngắn bằng tiếng Trung khi đi chợ, gọi món và hỏi đường.'],
  '/hsk': ['Thi thử HSK 5 online', 'Luyện nghe, đọc và viết với đề thi thử HSK 5, đồng hồ đếm ngược và kết quả sau khi nộp bài.'],
} as const;

export const DEFAULT_OG_IMAGE = '/lessons/hsk1-lesson1/office-greeting.webp';

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, SITE_URL).href;
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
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
  return pageMetadata(path, title, description);
}
