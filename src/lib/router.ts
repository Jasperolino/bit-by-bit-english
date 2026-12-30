import { useSyncExternalStore } from 'react';

/** Addresses look like #/lesson/v-hello, so the app also works when opened as a plain file. */
const getHash = () => window.location.hash.replace(/^#\/?/, '');
function subscribe(f: () => void) {
  window.addEventListener('hashchange', f);
  return () => window.removeEventListener('hashchange', f);
}
export function useRoute(): string[] {
  return useSyncExternalStore(subscribe, getHash).split('/').map(decodeURIComponent);
}
export function go(to: string) {
  window.location.hash = `#/${to}`;
}
