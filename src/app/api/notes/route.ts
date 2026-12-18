import { checkJsonMutation, privateJson } from '../../../lib/adminAccess';
import { getSessionUser } from '../../../lib/auth';
import { getPool } from '../../../lib/db';

export const dynamic = 'force-dynamic';

const noteFields = 'id, content, updated_at AS "updatedAt"';
const noteId = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

async function handleNotes(request: Request) {
  const { method } = request;
  if (method !== 'GET') {
    const invalid = checkJsonMutation(request);
    if (invalid) return invalid;
  }

  const user = await getSessionUser();
  if (!user) return privateJson({ error: 'Vui lòng đăng nhập lại để mở sổ ghi chú.' }, 401);
  // Một tab cũ có thể vẫn đang soạn ghi chú khi tab khác đã đổi tài khoản.
  const { sessionId, id: userId } = user;
  if (request.headers.get('x-session-id') !== sessionId) {
    return privateJson({ error: 'Phiên đăng nhập đã thay đổi. Hãy tải lại trang.' }, 403);
  }
  const db = getPool();
  if (!db) return privateJson({ error: 'Sổ ghi chú chưa sẵn sàng.' }, 503);

  try {
    if (method === 'GET') {
      if (new URL(request.url).searchParams.has('count')) {
        const { rows } = await db.query(
          'SELECT count(*)::int AS count FROM ghi_chu_tai_khoan WHERE user_id = $1', [userId],
        );
        return privateJson(rows[0]);
      }
      const { rows } = await db.query(
        `SELECT ${noteFields} FROM ghi_chu_tai_khoan WHERE user_id = $1 ORDER BY updated_at DESC`, [userId],
      );
      return privateJson({ notes: rows });
    }

    const body = await request.json().catch(() => null);
    const id = body?.id;
    if (method !== 'POST' && (typeof id !== 'string' || !noteId.test(id))) {
      return privateJson({ error: 'Ghi chú không hợp lệ.' }, 400);
    }

    const content = typeof body?.content === 'string' ? body.content.trim() : '';
    if (method !== 'DELETE' && (!content || content.length > 2000 || content.includes('\0'))) {
      return privateJson({ error: 'Hãy nhập từ 1 đến 2.000 ký tự.' }, 400);
    }

    if (method === 'POST') {
      const { rows } = await db.query(
        `INSERT INTO ghi_chu_tai_khoan (user_id, content) VALUES ($1, $2) RETURNING ${noteFields}`,
        [userId, content],
      );
      return privateJson({ note: rows[0] }, 201);
    }
    const result = method === 'DELETE'
      ? await db.query('DELETE FROM ghi_chu_tai_khoan WHERE user_id = $1 AND id = $2', [userId, id])
      : await db.query(
        `UPDATE ghi_chu_tai_khoan SET content = $3, updated_at = now()
         WHERE user_id = $1 AND id = $2 RETURNING ${noteFields}`,
        [userId, id, content],
      );
    if (!result.rowCount) return privateJson({ error: 'Ghi chú này không còn trong sổ.' }, 404);
    return privateJson(method === 'DELETE' ? { ok: true } : { note: result.rows[0] });
  } catch (error) {
    console.error('[notes]', error instanceof Error ? error.name : 'database');
    return privateJson({ error: 'Không thể truy cập sổ ghi chú. Vui lòng thử lại.' }, 500);
  }
}

export { handleNotes as GET, handleNotes as POST, handleNotes as PATCH, handleNotes as DELETE };
