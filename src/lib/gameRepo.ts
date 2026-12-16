import type { Pool, PoolClient } from 'pg';
import type { Game } from '../app/game/life/model';

type Database = Pool | PoolClient;
type Save = { id: string; game: Game };
export type GameId = 'life' | 'dodo';

// Only server-selected identifiers may appear in the SQL. Keep the original tables intact.
const tables = {
  life: { saves: 'tien_do_game', visits: 'lich_su_vao_game' },
  dodo: { saves: 'tien_do_thanh_pho_dodo', visits: 'lich_su_vao_thanh_pho_dodo' },
} as const;

export async function readGame(db: Database, userId: string, gameId: GameId) {
  const { rows } = await db.query<Save>(
    `SELECT save_id AS id, state AS game FROM ${tables[gameId].saves} WHERE user_id = $1`,
    [userId],
  );
  return rows[0] ?? null;
}

export async function enterGame(db: Database, userId: string, visitId: string, gameId: GameId) {
  // Reopening the same tab after losing connectivity must not count as another visit.
  await db.query(
    `INSERT INTO ${tables[gameId].visits} (user_id, visit_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
    [userId, visitId],
  );
  const visits = await db.query<{ entered_at: Date }>(
    `SELECT entered_at FROM ${tables[gameId].visits} WHERE user_id = $1 ORDER BY entered_at DESC LIMIT 5`,
    [userId],
  );
  return {
    save: await readGame(db, userId, gameId),
    visits: visits.rows.map((row) => row.entered_at.toISOString()),
  };
}

export async function saveGame(
  db: Database,
  userId: string,
  next: Save,
  base: string | null,
  gameId: GameId,
) {
  // Only the first device can create a save. Later writes must name the exact save they replace.
  const args = [userId, next.id, JSON.stringify(next.game)];
  const result =
    base === null
      ? await db.query(
          `INSERT INTO ${tables[gameId].saves} (user_id, save_id, state) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`,
          args,
        )
      : await db.query(
          `UPDATE ${tables[gameId].saves} SET save_id = $2, state = $3, updated_at = now()
         WHERE user_id = $1 AND save_id = $4`,
          [...args, base],
        );
  if (result.rowCount === 1) return { ok: true } as const;
  const current = await readGame(db, userId, gameId);
  // A retry can arrive after the previous write succeeded but its response was lost.
  if (current?.id === next.id) return { ok: true } as const;
  return { ok: false, save: current } as const;
}
