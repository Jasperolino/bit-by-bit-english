import { useEffect, useRef, useState } from 'react';
import { CircleCheck, Lightbulb } from 'lucide-react';
import type { Question } from '../types';
import { useT } from '../lib/i18n';
import { speak } from '../lib/speech';
import { useUser } from '../lib/store';
import { plain } from '../lib/util';
import { Speak } from './ui';
import { WordOrder } from './WordOrder';

export function isRight(q: Question, given: string): boolean {
  return [q.answer, ...(q.also ?? [])].some((a) => plain(a) === plain(given));
}

/** One question: ask, check, explain, then move on. */
export function QuestionView({ q, onAnswer, onNext, silent }: {
  q: Question;
  onAnswer: (right: boolean, given: string) => void;
  onNext: () => void;
  /** The level check does not show right and wrong. */
  silent?: boolean;
}) {
  const t = useT();
  const { settings } = useUser();
  const [given, setGiven] = useState<string | null>(null);
  const [typed, setTyped] = useState('');
  const [placed, setPlaced] = useState<number[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const done = given !== null;
  const right = done && isRight(q, given);
  const byEar = q.task === 'listenChoose' || q.task === 'typeHear';

  useEffect(() => {
    if (byEar && q.say) speak(q.say, settings);
    // Only when a new question opens, not when a setting changes.
    // eslint-disable-next-line
  }, []);
  useEffect(() => {
    if (!done) return;
    next.current?.focus({ preventScroll: true });
    next.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [done]);

  const answer = (text: string) => {
    if (done) return;
    onAnswer(isRight(q, text), text);
    if (silent) onNext();
    else setGiven(text);
  };
  const [first, hint] = q.prompt.split('\n');
  const shown = done && first.includes('___') ? first.split('___') : null;
  const full = first.includes('___') ? first.replace('___', q.answer) : (q.say ?? q.answer);

  return (
    <section className="question">
      <h1 className="task" dir="auto">
        {t(q.task)}
      </h1>
      {q.picture && (
        <div className="q-picture" role="img" aria-label="Picture">
          {q.picture}
        </div>
      )}
      {first && (
        <p className="prompt" dir="auto">
          {shown ? (
            <>
              {shown[0]}
              <mark>{q.answer}</mark>
              {shown[1]}
            </>
          ) : (
            first.replace('___', '_____')
          )}
          {q.say && !byEar && q.kind !== 'type' && <Speak text={q.say} />}
        </p>
      )}
      {hint && <p className="letters" aria-label={`First letter: ${hint[0]}`}>{hint}</p>}
      {byEar && q.say && <Speak text={q.say} big slow />}

      {q.kind === 'choice' && (
        <div className="options">
          {q.options!.map((o) => {
            const state = !done ? '' : isRight(q, o) ? 'right' : o === given ? 'wrong' : 'other';
            return (
              <button key={o} type="button" className={`option ${state}`} aria-disabled={done} onClick={() => answer(o)} dir="auto">
                {o}
                {state === 'right' && <CircleCheck aria-label={t('correct')} />}
              </button>
            );
          })}
        </div>
      )}
      {q.kind === 'order' && (
        <>
          <WordOrder words={q.words!} end={q.end ?? ''} placed={placed} onChange={setPlaced} locked={done} />
          {!done && (
            <button
              type="button"
              className="btn wide"
              disabled={placed.length < q.words!.length}
              onClick={() => answer(placed.map((i) => q.words![i]).join(' '))}
            >
              {t('check')}
            </button>
          )}
        </>
      )}
      {q.kind === 'type' && (
        <form
          className="type"
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim()) answer(typed.trim());
          }}
        >
          <input
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            readOnly={done}
            aria-label={t(q.task)}
            lang="en"
            dir="ltr"
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
          {!done && (
            <button type="submit" className="btn wide" disabled={!typed.trim()}>
              {t('check')}
            </button>
          )}
        </form>
      )}

      <div aria-live="polite">
        {done && (
          <div className={right ? 'feedback good' : 'feedback retry'}>
            <h2>
              {right ? <CircleCheck aria-hidden /> : <Lightbulb aria-hidden />}
              {t(right ? 'correct' : 'notYet')}
            </h2>
            {!right && (
              <p dir="auto">
                {t('rightAnswer')}: <b dir="auto">{q.answer}{q.end}</b>
              </p>
            )}
            <p>
              {q.why} <Speak text={full} />
            </p>
            {!right && <p dir="auto" className="kind">{t('mistakesHelp')}</p>}
            <button ref={next} type="button" className="btn wide" onClick={onNext}>
              {t('next')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
