import type { IconName } from '../components/ui/Icon';

export type NavLink = {
  id: string;
  label: string;
  href: string;
  icon: IconName;
};

export type CourseLevel = {
  id: string;
  label: string;
  href: string;
  current?: boolean;
  locked?: boolean;
  lessons?: { id: string; label: string; href: string }[];
};

export type HomeStat = {
  id: string;
  label: string;
  value: string;
  unit: string;
  hint: string;
  icon: IconName;
  highlight?: boolean;
  href?: string;
};

export type StudyDay = {
  day: string;
  date: string;
  minutes: number;
  active?: boolean;
  today?: boolean;
};

export const learner = {
  name: 'Minh Anh',
  role: 'Học viên · HSK 2',
};

export const todayLabel = 'Thứ Hai, 23/11/2026';

const gameNav: NavLink = { id: 'game', label: 'Game', href: '/game/thanh-pho-dodo', icon: 'gamepad' };

export const primaryNav: NavLink[] = [
  { id: 'home', label: 'Trang chủ', href: '/', icon: 'home' },
  { id: 'learn', label: 'Học ngay', href: '/learn', icon: 'play' },
  gameNav,
];

export const courseLevels: CourseLevel[] = [
  {
    id: 'hsk1',
    label: 'HSK 1',
    href: '/learn?level=1&lesson=1',
    current: true,
    lessons: Array.from({ length: 15 }, (_, index) => {
      const lessonNumber = index + 1;
      return {
        id: `hsk1-lesson-${lessonNumber}`,
        label: `Bài ${lessonNumber}`,
        href: `/learn?level=1&lesson=${lessonNumber}`,
      };
    }),
  },
  {
    id: 'hsk2',
    label: 'HSK 2',
    href: '/learn?level=2&lesson=1',
    lessons: Array.from({ length: 15 }, (_, index) => {
      const lessonNumber = index + 1;
      return {
        id: `hsk2-lesson-${lessonNumber}`,
        label: `Bài ${lessonNumber}`,
        href: `/learn?level=2&lesson=${lessonNumber}`,
      };
    }),
  },
  {
    id: 'hsk3',
    label: 'HSK 3',
    href: '/learn?level=3&lesson=1',
    lessons: Array.from({ length: 18 }, (_, index) => {
      const lessonNumber = index + 1;
      return {
        id: `hsk3-lesson-${lessonNumber}`,
        label: `Bài ${lessonNumber}`,
        href: `/learn?level=3&lesson=${lessonNumber}`,
      };
    }),
  },
  {
    id: 'hsk4',
    label: 'HSK 4',
    href: '/lessons?level=4',
    lessons: Array.from({ length: 20 }, (_, index) => ({
      id: `hsk4-lesson-${index + 1}`,
      label: `Bài ${index + 1}`,
      href: `/learn?level=4&lesson=${index + 1}`,
    })),
  },
  { id: 'hsk5', label: 'HSK 5', href: '/learn?level=5', locked: true },
  { id: 'hsk6', label: 'HSK 6', href: '/learn?level=6', locked: true },
];

export const activeCourseLevels = courseLevels.flatMap((course, index) =>
  !course.locked && course.lessons?.length
    ? [{ ...course, slug: `hsk-${index + 1}`, level: index + 1, lessonCount: course.lessons.length }]
    : [],
);

export const courseAccessChanged = 'dodo:course-access-changed';

export const adminNav: NavLink[] = [
  { id: 'admin-users', label: 'Quản lý người dùng', href: '/admin/users', icon: 'users' },
  { id: 'admin-courses', label: 'Quản lý khóa học', href: '/admin/courses', icon: 'book' },
  { id: 'admin-listening', label: 'Phụ đề luyện nghe', href: '/admin/listening', icon: 'headphones' },
  { id: 'admin-support', label: 'Quản lý hỗ trợ', href: '/admin/support', icon: 'chat' },
  { id: 'admin-game-map', label: 'Sửa bản đồ game', href: '/game/map-editor/pixel', icon: 'target' },
];

