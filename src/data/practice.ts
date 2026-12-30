import type { Level, Question, ReadingLesson, SentenceLesson, TalkLesson } from '../types';
import { questionTable } from './grammar';

/* ---------- Building sentences ---------- */

/** One sentence per line: sentence | why this order | other correct order (optional) */
function sentences(id: string, level: Level, title: string, idea: string, pattern: string, table: string): SentenceLesson {
  return {
    kind: 'sentence',
    id,
    level,
    title,
    idea,
    pattern: pattern.split('+').map((s) => s.trim()),
    sentences: table.trim().split('\n').map((line) => {
      const [text, why, ...also] = line.split('|').map((s) => s.trim());
      return { text, why, also };
    }),
  };
}

export const sentenceLessons: SentenceLesson[] = [
  sentences('s-1', 1, 'Your first sentences', 'Start with the person or thing. Then say am, is or are. Then finish your idea.', 'Who + am / is / are + idea', `
I am happy.|Start with “I”. Then “am”. Then the feeling.
She is my mother.|Start with “she”. Then “is”. Then say who she is.
The apple is red.|Start with the thing. Then “is”. Then the color.
We are at home.|Start with “we”. Then “are”. Then the place.
My name is Ana.|“My name” comes first. Then “is”. Then the name.
They are my friends.|Start with “they”. Then “are”. Then say who they are.
This is my book.|“This” points to the thing. Then “is”. Then the thing.`),
  sentences('s-2', 2, 'Who does what', 'Say who first. Then say the action. Then say the thing.', 'Who + action + thing', `
I drink water.|Who (I), action (drink), thing (water).
She eats an apple.|Who (she), action (eats), thing (an apple).
We play in the park.|Who (we), action (play), place (in the park).
He reads a good book.|“Good” comes before “book”.
My sister has two cats.|Who (my sister), action (has), thing (two cats).
They go to school on Monday.|Who, action, place, then the day.
I work every day.|The time words “every day” come at the end.`),
  sentences('s-3', 3, 'Now, not, and questions', 'For “now”, use am, is or are with -ing. For “no”, add “not”. For a question, change the start.', 'Who + am / is / are + action-ing', `
She is eating.|“She” goes with “is”. Then the action with -ing.
They are playing outside.|“They” goes with “are”. The place comes at the end.
I am not tired.|“Not” comes after “am”.
Where do you live?|The question word comes first. Then “do”. Then “you”.
He does not like fish.|“Does not” comes before the action.
Is she your sister?|To ask a question, “is” comes first.
Do you want tea or coffee?|Start with “do”. “Or” joins the two choices.|Do you want coffee or tea`),
  sentences('s-4', 4, 'Yesterday and tomorrow', 'For finished things, use words like went and saw. For the future, use “will” or “going to”.', 'Who + action + thing + place + time', `
I went to school.|“Went” is the past of “go”. The place comes after it.
I will study tomorrow.|“Will” comes before the action. The time can go last.|Tomorrow I will study
She did not call me.|“Did not” comes before the short word “call”.
We are going to visit our grandmother.|“Are going to” comes before the action “visit”.
Did you see the doctor yesterday?|A past question starts with “did”.|Yesterday did you see the doctor
My brother works more slowly than me.|“More slowly than” comes after the action.
He always wakes up early.|“Always” comes before the action.`),
  sentences('s-5', 5, 'Longer sentences', 'Join two ideas with words like if, when, because and since.', 'Idea 1 + joining word + idea 2', `
I have never been to Japan.|“Never” comes between “have” and “been”.
She has worked here since March.|“Since” gives the start time. It comes at the end.
If it rains, we will stay home.|“If it rains,” comes first here, with a comma.
You should not give up.|“Not” comes after “should”.
I was cooking when he called.|The long action comes first. “When” starts the short action.
They might come later because they are busy.|“Because” comes before the reason.
Could you help me with this bag?|“Could you” is a polite way to start.`),
  sentences('s-6', 6, 'Natural, rich sentences', 'Add details in the middle or at the end, and keep the main idea clear.', 'Main idea + who / which / that + detail', `
The woman who called is my boss.|“Who called” tells us which woman. It comes right after her.
If I had time, I would travel.|“If” with the past comes first. “Would” comes in the second part.
This house was built by my grandfather.|“Was built” comes before “by” and the person.
She said that she was tired.|“She said that” comes first. Then what she said.
The movie was better than I expected.|“Better than” comes before what we compare.
Not everyone agrees with this idea.|“Not everyone” together means “some people do not”.
He was reluctant to ask for help.|“Reluctant to” comes before the action.`),
];

