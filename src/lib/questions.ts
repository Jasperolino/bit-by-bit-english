import type { GrammarLesson, Lang, Lesson, Question, ReadingLesson, SentenceLesson, TalkLesson, User, VocabLesson, Word } from '../types';
import { lessonById, path } from '../data/curriculum';
import { allWords } from '../data/vocab';
import { currentLevel, isDone, isOpen } from './progress';
import { dayKey, seeded, shuffle, type Rng } from './util';

export const NATIVE_LANGS: Exclude<Lang, 'en'>[] = ['es', 'tl', 'pt', 'fr', 'id', 'ar'];
export function translate(tr: string[] | undefined, lang: Lang): string | undefined {
  return lang === 'en' || !tr ? undefined : tr[NATIVE_LANGS.indexOf(lang)];
}

/* ---------- Single questions ---------- */

export type WordTask = 'meaning' | 'which' | 'listen' | 'type';

export function wordQuestion(w: Word, task: WordTask, lang: Lang, rng: Rng): Question {
  const lesson = lessonById.get(w.lesson) as VocabLesson;
  const own = translate(w.tr, lang);
  // Beginners see meanings in their own language. Later, meanings are in English.
  const useOwn = !!own && lesson.level <= 2;
  const meaningOf = (x: Word) => (useOwn ? translate(x.tr, lang)! : x.meaning);
  // Two English words can share one translation. Never offer both, or two answers would be right.
  const others = shuffle(
    lesson.words.filter((x) => x.id !== w.id && meaningOf(x) !== meaningOf(w) && (!own || translate(x.tr, lang) !== own)),
    rng,
  );
  const three = (get: (x: Word) => string) => [...new Set(others.map(get))].slice(0, 3);
  const base = {
    id: `word:${w.id}:${task}`,
    topic: w.lesson,
    card: w.id,
    why: `“${w.word}” means: ${w.meaning}${own ? ` (${own})` : ''}. Example: ${w.example}`,
  };
  if (task === 'meaning') {
    const answer = meaningOf(w);
    return { ...base, kind: 'choice', task: 'whatMean', prompt: w.word, say: w.word, answer, options: shuffle([answer, ...three(meaningOf)], rng) };
  }
  const options = shuffle([w.word, ...three((x) => x.word)], rng);
  const picture = lesson.visual ? w.picture : undefined;
  if (task === 'which') {
    return { ...base, kind: 'choice', task: 'whichWord', prompt: picture ? '' : meaningOf(w), picture, answer: w.word, options };
  }
  if (task === 'listen') {
    return { ...base, kind: 'choice', task: 'listenChoose', prompt: '', say: w.word, answer: w.word, options };
  }
  const hint = w.word
    .split(' ')
    .map((part) => part[0] + ' _'.repeat(part.length - 1))
    .join('   ');
  return { ...base, kind: 'type', task: 'typeWord', prompt: `${meaningOf(w)}\n${hint}`, picture, say: w.word, answer: w.word };
}

export function orderQuestion(lesson: SentenceLesson, i: number, rng: Rng): Question {
  const s = lesson.sentences[i];
  const answer = s.text.slice(0, -1);
  const words = answer.split(' ');
  let mixed = shuffle(words, rng);
  while (mixed.join(' ') === answer) mixed = shuffle(words, rng);
  return {
    id: `order:${lesson.id}:${i}`,
    kind: 'order',
    task: 'arrange',
    prompt: '',
    answer,
    also: s.also,
    words: mixed,
    end: s.text.slice(-1),
    why: s.why,
    topic: lesson.id,
    card: `sentences:${s.text}`,
  };
}
export function dictation(lesson: SentenceLesson, i: number): Question {
  const s = lesson.sentences[i];
  return {
    id: `write:${lesson.id}:${i}`,
    kind: 'type',
    task: 'typeHear',
    prompt: '',
    say: s.text,
    answer: s.text,
    why: s.why,
    topic: lesson.id,
    card: `sentences:${s.text}`,
  };
}
/** Mixes the answers, and links grammar questions to their flashcard. */
export function ready(q: Question, rng: Rng): Question {
  return {
    ...q,
    options: q.options && shuffle(q.options, rng),
    card: q.card ?? (lessonById.get(q.topic)?.kind === 'grammar' ? `grammar:${q.topic}` : undefined),
  };
}

/* ---------- Lessons ---------- */

export type Step =
  | { t: 'word'; word: Word }
  | { t: 'rule' | 'tip'; lesson: GrammarLesson }
  | { t: 'pattern'; lesson: SentenceLesson }
  | { t: 'read'; lesson: ReadingLesson }
  | { t: 'talk' | 'phrases' | 'roleplay'; lesson: TalkLesson }
  | { t: 'q'; q: Question; story?: ReadingLesson; again?: boolean };

