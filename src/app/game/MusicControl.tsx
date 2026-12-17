'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const storageKey = 'dodo:game-music';

export const MusicContext = createContext({
  enabled: true,
  toggle: () => {},
  quiet: false,
  setQuiet: (_quiet: boolean) => {},
});

export function MusicProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(true);
  const [quiet, setQuiet] = useState(false);
  useEffect(() => {
    try {
      setEnabled(localStorage.getItem(storageKey) !== 'off');
    } catch { /* Device storage is optional. */ }
  }, []);

  function toggle() {
    setEnabled(!enabled);
    try {
      localStorage.setItem(storageKey, enabled ? 'off' : 'on');
    } catch { /* Keep the setting in memory for this visit. */ }
  }

  return <MusicContext.Provider value={{ enabled, toggle, quiet, setQuiet }}>{children}</MusicContext.Provider>;
}

export function MusicControl({ className, label = false }: { className?: string; label?: boolean }) {
  const { enabled, toggle } = useContext(MusicContext);
  return (
    <button type="button" role="switch" aria-label="Nhạc nền" aria-checked={enabled}
      className={className} title={enabled ? 'Tắt nhạc nền' : 'Bật nhạc nền'} onClick={toggle}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18V5l12-3v13M9 9l12-3" />
        <ellipse cx="6" cy="18.5" rx="3" ry="2.5" />
        <ellipse cx="18" cy="15.5" rx="3" ry="2.5" />
        {!enabled && <path d="M2 2l20 20" />}
      </svg>
      {label && <>Nhạc nền <b>{enabled ? 'Bật' : 'Tắt'}</b></>}
    </button>
  );
}
