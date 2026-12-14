import { NextResponse } from 'next/server';

import { getSessionUser } from '../../../../../../../lib/auth';
import { lockedCourseResponse } from '../../../../../../../lib/courseAccess';
import { getPool } from '../../../../../../../lib/db';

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

function parseExercise(body: unknown) {
  if (!body || typeof body !== 'object') return { error: 'Dữ liệu bài tập không hợp lệ.' } as const;
  const value = body as Record<string, unknown>;
  const prompt = typeof value.promptVi === 'string' ? value.promptVi.trim() : '';
  if (prompt.length < 1 || prompt.length > 500) {
    return { error: 'Câu tiếng Việt phải có từ 1 đến 500 ký tự.' } as const;
  }
  if (!Array.isArray(value.optionsZh) || value.optionsZh.length < 2 || value.optionsZh.length > 6) {
    return { error: 'Bài tập cần từ 2 đến 6 lựa chọn tiếng Trung.' } as const;
  }
  const options = value.optionsZh.map((option) => (typeof option === 'string' ? option.trim() : ''));
  if (options.some((option) => !option || option.length > 100)) {
    return { error: 'Mỗi đáp án tiếng Trung phải có từ 1 đến 100 ký tự.' } as const;
  }
  if (new Set(options).size !== options.length) {
    return { error: 'Các lựa chọn không được trùng nhau.' } as const;
  }
  const correctIndex = value.correctOptionIndex;
  if (
    typeof correctIndex !== 'number'
    || !Number.isInteger(correctIndex)
    || correctIndex < 0
    || correctIndex >= options.length
  ) {
    return { error: 'Hãy chọn đáp án đúng.' } as const;
  }
  return {
    prompt,
    options,
    correctIndex,
    isPublished: value.isPublished === true,
  } as const;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const parsed = parseParams(params);
  if (!parsed) return NextResponse.json({ error: 'Khóa học hoặc số bài không hợp lệ.' }, { status: 400 });

  const pool = getPool();
  if (!pool) return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });

  const user = await getSessionUser();
  const isAdmin = user?.role === 'admin';
  try {
    const lessonResult = await pool.query<{ id: number; locked: boolean }>(
      `SELECT lesson.id, course.access_locked_at IS NOT NULL AS locked
       FROM khoa_hoc AS course
       JOIN bai_hoc AS lesson ON lesson.course_id = course.id
       WHERE course.slug = $1
         AND lesson.number = $2
         AND ($3::boolean OR (course.is_published AND lesson.is_published))`,
      [parsed.courseSlug, parsed.lessonNumber, isAdmin],
    );
    const lesson = lessonResult.rows[0];
    if (!lesson) return NextResponse.json({ error: 'Không tìm thấy bài học.' }, { status: 404 });
    if (lesson.locked && !isAdmin) return lockedCourseResponse();

    const result = await pool.query<{
      id: string;
      promptVi: string;
      optionsZh: string[];
      correctOptionIndex: number | null;
      isPublished: boolean;
    }>(
      `SELECT question.id::text AS id,
              question.prompt AS "promptVi",
              question.options AS "optionsZh",
              CASE WHEN $2::boolean THEN question.correct_index ELSE NULL END AS "correctOptionIndex",
              question.is_published AS "isPublished"
       FROM bai_kiem_tra AS quiz
       JOIN cau_hoi_kiem_tra AS question ON question.quiz_id = quiz.id
       WHERE quiz.lesson_id = $1
         AND quiz.kind = 'lesson'
         AND question.kind = 'single_choice'
         AND ($2::boolean OR question.is_published)
       ORDER BY question.position, question.id`,
      [lesson.id, isAdmin],
    );
    return NextResponse.json({ exercises: result.rows });
  } catch (error) {
    console.error('[api/courses/lesson-exercises] Không thể tải bài tập:', error);
    return NextResponse.json({ error: 'Không thể tải bài tập.' }, { status: 500 });
  }
}

export async function POST(request: Request, { params }: RouteContext) {
  const user = await getSessionUser();
  if (user?.role !== 'admin') {
    return NextResponse.json({ error: 'Chỉ quản trị viên mới được đăng bài tập.' }, { status: 403 });
  }

  const parsedParams = parseParams(params);
  if (!parsedParams) return NextResponse.json({ error: 'Khóa học hoặc số bài không hợp lệ.' }, { status: 400 });

  const pool = getPool();
  if (!pool) return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Dữ liệu bài tập không hợp lệ.' }, { status: 400 });
  }
  const exercise = parseExercise(body);
  if ('error' in exercise) return NextResponse.json({ error: exercise.error }, { status: 400 });

  const client = await pool.connect();
  try {
    const lessonResult = await client.query<{ id: number }>(
      `SELECT lesson.id
       FROM khoa_hoc AS course
       JOIN bai_hoc AS lesson ON lesson.course_id = course.id
       WHERE course.slug = $1 AND lesson.number = $2`,
      [parsedParams.courseSlug, parsedParams.lessonNumber],
    );
    const lessonId = lessonResult.rows[0]?.id;
    if (!lessonId) return NextResponse.json({ error: 'Không tìm thấy bài học.' }, { status: 404 });

    await client.query('BEGIN');
    await client.query(
      `INSERT INTO bai_kiem_tra (kind, lesson_id, title)
       VALUES ('lesson', $1, $2)
       ON CONFLICT (lesson_id) DO NOTHING`,
      [lessonId, `Bài tập bổ sung · Bài ${parsedParams.lessonNumber}`],
    );
    const quizResult = await client.query<{ id: number }>(
      `SELECT id
       FROM bai_kiem_tra
       WHERE lesson_id = $1 AND kind = 'lesson'
       FOR UPDATE`,
      [lessonId],
    );
    const quizId = quizResult.rows[0]?.id;
    if (!quizId) throw new Error('Không thể tạo bài kiểm tra cho bài học.');

    const positionResult = await client.query<{ position: number }>(
      `SELECT COALESCE(max(position), 0) + 1 AS position
       FROM cau_hoi_kiem_tra
       WHERE quiz_id = $1`,
      [quizId],
    );
    const questionResult = await client.query<{ id: number }>(
      `INSERT INTO cau_hoi_kiem_tra (
         quiz_id, position, kind, prompt, options, correct_index,
         is_published, created_by
       )
       VALUES ($1, $2, 'single_choice', $3, $4::text[], $5, $6, $7)
       RETURNING id`,
      [
        quizId,
        positionResult.rows[0].position,
        exercise.prompt,
        exercise.options,
        exercise.correctIndex,
        exercise.isPublished,
        user.id,
      ],
    );
    await client.query('COMMIT');
    return NextResponse.json({ id: String(questionResult.rows[0].id) }, { status: 201 });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('[api/courses/lesson-exercises] Không thể lưu bài tập:', error);
    return NextResponse.json({ error: 'Không thể lưu bài tập.' }, { status: 500 });
  } finally {
    client.release();
  }
}