/** Learn a little, then practice it right away. */
export function lessonSteps(lesson: Lesson, lang: Lang, rng: Rng = Math.random): Step[] {
  const ask = (q: Question, story?: ReadingLesson): Step => ({ t: 'q', q, story });
  switch (lesson.kind) {
    case 'vocab': {
      const tasks: WordTask[] = lesson.visual
        ? ['which', 'listen', 'meaning', 'which', 'type']
        : ['meaning', 'which', 'listen', 'meaning', 'type'];
      return [lesson.words.slice(0, 5), lesson.words.slice(5)].flatMap((group) => [
        ...group.map((word): Step => ({ t: 'word', word })),
        ...shuffle(group, rng).map((w, i) => ask(wordQuestion(w, tasks[i], lang, rng))),
      ]);
    }
    case 'grammar': {
      const qs = lesson.questions.map((q) => ask(ready(q, rng)));
      return [{ t: 'rule', lesson }, ...qs.slice(0, 2), { t: 'tip', lesson }, ...qs.slice(2)];
    }
    case 'sentence':
      return [
        { t: 'pattern', lesson },
        ...lesson.sentences.map((_, i) => ask(orderQuestion(lesson, i, rng))),
        ask(dictation(lesson, 0)),
        ask(dictation(lesson, 2)),
      ];
    case 'reading':
      return [{ t: 'read', lesson }, ...lesson.questions.map((q) => ask(ready(q, rng), lesson))];
    case 'talk':
      return [
        { t: 'talk', lesson },
        { t: 'phrases', lesson },
        ...lesson.questions.map((q) => ask(ready(q, rng))),
        { t: 'roleplay', lesson },
      ];
  }
}

/* ---------- Quizzes ---------- */

export const QUIZ_MODES = ['choice', 'blanks', 'order', 'vocab', 'grammar', 'listen', 'random'] as const;
export type QuizMode = (typeof QUIZ_MODES)[number] | 'daily' | 'mistakes';

function isWeak(u: User, topic: string) {
  const a = u.topics[topic];
  return !!a?.length && a.reduce((x, y) => x + y, 0) / a.length < 0.75;
}
/** Picks at random, but topics that are difficult for this learner come up more often. */
function pick(u: User, list: Question[], n: number, rng: Rng): Question[] {
  return list
    .map((q) => ({ q, key: rng() * (isWeak(u, q.topic) ? 2.5 : 1) }))
    .sort((a, b) => b.key - a.key)
    .slice(0, n)
    .map((x) => x.q);
}
/** Finished lessons, or everything up to the current level when too few are finished. */
function studied<T extends Lesson>(u: User, kind: T['kind'], enough: number): T[] {
  const all = path.filter((l) => l.kind === kind) as T[];
  const done = all.filter((l) => isDone(u, l.id));
  if (done.length >= enough) return done;
  const level = currentLevel(u);
  return all.filter((l) => l.level <= level || isOpen(u, l));
}

export function buildQuiz(u: User, mode: QuizMode, count: number, now: number): Question[] {
  // Everyone gets a new daily challenge each day, and it stays the same all day.
  const rng = mode === 'daily' ? seeded(`${u.id}|${dayKey(now)}`) : Math.random;
  const words = () => studied<VocabLesson>(u, 'vocab', 2).flatMap((l) => l.words);
  const ask = (list: Word[], task: WordTask) => list.map((w) => wordQuestion(w, task, u.lang, rng));
  const grammar = () => studied<GrammarLesson>(u, 'grammar', 4).flatMap((l) => l.questions);
  const orders = () => studied<SentenceLesson>(u, 'sentence', 3).flatMap((l) => l.sentences.map((_, i) => orderQuestion(l, i, rng)));
  const mix = (list: Question[]) => list.map((q) => ready(q, rng));
  const half = Math.ceil(count / 2);

  switch (mode) {
    case 'vocab':
      return pick(u, ask(words(), 'meaning'), count, rng);
    case 'choice':
      return shuffle([...pick(u, ask(words(), 'meaning'), half, rng), ...mix(pick(u, grammar(), count - half, rng))], rng);
    case 'blanks':
      return mix(pick(u, grammar().filter((q) => q.task === 'fillBlank'), count, rng));
    case 'grammar':
      return mix(pick(u, grammar(), count, rng));
    case 'order':
      return pick(u, orders(), count, rng);
    case 'listen':
      return shuffle(words(), rng)
        .slice(0, count)
        .map((w, i) => wordQuestion(w, i % 3 === 2 ? 'type' : 'listen', u.lang, rng));
    case 'random': {
      const level = currentLevel(u);
      const tasks: WordTask[] = ['meaning', 'which', 'listen', 'type'];
      return shuffle(allWords.filter((w) => lessonById.get(w.lesson)!.level <= level), rng)
        .slice(0, count)
        .map((w, i) => wordQuestion(w, tasks[i % tasks.length], u.lang, rng));
    }
    case 'daily':
      return [...pick(u, ask(words(), 'meaning'), 3, rng), ...mix(pick(u, grammar(), 3, rng)), ...pick(u, orders(), 2, rng)];
    case 'mistakes':
      return mix(u.mistakes.slice(0, count).map((m) => m.q));
  }
}
/** The same word all day, chosen from this learner's level. */
export function wordOfDay(u: User, now: number): Word {
  const level = currentLevel(u);
  const list = allWords.filter((w) => lessonById.get(w.lesson)!.level === level);
  return list[Math.floor(seeded(`word|${dayKey(now)}`)() * list.length)];
}
