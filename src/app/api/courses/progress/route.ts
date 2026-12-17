import { NextResponse } from 'next/server';

import { activeCourseLevels } from '../../../../data/homeData';
import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Hãy đăng nhập để xem tiến độ.' }, { status: 401 });

  const pool = getPool();
  if (!pool) return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });

  try {
    const result = await pool.query<{ courseSlug: string; lessonNumber: number }>(
      `SELECT course.slug AS "courseSlug", lesson.number AS "lessonNumber"
       FROM tien_do_bai_hoc AS progress
       JOIN bai_hoc AS lesson ON lesson.id = progress.lesson_id
       JOIN khoa_hoc AS course ON course.id = lesson.course_id
       WHERE progress.user_id = $1
         AND progress.completed_at IS NOT NULL
         AND course.is_published AND lesson.is_published
         AND course.slug = ANY($2::text[])`,
      [user.id, activeCourseLevels.map(course => course.slug)],
    );
    return NextResponse.json({ completedLessons: result.rows }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) {
    console.error('[api/courses/progress] Không thể tải tiến độ khóa học:', error);
    return NextResponse.json({ error: 'Không thể tải tiến độ khóa học.' }, { status: 500 });
  }
}
