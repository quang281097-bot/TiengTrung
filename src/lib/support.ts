import type { Pool } from 'pg';

import { isFeedbackCategory, screenshotLimit, supportMessageLimit } from '../data/support';
import type { FeedbackCategory, SupportMessage } from '../data/support';

const listSize = 20;
const historySize = 30;

export const userIdPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export function supportCursor(value: string | null | undefined) {
  if (!value || !/^[1-9][0-9]{0,18}$/.test(value)) return null;
  return BigInt(value) <= BigInt('9223372036854775807') ? value : null;
}

export function parseSupportMessage(body: unknown) {
  if (!body || typeof body !== 'object' || !('message' in body) || !('requestId' in body)) return null;
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const requestId = body.requestId;
  if (!message || message.length > supportMessageLimit || message.includes('\0')
    || typeof requestId !== 'string' || !/^[a-f0-9]{32}$/i.test(requestId)) return null;
  return { message, requestId };
}

export function parseScreenshot(value: unknown) {
  if (typeof value !== 'string' || !value.startsWith('data:image/jpeg;base64,')) return null;
  const encoded = value.slice(23);
  if (encoded.length > Math.ceil(screenshotLimit / 3) * 4) return null;
  const bytes = Buffer.from(encoded, 'base64');
  if (bytes.length > screenshotLimit || bytes.length < 32 || bytes.toString('base64') !== encoded
    || bytes.readUIntBE(0, 3) !== 0xffd8ff || bytes.readUInt16BE(bytes.length - 2) !== 0xffd9) return null;
  return bytes;
}

export async function addFeedback(
  pool: Pool,
  userId: string | null,
  feedback: {
    category: FeedbackCategory; rating: number | null; message: string; page: string | null; requestId: string;
    screenshot: Buffer | null; guestKey: string | null;
  },
) {
  const db = await pool.connect();
  try {
    await db.query('BEGIN');
    if (feedback.guestKey) {
      // Serialize anonymous requests from the same address, including concurrent retries.
      await db.query('SELECT pg_advisory_xact_lock(hashtext($1))', [feedback.guestKey]);
      const limit = await db.query(
        `SELECT 1 FROM phan_hoi WHERE guest_key = $1 AND request_id <> $2
           AND created_at > now() - interval '10 minutes' OFFSET 4 LIMIT 1`,
        [feedback.guestKey, feedback.requestId],
      );
      if (limit.rowCount) {
        await db.query('ROLLBACK');
        return 'limited';
      }
    }
    const result = await db.query(
      `WITH saved AS (
         INSERT INTO phan_hoi (user_id, category, rating, message, page, request_id, screenshot, guest_key)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT DO NOTHING RETURNING id
       ) SELECT pg_notify('dodo_support', 'feedback') FROM saved`,
      [userId, feedback.category, feedback.rating, feedback.message, feedback.page, feedback.requestId,
        feedback.screenshot, feedback.guestKey],
    );
    await db.query('COMMIT');
    return result.rowCount ? 'saved' : 'duplicate';
  } catch (error) {
    await db.query('ROLLBACK');
    throw error;
  } finally {
    db.release();
  }
}

export async function listSupportMessages(pool: Pool, userId: string, before: string | null) {
  const { rows } = await pool.query<SupportMessage>(
    `SELECT id::text AS id, sender_role AS role, message, created_at AS "createdAt"
     FROM tin_nhan_ho_tro
     WHERE user_id = $1 AND ($2::bigint IS NULL OR id < $2)
     ORDER BY tin_nhan_ho_tro.id DESC LIMIT $3`,
    [userId, before, historySize + 1],
  );
  return { messages: rows.slice(0, historySize).reverse(), hasOlder: rows.length > historySize };
}

export async function addSupportMessage(
  pool: Pool,
  userId: string,
  role: SupportMessage['role'],
  input: { requestId: string; message: string },
) {
  const result = await pool.query<{ id: string }>(
    `WITH saved AS (
     INSERT INTO tin_nhan_ho_tro (user_id, sender_role, request_id, message)
     SELECT $1::uuid, $2::text, $3::uuid, $4::text
     WHERE $2 = 'learner' OR EXISTS (SELECT 1 FROM tin_nhan_ho_tro WHERE user_id = $1)
     ON CONFLICT (user_id, request_id) DO NOTHING RETURNING id, user_id
     ) SELECT id::text, pg_notify('dodo_support', user_id::text) FROM saved`,
    [userId, role, input.requestId, input.message],
  );
  if (result.rowCount) return { id: result.rows[0].id };
  if (role === 'learner') return { id: null };
  const replay = await pool.query(
    'SELECT 1 FROM tin_nhan_ho_tro WHERE user_id = $1 AND request_id = $2 AND sender_role = $3',
    [userId, input.requestId, role],
  );
  return replay.rowCount ? { id: null } : null;
}

