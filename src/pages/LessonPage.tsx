import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play, TriangleAlert } from 'lucide-react';
import type { GrammarLesson, Lesson, Mistake, ReadingLesson, SentenceLesson, TalkLesson, Word } from '../types';
import { lessonById } from '../data/curriculum';
import { QuestionView } from '../components/QuestionView';
import { Results } from '../components/Results';
import { KIND, MarkLesson, Marked, Native, SaveWord, SessionTop, Speak, markWord, useTranslate } from '../components/ui';
import { useT } from '../lib/i18n';
import { finishLesson, isOpen, nextLesson, recordAnswer } from '../lib/progress';
import { lessonSteps, ready, type Step } from '../lib/questions';
import { speak, stopSpeaking } from '../lib/speech';
import { update, useUser } from '../lib/store';
import { percent } from '../lib/util';

export function LessonPage({ id }: { id: string }) {
  const user = useUser();
  const t = useT();
  const [round, setRound] = useState(0);
  const lesson = lessonById.get(id);
  if (!lesson || !isOpen(user, lesson)) {
    return (
      <main className="session">
        <h1 dir="auto">{lesson ? t('locked') : 'We could not find this lesson.'}</h1>
        <a className="btn" href="#/learn">
          {t('learn')}
        </a>
      </main>
    );
  }
  return <Player key={`${id}:${round}`} lesson={lesson} onAgain={() => setRound(round + 1)} />;
}

function Player({ lesson, onAgain }: { lesson: Lesson; onAgain: () => void }) {
  const user = useUser();
  const t = useT();
  const [steps, setSteps] = useState<Step[]>(() => lessonSteps(lesson, user.lang));
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [wrong, setWrong] = useState<Mistake[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    return stopSpeaking;
  }, [at]);

  const total = steps.filter((s) => s.t === 'q' && !s.again).length;
  if (at >= steps.length) {
    const next = nextLesson(user);
    return (
      <Results kind="lesson" title={lesson.title} right={right} total={total} wrong={wrong} onAgain={onAgain}>
        <a className="btn" href={next ? `#/lesson/${next.id}` : '#/home'}>
          {t(next ? 'nextLesson' : 'home')}
          <ArrowRight aria-hidden />
        </a>
        {next && (
          <a className="btn line" href="#/home">
            {t('home')}
          </a>
        )}
        <MarkLesson id={lesson.id} />
      </Results>
    );
  }

  const step = steps[at];
  const forward = () => {
    if (at + 1 >= steps.length) update((u) => finishLesson(u, lesson, right, total, Date.now()));
    setAt(at + 1);
  };
  return (
    <main className="session">
      <SessionTop value={percent(at, steps.length)} back={KIND[lesson.kind].route} />
      {step.t === 'q' ? (
        <>
          {step.again && (
            <p className="again" dir="auto">
              {t('once')}
            </p>
          )}
          {step.story && (
            <details className="story-again">
              <summary dir="auto">{t('readStory')}</summary>
              {step.story.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </details>
          )}
          <QuestionView
            key={at}
            q={step.q}
            onNext={forward}
            onAnswer={(ok, given) => {
              // A question you miss comes back at the end, until you get it right.
              if (!ok) setSteps((s) => [...s, { ...step, q: step.q.kind === 'choice' ? ready(step.q, Math.random) : step.q, again: true }]);
              if (step.again) return;
              const now = Date.now();
              if (ok) setRight(right + 1);
              else setWrong([...wrong, { q: step.q, given, date: now }]);
              update((u) => recordAnswer(u, step.q, ok, given, now));
            }}
          />
        </>
      ) : (
        <Teach key={at} step={step} onNext={forward} />
      )}
    </main>
  );
}

function Teach({ step, onNext }: { step: Exclude<Step, { t: 'q' }>; onNext: () => void }) {
  const t = useT();
  if (step.t === 'roleplay') return <RolePlay lesson={step.lesson} onNext={onNext} />;
  return (
    <section className="teach">
      {step.t === 'word' && <WordCard word={step.word} />}
      {step.t === 'rule' && <Rule lesson={step.lesson} />}
      {step.t === 'tip' && <Tip lesson={step.lesson} />}
      {step.t === 'pattern' && <Pattern lesson={step.lesson} />}
      {step.t === 'read' && <Story lesson={step.lesson} />}
      {step.t === 'talk' && <Talk lesson={step.lesson} />}
      {step.t === 'phrases' && <Phrases lesson={step.lesson} />}
      <button type="button" className="btn wide" onClick={onNext} autoFocus>
        {t('next')}
      </button>
    </section>
  );
}

function WordCard({ word }: { word: Word }) {
  const t = useT();
  const { lang, settings } = useUser();
  const own = useTranslate()(word.tr);
  useEffect(() => {
    speak(word.word, settings);
    // Only when a new word opens.
    // eslint-disable-next-line
  }, [word.id]);
  return (
    <>
      <p className="task" dir="auto">
        {t('newWord')}
      </p>
      <div className="word-card">
        <div className="picture" aria-hidden>
          {word.picture}
        </div>
        <h1>{word.word}</h1>
        {own && (
          <Native lang={lang} block>
            {own}
          </Native>
        )}
        <p className="sound">Say: {word.sound}</p>
        <Speak text={word.word} big slow />
      </div>
      <dl className="facts">
        <dt dir="auto">{t('meaning')}</dt>
        <dd>{word.meaning}</dd>
        <dt dir="auto">{t('example')}</dt>
        <dd>
          <Marked text={markWord(word.example, word.word)} /> <Speak text={word.example} />
        </dd>
      </dl>
      <SaveWord word={word} />
    </>
  );
}

