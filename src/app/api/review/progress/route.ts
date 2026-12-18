import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { getSessionUser } from '../../../../lib/auth';
import { checkJsonMutation, privateJson } from '../../../../lib/adminAccess';
import { DEMO_USER_ID, getPool } from '../../../../lib/db';
import { getReviewLessons } from '../../../../lib/reviewTextbook';

// The exam picker only needs the learner's writable notebooks, not their words.
export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return privateJson({ error: 'Hãy đăng nhập để lưu từ vào sổ tay.' }, 401);
  if (request.headers.get('x-session-id') !== user.sessionId) {
    return privateJson({ error: 'Phiên đăng nhập đã thay đổi. Hãy tải lại trang.' }, 403);
  }
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Sổ tay chưa sẵn sàng.' }, 503);
  try {
    const { rows } = await pool.query(
      `SELECT 'custom-' || id AS id, title FROM bo_tu_vung
       WHERE owner_id = $1 AND kind = 'custom' ORDER BY created_at DESC, id DESC`, [user.id],
    );
    return privateJson({ decks: rows });
  } catch {
    return privateJson({ error: 'Không thể tải danh sách sổ tay.' }, 500);
  }
}

export async function POST(request: Request) {
  const pool = getPool();
  if (!pool) {
    return NextResponse.json({ ok: false, error: 'Database chưa sẵn sàng' }, { status: 500 });
  }

  try {
    const sessionUser = await getSessionUser();
    // An exam may stay open across logout or an account change in another tab.
    if (request.headers.has('x-session-id')) {
      const invalid = checkJsonMutation(request);
      if (invalid) return invalid;
      if (!sessionUser || request.headers.get('x-session-id') !== sessionUser.sessionId) {
        return privateJson({ error: 'Phiên đăng nhập đã thay đổi. Hãy tải lại trang.' }, 403);
      }
    }
    const userId = sessionUser?.id ?? DEMO_USER_ID;
    const body = await request.json();
    const action = body.action || 'rate_word';

    if (action === 'create_deck') {
      const title = String(body.title || '').trim();
      if (!title || title.length > 60) {
        return NextResponse.json(
          { ok: false, error: 'Tên sổ tay phải có từ 1 đến 60 ký tự.' },
          { status: 400 },
        );
      }

      const result = await pool.query(
        `INSERT INTO bo_tu_vung (owner_id, kind, title)
         VALUES ($1, 'custom', $2)
         RETURNING id, title`,
        [userId, title],
      );
      revalidatePath('/review');
      return NextResponse.json({ ok: true, deck: result.rows[0] });
    }

    if (action === 'delete_deck') {
      const rawDeckId = body.deckId;
      const deckId =
        typeof rawDeckId === 'string' && /^custom-\d+$/.test(rawDeckId)
          ? Number(rawDeckId.slice('custom-'.length))
          : null;
      if (deckId === null) {
        return NextResponse.json({ ok: false, error: 'Sổ tay không hợp lệ.' }, { status: 400 });
      }

      const result = await pool.query(
        `DELETE FROM bo_tu_vung
         WHERE id = $1 AND owner_id = $2 AND kind = 'custom'
         RETURNING id`,
        [deckId, userId],
      );
      if (result.rowCount === 0) {
        return NextResponse.json(
          { ok: false, error: 'Không tìm thấy sổ tay cá nhân.' },
          { status: 404 },
        );
      }

      revalidatePath('/review');
      return NextResponse.json({ ok: true });
    }

    if (action === 'add_dictionary_word') {
      const rawDeckId = body.deckId;
      const deckId =
        typeof rawDeckId === 'string' && /^custom-\d+$/.test(rawDeckId)
          ? Number(rawDeckId.slice('custom-'.length))
          : null;
      const wordId = Number(body.wordId);
      if (deckId === null || !Number.isInteger(wordId) || wordId < 1) {
        return NextResponse.json(
          { ok: false, error: 'Sổ tay hoặc từ vựng không hợp lệ.' },
          { status: 400 },
        );
      }

      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const deckRes = await client.query(
          `SELECT id
           FROM bo_tu_vung
           WHERE id = $1 AND owner_id = $2 AND kind = 'custom'
           FOR UPDATE`,
          [deckId, userId],
        );
        if (deckRes.rowCount === 0) {
          await client.query('ROLLBACK');
          return NextResponse.json(
            { ok: false, error: 'Không tìm thấy sổ tay cá nhân.' },
            { status: 404 },
          );
        }

        const wordRes = await client.query(
          `SELECT w.id, w.hanzi, w.pinyin, COALESCE(w.hsk_level, 1) AS "hskLevel",
                  COALESCE((
                    SELECT s.meaning_vi
                    FROM tu_vung_nghia s
                    WHERE s.word_id = w.id
                    ORDER BY s.position, s.id
                    LIMIT 1
                  ), '') AS "meaningVi",
                  COALESCE((
                    SELECT s.part_of_speech
                    FROM tu_vung_nghia s
                    WHERE s.word_id = w.id
                    ORDER BY s.position, s.id
                    LIMIT 1
                  ), 'Từ vựng') AS "partOfSpeech"
           FROM tu_vung w
           WHERE w.id = $1`,
          [wordId],
        );
        if (wordRes.rowCount === 0) {
          await client.query('ROLLBACK');
          return NextResponse.json(
            { ok: false, error: 'Không tìm thấy từ trong từ điển.' },
            { status: 404 },
          );
        }

        await client.query(
          `INSERT INTO tu_trong_bo_tu_vung (deck_id, word_id, position)
           VALUES (
             $1,
             $2,
             COALESCE((SELECT max(position) + 1 FROM tu_trong_bo_tu_vung WHERE deck_id = $1), 0)
           )
           ON CONFLICT (deck_id, word_id) DO NOTHING`,
          [deckId, wordId],
        );
        await client.query('COMMIT');
        revalidatePath('/review');
        return NextResponse.json({ ok: true, word: wordRes.rows[0] });
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      } finally {
        client.release();
      }
    }

    if (action === 'add_word') {
      const hanzi = String(body.hanzi || '').trim();
      const pinyin = String(body.pinyin || '').trim();
      const meaningVi = String(body.meaningVi || '').trim();
      const rawHskLevel = body.hskLevel;
      const hskLevel =
        rawHskLevel === null || rawHskLevel === undefined || rawHskLevel === ''
          ? null
          : Number(rawHskLevel);
      const exHanzi = String(body.exHanzi || '').trim();
      const exPinyin = String(body.exPinyin || '').trim();
      const exVi = String(body.exVi || '').trim();
      const rawDeckId = body.deckId;
      const deckId =
        typeof rawDeckId === 'string' && /^custom-\d+$/.test(rawDeckId)
          ? Number(rawDeckId.slice('custom-'.length))
          : null;

      if (!hanzi || !meaningVi) {
        return NextResponse.json(
          { ok: false, error: 'Vui lòng nhập đầy đủ Chữ Hán và Nghĩa tiếng Việt.' },
          { status: 400 },
        );
      }
      if (hskLevel !== null && (!Number.isInteger(hskLevel) || hskLevel < 1 || hskLevel > 7)) {
        return NextResponse.json({ ok: false, error: 'Cấp HSK không hợp lệ.' }, { status: 400 });
      }
      if (rawDeckId !== undefined && deckId === null) {
        return NextResponse.json({ ok: false, error: 'Sổ tay không hợp lệ.' }, { status: 400 });
      }

      const client = await pool.connect();
      let word: Record<string, unknown>;
      try {
        await client.query('BEGIN');
        if (deckId !== null) {
          const deckRes = await client.query(
            `SELECT id
             FROM bo_tu_vung
             WHERE id = $1 AND owner_id = $2 AND kind = 'custom'
             FOR UPDATE`,
            [deckId, userId],
          );
          if (deckRes.rowCount === 0) {
            await client.query('ROLLBACK');
            return NextResponse.json(
              { ok: false, error: 'Không tìm thấy sổ tay cá nhân.' },
              { status: 404 },
            );
          }
        }

        const wordRes = await client.query(
          `INSERT INTO tu_vung (hanzi, pinyin, hsk_level)
           VALUES ($1, $2, $3)
         ON CONFLICT (hanzi, pinyin) DO UPDATE
           SET hsk_level = COALESCE(tu_vung.hsk_level, EXCLUDED.hsk_level)
           RETURNING id, hanzi, pinyin, hsk_level AS "hskLevel"`,
          [hanzi, pinyin || hanzi, hskLevel],
        );
        const dictionaryWord = wordRes.rows[0];

        await client.query(
          `INSERT INTO tu_vung_nghia (word_id, meaning_vi, position)
           VALUES (
             $1,
             $2,
             COALESCE((SELECT max(position) + 1 FROM tu_vung_nghia WHERE word_id = $1), 1)
           )
           ON CONFLICT (word_id, meaning_vi) DO NOTHING`,
          [dictionaryWord.id, meaningVi],
        );

        if (deckId !== null) {
          await client.query(
            `INSERT INTO tu_trong_bo_tu_vung (deck_id, word_id, position)
             VALUES (
               $1,
               $2,
               COALESCE((SELECT max(position) + 1 FROM tu_trong_bo_tu_vung WHERE deck_id = $1), 0)
             )
             ON CONFLICT (deck_id, word_id) DO NOTHING`,
            [deckId, dictionaryWord.id],
          );
        }

        if (exHanzi) {
          const sentRes = await client.query(
            `INSERT INTO cau_tieng_trung (hanzi, pinyin, meaning_vi, hsk_level)
             VALUES ($1, $2, $3, $4)
             RETURNING id`,
            [exHanzi, exPinyin, exVi, hskLevel],
          );
          await client.query(
            `INSERT INTO vi_du_tu_vung (word_id, sentence_id, position)
             VALUES ($1, $2, 0)
             ON CONFLICT DO NOTHING`,
            [dictionaryWord.id, sentRes.rows[0].id],
          );
        }

        const meaningRes = await client.query(
          `SELECT meaning_vi AS "meaningVi"
           FROM tu_vung_nghia
           WHERE word_id = $1 AND meaning_vi = $2`,
          [dictionaryWord.id, meaningVi],
        );
        await client.query('COMMIT');
        word = { ...dictionaryWord, ...meaningRes.rows[0] };
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      } finally {
        client.release();
      }

      revalidatePath('/review');
      return NextResponse.json({ ok: true, word, deckId: rawDeckId ?? null });
    }

    if (action === 'save_lesson_flashcards') {
      const hskLevel = body.hskLevel ?? 1;
      if (!Number.isInteger(hskLevel) || hskLevel < 1 || hskLevel > 7) {
        return NextResponse.json({ ok: false, error: 'Cấp HSK không hợp lệ.' }, { status: 400 });
      }
      const title = String(body.title || 'Từ vựng bài học').trim().slice(0, 60);
      const rawWords = Array.isArray(body.words) ? body.words : [];
      if (rawWords.length === 0) {
        return NextResponse.json({ ok: false, error: 'Danh sách từ vựng trống.' }, { status: 400 });
      }

      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const existingDeck = await client.query<{ id: number }>(
          `SELECT id FROM bo_tu_vung WHERE owner_id = $1 AND kind = 'custom' AND title = $2 LIMIT 1`,
          [userId, title],
        );
        let deckNumId: number;
        if (existingDeck.rows[0]) {
          deckNumId = existingDeck.rows[0].id;
        } else {
          const created = await client.query<{ id: number }>(
            `INSERT INTO bo_tu_vung (owner_id, kind, title) VALUES ($1, 'custom', $2) RETURNING id`,
            [userId, title],
          );
          deckNumId = created.rows[0].id;
        }

        let pos = 0;
        for (const item of rawWords) {
          const hanzi = String(item?.hanzi || '').trim();
          const pinyin = String(item?.pinyin || '').trim();
          const meaningVi = String(item?.meaningVi || '').trim();
          const partOfSpeech = String(item?.partOfSpeech || '').trim() || null;
          if (!hanzi || !meaningVi) continue;

          const wordRes = await client.query<{ id: number }>(
            `INSERT INTO tu_vung (hanzi, pinyin, hsk_level)
             VALUES ($1, $2, $3)
             ON CONFLICT (hanzi, pinyin) DO UPDATE
               SET hsk_level = COALESCE(tu_vung.hsk_level, EXCLUDED.hsk_level)
             RETURNING id`,
            [hanzi, pinyin || hanzi, hskLevel],
          );
          const wordId = wordRes.rows[0].id;

          await client.query(
            `INSERT INTO tu_vung_nghia (word_id, meaning_vi, part_of_speech, position)
             VALUES ($1, $2, $3, 1)
             ON CONFLICT (word_id, meaning_vi) DO NOTHING`,
            [wordId, meaningVi, partOfSpeech],
          );

          await client.query(
            `INSERT INTO tu_trong_bo_tu_vung (deck_id, word_id, position)
             VALUES ($1, $2, $3)
             ON CONFLICT (deck_id, word_id) DO NOTHING`,
            [deckNumId, wordId, pos++],
          );
        }

        await client.query('COMMIT');
        revalidatePath('/review');
        return NextResponse.json({ ok: true, deckSlug: `custom-${deckNumId}` });
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    }

    if (action === 'complete_session') {
      const wordsCount = Math.max(1, Number(body.wordsCount) || 5);
      const seconds = Math.max(60, Number(body.seconds) || wordsCount * 15);
      await pool.query(`SELECT record_activity($1, 'review', $2, $3)`, [
        userId,
        seconds,
        wordsCount,
      ]);
      revalidatePath('/');
      revalidatePath('/dashboard');
      revalidatePath('/review');
      revalidatePath('/profile');
      revalidatePath('/achievements');
      return NextResponse.json({ ok: true });
    }

    let wordId = Number(body.wordId);
    const rating = body.rating || 'good';
    if (!['again', 'hard', 'good', 'easy'].includes(rating)) {
      return NextResponse.json({ ok: false, error: 'Mức ghi nhớ không hợp lệ.' }, { status: 400 });
    }

    const lessonEntryId = action === 'rate_word' ? body.lessonEntryId : undefined;
    const entry = typeof lessonEntryId === 'string'
      ? (await getReviewLessons()).flatMap((lesson) => lesson.words).find((word) => word.id === lessonEntryId)
      : undefined;
    if (!entry && (!Number.isInteger(wordId) || wordId < 1)) {
      return NextResponse.json({ ok: false, error: 'Không tìm thấy từ cần ôn.' }, { status: 400 });
    }

    const state =
      rating === 'easy' || rating === 'good'
        ? 'review'
        : rating === 'hard'
          ? 'learning'
          : 'relearning';
    const intervalDays =
      rating === 'easy' ? 4 : rating === 'good' ? 2 : rating === 'hard' ? 0.5 : 0.05;
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      if (entry) {
        // Chỉ bổ sung mục còn thiếu khi học viên lưu tiến độ lần đầu.
        const result = await client.query<{ id: number }>(
          `WITH word AS (
             INSERT INTO tu_vung (hanzi, pinyin, hsk_level)
             VALUES ($1, $2, $3)
             ON CONFLICT (hanzi, pinyin) DO UPDATE SET hanzi = EXCLUDED.hanzi
             RETURNING id
           ), sense AS (
             INSERT INTO tu_vung_nghia (word_id, meaning_vi, part_of_speech)
             SELECT id, $4, $5 FROM word
             ON CONFLICT (word_id, meaning_vi) DO NOTHING
           )
           SELECT id FROM word`,
          [entry.hanzi, entry.pinyin, entry.hskLevel, entry.meaningVi, entry.partOfSpeech],
        );
        wordId = result.rows[0].id;
      }

      await client.query(
        `INSERT INTO the_on_tap (user_id, word_id, state, due_at, interval_days, ease, reps, lapses, last_reviewed_at)
         VALUES ($1, $2, $3, now() + $4::real * interval '1 day', $4::real, 2.5, $5, CASE WHEN $6 = 'again' THEN 1 ELSE 0 END, now())
         ON CONFLICT (user_id, word_id) DO UPDATE
           SET state = $3,
               due_at = EXCLUDED.due_at,
               interval_days = EXCLUDED.interval_days,
               reps = CASE WHEN $6 = 'again' THEN 0 ELSE GREATEST(the_on_tap.reps + 1, 2) END,
               lapses = CASE WHEN $6 = 'again' THEN the_on_tap.lapses + 1 ELSE the_on_tap.lapses END,
               last_reviewed_at = now()`,
        [userId, wordId, state, intervalDays, rating === 'again' ? 0 : 2, rating],
      );

      await client.query(
        `INSERT INTO lich_su_on_tap (user_id, word_id, rating, state_before, interval_before, interval_after, duration_ms, reviewed_at)
         VALUES ($1, $2, $3, 'new', 0, $4, 3000, now())`,
        [userId, wordId, rating, intervalDays],
      );

      await client.query(`SELECT record_activity($1, 'review', 20, 1)`, [userId]);
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }

    revalidatePath('/review');
    revalidatePath('/');
    revalidatePath('/dashboard');
    revalidatePath('/profile');
    revalidatePath('/achievements');
    return NextResponse.json({
      ok: true,
      wordId,
      status: rating === 'easy' || rating === 'good' ? 'memorized' : rating === 'hard' ? 'learning' : 'unlearned',
    });
  } catch (error) {
    console.error('[api/review/progress] Lỗi lưu tiến độ ôn tập:', error);
    return NextResponse.json({ ok: false, error: 'Không thể lưu tiến độ' }, { status: 500 });
  }
}
