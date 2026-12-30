import type { GrammarLesson, Level, Question } from '../types';

/** One question per line: question | right answer | wrong | wrong | wrong | why */
export function questionTable(topic: string, table: string): Question[] {
  return table.trim().split('\n').map((line, i) => {
    const [prompt, answer, a, b, c, why] = line.split('|').map((s) => s.trim());
    const blank = prompt.includes('___');
    return {
      id: `${topic}#${i}`,
      kind: 'choice',
      task: blank ? 'fillBlank' : 'chooseAnswer',
      prompt,
      say: blank ? undefined : prompt,
      options: [answer, a, b, c],
      answer,
      why,
      topic,
    };
  });
}

function lesson(
  id: string,
  level: Level,
  title: string,
  idea: string,
  tr: string,
  examples: string,
  tip: string,
  table: string,
): GrammarLesson {
  const [wrong, right, why] = tip.split('|').map((s) => s.trim());
  return {
    kind: 'grammar',
    id,
    level,
    title,
    idea,
    tr: tr.trim().split('\n').map((s) => s.trim()),
    examples: examples.split('|').map((s) => s.trim()),
    tip: { wrong, right, why },
    questions: questionTable(id, table),
  };
}

export const grammarLessons: GrammarLesson[] = [
  lesson('g-nouns', 1, 'Naming words (nouns)',
    'A noun is a naming word. It is the name of a person, a place, an animal or a thing.',
    `Un sustantivo es una palabra que nombra a una persona, un lugar, un animal o una cosa.
     Ang noun ay salitang pangalan ng tao, lugar, hayop o bagay.
     Um substantivo é uma palavra que dá nome a uma pessoa, um lugar, um animal ou uma coisa.
     Un nom est un mot qui désigne une personne, un lieu, un animal ou une chose.
     Noun adalah kata untuk nama orang, tempat, hewan, atau benda.
     الاسم كلمة تسمّي شخصا أو مكانا أو حيوانا أو شيئا.`,
    'My *mother* is kind. | The *school* is big. | The *dog* is happy. | This is my *phone*.',
    'I live in manila. | I live in Manila. | Names of people and places start with a big letter.',
    `
Which word is the name of a thing?|chair|eat|happy|run|A chair is a thing. “Eat” and “run” are actions. “Happy” is a feeling.
Which word is the name of a place?|hospital|sleep|red|walk|A hospital is a place for sick people.
Which word is the name of a person?|teacher|table|write|big|A teacher is a person who helps you learn.
The ___ is on the table.|book|eat|go|sleep|We need the name of a thing. A book is a thing.
Which name is written correctly?|Maria|maria|mARIA|mariA|The name of a person starts with a big letter.`),

  lesson('g-pronouns', 1, 'I, you, he, she, it, we, they',
    'We use small words like “he” and “she” so we do not say a name again and again.',
    `Usamos palabras cortas como “he” (él) y “she” (ella) para no repetir un nombre muchas veces.
     Gumagamit tayo ng maiikling salita tulad ng “he” at “she” (siya) para hindi paulit-ulit ang pangalan.
     Usamos palavras curtas como “he” (ele) e “she” (ela) para não repetir um nome muitas vezes.
     On utilise de petits mots comme « he » (il) et « she » (elle) pour ne pas répéter un nom.
     Kita memakai kata pendek seperti “he” dan “she” (dia) agar tidak mengulang nama terus-menerus.
     نستخدم كلمات قصيرة مثل “he” (هو) و“she” (هي) حتى لا نكرر الاسم.`,
    'Ana is a nurse. *She* is kind. | Ben is my son. *He* is five. | The phone is new. *It* is black. | Ana and Ben are here. *They* are happy. | My friend and I work. *We* are busy.',
    'My mother is here. He is happy. | My mother is here. She is happy. | Use “she” for a woman or girl. Use “he” for a man or boy.',
    `
My father is at work. ___ is a driver.|He|She|It|They|“My father” is one man, so we say “he”.
My sister is here. ___ is ten years old.|She|He|It|We|“My sister” is one girl, so we say “she”.
The book is good. ___ is about animals.|It|He|She|They|A book is one thing, so we say “it”.
Ana and Ben are friends. ___ play in the park.|They|She|He|It|Ana and Ben are two people, so we say “they”.
My brother and I are home. ___ are tired.|We|They|He|It|When “I” am in the group, we say “we”.`),

  lesson('g-be', 1, 'Am, is, are',
    'Use “am” with I. Use “is” with one person or thing. Use “are” with you, we and they.',
    `Usa “am” con I (yo). Usa “is” con una sola persona o cosa. Usa “are” con you, we y they.
     Gamitin ang “am” sa I (ako). Gamitin ang “is” sa isang tao o bagay. Gamitin ang “are” sa you, we at they.
     Use “am” com I (eu). Use “is” com uma só pessoa ou coisa. Use “are” com you, we e they.
     Utilisez « am » avec I (je). Utilisez « is » avec une seule personne ou chose. Utilisez « are » avec you, we et they.
     Pakai “am” dengan I (saya). Pakai “is” untuk satu orang atau benda. Pakai “are” dengan you, we, dan they.
     استخدم “am” مع I (أنا). استخدم “is” مع شخص واحد أو شيء واحد. استخدم “are” مع you و we و they.`,
    'I *am* happy. | She *is* my sister. | It *is* hot today. | You *are* my friend. | They *are* at home.',
    'I is a student. | I am a student. | “I” always goes with “am”.',
    `
I ___ a student.|am|is|are|be|“I” always goes with “am”.
She ___ my sister.|is|am|are|be|“She” is one person, so we use “is”.
They ___ at school.|are|is|am|be|“They” is more than one person, so we use “are”.
The water ___ cold.|is|are|am|be|Water is one thing, so we use “is”.
You ___ very kind.|are|is|am|be|“You” always goes with “are”.`),

  lesson('g-my', 1, 'My, your, his, her',
    'These words tell us who has something. Put them before the thing: my book, her bag.',
    `Estas palabras dicen de quién es algo. Van antes de la cosa: my book (mi libro).
     Sinasabi ng mga salitang ito kung kanino ang isang bagay. Nauuna ang mga ito sa bagay: my book (aking libro).
     Essas palavras dizem de quem é algo. Elas vêm antes da coisa: my book (meu livro).
     Ces mots disent à qui est quelque chose. Ils se placent avant la chose : my book (mon livre).
     Kata-kata ini menunjukkan milik siapa sebuah benda. Letaknya sebelum benda: my book (buku saya).
     هذه الكلمات تبيّن لمن الشيء. نضعها قبل الشيء: my book (كتابي).`,
    'This is *my* phone. | What is *your* name? | He is in *his* room. | She loves *her* son. | We are in *our* house. | They have *their* tickets.',
    'She loves his mother. (her own mother) | She loves her mother. | For a woman or girl, use “her”. For a man or boy, use “his”.',
    `
I have a cat. ___ cat is black.|My|I|Me|He|The cat is with me, so I say “my cat”.
Ana has a bag. ___ bag is red.|Her|His|She|He|Ana is a woman, so we say “her bag”.
Ben has a car. ___ car is new.|His|Her|He|She|Ben is a man, so we say “his car”.
Hello! What is ___ name?|your|you|he|I|Use “your” to ask about the person you are talking to.
We live here. This is ___ house.|our|we|us|they|“We” have the house, so we say “our house”.`),

  lesson('g-verbs', 2, 'Action words (verbs)',
    'A verb is an action word. It tells us what someone or something does.',
    `Un verbo es una palabra de acción. Dice lo que alguien o algo hace.
     Ang verb ay salitang kilos. Sinasabi nito kung ano ang ginagawa ng tao o bagay.
     Um verbo é uma palavra de ação. Diz o que alguém ou algo faz.
     Un verbe est un mot d'action. Il dit ce que quelqu'un ou quelque chose fait.
     Verb adalah kata kerja. Kata ini memberi tahu apa yang dilakukan seseorang atau sesuatu.
     الفعل كلمة تدل على عمل. يخبرنا بما يفعله شخص أو شيء.`,
    'I *eat* rice. | They *run* in the park. | Babies *sleep* a lot. | We *walk* to work. | I *write* my name.',
    'I to eat rice. | I eat rice. | After “I”, use only the action word.',
    `
Which word is an action?|run|table|blue|mother|“Run” is something you do. The other words are not actions.
Which word is an action?|write|pen|happy|school|“Write” is something you do with a pen.
I ___ water every day.|drink|bed|cold|cup|We need an action. “Drink” is the action.
They ___ in a big house.|live|door|big|home|“Live” tells us what they do there.
I am tired. I want to ___.|sleep|bed|night|tired|“Sleep” is the action you do at night.`),

  lesson('g-articles', 2, 'A, an, the',
    'Use “a” or “an” for one thing. Use “an” before the sounds a, e, i, o, u. Use “the” when we both know which one.',
    `Usa “a” o “an” para una sola cosa. Usa “an” antes de los sonidos a, e, i, o, u. Usa “the” cuando los dos sabemos cuál es.
     Gamitin ang “a” o “an” sa isang bagay. Gamitin ang “an” bago ang mga tunog na a, e, i, o, u. Gamitin ang “the” kapag alam nating dalawa kung alin.
     Use “a” ou “an” para uma só coisa. Use “an” antes dos sons a, e, i, o, u. Use “the” quando nós dois sabemos qual é.
     Utilisez « a » ou « an » pour une seule chose. Utilisez « an » devant les sons a, e, i, o, u. Utilisez « the » quand on sait tous les deux de quoi on parle.
     Pakai “a” atau “an” untuk satu benda. Pakai “an” sebelum bunyi a, e, i, o, u. Pakai “the” jika kita berdua tahu benda yang mana.
     استخدم “a” أو “an” لشيء واحد. استخدم “an” قبل أصوات a, e, i, o, u. استخدم “the” عندما نعرف نحن الاثنان أي شيء نقصد.`,
    'I have *a* dog. | She eats *an* apple. | I see *a* cat. *The* cat is black. | Please close *the* door.',
    'I want a egg. | I want an egg. | “Egg” starts with an “e” sound, so we use “an”.',
    `
I want ___ apple.|an|a|two|are|“Apple” starts with an “a” sound, so we use “an”.
He has ___ car.|a|an|two|are|“Car” starts with a “k” sound, so we use “a”.
I have a cat. ___ cat is white.|The|A|An|Two|We already know which cat, so we use “the”.
It is raining. Take ___ umbrella.|an|a|two|is|“Umbrella” starts with a “u” sound, so we use “an”.
___ sun is hot today.|The|A|An|One|There is only one sun, so we say “the sun”.`),

  lesson('g-plurals', 2, 'One and many',
    'For more than one, we usually add -s. Some words add -es. A few words change.',
    `Para más de uno, normalmente añadimos -s. Algunas palabras llevan -es. Unas pocas cambian.
     Kapag higit sa isa, karaniwang nagdadagdag ng -s. May mga salitang -es ang dagdag. May ilang salitang nagbabago.
     Para mais de um, normalmente colocamos -s. Algumas palavras levam -es. Algumas poucas mudam.
     Pour plus d'un, on ajoute en général -s. Certains mots prennent -es. Quelques mots changent.
     Untuk lebih dari satu, biasanya kita menambah -s. Beberapa kata menambah -es. Sedikit kata berubah bentuk.
     لأكثر من واحد نضيف عادة s-. بعض الكلمات تأخذ es-. وكلمات قليلة تتغير.`,
    'one cup, two *cups* | one bus, three *buses* | one baby, two *babies* | one child, four *children* | one man, two *men*',
    'I have two childs. | I have two children. | “Child” is a special word. It changes to “children”.',
    `
I have two ___.|brothers|brother|brotheres|a brother|Two is more than one, so we add -s.
There are three ___ at the stop.|buses|bus|busies|a bus|“Bus” ends in -s, so we add -es.
She has four ___.|children|child|childs|childrens|“Child” is a special word. It changes to “children”.
I need one ___.|cup|cups|cupes|two cups|One means we do not add -s.
Two ___ are talking.|women|woman|womans|womens|“Woman” is a special word. It changes to “women”.`),

  lesson('g-adjectives', 2, 'Describing words (adjectives)',
    'An adjective tells us more about a person or thing. Put it before the thing, or after am, is, are.',
    `Un adjetivo describe a una persona o cosa. Va antes de la cosa, o después de am, is, are.
     Inilalarawan ng adjective ang tao o bagay. Ilagay ito bago ang bagay, o pagkatapos ng am, is, are.
     Um adjetivo descreve uma pessoa ou coisa. Ele vem antes da coisa, ou depois de am, is, are.
     Un adjectif décrit une personne ou une chose. Il se place avant la chose, ou après am, is, are.
     Adjective menjelaskan orang atau benda. Letaknya sebelum benda, atau sesudah am, is, are.
     الصفة تصف شخصا أو شيئا. نضعها قبل الشيء، أو بعد am و is و are.`,
    'a *big* house | a *red* car | The soup is *hot*. | My sister is *tall*. | They have a *small* dog.',
    'I have a car red. | I have a red car. | In English, the describing word comes before the thing.',
    `
Which word describes something?|small|table|eat|father|“Small” tells us about size.
Which is correct?|a blue shirt|a shirt blue|blue a shirt|shirt a blue|The describing word comes before the thing.
Ice is ___.|cold|run|water|eat|“Cold” tells us how ice feels.
She has two ___ dogs.|big|bigs|a big|bigger than|Describing words never take -s.
An elephant is not small. It is ___.|big|little|thin|short|“Big” is the opposite of “small”.`),

  lesson('g-present', 2, 'Things we do every day (present)',
    'Use this for things you do often. With he, she and it, add -s to the action word.',
    `Úsalo para cosas que haces a menudo. Con he, she e it, añade -s a la palabra de acción.
     Gamitin ito sa mga bagay na madalas mong ginagawa. Sa he, she at it, dagdagan ng -s ang salitang kilos.
     Use para coisas que você faz com frequência. Com he, she e it, coloque -s na palavra de ação.
     Utilisez-le pour ce que vous faites souvent. Avec he, she et it, ajoutez -s au mot d'action.
     Pakai ini untuk hal yang sering dilakukan. Dengan he, she, dan it, tambahkan -s pada kata kerja.
     استخدم هذا للأشياء التي تفعلها كثيرا. مع he و she و it أضف s- إلى الفعل.`,
    'I *work* every day. | She *works* in a shop. | He *goes* to school. | They *live* here. | It *rains* a lot.',
    'She work in a bank. | She works in a bank. | With “she”, the action word needs -s.',
    `
He ___ coffee every morning.|drinks|drink|drinking|are drink|“He” is one person, so we add -s.
I ___ in a small house.|live|lives|living|am live|With “I”, we do not add -s.
My mother ___ to work by bus.|goes|go|going|gos|“My mother” is “she”. “Go” changes to “goes”.
They ___ football on Sunday.|play|plays|playing|is play|With “they”, we do not add -s.
She ___ two children.|has|have|haves|having|With he, she and it, “have” changes to “has”.`),

  lesson('g-now', 3, 'Things happening now',
    'To talk about now, use am, is or are, and add -ing to the action word.',
    `Para hablar de lo que pasa ahora, usa am, is o are, y añade -ing a la palabra de acción.
     Para sa nangyayari ngayon, gamitin ang am, is o are, at dagdagan ng -ing ang salitang kilos.
     Para falar do que acontece agora, use am, is ou are, e coloque -ing na palavra de ação.
     Pour parler de ce qui se passe maintenant, utilisez am, is ou are, et ajoutez -ing au mot d'action.
     Untuk hal yang terjadi sekarang, pakai am, is, atau are, dan tambahkan -ing pada kata kerja.
     للكلام عما يحدث الآن، استخدم am أو is أو are وأضف ing- إلى الفعل.`,
    'I *am reading* now. | She *is eating*. | They *are playing* outside. | It *is raining*.',
    'She eating now. | She is eating now. | Do not forget the small word: am, is or are.',
    `
She ___ going to school.|is|am|are|be|“She” is one person, so we use “is”.
They ___ playing football now.|are|is|am|be|“They” goes with “are”.
Look! It is ___.|raining|rain|rains|rained|It is happening now, so we add -ing.
I ___ cooking dinner now.|am|is|are|be|“I” always goes with “am”.
Be quiet. The baby ___.|is sleeping|sleep|are sleeping|sleeping|The baby is one person: “is” + “sleeping”.`),

  lesson('g-prepositions', 3, 'Place and time words (prepositions)',
    'Small words like in, on, under and at tell us where something is or when it happens.',
    `Palabras pequeñas como in, on, under y at nos dicen dónde está algo o cuándo pasa.
     Ang maliliit na salita tulad ng in, on, under at at ay nagsasabi kung nasaan ang bagay o kailan ito nangyayari.
     Palavras pequenas como in, on, under e at dizem onde algo está ou quando acontece.
     De petits mots comme in, on, under et at disent où se trouve une chose ou quand elle se passe.
     Kata kecil seperti in, on, under, dan at memberi tahu di mana sesuatu berada atau kapan terjadi.
     كلمات صغيرة مثل in و on و under و at تخبرنا أين يوجد الشيء أو متى يحدث.`,
    'The milk is *in* the cup. | The book is *on* the table. | The cat is *under* the bed. | I start *at* eight o\'clock. | We meet *on* Monday. | My birthday is *in* May.',
    'We meet in Monday. | We meet on Monday. | Use “on” with days, “at” with clock times and “in” with months.',
    `
The keys are ___ my bag.|in|on|at|under of|The keys are inside the bag, so we use “in”.
The shop opens ___ nine o'clock.|at|on|in|to|Use “at” with a clock time.
We rest ___ Sunday.|on|at|in|to|Use “on” with a day.
The plate is ___ the table.|on|in|at|to|The plate touches the top of the table, so we use “on”.
My birthday is ___ June.|in|on|at|to|Use “in” with a month.`),

  lesson('g-negative', 3, 'Saying no (negative sentences)',
    'Add “not” after am, is, are. With other action words, use “do not” (don\'t) or “does not” (doesn\'t).',
    `Pon “not” después de am, is, are. Con otras palabras de acción, usa “do not” (don't) o “does not” (doesn't).
     Ilagay ang “not” pagkatapos ng am, is, are. Sa ibang salitang kilos, gamitin ang “do not” (don't) o “does not” (doesn't).
     Coloque “not” depois de am, is, are. Com outras palavras de ação, use “do not” (don't) ou “does not” (doesn't).
     Mettez « not » après am, is, are. Avec les autres mots d'action, utilisez « do not » (don't) ou « does not » (doesn't).
     Tambahkan “not” sesudah am, is, are. Dengan kata kerja lain, pakai “do not” (don't) atau “does not” (doesn't).
     ضع “not” بعد am و is و are. مع الأفعال الأخرى استخدم “do not” (don't) أو “does not” (doesn't).`,
    'I am *not* tired. | He is *not* here. | I *do not* like fish. | She *doesn\'t* eat meat. | They *don\'t* work today.',
    'She doesn\'t likes tea. | She doesn\'t like tea. | “Doesn\'t” already has the -s, so the action word has no -s.',
    `
I ___ like cold weather.|do not|does not|am not|is not|With “I” and an action word, use “do not”.
She ___ eat meat.|does not|do not|is not|are not|With “she” and an action word, use “does not”.
They ___ at home today.|are not|do not|does not|is not|There is no action word here, so use “are not”.
He doesn't ___ coffee.|drink|drinks|drinking|drank|After “doesn't”, the action word has no -s.
I ___ hungry now.|am not|do not|does not|are not|“Hungry” is a feeling. Use “am not” with “I”.`),

  lesson('g-questions', 3, 'Asking questions',
    'To ask, move am, is or are to the front. With other action words, start with “do” or “does”.',
    `Para preguntar, pon am, is o are al principio. Con otras palabras de acción, empieza con “do” o “does”.
     Para magtanong, ilagay ang am, is o are sa unahan. Sa ibang salitang kilos, magsimula sa “do” o “does”.
     Para perguntar, coloque am, is ou are no começo. Com outras palavras de ação, comece com “do” ou “does”.
     Pour poser une question, mettez am, is ou are au début. Avec les autres mots d'action, commencez par « do » ou « does ».
     Untuk bertanya, pindahkan am, is, atau are ke depan. Dengan kata kerja lain, mulai dengan “do” atau “does”.
     لطرح سؤال، ضع am أو is أو are في البداية. مع الأفعال الأخرى ابدأ بـ “do” أو “does”.`,
    '*Are* you ready? | *Is* she your sister? | *Do* you like tea? | *Does* he work here? | *Where* do you live? | *What* is your name?',
    'You like tea? | Do you like tea? | Start the question with “do”.',
    `
___ you speak English?|Do|Does|Are|Is|“Speak” is an action word. With “you”, use “do”.
___ she your teacher?|Is|Do|Does|Are|There is no action word. With “she”, use “is”.
___ he live near here?|Does|Do|Is|Are|“Live” is an action word. With “he”, use “does”.
___ is the bus stop?|Where|Who|When|Why|“Where” asks about a place.
___ do you start work? At eight.|When|Who|Where|What|“At eight” is a time, so we ask “when”.`),

  lesson('g-agreement', 3, 'Matching words (subject and verb)',
    'The person and the action word must match. One person: she walks. Many people: they walk.',
    `La persona y la palabra de acción deben ir de acuerdo. Una persona: she walks. Muchas personas: they walk.
     Dapat magkatugma ang tao at ang salitang kilos. Isang tao: she walks. Maraming tao: they walk.
     A pessoa e a palavra de ação devem combinar. Uma pessoa: she walks. Muitas pessoas: they walk.
     La personne et le mot d'action doivent aller ensemble. Une personne : she walks. Plusieurs personnes : they walk.
     Orang dan kata kerja harus cocok. Satu orang: she walks. Banyak orang: they walk.
     يجب أن يتوافق الشخص مع الفعل. شخص واحد: she walks. أشخاص كثيرون: they walk.`,
    'My *brother works* here. | My *brothers work* here. | *Ana and Ben live* near me. | *Everyone is* here.',
    'My friends lives here. | My friends live here. | “Friends” is more than one, so the action word has no -s.',
    `
My friends ___ near the park.|live|lives|living|is live|“Friends” is more than one, so there is no -s on “live”.
The dog ___ a lot.|barks|bark|barking|are bark|“The dog” is one, so we add -s.
Ana and Ben ___ in a bank.|work|works|working|is work|Ana and Ben are two people, so there is no -s.
Everyone ___ happy today.|is|are|am|be|“Everyone” feels like many people, but in English it goes with “is”.
The children ___ hungry.|are|is|am|be|“Children” is more than one, so we use “are”.`),

  lesson('g-joining', 3, 'Joining words (and, but, or, because, so)',
    'These words join two ideas. “And” adds. “But” shows a difference. “Because” gives a reason.',
    `Estas palabras unen dos ideas. “And” suma. “But” muestra una diferencia. “Because” da una razón.
     Pinagdurugtong ng mga ito ang dalawang ideya. “And” ay dagdag. “But” ay pagkakaiba. “Because” ay dahilan.
     Essas palavras juntam duas ideias. “And” soma. “But” mostra uma diferença. “Because” dá um motivo.
     Ces mots relient deux idées. « And » ajoute. « But » montre une différence. « Because » donne une raison.
     Kata-kata ini menghubungkan dua ide. “And” menambah. “But” menunjukkan perbedaan. “Because” memberi alasan.
     هذه الكلمات تربط فكرتين. “And” للإضافة. “But” للاختلاف. “Because” للسبب.`,
    'I like tea *and* coffee. | I am tired, *but* I am happy. | Do you want rice *or* bread? | I am in bed *because* I am sick. | It is raining, *so* I need an umbrella.',
    'I am late so the bus is late. | I am late because the bus is late. | “Because” comes before the reason. “So” comes before the result.',
    `
I like rice ___ fish.|and|but|because|so|I like both things, so we add them with “and”.
He is rich, ___ he is not happy.|but|or|because|so|The two ideas are different, so we use “but”.
I am at home ___ I am sick.|because|but|or|so|“I am sick” is the reason, so we use “because”.
Do you want tea ___ coffee?|or|so|but|because|You can choose one, so we use “or”.
I was hungry, ___ I made lunch.|so|because|or|but|Making lunch is the result, so we use “so”.`),

  lesson('g-past', 4, 'Yesterday and before (past)',
    'For finished things, we often add -ed: work, worked. Some words change: go, went. After “did not”, use the short word.',
    `Para cosas terminadas, a menudo añadimos -ed: work, worked. Algunas palabras cambian: go, went. Después de “did not”, usa la forma simple.
     Sa mga bagay na tapos na, madalas nagdadagdag ng -ed: work, worked. May mga nagbabago: go, went. Pagkatapos ng “did not”, gamitin ang simpleng salita.
     Para coisas terminadas, muitas vezes colocamos -ed: work, worked. Algumas palavras mudam: go, went. Depois de “did not”, use a forma simples.
     Pour les choses finies, on ajoute souvent -ed : work, worked. Certains mots changent : go, went. Après « did not », utilisez la forme simple.
     Untuk hal yang sudah selesai, kita sering menambah -ed: work, worked. Beberapa kata berubah: go, went. Sesudah “did not”, pakai kata dasarnya.
     للأشياء المنتهية نضيف غالبا ed-: work, worked. وبعض الكلمات تتغير: go, went. بعد “did not” استخدم الفعل البسيط.`,
    'I *worked* yesterday. | She *went* to school. | We *ate* fish last night. | He *was* sick. They *were* tired. | I *did not see* him.',
    'I didn\'t went home. | I didn\'t go home. | “Didn\'t” already shows the past, so use the short word “go”.',
    `
I ___ to school yesterday.|went|go|goed|going|“Yesterday” is finished. “Go” changes to “went”.
She ___ the house last Saturday.|cleaned|clean|cleans|cleaning|“Last Saturday” is finished, so we add -ed.
We ___ tired last night.|were|was|are|is|With “we” in the past, use “were”.
He didn't ___ me.|call|called|calls|calling|After “didn't”, use the short word.
Did you ___ breakfast?|eat|ate|eaten|eating|After “did”, use the short word.`),

  lesson('g-future', 4, 'Tomorrow and after (future)',
    'Use “will” for a promise or a choice you make now. Use “am / is / are going to” for a plan.',
    `Usa “will” para una promesa o una decisión de ahora. Usa “am / is / are going to” para un plan.
     Gamitin ang “will” sa pangako o desisyong ngayon lang ginawa. Gamitin ang “am / is / are going to” sa plano.
     Use “will” para uma promessa ou uma decisão de agora. Use “am / is / are going to” para um plano.
     Utilisez « will » pour une promesse ou une décision prise maintenant. Utilisez « am / is / are going to » pour un projet.
     Pakai “will” untuk janji atau keputusan saat ini. Pakai “am / is / are going to” untuk rencana.
     استخدم “will” للوعد أو لقرار تتخذه الآن. استخدم “am / is / are going to” للخطة.`,
    'I *will call* you tomorrow. | She *will be* happy. | I *am going to visit* my mother on Sunday. | They *will not* (won\'t) *come*.',
    'I will to study tomorrow. | I will study tomorrow. | After “will”, use the short word without “to”.',
    `
I ___ study tomorrow.|will|did|was|am|“Tomorrow” has not happened yet, so we use “will”.
She will ___ us next week.|visit|visits|visited|visiting|After “will”, use the short word.
We ___ going to buy a house.|are|will|is|do|“Going to” needs am, is or are. With “we”, use “are”.
Don't worry. I ___ forget.|won't|don't will|not|am not|“Won't” is the short way to say “will not”.
He is going ___ a doctor.|to be|be|is|being|After “going”, use “to” and the short word.`),

  lesson('g-adverbs', 4, 'How we do things (adverbs)',
    'Adverbs tell us how, or how often, we do something. Many end in -ly: slow, slowly.',
    `Los adverbios dicen cómo o cada cuánto hacemos algo. Muchos terminan en -ly: slow, slowly.
     Sinasabi ng adverb kung paano o gaano kadalas natin ginagawa ang isang bagay. Marami ang nagtatapos sa -ly: slow, slowly.
     Os advérbios dizem como ou com que frequência fazemos algo. Muitos terminam em -ly: slow, slowly.
     Les adverbes disent comment, ou à quelle fréquence, on fait quelque chose. Beaucoup finissent en -ly : slow, slowly.
     Adverb memberi tahu bagaimana atau seberapa sering kita melakukan sesuatu. Banyak yang berakhir dengan -ly: slow, slowly.
     الظرف يخبرنا كيف نفعل الشيء أو كم مرة نفعله. كثير منها ينتهي بـ ly-: slow, slowly.`,
    'Please speak *slowly*. | She sings *beautifully*. | He drives *carefully*. | I *always* wake up early. | He works *hard*. | You speak English *well*.',
    'She sings good. | She sings well. | “Good” describes a thing. “Well” tells us how someone does something.',
    `
Please drive ___.|carefully|careful|care|caring|We are saying how to drive, so we add -ly.
He speaks English very ___.|well|good|goodly|nice|“Well” tells us how he speaks.
The old man walks ___.|slowly|slow|slowness|more slow|We are saying how he walks, so we add -ly.
I ___ drink coffee. I drink it every day.|always|never|slowly|badly|“Every day” means “always”.
She works very ___.|hard|hardly|hardness|harder than|“Hard” does not change. “Hardly” means “almost not”.`),

  lesson('g-order', 4, 'Word order in a sentence',
    'Most English sentences follow this order: who, action, what, where, when.',
    `La mayoría de las oraciones en inglés siguen este orden: quién, acción, qué, dónde, cuándo.
     Karamihan ng pangungusap sa Ingles ay ganito ang ayos: sino, kilos, ano, saan, kailan.
     A maioria das frases em inglês segue esta ordem: quem, ação, o quê, onde, quando.
     La plupart des phrases en anglais suivent cet ordre : qui, action, quoi, où, quand.
     Kebanyakan kalimat bahasa Inggris mengikuti urutan ini: siapa, tindakan, apa, di mana, kapan.
     معظم الجمل الإنجليزية تتبع هذا الترتيب: من، الفعل، ماذا، أين، متى.`,
    '*I* eat lunch at work every day. | I *eat* lunch at work every day. | I eat *lunch* at work every day. | I eat lunch *at work* every day. | I eat lunch at work *every day*.',
    'I very much like fish. | I like fish very much. | Keep the action and the “what” together: “like fish”.',
    `
Which sentence is correct?|She reads books at home.|She books reads at home.|Reads she books at home.|At home books she reads.|Who (she), action (reads), what (books), where (at home).
Which sentence is correct?|I met Ana at the shop yesterday.|I met yesterday at the shop Ana.|Yesterday met I Ana at the shop.|I Ana met at the shop yesterday.|Who, action, what, where, when.
Which sentence is correct?|He speaks English well.|He speaks well English.|He well speaks English.|Speaks he English well.|Keep the action and the “what” together: “speaks English”.
In “My son plays football”, who does the action?|my son|plays|football|nobody|“My son” is the person who plays.
Which sentence is correct?|I am never late.|I never am late.|Never I am late.|I am late never.|“Never” comes after am, is and are.`),

  lesson('g-compare', 4, 'Comparing things',
    'To compare two things, add -er or use “more”, then “than”. For number one in a group, use “the” with -est or “most”.',
    `Para comparar dos cosas, añade -er o usa “more”, y luego “than”. Para el número uno de un grupo, usa “the” con -est o “most”.
     Para ihambing ang dalawa, dagdagan ng -er o gamitin ang “more”, tapos “than”. Para sa nangunguna sa grupo, gamitin ang “the” na may -est o “most”.
     Para comparar duas coisas, coloque -er ou use “more”, e depois “than”. Para o número um de um grupo, use “the” com -est ou “most”.
     Pour comparer deux choses, ajoutez -er ou utilisez « more », puis « than ». Pour le premier d'un groupe, utilisez « the » avec -est ou « most ».
     Untuk membandingkan dua hal, tambahkan -er atau pakai “more”, lalu “than”. Untuk yang nomor satu, pakai “the” dengan -est atau “most”.
     للمقارنة بين شيئين أضف er- أو استخدم “more” ثم “than”. وللأول في المجموعة استخدم “the” مع est- أو “most”.`,
    'My house is *bigger than* your house. | This phone is *more expensive than* that one. | She is *the tallest* in the class. | This is *the best* day.',
    'He is more tall than me. | He is taller than me. | “Tall” is a short word, so we add -er.',
    `
A car is ___ than a bike.|faster|fast|fastest|more fast|We compare two things. “Fast” is short, so we add -er.
This book is ___ than that one.|more interesting|interestinger|most interesting|interesting|“Interesting” is a long word, so we use “more”.
Today is the ___ day of the year.|hottest|hotter|hot|most hot|It is number one of all days, so we use -est.
My English is ___ than before.|better|gooder|more good|best|“Good” is a special word. It changes to “better”.
She is taller ___ me.|than|then|that|as|After -er, we use “than”.`),

  lesson('g-perfect', 5, 'Life until now (present perfect)',
    'Use “have” or “has” with words like eaten, been and worked. It joins the past to now. We do not say exactly when.',
    `Usa “have” o “has” con palabras como eaten, been y worked. Une el pasado con el presente. No decimos exactamente cuándo.
     Gamitin ang “have” o “has” sa mga salitang tulad ng eaten, been at worked. Iniuugnay nito ang nakaraan sa ngayon. Hindi sinasabi kung kailan mismo.
     Use “have” ou “has” com palavras como eaten, been e worked. Liga o passado ao presente. Não dizemos exatamente quando.
     Utilisez « have » ou « has » avec des mots comme eaten, been et worked. Cela relie le passé au présent. On ne dit pas exactement quand.
     Pakai “have” atau “has” dengan kata seperti eaten, been, dan worked. Ini menghubungkan masa lalu dengan sekarang. Kita tidak menyebut waktu tepatnya.
     استخدم “have” أو “has” مع كلمات مثل eaten و been و worked. يربط الماضي بالحاضر. ولا نذكر متى بالضبط.`,
    'I *have been* to London. | She *has worked* here for five years. | We *have* already *eaten*. | *Have* you ever *seen* snow?',
    'I have seen him yesterday. | I saw him yesterday. | With a finished time like “yesterday”, use the simple past.',
    `
She ___ lived here since 2015.|has|have|is|did|“Since 2015” means it started before and is still true. With “she”, use “has”.
I have never ___ sushi.|eaten|ate|eat|eating|After “have never”, use “eaten”.
Have you ever ___ to Canada?|been|be|was|went|“Have you ever been to…” asks about your life until now.
I ___ him yesterday.|saw|have seen|seen|has seen|“Yesterday” is a finished time, so we use the simple past.
We have worked here ___ three years.|for|since|from|ago|Use “for” with a length of time. Use “since” with a start time.`),

  lesson('g-helpers', 5, 'Can, should, must, might',
    'These helper words change the meaning. Can: able. Should: good idea. Must: necessary. Might: maybe.',
    `Estas palabras de ayuda cambian el significado. Can: poder. Should: buena idea. Must: obligatorio. Might: quizás.
     Binabago ng mga salitang ito ang kahulugan. Can: kaya. Should: mabuting gawin. Must: kailangan. Might: baka.
     Essas palavras mudam o significado. Can: conseguir ou poder. Should: boa ideia. Must: necessário. Might: talvez.
     Ces petits mots changent le sens. Can : pouvoir. Should : bonne idée. Must : obligatoire. Might : peut-être.
     Kata bantu ini mengubah arti. Can: bisa. Should: sebaiknya. Must: harus. Might: mungkin.
     هذه الكلمات المساعدة تغيّر المعنى. Can: يستطيع. Should: من الأفضل. Must: ضروري. Might: ربما.`,
    'I *can* swim. | You *should* see a doctor. | Drivers *must* stop at a red light. | It *might* rain later.',
    'She can to drive. | She can drive. | After these helper words, use the short word without “to”.',
    `
You look sick. You ___ see a doctor.|should|might|would|did|It is a good idea, so we use “should”.
I'm not sure, but it ___ rain today.|might|must|can't|should to|“I'm not sure” means maybe, so we use “might”.
She can ___ three languages.|speak|speaks|to speak|speaking|After “can”, use the short word.
You ___ stop at a red light. It is the law.|must|might|could|would|It is the law, so it is necessary. We use “must”.
You ___ smoke in the hospital. It is not allowed.|must not|might|don't have to|should|“Must not” means it is not allowed.`),

  lesson('g-was-doing', 5, 'In the middle of an action (past)',
    'Use “was” or “were” with -ing for an action that was in the middle when something else happened.',
    `Usa “was” o “were” con -ing para una acción que estaba en curso cuando pasó otra cosa.
     Gamitin ang “was” o “were” na may -ing sa kilos na nagaganap pa nang may ibang nangyari.
     Use “was” ou “were” com -ing para uma ação que estava acontecendo quando outra coisa aconteceu.
     Utilisez « was » ou « were » avec -ing pour une action en cours quand autre chose est arrivé.
     Pakai “was” atau “were” dengan -ing untuk tindakan yang sedang berlangsung ketika hal lain terjadi.
     استخدم “was” أو “were” مع ing- لعمل كان مستمرا عندما حدث شيء آخر.`,
    'I *was cooking* when you called. | They *were sleeping* at midnight. | While she *was driving*, it started to rain.',
    'I was sleep when he came. | I was sleeping when he came. | After “was”, the action word needs -ing.',
    `
I ___ when the phone rang.|was sleeping|sleep|am sleeping|were sleeping|The sleeping was in the middle when the phone rang.
They ___ watching TV at eight.|were|was|are|did|With “they” in the past, use “were”.
While I was walking, I ___ an old friend.|met|was meeting|meet|meets|Meeting was the short action, so we use the simple past.
What ___ you doing at noon yesterday?|were|was|are|did|With “you” in the past, use “were”.
She was ___ dinner when I arrived.|cooking|cook|cooked|cooks|After “was”, add -ing.`),

  lesson('g-if', 5, 'If this happens… (real chances)',
    'Use “if” for something possible. After “if”, use the present. In the other part, use “will”.',
    `Usa “if” para algo posible. Después de “if”, usa el presente. En la otra parte, usa “will”.
     Gamitin ang “if” sa bagay na posible. Pagkatapos ng “if”, gamitin ang present. Sa kabilang bahagi, gamitin ang “will”.
     Use “if” para algo possível. Depois de “if”, use o presente. Na outra parte, use “will”.
     Utilisez « if » pour une chose possible. Après « if », utilisez le présent. Dans l'autre partie, utilisez « will ».
     Pakai “if” untuk hal yang mungkin terjadi. Sesudah “if”, pakai bentuk sekarang. Di bagian lain, pakai “will”.
     استخدم “if” لشيء ممكن. بعد “if” استخدم المضارع. وفي الجزء الآخر استخدم “will”.`,
    'If it *rains*, I *will stay* home. | If you *study*, you *will learn*. | We *will be* late if we *don\'t leave* now.',
    'If it will rain, I will stay home. | If it rains, I will stay home. | Do not put “will” right after “if” here.',
    `
If it ___, we will stay inside.|rains|will rain|rained|raining|After “if”, use the present.
If you call me, I ___ you.|will help|help will|helped|helping|The other part of the sentence uses “will”.
She will be happy if you ___.|come|will come|came|coming|After “if”, use the present.
If we ___ now, we won't be late.|leave|will leave|left|leaving|After “if”, use the present.
What will you do if you ___ the bus?|miss|will miss|missed|missing|After “if”, use the present, also in a question.`),

  lesson('g-if-dream', 6, 'If I were rich… (imagining)',
    'To imagine something that is not real now, use the past after “if”, and “would” in the other part.',
    `Para imaginar algo que no es real ahora, usa el pasado después de “if” y “would” en la otra parte.
     Para isipin ang isang bagay na hindi totoo ngayon, gamitin ang past pagkatapos ng “if”, at “would” sa kabilang bahagi.
     Para imaginar algo que não é real agora, use o passado depois de “if” e “would” na outra parte.
     Pour imaginer une chose qui n'est pas réelle maintenant, utilisez le passé après « if », et « would » dans l'autre partie.
     Untuk membayangkan hal yang tidak nyata sekarang, pakai bentuk lampau sesudah “if”, dan “would” di bagian lain.
     لتخيّل شيء غير حقيقي الآن، استخدم الماضي بعد “if” و“would” في الجزء الآخر.`,
    'If I *had* more time, I *would travel*. | If I *were* you, I *would ask* for help. | What *would* you *do* if you *won* a million dollars?',
    'If I would have a car, I would drive to work. | If I had a car, I would drive to work. | Use the past after “if”, not “would”.',
    `
If I ___ rich, I would help my family.|were|am|will be|would be|This is imagining, so we use “were” after “if”.
If she had a car, she ___ to work.|would drive|will drive|drives|drove|In the other part, use “would”.
If I ___ you, I would take the job.|were|am|be|would be|“If I were you” is how we give friendly advice.
What would you do if you ___ your phone?|lost|lose|will lose|would lose|This is imagining, so we use the past after “if”.
I would buy a house if I ___ enough money.|had|have|would have|will have|This is not real now, so we use “had”.`),

  lesson('g-passive', 6, 'When the doer is not important (passive)',
    'Sometimes we do not know, or do not need to say, who did it. Use “is” or “was” with a word like made or built.',
    `A veces no sabemos, o no hace falta decir, quién lo hizo. Usa “is” o “was” con palabras como made o built.
     Minsan hindi natin alam, o hindi na kailangang sabihin, kung sino ang gumawa. Gamitin ang “is” o “was” sa salitang tulad ng made o built.
     Às vezes não sabemos, ou não é preciso dizer, quem fez. Use “is” ou “was” com palavras como made ou built.
     Parfois on ne sait pas, ou il n'est pas utile de dire, qui l'a fait. Utilisez « is » ou « was » avec des mots comme made ou built.
     Kadang kita tidak tahu, atau tidak perlu menyebut, siapa pelakunya. Pakai “is” atau “was” dengan kata seperti made atau built.
     أحيانا لا نعرف من فعل الشيء أو لا نحتاج أن نذكره. استخدم “is” أو “was” مع كلمات مثل made أو built.`,
    'This bridge *was built* in 1950. | English *is spoken* here. | My phone *was stolen*. | The cars *are made* in Japan.',
    'The house built in 1990. | The house was built in 1990. | The house did not build anything. We need “was”.',
    `
This cake ___ made by my sister.|was|did|has|were|“This cake” is one thing. The cake was made by someone.
English ___ in many countries.|is spoken|speaks|is speaking|spoke|People speak English. We say “English is spoken”.
The letters ___ sent yesterday.|were|was|are|did|“Letters” is more than one, and “yesterday” is past.
The window was ___ last night.|broken|broke|break|breaking|After “was”, use “broken”.
Which sentence is correct?|The shop was closed by the police.|The shop closed by the police.|The shop was close by the police.|The shop were closed by the police.|One shop: “was” + “closed”.`),

  lesson('g-reported', 6, 'Telling what someone said',
    'When we tell what someone said, the action word usually moves one step back in time: am → was, will → would.',
    `Cuando contamos lo que alguien dijo, el verbo normalmente da un paso atrás en el tiempo: am → was, will → would.
     Kapag ikinukuwento ang sinabi ng iba, karaniwang umaatras ng isang hakbang ang panahon ng verb: am → was, will → would.
     Quando contamos o que alguém disse, o verbo normalmente dá um passo atrás no tempo: am → was, will → would.
     Quand on rapporte ce que quelqu'un a dit, le verbe recule en général d'un pas dans le temps : am → was, will → would.
     Saat menceritakan perkataan orang, kata kerja biasanya mundur satu langkah waktu: am → was, will → would.
     عندما ننقل كلام شخص، يرجع الفعل عادة خطوة إلى الماضي: am ← was، will ← would.`,
    '“I am tired.” → She said she *was* tired. | “I will call.” → He said he *would* call. | “I work here.” → He told me he *worked* there.',
    'She said me the news. | She told me the news. | Use “told” with a person. Use “said” without a person.',
    `
“I am busy.” → He said he ___ busy.|was|is|were|be|“Am” moves back to “was”.
“I will help.” → She said she ___ help.|would|will|did|is|“Will” moves back to “would”.
She ___ me that she was late.|told|said|says|telling|There is a person (“me”), so we use “told”.
“I like fish.” → He said he ___ fish.|liked|like|liking|will like|“Like” moves back to “liked”.
“Where do you live?” → She asked me where I ___.|lived|did live|do live|living|In a reported question, use normal word order: “I lived”.`),

  lesson('g-who-which', 6, 'Adding details with who, which, that',
    'Use “who” for people, “which” for things, and “that” for both. They add details without a new sentence.',
    `Usa “who” para personas, “which” para cosas y “that” para las dos. Añaden detalles sin empezar otra oración.
     Gamitin ang “who” sa tao, “which” sa bagay, at “that” sa dalawa. Nagdadagdag ang mga ito ng detalye nang walang bagong pangungusap.
     Use “who” para pessoas, “which” para coisas e “that” para os dois. Eles dão detalhes sem começar outra frase.
     Utilisez « who » pour les personnes, « which » pour les choses et « that » pour les deux. Ils ajoutent des détails sans nouvelle phrase.
     Pakai “who” untuk orang, “which” untuk benda, dan “that” untuk keduanya. Kata ini menambah rincian tanpa kalimat baru.
     استخدم “who” للأشخاص و“which” للأشياء و“that” للاثنين. تضيف تفاصيل بدون جملة جديدة.`,
    'The woman *who* lives next door is a nurse. | The phone *that* I bought is broken. | He told a story *which* made us laugh. | The town *where* I grew up is small.',
    'The man which called is my uncle. | The man who called is my uncle. | Use “who” for people.',
    `
The man ___ fixed my car is very kind.|who|which|where|what|“The man” is a person, so we use “who”.
This is the bag ___ I bought yesterday.|that|who|where|what|“The bag” is a thing, so we use “that”.
That is the school ___ I studied.|where|which|who|what|We studied in that place, so we use “where”.
I know a girl ___ mother is a pilot.|whose|who|which|that|“Whose” shows that the mother belongs to the girl's family.
Which sentence is correct?|The book that you gave me is great.|The book who you gave me is great.|The book that you gave me it is great.|The book what you gave me is great.|Use “that” for things, and do not add “it”.`),
];
