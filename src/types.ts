export type Lang = 'en' | 'es' | 'tl' | 'pt' | 'fr' | 'id' | 'ar';
export type Level = 1 | 2 | 3 | 4 | 5 | 6;
export type LessonKind = 'vocab' | 'grammar' | 'sentence' | 'reading' | 'talk';

/** Text in each native language, in the order of NATIVE_LANGS. */
export type Translations = string[];

export interface Word {
  id: string;
  lesson: string;
  word: string;
  picture: string;
  sound: string;
  meaning: string;
  example: string;
  tr: Translations;
}

interface LessonBase {
  id: string;
  level: Level;
  title: string;
}
export interface VocabLesson extends LessonBase {
  kind: 'vocab';
  /** True when the picture alone clearly shows the word. */
  visual: boolean;
  words: Word[];
}
export interface GrammarLesson extends LessonBase {
  kind: 'grammar';
  idea: string;
  tr: Translations;
  /** Words between *stars* are highlighted. */
  examples: string[];
  tip: { wrong: string; right: string; why: string };
  questions: Question[];
}
export interface SentenceLesson extends LessonBase {
  kind: 'sentence';
  idea: string;
  pattern: string[];
  sentences: { text: string; why: string; also: string[] }[];
}
export interface ReadingLesson extends LessonBase {
  kind: 'reading';
  picture: string;
  text: string[];
  help: [string, string][];
  questions: Question[];
}
export interface TalkLesson extends LessonBase {
  kind: 'talk';
  picture: string;
  place: string;
  people: [string, string];
  lines: string[];
  phrases: [string, string][];
  questions: Question[];
}
export type Lesson = VocabLesson | GrammarLesson | SentenceLesson | ReadingLesson | TalkLesson;

export interface Question {
  id: string;
  kind: 'choice' | 'order' | 'type';
  /** Key of the translated instruction, such as "Choose the missing word." */
  task: string;
  prompt: string;
  picture?: string;
  /** Text the speaker button reads. */
  say?: string;
  options?: string[];
  answer: string;
  /** Other answers that are also right. */
  also?: string[];
  words?: string[];
  end?: string;
  why: string;
  /** The flashcard that covers the same thing. */
  card?: string;
  /** The lesson this question belongs to. */
  topic: string;
}

export type DeckId = 'vocab' | 'grammar' | 'expressions' | 'verbs' | 'sentences' | 'confused';
export interface Card {
  id: string;
  deck: DeckId;
  level: Level;
  front: string;
  picture?: string;
  sound?: string;
  back: string;
  example: string;
  say: string;
  tr?: Translations;
}

export interface CardMemory {
  /** 0 = difficult, 6 = known very well. */
  box: number;
  due: number;
  seen: number;
  wrong: number;
}

export interface QuizRecord {
  date: number;
  mode: string;
  right: number;
  total: number;
}
export interface Mistake {
  q: Question;
  given: string;
  date: number;
}
export interface Note {
  id: string;
  word: string;
  meaning: string;
  note: string;
  wordId?: string;
}
export interface Settings {
  theme: 'auto' | 'light' | 'dark';
  text: 'normal' | 'large' | 'xlarge';
  accent: 'en-US' | 'en-GB';
  speed: 'slow' | 'normal';
  goal: number;
  menus: 'native' | 'english';
  translate: boolean;
  remind: boolean;
  remindAt: string;
}
export interface User {
  v: 1;
  id: string;
  name: string;
  lang: Lang;
  ready: boolean;
  startLevel: Level;
  lessons: Record<string, { best: number; times: number; date: number }>;
  cards: Record<string, CardMemory>;
  topics: Record<string, number[]>;
  days: Record<string, number>;
  quizzes: QuizRecord[];
  mistakes: Mistake[];
  notes: Note[];
  bookmarks: string[];
  badges: Record<string, number>;
  daily: Record<string, number>;
  reminded: string;
  settings: Settings;
}
