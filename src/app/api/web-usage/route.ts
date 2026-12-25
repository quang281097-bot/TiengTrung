import { checkJsonMutation, privateJson } from '../../../lib/adminAccess';
import { getSessionUser } from '../../../lib/auth';
import { getPool } from '../../../lib/db';
import { recordWebUsage } from '../../../lib/webUsage';

export async function POST(request: Request) {
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const user = await getSessionUser();
  if (!user) return privateJson({ error: 'Vui lòng đăng nhập lại.' }, 401);
  if (request.headers.get('x-session-id') !== user.sessionId) {
    return privateJson({ error: 'Phiên đăng nhập đã thay đổi.' }, 403);
  }
  const body = await request.json().catch(() => null);
  if (!Number.isInteger(body?.seconds) || body.seconds < 1 || body.seconds > 40) {
    return privateJson({ error: 'Thời lượng không hợp lệ.' }, 400);
  }
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Dịch vụ tài khoản chưa sẵn sàng.' }, 503);
  try {
    await recordWebUsage(pool, user.id, body.seconds);
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error('[web-usage]', error);
    return privateJson({ error: 'Không lưu được thời gian sử dụng web.' }, 500);
  }
}
