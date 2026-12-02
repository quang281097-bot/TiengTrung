import { NextResponse } from 'next/server';
import { pinyin } from 'pinyin-pro';

import { getPool } from '../../../lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const HANZI_QUERY_RE = /[\u3400-\u9fff\uF900-\uFAFF]/;

type LiveFallbackWord = {
  id: number;
  hanzi: string;
  traditional: string | null;
  pinyin: string;
  hskLevel: number | null;
  meanings: Array<{
    id: number;
    meaningVi: string;
    partOfSpeech: string | null;
    position: number;
  }>;
};

/**
 * Dự phòng tra nghĩa tự động Trung – Việt cho bất kỳ từ vựng nào xuất hiện trong video YouTube
 * nhưng chưa có trong bảng tu_vung nội bộ.
 */
async function lookupExternalChineseWord(term: string): Promise<LiveFallbackWord | null> {
  if (!HANZI_QUERY_RE.test(term) || term.length > 20) return null;

  const autoPinyin = pinyin(term, { toneType: 'symbol', v: true });
  try {
    const url = new URL('https://translate.googleapis.com/translate_a/single');
    url.searchParams.set('client', 'gtx');
    url.searchParams.set('sl', 'zh-CN');
    url.searchParams.set('tl', 'vi');
    url.searchParams.set('dt', 't');
    url.searchParams.set('dt', 'bd');
    url.searchParams.set('q', term);

    const res = await fetch(url.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0 Safari/537.36',
      },
    });
    if (!res.ok) return null;

    const data = (await res.json()) as unknown[];
    const meanings: LiveFallbackWord['meanings'] = [];

    // Ưu tiên từ điển phân loại từ (dt=bd) nếu có
    const dictEntries = Array.isArray(data?.[1]) ? (data[1] as unknown[]) : [];
    for (const entry of dictEntries) {
      if (!Array.isArray(entry)) continue;
      const pos = typeof entry[0] === 'string' ? entry[0] : null;
      const terms = Array.isArray(entry[1]) ? (entry[1] as unknown[]).filter((t): t is string => typeof t === 'string') : [];
      if (terms.length > 0) {
        meanings.push({
          id: -(meanings.length + 1),
          meaningVi: terms.slice(0, 4).join(', '),
          partOfSpeech: pos,
          position: meanings.length + 1,
        });
      }
    }

    // Thêm nghĩa dịch trực tiếp nếu chưa có
    if (meanings.length === 0 && Array.isArray(data?.[0])) {
      const translated = (data[0] as unknown[])
        .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
        .join('')
        .trim();
      if (translated) {
        meanings.push({
          id: -1,
          meaningVi: translated,
          partOfSpeech: null,
          position: 1,
        });
      }
    }

    if (meanings.length === 0) return null;

    return {
      id: -1,
      hanzi: term,
      traditional: null,
      pinyin: autoPinyin,
      hskLevel: null,
      meanings,
    };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get('q')?.trim() ?? '';
  const rawLevel = params.get('level');
  const hskLevel = rawLevel === null ? null : Number(rawLevel);

  if (query.length > 100) {
    return NextResponse.json({ error: 'Từ khóa tìm kiếm tối đa 100 ký tự.' }, { status: 400 });
  }
  if (hskLevel !== null && (!Number.isInteger(hskLevel) || hskLevel < 1 || hskLevel > 9)) {
    return NextResponse.json({ error: 'Cấp HSK không hợp lệ.' }, { status: 400 });
  }

  const pool = getPool();
  if (!pool) {
    if (query) {
      const ext = await lookupExternalChineseWord(query);
      if (ext) return NextResponse.json({ words: [ext], total: 1 });
    }
    return NextResponse.json({ error: 'Database chưa được cấu hình.' }, { status: 503 });
  }

  try {
    const result = await pool.query(
      `SELECT w.id, w.hanzi, w.traditional, w.pinyin, w.hsk_level AS "hskLevel",
              count(*) OVER()::int AS total,
              COALESCE(
                jsonb_agg(
                  jsonb_build_object(
                    'id', sense.id,
                    'meaningVi', sense.meaning_vi,
                    'partOfSpeech', sense.part_of_speech,
                    'position', sense.position
                  )
                  ORDER BY sense.position, sense.id
                ) FILTER (WHERE sense.id IS NOT NULL),
                '[]'::jsonb
              ) AS meanings
       FROM tu_vung w
       LEFT JOIN tu_vung_nghia sense ON sense.word_id = w.id
       WHERE ($1::text = '' OR
              w.hanzi ILIKE $2 OR
              coalesce(w.traditional, '') ILIKE $2 OR
              w.pinyin ILIKE $2 OR
              w.pinyin_search ILIKE $2 OR
              EXISTS (
                SELECT 1
                FROM tu_vung_nghia matched_sense
                WHERE matched_sense.word_id = w.id
                  AND matched_sense.meaning_vi ILIKE $2
              ))
         AND ($3::smallint IS NULL OR w.hsk_level = $3)
       GROUP BY w.id
       ORDER BY
         CASE WHEN w.hanzi = $1 THEN 0 ELSE 1 END,
         w.hsk_level NULLS LAST,
         w.hanzi,
         w.pinyin
       LIMIT 100`,
      [query, `%${query}%`, hskLevel],
    );

    const rows = result.rows;
    const hasExactMatch = query ? rows.some((r) => r.hanzi === query || r.traditional === query) : true;

    if (query && !hasExactMatch && hskLevel === null && HANZI_QUERY_RE.test(query)) {
      const ext = await lookupExternalChineseWord(query);
      if (ext) {
        const merged = [ext, ...rows];
        return NextResponse.json({ words: merged, total: Number(rows[0]?.total ?? 0) + 1 });
      }
    }

    const total = Number(rows[0]?.total ?? 0);
    return NextResponse.json({ words: rows, total });
  } catch (error) {
    console.error('[api/vocabulary] Không thể tra từ điển:', error);
    if (query && HANZI_QUERY_RE.test(query)) {
      const ext = await lookupExternalChineseWord(query);
      if (ext) return NextResponse.json({ words: [ext], total: 1 });
    }
    return NextResponse.json({ error: 'Không thể tra từ điển lúc này.' }, { status: 500 });
  }
}
