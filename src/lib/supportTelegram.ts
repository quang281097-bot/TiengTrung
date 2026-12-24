import { createHash, timingSafeEqual } from 'node:crypto';
import type { Pool } from 'pg';

import { addSupportMessage, readSupportMessages } from './support';
import { supportMessageLimit } from '../data/support';

function config() {
  const token = process.env.SUPPORT_TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.SUPPORT_TELEGRAM_ADMIN_ID?.trim();
  const secret = process.env.SUPPORT_TELEGRAM_WEBHOOK_SECRET?.trim();
  if (!token || !/^\d+:[\w-]+$/.test(token) || !chat || !/^[1-9]\d+$/.test(chat)
    || !secret || !/^[\w-]{32,256}$/.test(secret)) return null;
  return { token, chat, secret, bot: token.split(':')[0] };
}

// Delivery is optional. A Telegram outage must not lose a message already saved on the website.
export async function notifySupport(pool: Pool, text: string, messageId?: string) {
  const settings = config();
  if (!settings) return;
  try {
    const response = await fetch(`https://api.telegram.org/bot${settings.token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: settings.chat, text, link_preview_options: { is_disabled: true },
        protect_content: true,
      }),
      signal: AbortSignal.timeout(4000),
    });
    const data = await response.json();
    if (!response.ok || !data.ok || !Number.isSafeInteger(data.result?.message_id)) throw new Error();
    if (messageId) {
      await pool.query(
        `UPDATE tin_nhan_ho_tro SET telegram_chat_id = $2, telegram_message_id = $3
         WHERE id = $1 AND sender_role = 'learner'`,
        [messageId, settings.chat, data.result.message_id],
      );
    }
  } catch {
    // Never log the fetch URL (it contains the bot token) or private chat content.
    console.error('[support] Không chuyển được thông báo tới Telegram.');
  }
}

export function verifySupportWebhook(header: string | null) {
  const settings = config();
  if (!settings || !header) return false;
  const provided = Buffer.from(header);
  const expected = Buffer.from(settings.secret);
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

type Update = {
  message?: {
    message_id?: number; chat?: { id?: number; type?: string }; from?: { id?: number }; text?: string;
    reply_to_message?: { message_id?: number; from?: { id?: number } };
  };
};

export async function handleSupportReply(pool: Pool, update: Update | null) {
  const settings = config();
  const msg = update?.message;
  const reply = msg?.reply_to_message;
  if (!settings || !msg || msg.chat?.type !== 'private' || String(msg.chat.id) !== settings.chat
    || String(msg.from?.id) !== settings.chat || String(reply?.from?.id) !== settings.bot
    || !Number.isSafeInteger(reply?.message_id) || !Number.isSafeInteger(msg.message_id)) return;
  const text = typeof msg.text === 'string' ? msg.text.trim() : '';
  if (!text || text.length > supportMessageLimit || text.includes('\0')) {
    await notifySupport(pool, 'Chưa gửi. Hãy trả lời bằng văn bản từ 1 đến 2.000 ký tự.');
    return;
  }
  const { rows } = await pool.query<{ id: string; user_id: string }>(
    `SELECT id, user_id FROM tin_nhan_ho_tro WHERE telegram_chat_id = $1 AND telegram_message_id = $2
     AND sender_role = 'learner'`,
    [settings.chat, reply?.message_id],
  );
  if (!rows.length) {
    await notifySupport(pool, 'Không tìm thấy cuộc trò chuyện. Hãy dùng chức năng Trả lời trên thông báo tin nhắn của học viên.');
    return;
  }
  const requestId = createHash('sha256').update(`telegram:${settings.bot}:${settings.chat}:${msg.message_id}`)
    .digest('hex').slice(0, 32);
  await addSupportMessage(pool, rows[0].user_id, 'admin', { message: text, requestId });
  await readSupportMessages(pool, rows[0].user_id, 'admin', rows[0].id);
}
