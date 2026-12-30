import { useState } from 'react';
import {
  Award, Bookmark, BookText, CalendarCheck, CalendarDays, Flame, Footprints, Layers, Library as LibraryIcon, Mountain, NotebookPen, PartyPopper,
  Pencil, Plus, Search as SearchIcon, Settings as SettingsIcon, Sprout, Star, Trash2, TreePine, Wrench, type LucideIcon,
} from 'lucide-react';
import type { LessonKind } from '../types';
import { LEVELS, cards, lessonById, path } from '../data/curriculum';
import { allWords, vocabLessons, wordById } from '../data/vocab';
import { Bar, KIND, LessonRow, Native, Speak, Stairs, WordRow, useTranslate } from '../components/ui';
import { useT } from '../lib/i18n';
import { BADGES, currentLevel, isOpen, learnedWords, levelProgress, overall, quizAverage, streak, weakTopics } from '../lib/progress';
import { stopSpeaking } from '../lib/speech';
import { update, useUser } from '../lib/store';
import { addDays, dayKey, percent, plain } from '../lib/util';

/* ---------- My path: every lesson, in order ---------- */

export function PathPage() {
  const user = useUser();
  const t = useT();
  const now = currentLevel(user);
  return (
    <main className="page">
      <h1 dir="auto">{t('learn')}</h1>
      <Stairs user={user} now={now} />
      {LEVELS.map((lv) => {
        const p = levelProgress(user, lv);
        return (
          <details key={lv} className="level" open={lv === now}>
            <summary>
              <span className="row-icon">{lv}</span>
              <span className="row-text">
                <b dir="auto">{t(`level${lv}`)}</b>
                <small>
                  {p.done} / {p.total}
                </small>
              </span>
            </summary>
            <div className="rows">
              {path.filter((l) => l.level === lv).map((l) => (
                <LessonRow key={l.id} lesson={l} showKind />
              ))}
            </div>
          </details>
        );
      })}
    </main>
  );
}

/* ---------- One kind of lesson ---------- */

const ABOUT: Record<LessonKind, string> = {
  vocab: 'Learn ten useful words in each lesson. See them, hear them and use them.',
  grammar: 'Small rules in simple words. Each rule has examples and practice.',
  sentence: 'Put words together to make your own sentences.',
  reading: 'Read a short story. Then answer a few questions.',
  talk: 'Practice what people really say in shops, at work and with friends.',
};

export function LibraryPage({ kind }: { kind: LessonKind }) {
  const user = useUser();
  const t = useT();
  const list = path.filter((l) => l.kind === kind);
  const seen = vocabLessons.filter((l) => isOpen(user, l));
  return (
    <main className="page">
      <h1 dir="auto">{t(KIND[kind].key)}</h1>
      <p className="lead">{ABOUT[kind]}</p>
      <div className="rows">
        {list.map((l) => (
          <LessonRow key={l.id} lesson={l} />
        ))}
      </div>
      {kind === 'vocab' && (
        <section>
          <h2>Word lists</h2>
          {seen.map((l) => (
            <details key={l.id} className="level">
              <summary>
                <span className="row-text">
                  <b>{l.title}</b>
                </span>
              </summary>
              <ul className="word-list">
                {l.words.map((w) => (
                  <WordRow key={w.id} word={w} />
                ))}
              </ul>
            </details>
          ))}
        </section>
      )}
    </main>
  );
}

/* ---------- Search ---------- */

