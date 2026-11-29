'use client';

import { useEffect } from 'react';

export default function LearnError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    const msg = `${error.name ?? ''} ${error.message ?? ''}`;
    if (
      msg.includes('ChunkLoadError') ||
      msg.includes('Loading chunk') ||
      msg.includes('Failed to fetch dynamically imported module')
    ) {
      const key = `dodo_err_reload_${window.location.pathname}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, '1');
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <section className="lx-card" style={{ padding: '28px 24px', maxWidth: 560, margin: '24px auto', textAlign: 'center' }}>
      <h2 className="lx-card-title" style={{ marginBottom: 8 }}>
        Đang đồng bộ phiên bản mới của trang
      </h2>
      <p style={{ color: 'var(--lx-ink-soft)', marginBottom: 18, lineHeight: 1.6 }}>
        Trang vừa được cập nhật hoặc kết nối tạm gián đoạn. Bạn bấm tải lại bên dưới để tiếp tục nhé.
      </p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <button type="button" className="lx-button" onClick={() => window.location.reload()}>
          Tải lại trang
        </button>
        <button type="button" className="lx-button lx-button-ghost" onClick={() => reset()}>
          Thử lại ngay
        </button>
      </div>
    </section>
  );
}
