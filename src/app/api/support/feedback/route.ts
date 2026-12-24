import { createHash } from 'node:crypto';
import { feedbackCategories, feedbackPage, isFeedbackCategory } from '../../../../data/support';
import { checkJsonMutation, privateJson, requireAdmin } from '../../../../lib/adminAccess';
import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';
import { addFeedback, parseScreenshot, parseSupportMessage, supportCursor } from '../../../../lib/support';
import { notifySupport } from '../../../../lib/supportTelegram';

export const dynamic = 'force-dynamic';

function guestKey(request: Request) {
  // Only trust a proxy-set client IP on Vercel. Local visitors share the guest quota.
  const address = process.env.VERCEL ? request.headers.get('x-real-ip') : null;
  return createHash('sha256').update(`${new Date().toISOString().slice(0, 10)}:${address || 'local'}`).digest('hex');
}

export async function POST(request: Request) {
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const user = await getSessionUser();
  if (Number(request.headers.get('content-length')) > 720000) {
    return privateJson({ error: 'Ảnh đính kèm quá lớn.' }, 413);
  }
  const body = await request.json().catch(() => null);
  if (!user && body?.guest !== true) return privateJson({ error: 'Phiên đã hết hạn. Vui lòng tải lại trang.' }, 401);
  const input = parseSupportMessage(body);
  const category = body?.category;
  if (!input || !isFeedbackCategory(category)) {
    return privateJson({ error: 'Vui lòng chọn nhóm và nhập nội dung góp ý hợp lệ.' }, 400);
  }
  const screenshot = parseScreenshot(body.screenshot);
  if (body.screenshot != null && !screenshot) {
    return privateJson({ error: 'Ảnh không hợp lệ hoặc vượt quá 512 KB.' }, 400);
  }
  const rating = body.rating ?? null;
  if (rating !== null && (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
    return privateJson({ error: 'Điểm đánh giá phải từ 1 đến 5.' }, 400);
  }
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Dịch vụ góp ý chưa sẵn sàng.' }, 503);
  try {
    const result = await addFeedback(pool, user?.id ?? null, {
      ...input, category, rating, page: feedbackPage(body.page), screenshot,
      guestKey: user ? null : guestKey(request),
    });
    if (result === 'limited') return privateJson({ error: 'Bạn đã gửi nhiều góp ý. Vui lòng thử lại sau 10 phút.' }, 429);
    if (result === 'saved') {
      await notifySupport(pool, `📝 DoDo · ${feedbackCategories[category]} · ${user?.displayName.slice(0, 80) ?? 'Khách'}\n\n${input.message}\n\nXem trong Quản lý hỗ trợ.`);
    }
    return privateJson({ ok: true });
  } catch (error) {
    console.error('[support] Không lưu được góp ý:', error);
    return privateJson({ error: 'Chưa gửi được góp ý. Vui lòng thử lại.' }, 500);
  }
}

export async function PATCH(request: Request) {
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const admin = await requireAdmin();
  if (admin instanceof Response) return admin;
  const body = await request.json().catch(() => null);
  const id = typeof body?.id === 'string' && supportCursor(body.id);
  if (!id || typeof body.resolved !== 'boolean') return privateJson({ ok: false }, 400);
  const pool = getPool();
  if (!pool) return privateJson({ ok: false }, 503);
  const result = await pool.query(
    `UPDATE phan_hoi SET resolved_at = CASE WHEN $2 THEN now() ELSE NULL END
     WHERE id = $1 RETURNING pg_notify('dodo_support', 'feedback')`, [id, body.resolved],
  );
  return privateJson({ ok: !!result.rowCount }, result.rowCount ? 200 : 404);
}

export async function GET(request: Request) {
  const admin = await requireAdmin();
  if (admin instanceof Response) return admin;
  const id = supportCursor(new URL(request.url).searchParams.get('image'));
  if (!id) return privateJson({ ok: false }, 400);
  const pool = getPool();
  if (!pool) return privateJson({ ok: false }, 503);
  const { rows } = await pool.query('SELECT screenshot FROM phan_hoi WHERE id = $1', [id]);
  if (!rows[0]?.screenshot) return privateJson({ ok: false }, 404);
  return new Response(rows[0].screenshot, { headers: {
    'Content-Type': 'image/jpeg', 'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; sandbox",
  } });
}
