import type { Settings } from '../types';

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

// Some browsers load their voices a moment after the page opens.
if (canSpeak) speechSynthesis.getVoices();

function findVoice(accent: string): SpeechSynthesisVoice | undefined {
  const voices = speechSynthesis.getVoices();
  const same = (v: SpeechSynthesisVoice, tag: string) => v.lang.replace('_', '-').toLowerCase().startsWith(tag);
  const wanted = accent.toLowerCase();
  // A voice on the device also works without internet.
  return (
    voices.find((v) => same(v, wanted) && v.localService) ?? voices.find((v) => same(v, wanted)) ?? voices.find((v) => same(v, 'en'))
  );
}

/** Reads English text aloud. Returns false when this device cannot speak English. */
export function speak(text: string, s: Settings, slow = false, onEnd?: () => void): boolean {
  if (!canSpeak) return false;
  const voice = findVoice(s.accent);
  if (!voice && speechSynthesis.getVoices().length) return false;
  const u = new SpeechSynthesisUtterance(text.replace(/___/g, '…').replace(/[*→/]/g, ' '));
  u.lang = s.accent;
  if (voice) u.voice = voice;
  u.rate = slow ? 0.55 : s.speed === 'slow' ? 0.75 : 0.95;
  if (onEnd) u.onend = onEnd;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  return true;
}
export function stopSpeaking() {
  if (canSpeak) speechSynthesis.cancel();
}
