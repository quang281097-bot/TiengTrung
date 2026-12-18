import { NextResponse } from 'next/server';
import { getSessionUser } from '../../../../../lib/auth';
import { getPool } from '../../../../../lib/db';
import { enterGame, saveGame } from '../../../../../lib/gameRepo';
import { restore } from '../../../../game/life/learning';

const validId = (value: unknown): value is string =>
  typeof value === 'string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(value);

function error(status: number) {
  return NextResponse.json({ ok: false }, { status });
}

async function progress(request: Request) {
  const db = getPool();
  if (!db) return error(503);
  const user = await getSessionUser();
  if (!user) return error(401);

  if (!request.headers.get('content-type')?.startsWith('application/json')) return error(415);
  if (Number(request.headers.get('content-length')) > 2_000_000) return error(413);
  const body = await request.json().catch(() => null);
  if (!body) return error(400);
  // A different account may have signed in since this tab was opened.
  if (body.player !== user.id) return error(403);

  try {
    if (request.method === 'POST') {
      if (!validId(body.visitId)) return error(400);
      return NextResponse.json(await enterGame(db, user.id, body.visitId));
    }

    const { id, base } = body;
    if (!validId(id) || id === base || (base !== null && !validId(base))) return error(400);
    let game;
    try {
      game = restore(JSON.stringify(body.game));
    } catch {
      return error(400);
    }
    const result = await saveGame(db, user.id, { id, game }, base);
    return NextResponse.json(result, { status: result.ok ? 200 : 409 });
  } catch (err) {
    console.error('[game] Lỗi đồng bộ tiến độ', err instanceof Error ? err.name : 'database');
    return error(503);
  }
}

export { progress as POST, progress as PUT };
