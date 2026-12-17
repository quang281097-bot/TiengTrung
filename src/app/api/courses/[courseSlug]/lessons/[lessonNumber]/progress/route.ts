import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import type { Pool, PoolClient } from 'pg';

import { getSessionUser } from '../../../../../../../lib/auth';
import { getPool } from '../../../../../../../lib/db';
import { lockedCourseResponse } from '../../../../../../../lib/courseAccess';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RouteContext = { params: { courseSlug: string; lessonNumber: string } };

function parseParams(params: RouteContext['params']) {
  const lessonNumber = Number(params.lessonNumber);
  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(params.courseSlug)
    || !Number.isInteger(lessonNumber)
    || lessonNumber < 1
  ) {
    return null;
  }
  return { courseSlug: params.courseSlug, lessonNumber };
}

async function findLesson(db: Pool | PoolClient, courseSlug: string, lessonNumber: number, forUpdate = false) {
  const result = await db.query<{ id: number; locked: boolean }>(
    `SELECT lesson.id, course.access_locked_at IS NOT NULL AS locked
     FROM khoa_hoc AS course
     JOIN bai_hoc AS lesson ON lesson.course_id = course.id
     WHERE course.slug = $1
       AND lesson.number = $2
       AND course.is_published
       AND lesson.is_published
       ${forUpdate ? 'FOR SHARE OF course' : ''}`,
    [courseSlug, lessonNumber],
  );
  return result.rows[0];
}

export async function GET(_request: Request, { params }: RouteContext) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Hãy đăng nhập để xem tiến độ.' }, { status: 401 });

  const parsed = parseParams(params);
  if (!parsed) return NextResponse.json({ error: 'Khóa học hoặc số bài không hợp lệ.' }, { status: 400 });

  const pool = getPool();
  if (!pool) return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });

  try {
    const lesson = await findLesson(pool, parsed.courseSlug, parsed.lessonNumber);
    if (!lesson) return NextResponse.json({ error: 'Không tìm thấy bài học.' }, { status: 404 });
    if (lesson.locked && user.role !== 'admin') return lockedCourseResponse();

    const result = await pool.query<{ completed: boolean; completedAt: Date | null }>(
      `SELECT progress.completed_at IS NOT NULL AS completed,
              progress.completed_at AS "completedAt"
       FROM tien_do_bai_hoc AS progress
       WHERE progress.user_id = $1 AND progress.lesson_id = $2`,
      [user.id, lesson.id],
    );
    return NextResponse.json({
      completed: result.rows[0]?.completed ?? false,
      completedAt: result.rows[0]?.completedAt ?? null,
    });
  } catch (error) {
    console.error('[api/courses/lesson-progress] Không thể tải tiến độ:', error);
    return NextResponse.json({ error: 'Không thể tải tiến độ bài học.' }, { status: 500 });
  }
}

export async function POST(_request: Request, { params }: RouteContext) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Hãy đăng nhập để lưu tiến độ.' }, { status: 401 });

  const parsed = parseParams(params);
  if (!parsed) return NextResponse.json({ error: 'Khóa học hoặc số bài không hợp lệ.' }, { status: 400 });

  const pool = getPool();
  if (!pool) return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const lesson = await findLesson(client, parsed.courseSlug, parsed.lessonNumber, true);
    if (!lesson || (lesson.locked && user.role !== 'admin')) {
      await client.query('ROLLBACK');
      return lesson ? lockedCourseResponse() : NextResponse.json({ error: 'Không tìm thấy bài học.' }, { status: 404 });
    }
    const lessonId = lesson.id;
    let completedAt: Date | undefined;
    let newlyCompleted = false;

    const updated = await client.query<{ completedAt: Date }>(
      `UPDATE tien_do_bai_hoc
       SET completed_at = now(), last_activity_at = now()
       WHERE user_id = $1 AND lesson_id = $2 AND completed_at IS NULL
       RETURNING completed_at AS "completedAt"`,
      [user.id, lessonId],
    );

    if (updated.rowCount) {
      completedAt = updated.rows[0].completedAt;
      newlyCompleted = true;
    } else {
      const inserted = await client.query<{ completedAt: Date }>(
        `INSERT INTO tien_do_bai_hoc (user_id, lesson_id, completed_at)
         VALUES ($1, $2, now())
         ON CONFLICT (user_id, lesson_id) DO NOTHING
         RETURNING completed_at AS "completedAt"`,
        [user.id, lessonId],
      );
      if (inserted.rowCount) {
        completedAt = inserted.rows[0].completedAt;
        newlyCompleted = true;
      } else {
        const existing = await client.query<{ completedAt: Date }>(
          `SELECT completed_at AS "completedAt"
           FROM tien_do_bai_hoc
           WHERE user_id = $1 AND lesson_id = $2`,
          [user.id, lessonId],
        );
        completedAt = existing.rows[0]?.completedAt;
      }
    }

    if (!completedAt) throw new Error('Không đọc lại được tiến độ bài học vừa lưu.');

    if (newlyCompleted) {
      await client.query(`SELECT record_activity($1, 'lesson', 0, 1)`, [user.id]);
    }

    await client.query('COMMIT');
    revalidatePath('/');
    revalidatePath('/dashboard');
    revalidatePath('/learn');
    revalidatePath('/lessons');
    revalidatePath('/profile');
    revalidatePath('/achievements');
    return NextResponse.json({ completed: true, completedAt });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('[api/courses/lesson-progress] Không thể lưu tiến độ:', error);
    return NextResponse.json({ error: 'Không thể lưu tiến độ bài học.' }, { status: 500 });
  } finally {
    client.release();
  }
}
