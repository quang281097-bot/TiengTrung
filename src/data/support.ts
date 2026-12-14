export const feedbackCategories = {
  content: 'Nội dung học',
  bug: 'Báo lỗi',
  suggestion: 'Đề xuất tính năng',
  other: 'Khác',
} as const;

export type FeedbackCategory = keyof typeof feedbackCategories;

export function isFeedbackCategory(value: unknown): value is FeedbackCategory {
  return typeof value === 'string' && Object.hasOwn(feedbackCategories, value);
}

export const supportMessageLimit = 2000;

export type SupportMessage = {
  id: string;
  role: 'learner' | 'admin';
  message: string;
  createdAt: string;
};

export type SupportHistory = { messages: SupportMessage[]; hasOlder: boolean };

const supportDate = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh',
});

export function formatSupportDate(value: string | Date) {
  return supportDate.format(new Date(value));
}

export function feedbackPage(value: unknown) {
  return typeof value === 'string' && value.length <= 160 && !value.includes('\0') && /^\/(?!\/)[^\s?#\\]*$/.test(value)
    ? value
    : null;
}
