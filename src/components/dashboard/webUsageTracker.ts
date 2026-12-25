const IDLE_MS = 5 * 60_000;
const REPORT_MS = 30_000;
const interactions = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'] as const;

export function startWebUsage(sessionId: string) {
  let start = document.hidden ? null : Date.now();
  let lastActivity = start ?? 0;

  async function flush() {
    if (start === null) return;
    const now = Date.now();
    const end = Math.min(now, lastActivity + IDLE_MS);
    const seconds = Math.floor((end - start) / 1000);
    // Giữ phần lẻ giữa các lần gửi, bỏ khoảng máy ngủ hoặc đồng hồ thay đổi.
    if (seconds < 0 || seconds > 40) {
      start = null;
      return;
    }
    start = now >= lastActivity + IDLE_MS ? null : start + seconds * 1000;
    if (!seconds) return;
    try {
      const response = await fetch('/api/web-usage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Session-Id': sessionId },
        body: JSON.stringify({ seconds }),
        keepalive: true,
      });
      if (response.status === 401 || response.status === 403) {
        start = null;
        stop();
      } else if (!response.ok) console.warn('[web-usage]', response.status);
    } catch {
      // Gửi lại khoảng cũ có thể cộng trùng khi kết nối được khôi phục.
    }
  }

  function activity() {
    if (document.hidden) return;
    const now = Date.now();
    if (now - lastActivity >= IDLE_MS) void flush();
    start ??= now;
    lastActivity = now;
  }

  function pause() {
    void flush();
    start = null;
  }

  function visibility() {
    if (document.hidden) pause();
    else activity();
  }

  const timer = window.setInterval(flush, REPORT_MS);
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', activity);
  for (const event of interactions) window.addEventListener(event, activity, { capture: true, passive: true });

  function stop() {
    window.clearInterval(timer);
    document.removeEventListener('visibilitychange', visibility);
    window.removeEventListener('pagehide', pause);
    window.removeEventListener('pageshow', activity);
    for (const event of interactions) window.removeEventListener(event, activity, true);
    pause();
  }

  return { flush, stop };
}
