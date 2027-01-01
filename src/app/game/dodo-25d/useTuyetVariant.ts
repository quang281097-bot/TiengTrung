import { useSyncExternalStore } from 'react';

// Visual preference only. Never mutate the story save, purchases or hairstyle.
const key = 'dodo-city:tuyet-3d';
const changed = 'dodo:tuyet-change';
let inMemory: 1 | 2 | undefined;

function readVariant(): 1 | 2 {
  if (inMemory) return inMemory;
  try { return window.localStorage.getItem(key) === '1' ? 1 : 2; }
  catch { return 2; }
}

function subscribe(refresh: () => void) {
  window.addEventListener(changed, refresh);
  window.addEventListener('storage', refresh);
  return () => {
    window.removeEventListener(changed, refresh);
    window.removeEventListener('storage', refresh);
  };
}

export function selectTuyet(id: 1 | 2) {
  try {
    window.localStorage.setItem(key, String(id));
    inMemory = undefined;
  } catch { inMemory = id; }
  window.dispatchEvent(new Event(changed));
}

export function useTuyetVariant() {
  return useSyncExternalStore(subscribe, readVariant, () => 2 as const);
}

