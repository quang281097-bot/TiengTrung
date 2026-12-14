import { NextResponse } from 'next/server';
import { getSessionUser } from './auth';

export function privateJson(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } });
}

export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) return privateJson({ error: 'Vui lòng đăng nhập lại.' }, 401);
  if (user.role !== 'admin') return privateJson({ error: 'Chức năng này dành cho quản trị viên.' }, 403);
  return user;
}

export function checkJsonMutation(request: Request) {
  const origin = request.headers.get('origin');
  const protocol = request.headers.get('x-forwarded-proto') ?? new URL(request.url).protocol.slice(0, -1);
  if (origin && origin !== `${protocol}://${request.headers.get('host')}`) {
    return privateJson({ error: 'Nguồn yêu cầu không hợp lệ.' }, 403);
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return privateJson({ error: 'Định dạng dữ liệu không hợp lệ.' }, 415);
  }
}
