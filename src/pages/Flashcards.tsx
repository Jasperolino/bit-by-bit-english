import { useState } from 'react';
import { ArrowRight, Brain, Check, Layers, NotebookPen, RefreshCw, RotateCcw } from 'lucide-react';
import type { Card, User } from '../types';
import { DECKS, cards } from '../data/curriculum';
import { wordById } from '../data/vocab';
import { Marked, Native, SaveWord, SessionTop, Speak, markWord, useTranslate } from '../components/ui';
import { useT } from '../lib/i18n';
import { currentLevel, recordCard } from '../lib/progress';
import { chooseCards, isDifficult, isDue } from '../lib/srs';
import { update, useUser } from '../lib/store';
import { percent, shuffle } from '../lib/util';

const SESSION = 10;

/** All cards of a deck that fit this learner's level. */
function deckCards(user: User, deck: string): Card[] {
  if (deck === 'notebook') {
    return user.notes.map((n) => ({
      id: n.wordId ?? `note:${n.id}`,
      deck: 'vocab',
      level: 1,
      front: n.word,
      picture: n.wordId ? wordById.get(n.wordId)?.picture : undefined,
      sound: n.wordId ? wordById.get(n.wordId)?.sound : undefined,
      back: n.meaning,
      example: n.note || (n.wordId ? (wordById.get(n.wordId)?.example ?? '') : ''),
      say: n.word,
      tr: n.wordId ? wordById.get(n.wordId)?.tr : undefined,
    }));
  }
  if (deck === 'difficult') return cards.filter((c) => isDifficult(user.cards[c.id]));
  if (deck === 'learned') return cards.filter((c) => c.deck === 'vocab' && user.cards[c.id]);
  const list = deck === 'all' ? cards : cards.filter((c) => c.deck === deck);
  const lowest = Math.min(...list.map((c) => c.level));
  const level = Math.max(currentLevel(user), lowest);
  return list.filter((c) => c.level <= level || user.cards[c.id]);
}

function chooseSession(user: User, deck: string, now: number, extra: boolean): Card[] {
  const list = deckCards(user, deck);
  // These two decks are for extra review, so their cards do not have to be ready.
  if (extra || deck === 'difficult' || deck === 'learned') return shuffle(list.filter((c) => extra || user.cards[c.id])).slice(0, SESSION);
  return chooseCards(list, user.cards, now, SESSION);
}

export function CardsPage() {
  const user = useUser();
  const t = useT();
  const now = Date.now();
  const row = (deck: string, name: string, Icon: typeof Layers, note?: string) => {
    const list = deckCards(user, deck);
    const due = list.filter((c) => isDue(user.cards[c.id], now)).length;
    const fresh = list.filter((c) => !user.cards[c.id]).length;
    return (
      <a key={deck} className="row open" href={`#/cards/${deck}`}>
        <span className="row-icon">
          <Icon aria-hidden />
        </span>
        <span className="row-text">
          <b dir="auto">{name}</b>
          <small>{note ?? `${due} to review, ${fresh} new`}</small>
        </span>
      </a>
    );
  };
  const difficult = deckCards(user, 'difficult').length;
  const learned = deckCards(user, 'learned').length;
  return (
    <main className="page">
      <h1 dir="auto">{t('cards')}</h1>
      <p className="lead">Look at the card. Try to remember. Cards you forget come back sooner, and cards you know come back later.</p>
      <a className="next-lesson" href="#/cards/all">
        <span>
          <b>Practice {SESSION} cards</b>
          <span>The best cards for you today, from every group</span>
        </span>
        <span className="btn sun">
          {t('start')}
          <ArrowRight aria-hidden />
        </span>
      </a>
      <section>
        <h2>Choose a group</h2>
        <div className="rows">{DECKS.map((d) => row(d.id, t(d.key), Layers))}</div>
      </section>
      <section>
        <h2>Review</h2>
        <div className="rows">
          {row('difficult', 'Difficult cards', Brain, `${difficult} cards you missed`)}
          {row('learned', 'Words I learned before', RefreshCw, `${learned} words`)}
          {row('notebook', t('notebook'), NotebookPen, `${user.notes.length} words`)}
        </div>
      </section>
    </main>
  );
}

