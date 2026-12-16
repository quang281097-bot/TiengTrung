import { restore } from './learning';
import type { Game } from './model';
import type { GameId } from '../../../lib/gameRepo';

export const progressKey = (gameId: GameId, player: string) =>
  (gameId === 'dodo' ? 'dodo-city:v1:' : 'chinese-life:v1:') + player;

type Save = { id: string; game: Game };
type Local = Save & { base: string | null };
export type SyncState = {
  status: 'loading' | 'guest' | 'saving' | 'synced' | 'offline' | 'session' | 'conflict';
  visits: string[];
  localError: boolean;
  conflict?: Game;
};
export const initialSync: SyncState = { status: 'loading', visits: [], localError: false };

// randomUUID is unavailable when the development site is opened over HTTP on the LAN.
export function newId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  return Array.from(bytes, (b, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + b.toString(16).padStart(2, '0')).join('');
}

// The base identifies the last acknowledged server snapshot, not a turn count.
// Two devices can take different actions and still have the same game.rev.
export function createProgress(
  player: string,
  visitId: string,
  apply: (game: Game) => void,
  notify: (state: SyncState) => void,
  gameId: GameId = 'life',
) {
  const key = progressKey(gameId, player);
  const endpoint = gameId === 'dodo' ? '/api/game/dodo/progress' : '/api/game/progress';
  const guest = player === 'guest';
  let lastRead: string | null = null;
  let local: Local | undefined;
  let conflict: Save | undefined;
  let state = initialSync;
  let busy = false;
  let entered = false;
  let closed = false;
  let retry: ReturnType<typeof setTimeout> | undefined;

  function update(status: SyncState['status']) {
    state = { ...state, status, conflict: conflict?.game };
    notify(state);
  }

  function cache(save: Local) {
    local = save;
    try {
      const { game, id, base } = save;
      // Keep the original top-level game fields so existing saves remain readable.
      const raw = JSON.stringify(guest ? game : { ...game, sync: { id, base } });
      localStorage.setItem(key, raw);
      if (guest) lastRead = raw;
      state = { ...state, localError: false };
    } catch {
      state = { ...state, localError: true };
    }
  }

  function accept(remote: Save) {
    cache({ ...remote, base: remote.id });
    apply(remote.game);
  }

  function reconcile(remote: Save | null) {
    if (!remote) {
      if (local) cache({ ...local, base: null });
      return;
    }
    const game = restore(JSON.stringify(remote.game));
    if (local?.id === remote.id) {
      if (local.base !== remote.id) cache({ ...local, base: remote.id });
    } else if (!local || local.id === local.base) {
      accept({ ...remote, game });
    } else if (local.base !== remote.id) {
      conflict = { ...remote, game };
    }
  }

  async function request(method: 'POST' | 'PUT', payload: object) {
    const body = JSON.stringify({ player, ...payload });
    const response = await fetch(endpoint, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: method === 'PUT' && new Blob([body]).size < 60_000,
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok && response.status !== 409) throw response.status;
    return response.json();
  }

  async function sync(refresh = false) {
    if (closed || guest || busy || conflict) return;
    clearTimeout(retry);
    busy = true;
    try {
      if (!entered || refresh) {
        const result = await request('POST', { visitId });
        if (closed) return;
        state = { ...state, visits: result.visits };
        reconcile(result.save);
        entered = true;
      }
      // Coalesce rapid interactions. A successful write only acknowledges the snapshot sent.
      while (!closed && !conflict && local && local.id !== local.base) {
        update('saving');
        const sent = local;
        const result = await request('PUT', sent);
        if (closed) return;
        if (result.ok) cache({ ...local, base: sent.id });
        else reconcile(result.save);
      }
      update(conflict ? 'conflict' : 'synced');
    } catch (status) {
      if (closed) return;
      entered = false;
      if (status === 401 || status === 403) {
        update('session');
      } else {
        update('offline');
        retry = setTimeout(() => void sync(), 30_000);
      }
    } finally {
      busy = false;
    }
  }

  // Another guest tab may have advanced since we last read the save. Never
  // replace that progress with a stale timer when this tab is hidden.
  function refreshGuest() {
    if (closed || !guest) return false;
    try {
      const raw = localStorage.getItem(key);
      if (!raw || raw === lastRead) return false;
      const game = restore(raw);
      lastRead = raw;
      local = { game, id: visitId, base: null };
      apply(game);
      update('guest');
      return true;
    } catch {
      return false;
    }
  }

  function init() {
    try {
      const raw = localStorage.getItem(key);
      if (guest) lastRead = raw;
      if (raw) {
        const { sync: meta, ...data } = JSON.parse(raw);
        const game = restore(JSON.stringify(data));
        local = { game, id: meta?.id ?? visitId, base: meta?.base ?? null };
        apply(game);
      }
    } catch {
      state = { ...state, localError: true };
    }
    if (guest) update('guest');
    else return sync();
  }

  function save(game: Game) {
    if (closed || conflict || refreshGuest()) return;
    cache({ game, id: guest ? visitId : newId(), base: local?.base ?? null });
    if (guest) update('guest');
    else if (state.status !== 'session') return sync();
  }

  function choose(device: 'local' | 'account') {
    if (!conflict || !local) return;
    const other = conflict;
    conflict = undefined;
    if (device === 'account') {
      accept(other);
      update('synced');
    } else {
      cache({ ...local, base: other.id });
      return sync();
    }
  }

  function close() {
    closed = true;
    clearTimeout(retry);
  }

  return { init, save, choose, refresh: () => guest ? refreshGuest() : sync(true), close };
}
