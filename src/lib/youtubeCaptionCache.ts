import { getPool } from './db';
import type { Cue } from './listeningLibrary';

export type CachedCaptions = {
  videoId: string;
  title: string;
  channelTitle: string;
  durationSeconds: number;
  captionLanguage: string;
  cues: Cue[];
  /** Quá hạn thì tải lại, nhưng vẫn dùng được nếu YouTube đang lỗi. */
  stale: boolean;
};

const MAX_MEMORY = 80;
const memory = new Map<string, CachedCaptions>();

// The cache is optional: a missing table or a slow database must never block a lesson.
async function query<T>(sql: string, values: unknown[]): Promise<T[] | null> {
  const pool = getPool();
  if (!pool) return null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const result = pool.query(sql, values).then(({ rows }) => rows as T[], () => null);
  const timeout = new Promise<null>(resolve => { timer = setTimeout(() => resolve(null), 2500); });
  return Promise.race([result, timeout]).finally(() => clearTimeout(timer));
}

export async function readCaptions(videoId: string): Promise<CachedCaptions | null> {
  const rows = await query<CachedCaptions & { meanings: Record<string, string> }>(
    `SELECT video_id AS "videoId", title, channel_title AS "channelTitle", duration_seconds AS "durationSeconds",
            caption_language AS "captionLanguage", cues, meanings,
            fetched_at < now() - interval '30 days' AS stale
     FROM phu_de_youtube WHERE video_id=$1`, [videoId]);
  if (!rows?.[0]) return memory.get(videoId) ?? null;
  const { meanings, ...captions } = rows[0];
  return { ...captions, cues: captions.cues.map(cue => ({ ...cue, meaningVi: cue.meaningVi || meanings[cue.hanzi] || '' })) };
}

export async function writeCaptions(captions: Omit<CachedCaptions, 'stale'>) {
  memory.delete(captions.videoId);
  if (memory.size >= MAX_MEMORY) memory.delete(memory.keys().next().value!);
  memory.set(captions.videoId, { ...captions, stale: false });
  await query(
    `INSERT INTO phu_de_youtube(video_id, title, channel_title, duration_seconds, caption_language, cues)
     VALUES ($1,$2,$3,$4,$5,$6)
     ON CONFLICT (video_id) DO UPDATE SET title=EXCLUDED.title, channel_title=EXCLUDED.channel_title,
       duration_seconds=EXCLUDED.duration_seconds, caption_language=EXCLUDED.caption_language,
       cues=EXCLUDED.cues, fetched_at=now()`,
    [captions.videoId, captions.title, captions.channelTitle, Math.round(captions.durationSeconds),
      captions.captionLanguage, JSON.stringify(captions.cues)]);
}

/** Chỉ lưu nghĩa của câu có trong CC công khai, không lưu câu người học tự nhập hoặc đã sửa. */
export async function addMeanings(captions: CachedCaptions, meanings: Map<string, string>) {
  const known = new Set(captions.cues.map(cue => cue.hanzi));
  const entries = [...meanings].filter(([hanzi, meaning]) => meaning && known.has(hanzi));
  if (!entries.length) return;
  const saved = memory.get(captions.videoId);
  if (saved) {
    const added = new Map(entries);
    memory.set(captions.videoId, { ...saved,
      cues: saved.cues.map(cue => ({ ...cue, meaningVi: cue.meaningVi || added.get(cue.hanzi) || '' })) });
  }
  // Merge in SQL so that two learners translating different parts keep both results.
  await query('UPDATE phu_de_youtube SET meanings = meanings || $2::jsonb WHERE video_id=$1',
    [captions.videoId, JSON.stringify(Object.fromEntries(entries))]);
}
