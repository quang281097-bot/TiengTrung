import { NextResponse } from 'next/server';
import { listCourseLocks } from '../../../../lib/courseAccess';
import { getPool } from '../../../../lib/db';

export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'no-store' };

export async function GET() {
  const pool = getPool();
  if (pool) {
    try {
      const courses = await listCourseLocks(pool);
      const lockedSlugs = courses.filter(course => course.lockedAt).map(course => course.slug);
      return NextResponse.json({ lockedSlugs }, { headers });
    } catch {
      // Giao diện giữ nguyên trạng thái đã xác nhận gần nhất.
    }
  }
  return NextResponse.json({ error: 'Chưa kiểm tra được trạng thái khóa học.' }, { status: 503, headers });
}
