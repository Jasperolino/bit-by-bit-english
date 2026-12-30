import { useState, type ReactNode } from 'react';
import {
  BookOpen, Bookmark, BookmarkCheck, BookText, Check, Lock, MessagesSquare, PencilRuler, Puzzle, Snail, Volume2, X, type LucideIcon,
} from 'lucide-react';
import type { Lang, Lesson, LessonKind, Level, User, Word } from '../types';
import { LEVELS } from '../data/curriculum';
import { useT } from '../lib/i18n';
import { isDone, isOpen, levelProgress } from '../lib/progress';
import { translate } from '../lib/questions';
import { speak } from '../lib/speech';
import { update, useUser } from '../lib/store';

export const KIND: Record<LessonKind, { icon: LucideIcon; key: string; route: string }> = {
  vocab: { icon: BookText, key: 'words', route: 'words' },
  grammar: { icon: PencilRuler, key: 'grammar', route: 'grammar' },
  sentence: { icon: Puzzle, key: 'sentences', route: 'sentences' },
  reading: { icon: BookOpen, key: 'reading', route: 'reading' },
  talk: { icon: MessagesSquare, key: 'talking', route: 'talking' },
};

/** Text in the learner's own language. */
export function Native({ children, lang, block }: { children: ReactNode; lang: Lang; block?: boolean }) {
  const Tag = block ? 'p' : 'span';
  return (
    <Tag className="native" lang={lang} dir="auto">
      {children}
    </Tag>
  );
}
/** Gives the translation of a text, or nothing when translations are turned off. */
export function useTranslate() {
  const { lang, settings } = useUser();
  return (tr?: string[]) => (settings.translate ? translate(tr, lang) : undefined);
}

/** Shows words between *stars* like a yellow marker pen on paper. */
export function Marked({ text }: { text: string }) {
  return <>{text.split('*').map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}</>;
}
/** Marks one word inside its example sentence. */
export function markWord(sentence: string, word: string): string {
  const at = sentence.toLowerCase().indexOf(word.toLowerCase());
  return at < 0 ? sentence : `${sentence.slice(0, at)}*${sentence.slice(at, at + word.length)}*${sentence.slice(at + word.length)}`;
}

export function Speak({ text, big, slow }: { text: string; big?: boolean; slow?: boolean }) {
  const { settings } = useUser();
  const t = useT();
  const [silent, setSilent] = useState(false);
  const play = (slowly: boolean) => setSilent(!speak(text, settings, slowly));
  return (
    <span className="speak-group">
      <button type="button" className={big ? 'speak big' : 'speak'} onClick={() => play(false)} aria-label={`${t('listen')}: ${big ? '' : text}`}>
        <Volume2 aria-hidden />
        {big && <span>{t('listen')}</span>}
      </button>
      {slow && (
        <button type="button" className={big ? 'speak big quiet' : 'speak quiet'} onClick={() => play(true)} aria-label={`${t('slowly')}: ${big ? '' : text}`}>
          <Snail aria-hidden />
          {big && <span>{t('slowly')}</span>}
        </button>
      )}
      {silent && <span className="note">This device has no English voice. The text is: “{text}”</span>}
    </span>
  );
}

export function Bar({ value, label }: { value: number; label: string }) {
  return (
    <div className="bar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <i style={{ transform: `scaleX(${Math.min(value, 100) / 100})` }} />
    </div>
  );
}

