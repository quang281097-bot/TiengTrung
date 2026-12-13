'use client';

import { useEffect } from 'react';

export default function HomeEffectsPreferenceSync({ isSignedIn }: { isSignedIn: boolean }) {
  useEffect(() => {
    const home = document.querySelector('.dodo-home');
    if (!isSignedIn && home) {
      const storedValue = window.localStorage.getItem('dodo-home-effects-enabled');
      home.classList.toggle('is-effects-disabled', storedValue === 'false');
    }

    const handlePreferenceChange = (event: Event) => {
      const enabled = (event as CustomEvent<unknown>).detail;
      if (typeof enabled === 'boolean') home?.classList.toggle('is-effects-disabled', !enabled);
    };

    window.addEventListener('dodo-home-effects-updated', handlePreferenceChange);
    return () => window.removeEventListener('dodo-home-effects-updated', handlePreferenceChange);
  }, [isSignedIn]);

  return null;
}
