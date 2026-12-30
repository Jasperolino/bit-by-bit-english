import { useState } from 'react';
import { ArrowRight, ListChecks, Sprout, SignalHigh } from 'lucide-react';
import type { Level } from '../types';
import { LEVELS } from '../data/curriculum';
import { placement } from '../data/practice';
import { QuestionView } from '../components/QuestionView';
import { SessionTop, Stairs } from '../components/ui';
import { useT } from '../lib/i18n';
import { ready } from '../lib/questions';
import { go } from '../lib/router';
import { update, useUser } from '../lib/store';
import { percent, shuffle } from '../lib/util';

function setLevel(level: Level) {
  update((u) => {
    u.startLevel = level;
    u.ready = true;
  });
}

/** A new learner chooses where to begin. */
export function StartLevel() {
  const t = useT();
  const user = useUser();
  const [choosing, setChoosing] = useState(false);
  const begin = (level: Level) => {
    setLevel(level);
    go('home');
  };
  return (
    <main className="session">
      <h1 dir="auto">{t('howMuch')}</h1>
      <div className="big-choices">
        <button type="button" onClick={() => begin(1)}>
          <Sprout aria-hidden />
          <span dir="auto">{t('brandNew')}</span>
        </button>
        <button type="button" onClick={() => go('placement')}>
          <ListChecks aria-hidden />
          <span dir="auto">{t('testMe')}</span>
        </button>
        <button type="button" aria-expanded={choosing} onClick={() => setChoosing(!choosing)}>
          <SignalHigh aria-hidden />
          <span dir="auto">{t('chooseLevel')}</span>
        </button>
      </div>
      {choosing && (
        <div className="rows">
          {LEVELS.map((lv) => (
            <button key={lv} type="button" className="row open" onClick={() => begin(lv)}>
              <span className="row-icon">{lv}</span>
              <span className="row-text">
                <b dir="auto">{t(`level${lv}`)}</b>
              </span>
            </button>
          ))}
        </div>
      )}
      {user.ready && (
        <a className="btn line" href="#/settings">
          {t('close')}
        </a>
      )}
    </main>
  );
}

/** Three questions for each level. The check stops at the first level that is still difficult. */
export function Placement() {
  const t = useT();
  const user = useUser();
  const [level, setLv] = useState<Level>(1);
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [result, setResult] = useState<Level | null>(null);
  const [questions, setQuestions] = useState(() => placement[1].map((q) => ready(q, Math.random)));

  if (result) {
    return (
      <main className="session results">
        <p className="lead" dir="auto">
          {t('yourLevel')}
        </p>
        <h1 dir="auto">
          {t('level')} {result}: {t(`level${result}`)}
        </h1>
        <Stairs user={user} now={result} />
        <p>You can change your level later in Settings.</p>
        <a className="btn wide" href="#/home">
          {t('start')}
          <ArrowRight aria-hidden />
        </a>
      </main>
    );
  }
  const end = (lv: Level) => {
    setLevel(lv);
    setResult(lv);
  };
  const answer = (ok: boolean) => {
    const score = right + (ok ? 1 : 0);
    if (at < 2) {
      setAt(at + 1);
      setRight(score);
    } else if (score < 2 || level === 6) {
      end(level);
    } else {
      const next = (level + 1) as Level;
      setLv(next);
      setQuestions(shuffle(placement[next]).map((q) => ready(q, Math.random)));
      setAt(0);
      setRight(0);
    }
  };
  const q = questions[at];
  return (
    <main className="session">
      <SessionTop value={percent((level - 1) * 3 + at, 18)} back={user.ready ? 'settings' : 'start'} />
      <QuestionView key={q.id} q={q} silent onAnswer={answer} onNext={() => undefined} />
      <button type="button" className="btn line" onClick={() => answer(false)}>
        {t('dontKnow')}
      </button>
    </main>
  );
}
