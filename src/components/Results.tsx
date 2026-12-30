import { RotateCcw } from 'lucide-react';
import type { Mistake, Question } from '../types';
import { lessonById } from '../data/curriculum';
import { useT } from '../lib/i18n';
import { percent } from '../lib/util';
import { LessonRow, Speak } from './ui';

function whatWasAsked(q: Question) {
  return q.picture ?? (q.prompt.split('\n')[0].replace('___', '_____') || `${q.answer}${q.end ?? ''}`);
}

export function Results({ kind, title, right, total, wrong, onAgain, children }: {
  kind: 'lesson' | 'quiz';
  title: string;
  right: number;
  total: number;
  wrong: Mistake[];
  onAgain: () => void;
  children?: React.ReactNode;
}) {
  const t = useT();
  const score = percent(right, total);
  const topics = [...new Set(wrong.map((m) => m.q.topic))].flatMap((id) => lessonById.get(id) ?? []);
  const words =
    score === 100 ? 'Every answer was right. Wonderful!' : score >= 70 ? 'Great work. Keep going!' : 'Good try. Read the answers below, then try again.';
  return (
    <main className="session results">
      <h1 dir="auto">{t(kind === 'lesson' ? 'lessonDone' : 'quizDone')}</h1>
      <p className="lead">{title}</p>
      <div className="score-box">
        <p className="big-score">
          <small dir="auto">{t('yourScore')}</small>
          {score}%
        </p>
        <dl>
          <div>
            <dt dir="auto">{t('rightCount')}</dt>
            <dd>{right}</dd>
          </div>
          <div>
            <dt dir="auto">{t('wrongCount')}</dt>
            <dd>{total - right}</dd>
          </div>
        </dl>
      </div>
      <p className="lead">{words}</p>
      <div className="actions">
        {children}
        <button type="button" className="btn line" onClick={onAgain}>
          <RotateCcw aria-hidden />
          {t('once')}
        </button>
      </div>

      {wrong.length > 0 && (
        <section>
          <h2 dir="auto">{t('wrongCount')}</h2>
          <ul className="review">
            {wrong.map(({ q, given }) => (
              <li key={q.id}>
                <p className="asked" dir="auto">
                  {whatWasAsked(q)}
                </p>
                <p dir="auto">
                  {t('youSaid')}: <span dir="auto">{given}</span>
                </p>
                <p dir="auto">
                  {t('rightAnswer')}: <b dir="auto">{q.answer}{q.end}</b> <Speak text={q.say ?? q.prompt.split('\n')[0].replace('___', q.answer) ?? q.answer} />
                </p>
                <p className="why">{q.why}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {kind === 'quiz' && topics.length > 0 && (
        <section>
          <h2 dir="auto">{t('lessonsReview')}</h2>
          <div className="rows">
            {topics.map((l) => (
              <LessonRow key={l.id} lesson={l} showKind />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