export function CardSession({ deck }: { deck: string }) {
  const [round, setRound] = useState({ n: 0, extra: false });
  return <Session key={`${deck}:${round.n}`} deck={deck} extra={round.extra} onAgain={(extra) => setRound({ n: round.n + 1, extra })} />;
}

function Session({ deck, extra, onAgain }: { deck: string; extra: boolean; onAgain: (extra: boolean) => void }) {
  const user = useUser();
  const t = useT();
  const translate = useTranslate();
  const [queue, setQueue] = useState(() => chooseSession(user, deck, Date.now(), extra));
  const [total] = useState(queue.length);
  const [open, setOpen] = useState(false);
  const [missed, setMissed] = useState<string[]>([]);
  const card = queue[0];

  if (!card) {
    const some = deckCards(user, deck).length > 0;
    return (
      <main className="session results">
        {total ? (
          <>
            <h1>Well done! You finished {total} cards.</h1>
            <div className="score-box">
              <dl>
                <div>
                  <dt dir="auto">{t('know')}</dt>
                  <dd>{total - missed.length}</dd>
                </div>
                <div>
                  <dt dir="auto">{t('wrongCount')}</dt>
                  <dd>{missed.length}</dd>
                </div>
              </dl>
            </div>
            {missed.length > 0 && <p className="lead">The cards you missed will come back first next time.</p>}
          </>
        ) : some ? (
          <>
            <h1>No cards to review now.</h1>
            <p className="lead">You know these well. They will come back in a few days. You can still practice them now.</p>
          </>
        ) : (
          <>
            <h1>There are no cards here yet.</h1>
            <p className="lead">Finish a lesson or save a word, then come back.</p>
          </>
        )}
        <div className="actions">
          {some && (
            <button type="button" className="btn" onClick={() => onAgain(!total)}>
              <RotateCcw aria-hidden />
              {t(total ? 'once' : 'start')}
            </button>
          )}
          <a className="btn line" href="#/cards">
            {t('cards')}
          </a>
        </div>
      </main>
    );
  }

  const own = translate(card.tr);
  const word = wordById.get(card.id);
  const answer = (knew: boolean) => {
    update((u) => recordCard(u, card.id, knew, Date.now()));
    setOpen(false);
    const rest = queue.slice(1);
    if (!knew && !missed.includes(card.id)) setMissed([...missed, card.id]);
    // A card you do not know comes back after three other cards.
    setQueue(knew ? rest : [...rest.slice(0, 3), card, ...rest.slice(3)]);
  };
  return (
    <main className="session">
      <SessionTop value={percent(total - queue.length, total)} back="cards" />
      <button type="button" className={open ? 'flash open' : 'flash'} onClick={() => setOpen(!open)} aria-expanded={open}>
        {card.deck === 'sentences' && <small dir="auto">{t('arrange')}</small>}
        {card.picture && (
          <span className="picture" aria-hidden>
            {card.picture}
          </span>
        )}
        <span className="front">{card.front}</span>
        {open ? (
          <span className="back" aria-live="polite">
            {own && <Native lang={user.lang}>{own}</Native>}
            <b>{card.back}</b>
            {card.sound && <span className="sound">Say: {card.sound}</span>}
            {card.example && (
              <span>
                <Marked text={word ? markWord(card.example, card.front) : card.example} />
              </span>
            )}
          </span>
        ) : (
          <small dir="auto">{t('tapCard')}</small>
        )}
      </button>
      {(open || card.deck === 'vocab' || card.deck === 'expressions') && <Speak key={card.id} text={card.say} big slow />}
      {open ? (
        <>
          <div className="know">
            <button type="button" className="btn try" onClick={() => answer(false)}>
              <RefreshCw aria-hidden />
              {t('dontKnow')}
            </button>
            <button type="button" className="btn good" onClick={() => answer(true)}>
              <Check aria-hidden />
              {t('know')}
            </button>
          </div>
          {word && <SaveWord word={word} />}
        </>
      ) : (
        <button type="button" className="btn wide" onClick={() => setOpen(true)}>
          {t('showAnswer')}
        </button>
      )}
    </main>
  );
}