/** Tên trang hiển thị trên breadcrumb của thanh trên cùng. */
export const pageTitles: Record<string, string> = {
  '/admin/users': 'Quản lý người dùng',
  '/admin/courses': 'Quản lý khóa học',
  '/admin/listening': 'Phụ đề luyện nghe',
  '/admin/support': 'Quản lý hỗ trợ',
  '/game/map-editor/pixel': 'Sửa bản đồ game',
  '/support': 'Chat và góp ý',
  '/': 'Trang chủ',
  '/dashboard': 'Trang chủ',
  '/profile': 'Tài khoản',
  '/learn': 'Học ngay',
  '/lessons': 'Khoá học',
  '/giao-trinh-hsk-1': 'Giáo trình HSK 1',
  '/giao-trinh-hsk-2': 'Giáo trình HSK 2',
  '/giao-trinh-hsk-3': 'Giáo trình HSK 3',
  '/giao-trinh-hsk-4': 'Giáo trình HSK 4',
  '/bang-pinyin-tieng-trung': 'Bảng Pinyin tiếng Trung',
  '/practice': 'Luyện đọc',
  '/practice/manage': 'Quản lý bài đọc',
  '/writing': 'Luyện chữ',
  '/hsk': 'Thi HSK',
  '/vocabulary': 'Từ điển',
  '/listening': 'Luyện nghe',
  '/speaking': 'Luyện nói',
  '/dialogues': 'Hội thoại',
  '/review': 'Ôn tập',
  '/achievements': 'Thành tích',
  '/settings': 'Cài đặt',
};

export const examNav: NavLink[] = [{ id: 'exam', label: 'Thi HSK', href: '/hsk', icon: 'exam' }];

export const skillNav: NavLink[] = [
  { id: 'review', label: 'Ôn tập', href: '/review', icon: 'layers' },
  { id: 'dictionary', label: 'Từ điển', href: '/vocabulary', icon: 'book' },
  { id: 'listening', label: 'Luyện nghe', href: '/listening', icon: 'headphones' },
  { id: 'speaking', label: 'Luyện nói', href: '/speaking', icon: 'mic' },
  { id: 'reading', label: 'Luyện đọc', href: '/practice', icon: 'read' },
  { id: 'writing', label: 'Luyện chữ', href: '/writing', icon: 'pen' },
];

export const mobileNav: NavLink[] = [
  { id: 'home', label: 'Trang chủ', href: '/', icon: 'home' },
  { id: 'learn', label: 'Học ngay', href: '/learn', icon: 'play' },
  gameNav,
  { id: 'review', label: 'Ôn tập', href: '/review', icon: 'layers' },
  { id: 'dictionary', label: 'Từ điển', href: '/vocabulary', icon: 'book' },
  { id: 'listening', label: 'Nghe', href: '/listening', icon: 'headphones' },
  { id: 'speaking', label: 'Nói', href: '/speaking', icon: 'mic' },
];

export const homeStats: HomeStat[] = [
  { id: 'lessons', label: 'Số bài đã học', value: '24', unit: 'bài', hint: '+3 bài trong 7 ngày qua', icon: 'book', href: '/lessons' },
  { id: 'streak', label: 'Streak hiện tại', value: '7', unit: 'ngày', hint: 'Giữ nhịp học mỗi ngày', icon: 'flame', highlight: true, href: '/achievements' },
  { id: 'today', label: 'Thời gian học hôm nay', value: '25', unit: 'phút', hint: 'Mục tiêu: 30 phút / ngày', icon: 'clock', href: '/learn' },
  { id: 'total', label: 'Tổng thời gian học', value: '12,5', unit: 'giờ', hint: 'Từ ngày bạn bắt đầu', icon: 'chart', href: '/profile' },
];

export const studyWeek: StudyDay[] = [
  { day: 'T3', date: '17/11', minutes: 20 },
  { day: 'T4', date: '18/11', minutes: 35 },
  { day: 'T5', date: '19/11', minutes: 15 },
  { day: 'T6', date: '20/11', minutes: 40 },
  { day: 'T7', date: '21/11', minutes: 30 },
  { day: 'CN', date: '22/11', minutes: 45 },
  { day: 'T2', date: '23/11', minutes: 25, today: true },
];

export const dailyGoalMinutes = 30;

export const recentLesson = {
  time: 'Hôm nay, 09:15',
  thumbTag: 'HSK 1 · Bài 01',
  thumbHanzi: '你好',
  thumbCaption: 'Chào AI Tiểu Ngữ',
  course: 'HSK 1',
  topic: 'Chào hỏi',
  title: 'Bài 01: Chào AI Tiểu Ngữ!',
  description: 'Làm quen với lời chào và cách giới thiệu cơ bản.',
  partsDone: 0,
  partsTotal: 6,
  remaining: 'Bắt đầu bài học đầu tiên',
  href: '/learn?level=1&lesson=1',
};

export const currentCourse = {
  title: 'HSK 1 · Nhập môn',
  lessonsDone: 0,
  lessonsTotal: 15,
  previous: 'HSK 2 (15 bài), HSK 3 (18 bài) và HSK 4 (20 bài) đã mở · HSK 5–6 đang biên soạn',
  roadmapLabel: 'Tiếp tục HSK 1',
  href: '/learn?level=1&lesson=1',
};
