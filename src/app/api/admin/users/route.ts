import { NextResponse } from 'next/server';
import { checkJsonMutation, privateJson as json, requireAdmin } from '../../../../lib/adminAccess';
import { getPool } from '../../../../lib/db';
import { listUsers, setUserLock } from '../../../../lib/adminUsers';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;
  const pool = getPool();
  if (!pool) return json({ error: 'Dịch vụ tài khoản chưa sẵn sàng.' }, 503);
  try {
    return json(await listUsers(pool, new URL(request.url).searchParams));
  } catch {
    return json({ error: 'Không tải được danh sách người dùng.' }, 500);
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const body = await request.json().catch(() => null);
  if (typeof body?.id !== 'string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(body.id)
    || typeof body.locked !== 'boolean') {
    return json({ error: 'Tài khoản hoặc trạng thái không hợp lệ.' }, 400);
  }
  if (body.id.toLowerCase() === admin.id) {
    return json({ error: 'Bạn không thể khóa chính mình.' }, 403);
  }
  const pool = getPool();
  if (!pool) return json({ error: 'Dịch vụ tài khoản chưa sẵn sàng.' }, 503);
  try {
    const changed = await setUserLock(pool, body.id, body.locked);
    if (!changed) return json({ error: 'Không tìm thấy tài khoản học viên này.' }, 404);
    return json({ locked: body.locked });
  } catch {
    return json({ error: 'Không cập nhật được trạng thái. Vui lòng thử lại.' }, 500);
  }
}
