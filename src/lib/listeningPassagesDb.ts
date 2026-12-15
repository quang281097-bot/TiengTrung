import { randomUUID } from 'node:crypto';
import type { Pool } from 'pg';
import type { ListeningPassage, PassageLine } from './listeningPassages';

export async function listPassages(pool: Pool, admin: boolean) {
  const result = await pool.query<ListeningPassage>(`
    SELECT b.id, b.title, b.hsk_level AS "hskLevel", b.is_published AS published,
           json_agg(json_build_object('id', c.id::text, 'hanzi', c.hanzi,
             'meaning', c.meaning_vi, 'syllables', c.syllables, 'tip', coalesce(m.tip, ''))
             ORDER BY m.position) AS sentences
      FROM bo_bai_luyen_noi b
      JOIN muc_luyen_noi m ON m.set_id = b.id
      JOIN cau_tieng_trung c ON c.id = m.sentence_id
     WHERE ($1::boolean OR b.is_published)
     GROUP BY b.id
     ORDER BY b.id DESC`, [admin]);
  return result.rows;
}

// One atomic statement. Allocate IDs before inserting so repeated sentences retain their order.
export async function addPassage(pool: Pool, data: {
  title: string; hskLevel: number; published: boolean; sentences: PassageLine[];
}) {
  const result = await pool.query<ListeningPassage>(`
    WITH new_set AS (
      INSERT INTO bo_bai_luyen_noi (slug, title, hsk_level, is_published)
      VALUES ($1, $2, $3, $4)
      RETURNING id, title, hsk_level, is_published
    ), lines AS (
      SELECT nextval(pg_get_serial_sequence('cau_tieng_trung', 'id')) AS id,
             ord::smallint AS pos, item->>'hanzi' AS hanzi,
             item->>'syllables' AS syllables, item->>'meaning' AS meaning
        FROM jsonb_array_elements($5::jsonb) WITH ORDINALITY AS entry(item, ord)
    ), sentences AS (
      INSERT INTO cau_tieng_trung (id, hanzi, pinyin, syllables, meaning_vi, hsk_level)
      SELECT id, hanzi, syllables, syllables, meaning, $3 FROM lines
      RETURNING id
    ), linked AS (
      INSERT INTO muc_luyen_noi (set_id, position, sentence_id)
      SELECT b.id, l.pos, s.id FROM new_set b CROSS JOIN lines l JOIN sentences s ON s.id = l.id
      RETURNING set_id, sentence_id
    )
    SELECT b.id, b.title, b.hsk_level AS "hskLevel", b.is_published AS published,
           json_agg(json_build_object('id', l.id::text, 'hanzi', l.hanzi,
             'meaning', l.meaning, 'syllables', l.syllables, 'tip', '') ORDER BY l.pos) AS sentences
      FROM new_set b JOIN linked m ON m.set_id = b.id JOIN lines l ON l.id = m.sentence_id
     GROUP BY b.id, b.title, b.hsk_level, b.is_published`,
    ['listening-' + randomUUID(), data.title, data.hskLevel, data.published, JSON.stringify(data.sentences)]);
  return result.rows[0];
}
