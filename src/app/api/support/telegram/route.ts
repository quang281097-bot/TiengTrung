import { privateJson } from '../../../../lib/adminAccess';
import { getPool } from '../../../../lib/db';
import { handleSupportReply, verifySupportWebhook } from '../../../../lib/supportTelegram';

export async function POST(request: Request) {
  if (!verifySupportWebhook(request.headers.get('x-telegram-bot-api-secret-token'))) {
    return privateJson({ ok: false }, 403);
  }
  const pool = getPool();
  if (!pool) return privateJson({ ok: false }, 503);
  try {
    await handleSupportReply(pool, await request.json());
    return privateJson({ ok: true });
  } catch {
    return privateJson({ ok: false }, 500);
  }
}
