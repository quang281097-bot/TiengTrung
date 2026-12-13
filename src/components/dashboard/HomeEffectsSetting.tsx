'use client';

import { useEffect, useState } from 'react';

export default function HomeEffectsSetting() {
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isLocalOnly, setIsLocalOnly] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    let active = true;

    fetch('/api/profile/settings', { cache: 'no-store' })
      .then(async (response) => {
        if (response.status === 401 || response.status >= 500) {
          const storedValue = window.localStorage.getItem('dodo-home-effects-enabled');
          if (active) {
            setIsLocalOnly(true);
            if (storedValue === 'true' || storedValue === 'false') {
              setEffectsEnabled(storedValue === 'true');
            }
          }
          return;
        }
        const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? 'Không thể tải cài đặt.');
        if (typeof result.homeEffectsEnabled !== 'boolean') {
          throw new Error('Dữ liệu hiệu ứng trang chủ không hợp lệ.');
        }
        if (active) setEffectsEnabled(result.homeEffectsEnabled);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Không thể tải cài đặt.');
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function toggleEffects() {
    const nextValue = !effectsEnabled;
    setIsSaving(true);
    setError('');
    setStatus('');

    try {
      if (isLocalOnly) {
        window.localStorage.setItem('dodo-home-effects-enabled', String(nextValue));
        setEffectsEnabled(nextValue);
        setStatus('Đã lưu tùy chọn trên trình duyệt này.');
        window.dispatchEvent(new CustomEvent('dodo-home-effects-updated', { detail: nextValue }));
        return;
      }

      const response = await fetch('/api/profile/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ homeEffectsEnabled: nextValue }),
      });
      if (response.status === 401 || response.status >= 500) {
        window.localStorage.setItem('dodo-home-effects-enabled', String(nextValue));
        setIsLocalOnly(true);
        setEffectsEnabled(nextValue);
        setStatus('Đã lưu trên trình duyệt này; chưa đồng bộ với tài khoản.');
        window.dispatchEvent(new CustomEvent('dodo-home-effects-updated', { detail: nextValue }));
        return;
      }
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Không thể lưu cài đặt.');
      if (typeof result.homeEffectsEnabled !== 'boolean') {
        throw new Error('Phản hồi cài đặt không hợp lệ.');
      }

      setEffectsEnabled(result.homeEffectsEnabled);
      setStatus('Cài đặt đã được lưu.');
      window.dispatchEvent(
        new CustomEvent('dodo-home-effects-updated', { detail: result.homeEffectsEnabled }),
      );
    } catch (saveError: unknown) {
      setError(saveError instanceof Error ? saveError.message : 'Không thể lưu cài đặt.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="lx-card lx-settings-card" aria-labelledby="home-effects-title">
      <div className="lx-settings-heading">
        <div>
          <p className="lx-eyebrow">Giao diện</p>
          <h2 id="home-effects-title">Hiệu ứng trang chủ</h2>
        </div>
        <span className="lx-settings-badge">Tùy chỉnh</span>
      </div>

      <div className="lx-settings-option">
        <div className="lx-settings-option-copy">
          <strong>Hiệu ứng chuyển động và trang trí</strong>
          <p id="home-effects-description">
            Bật hoặc tắt hoa rơi, mây trôi và các chuyển động trên trang chủ.
          </p>
        </div>
        <button
          type="button"
          className={`lx-settings-switch${effectsEnabled ? ' is-on' : ''}`}
          role="switch"
          aria-label="Hiệu ứng trang chủ"
          aria-describedby="home-effects-description"
          aria-checked={effectsEnabled}
          disabled={isLoading || isSaving || Boolean(error)}
          onClick={toggleEffects}
        >
          <span className="lx-settings-switch-thumb" />
        </button>
      </div>

      <div className="lx-settings-feedback" aria-live="polite">
        {isLoading && <p role="status">Đang tải cài đặt…</p>}
        {!isLoading && isSaving && <p role="status">Đang lưu cài đặt…</p>}
        {!isLoading && !isSaving && status && <p className="is-success" role="status">{status}</p>}
        {!isLoading && error && (
          <p className="is-error" role="alert">
            {error} Tải lại trang để thử lại.
          </p>
        )}
        {!isLoading && isLocalOnly && (
          <p>
            Tùy chọn đang lưu trên trình duyệt này; chưa đồng bộ với tài khoản.
          </p>
        )}
      </div>
    </section>
  );
}
