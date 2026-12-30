import type { Card, DeckId, Lesson, Level } from '../types';
import { allWords, vocabLessons } from './vocab';
import { grammarLessons } from './grammar';
import { readingLessons, sentenceLessons, talkLessons } from './practice';

export const LEVELS: Level[] = [1, 2, 3, 4, 5, 6];

const everyLesson: Lesson[] = [...vocabLessons, ...grammarLessons, ...sentenceLessons, ...readingLessons, ...talkLessons];
export const lessonById = new Map(everyLesson.map((l) => [l.id, l]));

/** The order in which lessons open. New words come first, then a rule, then real use. */
const order: Record<Level, string> = {
  1: 'v-hello t-intro v-family g-nouns g-pronouns v-numbers g-be v-colors s-1 v-food g-my v-things r-family',
  2: 'v-actions g-verbs v-feelings t-friends g-present v-animals g-articles g-plurals r-morning v-places g-adjectives s-2 v-time v-days t-shopping r-market',
  3: 'v-body g-now v-weather g-prepositions r-doctor g-negative v-travel t-directions g-questions s-3 g-agreement t-food g-joining r-lost',
  4: 'v-routine g-past r-firstday g-future s-4 v-work g-adverbs t-work g-order g-compare t-asking r-garden',
  5: 'v-character g-perfect g-helpers t-interview v-phrasal g-was-doing g-if s-5 r-phonefree',
  6: 'v-idioms g-if-dream g-passive v-academic g-reported t-opinion g-who-which s-6 r-mistakes',
};
export const path: Lesson[] = LEVELS.flatMap((lv) =>
  order[lv].split(' ').map((id) => {
    const lesson = lessonById.get(id);
    if (!lesson) throw new Error(`Unknown lesson in path: ${id}`);
    return lesson;
  }),
);

/* ---------- Flashcards ---------- */

function table(deck: DeckId, rows: string): Card[] {
  return rows.trim().split('\n').map((line) => {
    const [level, front, back, example, say] = line.split('|').map((s) => s.trim());
    return { id: `${deck}:${front}`, deck, level: Number(level) as Level, front, back, example, say: say || front };
  });
}

const expressions = table('expressions', `
1|How are you?|You ask if a person feels good.|“How are you?” “I'm fine, thanks.”
1|Nice to meet you.|You say this the first time you meet someone.|“I'm Ana.” “Nice to meet you, Ana.”
1|See you later!|A friendly goodbye. You will meet again.|I have to go. See you later!
1|You're welcome.|The kind answer to “thank you”.|“Thank you!” “You're welcome.”
2|Here you are.|You say this when you give something to someone.|“A coffee, please.” “Here you are.”
2|Take care!|A kind goodbye. It means “stay well”.|Bye, Tom. Take care!
2|No problem.|It is OK. Do not worry about it.|“Sorry, I'm late.” “No problem.”
3|What's the matter?|You ask why someone looks sad or sick.|You look sad. What's the matter?
3|I'd like …|A polite way to say “I want”.|I'd like a tea, please.
3|Hurry up!|Be faster!|Hurry up! The bus is here.
4|Sounds good.|I agree with your idea.|“Let's eat at six.” “Sounds good.”
4|It's up to you.|You can decide.|“Rice or bread?” “It's up to you.”
4|Never mind.|It is not important now. Forget it.|“What did you say?” “Never mind.”
5|Better late than never.|It is good to do something late, not to never do it.|I learned to read at sixty. Better late than never!
5|I'm looking forward to it.|I am happy that it will happen soon.|The party is on Friday. I'm looking forward to it.
5|It's worth it.|It is hard or expensive, but the result is good.|Learning takes time, but it's worth it.
6|Easier said than done.|It is simple to say but hard to do.|“Just stop worrying.” “Easier said than done!”
6|Let's play it by ear.|Let's decide later, when we know more.|I don't know the weather. Let's play it by ear.
6|To make a long story short|You say this before you give only the main point.|To make a long story short, we missed the plane.`);

