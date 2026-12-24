'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { refreshSupport, supportChange } from './SupportProvider';
import styles from './Support.module.css';

export function LiveInbox({ view }: { view: 'chat' | 'feedback' }) {
  const router = useRouter();
  useEffect(() => {
    function refresh(event: Event) {
      const kind = (event as CustomEvent).detail;
      if (kind === view || kind === 'ready' || (view === 'chat' && kind === 'read')) router.refresh();
    }
    window.addEventListener(supportChange, refresh);
    return () => window.removeEventListener(supportChange, refresh);
  }, [router, view]);
  return null;
}

export function ResolveFeedback({ id, resolved }: { id: string; resolved: boolean }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);
  async function toggle() {
    setSaving(true);
    setError(false);
    try {
      const response = await fetch('/api/support/feedback', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, resolved: !resolved }),
      });
      if (!response.ok) throw new Error();
      refreshSupport('feedback');
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  }
  return (
    <div className={styles.actions}>
      <span className={resolved ? styles.done : styles.waiting}>{resolved ? 'Đã xử lý' : 'Chờ xử lý'}</span>
      <button type="button" disabled={saving} className={styles.backLink} onClick={toggle}>
        {saving ? 'Đang lưu…' : resolved ? 'Mở lại' : 'Đánh dấu đã xử lý'}
      </button>
      {error && <span role="alert" className={styles.error}>Chưa lưu được. Vui lòng thử lại.</span>}
    </div>
  );
}
