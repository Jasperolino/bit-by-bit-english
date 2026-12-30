import { describe, expect, it } from 'vitest';
import { cards, lessonById, path } from '../src/data/curriculum';
import {
  currentLevel, finishLesson, finishQuiz, isOpen, learnedWords, newUser, nextLesson, overall, recordAnswer, recordCard, streak, weakTopics,
} from '../src/lib/progress';
import { QUIZ_MODES, buildQuiz } from '../src/lib/questions';
import { calendarFile, shouldRemind } from '../src/lib/reminders';
import { chooseCards, grade } from '../src/lib/srs';
import { repair } from '../src/lib/store';
import { addDays, dayKey, plain } from '../src/lib/util';

const now = new Date(2026, 4, 15, 12).getTime();
const learner = () => newUser('u1', 'Test', 'es');

describe('flashcard repetition', () => {
  it('waits longer each time you know a card', () => {
    let time = now;
    let m = grade(undefined, true, time);
    for (const days of [1, 2, 4, 8, 16, 32, 32]) {
      expect(m.due).toBe(addDays(time, days));
      time = m.due;
      m = grade(m, true, time);
    }
  });
  it('does not move a card up when it is practiced early', () => {
    const m = grade(undefined, true, now);
    expect(grade(m, true, now)).toEqual({ ...m, seen: 2 });
  });
  it('brings a forgotten card back at once', () => {
    const m = grade(grade(grade(undefined, true, now), true, addDays(now, 1)), false, now);
    expect(m).toMatchObject({ box: 0, due: now, wrong: 1, seen: 3 });
  });
  it('shows difficult cards first, then ready cards, then new cards', () => {
    const [a, b, c, d] = cards;
    const memory = {
      [c.id]: { box: 0, due: now - 1, seen: 3, wrong: 3 },
      [b.id]: { box: 3, due: now - 1, seen: 3, wrong: 0 },
      [d.id]: { box: 3, due: now + 1e9, seen: 3, wrong: 0 },
    };
    expect(chooseCards([a, b, c, d], memory, now, 10).map((x) => x.id)).toEqual([c.id, b.id, a.id]);
  });
});

describe('progress', () => {
  it('opens lessons one after another', () => {
    const u = learner();
    expect(isOpen(u, path[0])).toBe(true);
    expect(isOpen(u, path[1])).toBe(false);
    finishLesson(u, path[0], 8, 10, now);
    expect(isOpen(u, path[1])).toBe(true);
    expect(nextLesson(u)?.id).toBe(path[1].id);
    expect(u.lessons[path[0].id].best).toBe(80);
    finishLesson(u, path[0], 5, 10, now);
    expect(u.lessons[path[0].id]).toMatchObject({ best: 80, times: 2 });
  });
  it('opens easier levels after the level check', () => {
    const u = learner();
    u.startLevel = 3;
    const first3 = path.findIndex((l) => l.level === 3);
    expect(isOpen(u, path[5])).toBe(true);
    expect(isOpen(u, path[first3])).toBe(true);
    expect(isOpen(u, path[first3 + 1])).toBe(false);
    expect(currentLevel(u)).toBe(3);
  });
  it('moves to the next level when a level is finished, and reaches 100%', () => {
    const u = learner();
    path.filter((l) => l.level === 1).forEach((l) => finishLesson(u, l, 1, 1, now));
    expect(currentLevel(u)).toBe(2);
    expect(u.badges.level).toBe(now);
    path.forEach((l) => finishLesson(u, l, 1, 1, now));
    expect(overall(u).percent).toBe(100);
    expect(nextLesson(u)).toBeUndefined();
  });
  it('counts learned words and gives badges', () => {
    const u = learner();
    finishLesson(u, lessonById.get('v-hello')!, 10, 10, now);
    expect(learnedWords(u)).toHaveLength(10);
    expect(u.badges.first).toBe(now);
    finishQuiz(u, 'daily', 8, 8, now);
    expect(u.badges.perfect).toBe(now);
    expect(u.daily[dayKey(now)]).toBe(100);
  });
  it('counts days in a row, and does not break before today is over', () => {
    const u = learner();
    for (const n of [-1, -2, -3]) u.days[dayKey(addDays(now, n))] = 5;
    expect(streak(u, now)).toBe(3);
    recordCard(u, cards[0].id, true, now);
    expect(streak(u, now)).toBe(4);
    expect(streak(u, addDays(now, 2))).toBe(0);
  });
  it('remembers a mistake until it is answered correctly', () => {
    const u = learner();
    const q = buildQuiz(u, 'grammar', 1, now)[0];
    recordAnswer(u, q, false, 'x', now);
    recordAnswer(u, q, false, 'x', now);
    expect(u.mistakes).toHaveLength(1);
    expect(u.cards[q.card!].box).toBe(0);
    expect(weakTopics(u)[0].lesson.id).toBe(q.topic);
    recordAnswer(u, q, true, q.answer, now);
    expect(u.mistakes).toHaveLength(0);
    expect(u.badges.fixer).toBe(now);
  });
});

describe('quizzes', () => {
  it('builds every kind of quiz at every level, with no repeats', () => {
    for (const level of [1, 2, 3, 4, 5, 6] as const) {
      const u = learner();
      u.startLevel = level;
      for (const mode of QUIZ_MODES) {
        for (const n of [5, 10]) {
          const qs = buildQuiz(u, mode, n, now);
          expect(qs.length, `${mode} level ${level}`).toBeGreaterThanOrEqual(5);
          expect(new Set(qs.map((q) => q.id)).size).toBe(qs.length);
        }
      }
    }
  });
  it('gives the same daily challenge all day and a new one tomorrow', () => {
    const u = learner();
    const ids = (t: number) => buildQuiz(u, 'daily', 8, t).map((q) => q.id).join();
    expect(ids(now)).toBe(ids(now + 3600_000));
    expect(ids(now)).not.toBe(ids(addDays(now, 1)));
    expect(buildQuiz(u, 'daily', 8, now).map((q) => q.kind)).toContain('order');
  });
});

it('repairs incomplete saves and refuses other files', () => {
  expect(repair({ hello: 1 })).toBeNull();
  expect(repair('text')).toBeNull();
  const u = repair({ id: 'a', name: 'B', lang: 'xx', lessons: { gone: {}, 'v-hello': { best: 1, times: 1, date: 1 } }, cards: [], settings: { goal: 40 } })!;
  expect(u.lang).toBe('en');
  expect(Object.keys(u.lessons)).toEqual(['v-hello']);
  expect(u.cards).toEqual({});
  expect(u.settings).toMatchObject({ goal: 40, theme: 'auto' });
});
it('reminds once a day, after the chosen time', () => {
  const u = learner();
  u.settings = { ...u.settings, remind: true, remindAt: '11:30' };
  expect(shouldRemind(u, now)).toBe(true);
  expect(shouldRemind(u, now - 3600_000)).toBe(false);
  u.reminded = dayKey(now);
  expect(shouldRemind(u, now)).toBe(false);
  expect(calendarFile('18:00', now)).toContain('DTSTART:20260515T180000');
});
it('ignores small differences in written answers', () => {
  expect(plain(' I’m  Happy! ')).toBe("i'm happy");
});