const verbs = table('verbs', `
2|be → yesterday?|was / were|I was tired. They were tired.|be, was, were
2|have → yesterday?|had|I had bread for breakfast.|have, had
2|go → yesterday?|went|She went to the market.|go, went
3|eat → yesterday?|ate|We ate fish last night.|eat, ate
3|drink → yesterday?|drank|He drank two cups of tea.|drink, drank
3|see → yesterday?|saw|I saw a big dog.|see, saw
3|come → yesterday?|came|My sister came home late.|come, came
3|do → yesterday?|did|I did my homework.|do, did
3|get → yesterday?|got|He got a new job.|get, got
3|say → yesterday?|said (sounds like “sed”)|She said hello.|say, said
4|take → yesterday?|took|I took the bus.|take, took
4|give → yesterday?|gave|He gave me a gift.|give, gave
4|buy → yesterday?|bought (sounds like “bawt”)|We bought some rice.|buy, bought
4|make → yesterday?|made|My mother made soup.|make, made
4|write → yesterday?|wrote|She wrote a letter.|write, wrote
4|speak → yesterday?|spoke|I spoke to my boss.|speak, spoke
4|think → yesterday?|thought (sounds like “thawt”)|I thought it was Monday.|think, thought
4|read → yesterday?|read (sounds like “red”)|I read a good book last week.|I read a good book last week.
5|I have (go) …|I have gone|She has gone home.|go, went, gone
5|I have (eat) …|I have eaten|We have already eaten.|eat, ate, eaten
5|I have (see) …|I have seen|I have never seen snow.|see, saw, seen
5|I have (write) …|I have written|He has written ten letters.|write, wrote, written
5|I have (take) …|I have taken|Someone has taken my pen.|take, took, taken
6|I have (forget) …|I have forgotten|I have forgotten his name.|forget, forgot, forgotten`);

const confused = table('confused', `
1|he or she?|he = a man or boy. she = a woman or girl.|Ben is my son. He is five. Ana is my sister. She is ten.
2|this or that?|this = near you. that = far from you.|This is my cup. That is your cup, over there.
2|much or many?|many = things you can count. much = things you cannot count.|How many eggs? How much milk?
3|your or you're?|your = it belongs to you. you're = you are.|Your bag is here. You're late.
3|to, too or two?|to = going somewhere. too = also, or more than you want. two = 2.|I go to work. I am tired too. I have two bags.
3|there, their or they're?|there = that place. their = it belongs to them. they're = they are.|Their house is there. They're at home.
3|its or it's?|its = it belongs to it. it's = it is.|It's a nice dog. Its name is Max.
4|listen or hear?|listen = you try to. hear = the sound just comes to your ears.|I hear the rain. I listen to music.
4|say or tell?|say something. tell a person something.|She said hello. She told me her name.
4|borrow or lend?|borrow = you take for a short time. lend = you give for a short time.|Can I borrow your pen? Yes, I can lend you my pen.
4|do or make?|do = work and tasks. make = something new.|I do my homework. I make a cake.
5|then or than?|then = after that. than = for comparing.|I ate, then I slept. He is taller than me.
5|bring or take?|bring = carry it here. take = carry it away.|Bring me a chair. Take this box to Ana.
5|lose or loose?|lose = to not have it anymore. loose = not tight.|Don't lose your key. These pants are loose.
6|affect or effect?|affect = to change something (action). effect = the result (thing).|Rain affects the roads. The effect is slow traffic.
6|economic or economical?|economic = about money in a country. economical = not wasting money.|The country has economic problems. A small car is economical.`);

const grammarCards: Card[] = grammarLessons.map((g) => ({
  id: `grammar:${g.id}`,
  deck: 'grammar',
  level: g.level,
  front: g.title,
  back: g.idea,
  example: g.examples.slice(0, 2).join('  ').replace(/\*/g, ''),
  say: g.examples[0].replace(/\*/g, ''),
  tr: g.tr,
}));

/** Shuffled the same way every time, so the card always looks the same. */
export function mixWords(text: string): string {
  const words = text.replace(/[.?!]$/, '').split(' ');
  const mixed = [...words.filter((_, i) => i % 2 === 1).reverse(), ...words.filter((_, i) => i % 2 === 0)];
  return mixed.join(' / ');
}
const sentenceCards: Card[] = sentenceLessons.flatMap((s) =>
  s.sentences.map((x) => ({
    id: `sentences:${x.text}`,
    deck: 'sentences' as const,
    level: s.level,
    front: mixWords(x.text),
    back: x.text,
    example: x.why,
    say: x.text,
  })),
);

const vocabCards: Card[] = allWords.map((w) => ({
  id: w.id,
  deck: 'vocab',
  level: lessonById.get(w.lesson)!.level,
  front: w.word,
  picture: w.picture,
  sound: w.sound,
  back: w.meaning,
  example: w.example,
  say: w.word,
  tr: w.tr,
}));

export const cards: Card[] = [...vocabCards, ...grammarCards, ...expressions, ...verbs, ...sentenceCards, ...confused];
export const cardById = new Map(cards.map((c) => [c.id, c]));
export const DECKS: { id: DeckId; key: string }[] = [
  { id: 'vocab', key: 'words' },
  { id: 'expressions', key: 'expressions' },
  { id: 'verbs', key: 'verbForms' },
  { id: 'grammar', key: 'grammar' },
  { id: 'sentences', key: 'sentences' },
  { id: 'confused', key: 'confused' },
];