/* ---------- Reading ---------- */

function reading(id: string, level: Level, title: string, picture: string, text: string, help: string, table: string): ReadingLesson {
  return {
    kind: 'reading',
    id,
    level,
    title,
    picture,
    text: text.trim().split('\n').map((s) => s.trim()),
    help: help.split('|').map((h) => h.split('=').map((s) => s.trim()) as [string, string]),
    questions: questionTable(id, table),
  };
}

export const readingLessons: ReadingLesson[] = [
  reading('r-family', 1, 'My family', '👨‍👩‍👧‍👦', `
Hello! My name is Leo.
I have one sister. Her name is Mia. She is six.
My father is a driver. My mother is a teacher.
We have a cat. The cat is white.
I love my family.`, 'driver = a person who drives a car or bus | teacher = a person who helps you learn', `
How many sisters does Leo have?|one|two|three|six|Leo says, “I have one sister.” Six is her age.
What is his father's job?|driver|teacher|doctor|cook|The story says, “My father is a driver.”
What color is the cat?|white|black|brown|orange|The story says, “The cat is white.”
Who is Mia?|Leo's sister|Leo's mother|a teacher|the cat|“I have one sister. Her name is Mia.”`),
  reading('r-morning', 2, 'A busy morning', '⏰', `
Rosa wakes up at six. She drinks coffee and eats bread.
Her son, Tom, does not want to wake up. He is tired.
“Tom! It is seven!” says Rosa. “The bus comes at seven thirty.”
Tom gets up fast. He eats an egg. He looks for his bag.
At the bus stop, Rosa laughs. “Tom,” she says, “look at your feet!”
Tom has two different shoes: one black and one white.`, 'wakes up = stops sleeping | different = not the same | laughs = makes a happy sound', `
What time does Rosa wake up?|at six|at seven|at seven thirty|at eight|The first line says, “Rosa wakes up at six.”
Why does Tom not want to get up?|He is tired.|He is sick.|He is sad.|It is Sunday.|The story says, “He is tired.”
What does Tom eat?|an egg|bread|rice|fish|Tom eats an egg. Rosa eats bread.
Why does Rosa laugh?|Tom's shoes are different.|Tom has no bag.|The bus is late.|Tom is eating.|One shoe is black and one is white.`),
  reading('r-market', 2, 'At the market', '🧺', `
Every Saturday, Mrs. Santos goes to the market.
Today she needs fish, rice and six eggs.
The fish is fresh, but it is expensive. She does not buy it.
She buys rice, eggs and a chicken.
Then it starts to rain. She does not have an umbrella!
The egg seller gives her a big plastic bag. She puts it on her head and smiles.`, 'market = a place with many small shops | expensive = it costs a lot of money | seller = a person who sells things', `
When does Mrs. Santos go to the market?|every Saturday|every day|every Sunday|once a month|The first line says, “Every Saturday.”
Why does she not buy the fish?|It is expensive.|It is old.|She does not like fish.|There is no fish.|“It is expensive” means it costs a lot of money.
What does she not have?|an umbrella|money|a head|eggs|It is raining and she has no umbrella.
How does the egg seller help her?|He gives her a bag.|He gives her a hat.|He calls a bus.|He gives her fish.|She uses the plastic bag to keep her head dry.`),
  reading('r-lost', 3, 'The lost phone', '📱', `
Daniel is on the bus. He sees a phone on the seat next to him. There is nobody there.
He asks the driver, but the driver does not know whose phone it is.
Suddenly, the phone rings. “Hello?” says Daniel.
“Hello! That is my phone!” says a woman. “I am at the train station. I am so worried!”
“Don't worry,” says Daniel. “I am going to the station too. I am wearing a green shirt.”
Ten minutes later, the woman sees him. She is very happy. She wants to give him money, but Daniel says no.
“Then let me buy you a coffee,” she says. Daniel smiles. “OK. Coffee is good!”`, 'seat = a place to sit on a bus | worried = afraid that something is wrong | whose = belonging to which person', `
Where does Daniel find the phone?|on a bus seat|at the station|in a shop|on the street|He sees it on the seat next to him.
How does the woman find Daniel?|He is wearing a green shirt.|He is very tall.|He calls her name.|The driver helps her.|Daniel tells her about his green shirt.
How does the woman feel at first?|worried|angry|bored|hungry|She says, “I am so worried!”
What does Daniel accept?|a coffee|money|a phone|a ticket|He says no to money, but yes to coffee.`),
  reading('r-doctor', 3, 'A visit to the doctor', '👩‍⚕️', `
Mr. Lee has a pain in his back. He goes to the doctor.
“Do you do any sport?” asks the doctor.
“No,” says Mr. Lee. “I sit at a desk all day. In the evening, I watch TV.”
“You do not need medicine,” says the doctor. “You need to move. Walk for thirty minutes every day.”
Mr. Lee is not happy. He does not like walking. But he tries.
After one month, his back does not hurt. He also has a new friend: a neighbor who walks every evening too.`, 'back = the part of your body behind you | neighbor = a person who lives near you | tries = does something to see if it works', `
What is Mr. Lee's problem?|His back hurts.|His head hurts.|He cannot sleep.|He is hungry.|The first line says he has a pain in his back.
What does the doctor tell him to do?|walk every day|take medicine|stay in bed|watch TV|The doctor says, “Walk for thirty minutes every day.”
What happens after one month?|His back is better.|He is more sick.|He gets a new job.|He buys a dog.|“After one month, his back does not hurt.”
Who is his new friend?|a neighbor|the doctor|his boss|his brother|The friend is a neighbor who also walks.`),
  reading('r-firstday', 4, 'The first day at work', '🏢', `
Last Monday, Amina started a new job in a hotel. She was very nervous because her English was not perfect.
In the morning, everything went well. She cleaned six rooms and met her team.
Then a guest stopped her and spoke very fast. Amina did not understand him.
She took a deep breath and said, “I'm sorry, could you speak more slowly, please?”
The guest smiled. “Of course! I need two more towels, please.”
Amina brought the towels. Later, her boss told her, “Asking is always better than guessing. You did a great job today.”
That night, Amina wrote her new favorite sentence in her notebook.`, 'nervous = worried about something new | guest = a person who stays in a hotel | towel = you use it to dry your body | guessing = giving an answer when you are not sure', `
Why was Amina nervous?|Her English was not perfect.|She was late.|She did not like hotels.|Her boss was angry.|“She was very nervous because her English was not perfect.”
What did the guest want?|more towels|a new room|breakfast|a taxi|He said, “I need two more towels, please.”
What did Amina do when she did not understand?|She asked him to speak slowly.|She walked away.|She called the police.|She guessed.|She said, “Could you speak more slowly, please?”
What is the main idea of the story?|It is good to ask when you do not understand.|Hotels are difficult places.|You must speak perfect English to work.|Guests always speak fast.|Her boss says, “Asking is always better than guessing.”`),
  reading('r-garden', 4, 'The garden on the roof', '🌱', `
Five years ago, the roof of an old building in our city was empty and gray. Nobody went there.
Then Mr. Okoro, who lived on the top floor, carried one box of soil up the stairs and planted tomatoes.
His neighbors laughed at first. But in summer, he gave tomatoes to everyone in the building.
The next year, ten families had boxes on the roof. Children learned how vegetables grow.
Now there are more than sixty boxes, and the neighbors eat dinner together there once a month.
“I only wanted tomatoes,” says Mr. Okoro. “I got a big family.”`, 'roof = the top of a building | soil = the brown earth where plants grow | planted = put in the ground to grow', `
What was the roof like five years ago?|empty|full of plants|new|very busy|The story says it was “empty and gray”.
How did the neighbors feel at first?|They thought it was funny.|They were scared.|They were angry.|They helped him.|“His neighbors laughed at first.”
What happens once a month?|The neighbors eat together.|They sell tomatoes.|They clean the roof.|New families move in.|“The neighbors eat dinner together there once a month.”
What does Mr. Okoro mean by “I got a big family”?|His neighbors became close to him.|He had many children.|His brothers came to live with him.|He moved to a bigger home.|The garden brought the neighbors together like a family.`),
  reading('r-phonefree', 5, 'One day without a phone', '📵', `
When my daughter asked me to spend one Sunday without my phone, I thought it would be a piece of cake. I was wrong.
By nine o'clock, I had already reached for my pocket five times. I didn't need anything. My hand simply moved by itself.
The strangest moment came while I was waiting at the bakery. Everyone else was looking at a screen. With nothing to do, I started talking to the man behind me, and I found out that he had grown up in my village.
In the afternoon, my daughter and I played cards for two hours. She told me things about school that I had never heard before.
I haven't given up my phone, and I don't think everyone should. However, Sundays in our house are different now. If you try it, you might be surprised by what you notice.`, 'reached for = moved a hand to get | bakery = a shop that sells bread | grown up = lived as a child | notice = see or feel something', `
How did the writer feel about the idea at first?|It would be easy.|It would be impossible.|It would be expensive.|It would be sad.|“A piece of cake” means something very easy.
Why did the writer's hand move to the pocket?|It was a habit.|The phone was ringing.|The writer needed the time.|The pocket was open.|“I didn't need anything. My hand simply moved by itself.”
What did the writer find out at the bakery?|The man came from the same village.|The bread was finished.|The man was a teacher.|The bakery was new.|The man “had grown up in my village”.
What does the writer think now?|Some time without a phone is good.|Everyone should give up phones.|Phones are perfect.|Children should not have phones.|The writer keeps the phone but has special Sundays.`),
  reading('r-mistakes', 6, 'Why mistakes make us better', '🧠', `
Most of us were taught that a mistake is something to avoid. At school, wrong answers were marked in red, and many students concluded that it was safer to stay quiet.
Researchers who study learning often reach a different conclusion. When we try to remember something, get it wrong and then see the right answer, we tend to remember it better than if we had simply read it.
There is one condition, however. The mistake has to be followed by clear feedback. An error that nobody explains may be repeated until it becomes a habit.
Attitude matters as well. People who assume that ability is fixed are often reluctant to attempt difficult tasks, whereas those who believe that they can improve are more willing to try again.
So the next time you say a sentence incorrectly in English, do not apologize. If somebody helps you fix it, you have not failed. You have just learned something that you are likely to keep.`, 'avoid = stay away from | concluded = decided after thinking | feedback = information about how well you did | whereas = but, on the other hand | attempt = try', `
What did many students learn from red marks?|It is safer to stay quiet.|Red is a good color.|Mistakes help learning.|Teachers are always right.|“Many students concluded that it was safer to stay quiet.”
What must follow a mistake to make it useful?|clear feedback|an apology|a red mark|a long rest|“The mistake has to be followed by clear feedback.”
Which people are less willing to try hard tasks?|those who think ability is fixed|those who believe they can improve|those who ask for feedback|those who study learning|They are “reluctant to attempt difficult tasks”.
What is the writer's main message?|Corrected mistakes help you learn.|You should never make mistakes.|Schools should stop giving tests.|English is too difficult.|The last lines say you have “learned something that you are likely to keep”.`),
];

