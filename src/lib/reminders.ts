import type { User } from '../types';
import { wordOfDay } from './questions';
import { getState, update } from './store';
import { dayKey } from './util';

export const canNotify = typeof window !== 'undefined' && 'Notification' in window;

async function show(title: string, body: string) {
  const options = { body, icon: './icon.svg', tag: 'bitbybit' };
  // Phones only allow notifications that come from the service worker.
  const worker = await navigator.serviceWorker?.getRegistration().catch(() => undefined);
  if (worker?.active) await worker.showNotification(title, options);
  else new Notification(title, options);
}
export async function askToNotify(): Promise<boolean> {
  return canNotify && (await Notification.requestPermission()) === 'granted';
}
export function shouldRemind(u: User, now: number): boolean {
  const d = new Date(now);
  const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  return u.settings.remind && u.reminded !== dayKey(now) && time >= u.settings.remindAt;
}
/** Checks the clock twice a minute while the app is open. */
export function startReminders(): () => void {
  const check = () => {
    const u = getState().user;
    const now = Date.now();
    if (!u || !canNotify || Notification.permission !== 'granted' || !shouldRemind(u, now)) return;
    const w = wordOfDay(u, now);
    const left = u.settings.goal - (u.days[dayKey(now)] ?? 0);
    update((d) => {
      d.reminded = dayKey(now);
    });
    const goal = left > 0 ? `${left} more answers for today's goal.` : "You reached today's goal!";
    show('Time for a little English', `Word of the day: ${w.word} = ${w.meaning}. ${goal}`).catch(console.error);
  };
  check();
  const timer = setInterval(check, 30_000);
  return () => clearInterval(timer);
}

/** A calendar file with a daily alarm. The calendar rings even when this app is closed. */
export function calendarFile(at: string, now: number): string {
  const day = dayKey(now).replaceAll('-', '');
  const stamp = new Date(now).toISOString().slice(0, 19).replace(/[-:]/g, '');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bit by Bit English//EN',
    'BEGIN:VEVENT',
    `UID:daily-${now}@bitbybit`,
    `DTSTAMP:${stamp}Z`,
    `DTSTART:${day}T${at.replace(':', '')}00`,
    'DURATION:PT10M',
    'RRULE:FREQ=DAILY',
    'SUMMARY:Practice English for 10 minutes',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Practice English',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
export function download(name: string, type: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
