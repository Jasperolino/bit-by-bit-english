import { useEffect, useState } from 'react';
import { ArrowRight, BookText, Dices, Ear, ListChecks, PencilRuler, Puzzle, RotateCcw, SquarePen, Zap, type LucideIcon } from 'lucide-react';
import type { Mistake } from '../types';
import { QuestionView } from '../components/QuestionView';
import { Results } from '../components/Results';
import { SessionTop } from '../components/ui';
import { useT } from '../lib/i18n';
import { finishQuiz, recordAnswer } from '../lib/progress';
import { QUIZ_MODES, buildQuiz, type QuizMode } from '../lib/questions';
import { stopSpeaking } from '../lib/speech';
import { update, useUser } from '../lib/store';
import { dayKey, percent } from '../lib/util';

const MODES: Record<(typeof QUIZ_MODES)[number], { name: string; about: string; icon: LucideIcon }> = {
  choice: { name: 'Choose the answer', about: 'Words and grammar, four answers each', icon: ListChecks },
  blanks: { name: 'Missing word', about: 'She ___ going to school.', icon: SquarePen },
  order: { name: 'Word order', about: 'Move words to make a sentence', icon: Puzzle },
  vocab: { name: 'What does it mean?', about: 'See a word, find its meaning', icon: BookText },
  grammar: { name: 'Grammar test', about: 'Check the rules you learned', icon: PencilRuler },
  listen: { name: 'Listen and answer', about: 'Choose or write what you hear', icon: Ear },
  random: { name: 'Surprise words', about: 'Any word, any kind of question', icon: Dices },
};
const nameOf = (mode: QuizMode, t: (k: string) => string) =>
  mode === 'daily' ? t('daily') : mode === 'mistakes' ? t('reviewMistakes') : MODES[mode].name;

export function QuizList() {
  const user = useUser();
  const t = useT();
  const [count, setCount] = useState(10);
  const daily = user.daily[dayKey(Date.now())];
  return (
    <main className="page">
      <h1 dir="auto">{t('quizzes')}</h1>
      <a className="next-lesson" href="#/quiz/daily">
        <span>
          <b dir="auto">{t('daily')}</b>
          <span>{daily === undefined ? '3 words, 3 grammar questions and 2 sentences' : `Done for today: ${daily}%. You can play it again.`}</span>
        </span>
        <span className="btn sun">
          <Zap aria-hidden />
          {t(daily === undefined ? 'start' : 'once')}
        </span>
      </a>
      <fieldset className="choices">
        <legend>How many questions?</legend>
        {[5, 10, 20].map((n) => (
          <label key={n}>
            <input type="radio" name="count" checked={count === n} onChange={() => setCount(n)} />
            <span>{n}</span>
          </label>
        ))}
      </fieldset>
      <div className="rows">
        {QUIZ_MODES.map((m) => {
          const { name, about, icon: Icon } = MODES[m];
          return (
            <a key={m} className="row open" href={`#/quiz/${m}/${count}`}>
              <span className="row-icon">
                <Icon aria-hidden />
              </span>
              <span className="row-text">
                <b>{name}</b>
                <small>{about}</small>
              </span>
              <ArrowRight className="row-flag" aria-hidden />
            </a>
          );
        })}
        {user.mistakes.length > 0 && (
          <a className="row open" href="#/quiz/mistakes/20">
            <span className="row-icon">
              <RotateCcw aria-hidden />
            </span>
            <span className="row-text">
              <b dir="auto">{t('reviewMistakes')}</b>
              <small>Questions you missed before</small>
            </span>
            <span className="score">{user.mistakes.length}</span>
          </a>
        )}
      </div>
    </main>
  );
}

export function QuizPage({ mode, count }: { mode: string; count?: string }) {
  const [round, setRound] = useState(0);
  const known = mode === 'daily' || mode === 'mistakes' || (QUIZ_MODES as readonly string[]).includes(mode);
  if (!known) return <QuizList />;
  const n = [5, 10, 20].includes(Number(count)) ? Number(count) : 10;
  return <Quiz key={`${mode}:${n}:${round}`} mode={mode as QuizMode} count={n} onAgain={() => setRound(round + 1)} />;
}

function Quiz({ mode, count, onAgain }: { mode: QuizMode; count: number; onAgain: () => void }) {
  const user = useUser();
  const t = useT();
  const [questions] = useState(() => buildQuiz(user, mode, count, Date.now()));
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [wrong, setWrong] = useState<Mistake[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    return stopSpeaking;
  }, [at]);

  if (!questions.length) {
    return (
      <main className="session results">
        <h1>You have no mistakes to practice.</h1>
        <a className="btn" href="#/quizzes">
          {t('quizzes')}
        </a>
      </main>
    );
  }
  if (at >= questions.length) {
    return (
      <Results kind="quiz" title={nameOf(mode, t)} right={right} total={questions.length} wrong={wrong} onAgain={onAgain}>
        <a className="btn" href="#/home">
          {t('home')}
        </a>
        {wrong.length > 0 && mode !== 'mistakes' && (
          <a className="btn line" href="#/quiz/mistakes/20">
            {t('reviewMistakes')}
          </a>
        )}
      </Results>
    );
  }
  const q = questions[at];
  return (
    <main className="session">
      <SessionTop value={percent(at, questions.length)} back="quizzes" />
      <p className="again">
        {at + 1} / {questions.length}
      </p>
      <QuestionView
        key={q.id}
        q={q}
        onAnswer={(ok, given) => {
          const now = Date.now();
          if (ok) setRight(right + 1);
          else setWrong([...wrong, { q, given, date: now }]);
          update((u) => recordAnswer(u, q, ok, given, now));
        }}
        onNext={() => {
          if (at + 1 >= questions.length) update((u) => finishQuiz(u, mode, right, questions.length, Date.now()));
          setAt(at + 1);
        }}
      />
    </main>
  );
}