/** Six steps, one for each level. Each step fills up as its lessons are finished. */
export function Stairs({ user, now }: { user: User; now: Level }) {
  const t = useT();
  return (
    <ol className="stairs">
      {LEVELS.map((lv) => {
        const known = lv < user.startLevel;
        const p = known ? 100 : levelProgress(user, lv).percent;
        return (
          <li key={lv} className={lv === now ? 'now' : ''} style={{ '--h': lv, '--p': `${p}%` } as React.CSSProperties}>
            <span aria-hidden className="step">
              <i />
              <b>{lv}</b>
            </span>
            <span className="sr">
              {t('level')} {lv}: {p}%
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function LessonRow({ lesson, showKind }: { lesson: Lesson; showKind?: boolean }) {
  const user = useUser();
  const t = useT();
  const { icon: Icon, key } = KIND[lesson.kind];
  const open = isOpen(user, lesson);
  const done = isDone(user, lesson.id);
  const body = (
    <>
      <span className="row-icon">{done ? <Check aria-hidden /> : open ? <Icon aria-hidden /> : <Lock aria-hidden />}</span>
      <span className="row-text">
        <b>{lesson.title}</b>
        <small>{open ? (showKind ? t(key) : `${t('level')} ${lesson.level}`) : t('locked')}</small>
      </span>
      {user.bookmarks.includes(lesson.id) && <BookmarkCheck className="row-flag" aria-label={t('marked')} />}
      {done && <span className="score">{user.lessons[lesson.id].best}%</span>}
    </>
  );
  const cls = `row ${done ? 'done' : open ? 'open' : 'locked'}`;
  return open ? (
    <a className={cls} href={`#/lesson/${lesson.id}`}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function MarkLesson({ id }: { id: string }) {
  const user = useUser();
  const t = useT();
  const on = user.bookmarks.includes(id);
  return (
    <button
      type="button"
      className="btn line"
      aria-pressed={on}
      onClick={() =>
        update((u) => {
          u.bookmarks = on ? u.bookmarks.filter((x) => x !== id) : [...u.bookmarks, id];
        })
      }
    >
      {on ? <BookmarkCheck aria-hidden /> : <Bookmark aria-hidden />}
      {t(on ? 'marked' : 'mark')}
    </button>
  );
}

export function SaveWord({ word, small }: { word: Word; small?: boolean }) {
  const user = useUser();
  const t = useT();
  const on = user.notes.some((n) => n.wordId === word.id);
  const label = t(on ? 'savedWord' : 'saveWord');
  return (
    <button
      type="button"
      className={small ? 'speak quiet' : 'btn line'}
      aria-pressed={on}
      aria-label={small ? `${label}: ${word.word}` : undefined}
      title={small ? label : undefined}
      onClick={() =>
        update((u) => {
          u.notes = on
            ? u.notes.filter((n) => n.wordId !== word.id)
            : [{ id: `n${Date.now()}`, word: word.word, meaning: word.meaning, note: '', wordId: word.id }, ...u.notes];
        })
      }
    >
      {on ? <BookmarkCheck aria-hidden /> : <Bookmark aria-hidden />}
      {!small && label}
    </button>
  );
}

export function WordRow({ word }: { word: Word }) {
  const { lang } = useUser();
  const own = useTranslate()(word.tr);
  return (
    <li className="word-row">
      <span className="emoji" aria-hidden>
        {word.picture}
      </span>
      <span className="row-text">
        <b>{word.word}</b>
        {own && <Native lang={lang}>{own}</Native>}
        <small>{word.meaning}</small>
      </span>
      <Speak text={word.word} />
      <SaveWord word={word} small />
    </li>
  );
}

/** Top line of a lesson, quiz or card session: how far you are, and a way out. */
export function SessionTop({ value, back }: { value: number; back: string }) {
  const t = useT();
  return (
    <header className="session-top">
      <a className="speak quiet" href={`#/${back}`} aria-label={t('close')}>
        <X aria-hidden />
      </a>
      <Bar value={value} label={t('progress')} />
    </header>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 64 64" aria-hidden>
        <rect width="64" height="64" rx="15" fill="#2347c5" />
        <rect x="12" y="38" width="11" height="13" rx="3" fill="#fff" />
        <rect x="26.5" y="27" width="11" height="24" rx="3" fill="#fff" />
        <rect x="41" y="14" width="11" height="37" rx="3" fill="#ffd23f" />
      </svg>
      Bit by Bit
    </span>
  );
}
