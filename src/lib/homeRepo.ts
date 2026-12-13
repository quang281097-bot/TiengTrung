import {
  courseLevels,
  currentCourse as fallbackCourse,
  dailyGoalMinutes as fallbackGoal,
  homeStats as fallbackStats,
  learner as fallbackLearner,
  recentLesson as fallbackLesson,
  studyWeek as fallbackWeek,
  todayLabel as fallbackToday,
  type HomeStat,
  type StudyDay,
} from '../data/homeData';
import { getPool } from './db';

export type HomeData = {
  learner: { name: string; role: string };
  todayLabel: string;
  streak: number;
  longestStreak: number;
  stats: HomeStat[];
  studyWeek: StudyDay[];
  dailyGoalMinutes: number;
  recentLesson: typeof fallbackLesson;
  currentCourse: typeof fallbackCourse;
  homeEffectsEnabled: boolean;
  fromDatabase: boolean;
};

const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const DOW_LONG = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const pad = (n: number) => String(n).padStart(2, '0');

function fallback(): HomeData {
  const fallbackStreak = Number(fallbackStats[1]?.value) || 7;
  return {
    learner: fallbackLearner,
    todayLabel: fallbackToday,
    streak: fallbackStreak,
    longestStreak: fallbackStreak,
    stats: fallbackStats,
    studyWeek: fallbackWeek,
    dailyGoalMinutes: fallbackGoal,
    recentLesson: fallbackLesson,
    currentCourse: fallbackCourse,
    homeEffectsEnabled: true,
    fromDatabase: false,
  };
}

