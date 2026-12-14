import { NextResponse } from 'next/server';

import { getSessionUser } from '../../../../../../../../lib/auth';
import { lockedCourseResponse } from '../../../../../../../../lib/courseAccess';
import { getPool } from '../../../../../../../../lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RouteContext = { params: { courseSlug: string; lessonNumber: string } };
type Answer = { id: string; selectedIndex: number };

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

function parseAnswers(body: unknown): Answer[] | null {
  if (!body || typeof body !== 'object' || !Array.isArray((body as Record<string, unknown>).answers)) {
    return null;
  }
  const rawAnswers = (body as { answers: unknown[] }).answers;
  if (rawAnswers.length < 1 || rawAnswers.length > 50) return null;

  const answers: Answer[] = [];
  for (const rawAnswer of rawAnswers) {
    if (!rawAnswer || typeof rawAnswer !== 'object') return null;
    const answer = rawAnswer as Record<string, unknown>;
    const id = typeof answer.id === 'string' ? answer.id : String(answer.id ?? '');
    const numericId = Number(id);
    const selectedIndex = answer.selectedIndex;
    if (
      !/^\d+$/.test(id)
      || !Number.isSafeInteger(numericId)
      || numericId < 1
      || numericId > 2_147_483_647
      || typeof selectedIndex !== 'number'
      || !Number.isInteger(selectedIndex)
      || selectedIndex < 0
      || selectedIndex > 5
    ) {
      return null;
    }
    answers.push({ id, selectedIndex });
  }
  if (new Set(answers.map((answer) => answer.id)).size !== answers.length) return null;
  return answers;
}

export async function POST(request: Request, { params }: RouteContext) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Hãy đăng nhập để nộp bài.' }, { status: 401 });

  const parsedParams = parseParams(params);
  if (!parsedParams) return NextResponse.json({ error: 'Khóa học hoặc số bài không hợp lệ.' }, { status: 400 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Dữ liệu câu trả lời không hợp lệ.' }, { status: 400 });
  }
  const answers = parseAnswers(body);
  if (!answers) return NextResponse.json({ error: 'Danh sách câu trả lời không hợp lệ.' }, { status: 400 });

  const pool = getPool();
  if (!pool) return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });

  try {
    const quizResult = await pool.query<{ id: number; locked: boolean }>(
      `SELECT quiz.id, course.access_locked_at IS NOT NULL AS locked
       FROM bai_kiem_tra AS quiz
       JOIN bai_hoc AS lesson ON lesson.id = quiz.lesson_id
       JOIN khoa_hoc AS course ON course.id = lesson.course_id
       WHERE course.slug = $1
         AND lesson.number = $2
         AND course.is_published
         AND lesson.is_published
         AND quiz.kind = 'lesson'`,
      [parsedParams.courseSlug, parsedParams.lessonNumber],
    );
    const quiz = quizResult.rows[0];
    if (!quiz) return NextResponse.json({ error: 'Không tìm thấy bài kiểm tra.' }, { status: 404 });
    const isAdmin = user.role === 'admin';
    if (quiz.locked && !isAdmin) return lockedCourseResponse();
    const quizId = quiz.id;

    const questions = await pool.query<{
      id: number;
      prompt: string;
      options: string[];
      correctIndex: number;
    }>(
      `SELECT id, prompt, options, correct_index AS "correctIndex"
       FROM cau_hoi_kiem_tra
      WHERE quiz_id = $1 AND is_published AND kind = 'single_choice'
       ORDER BY position, id`,
      [quizId],
    );
    if (questions.rowCount !== answers.length || questions.rowCount === 0) {
      return NextResponse.json({ error: 'Danh sách câu trả lời chưa khớp với bài kiểm tra.' }, { status: 400 });
    }

    const answerById = new Map(answers.map((answer) => [answer.id, answer.selectedIndex]));
    const checked = questions.rows.map((question) => {
      const selectedIndex = answerById.get(String(question.id));
      if (selectedIndex === undefined || selectedIndex >= question.options.length) {
        return null;
      }
      return {
        id: String(question.id),
        promptVi: question.prompt,
        selectedIndex,
        correct: selectedIndex === question.correctIndex,
        correctOptionIndex: question.correctIndex,
        correctOptionZh: question.options[question.correctIndex],
      };
    });
    if (checked.some((answer) => answer === null)) {
      return NextResponse.json({ error: 'Danh sách câu trả lời không khớp với bài kiểm tra.' }, { status: 400 });
    }

    const results = checked.filter((answer) => answer !== null);
    const correctCount = results.filter((answer) => answer.correct).length;
    const attempt = await pool.query<{ id: string; finishedAt: Date }>(
      `INSERT INTO lan_lam_bai_kiem_tra (
         user_id, quiz_id, correct_count, total_count, answers
       )
       SELECT $1, quiz.id, $3, $4, $5::jsonb
       FROM bai_kiem_tra AS quiz
       JOIN bai_hoc AS lesson ON lesson.id = quiz.lesson_id
       JOIN khoa_hoc AS course ON course.id = lesson.course_id
       WHERE quiz.id = $2 AND ($6::boolean OR course.access_locked_at IS NULL)
       FOR SHARE OF course
       RETURNING id::text AS id, finished_at AS "finishedAt"`,
      [
        user.id,
        quizId,
        correctCount,
        results.length,
        JSON.stringify(Object.fromEntries(answers.map((answer) => [answer.id, answer.selectedIndex]))),
        isAdmin,
      ],
    );
    if (!attempt.rowCount) return lockedCourseResponse();

    return NextResponse.json({
      results,
      correctCount,
      total: results.length,
      attemptId: attempt.rows[0].id,
      finishedAt: attempt.rows[0].finishedAt,
    });
  } catch (error) {
    console.error('[api/courses/lesson-exercises] Không thể chấm và lưu bài:', error);
    return NextResponse.json({ error: 'Không thể chấm bài tập.' }, { status: 500 });
  }
}
