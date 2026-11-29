'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    const key = 'dodo_global_reload';
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      window.location.reload();
    }
  }, [error]);

  return (
    <html lang="vi">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#fffaf0', color: '#2f211a', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ padding: 28, maxWidth: 480, textAlign: 'center', background: '#ffffff', border: '1px solid #e5d7b8', borderRadius: 16 }}>
          <h2 style={{ margin: '0 0 10px' }}>Trang vừa được cập nhật mới</h2>
          <p style={{ margin: '0 0 18px', color: '#5b4639', lineHeight: 1.55 }}>
            Vui lòng tải lại để nhận phiên bản mới nhất của hệ thống.
          </p>
          <a
            href="/"
            style={{ display: 'inline-block', padding: '10px 20px', borderRadius: 10, background: '#700900', color: '#ffffff', textDecoration: 'none', fontWeight: 600 }}
          >
            Về Trang chủ
          </a>
        </div>
      </body>
    </html>
  );
}
