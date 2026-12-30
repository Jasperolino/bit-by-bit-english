import { useSyncExternalStore } from 'react';

/** Chrome and Edge send this when the app can be installed. Other browsers do not have it. */
interface InstallEvent extends Event {
  prompt: () => Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let offer: InstallEvent | null = null;
let installed = false;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((f) => f());

if (typeof window !== 'undefined') {
  installed =
    window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    offer = e as InstallEvent;
    tell();
  });
  window.addEventListener('appinstalled', () => {
    offer = null;
    installed = true;
    tell();
  });
}
function subscribe(f: () => void) {
  listeners.add(f);
  return () => void listeners.delete(f);
}
export function useInstall() {
  const ready = useSyncExternalStore(subscribe, () => offer !== null);
  const done = useSyncExternalStore(subscribe, () => installed);
  return {
    ready,
    done,
    install: async () => {
      const event = offer;
      // The browser lets us ask only once with each event.
      offer = null;
      await event?.prompt();
      tell();
    },
  };
}
/** False when the app was opened from a downloaded file. */
export const isOnline = typeof window !== 'undefined' && window.location.protocol.startsWith('http');
