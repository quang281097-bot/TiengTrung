const windows = new Map<string, { count: number; resetAt: number }>();

/** Giới hạn theo IP trong từng phút, tính riêng trên mỗi tiến trình máy chủ. */
export function allowRequest(headers: Headers | undefined, action: string, perMinute: number, now = Date.now()) {
  const ip = headers?.get('x-real-ip') || headers?.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const key = action + ':' + ip;
  if (windows.size > 5000) {
    windows.forEach((entry, id) => { if (entry.resetAt <= now) windows.delete(id); });
  }
  const entry = windows.get(key);
  if (!entry || entry.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  entry.count += 1;
  return entry.count <= perMinute;
}
