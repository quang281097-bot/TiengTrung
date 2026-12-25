import type { Pool } from 'pg';
import type { SessionUser } from './auth';

export type ManagedUser = Pick<SessionUser, 'id' | 'displayName' | 'email' | 'role'> & {
  createdAt: string;
  lastStudyDate: string | null;
  webSeconds: number;
  todayWebSeconds: number;
  lockedAt: string | null;
};

type Counts = { total: number; learners: number; admins: number; locked: number };
export type UserList = {
  users: ManagedUser[];
  counts: Counts;
  matched: number;
  page: number;
  pageSize: number;
};

const PAGE_SIZE = 15;

export async function listUsers(pool: Pool, params: URLSearchParams): Promise<UserList> {
  const text = (params.get('q') ?? '').trim().slice(0, 120);
  const role = params.get('role');
  const status = params.get('status');
  const requested = Number(params.get('page'));
  const values = [
    text,
    role === 'admin' || role === 'learner' ? role : null,
    status === 'locked' ? true : status === 'enabled' ? false : null,
  ];
  const filter = `($1 = '' OR strpos(lower(display_name), lower($1)) > 0 OR strpos(lower(email), lower($1)) > 0)
    AND ($2::text IS NULL OR role = $2)
    AND ($3::boolean IS NULL OR (locked_at IS NOT NULL) = $3)`;

  const stats = await pool.query<Counts & { matched: number }>(
    `SELECT count(*)::int AS total,
            count(*) FILTER (WHERE role = 'learner')::int AS learners,
            count(*) FILTER (WHERE role = 'admin')::int AS admins,
            count(*) FILTER (WHERE locked_at IS NOT NULL)::int AS locked,
            count(*) FILTER (WHERE ${filter})::int AS matched
     FROM nguoi_dung`,
    values,
  );
  const { matched, ...counts } = stats.rows[0];
  const page = Math.max(1, Math.min(Math.ceil(matched / PAGE_SIZE), Number.isSafeInteger(requested) ? requested : 1));
  const result = await pool.query<ManagedUser>(
    `WITH accounts AS (
       SELECT id, display_name, email, role, created_at, last_study_date, locked_at
       FROM nguoi_dung WHERE ${filter}
       ORDER BY created_at DESC, id
       LIMIT $4 OFFSET $5
     )
     SELECT id, display_name AS "displayName", email, role,
            created_at AS "createdAt", last_study_date::text AS "lastStudyDate", locked_at AS "lockedAt",
            stats.total AS "webSeconds", stats.today AS "todayWebSeconds"
     FROM accounts a
     CROSS JOIN LATERAL (
       SELECT coalesce(sum(seconds), 0)::float8 AS total,
              coalesce(max(seconds) FILTER (WHERE day = (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date), 0) AS today
       FROM thoi_gian_su_dung_web WHERE user_id = a.id
     ) stats
     ORDER BY created_at DESC, id`,
    [...values, PAGE_SIZE, (page - 1) * PAGE_SIZE],
  );
  return { users: result.rows, counts, matched, page, pageSize: PAGE_SIZE };
}

export async function setUserLock(pool: Pool, id: string, locked: boolean) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Chỉ thay đổi học viên. Khóa và thu hồi mọi phiên trong cùng giao dịch.
    const update = await client.query(
      `UPDATE nguoi_dung
       SET locked_at = CASE WHEN $2 THEN COALESCE(locked_at, now()) ELSE NULL END,
           updated_at = now()
       WHERE id = $1 AND role = 'learner'`,
      [id, locked],
    );
    if (update.rowCount !== 1) {
      await client.query('ROLLBACK');
      return false;
    }
    if (locked) await client.query('DELETE FROM phien_dang_nhap WHERE user_id = $1', [id]);
    await client.query('COMMIT');
    return true;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}
