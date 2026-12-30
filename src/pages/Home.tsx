import { ArrowRight, Check, Flame, Layers, RotateCcw, Target, Zap } from 'lucide-react';
import { KIND, LessonRow, Native, SaveWord, Speak, Bar, Stairs, useTranslate } from '../components/ui';
import { useT } from '../lib/i18n';
import { currentLevel, dueCount, learnedWords, levelProgress, nextLesson, overall, quizAverage, streak, weakTopics } from '../lib/progress';
import { wordOfDay } from '../lib/questions';
import { useUser } from '../lib/store';
import { dayKey, percent } from '../lib/util';

export function Home() {
  const user = useUser();
  const t = useT();
  const translate = useTranslate();
  const now = Date.now();
  const level = currentLevel(user);
  const lesson = nextLesson(user);
  const today = user.days[dayKey(now)] ?? 0;
  const goal = user.settings.goal;
  const due = dueCount(user, now);
  const weak = weakTopics(user).slice(0, 3);
  const all = overall(user);
  const word = wordOfDay(user, now);
  const own = translate(word.tr);
  const daily = user.daily[dayKey(now)];
  const average = quizAverage(user);
  const Icon = lesson && KIND[lesson.kind].icon;

  return (
    <main className="page">
      <h1>
        Hello, <span dir="auto">{user.name}</span>!
      </h1>

      {lesson && Icon ? (
        <a className="next-lesson" href={`#/lesson/${lesson.id}`}>
          <span>
            <small dir="auto">{t('nextLesson')}</small>
            <b>{lesson.title}</b>
            <span className="kind-line" dir="auto">
              <Icon aria-hidden /> {t(KIND[lesson.kind].key)}
            </span>
          </span>
          <span className="btn sun">
            {t(all.done ? 'continue' : 'start')}
            <ArrowRight aria-hidden />
          </span>
        </a>
      ) : (
        <div className="next-lesson">
          <span>
            <b>You finished every lesson. What an achievement!</b>
            <span>Keep your English strong with flashcards and quizzes.</span>
          </span>
        </div>
      )}

      <div className="grid two">
        <section className="panel">
          <h2 className="with-icon" dir="auto">
            <Target aria-hidden />
            {t('goal')}
          </h2>
          <p className="count">
            <b>{today}</b> / {goal} <span dir="auto">{t('answersToday')}</span>
          </p>
          <Bar value={percent(today, goal)} label={t('goal')} />
          {today >= goal && <p dir="auto" className="ok">{t('goalDone')}</p>}
          <p className="with-icon" dir="auto">
            <Flame aria-hidden />
            <b>{streak(user, now)}</b> {t('daysInRow')}
          </p>
        </section>
        <section className="panel">
          <h2 dir="auto">
            {t('level')} {level}: {t(`level${level}`)}
          </h2>
          <Stairs user={user} now={level} />
          <p>
            {levelProgress(user, level).done} / {levelProgress(user, level).total} <span dir="auto">{t('lessonsDone')}</span>
          </p>
        </section>
      </div>

      <dl className="stats">
        <div>
          <dt dir="auto">{t('lessonsDone')}</dt>
          <dd>{Object.keys(user.lessons).length}</dd>
        </div>
        <div>
          <dt dir="auto">{t('wordsLearned')}</dt>
          <dd>{learnedWords(user).length}</dd>
        </div>
        <div>
          <dt dir="auto">{t('quizScore')}</dt>
          <dd>{average === null ? '–' : `${average}%`}</dd>
        </div>
        <div>
          <dt dir="auto">{t('overall')}</dt>
          <dd>{all.percent}%</dd>
        </div>
      </dl>

      <div className="rows">
        <a className="row open" href="#/quiz/daily">
          <span className="row-icon">{daily === undefined ? <Zap aria-hidden /> : <Check aria-hidden />}</span>
          <span className="row-text">
            <b dir="auto">{t('daily')}</b>
            <small>{daily === undefined ? '8 short questions' : 'Done for today'}</small>
          </span>
          {daily !== undefined && <span className="score">{daily}%</span>}
        </a>
        {due > 0 && (
          <a className="row open" href="#/cards/all">
            <span className="row-icon">
              <Layers aria-hidden />
            </span>
            <span className="row-text">
              <b dir="auto">
                {due} {t('cardsReady')}
              </b>
            </span>
          </a>
        )}
        {user.mistakes.length > 0 && (
          <a className="row open" href="#/quiz/mistakes">
            <span className="row-icon">
              <RotateCcw aria-hidden />
            </span>
            <span className="row-text">
              <b dir="auto">{t('reviewMistakes')}</b>
            </span>
            <span className="score">{user.mistakes.length}</span>
          </a>
        )}
      </div>

      {weak.length > 0 && (
        <section>
          <h2 dir="auto">{t('practiceMore')}</h2>
          <div className="rows">
            {weak.map((w) => (
              <LessonRow key={w.lesson.id} lesson={w.lesson} showKind />
            ))}
          </div>
        </section>
      )}

      <section className="panel day-word">
        <span className="emoji" aria-hidden>
          {word.picture}
        </span>
        <div>
          <h2 dir="auto">{t('wordOfDay')}</h2>
          <p className="count">
            <b>{word.word}</b> <Speak text={word.word} slow />
          </p>
          {own && <Native lang={user.lang} block>{own}</Native>}
          <p>{word.meaning}</p>
        </div>
        <SaveWord word={word} />
      </section>
    </main>
  );
}
