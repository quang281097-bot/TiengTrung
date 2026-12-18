import type { Pool, PoolClient } from 'pg';
import type { Game } from '../app/game/life/model';

type Database = Pool | PoolClient;
type Save = { id: string; game: Game };
async function readGame(db: Database, userId: string) {
  const { rows } = await db.query<Save>(
    `SELECT save_id AS id, state AS game FROM tien_do_thanh_pho_dodo WHERE user_id = $1`,
    [userId],
  );
  return rows[0] ?? null;
}

export async function enterGame(db: Database, userId: string, visitId: string) {
  // Reopening the same tab after losing connectivity must not count as another visit.
  await db.query(
    `INSERT INTO lich_su_vao_thanh_pho_dodo (user_id, visit_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
    [userId, visitId],
  );
  const visits = await db.query<{ entered_at: Date }>(
    `SELECT entered_at FROM lich_su_vao_thanh_pho_dodo WHERE user_id = $1 ORDER BY entered_at DESC LIMIT 5`,
    [userId],
  );
  return {
    save: await readGame(db, userId),
    visits: visits.rows.map((row) => row.entered_at.toISOString()),
  };
}

export async function saveGame(
  db: Database,
  userId: string,
  next: Save,
  base: string | null,
) {
  // Only the first device can create a save. Later writes must name the exact save they replace.
  const args = [userId, next.id, JSON.stringify(next.game)];
  const result =
    base === null
      ? await db.query(
          `INSERT INTO tien_do_thanh_pho_dodo (user_id, save_id, state) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`,
          args,
        )
      : await db.query(
          `UPDATE tien_do_thanh_pho_dodo SET save_id = $2, state = $3, updated_at = now()
         WHERE user_id = $1 AND save_id = $4`,
          [...args, base],
        );
  if (result.rowCount === 1) return { ok: true } as const;
  const current = await readGame(db, userId);
  // A retry can arrive after the previous write succeeded but its response was lost.
  if (current?.id === next.id) return { ok: true } as const;
  return { ok: false, save: current } as const;
}
