'use client';

import { useEffect, useState } from 'react';
import { pageTitles } from '../../data/homeData';

export default function NavigationStatus({ href }: { href?: string }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 8000);
    return () => window.clearTimeout(timer);
  }, []);

  const title = href && pageTitles[href.split(/[?#]/)[0]];
  return (
    <div className={`lx-navigation-status${href ? ' is-pending' : ''}`} role="status">
      <span className="lx-loading-spinner" aria-hidden="true" />
      <span>Đang tải {title || 'trang'}…</span>
      {slow && (
        <button type="button" onClick={() => href ? window.location.assign(href) : window.location.reload()}>
          {href ? 'Mở trực tiếp' : 'Tải lại trang'}
        </button>
      )}
    </div>
  );
}
