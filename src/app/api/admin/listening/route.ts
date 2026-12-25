import { checkJsonMutation, privateJson, requireAdmin } from '../../../../lib/adminAccess';
import { getPool } from '../../../../lib/db';
import { validateTranscript, type Transcript } from '../../../../lib/listeningLibrary';
import { translateBatchZhToVi } from '../../../../lib/listeningTranslation';

export const dynamic = 'force-dynamic';
const validId = /^[A-Za-z0-9_-]{11}$/;
const unavailable = () => privateJson({ error: 'Chưa kết nối được kho phụ đề.' }, 503);

export async function GET(request: Request) {
  const admin = await requireAdmin();
  if (admin instanceof Response) return admin;
  const pool = getPool();
  if (!pool) return unavailable();
  const id = new URL(request.url).searchParams.get('videoId');
  try {
    if (id !== null) {
      if (!validId.test(id)) return privateJson({ error: 'Mã video không hợp lệ.' }, 400);
      const { rows } = await pool.query(
        'SELECT draft, revision, published IS NOT NULL AS published FROM phu_de_luyen_nghe WHERE video_id=$1', [id]);
      return privateJson({ item: rows[0] ?? null });
    }
    const { rows } = await pool.query(
      `SELECT video_id AS "videoId", draft->>'title' AS title, revision, published IS NOT NULL AS published,
              draft IS DISTINCT FROM published AS changed, jsonb_array_length(draft->'cues') AS count
       FROM phu_de_luyen_nghe ORDER BY updated_at DESC`);
    return privateJson({ items: rows });
  } catch { return unavailable(); }
}

export async function POST(request: Request) {
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const admin = await requireAdmin();
  if (admin instanceof Response) return admin;
  if (Number(request.headers.get('content-length')) > 3200000) return privateJson({ error: 'Tệp quá lớn.' }, 413);
  const { action, videoId, revision, draft, lines } = await request.json().catch(() => null) ?? {};
  if (action === 'translate') {
    if (!Array.isArray(lines) || !lines.length || lines.length > 50
      || lines.some(s => typeof s !== 'string' || s.length > 200 || !/\p{Script=Han}/u.test(s))) {
      return privateJson({ error: 'Danh sách câu không hợp lệ.' }, 400);
    }
    return privateJson({ meanings: await translateBatchZhToVi(lines) });
  }
  if (typeof videoId !== 'string' || !validId.test(videoId) || !Number.isSafeInteger(revision)
      || revision < 0 || !['save', 'publish', 'hide'].includes(action)) {
    return privateJson({ error: 'Hãy kiểm tra video và phiên bản.' }, 400);
  }

  const pool = getPool();
  if (!pool) return unavailable();
  let clean: Transcript | undefined;
  if (action !== 'hide') {
    try { clean = validateTranscript(draft, action === 'publish'); }
    catch (err) { return privateJson({ error: (err as Error).message }, 400); }
  }
  try {
    const result = action === 'hide'
      ? await pool.query(`UPDATE phu_de_luyen_nghe SET published=NULL, published_at=NULL,
          revision=revision+1, updated_at=now() WHERE video_id=$1 AND revision=$2 RETURNING revision`, [videoId, revision])
      : revision === 0
        ? await pool.query(`INSERT INTO phu_de_luyen_nghe(video_id,draft,published,published_at)
            VALUES ($1,$2,CASE WHEN $3 THEN $2::jsonb END,CASE WHEN $3 THEN now() END)
            ON CONFLICT DO NOTHING RETURNING revision`, [videoId, clean, action === 'publish'])
        : await pool.query(`UPDATE phu_de_luyen_nghe SET draft=$2, revision=revision+1, updated_at=now(),
            published=CASE WHEN $3 THEN $2::jsonb ELSE published END,
            published_at=CASE WHEN $3 THEN now() ELSE published_at END
            WHERE video_id=$1 AND revision=$4 RETURNING revision`, [videoId, clean, action === 'publish', revision]);
    if (!result.rowCount) return privateJson({ error: 'Bài đã thay đổi. Mở lại bản mới nhất trước khi lưu.' }, 409);
    return privateJson({ revision: result.rows[0].revision });
  } catch { return unavailable(); }
}
