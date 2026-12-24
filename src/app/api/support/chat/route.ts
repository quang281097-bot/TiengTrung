import { checkJsonMutation, privateJson } from '../../../../lib/adminAccess';
import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';
import {
  addSupportMessage, listSupportMessages, parseSupportMessage, readSupportMessages, supportCursor, userIdPattern,
} from '../../../../lib/support';
import { notifySupport } from '../../../../lib/supportTelegram';

export const dynamic = 'force-dynamic';

async function getChat(request: Request) {
  const user = await getSessionUser();
  if (!user) return { error: privateJson({ error: 'Vui lòng đăng nhập để chat với DoDo.' }, 401) };
  const params = new URL(request.url).searchParams;
  const target = params.get('user');
  if (target !== null && user.role !== 'admin') {
    return { error: privateJson({ error: 'Bạn chỉ có thể mở cuộc trò chuyện của mình.' }, 403) };
  }
  if (target !== null && !userIdPattern.test(target)) {
    return { error: privateJson({ error: 'Cuộc trò chuyện không hợp lệ.' }, 400) };
  }
  const pool = getPool();
  if (!pool) return { error: privateJson({ error: 'Dịch vụ chat chưa sẵn sàng.' }, 503) };
  return { pool, params, name: user.displayName, userId: target ?? user.id, role: target === null ? 'learner' as const : 'admin' as const };
}

export async function GET(request: Request) {
  const chat = await getChat(request);
  if (chat.error) return chat.error;
  const cursor = chat.params.get('before');
  const before = supportCursor(cursor);
  if (cursor !== null && !before) {
    return privateJson({ error: 'Mốc tin nhắn không hợp lệ.' }, 400);
  }
  try {
    return privateJson(await listSupportMessages(chat.pool, chat.userId, before));
  } catch (error) {
    console.error('[support] Không tải được chat:', error);
    return privateJson({ error: 'Chưa tải được tin nhắn. Vui lòng thử lại.' }, 500);
  }
}

export async function POST(request: Request) {
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const chat = await getChat(request);
  if (chat.error) return chat.error;
  const input = parseSupportMessage(await request.json().catch(() => null));
  if (!input) return privateJson({ error: 'Vui lòng nhập nội dung tin nhắn hợp lệ.' }, 400);
  try {
    const sent = await addSupportMessage(chat.pool, chat.userId, chat.role, input);
    if (!sent) return privateJson({ error: 'Không tìm thấy cuộc trò chuyện.' }, 404);
    if (chat.role === 'learner' && sent.id) {
      await notifySupport(chat.pool, `💬 DoDo · ${chat.name.slice(0, 80)}\n\n${input.message}\n\nDùng Trả lời để nhắn cho học viên.`, sent.id);
    }
    return privateJson({ ok: true });
  } catch (error) {
    console.error('[support] Không gửi được tin nhắn:', error);
    return privateJson({ error: 'Chưa gửi được tin nhắn. Vui lòng thử lại.' }, 500);
  }
}

export async function PATCH(request: Request) {
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const chat = await getChat(request);
  if (chat.error) return chat.error;
  const body = await request.json().catch(() => null);
  const through = typeof body?.through === 'string' && supportCursor(body.through);
  if (!through) return privateJson({ error: 'Mốc tin nhắn không hợp lệ.' }, 400);
  await readSupportMessages(chat.pool, chat.userId, chat.role, through);
  return privateJson({ ok: true });
}
