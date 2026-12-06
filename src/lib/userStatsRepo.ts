import type { FeatureCard } from '../data/featureMenuData';
import {
  dailyGoalMinutes as fallbackGoal,
  homeStats as fallbackStats,
  learner as fallbackLearner,
} from '../data/homeData';
import { DEMO_USER_ID, getPool } from './db';

export type UserBadge = {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  cta: string;
  href: string;
  unlocked: boolean;
  tone: 'primary' | 'neutral' | 'success';
};

export type UserLearningStats = {
  displayName: string;
  role: 'admin' | 'learner';
  streak: number;
  longestStreak: number;
  totalXp: number;
  level: number;
  lessonsDone: number;
  lessons7d: number;
  todayMinutes: number;
  dailyGoalMinutes: number;
  totalHours: number;
  memorizedWords: number;
  customDecks: number;
  speakingSessions: number;
  badges: UserBadge[];
  unlockedBadges: number;
  fromDatabase: boolean;
};

function buildBadges(data: {
  streak: number;
  longestStreak: number;
  lessonsDone: number;
  memorizedWords: number;
  totalXp: number;
  speakingSessions: number;
}): UserBadge[] {
  const bestStreak = Math.max(data.streak, data.longestStreak);

  const items: UserBadge[] = [
    {
      id: 'badge-streak-1',
      title: 'Khởi động chuỗi học',
      subtitle: bestStreak >= 1 ? `Đã đạt · ${data.streak} ngày hiện tại` : '0/1 ngày',
      meta: bestStreak >= 1 ? 'Streak · Đã mở khóa' : 'Streak · Mục tiêu 1 ngày',
      cta: 'Giữ chuỗi học',
      href: '/learn',
      unlocked: bestStreak >= 1,
      tone: bestStreak >= 1 ? 'success' : 'neutral',
    },
    {
      id: 'badge-streak-7',
      title: 'Huy chương 7 ngày',
      subtitle: bestStreak >= 7 ? `Đã đạt · Kỷ lục ${bestStreak} ngày` : `${bestStreak}/7 ngày`,
      meta: bestStreak >= 7 ? 'Streak · Đã mở khóa' : 'Streak · Mục tiêu 7 ngày',
      cta: 'Giữ chuỗi học',
      href: '/learn',
      unlocked: bestStreak >= 7,
      tone: bestStreak >= 7 ? 'primary' : 'neutral',
    },
    {
      id: 'badge-lessons-5',
      title: 'Người học chăm chỉ',
      subtitle: data.lessonsDone >= 5 ? `Đã đạt · ${data.lessonsDone} bài học` : `${data.lessonsDone}/5 bài học`,
      meta: data.lessonsDone >= 5 ? 'Bài học · Đã mở khóa' : 'Bài học · Mục tiêu 5 bài',
      cta: 'Học tiếp',
      href: '/learn',
      unlocked: data.lessonsDone >= 5,
      tone: data.lessonsDone >= 5 ? 'success' : 'neutral',
    },
    {
      id: 'badge-lessons-15',
      title: 'Chinh phục 15 bài học',
      subtitle: data.lessonsDone >= 15 ? `Đã đạt · ${data.lessonsDone} bài học` : `${data.lessonsDone}/15 bài học`,
      meta: data.lessonsDone >= 15 ? 'Lộ trình HSK · Đã mở khóa' : 'Lộ trình HSK · Mục tiêu 15 bài',
      cta: 'Mở bài học',
      href: '/learn',
      unlocked: data.lessonsDone >= 15,
      tone: data.lessonsDone >= 15 ? 'primary' : 'neutral',
    },
    {
      id: 'badge-vocab-50',
      title: 'Kho từ vựng 50+',
      subtitle: data.memorizedWords >= 50 ? `Đã đạt · ${data.memorizedWords} từ thuộc` : `${data.memorizedWords}/50 từ thuộc`,
      meta: data.memorizedWords >= 50 ? 'Từ vựng · Đã mở khóa' : 'Từ vựng · Mục tiêu 50 từ',
      cta: 'Ôn sổ tay',
      href: '/review',
      unlocked: data.memorizedWords >= 50,
      tone: data.memorizedWords >= 50 ? 'success' : 'neutral',
    },
    {
      id: 'badge-xp-500',
      title: 'Tích lũy 500 XP',
      subtitle: data.totalXp >= 500 ? `Đã đạt · ${data.totalXp.toLocaleString('en-US')} XP` : `${data.totalXp}/500 XP`,
      meta: data.totalXp >= 500 ? 'Điểm kinh nghiệm · Đã mở khóa' : 'Điểm kinh nghiệm · Mục tiêu 500 XP',
      cta: 'Ôn tập nhận XP',
      href: '/review',
      unlocked: data.totalXp >= 500,
      tone: data.totalXp >= 500 ? 'primary' : 'neutral',
    },
  ];

  return items;
}

export function badgeToFeatureCard(badge: UserBadge): FeatureCard {
  return {
    id: badge.id,
    title: badge.title,
    subtitle: badge.subtitle,
    meta: badge.meta,
    cta: badge.cta,
    href: badge.href,
    tone: badge.tone,
  };
}