export async function readSupportMessages(pool: Pool, userId: string, reader: SupportMessage['role'], through: string) {
  await pool.query(
    `WITH seen AS (
       UPDATE tin_nhan_ho_tro SET read_at = now()
       WHERE user_id = $1 AND sender_role <> $2 AND read_at IS NULL AND id <= $3 RETURNING user_id
     ) SELECT pg_notify('dodo_support', 'read:' || user_id::text) FROM seen LIMIT 1`,
    [userId, reader, through],
  );
}

export async function getFeedbackDashboard(pool: Pool, category: FeedbackCategory | null, before: string | null) {
  const [counts, entries] = await Promise.all([
    pool.query<{ category: FeedbackCategory | null; total: number; recent: number; rated: number; average: number | null }>(
      `SELECT category, count(*)::int AS total, count(rating)::int AS rated,
              count(*) FILTER (WHERE created_at >= now() - interval '7 days')::int AS recent,
              avg(rating)::float8 AS average
       FROM phan_hoi GROUP BY GROUPING SETS ((), (category))`,
    ),
    pool.query<{
      id: string; category: FeedbackCategory; rating: number | null; message: string;
      page: string | null; createdAt: Date; name: string | null; resolved: boolean; hasScreenshot: boolean;
    }>(
      `SELECT f.id::text AS id, f.category, f.rating, f.message, f.page,
              f.created_at AS "createdAt", u.display_name AS name, f.resolved_at IS NOT NULL AS resolved,
              f.screenshot IS NOT NULL AS "hasScreenshot"
       FROM phan_hoi f LEFT JOIN nguoi_dung u ON u.id = f.user_id
       WHERE ($1::text IS NULL OR f.category = $1) AND ($2::bigint IS NULL OR f.id < $2)
       ORDER BY f.id DESC LIMIT $3`,
      [category, before, listSize + 1],
    ),
  ]);
  const categoryCounts: Partial<Record<FeedbackCategory, number>> = {};
  for (const row of counts.rows) {
    if (isFeedbackCategory(row.category)) categoryCounts[row.category] = row.total;
  }
  return {
    categoryCounts,
    summary: counts.rows.find(row => row.category === null) ?? { total: 0, recent: 0, rated: 0, average: null },
    entries: entries.rows.slice(0, listSize),
    next: entries.rows.length > listSize ? entries.rows[listSize - 1].id : null,
  };
}

export async function listSupportConversations(pool: Pool, before: string | null) {
  const { rows } = await pool.query<{
    id: string; userId: string; name: string; email: string;
    role: SupportMessage['role']; preview: string; createdAt: Date; unread: number;
  }>(
    `SELECT last_message.id::text AS id, u.id AS "userId", u.display_name AS name, u.email,
            last_message.sender_role AS role, left(last_message.message, 140) AS preview,
            last_message.created_at AS "createdAt",
            (SELECT count(*)::int FROM tin_nhan_ho_tro m WHERE m.user_id = u.id
             AND m.sender_role = 'learner' AND m.read_at IS NULL) AS unread
     FROM (
       SELECT DISTINCT ON (user_id) id, user_id, sender_role, message, created_at
       FROM tin_nhan_ho_tro ORDER BY user_id, id DESC
     ) last_message
     JOIN nguoi_dung u ON u.id = last_message.user_id
     WHERE ($1::bigint IS NULL OR last_message.id < $1)
     ORDER BY last_message.id DESC LIMIT $2`,
    [before, listSize + 1],
  );
  return { entries: rows.slice(0, listSize), next: rows.length > listSize ? rows[listSize - 1].id : null };
}

export async function findSupportConversation(pool: Pool, userId: string) {
  const { rows } = await pool.query<{ name: string; email: string }>(
    `SELECT u.display_name AS name, u.email FROM nguoi_dung u
     WHERE u.id = $1 AND EXISTS (SELECT 1 FROM tin_nhan_ho_tro WHERE user_id = u.id)`,
    [userId],
  );
  return rows[0];
}