export function SearchPage() {
  const t = useT();
  const translate = useTranslate();
  const [query, setQuery] = useState('');
  const q = plain(query);
  const has = (...texts: (string | undefined)[]) => texts.some((x) => x && plain(x).includes(q));
  // Words that start with the search text come first.
  const words = q
    ? allWords
        .filter((w) => has(w.word, w.meaning, translate(w.tr)))
        .sort((a, b) => Number(plain(b.word).startsWith(q)) - Number(plain(a.word).startsWith(q)))
        .slice(0, 30)
    : [];
  const lessons = q ? path.filter((l) => has(l.title, 'idea' in l ? l.idea : undefined, t(KIND[l.kind].key))) : [];
  const phrases = q ? cards.filter((c) => (c.deck === 'expressions' || c.deck === 'confused') && has(c.front, c.back)) : [];
  return (
    <main className="page">
      <h1 dir="auto">{t('search')}</h1>
      <div className="search-box">
        <SearchIcon aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search for words and grammar"
          placeholder="water, past, question…"
          autoFocus
          dir="auto"
        />
      </div>
      <div aria-live="polite">
        {q && !words.length && !lessons.length && !phrases.length && (
          <p className="lead">We found nothing for “{query}”. Check the spelling, or try a shorter word.</p>
        )}
      </div>
      {words.length > 0 && (
        <section>
          <h2 dir="auto">{t('words')}</h2>
          <ul className="word-list">
            {words.map((w) => (
              <WordRow key={w.id} word={w} />
            ))}
          </ul>
        </section>
      )}
      {lessons.length > 0 && (
        <section>
          <h2 dir="auto">{t('learn')}</h2>
          <div className="rows">
            {lessons.map((l) => (
              <LessonRow key={l.id} lesson={l} showKind />
            ))}
          </div>
        </section>
      )}
      {phrases.length > 0 && (
        <section>
          <h2 dir="auto">{t('expressions')}</h2>
          <ul className="phrases">
            {phrases.map((c) => (
              <li key={c.id}>
                <p>
                  <mark>{c.front}</mark> <Speak text={c.say} />
                </p>
                <p>{c.back}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

/* ---------- My notebook ---------- */

export function Notebook() {
  const user = useUser();
  const t = useT();
  const translate = useTranslate();
  const [form, setForm] = useState<{ id: string | null; word: string; meaning: string; note: string } | null>(null);
  const [removed, setRemoved] = useState<(typeof user.notes)[number] | null>(null);
  const marked = user.bookmarks.flatMap((id) => lessonById.get(id) ?? []);
  return (
    <main className="page">
      <h1 dir="auto">{t('notebook')}</h1>
      <p className="lead">Keep the words you want to remember. You can add your own words too.</p>
      <div className="actions start">
        <button type="button" className="btn" onClick={() => setForm({ id: null, word: '', meaning: '', note: '' })}>
          <Plus aria-hidden />
          Add a word
        </button>
        {user.notes.length > 0 && (
          <a className="btn line" href="#/cards/notebook">
            <Layers aria-hidden />
            {t('cards')}
          </a>
        )}
      </div>

      {form && (
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            const word = form.word.trim();
            const meaning = form.meaning.trim();
            if (!word || !meaning) return;
            const entry = { word, meaning, note: form.note.trim() };
            update((u) => {
              if (form.id) u.notes = u.notes.map((n) => (n.id === form.id ? { ...n, ...entry } : n));
              else u.notes = [{ id: `n${Date.now()}`, ...entry }, ...u.notes];
            });
            setForm(null);
          }}
        >
          <div className="field">
            <label htmlFor="n-word">English word</label>
            <input id="n-word" value={form.word} onChange={(e) => setForm({ ...form, word: e.target.value })} required maxLength={60} autoFocus />
          </div>
          <div className="field">
            <label htmlFor="n-mean" dir="auto">
              {t('meaning')}
            </label>
            <input id="n-mean" value={form.meaning} onChange={(e) => setForm({ ...form, meaning: e.target.value })} required maxLength={200} dir="auto" />
          </div>
          <div className="field">
            <label htmlFor="n-note">My note, if you want one</label>
            <textarea id="n-note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} rows={2} maxLength={500} dir="auto" />
          </div>
          <div className="actions start">
            <button className="btn">{t('save')}</button>
            <button type="button" className="btn line" onClick={() => setForm(null)}>
              {t('close')}
            </button>
          </div>
        </form>
      )}

      {removed && (
        <p className="undo" role="status">
          “{removed.word}” is removed.
          <button
            type="button"
            className="btn line"
            onClick={() => {
              update((u) => void u.notes.unshift(removed));
              setRemoved(null);
            }}
          >
            Put it back
          </button>
        </p>
      )}
      {user.notes.length === 0 && !form && (
        <p className="empty">
          <NotebookPen aria-hidden />
          Your notebook is empty. In a lesson, press “{t('saveWord')}” to keep a word here.
        </p>
      )}
      <ul className="word-list">
        {user.notes.map((n) => (
          <li key={n.id} className="word-row">
            <span className="emoji" aria-hidden>
              {(n.wordId && wordById.get(n.wordId)?.picture) || '📝'}
            </span>
            <span className="row-text">
              <b>{n.word}</b>
              {n.wordId && translate(wordById.get(n.wordId)?.tr) && (
                <Native lang={user.lang}>{translate(wordById.get(n.wordId)?.tr)}</Native>
              )}
              <span dir="auto">{n.meaning}</span>
              {n.note && <small dir="auto">{n.note}</small>}
            </span>
            <Speak text={n.word} />
            <button type="button" className="speak quiet" aria-label={`Change ${n.word}`} onClick={() => setForm({ id: n.id, word: n.word, meaning: n.meaning, note: n.note })}>
              <Pencil aria-hidden />
            </button>
            <button
              type="button"
              className="speak quiet"
              aria-label={`Remove ${n.word}`}
              onClick={() => {
                stopSpeaking();
                setRemoved(n);
                update((u) => void (u.notes = u.notes.filter((x) => x.id !== n.id)));
              }}
            >
              <Trash2 aria-hidden />
            </button>
          </li>
        ))}
      </ul>

      <section>
        <h2 className="with-icon">
          <Bookmark aria-hidden />
          Difficult lessons
        </h2>
        {marked.length ? (
          <div className="rows">
            {marked.map((l) => (
              <LessonRow key={l.id} lesson={l} showKind />
            ))}
          </div>
        ) : (
          <p>After a lesson, press “{t('mark')}” to keep it here.</p>
        )}
      </section>
    </main>
  );
}

/* ---------- My progress ---------- */

const BADGE_ICONS: Record<string, LucideIcon> = {
  first: Footprints, five: Sprout, twenty: TreePine, words25: BookText, words100: LibraryIcon, streak3: Flame, streak7: CalendarCheck,
  perfect: Star, daily5: CalendarDays, cards50: Layers, fixer: Wrench, level: Mountain,
};
const MODE_KEYS: Record<string, string> = {
  order: 'sentences', vocab: 'words', grammar: 'grammar', daily: 'daily', mistakes: 'reviewMistakes',
};
export const MODE_NAMES: Record<string, string> = {
  choice: 'Choose the answer', blanks: 'Missing word', listen: 'Listen and answer', random: 'Surprise words',
};

export function ProgressPage() {
  const user = useUser();
  const t = useT();
  const now = Date.now();
  const all = overall(user);
  const week = [6, 5, 4, 3, 2, 1, 0].map((n) => addDays(now, -n));
  const most = Math.max(user.settings.goal, ...week.map((d) => user.days[dayKey(d)] ?? 0));
  const average = quizAverage(user);
  const weak = weakTopics(user);
  return (
    <main className="page">
      <h1 dir="auto">{t('progress')}</h1>
      <section className="panel">
        <h2 dir="auto">{t('overall')}</h2>
        <p className="count">
          <b>{all.percent}%</b> {all.done} / {all.total} <span dir="auto">{t('lessonsDone')}</span>
        </p>
        <Bar value={all.percent} label={t('overall')} />
        <Stairs user={user} now={currentLevel(user)} />
      </section>
      <dl className="stats">
        <div>
          <dt dir="auto">{t('wordsLearned')}</dt>
          <dd>{learnedWords(user).length}</dd>
        </div>
        <div>
          <dt dir="auto">{t('quizScore')}</dt>
          <dd>{average === null ? '–' : `${average}%`}</dd>
        </div>
        <div>
          <dt dir="auto">{t('daysInRow')}</dt>
          <dd>{streak(user, now)}</dd>
        </div>
      </dl>

      <section className="panel">
        <h2>Answers in the last 7 days</h2>
        <ol className="week">
          {week.map((d) => {
            const n = user.days[dayKey(d)] ?? 0;
            return (
              <li key={d}>
                <b>{n}</b>
                <span className="col" aria-hidden>
                  <i className={n >= user.settings.goal ? 'full' : ''} style={{ transform: `scaleY(${n / most})` }} />
                </span>
                <small>{new Date(d).toLocaleDateString('en-US', { weekday: 'short' })}</small>
              </li>
            );
          })}
        </ol>
      </section>

      <section>
        <h2>Badges</h2>
        <ul className="badges">
          {BADGES.map((b) => {
            const Icon = BADGE_ICONS[b.id] ?? Award;
            const got = !!user.badges[b.id];
            return (
              <li key={b.id} className={got ? 'got' : ''}>
                <Icon aria-hidden />
                <b>{b.name}</b>
                <small>{b.how}</small>
                <span className="sr">{got ? 'You have this badge.' : 'Not yet.'}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2 dir="auto">{t('practiceMore')}</h2>
        {weak.length ? (
          <div className="rows">
            {weak.map((w) => (
              <LessonRow key={w.lesson.id} lesson={w.lesson} showKind />
            ))}
          </div>
        ) : (
          <p className="with-icon">
            <PartyPopper aria-hidden />
            Nothing here now. Topics that are difficult for you will show up here.
          </p>
        )}
      </section>

      <section>
        <h2 dir="auto">{t('quizzes')}</h2>
        {user.quizzes.length ? (
          <ul className="history">
            {[...user.quizzes].reverse().slice(0, 10).map((q) => (
              <li key={q.date}>
                <span dir="auto">{MODE_KEYS[q.mode] ? t(MODE_KEYS[q.mode]) : MODE_NAMES[q.mode]}</span>
                <small>{new Date(q.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</small>
                <b>
                  {q.right} / {q.total}
                </b>
                <span className="score">{percent(q.right, q.total)}%</span>
              </li>
            ))}
          </ul>
        ) : (
          <a className="btn line" href="#/quizzes">
            Try your first quiz
          </a>
        )}
      </section>
    </main>
  );
}

/* ---------- More (small screens) ---------- */

export function MorePage() {
  const t = useT();
  const links: [string, string, LucideIcon][] = [
    ...(Object.values(KIND).map((k) => [k.route, k.key, k.icon]) as [string, string, LucideIcon][]),
    ['notebook', 'notebook', NotebookPen],
    ['progress', 'progress', Award],
    ['search', 'search', SearchIcon],
    ['settings', 'settings', SettingsIcon],
  ];
  return (
    <main className="page">
      <h1 dir="auto">{t('more')}</h1>
      <div className="rows">
        {links.map(([to, key, Icon]) => (
          <a key={to} className="row open" href={`#/${to}`}>
            <span className="row-icon">
              <Icon aria-hidden />
            </span>
            <span className="row-text">
              <b dir="auto">{t(key)}</b>
            </span>
          </a>
        ))}
      </div>
    </main>
  );
}
