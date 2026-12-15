import { NextResponse } from 'next/server';
import { checkJsonMutation, privateJson, requireAdmin } from '../../../../lib/adminAccess';
import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';
import { parsePassage } from '../../../../lib/listeningPassages';
import { addPassage, listPassages } from '../../../../lib/listeningPassagesDb';

export const dynamic = 'force-dynamic';

export async function GET() {
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Chưa kết nối được kho đoạn văn.' }, 503);
  const admin = (await getSessionUser())?.role === 'admin';
  try {
    return privateJson({ admin, passages: await listPassages(pool, admin) });
  } catch {
    return privateJson({ error: 'Không tải được danh sách đoạn văn.' }, 503);
  }
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const parsed = parsePassage(await request.json().catch(() => null));
  if (!parsed.data) return privateJson({ error: parsed.error }, 400);
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Chưa kết nối được kho đoạn văn.' }, 503);
  try {
    return privateJson({ passage: await addPassage(pool, parsed.data) }, 201);
  } catch {
    return privateJson({ error: 'Không lưu được đoạn văn. Vui lòng thử lại.' }, 503);
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const body = await request.json().catch(() => null);
  if (!Number.isSafeInteger(body?.id) || body.id < 1 || body.id > 2147483647 || typeof body.published !== 'boolean') {
    return privateJson({ error: 'Đoạn văn hoặc trạng thái không hợp lệ.' }, 400);
  }
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Chưa kết nối được kho đoạn văn.' }, 503);
  try {
    const result = await pool.query(
      'UPDATE bo_bai_luyen_noi SET is_published = $2 WHERE id = $1 RETURNING id, is_published AS published',
      [body.id, body.published],
    );
    if (!result.rowCount) return privateJson({ error: 'Không tìm thấy đoạn văn.' }, 404);
    return privateJson(result.rows[0]);
  } catch {
    return privateJson({ error: 'Không cập nhật được trạng thái đoạn văn.' }, 503);
  }
}
