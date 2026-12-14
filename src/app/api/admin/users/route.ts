import { NextResponse } from 'next/server';
import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';
import { listUsers, setUserLock } from '../../../../lib/adminUsers';

export const dynamic = 'force-dynamic';

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } });
}

async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) return json({ error: 'Vui lòng đăng nhập lại.' }, 401);
  if (user.role !== 'admin') return json({ error: 'Bạn không có quyền quản lý người dùng.' }, 403);
  return user;
}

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
  const origin = request.headers.get('origin');
  const protocol = request.headers.get('x-forwarded-proto') ?? new URL(request.url).protocol.slice(0, -1);
  if (origin && origin !== `${protocol}://${request.headers.get('host')}`) {
    return json({ error: 'Nguồn yêu cầu không hợp lệ.' }, 403);
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return json({ error: 'Định dạng dữ liệu không hợp lệ.' }, 415);
  }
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
