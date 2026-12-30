import type { Lang, Lesson, Level, Question, User } from '../types';
import { LEVELS, cardById, cards, lessonById, path } from '../data/curriculum';
import { allWords } from '../data/vocab';
import { grade, isDue } from './srs';
import { addDays, dayKey, percent } from './util';

export function newUser(id: string, name: string, lang: Lang): User {
  return {
    v: 1,
    id,
    name,
    lang,
    ready: false,
    startLevel: 1,
    lessons: {},
    cards: {},
    topics: {},
    days: {},
    quizzes: [],
    mistakes: [],
    notes: [],
    bookmarks: [],
    badges: {},
    daily: {},
    reminded: '',
    settings: {
      theme: 'auto',
      text: 'normal',
      accent: 'en-US',
      speed: 'normal',
      goal: 20,
      menus: 'native',
      translate: true,
      remind: false,
      remindAt: '18:00',
    },
  };
}

/* ---------- Reading progress ---------- */

export const isDone = (u: User, id: string) => !!u.lessons[id];

export function currentLevel(u: User): Level {
  return LEVELS.find((lv) => lv >= u.startLevel && path.some((l) => l.level === lv && !isDone(u, l.id))) ?? 6;
}
/** Levels below the start level are open. After that, each lesson opens the next one. */
export function isOpen(u: User, lesson: Lesson): boolean {
  if (lesson.level < u.startLevel || isDone(u, lesson.id)) return true;
  const before = path[path.findIndex((l) => l.id === lesson.id) - 1];
  return !before || before.level < u.startLevel || isDone(u, before.id);
}
export function nextLesson(u: User): Lesson | undefined {
  return path.find((l) => l.level >= u.startLevel && !isDone(u, l.id)) ?? path.find((l) => !isDone(u, l.id));
}
export function overall(u: User) {
  const mine = path.filter((l) => l.level >= u.startLevel || isDone(u, l.id));
  const done = mine.filter((l) => isDone(u, l.id)).length;
  return { done, total: mine.length, percent: percent(done, mine.length) };
}
export function levelProgress(u: User, level: Level) {
  const all = path.filter((l) => l.level === level);
  const done = all.filter((l) => isDone(u, l.id)).length;
  return { done, total: all.length, percent: percent(done, all.length) };
}
export const learnedWords = (u: User) => allWords.filter((w) => isDone(u, w.lesson) || (u.cards[w.id]?.box ?? 0) >= 2);
export const quizAverage = (u: User) =>
  u.quizzes.length ? Math.round(u.quizzes.reduce((s, q) => s + percent(q.right, q.total), 0) / u.quizzes.length) : null;

export function streak(u: User, now: number): number {
  let n = 0;
  // Today does not break the streak while the day is not over.
  let day = u.days[dayKey(now)] ? now : addDays(now, -1);
  while (u.days[dayKey(day)]) {
    n++;
    day = addDays(day, -1);
  }
  return n;
}
/** Lessons where recent answers were often wrong, weakest first. */
export function weakTopics(u: User): { lesson: Lesson; percent: number }[] {
  return Object.entries(u.topics)
    .filter(([id, a]) => lessonById.has(id) && a.length >= 2)
    .map(([id, a]) => ({ lesson: lessonById.get(id)!, percent: percent(a.reduce((x, y) => x + y, 0), a.length) }))
    .filter((t) => t.percent < 75)
    .sort((a, b) => a.percent - b.percent);
}
export const dueCount = (u: User, now: number) => cards.filter((c) => isDue(u.cards[c.id], now)).length;

/* ---------- Badges ---------- */

export interface Badge {
  id: string;
  name: string;
  how: string;
  test: (u: User, now: number) => boolean;
}
export const BADGES: Badge[] = [
  { id: 'first', name: 'First step', how: 'Finish 1 lesson', test: (u) => Object.keys(u.lessons).length >= 1 },
  { id: 'five', name: 'Good start', how: 'Finish 5 lessons', test: (u) => Object.keys(u.lessons).length >= 5 },
  { id: 'twenty', name: 'Strong learner', how: 'Finish 20 lessons', test: (u) => Object.keys(u.lessons).length >= 20 },
  { id: 'words25', name: '25 words', how: 'Learn 25 words', test: (u) => learnedWords(u).length >= 25 },
  { id: 'words100', name: '100 words', how: 'Learn 100 words', test: (u) => learnedWords(u).length >= 100 },
  { id: 'streak3', name: '3 days', how: 'Practice 3 days in a row', test: (u, now) => streak(u, now) >= 3 },
  { id: 'streak7', name: 'One full week', how: 'Practice 7 days in a row', test: (u, now) => streak(u, now) >= 7 },
  { id: 'perfect', name: 'All correct', how: 'Get every answer right in a quiz', test: (u) => u.quizzes.some((q) => q.total >= 5 && q.right === q.total) },
  { id: 'daily5', name: 'Challenger', how: 'Finish 5 daily challenges', test: (u) => Object.keys(u.daily).length >= 5 },
  { id: 'cards50', name: 'Card friend', how: 'Study 50 flashcards', test: (u) => Object.keys(u.cards).length >= 50 },
  { id: 'fixer', name: 'Mistake fixer', how: 'Get a question right after a mistake', test: (u) => !!u.badges.fixer },
  { id: 'level', name: 'Next level', how: 'Finish every lesson in one level', test: (u) => LEVELS.some((lv) => levelProgress(u, lv).percent === 100) },
];
function giveBadges(u: User, now: number) {
  for (const b of BADGES) if (!u.badges[b.id] && b.test(u, now)) u.badges[b.id] = now;
}

/* ---------- Changing progress. These functions change the user they are given. ---------- */

function countToday(u: User, now: number) {
  const d = dayKey(now);
  u.days[d] = (u.days[d] ?? 0) + 1;
}

export function recordAnswer(u: User, q: Question, right: boolean, given: string, now: number) {
  countToday(u, now);
  if (lessonById.has(q.topic)) u.topics[q.topic] = [...(u.topics[q.topic] ?? []), right ? 1 : 0].slice(-10);
  const wasWrong = u.mistakes.some((m) => m.q.id === q.id);
  u.mistakes = u.mistakes.filter((m) => m.q.id !== q.id);
  if (right && wasWrong) u.badges.fixer ??= now;
  if (!right) u.mistakes = [{ q, given, date: now }, ...u.mistakes].slice(0, 100);
  // A wrong answer brings the matching flashcard back at once.
  if (q.card && cardById.has(q.card) && (!right || !u.cards[q.card])) {
    u.cards[q.card] = grade(u.cards[q.card], right, now);
  }
  giveBadges(u, now);
}
export function recordCard(u: User, cardId: string, knew: boolean, now: number) {
  countToday(u, now);
  u.cards[cardId] = grade(u.cards[cardId], knew, now);
  giveBadges(u, now);
}
export function finishLesson(u: User, lesson: Lesson, right: number, total: number, now: number) {
  const old = u.lessons[lesson.id];
  u.lessons[lesson.id] = { best: Math.max(old?.best ?? 0, percent(right, total)), times: (old?.times ?? 0) + 1, date: now };
  if (lesson.kind === 'vocab') for (const w of lesson.words) u.cards[w.id] ??= grade(undefined, true, now);
  giveBadges(u, now);
}
export function finishQuiz(u: User, mode: string, right: number, total: number, now: number) {
  u.quizzes = [...u.quizzes, { date: now, mode, right, total }].slice(-200);
  if (mode === 'daily') u.daily[dayKey(now)] ??= percent(right, total);
  giveBadges(u, now);
}
