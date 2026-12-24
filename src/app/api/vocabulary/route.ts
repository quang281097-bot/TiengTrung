import { NextResponse } from 'next/server';
import { pinyin } from 'pinyin-pro';

import { getPool } from '../../../lib/db';
import { normalizePinyinCompact, type DictionaryWord } from '../../../lib/dictionary';
import { searchLocalDictionary, simplifiedForm } from '../../../lib/openDictionary';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const HANZI_QUERY_RE = /[\u3400-\u9fff\uF900-\uFAFF]/;
const VIETNAMESE_DIACRITIC_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

async function fetchJsonWithTimeout(url: string, timeoutMs = 4000): Promise<unknown | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0 Safari/537.36',
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function lookupMyMemory(term: string, langpair: 'zh-CN|vi' | 'vi|zh-CN'): Promise<string[]> {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(term)}&langpair=${encodeURIComponent(langpair)}`;
  const data = (await fetchJsonWithTimeout(url, 4500)) as {
    responseData?: { translatedText?: string };
    matches?: Array<{ translation?: string; quality?: number | string }>;
  } | null;
  if (!data) return [];

  const out: string[] = [];
  const seen = new Set<string>();
  const pushClean = (raw?: string) => {
    const val = (raw ?? '').trim();
    if (!val || val.toLowerCase() === term.toLowerCase()) return;
    if (/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(val)) return;
    const key = val.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(val);
  };

  pushClean(data.responseData?.translatedText);
  if (Array.isArray(data.matches)) {
    for (const m of data.matches.slice(0, 6)) {
      pushClean(m.translation);
    }
  }
  return out;
}

/**
 * Tra nghĩa tự động Trung -> Việt cho bất kỳ từ/cụm từ/câu tiếng Trung nào (tới 100 ký tự).
 * Tự động chuyển sang MyMemory nếu Google Translate bị giới hạn từ IP máy chủ.
 */
async function lookupExternalChineseWord(term: string): Promise<DictionaryWord | null> {
  if (!HANZI_QUERY_RE.test(term) || term.length > 100) return null;

  const autoPinyin = pinyin(term, { toneType: 'symbol' });
  const meanings: DictionaryWord['meanings'] = [];

  try {
    const url = new URL('https://translate.googleapis.com/translate_a/single');
    url.searchParams.set('client', 'gtx');
    url.searchParams.set('sl', 'zh-CN');
    url.searchParams.set('tl', 'vi');
    url.searchParams.set('dt', 't');
    url.searchParams.append('dt', 'bd');
    url.searchParams.set('q', term);

    const data = (await fetchJsonWithTimeout(url.toString(), 3500)) as unknown[] | null;

    if (data) {
      const dictEntries = Array.isArray(data?.[1]) ? (data[1] as unknown[]) : [];
      for (const entry of dictEntries) {
        if (!Array.isArray(entry)) continue;
        const pos = typeof entry[0] === 'string' ? entry[0] : null;
        const terms = Array.isArray(entry[1])
          ? (entry[1] as unknown[]).filter((t): t is string => typeof t === 'string')
          : [];
        if (terms.length > 0) {
          meanings.push({
            id: -(meanings.length + 1),
            meaningVi: terms.slice(0, 6).join(', '),
            partOfSpeech: pos,
            position: meanings.length + 1,
          });
        }
      }

      if (Array.isArray(data?.[0])) {
        const translated = (data[0] as unknown[])
          .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
          .join('')
          .trim();
        if (
          translated &&
          translated !== term &&
          !meanings.some((m) => m.meaningVi.toLowerCase() === translated.toLowerCase())
        ) {
          meanings.unshift({
            id: -999,
            meaningVi: translated,
            partOfSpeech: null,
            position: 0,
          });
        }
      }
    }
  } catch {
    // Chuyển sang dịch vụ dự phòng bên dưới
  }

  if (meanings.length === 0) {
    const mm = await lookupMyMemory(term, 'zh-CN|vi');
    if (mm.length > 0) {
      meanings.push({
        id: -1,
        meaningVi: mm.slice(0, 4).join('; '),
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
}

/**
 * Tra ngược Việt -> Trung cho bất kỳ từ/cụm từ/câu tiếng Việt nào chưa có trong kho từ nội bộ.
 */
async function lookupExternalVietnameseWord(term: string): Promise<DictionaryWord[]> {
  if (HANZI_QUERY_RE.test(term) || term.length < 2 || term.length > 100) return [];

  const seenHanzi = new Set<string>();
  const results: DictionaryWord[] = [];

  try {
    const url = new URL('https://translate.googleapis.com/translate_a/single');
    url.searchParams.set('client', 'gtx');
    url.searchParams.set('sl', 'vi');
    url.searchParams.set('tl', 'zh-CN');
    url.searchParams.set('dt', 't');
    url.searchParams.append('dt', 'bd');
    url.searchParams.set('q', term);

    const data = (await fetchJsonWithTimeout(url.toString(), 3500)) as unknown[] | null;

    if (data) {
      if (Array.isArray(data?.[0])) {
        const primaryZh = (data[0] as unknown[])
          .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
          .join('')
          .trim();
        if (primaryZh && HANZI_QUERY_RE.test(primaryZh)) {
          seenHanzi.add(primaryZh);
          results.push({
            id: -101,
            hanzi: primaryZh,
            traditional: null,
            pinyin: pinyin(primaryZh, { toneType: 'symbol' }),
            hskLevel: null,
            meanings: [{ id: -101, meaningVi: term, partOfSpeech: null, position: 1 }],
          });
        }
      }

      const dictEntries = Array.isArray(data?.[1]) ? (data[1] as unknown[]) : [];
      let idx = 102;
      for (const entry of dictEntries) {
        if (!Array.isArray(entry)) continue;
        const pos = typeof entry[0] === 'string' ? entry[0] : null;
        const zhTerms = Array.isArray(entry[1])
          ? (entry[1] as unknown[]).filter((t): t is string => typeof t === 'string' && HANZI_QUERY_RE.test(t))
          : [];
        for (const zh of zhTerms.slice(0, 4)) {
          if (seenHanzi.has(zh) || results.length >= 6) continue;
          seenHanzi.add(zh);
          results.push({
            id: -idx,
            hanzi: zh,
            traditional: null,
            pinyin: pinyin(zh, { toneType: 'symbol' }),
            hskLevel: null,
            meanings: [{ id: -idx, meaningVi: term, partOfSpeech: pos, position: 1 }],
          });
          idx += 1;
        }
      }
    }
  } catch {
    // Chuyển sang dịch vụ dự phòng bên dưới
  }

  if (results.length === 0) {
    const mm = await lookupMyMemory(term, 'vi|zh-CN');
    let idx = 201;
    for (const zh of mm) {
      if (!HANZI_QUERY_RE.test(zh) || seenHanzi.has(zh) || results.length >= 5) continue;
      seenHanzi.add(zh);
      results.push({
        id: -idx,
        hanzi: zh,
        traditional: null,
        pinyin: pinyin(zh, { toneType: 'symbol' }),
        hskLevel: null,
        meanings: [{ id: -idx, meaningVi: term, partOfSpeech: null, position: 1 }],
      });
      idx += 1;
    }
  }

  return results;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = params.get('q')?.trim().normalize('NFC') ?? '';
  const rawLevel = params.get('level');
  const hskLevel = rawLevel === null || rawLevel === '' ? null : Number(rawLevel);
  const rawLimit = Number(params.get('limit') ?? '100');
  const limit = Number.isInteger(rawLimit) && rawLimit >= 10 && rawLimit <= 300 ? rawLimit : 100;
  const rawOffset = Number(params.get('offset') ?? '0');
  const offset = Number.isInteger(rawOffset) && rawOffset >= 0 ? rawOffset : 0;

  if (query.length > 100) {
    return NextResponse.json({ error: 'Từ khóa tìm kiếm tối đa 100 ký tự.' }, { status: 400 });
  }
  if (hskLevel !== null && (!Number.isInteger(hskLevel) || hskLevel < 1 || hskLevel > 9)) {
    return NextResponse.json({ error: 'Cấp HSK không hợp lệ.' }, { status: 400 });
  }

  const compactPinyin = normalizePinyinCompact(query);
  const simplified = HANZI_QUERY_RE.test(query) ? simplifiedForm(query) : query;
  const pool = getPool();

  let dbRows: DictionaryWord[] = [];
  let readingContext: string | undefined;
  if (pool) {
    try {
      const result = await pool.query<DictionaryWord & { total: number }>(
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
                w.hanzi ILIKE $2 OR w.hanzi = $8 OR
                coalesce(w.traditional, '') ILIKE $2 OR
                w.pinyin ILIKE $2 OR
                w.pinyin_search ILIKE $2 OR
                ($4::text <> '' AND replace(lower(coalesce(w.pinyin_search, '')), ' ', '') LIKE $5) OR
                EXISTS (
                  SELECT 1
                  FROM tu_vung_nghia matched_sense
                  WHERE matched_sense.word_id = w.id
                    AND matched_sense.meaning_vi ILIKE $2
                ))
           AND ($1 <> '' OR $3::smallint IS NULL OR w.hsk_level = $3)
         GROUP BY w.id
         ORDER BY
           CASE WHEN w.hanzi = $1 THEN 0 ELSE 1 END,
           w.hsk_level NULLS LAST,
           w.hanzi,
           w.pinyin, w.id
         LIMIT $6 OFFSET $7`,
        [query, `%${query.replace(/[\\%_]/g, '\\$&')}%`, hskLevel, compactPinyin,
          `%${compactPinyin}%`, query ? null : limit, query ? 0 : offset, simplified],
      );
      if (!query) {
        return NextResponse.json({ words: result.rows, total: result.rows[0]?.total ?? 0 });
      }
      dbRows = result.rows.map(({ total: _total, ...word }) => word);
      if (query.length >= 2 && HANZI_QUERY_RE.test(query)) {
        const reading = await pool.query(
          `SELECT r.title_vi FROM bai_doc r JOIN khoa_hoc c ON r.course_id = c.id
           WHERE r.is_published AND ($2::smallint IS NULL OR c.hsk_level = $2)
             AND (strpos(r.passage_zh, $1) > 0 OR strpos(r.title_zh, $1) > 0)
           ORDER BY r.id LIMIT 1`, [simplified, hskLevel],
        );
        if (reading.rows[0]?.title_vi) readingContext = 'Bài đọc · ' + reading.rows[0].title_vi;
      }
    } catch (error) {
      console.error('[api/vocabulary] Không thể đọc kho từ trong PostgreSQL:', error);
    }
  }

  const merged = searchLocalDictionary(query, hskLevel, dbRows, readingContext);
  if (query && offset === 0) {
    const exact = merged.filter(w => w.hanzi === query || w.traditional === query);
    if (HANZI_QUERY_RE.test(query) && !exact.some(w => w.meanings.length)) {
      if (exact.length === 1 || (hskLevel === null && !exact.length && merged.length < limit)) {
        const ext = await lookupExternalChineseWord(query);
        if (ext && exact.length) {
          exact[0].meanings = ext.meanings;
          exact[0].automatic = true;
        } else if (ext) {
          merged.unshift({ ...ext, automatic: true });
        }
      }
    } else if (hskLevel === null && !HANZI_QUERY_RE.test(query) &&
        (!merged.length || (VIETNAMESE_DIACRITIC_RE.test(query) && merged.length < 3)) &&
        !merged.some(w => normalizePinyinCompact(w.pinyin) === compactPinyin)) {
      const seen = new Set(merged.map(w => w.hanzi));
      for (const word of await lookupExternalVietnameseWord(query)) {
        if (!seen.has(word.hanzi)) merged.push({ ...word, automatic: true });
      }
    }
  }
  return NextResponse.json({ words: merged.slice(offset, offset + limit), total: merged.length });
}
