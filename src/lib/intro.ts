import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  window.addEventListener('intro:open', callback);
  return () => window.removeEventListener('intro:open', callback);
}

/** True once the intro has opened (or was skipped), so first-screen content can animate in behind it. */
export function useIntroReady() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.intro !== 'play',
    () => false
  );
}
