import type { Level, VocabLesson } from '../types';

/**
 * One word per line:
 * word | picture | how to say it | meaning | example | Spanish | Filipino | Portuguese | French | Indonesian | Arabic
 */
function lesson(id: string, level: Level, title: string, visual: boolean, table: string): VocabLesson {
  const words = table.trim().split('\n').map((line) => {
    const [word, picture, sound, meaning, example, ...tr] = line.split('|').map((s) => s.trim());
    return { id: `${id}:${word}`, lesson: id, word, picture, sound, meaning, example, tr };
  });
  return { kind: 'vocab', id, level, title, visual, words };
}

export const vocabLessons: VocabLesson[] = [
  lesson('v-hello', 1, 'Hello and thank you', false, `
hello|👋|heh-LOH|what you say when you meet someone|Hello, my name is Ana.|hola|kumusta|olá|bonjour|halo|مرحبا
goodbye|🚶|good-BY|what you say when you leave|Goodbye! See you tomorrow.|adiós|paalam|adeus|au revoir|selamat tinggal|مع السلامة
please|🙏|pleez|a kind word to use when you ask for something|Water, please.|por favor|pakiusap|por favor|s'il vous plaît|tolong|من فضلك
thank you|💐|THANK yoo|what you say when someone helps you|Thank you for your help.|gracias|salamat|obrigado|merci|terima kasih|شكرا
sorry|😔|SOR-ee|what you say when you make a mistake|Sorry, I am late.|lo siento|paumanhin|desculpe|désolé|maaf|آسف
yes|✅|yes|the word to agree|Yes, I am ready.|sí|oo|sim|oui|ya|نعم
no|❌|noh|the word to not agree|No, I am not hungry.|no|hindi|não|non|tidak|لا
good morning|🌅|good MOR-ning|hello, before 12 in the day|Good morning, teacher.|buenos días|magandang umaga|bom dia|bonjour (le matin)|selamat pagi|صباح الخير
good night|🌙|good NYT|what you say before you sleep|Good night, Mom.|buenas noches|magandang gabi|boa noite|bonne nuit|selamat malam|تصبح على خير
excuse me|🙋|ex-KYOOZ mee|a kind way to start talking to someone you do not know|Excuse me, where is the bank?|disculpe|mawalang-galang na po|com licença|excusez-moi|permisi|عفوا`),

  lesson('v-family', 1, 'My family', false, `
mother|👩|MUH-ther|a woman who has a child|My mother is kind.|madre|nanay|mãe|mère|ibu|أم
father|👨|FAH-ther|a man who has a child|My father is at work.|padre|tatay|pai|père|ayah|أب
sister|👧|SIS-ter|a girl with the same parents as you|My sister is ten.|hermana|kapatid na babae|irmã|sœur|saudara perempuan|أخت
brother|👦|BRUH-ther|a boy with the same parents as you|I have one brother.|hermano|kapatid na lalaki|irmão|frère|saudara laki-laki|أخ
son|👨‍👦|sun|your child who is a boy|Their son is a student.|hijo|anak na lalaki|filho|fils|anak laki-laki|ابن
daughter|👩‍👧|DAW-ter|your child who is a girl|Her daughter is small.|hija|anak na babae|filha|fille|anak perempuan|ابنة
baby|👶|BAY-bee|a very young child|The baby is asleep.|bebé|sanggol|bebê|bébé|bayi|رضيع
grandmother|👵|GRAND-muh-ther|the mother of your mother or father|My grandmother cooks well.|abuela|lola|avó|grand-mère|nenek|جدة
grandfather|👴|GRAND-fah-ther|the father of your mother or father|My grandfather is old.|abuelo|lolo|avô|grand-père|kakek|جد
friend|🧑‍🤝‍🧑|frend|a person you like and know well|Maria is my friend.|amigo|kaibigan|amigo|ami|teman|صديق`),

  lesson('v-numbers', 1, 'Numbers 1 to 10', true, `
one|1️⃣|wun|the number 1|I have one phone.|uno|isa|um|un|satu|واحد
two|2️⃣|too|the number 2|I have two sisters.|dos|dalawa|dois|deux|dua|اثنان
three|3️⃣|three|the number 3|There are three cups.|tres|tatlo|três|trois|tiga|ثلاثة
four|4️⃣|for|the number 4|A table has four legs.|cuatro|apat|quatro|quatre|empat|أربعة
five|5️⃣|fyv|the number 5|I need five eggs.|cinco|lima|cinco|cinq|lima|خمسة
six|6️⃣|siks|the number 6|The shop opens at six.|seis|anim|seis|six|enam|ستة
seven|7️⃣|SEV-en|the number 7|A week has seven days.|siete|pito|sete|sept|tujuh|سبعة
eight|8️⃣|ayt|the number 8|I start work at eight.|ocho|walo|oito|huit|delapan|ثمانية
nine|9️⃣|nyn|the number 9|My son is nine.|nueve|siyam|nove|neuf|sembilan|تسعة
ten|🔟|ten|the number 10|I have ten fingers.|diez|sampu|dez|dix|sepuluh|عشرة`),

  lesson('v-colors', 1, 'Colors', true, `
red|🔴|red|the color of blood|The apple is red.|rojo|pula|vermelho|rouge|merah|أحمر
blue|🔵|bloo|the color of the sky|The sky is blue.|azul|asul|azul|bleu|biru|أزرق
green|🟢|green|the color of grass|The tree is green.|verde|berde|verde|vert|hijau|أخضر
yellow|🟡|YEL-oh|the color of the sun|The banana is yellow.|amarillo|dilaw|amarelo|jaune|kuning|أصفر
black|⚫|blak|the color of the night|My shoes are black.|negro|itim|preto|noir|hitam|أسود
white|⚪|wyt|the color of milk|The milk is white.|blanco|puti|branco|blanc|putih|أبيض
brown|🟤|brown|the color of coffee and wood|The table is brown.|marrón|kayumanggi|marrom|marron|cokelat|بني
orange|🟠|OR-inj|the color between red and yellow|The cat is orange.|naranja|kahel|laranja|orange|oranye|برتقالي
pink|🌸|pink|a light red color|The flower is pink.|rosa|rosas|rosa|rose|merah muda|وردي
purple|🟣|PUR-pul|the color of red and blue together|Her dress is purple.|morado|lila|roxo|violet|ungu|بنفسجي`),

  lesson('v-food', 1, 'Food and drinks', true, `
water|💧|WAW-ter|the clear drink we need every day|I drink water every day.|agua|tubig|água|eau|air|ماء
bread|🍞|bred|a food made from flour|I eat bread in the morning.|pan|tinapay|pão|pain|roti|خبز
rice|🍚|rys|small white grains that we cook|We eat rice for dinner.|arroz|kanin|arroz|riz|nasi|أرز
egg|🥚|eg|a food that comes from a chicken|I want one egg.|huevo|itlog|ovo|œuf|telur|بيضة
milk|🥛|milk|a white drink from cows|The baby drinks milk.|leche|gatas|leite|lait|susu|حليب
apple|🍎|AP-ul|a round fruit, red or green|She eats an apple.|manzana|mansanas|maçã|pomme|apel|تفاحة
meat|🥩|meet|food that comes from animals|He does not eat meat.|carne|karne|carne|viande|daging|لحم
fish|🐟|fish|an animal that lives in water; also a food|This fish is fresh.|pescado|isda|peixe|poisson|ikan|سمك
coffee|☕|KAW-fee|a hot, brown drink|I like hot coffee.|café|kape|café|café|kopi|قهوة
tea|🍵|tee|a hot drink made with leaves|Do you want tea?|té|tsaa|chá|thé|teh|شاي`),

  lesson('v-things', 1, 'Things around me', true, `
book|📕|buk|something with pages that you read|This is my book.|libro|libro|livro|livre|buku|كتاب
pen|🖊️|pen|something you write with|I need a pen.|bolígrafo|bolpen|caneta|stylo|pena|قلم
phone|📱|fohn|something you use to call people|My phone is new.|teléfono|telepono|telefone|téléphone|telepon|هاتف
chair|🪑|chair|something you sit on|Please sit on the chair.|silla|upuan|cadeira|chaise|kursi|كرسي
bed|🛏️|bed|something you sleep on|The cat is on the bed.|cama|kama|cama|lit|tempat tidur|سرير
door|🚪|dor|you open it to go into a room|Please close the door.|puerta|pinto|porta|porte|pintu|باب
key|🔑|kee|a small metal thing that opens a door|Where is my key?|llave|susi|chave|clé|kunci|مفتاح
bag|👜|bag|something you put things in|My bag is heavy.|bolsa|bag|bolsa|sac|tas|حقيبة
clock|🕐|klok|a thing that shows the time|The clock is on the wall.|reloj|orasan|relógio|horloge|jam|ساعة
umbrella|☂️|um-BREL-uh|something that keeps you dry in the rain|Take an umbrella. It is raining.|paraguas|payong|guarda-chuva|parapluie|payung|مظلة`),

  lesson('v-animals', 2, 'Animals', true, `
dog|🐕|dog|an animal that lives with people and barks|The dog is big.|perro|aso|cachorro|chien|anjing|كلب
cat|🐈|kat|a small animal that says "meow"|My cat sleeps all day.|gato|pusa|gato|chat|kucing|قطة
bird|🐦|burd|an animal that can fly|The bird is in the tree.|pájaro|ibon|pássaro|oiseau|burung|طائر
cow|🐄|kow|a big farm animal that gives milk|The cow eats grass.|vaca|baka|vaca|vache|sapi|بقرة
horse|🐎|hors|a big animal that people can ride|He rides a horse.|caballo|kabayo|cavalo|cheval|kuda|حصان
pig|🐖|pig|a pink or black farm animal|The pig is in the mud.|cerdo|baboy|porco|cochon|babi|خنزير
duck|🦆|duk|a bird that swims|The duck is in the water.|pato|pato|pato|canard|bebek|بطة
rabbit|🐇|RAB-it|a small animal with long ears|The rabbit jumps.|conejo|kuneho|coelho|lapin|kelinci|أرنب
elephant|🐘|EL-uh-funt|a very big, gray animal with a long nose|The elephant is very big.|elefante|elepante|elefante|éléphant|gajah|فيل
lion|🦁|LY-un|a big, strong wild cat|The lion is strong.|león|leon|leão|lion|singa|أسد`),

  lesson('v-actions', 2, 'Everyday actions', false, `
eat|🍽️|eet|to put food in your mouth|I eat lunch at noon.|comer|kumain|comer|manger|makan|يأكل
drink|🥤|drink|to take water, tea or milk in your mouth|She drinks tea.|beber|uminom|beber|boire|minum|يشرب
sleep|😴|sleep|to close your eyes and rest at night|I sleep at ten.|dormir|matulog|dormir|dormir|tidur|ينام
walk|🚶|wawk|to move with your feet|We walk to school.|caminar|maglakad|andar|marcher|berjalan|يمشي
run|🏃|run|to move very fast with your feet|He runs in the park.|correr|tumakbo|correr|courir|berlari|يركض
read|📖|reed|to look at words and understand them|I read a book.|leer|magbasa|ler|lire|membaca|يقرأ
write|✍️|ryt|to make words with a pen|Please write your name.|escribir|magsulat|escrever|écrire|menulis|يكتب
listen|👂|LIS-en|to use your ears|Listen to the teacher.|escuchar|makinig|ouvir|écouter|mendengarkan|يستمع
speak|🗣️|speek|to say words|I speak a little English.|hablar|magsalita|falar|parler|berbicara|يتكلم
open|📂|OH-pen|to make something not closed|Open the door, please.|abrir|buksan|abrir|ouvrir|membuka|يفتح`),

  lesson('v-feelings', 2, 'Feelings', false, `
happy|😊|HAP-ee|you feel good and smile|I am happy today.|feliz|masaya|feliz|heureux|bahagia|سعيد
sad|😢|sad|you feel bad and may cry|She is sad because her dog is sick.|triste|malungkot|triste|triste|sedih|حزين
angry|😠|ANG-gree|you feel bad because someone did something wrong|My boss is angry.|enojado|galit|zangado|en colère|marah|غاضب
tired|🥱|TY-erd|you want to rest|I am tired after work.|cansado|pagod|cansado|fatigué|lelah|متعب
hungry|🍽️|HUNG-gree|you want to eat|The children are hungry.|hambriento|gutom|com fome|affamé|lapar|جائع
thirsty|🥤|THURS-tee|you want to drink|I am thirsty. I need water.|sediento|uhaw|com sede|assoiffé|haus|عطشان
scared|😨|skaird|you feel that something bad may happen|He is scared of dogs.|asustado|takot|assustado|effrayé|takut|خائف
sick|🤒|sik|your body is not well|She is sick, so she is in bed.|enfermo|may sakit|doente|malade|sakit|مريض
surprised|😲|sur-PRYZD|you feel this when you did not know something would happen|I was surprised by the gift.|sorprendido|nagulat|surpreso|surpris|terkejut|متفاجئ
bored|😑|bord|you have nothing fun to do|The boy is bored at home.|aburrido|naiinip|entediado|ennuyé|bosan|يشعر بالملل`),

  lesson('v-places', 2, 'Places in town', true, `
home|🏠|hohm|the place where you live|I go home at five.|hogar|bahay|casa|maison|rumah|بيت
school|🏫|skool|a place where children learn|The school is near my home.|escuela|paaralan|escola|école|sekolah|مدرسة
shop|🏪|shop|a place where you buy things|The shop sells bread.|tienda|tindahan|loja|magasin|toko|متجر
hospital|🏥|HOS-pi-tul|a place for sick people|The doctor works in a hospital.|hospital|ospital|hospital|hôpital|rumah sakit|مستشفى
bank|🏦|bank|a place that keeps your money|I need to go to the bank.|banco|bangko|banco|banque|bank|بنك
park|🏞️|park|a green place where people walk and play|We play in the park.|parque|parke|parque|parc|taman|حديقة
restaurant|🍝|RES-tuh-ront|a place where you pay to eat|This restaurant is good.|restaurante|restawran|restaurante|restaurant|restoran|مطعم
office|🏢|AW-fis|a place where people work at desks|She works in an office.|oficina|opisina|escritório|bureau|kantor|مكتب
bus stop|🚏|BUS stop|a place where you wait for the bus|Wait for me at the bus stop.|parada de autobús|sakayan ng bus|ponto de ônibus|arrêt de bus|halte bus|موقف الحافلة
church|⛪|church|a building where Christians pray|They go to church on Sunday.|iglesia|simbahan|igreja|église|gereja|كنيسة`),

  lesson('v-time', 2, 'Time words', false, `
today|📅|tuh-DAY|this day|Today is Monday.|hoy|ngayon|hoje|aujourd'hui|hari ini|اليوم
tomorrow|➡️|tuh-MOR-oh|the day after today|I will call you tomorrow.|mañana|bukas|amanhã|demain|besok|غدا
yesterday|⬅️|YES-ter-day|the day before today|I was sick yesterday.|ayer|kahapon|ontem|hier|kemarin|أمس
morning|🌅|MOR-ning|the first part of the day|I drink coffee in the morning.|la mañana|umaga|manhã|matin|pagi|صباح
afternoon|☀️|af-ter-NOON|the time after 12 in the day|We meet in the afternoon.|tarde|hapon|tarde|après-midi|siang|بعد الظهر
evening|🌆|EEV-ning|the end of the day, before you sleep|We eat together in the evening.|tarde-noche|gabi|fim da tarde|soir|petang|مساء
night|🌙|nyt|the time when it is dark|The baby cries at night.|noche|gabi|noite|nuit|malam|ليل
week|🗓️|week|seven days|I work five days a week.|semana|linggo|semana|semaine|minggu|أسبوع
month|📆|munth|about thirty days|My rent is due every month.|mes|buwan|mês|mois|bulan|شهر
year|🎆|yeer|twelve months|I am here for one year.|año|taon|ano|année|tahun|سنة`),

  lesson('v-days', 2, 'Days of the week', false, `
Monday|📅|MUN-day|the day after Sunday|I start work on Monday.|lunes|Lunes|segunda-feira|lundi|Senin|الاثنين
Tuesday|📅|TOOZ-day|the day after Monday|The class is on Tuesday.|martes|Martes|terça-feira|mardi|Selasa|الثلاثاء
Wednesday|📅|WENZ-day|the day after Tuesday|I am free on Wednesday.|miércoles|Miyerkules|quarta-feira|mercredi|Rabu|الأربعاء
Thursday|📅|THURZ-day|the day after Wednesday|We meet on Thursday.|jueves|Huwebes|quinta-feira|jeudi|Kamis|الخميس
Friday|📅|FRY-day|the day after Thursday|I am tired on Friday.|viernes|Biyernes|sexta-feira|vendredi|Jumat|الجمعة
Saturday|📅|SAT-er-day|the day after Friday|We go to the market on Saturday.|sábado|Sabado|sábado|samedi|Sabtu|السبت
Sunday|📅|SUN-day|the day after Saturday|I rest on Sunday.|domingo|Linggo|domingo|dimanche|Minggu|الأحد
weekend|🏖️|WEEK-end|Saturday and Sunday|What do you do on the weekend?|fin de semana|katapusan ng linggo|fim de semana|week-end|akhir pekan|عطلة نهاية الأسبوع
birthday|🎂|BURTH-day|the day you were born|My birthday is in May.|cumpleaños|kaarawan|aniversário|anniversaire|ulang tahun|عيد ميلاد
holiday|🎉|HOL-i-day|a special day when many people do not work|Monday is a holiday.|día festivo|araw ng pista|feriado|jour férié|hari libur|عطلة`),

  lesson('v-body', 3, 'Body and health', false, `
head|🙂|hed|the top part of your body|My head hurts.|cabeza|ulo|cabeça|tête|kepala|رأس
hand|✋|hand|the part of your body with five fingers|Wash your hands.|mano|kamay|mão|main|tangan|يد
eye|👁️|I|you use it to see|Close your eyes.|ojo|mata|olho|œil|mata|عين
tooth|🦷|tooth|a hard white thing in your mouth for eating|My tooth hurts.|diente|ngipin|dente|dent|gigi|سن
stomach|🤢|STUM-uk|the place in your body where food goes|My stomach is full.|estómago|tiyan|estômago|estomac|perut|معدة
foot|🦶|fut|the part of your body you stand on|I hurt my foot.|pie|paa|pé|pied|kaki|قدم
doctor|👩‍⚕️|DOK-ter|a person who helps sick people|The doctor is very kind.|médico|doktor|médico|médecin|dokter|طبيب
medicine|💊|MED-uh-sin|something you take to feel better|Take this medicine after food.|medicina|gamot|remédio|médicament|obat|دواء
pain|🤕|payn|the bad feeling when a part of your body hurts|I have a pain in my back.|dolor|kirot|dor|douleur|rasa sakit|ألم
healthy|💪|HEL-thee|strong and not sick|Fruit keeps you healthy.|sano|malusog|saudável|en bonne santé|sehat|بصحة جيدة`),

  lesson('v-weather', 3, 'Clothes and weather', true, `
shirt|👕|shurt|you wear it on the top of your body|He has a blue shirt.|camisa|kamiseta|camisa|chemise|kemeja|قميص
pants|👖|pants|you wear them on your legs|These pants are too long.|pantalones|pantalon|calça|pantalon|celana|بنطال
shoes|👟|shooz|you wear them on your feet|My shoes are wet.|zapatos|sapatos|sapatos|chaussures|sepatu|حذاء
hat|👒|hat|you wear it on your head|Wear a hat in the sun.|sombrero|sombrero|chapéu|chapeau|topi|قبعة
coat|🧥|koht|warm clothes for cold days|Put on your coat. It is cold.|abrigo|makapal na dyaket|casaco|manteau|mantel|معطف
rain|🌧️|rayn|water that falls from the sky|The rain is very strong.|lluvia|ulan|chuva|pluie|hujan|مطر
sun|☀️|sun|the bright light in the sky in the day|The sun is hot today.|sol|araw|sol|soleil|matahari|شمس
snow|❄️|snoh|soft, white, cold rain|Children play in the snow.|nieve|niyebe|neve|neige|salju|ثلج
wind|🌬️|wind|air that moves|The wind is cold.|viento|hangin|vento|vent|angin|ريح
storm|⛈️|storm|very bad weather with rain and wind|Stay home. There is a storm.|tormenta|bagyo|tempestade|tempête|badai|عاصفة`),

  lesson('v-travel', 3, 'Going places', false, `
bus|🚌|bus|a big car for many people|I take the bus to work.|autobús|bus|ônibus|bus|bus|حافلة
train|🚆|trayn|a long machine that carries people on rails|The train leaves at nine.|tren|tren|trem|train|kereta|قطار
ticket|🎫|TIK-it|a paper you buy to travel or see something|I need two tickets.|boleto|tiket|bilhete|billet|tiket|تذكرة
airport|🛫|AIR-port|a place where planes come and go|We are at the airport.|aeropuerto|paliparan|aeroporto|aéroport|bandara|مطار
map|🗺️|map|a picture that shows where places are|Look at the map.|mapa|mapa|mapa|carte|peta|خريطة
left|⬅️|left|the opposite of right|Turn left at the bank.|izquierda|kaliwa|esquerda|gauche|kiri|يسار
right|➡️|ryt|the opposite of left|The shop is on the right.|derecha|kanan|direita|droite|kanan|يمين
straight|⬆️|strayt|not left and not right|Go straight for five minutes.|recto|diretso|em frente|tout droit|lurus|مستقيم
near|📍|neer|not far|The bus stop is near.|cerca|malapit|perto|près|dekat|قريب
far|🛣️|far|not near|My village is far from here.|lejos|malayo|longe|loin|jauh|بعيد`),

  lesson('v-routine', 4, 'Things I do every day', false, `
wake up|⏰|wayk UP|to stop sleeping|I wake up at six.|despertarse|gumising|acordar|se réveiller|bangun|يستيقظ
cook|🍳|kuk|to make food with heat|My husband cooks dinner.|cocinar|magluto|cozinhar|cuisiner|memasak|يطبخ
clean|🧹|kleen|to take dirt away|I clean the house on Saturday.|limpiar|maglinis|limpar|nettoyer|membersihkan|ينظف
buy|🛒|by|to give money and get something|I buy fruit at the market.|comprar|bumili|comprar|acheter|membeli|يشتري
pay|💳|pay|to give money for something|Can I pay by card?|pagar|magbayad|pagar|payer|membayar|يدفع
wait|⏳|wayt|to stay until something happens|Please wait here.|esperar|maghintay|esperar|attendre|menunggu|ينتظر
help|🤝|help|to do something good for someone|Can you help me?|ayudar|tumulong|ajudar|aider|membantu|يساعد
learn|🎓|lurn|to get to know something new|I learn new words every day.|aprender|matuto|aprender|apprendre|belajar|يتعلم
forget|💭|for-GET|to not remember|Do not forget your keys.|olvidar|makalimot|esquecer|oublier|lupa|ينسى
travel|🧳|TRAV-ul|to go from one place to another|We travel by train.|viajar|maglakbay|viajar|voyager|bepergian|يسافر`),

  lesson('v-work', 4, 'At work', false, `
job|👷|job|the work you do for money|She has a new job.|empleo|trabaho|emprego|emploi|pekerjaan|وظيفة
boss|👔|bos|the person who leads you at work|My boss is friendly.|jefe|amo|chefe|patron|bos|رئيس العمل
meeting|👥|MEE-ting|a time when people sit together to talk about work|The meeting starts at ten.|reunión|pulong|reunião|réunion|rapat|اجتماع
customer|🛍️|KUS-tuh-mer|a person who buys something|The customer wants a smaller size.|cliente|kostumer|cliente|client|pelanggan|زبون
salary|💵|SAL-uh-ree|the money you get for your job|They pay my salary every month.|salario|suweldo|salário|salaire|gaji|راتب
schedule|🗓️|SKEJ-ool|a plan that shows times|Check your schedule for next week.|horario|iskedyul|cronograma|emploi du temps|jadwal|جدول
busy|🏃|BIZ-ee|with a lot of things to do|I am busy this morning.|ocupado|abala|ocupado|occupé|sibuk|مشغول
team|🤝|teem|a group of people who work together|Our team has six people.|equipo|pangkat|equipe|équipe|tim|فريق
deadline|⌛|DED-lyn|the last day or time to finish something|The deadline is Friday.|fecha límite|huling araw|prazo|date limite|tenggat waktu|موعد نهائي
break|☕|brayk|a short time to rest|Let's take a ten-minute break.|descanso|pahinga|intervalo|pause|istirahat|استراحة`),

  lesson('v-character', 5, 'People and goals', false, `
honest|🤍|ON-ist|always telling the truth|An honest person does not lie.|honesto|matapat|honesto|honnête|jujur|صادق
patient|🧘|PAY-shunt|able to wait without getting angry|A good teacher is patient.|paciente|matiyaga|paciente|patient|sabar|صبور
confident|😎|KON-fi-dent|sure that you can do something|I feel more confident in English now.|seguro de sí mismo|may tiwala sa sarili|confiante|sûr de soi|percaya diri|واثق
responsible|🧾|ri-SPON-suh-bul|doing what you should do, without being told|She is responsible with money.|responsable|responsable|responsável|responsable|bertanggung jawab|مسؤول
improve|📈|im-PROOV|to get better or make better|I want to improve my writing.|mejorar|pagbutihin|melhorar|améliorer|meningkatkan|يحسّن
achieve|🏆|uh-CHEEV|to reach a goal after hard work|You can achieve your goals.|lograr|makamit|alcançar|atteindre|mencapai|يحقق
decision|⚖️|di-SIZH-un|a choice you make after thinking|It was a difficult decision.|decisión|desisyon|decisão|décision|keputusan|قرار
opportunity|🚪|op-er-TOO-ni-tee|a good chance to do something|This job is a great opportunity.|oportunidad|pagkakataon|oportunidade|opportunité|kesempatan|فرصة
experience|🧰|ex-PEER-ee-uns|what you know from doing something before|He has five years of experience.|experiencia|karanasan|experiência|expérience|pengalaman|خبرة
advice|💡|ad-VYS|an idea that helps someone decide what to do|Can you give me some advice?|consejo|payo|conselho|conseil|nasihat|نصيحة`),

  lesson('v-phrasal', 5, 'Two-word verbs', false, `
give up|🏳️|giv UP|to stop trying|Do not give up. Try again.|rendirse|sumuko|desistir|abandonner|menyerah|يستسلم
look for|🔍|LUK for|to try to find|I am looking for my glasses.|buscar|hanapin|procurar|chercher|mencari|يبحث عن
find out|🕵️|fynd OWT|to learn a new fact|I found out that the shop is closed.|averiguar|malaman|descobrir|découvrir|mengetahui|يكتشف
turn on|💡|turn ON|to make a machine or light start|Please turn on the light.|encender|buksan (ang ilaw)|ligar|allumer|menyalakan|يشغّل
turn off|🔌|turn OFF|to make a machine or light stop|Turn off your phone, please.|apagar|patayin (ang ilaw)|desligar|éteindre|mematikan|يطفئ
put off|📆|put OFF|to do something later, not now|They put off the meeting until Monday.|aplazar|ipagpaliban|adiar|reporter|menunda|يؤجل
run out of|🪫|run OWT uv|to have no more of something|We ran out of milk.|quedarse sin|maubusan ng|ficar sem|être à court de|kehabisan|ينفد منه
get along|😄|get uh-LONG|to be friendly with someone|I get along with my neighbors.|llevarse bien|magkasundo|se dar bem|s'entendre bien|akur|ينسجم مع
pick up|🚗|pik UP|to go and get someone or something|I pick up my son at three.|recoger|sunduin|buscar (alguém)|aller chercher|menjemput|يصطحب
look after|🧒|luk AF-ter|to take care of someone|She looks after her grandmother.|cuidar|alagaan|cuidar de|s'occuper de|merawat|يعتني بـ`),

  lesson('v-idioms', 6, 'Common English sayings', false, `
a piece of cake|🍰|uh PEES uv KAYK|something very easy|The test was a piece of cake.|pan comido|napakadali|moleza|un jeu d'enfant|sangat mudah|سهل جدا
break the ice|🧊|brayk thee YS|to help new people feel relaxed together|He told a joke to break the ice.|romper el hielo|basagin ang katahimikan|quebrar o gelo|briser la glace|mencairkan suasana|يكسر الجليد
under the weather|🤧|UN-der thuh WETH-er|a little sick|I feel under the weather today.|algo enfermo|masama ang pakiramdam|meio doente|un peu malade|kurang enak badan|متوعك
once in a while|🌗|wuns in uh WYL|sometimes, but not often|We eat out once in a while.|de vez en cuando|paminsan-minsan|de vez em quando|de temps en temps|sesekali|من حين لآخر
on the same page|📄|on thuh saym PAYJ|with the same idea or plan|Let's talk so we are on the same page.|en la misma sintonía|magkasundo sa plano|em sintonia|sur la même longueur d'onde|sepaham|متفقون في الرأي
cost an arm and a leg|💸|kawst an ARM and uh LEG|to be very expensive|That car costs an arm and a leg.|costar un ojo de la cara|napakamahal|custar os olhos da cara|coûter les yeux de la tête|sangat mahal|يكلف ثروة
call it a day|🌇|kawl it uh DAY|to stop working for today|It is late. Let's call it a day.|dar por terminado el día|tapusin na ang trabaho|encerrar o dia|s'arrêter là pour aujourd'hui|menyudahi kerja hari ini|ينهي عمل اليوم
hit the books|📚|hit thuh BUKS|to study hard|The exam is tomorrow, so I must hit the books.|ponerse a estudiar mucho|mag-aral nang mabuti|estudar bastante|se mettre à bûcher|belajar keras|يذاكر بجد
in the long run|🛤️|in thuh LONG run|after a long time, not right now|Saving money helps you in the long run.|a la larga|sa katagalan|a longo prazo|à la longue|dalam jangka panjang|على المدى البعيد
keep an eye on|👀|keep an EYE on|to watch carefully|Please keep an eye on my bag.|echar un ojo a|bantayan|ficar de olho em|garder un œil sur|mengawasi|يراقب`),

  lesson('v-academic', 6, 'Words for reading and study', false, `
significant|❗|sig-NIF-i-kunt|important or large enough to notice|There was a significant change in price.|significativo|mahalaga|significativo|significatif|signifikan|مهم
consequence|🪨|KON-suh-kwens|something that happens because of an action|Every choice has a consequence.|consecuencia|kahihinatnan|consequência|conséquence|konsekuensi|عاقبة
evidence|🔎|EV-i-dens|facts that show something is true|There is no evidence for that idea.|evidencia|ebidensya|evidência|preuve|bukti|دليل
perspective|🔭|per-SPEK-tiv|the way a person sees or thinks about something|Try to see it from her perspective.|perspectiva|pananaw|perspectiva|point de vue|sudut pandang|وجهة نظر
efficient|⚙️|i-FISH-ent|working well without wasting time or energy|The new machine is more efficient.|eficiente|episyente|eficiente|efficace|efisien|فعّال
assume|🤔|uh-SOOM|to think something is true without checking|Do not assume that everyone agrees.|suponer|ipalagay|supor|supposer|mengasumsikan|يفترض
emphasize|🖍️|EM-fuh-syz|to show that something is very important|The teacher emphasized the last point.|enfatizar|bigyang-diin|enfatizar|souligner|menekankan|يؤكد على
flexible|🤸|FLEK-suh-bul|able to change easily|My working hours are flexible.|flexible|nababago|flexível|flexible|fleksibel|مرن
complex|🧩|kom-PLEKS|with many parts and not easy to understand|This is a complex problem.|complejo|masalimuot|complexo|complexe|kompleks|معقد
reluctant|😕|ri-LUK-tunt|not really wanting to do something|He was reluctant to speak in public.|reacio|nag-aatubili|relutante|réticent|enggan|متردد`),
];

export const allWords = vocabLessons.flatMap((l) => l.words);
export const wordById = new Map(allWords.map((w) => [w.id, w]));
