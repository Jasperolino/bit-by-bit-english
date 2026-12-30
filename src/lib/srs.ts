import type { Card, CardMemory } from '../types';
import { addDays } from './util';

/** Days to wait before a card comes back. Box 0 comes back at once. */
export const WAIT = [0, 1, 2, 4, 8, 16, 32];

export function grade(old: CardMemory | undefined, knew: boolean, now: number): CardMemory {
  const m = old ?? { box: 0, due: now, seen: 0, wrong: 0 };
  // Practicing early is fine, but only waiting and still knowing it moves a card up.
  if (old && knew && old.due > now) return { ...old, seen: old.seen + 1 };
  const box = knew ? Math.min(m.box + 1, WAIT.length - 1) : 0;
  return { box, due: knew ? addDays(now, WAIT[box]) : now, seen: m.seen + 1, wrong: m.wrong + (knew ? 0 : 1) };
}
export const isDue = (m: CardMemory | undefined, now: number) => !!m && m.due <= now;
export const isDifficult = (m: CardMemory | undefined) => !!m && m.wrong > 0 && m.box <= 2;

/** Cards you forget most often come first, then other cards that are ready, then new cards. */
export function chooseCards(cards: Card[], memory: Record<string, CardMemory>, now: number, limit: number): Card[] {
  const ready = cards
    .filter((c) => isDue(memory[c.id], now))
    .sort((a, b) => {
      const x = memory[a.id];
      const y = memory[b.id];
      return x.box - y.box || y.wrong / y.seen - x.wrong / x.seen || x.due - y.due;
    });
  const fresh = cards.filter((c) => !memory[c.id]).sort((a, b) => a.level - b.level);
  return [...ready, ...fresh].slice(0, limit);
}
