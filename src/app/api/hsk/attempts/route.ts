import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type StoredHskAttempt = {
  id: string;
  examId: string;
  examCode: string;
  examTitle: string;
  mode: string;
  activeSections: string[];
  submittedAt: number;
  elapsedSec: number;
  totalScore: number;
  maxScore: number;
  passed: boolean;
  answers: Record<number, string>;
  flagged: number[];
  highlights: unknown[];
  selfMarked?: number[];
};

let ensureTablePromise: Promise<void> | null = null;

async function ensureHskHistoryTable() {
  const pool = getPool();
  if (!pool) return;
  if (!ensureTablePromise) {
    ensureTablePromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS lich_su_thi_hsk (
          id            text PRIMARY KEY,
          user_id       uuid NOT NULL REFERENCES nguoi_dung (id) ON DELETE CASCADE,
          exam_id       text NOT NULL,
          exam_code     text NOT NULL,
          exam_title    text NOT NULL,
          mode          text NOT NULL,
          submitted_at  bigint NOT NULL,
          elapsed_sec   integer NOT NULL DEFAULT 0,
          total_score   integer NOT NULL DEFAULT 0,
          max_score     integer NOT NULL DEFAULT 300,
          passed        boolean NOT NULL DEFAULT false,
          payload       jsonb NOT NULL,
          created_at    timestamptz NOT NULL DEFAULT now()
        );
        CREATE INDEX IF NOT EXISTS lich_su_thi_hsk_user_idx
          ON lich_su_thi_hsk (user_id, submitted_at DESC);
      `);
    })().catch((err) => {
      ensureTablePromise = null;
      throw err;
    });
  }
  await ensureTablePromise;
}

function sanitizeAttempt(raw: unknown): StoredHskAttempt | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const id = typeof obj.id === 'string' ? obj.id.trim() : '';
  const examId = typeof obj.examId === 'string' ? obj.examId.trim() : '';
  const examCode = typeof obj.examCode === 'string' ? obj.examCode.trim() : '';
  const examTitle = typeof obj.examTitle === 'string' ? obj.examTitle.trim() : '';
  const mode = typeof obj.mode === 'string' ? obj.mode.trim() : 'full';
  const submittedAt = Number(obj.submittedAt);

  if (!id || id.length > 120 || !examId || !examCode || !Number.isFinite(submittedAt)) {
    return null;
  }

  return {
    id,
    examId,
    examCode,
    examTitle: examTitle || examCode,
    mode,
    activeSections: Array.isArray(obj.activeSections)
      ? obj.activeSections.filter((s): s is string => typeof s === 'string')
      : ['listening', 'reading', 'writing'],
    submittedAt: Math.round(submittedAt),
    elapsedSec: Math.max(0, Math.round(Number(obj.elapsedSec) || 0)),
    totalScore: Math.max(0, Math.round(Number(obj.totalScore) || 0)),
    maxScore: Math.max(1, Math.round(Number(obj.maxScore) || 300)),
    passed: Boolean(obj.passed),
    answers:
      obj.answers && typeof obj.answers === 'object' && !Array.isArray(obj.answers)
        ? (obj.answers as Record<number, string>)
        : {},
    flagged: Array.isArray(obj.flagged)
      ? obj.flagged.map(Number).filter((n) => Number.isFinite(n))
      : [],
    highlights: Array.isArray(obj.highlights) ? obj.highlights.slice(0, 200) : [],
    selfMarked: Array.isArray(obj.selfMarked)
      ? [65, 66, 67, 68, 69, 70, 96, 97, 98, 99, 100].filter(n => (obj.selfMarked as unknown[]).includes(n))
      : undefined,
  };
}

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ authenticated: false, attempts: [] });
  }

  const pool = getPool();
  if (!pool) {
    return NextResponse.json({ authenticated: true, userId: user.id, attempts: [] });
  }

  try {
    await ensureHskHistoryTable();
    const res = await pool.query<{ payload: StoredHskAttempt }>(
      `SELECT payload
       FROM lich_su_thi_hsk
       WHERE user_id = $1
       ORDER BY submitted_at DESC
       LIMIT 150`,
      [user.id],
    );
    return NextResponse.json({
      authenticated: true,
      userId: user.id,
      attempts: res.rows.map((r) => r.payload),
    });
  } catch (error) {
    console.error('[api/hsk/attempts] GET error:', error);
    return NextResponse.json(
      { authenticated: true, userId: user.id, attempts: [], error: 'Không thể tải lịch sử thi.' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Hãy đăng nhập để đồng bộ lịch sử làm đề.' }, { status: 401 });
  }

  const pool = getPool();
  if (!pool) {
    return NextResponse.json({ ok: false, error: 'Database chưa được cấu hình.' }, { status: 503 });
  }

  try {
    const body = (await request.json()) as {
      attempt?: unknown;
      attempts?: unknown[];
      isSyncBatch?: boolean;
    };

    const rawList = Array.isArray(body.attempts)
      ? body.attempts.slice(0, 30)
      : body.attempt
        ? [body.attempt]
        : [];
    const attempts = rawList
      .map(sanitizeAttempt)
      .filter((item): item is StoredHskAttempt => item !== null);

    if (attempts.length === 0) {
      return NextResponse.json({ ok: false, error: 'Dữ liệu bài thi không hợp lệ.' }, { status: 400 });
    }

    await ensureHskHistoryTable();

    let insertedCount = 0;
    for (const item of attempts) {
      const res = await pool.query(
        `INSERT INTO lich_su_thi_hsk
           (id, user_id, exam_id, exam_code, exam_title, mode, submitted_at, elapsed_sec, total_score, max_score, passed, payload)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb)
         ON CONFLICT (id) DO NOTHING`,
        [
          item.id,
          user.id,
          item.examId,
          item.examCode,
          item.examTitle,
          item.mode,
          item.submittedAt,
          item.elapsedSec,
          item.totalScore,
          item.maxScore,
          item.passed,
          JSON.stringify(item),
        ],
      );
      if (res.rowCount && res.rowCount > 0) insertedCount += 1;
    }

    // Ghi nhận hoạt động 'exam' để cập nhật Streak & thống kê ngày (chỉ khi nộp bài mới, không tính khi đồng bộ lại lịch sử cũ)
    if (!body.isSyncBatch && insertedCount > 0) {
      const latest = attempts[0];
      const answeredCount = Object.values(latest.answers).filter((v) => String(v || '').trim().length > 0).length;
      try {
        await pool.query(`SELECT record_activity($1, 'exam', $2, $3)`, [
          user.id,
          Math.max(60, Math.min(latest.elapsedSec, 115 * 60)),
          Math.max(1, answeredCount),
        ]);
        revalidatePath('/');
        revalidatePath('/dashboard');
        revalidatePath('/profile');
        revalidatePath('/achievements');
      } catch (activityErr) {
        console.warn('[api/hsk/attempts] record_activity warning:', activityErr);
      }
    }

    return NextResponse.json({ ok: true, saved: insertedCount });
  } catch (error) {
    console.error('[api/hsk/attempts] POST error:', error);
    return NextResponse.json({ ok: false, error: 'Không thể lưu lịch sử làm đề.' }, { status: 500 });
  }
}
