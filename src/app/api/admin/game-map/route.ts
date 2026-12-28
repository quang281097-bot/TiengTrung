import { promises as fs } from 'node:fs';
import path from 'node:path';
import { checkJsonMutation, privateJson, requireAdmin } from '../../../../lib/adminAccess';
import { parse, serialize } from '../../../game/map-editor/pixel/layers';

export const dynamic = 'force-dynamic';

const publishedDir = path.join(process.cwd(), 'public', 'game', 'map-editor');
const publishedFile = path.join(publishedDir, 'published-layout.json');

export async function GET() {
  const auth = await requireAdmin();
  if (auth instanceof Response) return auth;
  try {
    const [text, stat] = await Promise.all([fs.readFile(publishedFile, 'utf8'), fs.stat(publishedFile)]);
    parse(text);
    return privateJson({ layout: text, updatedAt: stat.mtime.toISOString() });
  } catch {
    return privateJson({ layout: null, updatedAt: null });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth instanceof Response) return auth;
  const bad = checkJsonMutation(request);
  if (bad) return bad;

  if (Number(request.headers.get('content-length')) > 1_200_000) {
    return privateJson({ error: 'Bố cục quá lớn (tối đa 1 MB).' }, 413);
  }

  const body = await request.json().catch(() => null);
  const raw = typeof body?.layout === 'string' ? body.layout : '';
  if (!raw || raw.length > 1_000_000) {
    return privateJson({ error: 'Thiếu dữ liệu bố cục hợp lệ.' }, 400);
  }

  let canonical: string;
  try {
    canonical = serialize(parse(raw));
  } catch {
    return privateJson({ error: 'Bố cục bản đồ không hợp lệ.' }, 400);
  }

  try {
    await fs.mkdir(publishedDir, { recursive: true });
    await fs.writeFile(publishedFile, canonical, 'utf8');
    const stat = await fs.stat(publishedFile);
    return privateJson({ ok: true, updatedAt: stat.mtime.toISOString() });
  } catch {
    return privateJson({ error: 'Không thể lưu bản đồ lên máy chủ.' }, 500);
  }
}

export async function DELETE() {
  const auth = await requireAdmin();
  if (auth instanceof Response) return auth;
  try {
    await fs.unlink(publishedFile);
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code !== 'ENOENT') {
      return privateJson({ error: 'Không thể khôi phục bản gốc.' }, 500);
    }
  }
  return privateJson({ ok: true });
}
