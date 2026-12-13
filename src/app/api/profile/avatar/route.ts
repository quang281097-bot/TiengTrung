import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';

export const runtime = 'nodejs';

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function hasValidSignature(bytes: Buffer, mimeType: string) {
  if (mimeType === 'image/jpeg') {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
  return mimeType === 'image/webp'
    && bytes.toString('ascii', 0, 4) === 'RIFF'
    && bytes.toString('ascii', 8, 12) === 'WEBP';
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Vui lòng đăng nhập để cập nhật ảnh đại diện.' }, { status: 401 });

  const pool = getPool();
  if (!pool) return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > MAX_FILE_SIZE + 64 * 1024) {
    return NextResponse.json({ error: 'Ảnh không được vượt quá 2 MB.' }, { status: 413 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Form tải ảnh không hợp lệ.' }, { status: 400 });
  }

  const file = formData.get('image');
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: 'Chọn một ảnh để tải lên.' }, { status: 400 });
  }
  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: 'Ảnh không được vượt quá 2 MB.' }, { status: 413 });
  }
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json({ error: 'Chỉ chấp nhận ảnh JPEG, PNG hoặc WebP.' }, { status: 415 });
  }

  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    if (!hasValidSignature(bytes, file.type)) {
      return NextResponse.json({ error: 'Nội dung file không khớp định dạng ảnh.' }, { status: 415 });
    }

    const avatarUrl = `data:${file.type};base64,${bytes.toString('base64')}`;
    const result = await pool.query(
      'UPDATE nguoi_dung SET avatar_url = $1, updated_at = now() WHERE id = $2',
      [avatarUrl, user.id],
    );
    if (!result.rowCount) {
      return NextResponse.json({ error: 'Không tìm thấy tài khoản.' }, { status: 404 });
    }

    revalidatePath('/profile');
    return NextResponse.json({ avatarUrl });
  } catch (error) {
    console.error('[profile/avatar] Không thể lưu ảnh đại diện:', error);
    return NextResponse.json({ error: 'Không thể lưu ảnh đại diện lúc này.' }, { status: 500 });
  }
}
