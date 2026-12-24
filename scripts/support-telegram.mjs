// Run manually for a dedicated support bot after deploying the website.
const token = process.env.SUPPORT_TELEGRAM_BOT_TOKEN?.trim();
const admin = process.env.SUPPORT_TELEGRAM_ADMIN_ID?.trim();
const secret = process.env.SUPPORT_TELEGRAM_WEBHOOK_SECRET?.trim();

async function telegram(method, data = {}) {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
    signal: AbortSignal.timeout(10000),
  }).catch(() => null);
  const result = await response?.json().catch(() => null);
  if (!response?.ok || !result?.ok) throw new Error(`Telegram không chấp nhận ${method}. Kiểm tra cấu hình và kết nối.`);
  return result.result;
}

async function main() {
  if (!token || !/^\d+:[\w-]+$/.test(token) || !admin || !/^[1-9]\d+$/.test(admin)
    || !secret || !/^[\w-]{32,256}$/.test(secret)) {
    throw new Error('Thiếu hoặc sai cấu hình SUPPORT_TELEGRAM. Xem docs/support.md.');
  }
  if (!URL.canParse(process.argv[2])) throw new Error('Hãy truyền tên miền HTTPS của DoDo.');
  const site = new URL(process.argv[2]);
  if (site.protocol !== 'https:' || site.href !== site.origin + '/') {
    throw new Error('Địa chỉ phải là tên miền HTTPS, không kèm đường dẫn hoặc tham số.');
  }
  const url = site.origin + '/api/support/telegram';
  const previous = await telegram('getWebhookInfo');
  if (previous.url && previous.url !== url) {
    throw new Error('Bot đã kết nối với webhook khác. Hãy dùng bot riêng cho hỗ trợ DoDo.');
  }
  const chat = await telegram('getChat', { chat_id: admin });
  if (chat.type !== 'private' || String(chat.id) !== admin) throw new Error('Cần ID trò chuyện riêng của admin.');
  await telegram('setWebhook', { url, secret_token: secret, allowed_updates: ['message'] });
  const info = await telegram('getWebhookInfo');
  if (info.url !== url) throw new Error('Chưa xác nhận được webhook.');
  console.log('Đã đăng ký webhook hỗ trợ DoDo tại', url);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