/* ---------- Everyday conversations ---------- */

function talk(id: string, level: Level, title: string, picture: string, place: string, people: string, lines: string, phrases: string, table: string): TalkLesson {
  return {
    kind: 'talk',
    id,
    level,
    title,
    picture,
    place,
    people: people.split('|') as [string, string],
    lines: lines.trim().split('\n').map((s) => s.trim()),
    phrases: phrases.trim().split('\n').map((p) => p.split('=').map((s) => s.trim()) as [string, string]),
    questions: questionTable(id, table),
  };
}

/** Lines take turns: the first person speaks first. */
export const talkLessons: TalkLesson[] = [
  talk('t-intro', 1, 'Meeting someone new', '👋', 'At a party', 'Sam|You', `
Hello! My name is Sam.
Hi, Sam. My name is Ana.
Nice to meet you, Ana.
Nice to meet you too.
Where are you from?
I am from Peru. And you?
I am from Canada.`, `
My name is … = Use this to say who you are.
Nice to meet you. = Say this the first time you meet someone.
Where are you from? = Ask this to know a person's country.
I am from … = Say your country or city.`, `
Someone says, “Nice to meet you.” What can you say?|Nice to meet you too.|Goodbye.|I am from Peru.|No, thank you.|We say the same kind words back and add “too”.
How do you say your name?|My name is Ana.|Your name is Ana.|Where is Ana?|I from Ana.|“My name is …” tells people who you are.
“Where are you from?” asks about your ___.|country|age|job|name|“From” asks about a place.
I ___ from Brazil.|am|is|are|be|“I” always goes with “am”.`),
  talk('t-friends', 2, 'Talking to a friend', '😄', 'On the street', 'Kim|You', `
Hi! How are you?
I'm fine, thanks. How about you?
I'm good! What do you do on the weekend?
I play football and I visit my mother.
That's nice. Do you want to have coffee on Saturday?
Yes, great idea! What time?
At three. See you on Saturday!
See you!`, `
How are you? = Ask this when you meet a friend.
How about you? = Use this to ask the same question back.
Do you want to …? = Use this to invite someone.
See you! = A friendly way to say goodbye.`, `
A friend says, “How are you?” What can you say?|I'm fine, thanks.|I'm from here.|I'm Ana.|See you!|“How are you?” asks if you feel good.
When will they have coffee?|on Saturday at three|on Sunday at three|today|on Saturday at two|Kim says “Saturday” and then “At three”.
How can you invite a friend?|Do you want to eat with me?|I eat with me.|You are eating.|Where do you eat?|“Do you want to …?” invites someone.
What is a friendly way to say goodbye?|See you!|How are you?|Excuse me.|Nice to meet you.|“See you!” means we will meet again.`),
  talk('t-shopping', 2, 'Shopping', '🛍️', 'In a clothes shop', 'Seller|You', `
Hello. Can I help you?
Yes, please. I'm looking for a blue shirt.
What size do you need?
Medium, please.
Here you are. This one is nice.
How much is it?
It's fifteen dollars.
OK. I'll take it. Can I pay by card?
Of course. Thank you!`, `
I'm looking for … = Say this to tell the seller what you want.
How much is it? = Ask this to know the price.
I'll take it. = Say this when you want to buy it.
Can I pay by card? = Ask this if you do not have cash.`, `
You want to know the price. What do you ask?|How much is it?|How many is it?|What size is it?|Where is it?|“How much” asks about money.
You want to buy it. What do you say?|I'll take it.|I'll go home.|I'm looking for it.|How are you?|“I'll take it” means “I will buy it”.
What size does the customer need?|medium|small|large|blue|The customer says, “Medium, please.”
You are in a shop. You say: “I'm ___ for a hat.”|looking|look|looks|seeing|“I'm looking for” means “I want to find”.`),
  talk('t-food', 3, 'Ordering food', '🍽️', 'In a restaurant', 'Waiter|You', `
Good evening. Are you ready to order?
Yes. I'd like the chicken with rice, please.
Would you like something to drink?
Just water, please.
Anything else?
Yes. Does the soup have meat in it?
No, it doesn't. It has only vegetables.
Great. I'd like the soup too, please.
Sure. It will take ten minutes.
Thank you. Could I have the bill after that, please?`, `
I'd like … = A polite way to say “I want”.
Does it have … in it? = Ask this if there is food you cannot eat.
Anything else? = The waiter asks if you want more.
Could I have the bill, please? = Say this when you want to pay.`, `
Which is the most polite?|I'd like some water, please.|Give me water.|I want water now.|Water!|“I'd like … please” is kind and polite.
The waiter says, “Anything else?” What does it mean?|Do you want more?|Are you sad?|Is it good?|Do you want to go?|The waiter asks if you want another thing.
You are finished and want to pay. What do you say?|Could I have the bill, please?|Could I have the menu, please?|Anything else?|How are you?|“The bill” is the paper with the price.
What is in the soup?|only vegetables|chicken|meat|rice|The waiter says, “It has only vegetables.”`),
  talk('t-directions', 3, 'Asking the way', '🧭', 'On the street', 'You|Man', `
Excuse me. Where is the train station?
Go straight and turn left at the bank.
Turn left at the bank. OK.
Then walk for five minutes. It's next to the park.
Is it far?
No, it's near. You can walk.
Thank you very much!
You're welcome.`, `
Excuse me. = Say this before you ask a person you do not know.
Go straight. = Do not turn left or right.
Turn left at … = Go to the left when you get to this place.
It's next to … = It is beside this place.`, `
What do you say first to a person you do not know?|Excuse me.|Goodbye.|See you!|You're welcome.|“Excuse me” is a polite start.
Where do you turn left?|at the bank|at the park|at the school|at the station|The man says, “Turn left at the bank.”
The station is ___ to the park.|next|near|turn|straight|We say “next to”. It means “beside”.
Someone says “Thank you.” What can you say?|You're welcome.|Excuse me.|Please.|Sorry.|“You're welcome” is the kind answer to “thank you”.`),
  talk('t-asking', 4, 'When you do not understand', '❓', 'On the phone', 'Clerk|You', `
Good morning, City Clinic. How can I help you?
Hello. I'd like to make an appointment, please.
Certainly. Is Thursday at a quarter past two good for you?
Sorry, could you say that again, please?
Of course. Thursday, at two fifteen.
Two fifteen. Yes, that's good.
Could you spell your last name, please?
Yes. It's R-I-V-E-R-A.
Thank you. See you on Thursday.
Thank you for your help. Goodbye.`, `
I'd like to make an appointment. = Say this to choose a time to see a doctor.
Could you say that again, please? = Use this when you did not hear or understand.
Could you spell that? = Ask for the letters of a word.
What does … mean? = Ask this about a new word.`, `
You did not understand. What do you say?|Could you say that again, please?|I don't care.|That's good.|Goodbye.|It is always fine to ask people to say it again.
“A quarter past two” is ___.|2:15|2:45|1:45|2:30|A quarter is fifteen minutes. “Past two” means after two.
“Could you spell your name?” asks for the ___.|letters|meaning|sound|number|To spell is to say each letter.
You hear a new word. What can you ask?|What does it mean?|What mean it?|What it means?|What does it means?|The question is “What does it mean?”`),
  talk('t-work', 4, 'Talking at work', '👷', 'In a workplace', 'Boss|You', `
Good morning. How is the work going?
Good morning. I finished the first part yesterday.
Great. Can you finish the rest by Friday?
I'm not sure. I might need some help with the boxes.
No problem. Leo can help you this afternoon.
Thank you. I also have a question about next week.
Sure, what is it?
Could I take Tuesday off? I need to see a doctor.
Yes, that's fine. Please write it on the schedule.
I will. Thank you.`, `
I finished … = Tell your boss what is done.
I might need some help with … = A polite way to ask for help.
Could I take … off? = Ask this when you need a free day.
By Friday = On Friday or before it.`, `
“Finish it by Friday” means finish it ___.|on Friday or before|after Friday|next month|only on Friday night|“By” means not later than that day.
What does the worker need help with?|the boxes|the schedule|the doctor|the phone|“I might need some help with the boxes.”
You need a free day. What do you ask?|Could I take Monday off?|Could I turn Monday off?|I don't come Monday.|Is it Monday off?|“Take a day off” means not work that day.
Why does the worker want Tuesday off?|to see a doctor|to travel|to rest|to help Leo|The worker says, “I need to see a doctor.”`),
  talk('t-interview', 5, 'A job interview', '💼', 'In an office', 'Manager|You', `
Thank you for coming. Could you tell me about yourself?
Of course. I've worked in restaurants for three years, and I enjoy helping people.
What are you good at?
I'm patient and well organized. I also learn quickly.
Tell me about a problem you solved.
Once, we ran out of clean plates on a busy night. I asked two people to wash while I served the tables.
That's a good example. Why do you want this job?
I'd like to improve my skills, and I've heard that your team is excellent.
Do you have any questions for me?
Yes. What would a normal day look like?`, `
I've worked in … for … years. = Talk about your experience.
I'm good at … = Talk about what you do well.
I'd like to improve … = Show that you want to learn.
What would a normal day look like? = A good question to ask at the end.`, `
“Tell me about yourself.” What is the best answer?|I've worked in shops for two years.|I'm fine, thanks.|I like pizza.|I don't know.|In an interview, talk about your work and skills.
I'm good ___ solving problems.|at|in|on|with to|We say “good at” before a skill.
I ___ here for three years, and I still work here.|have worked|am working|work|was work|It started before and is still true, so we use “have worked”.
The manager asks, “Do you have any questions?” What is a good idea?|ask about the work|say no and leave|ask to go home early|ask if it is finished|A question about the work shows that you are interested.`),
  talk('t-opinion', 6, 'Sharing opinions politely', '💬', 'At lunch with a colleague', 'Nadia|You', `
Did you hear? They want us to work from home every day.
Really? I'm not convinced that's a good idea.
Why not? We'd save two hours of travel.
That's a good point. However, I think it's harder to solve complex problems online.
I see what you mean, but we could meet once a week.
That might work. As far as I'm concerned, two days together would be better.
So we agree that some time at home is useful.
Absolutely. It depends on the task, though.
Shall we suggest it at the meeting?
Yes, let's. I'd emphasize that people want a choice.`, `
I'm not convinced that … = A soft way to say you do not agree.
That's a good point. However, … = Show respect first, then give your idea.
As far as I'm concerned, … = Another way to say “in my opinion”.
It depends on … = Use this when the answer is not always the same.`, `
Which is the most polite way to disagree?|I see what you mean, but I'm not sure.|You're wrong.|That's a bad idea.|No.|First show that you understand. Then give your idea.
“As far as I'm concerned” means ___.|in my opinion|I am worried|it is far away|I don't care|It introduces your own opinion.
Whether it works depends ___ the weather.|on|of|from|with|We always say “depend on”.
What do the two people finally do?|agree to suggest a mix|stop talking|choose full time at home|ask for a new job|They agree on some time at home and some time together.`),
];