function Rule({ lesson }: { lesson: GrammarLesson }) {
  const t = useT();
  const { lang } = useUser();
  const own = useTranslate()(lesson.tr);
  return (
    <>
      <h1>{lesson.title}</h1>
      <p className="idea">
        {lesson.idea} <Speak text={lesson.idea} />
      </p>
      {own && (
        <Native lang={lang} block>
          {own}
        </Native>
      )}
      <h2 dir="auto">{t('example')}</h2>
      <ul className="examples">
        {lesson.examples.map((e) => (
          <li key={e}>
            <span>
              <Marked text={e} />
            </span>
            <Speak text={e} />
          </li>
        ))}
      </ul>
    </>
  );
}
function Tip({ lesson: { tip } }: { lesson: GrammarLesson }) {
  const t = useT();
  return (
    <>
      <h1 className="with-icon" dir="auto">
        <TriangleAlert aria-hidden />
        {t('watchOut')}
      </h1>
      <div className="compare">
        <p className="no">
          <b>Do not say</b>
          <s>{tip.wrong}</s>
        </p>
        <p className="yes">
          <b>Say</b>
          <span>
            {tip.right} <Speak text={tip.right} />
          </span>
        </p>
      </div>
      <p className="idea">{tip.why}</p>
    </>
  );
}
function Pattern({ lesson }: { lesson: SentenceLesson }) {
  const t = useT();
  return (
    <>
      <h1>{lesson.title}</h1>
      <p className="idea">
        {lesson.idea} <Speak text={lesson.idea} />
      </p>
      <p className="pattern" aria-label={lesson.pattern.join(', then ')}>
        {lesson.pattern.map((p) => (
          <span key={p}>{p}</span>
        ))}
      </p>
      <h2 dir="auto">{t('example')}</h2>
      <ul className="examples">
        {lesson.sentences.slice(0, 3).map((s) => (
          <li key={s.text}>
            <span>{s.text}</span>
            <Speak text={s.text} />
          </li>
        ))}
      </ul>
    </>
  );
}
function Story({ lesson }: { lesson: ReadingLesson }) {
  const t = useT();
  return (
    <>
      <p className="task" dir="auto">
        {t('readStory')}
      </p>
      <h1>
        <span aria-hidden>{lesson.picture}</span> {lesson.title}
      </h1>
      <Speak text={lesson.text.join(' ')} big slow />
      <ul className="story">
        {lesson.text.map((p) => (
          <li key={p}>
            <span>{p}</span>
            <Speak text={p} />
          </li>
        ))}
      </ul>
      <h2 dir="auto">{t('newWord')}</h2>
      <dl className="glossary">
        {lesson.help.map(([word, meaning]) => (
          <div key={word}>
            <dt>
              <mark>{word}</mark>
            </dt>
            <dd>{meaning}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function Talk({ lesson }: { lesson: TalkLesson }) {
  const { settings } = useUser();
  const t = useT();
  const [line, setLine] = useState<number | null>(null);
  useEffect(() => {
    if (line === null) return;
    const ok = speak(lesson.lines[line], settings, false, () => setLine(line + 1 < lesson.lines.length ? line + 1 : null));
    if (!ok) setLine(null);
    // Reads one line, then moves to the next.
    // eslint-disable-next-line
  }, [line]);
  return (
    <>
      <h1>
        <span aria-hidden>{lesson.picture}</span> {lesson.title}
      </h1>
      <p className="lead">{lesson.place}</p>
      <button
        type="button"
        className="btn line"
        onClick={() => {
          if (line !== null) stopSpeaking();
          setLine(line === null ? 0 : null);
        }}
      >
        {line === null ? <Play aria-hidden /> : <Pause aria-hidden />}
        {line === null ? t('listen') : t('close')}
      </button>
      <ul className="chat">
        {lesson.lines.map((text, i) => (
          <li key={i} className={`${i % 2 ? 'b' : 'a'} ${line === i ? 'now' : ''}`}>
            <small>{lesson.people[i % 2]}</small>
            <span>
              {text} <Speak text={text} />
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
function Phrases({ lesson }: { lesson: TalkLesson }) {
  const t = useT();
  return (
    <>
      <h1 dir="auto">{t('usefulPhrases')}</h1>
      <ul className="phrases">
        {lesson.phrases.map(([phrase, use]) => (
          <li key={phrase}>
            <p>
              <mark>{phrase}</mark> <Speak text={phrase} />
            </p>
            <p>{use}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
/** The app says one part, and the learner says the other part out loud. */
function RolePlay({ lesson, onNext }: { lesson: TalkLesson; onNext: () => void }) {
  const t = useT();
  const { settings } = useUser();
  const [at, setAt] = useState(0);
  const mine = lesson.people.indexOf('You');
  const isMine = at % 2 === mine;
  useEffect(() => {
    if (!isMine) speak(lesson.lines[at], settings);
    // Only when the conversation moves on.
    // eslint-disable-next-line
  }, [at]);
  return (
    <section className="teach">
      <h1 dir="auto">{t('yourTurn')}</h1>
      <ul className="chat">
        {lesson.lines.slice(0, at + 1).map((text, i) => (
          <li key={i} className={`${i % 2 === mine ? 'b' : 'a'} ${i === at ? 'now' : ''}`}>
            <small dir="auto">{i === at && isMine ? t('sayAloud') : lesson.people[i % 2]}</small>
            <span>
              {text} <Speak text={text} />
            </span>
          </li>
        ))}
      </ul>
      <button type="button" className="btn wide" autoFocus onClick={() => (at + 1 < lesson.lines.length ? setAt(at + 1) : onNext())}>
        {t(at + 1 < lesson.lines.length ? 'next' : 'finish')}
      </button>
    </section>
  );
}
