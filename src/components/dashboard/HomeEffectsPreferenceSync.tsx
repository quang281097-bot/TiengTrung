'use client';

import { useEffect } from 'react';

export default function HomeEffectsPreferenceSync({ isSignedIn }: { isSignedIn: boolean }) {
  useEffect(() => {
    if (isSignedIn) return;

    const home = document.querySelector('.dodo-home');
    if (!home) return;

    const applyPreference = (enabled: boolean) => {
      home.classList.toggle('is-effects-disabled', !enabled);
    };

    const storedValue = window.localStorage.getItem('dodo-home-effects-enabled');
    applyPreference(storedValue !== 'false');

    const handlePreferenceChange = (event: Event) => {
      const enabled = (event as CustomEvent<unknown>).detail;
      if (typeof enabled === 'boolean') applyPreference(enabled);
    };

    window.addEventListener('dodo-home-effects-updated', handlePreferenceChange);
    return () => window.removeEventListener('dodo-home-effects-updated', handlePreferenceChange);
  }, [isSignedIn]);

  return null;
}