/* ---------- Level check (placement test) ---------- */

/** Three questions for each level. Two right answers open the next level. */
export const placement: Record<Level, Question[]> = {
  1: questionTable('p1', `
“Hello” is what you say when you ___.|meet someone|leave|sleep|eat|“Hello” is a greeting.
I ___ happy.|am|is|are|be|“I” goes with “am”.
Which one is a color?|blue|bread|mother|seven|Blue is a color.`),
  2: questionTable('p2', `
She ___ in a shop.|works|work|working|are work|With “she”, add -s.
I have two ___.|children|child|childs|childrens|“Child” changes to “children”.
Which is correct?|a red car|a car red|red a car|car a red|The describing word comes first.`),
  3: questionTable('p3', `
Look! The baby ___.|is sleeping|sleep|are sleeping|slept now|It is happening now.
___ he live near here?|Does|Do|Is|Are|With “he” and an action, use “does”.
I am at home ___ I am sick.|because|but|or|so|“I am sick” is the reason.`),
  4: questionTable('p4', `
He didn't ___ me yesterday.|call|called|calls|calling|After “didn't”, use the short word.
This phone is ___ than that one.|more expensive|expensiver|most expensive|expensive|Long words use “more”.
Please drive ___.|carefully|careful|care|caring|How to drive: add -ly.`),
  5: questionTable('p5', `
She ___ here since 2015.|has lived|lives|is living|lived|“Since” joins the past to now.
If it ___, we will stay inside.|rains|will rain|rained|raining|After “if”, use the present.
We ___ milk, so I went to the shop.|ran out of|looked after|gave up|turned off|“Run out of” means to have no more.`),
  6: questionTable('p6', `
If I ___ you, I would take the job.|were|am|will be|would be|Imagining uses the past after “if”.
The bridge ___ in 1950.|was built|built|has built|was building|We do not say who built it.
He was ___ to speak because he was shy.|reluctant|efficient|significant|flexible|“Reluctant” means not really wanting to.`),
};
