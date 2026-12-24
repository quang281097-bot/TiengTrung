import { Client } from 'pg';

import { getSessionUser } from '../../../../lib/auth';
import { normalizeConnectionString } from '../../../../lib/db';

export const dynamic = 'force-dynamic';

type Subscriber = (payload?: string) => void;
type Listener = {
  subscribers: Set<Subscriber>; ready: Promise<void>; disconnect: () => void; idle?: ReturnType<typeof setTimeout>;
};
const shared = globalThis as typeof globalThis & { supportListener?: Listener };

// LISTEN needs one session-bound connection per Node process, never one per browser.
function listen(url: string) {
  if (shared.supportListener) return shared.supportListener;
  const client = new Client({ connectionString: normalizeConnectionString(url), connectionTimeoutMillis: 5000 });
  const subscribers = new Set<Subscriber>();
  const ready = client.connect().then(async () => { await client.query('LISTEN dodo_support'); });
  const listener: Listener = { subscribers, ready, disconnect };
  shared.supportListener = listener;
  function disconnect() {
    if (shared.supportListener !== listener) return;
    clearTimeout(listener.idle);
    delete shared.supportListener;
    for (const subscriber of subscribers) subscriber();
    void client.end().catch(() => {});
  }
  client.on('error', disconnect);
  client.on('end', disconnect);
  ready.catch(disconnect);
  client.on('notification', ({ payload }) => {
    if (payload) for (const subscriber of subscribers) subscriber(payload);
  });
  return listener;
}

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new Response(null, { status: 401 });
  const url = process.env.SUPPORT_LISTEN_URL || process.env.DATABASE_URL;
  if (!url || process.env.SUPPORT_LISTEN_DISABLED === '1') return new Response(null, { status: 204 });
  const listener = listen(url);
  try {
    await listener.ready;
  } catch {
    return new Response(null, { status: 503 });
  }
  const encoder = new TextEncoder();
  let stop: () => void;
  const stream = new ReadableStream({
    start(controller) {
      // No user IDs or message content leave this endpoint. Normal APIs recheck access on each fetch.
      const send = (data: string) => controller.enqueue(encoder.encode(data + '\n\n'));
      const receive: Subscriber = payload => {
        if (!payload) return close();
        const read = payload.startsWith('read:');
        if (user.role === 'admin' || payload === user.id || payload === 'read:' + user.id) {
          send('data: ' + (read ? 'read' : payload === 'feedback' ? 'feedback' : 'chat'));
        }
      };
      const heartbeat = setInterval(() => send(': ping'), 15000);
      const timeout = setTimeout(close, 55000);
      function close(cancelled = false) {
        if (!listener.subscribers.delete(receive)) return;
        request.signal.removeEventListener('abort', abort);
        clearInterval(heartbeat);
        clearTimeout(timeout);
        if (!cancelled) controller.close();
        if (!listener.subscribers.size && shared.supportListener === listener) {
          listener.idle = setTimeout(listener.disconnect, 30000);
        }
      }
      const abort = () => close();
      stop = () => close(true);
      clearTimeout(listener.idle);
      listener.subscribers.add(receive);
      request.signal.addEventListener('abort', abort);
      if (request.signal.aborted) close();
      else send('retry: 2000\ndata: ready');
    },
    cancel() { stop(); },
  });
  return new Response(stream, { headers: {
    'Content-Type': 'text/event-stream', 'Cache-Control': 'private, no-cache, no-store, no-transform',
    'X-Accel-Buffering': 'no',
  } });
}
