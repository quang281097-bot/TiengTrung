import { privateJson, checkJsonMutation, requireAdmin } from '../../../../lib/adminAccess';
import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getSessionUser();
  if (!user) return privateJson({ error: 'Hãy đăng nhập lại.' }, 401);
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Hỗ trợ tạm thời gián đoạn.' }, 503);
  const { rows } = await pool.query(
    `SELECT
      (SELECT count(*)::int FROM tin_nhan_ho_tro
       WHERE user_id = $1 AND sender_role = 'admin' AND read_at IS NULL) AS unread,
      CASE WHEN $2 THEN (SELECT count(*)::int FROM tin_nhan_ho_tro
       WHERE sender_role = 'learner' AND read_at IS NULL) ELSE 0 END AS inbox,
      CASE WHEN $2 THEN (SELECT count(*)::int FROM phan_hoi WHERE resolved_at IS NULL) ELSE 0 END AS pending,
      EXISTS (SELECT 1 FROM phien_dang_nhap s JOIN nguoi_dung u ON u.id = s.user_id
              WHERE u.role = 'admin' AND u.locked_at IS NULL AND s.expires_at > now()
                AND s.support_seen_at > now() - interval '90 seconds') AS online`,
    [user.id, user.role === 'admin'],
  );
  return privateJson(rows[0]);
}

export async function POST(request: Request) {
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const admin = await requireAdmin();
  if (admin instanceof Response) return admin;
  const pool = getPool();
  if (!pool) return privateJson({ ok: false }, 503);
  await pool.query('UPDATE phien_dang_nhap SET support_seen_at = now() WHERE id = $1', [admin.sessionId]);
  return privateJson({ ok: true });
}
