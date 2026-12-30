import { describe, expect, it } from 'vitest';
import { LEVELS, cardById, cards, lessonById, path } from '../src/data/curriculum';
import { grammarLessons } from '../src/data/grammar';
import { placement, readingLessons, sentenceLessons, talkLessons } from '../src/data/practice';
import { allWords, vocabLessons } from '../src/data/vocab';
import { uiStrings } from '../src/lib/i18n';
import { NATIVE_LANGS, lessonSteps, wordQuestion, type WordTask } from '../src/lib/questions';
import type { Lang, Question } from '../src/types';
import { plain, seeded } from '../src/lib/util';

const langs: Lang[] = ['en', ...NATIVE_LANGS];

function checkQuestion(q: Question) {
  expect(q.why, q.id).toBeTruthy();
  expect(q.answer, q.id).toBeTruthy();
  expect(uiStrings.has(q.task), q.task).toBe(true);
  if (q.kind === 'choice') {
    expect(q.options, q.id).toHaveLength(4);
    expect(new Set(q.options!.map((o) => o.trim())).size, `${q.id}: ${q.options}`).toBe(4);
    expect(q.options, q.id).toContain(q.answer);
    expect(q.options!.every(Boolean), q.id).toBe(true);
  }
  if (q.kind === 'order') expect([...q.words!].sort()).toEqual(q.answer.split(' ').sort());
}

describe('lessons', () => {
  it('puts every lesson in the path exactly once', () => {
    expect(new Set(path.map((l) => l.id)).size).toBe(path.length);
    expect(path.length).toBe(lessonById.size);
  });
  it('keeps every lesson in the level it was written for', () => {
    const levels = path.map((l) => l.level);
    expect(levels).toEqual([...levels].sort());
    for (const lv of LEVELS) expect(levels.filter((x) => x === lv).length).toBeGreaterThan(5);
  });
  it('has complete words', () => {
    for (const l of vocabLessons) expect(l.words, l.id).toHaveLength(10);
    for (const w of allWords) {
      expect(w.tr, w.id).toHaveLength(6);
      expect([w.word, w.picture, w.sound, w.meaning, w.example, ...w.tr].every(Boolean), w.id).toBe(true);
    }
  });
  it('has complete grammar lessons', () => {
    for (const g of grammarLessons) {
      expect(g.tr, g.id).toHaveLength(6);
      expect(g.questions, g.id).toHaveLength(5);
      expect(g.tip.why, g.id).toBeTruthy();
      for (const e of g.examples) expect((e.match(/\*/g) ?? []).length % 2, e).toBe(0);
      g.questions.forEach(checkQuestion);
    }
  });
  it('has complete stories, conversations and level check', () => {
    for (const r of [...readingLessons, ...talkLessons]) {
      expect(r.questions, r.id).toHaveLength(4);
      r.questions.forEach(checkQuestion);
    }
    for (const r of readingLessons) for (const h of r.help) expect(h.every(Boolean) && h.length === 2, r.id).toBe(true);
    for (const t of talkLessons) for (const p of t.phrases) expect(p.every(Boolean) && p.length === 2, t.id).toBe(true);
    for (const lv of LEVELS) {
      expect(placement[lv]).toHaveLength(3);
      placement[lv].forEach(checkQuestion);
    }
  });
  it('ends every sentence with punctuation and gives real alternatives', () => {
    for (const s of sentenceLessons) {
      for (const x of s.sentences) {
        expect(x.text, x.text).toMatch(/[.?!]$/);
        for (const a of x.also) expect(plain(a).split(' ').sort()).toEqual(plain(x.text).split(' ').sort());
      }
    }
  });
});

describe('questions built from words', () => {
  it('always has four different answers and one that is right, in every language', () => {
    const rng = seeded('test');
    for (const lang of langs)
      for (const w of allWords)
        for (const task of ['meaning', 'which', 'listen', 'type'] as WordTask[]) checkQuestion(wordQuestion(w, task, lang, rng));
  });
  it('never offers another word with the same translation', () => {
    const rng = seeded('test');
    for (const lang of NATIVE_LANGS) {
      const i = NATIVE_LANGS.indexOf(lang);
      for (const w of allWords) {
        const q = wordQuestion(w, 'which', lang, rng);
        const same = allWords.filter((x) => x.lesson === w.lesson && x.id !== w.id && x.tr[i] === w.tr[i]);
        for (const x of same) expect(q.options, `${lang} ${w.id}`).not.toContain(x.word);
      }
    }
  });
  it('builds every lesson and links each question to a real flashcard', () => {
    for (const l of path)
      for (const lang of langs)
        for (const s of lessonSteps(l, lang))
          if (s.t === 'q') {
            checkQuestion(s.q);
            expect(lessonById.has(s.q.topic)).toBe(true);
            if (s.q.card) expect(cardById.has(s.q.card), s.q.card).toBe(true);
          }
  });
});

it('has unique flashcards in all six decks', () => {
  expect(cardById.size).toBe(cards.length);
  for (const d of ['vocab', 'grammar', 'expressions', 'verbs', 'sentences', 'confused']) {
    expect(cards.filter((c) => c.deck === d).length).toBeGreaterThan(9);
  }
  for (const c of cards) expect(c.back && c.example && c.say && c.level, c.id).toBeTruthy();
});
it('translates every menu text', () => {
  for (const [key, row] of uiStrings) {
    expect(row, key).toHaveLength(7);
    expect(row.every(Boolean), key).toBe(true);
  }
});
