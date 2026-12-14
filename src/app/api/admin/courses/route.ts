import { NextResponse } from 'next/server';
import { activeCourseLevels } from '../../../../data/homeData';
import { checkJsonMutation, privateJson, requireAdmin } from '../../../../lib/adminAccess';
import { listCourseLocks, updateCourseLock } from '../../../../lib/courseAccess';
import { getPool } from '../../../../lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Chưa kết nối được với dữ liệu khóa học.' }, 503);

  try {
    return privateJson({ courses: await listCourseLocks(pool) });
  } catch {
    return privateJson({ error: 'Không tải được trạng thái khóa học.' }, 503);
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;

  const body = await request.json().catch(() => null);
  if (typeof body?.locked !== 'boolean' || !activeCourseLevels.some(course => course.slug === body?.slug)) {
    return privateJson({ error: 'Khóa học hoặc trạng thái không hợp lệ.' }, 400);
  }
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Chưa kết nối được với dữ liệu khóa học.' }, 503);

  try {
    const course = await updateCourseLock(pool, body.slug, body.locked);
    if (!course) return privateJson({ error: 'Không tìm thấy khóa học.' }, 404);
    return privateJson({ course });
  } catch {
    return privateJson({ error: 'Không lưu được trạng thái. Vui lòng thử lại.' }, 503);
  }
}
