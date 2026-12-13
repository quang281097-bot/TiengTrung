import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';

import { getPool } from '../../../../lib/db';
import { hashPassword, hashSessionToken, SESSION_COOKIE, sessionCookieOptions } from '../../../../lib/auth';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let body: {
    displayName?: unknown;
    email?: unknown;
    password?: unknown;
    confirmPassword?: unknown;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Thông tin đăng ký không hợp lệ.' }, { status: 400 });
  }

  const displayName = typeof body.displayName === 'string' ? body.displayName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';

  if (!displayName || !email || !password || !confirmPassword) {
    return NextResponse.json({ error: 'Vui lòng nhập đầy đủ thông tin.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Email không hợp lệ.' }, { status: 400 });
  }
  if (password.length < 6) {
    return NextResponse.json({ error: 'Mật khẩu phải có ít nhất 6 ký tự.' }, { status: 400 });
  }
  if (password !== confirmPassword) {
    return NextResponse.json({ error: 'Mật khẩu nhập lại không khớp.' }, { status: 400 });
  }

  const pool = getPool();
  if (!pool) {
    return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });
  }

  const client = await pool.connect();
  try {
    const passwordHash = await hashPassword(password);
    await client.query('BEGIN');

    const existing = await client.query(
      'SELECT id FROM nguoi_dung WHERE lower(email) = lower($1) LIMIT 1',
      [email],
    );
    if (existing.rows.length > 0) {
      await client.query('ROLLBACK');
      return NextResponse.json({ error: 'Email này đã được sử dụng.' }, { status: 409 });
    }

    const created = await client.query<{ id: string }>(
      `INSERT INTO nguoi_dung (email, password_hash, display_name, role)
       VALUES ($1, $2, $3, 'learner')
       RETURNING id`,
      [email, passwordHash, displayName],
    );
    const userId = created.rows[0].id;

    await client.query(
      'INSERT INTO cai_dat_nguoi_dung (user_id) VALUES ($1)',
      [userId],
    );

    await client.query(
      `INSERT INTO khoa_hoc_nguoi_dung (user_id, course_id, status)
       SELECT $1, c.id, 'current'
       FROM khoa_hoc c
       WHERE c.slug = 'hsk-1' AND c.is_published
       LIMIT 1
       ON CONFLICT (user_id, course_id) DO UPDATE SET status = 'current'`,
      [userId],
    );

    const token = randomBytes(32).toString('base64url');
    await client.query(
      `INSERT INTO phien_dang_nhap (user_id, token_hash, expires_at)
       VALUES ($1, $2, now() + interval '30 days')`,
      [userId, hashSessionToken(token)],
    );

    await client.query('COMMIT');

    const response = NextResponse.json({ role: 'learner' });
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return response;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    console.error('[auth/register] Không thể tạo tài khoản:', error);
    return NextResponse.json({ error: 'Không thể tạo tài khoản lúc này.' }, { status: 500 });
  } finally {
    client.release();
  }
}