/** Đọc dữ liệu trang chủ từ PostgreSQL; lỗi hoặc chưa cấu hình thì dùng dữ liệu tĩnh. */
export async function getHomeData(userId?: string): Promise<HomeData> {
  if (!userId) return fallback();

  const pool = getPool();
  if (!pool) return fallback();

  try {
    const [header, stats, week, lesson, recentReading, course, readingCourse] = await Promise.all([
      pool.query(
        `SELECT u.display_name,
                u.role,
                CASE WHEN u.last_study_date >= local_today(u.id) - 1 THEN coalesce(u.current_streak, 0) ELSE 0 END::int AS streak,
                coalesce(u.longest_streak, 0)::int AS longest_streak,
                local_today(u.id)::text AS today
         FROM nguoi_dung u WHERE u.id = $1`,
        [userId],
      ),
      pool.query(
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
           (SELECT round(coalesce(sum(seconds), 0) / 3600.0, 1) FROM hoat_dong_hang_ngay WHERE user_id = $1)::float AS total_hours`,
        [userId],
      ),
      pool.query(
        `SELECT d::date::text AS day,
                (coalesce(sum(a.seconds), 0) / 60)::int AS minutes,
                ((coalesce(sum(a.seconds), 0) > 0) OR (coalesce(sum(a.items), 0) > 0)) AS active,
                d::date = local_today($1) AS is_today
         FROM generate_series(local_today($1) - 6, local_today($1), interval '1 day') AS d
         LEFT JOIN hoat_dong_hang_ngay a ON a.user_id = $1 AND a.day = d::date
         GROUP BY d ORDER BY d`,
        [userId],
      ),
      pool.query(
        `SELECT c.title AS course, c.hsk_level, t.name_vi AS topic, l.number, l.title, l.description, l.cover_hanzi, l.cover_caption,
                to_char(p.last_activity_at AT TIME ZONE user_tz($1), 'HH24:MI') AS active_time,
                (p.last_activity_at AT TIME ZONE user_tz($1))::date = local_today($1) AS active_today,
                cardinality(p.completed_steps) AS parts_done, jsonb_array_length(l.steps) AS parts_total
         FROM tien_do_bai_hoc p
         JOIN bai_hoc l ON l.id = p.lesson_id
         JOIN khoa_hoc c ON c.id = l.course_id
         LEFT JOIN chu_de t ON t.id = l.topic_id
         WHERE p.user_id = $1 AND p.completed_at IS NULL AND c.is_published
         ORDER BY p.last_activity_at DESC LIMIT 1`,
        [userId],
      ),
      pool.query(
        `SELECT c.title AS course, c.hsk_level, r.id, r.title_vi AS title, r.title_zh, r.est_minutes,
                p.completed_at IS NOT NULL AS completed,
                to_char(p.last_activity_at AT TIME ZONE user_tz($1), 'HH24:MI') AS active_time,
                (p.last_activity_at AT TIME ZONE user_tz($1))::date = local_today($1) AS active_today
         FROM tien_do_bai_doc p
         JOIN bai_doc r ON r.id = p.reading_id
         JOIN khoa_hoc c ON c.id = r.course_id
         WHERE p.user_id = $1 AND c.is_published AND r.is_published
         ORDER BY p.last_activity_at DESC LIMIT 1`,
        [userId],
      ),
      pool.query(
        `SELECT c.title, c.hsk_level, count(l.id)::int AS lessons_total, count(p.completed_at)::int AS lessons_done
         FROM khoa_hoc_nguoi_dung uc
         JOIN khoa_hoc c ON c.id = uc.course_id
         JOIN bai_hoc l ON l.course_id = c.id AND l.is_published
         LEFT JOIN tien_do_bai_hoc p ON p.lesson_id = l.id AND p.user_id = uc.user_id
         WHERE uc.user_id = $1 AND c.is_published
         GROUP BY c.id, uc.status, uc.started_at
         ORDER BY (uc.status = 'current') DESC, uc.started_at DESC
         LIMIT 1`,
        [userId],
      ),
      pool.query(
        `SELECT c.title, c.hsk_level,
                count(r.id)::int AS readings_total,
                count(p.completed_at)::int AS readings_done
         FROM khoa_hoc c
         JOIN bai_doc r ON r.course_id = c.id AND r.is_published
         LEFT JOIN tien_do_bai_doc p ON p.reading_id = r.id AND p.user_id = $1
         WHERE c.is_published
         GROUP BY c.id, c.title, c.hsk_level
         ORDER BY (count(p.completed_at) > 0) DESC, c.hsk_level ASC
         LIMIT 1`,
        [userId],
      ),
    ]);

    let homeEffectsEnabled = true;
    try {
      const settings = await pool.query<{ home_effects_enabled: boolean }>(
        'SELECT home_effects_enabled FROM cai_dat_nguoi_dung WHERE user_id = $1',
        [userId],
      );
      homeEffectsEnabled = settings.rows[0]?.home_effects_enabled ?? true;
    } catch (error) {
      console.error('[homeRepo] Không thể đọc tùy chọn hiệu ứng trang chủ:', error);
    }

    const h = header.rows[0];
    if (!h) return fallback();
    const s = stats.rows[0];
    const goal: number = s.goal_minutes ?? fallbackGoal;

    const [y, m, d] = (h.today as string).split('-').map(Number);
    const todayDate = new Date(Date.UTC(y, m - 1, d));

    const currentStreak = Number(h.streak) || 0;
    const longestStreak = Math.max(currentStreak, Number(h.longest_streak) || 0);

    const result: HomeData = {
      ...fallback(),
      fromDatabase: true,
      homeEffectsEnabled,
      streak: currentStreak,
      longestStreak,
      learner: {
        name: h.display_name,
        role: h.role === 'admin' ? 'Quản trị viên' : fallbackLearner.role,
      },
      todayLabel: `${DOW_LONG[todayDate.getUTCDay()]}, ${pad(d)}/${pad(m)}/${y}`,
      dailyGoalMinutes: goal,
      stats: [
        { ...fallbackStats[0], value: String(s.lessons_done), hint: `+${s.lessons_7d} bài trong 7 ngày qua` },
        {
          ...fallbackStats[1],
          value: String(currentStreak),
          hint: longestStreak > 0 ? `Kỷ lục: ${longestStreak} ngày` : fallbackStats[1].hint,
        },
        { ...fallbackStats[2], value: String(s.today_minutes), hint: `Mục tiêu: ${goal} phút / ngày` },
        { ...fallbackStats[3], value: String(s.total_hours).replace('.', ',') },
      ],
      studyWeek: week.rows.map((r) => {
        const [ry, rm, rd] = (r.day as string).split('-').map(Number);
        const dow = new Date(Date.UTC(ry, rm - 1, rd)).getUTCDay();
        return {
          day: DOW[dow],
          date: `${pad(rd)}/${pad(rm)}`,
          minutes: r.minutes,
          active: Boolean(r.active),
          today: r.is_today || undefined,
        };
      }),
    };

    const l = lesson.rows[0];
    const rr = recentReading.rows[0];
    if (l) {
      const lessonId = `hsk${l.hsk_level}-lesson-${l.number}`;
      const lessonLink = courseLevels.find((level) => level.id === `hsk${l.hsk_level}`)
        ?.lessons?.find((item) => item.id === lessonId);
      result.recentLesson = {
        ...fallbackLesson,
        time: l.active_today ? `Hôm nay, ${l.active_time}` : 'Gần đây',
        thumbTag: `${l.course} · Bài ${pad(l.number)}`,
        thumbHanzi: l.cover_hanzi ?? fallbackLesson.thumbHanzi,
        thumbCaption: l.cover_caption ?? '',
        course: l.course,
        topic: l.topic ?? '',
        title: `Bài ${pad(l.number)}: ${l.title}`,
        description: l.description ?? '',
        partsDone: l.parts_done,
        partsTotal: l.parts_total,
        remaining: '',
        href: lessonLink?.href ?? '/learn',
      };
    } else if (rr) {
      result.recentLesson = {
        ...fallbackLesson,
        time: rr.active_today ? `Hôm nay, ${rr.active_time}` : 'Gần đây',
        thumbTag: `${rr.course} · Luyện đọc`,
        thumbHanzi: (rr.title_zh as string | null)?.replace(/[^\u4e00-\u9fff]/g, '').slice(0, 2) || '阅读',
        thumbCaption: 'Đọc hiểu đoạn văn',
        course: rr.course,
        topic: 'Luyện đọc',
        title: rr.title,
        description: rr.completed
          ? 'Bạn đã hoàn thành bài đọc này. Tiếp tục đọc bài tiếp theo trong lộ trình HSK.'
          : 'Đang luyện đọc dở bài này.',
        partsDone: rr.completed ? 1 : 0,
        partsTotal: 1,
        remaining: `${rr.est_minutes ?? 4} phút đọc`,
        href: '/practice',
      };
    } else {
      result.recentLesson = {
        ...fallbackLesson,
        time: 'Chưa bắt đầu',
        thumbTag: 'HSK 1 · Bài 01',
        thumbHanzi: '你好',
        thumbCaption: 'Khởi đầu mới',
        course: 'HSK 1',
        topic: 'Giao tiếp cơ bản',
        title: 'Bài 01: Xin chào',
        description: 'Bắt đầu bài học đầu tiên để ghi nhận tiến độ của bạn.',
        partsDone: 0,
        partsTotal: 5,
        remaining: 'Khoảng 10 phút',
      };
    }

    const c = course.rows[0];
    const rc = readingCourse.rows[0];
    if (c) {
      const courseLink = courseLevels.find((level) => level.id === `hsk${c.hsk_level}`);
      result.currentCourse = {
        ...fallbackCourse,
        title: c.title,
        lessonsDone: c.lessons_done,
        lessonsTotal: c.lessons_total,
        roadmapLabel: 'Mở khóa học',
        href: courseLink?.href ?? '/lessons',
      };
    } else if (rc) {
      result.currentCourse = {
        ...fallbackCourse,
        title: `${rc.title} · Luyện đọc`,
        lessonsDone: rc.readings_done,
        lessonsTotal: rc.readings_total,
        previous: rc.readings_done > 0 ? `Đã đọc ${rc.readings_done} bài trong ${rc.title}` : 'Chưa có bài đọc hoàn thành',
        roadmapLabel: 'Mở danh sách bài đọc',
        href: '/practice',
      };
    } else {
      result.currentCourse = {
        ...fallbackCourse,
        title: 'HSK 1 · Sơ cấp',
        lessonsDone: 0,
        lessonsTotal: 16,
        previous: 'Chưa có khoá học hoàn thành',
        roadmapLabel: 'Xem lộ trình HSK 1',
      };
    }

    return result;
  } catch (error) {
    console.error('[homeRepo] Lỗi đọc database, dùng dữ liệu tĩnh:', error);
    return fallback();
  }
}