function fallbackUserStats(): UserLearningStats {
  const streak = Number(fallbackStats[1]?.value) || 7;
  const lessonsDone = Number(fallbackStats[0]?.value) || 24;
  const todayMinutes = Number(fallbackStats[2]?.value) || 25;
  const totalHours = Number(String(fallbackStats[3]?.value || '12,5').replace(',', '.')) || 12.5;
  const totalXp = 1280;
  const level = 8;
  const memorizedWords = 60;
  const customDecks = 2;
  const speakingSessions = 7;

  const badges = buildBadges({
    streak,
    longestStreak: streak,
    lessonsDone,
    memorizedWords,
    totalXp,
    speakingSessions,
  });

  return {
    displayName: fallbackLearner.name,
    role: 'learner',
    streak,
    longestStreak: streak,
    totalXp,
    level,
    lessonsDone,
    lessons7d: 3,
    todayMinutes,
    dailyGoalMinutes: fallbackGoal,
    totalHours,
    memorizedWords,
    customDecks,
    speakingSessions,
    badges,
    unlockedBadges: badges.filter((b) => b.unlocked).length,
    fromDatabase: false,
  };
}

/**
 * Nguồn dữ liệu thống nhất duy nhất cho Trang chủ, Hồ sơ cá nhân (/profile) và Thành tích (/achievements).
 * Đọc trực tiếp từ PostgreSQL theo cùng công thức tính streak/XP/bài học; fallback đồng nhất nếu chưa có DB.
 */
export async function getUserLearningStats(userId?: string): Promise<UserLearningStats> {
  const pool = getPool();
  if (!pool) return fallbackUserStats();

  const effectiveUserId = userId ?? DEMO_USER_ID;

  try {
    const [userRes, aggRes] = await Promise.all([
      pool.query<{
        display_name: string;
        role: 'admin' | 'learner';
        total_xp: number;
        level: number;
        streak: number;
        longest_streak: number;
      }>(
        `SELECT u.display_name,
                u.role,
                coalesce(u.total_xp, 0)::int AS total_xp,
                coalesce(u.level, 1)::int AS level,
                CASE WHEN u.last_study_date >= local_today(u.id) - 1 THEN coalesce(u.current_streak, 0) ELSE 0 END::int AS streak,
                coalesce(u.longest_streak, 0)::int AS longest_streak
         FROM nguoi_dung u
         WHERE u.id = $1`,
        [effectiveUserId],
      ),
      pool.query<{
        lessons_done: number;
        lessons_7d: number;
        today_minutes: number;
        goal_minutes: number | null;
        total_hours: number;
        memorized_words: number;
        custom_decks: number;
        speaking_sessions: number;
      }>(
        `SELECT
           (
             (SELECT count(*) FROM tien_do_bai_hoc WHERE user_id = $1 AND completed_at IS NOT NULL) +
             (SELECT count(*) FROM tien_do_bai_doc WHERE user_id = $1 AND completed_at IS NOT NULL)
           )::int AS lessons_done,
           (
             (SELECT count(*) FROM tien_do_bai_hoc WHERE user_id = $1 AND completed_at >= now() - interval '7 days') +
             (SELECT count(*) FROM tien_do_bai_doc WHERE user_id = $1 AND completed_at >= now() - interval '7 days')
           )::int AS lessons_7d,
           (SELECT coalesce(sum(seconds), 0) / 60 FROM hoat_dong_hang_ngay WHERE user_id = $1 AND day = local_today($1))::int AS today_minutes,
           (SELECT daily_goal_minutes FROM cai_dat_nguoi_dung WHERE user_id = $1) AS goal_minutes,
           (SELECT round(coalesce(sum(seconds), 0) / 3600.0, 1) FROM hoat_dong_hang_ngay WHERE user_id = $1)::float AS total_hours,
           (SELECT count(*) FROM the_on_tap WHERE user_id = $1 AND state = 'review')::int AS memorized_words,
           (SELECT count(*) FROM bo_tu_vung WHERE owner_id = $1 AND kind = 'custom')::int AS custom_decks,
           (SELECT count(*) FROM lan_luyen_noi WHERE user_id = $1)::int AS speaking_sessions`,
        [effectiveUserId],
      ),
    ]);

    const u = userRes.rows[0];
    if (!u) return fallbackUserStats();
    const a = aggRes.rows[0];

    const streak = Number(u.streak) || 0;
    const longestStreak = Math.max(streak, Number(u.longest_streak) || 0);
    const totalXp = Number(u.total_xp) || 0;
    const level = Number(u.level) || 1;
    const lessonsDone = Number(a?.lessons_done) || 0;
    const lessons7d = Number(a?.lessons_7d) || 0;
    const todayMinutes = Number(a?.today_minutes) || 0;
    const dailyGoalMinutes = Number(a?.goal_minutes) || fallbackGoal;
    const totalHours = Number(a?.total_hours) || 0;
    const memorizedWords = Number(a?.memorized_words) || 0;
    const customDecks = Number(a?.custom_decks) || 0;
    const speakingSessions = Number(a?.speaking_sessions) || 0;

    const badges = buildBadges({
      streak,
      longestStreak,
      lessonsDone,
      memorizedWords,
      totalXp,
      speakingSessions,
    });

    return {
      displayName: u.display_name,
      role: u.role === 'admin' ? 'admin' : 'learner',
      streak,
      longestStreak,
      totalXp,
      level,
      lessonsDone,
      lessons7d,
      todayMinutes,
      dailyGoalMinutes,
      totalHours,
      memorizedWords,
      customDecks,
      speakingSessions,
      badges,
      unlockedBadges: badges.filter((b) => b.unlocked).length,
      fromDatabase: true,
    };
  } catch (error) {
    console.error('[userStatsRepo] Lỗi đọc thống kê học tập:', error);
    return fallbackUserStats();
  }
}
