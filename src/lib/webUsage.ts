import type { Pool } from 'pg';

// Tách khoảng thời gian qua nửa đêm. Khi nhiều tab cùng báo, chỉ cộng
// phần sau mốc cuối của tài khoản, ngay trong câu lệnh cập nhật dòng.
export async function recordWebUsage(pool: Pool, userId: string, seconds: number, end = new Date()) {
  await pool.query(
    `WITH local_time AS (
       SELECT $3::timestamptz AT TIME ZONE 'Asia/Ho_Chi_Minh' AS t
     ), bounds AS (
       SELECT t::date AS day, floor(extract(epoch FROM t::time))::int AS elapsed FROM local_time
     )
     INSERT INTO thoi_gian_su_dung_web AS w (user_id, day, seconds, last_second)
     SELECT $1::uuid, day - 1, $2::int - elapsed, 86400 FROM bounds WHERE elapsed < $2
     UNION ALL
     SELECT $1::uuid, day, least($2, elapsed), elapsed FROM bounds WHERE elapsed > 0
     ON CONFLICT (user_id, day) DO UPDATE
       SET seconds = w.seconds + least(EXCLUDED.seconds, EXCLUDED.last_second - w.last_second),
           last_second = EXCLUDED.last_second
       WHERE EXCLUDED.last_second > w.last_second`,
    [userId, seconds, end],
  );
}
