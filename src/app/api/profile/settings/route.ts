import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';

export const runtime = 'nodejs';

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập để xem cài đặt.' }, { status: 401 });
  }

  const pool = getPool();
  if (!pool) {
    return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });
  }

  try {
    const result = await pool.query<{ home_effects_enabled: boolean }>(
      'SELECT home_effects_enabled FROM cai_dat_nguoi_dung WHERE user_id = $1',
      [user.id],
    );
    return NextResponse.json({ homeEffectsEnabled: result.rows[0]?.home_effects_enabled ?? true });
  } catch (error) {
    console.error('[profile/settings] Không thể đọc cài đặt:', error);
    return NextResponse.json({ error: 'Không thể tải cài đặt lúc này.' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Vui lòng đăng nhập để lưu cài đặt.' }, { status: 401 });
  }

  const pool = getPool();
  if (!pool) {
    return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Dữ liệu cài đặt không hợp lệ.' }, { status: 400 });
  }

  if (
    !body
    || typeof body !== 'object'
    || !('homeEffectsEnabled' in body)
    || typeof body.homeEffectsEnabled !== 'boolean'
  ) {
    return NextResponse.json({ error: 'Giá trị hiệu ứng trang chủ không hợp lệ.' }, { status: 400 });
  }

  try {
    const result = await pool.query<{ home_effects_enabled: boolean }>(
      `INSERT INTO cai_dat_nguoi_dung (user_id, home_effects_enabled)
       VALUES ($1, $2)
       ON CONFLICT (user_id) DO UPDATE
         SET home_effects_enabled = EXCLUDED.home_effects_enabled,
             updated_at = now()
       RETURNING home_effects_enabled`,
      [user.id, body.homeEffectsEnabled],
    );

    revalidatePath('/');
    revalidatePath('/dashboard');
    return NextResponse.json({ homeEffectsEnabled: result.rows[0].home_effects_enabled });
  } catch (error) {
    console.error('[profile/settings] Không thể lưu cài đặt:', error);
    return NextResponse.json({ error: 'Không thể lưu cài đặt lúc này.' }, { status: 500 });
  }
}
