import type { Lang } from '../types';
import { NATIVE_LANGS } from './questions';
import { useStore } from './store';

export const LANGUAGES: { id: Lang; own: string; english: string }[] = [
  { id: 'es', own: 'Español', english: 'Spanish' },
  { id: 'tl', own: 'Filipino', english: 'Filipino' },
  { id: 'pt', own: 'Português', english: 'Portuguese' },
  { id: 'fr', own: 'Français', english: 'French' },
  { id: 'id', own: 'Bahasa Indonesia', english: 'Indonesian' },
  { id: 'ar', own: 'العربية', english: 'Arabic' },
  { id: 'en', own: 'English only', english: 'No translation' },
];

/** key: English | Spanish | Filipino | Portuguese | French | Indonesian | Arabic */
const TABLE = `
home: Home|Inicio|Tahanan|Início|Accueil|Beranda|الرئيسية
learn: My path|Mi camino|Aking landas|Meu caminho|Mon parcours|Jalur saya|مساري
words: Words|Palabras|Mga salita|Palavras|Mots|Kosakata|كلمات
grammar: Grammar|Gramática|Balarila|Gramática|Grammaire|Tata bahasa|القواعد
sentences: Sentences|Oraciones|Mga pangungusap|Frases|Phrases|Kalimat|الجمل
reading: Reading|Lectura|Pagbabasa|Leitura|Lecture|Membaca|القراءة
talking: Conversations|Conversaciones|Mga usapan|Conversas|Conversations|Percakapan|المحادثات
cards: Flashcards|Tarjetas|Flashcards|Cartões|Cartes mémoire|Kartu belajar|البطاقات
quizzes: Quizzes|Pruebas|Mga pagsusulit|Testes|Quiz|Kuis|الاختبارات
notebook: My notebook|Mi cuaderno|Aking kuwaderno|Meu caderno|Mon carnet|Buku catatan|دفتري
progress: My progress|Mi progreso|Aking pag-unlad|Meu progresso|Mes progrès|Kemajuan saya|تقدمي
settings: Settings|Ajustes|Mga setting|Configurações|Réglages|Pengaturan|الإعدادات
more: More|Más|Iba pa|Mais|Plus|Lainnya|المزيد
search: Search|Buscar|Maghanap|Buscar|Rechercher|Cari|بحث
expressions: Expressions|Expresiones|Mga ekspresyon|Expressões|Expressions|Ungkapan|عبارات
verbForms: Verb forms|Formas del verbo|Mga anyo ng verb|Formas dos verbos|Formes des verbes|Bentuk kata kerja|صيغ الأفعال
confused: Easy to confuse|Fáciles de confundir|Madaling mapagpalit|Fáceis de confundir|Faciles à confondre|Mudah tertukar|كلمات متشابهة
start: Start|Empezar|Simulan|Começar|Commencer|Mulai|ابدأ
continue: Continue|Continuar|Magpatuloy|Continuar|Continuer|Lanjutkan|متابعة
next: Next|Siguiente|Susunod|Próximo|Suivant|Berikutnya|التالي
check: Check|Comprobar|Suriin|Verificar|Vérifier|Periksa|تحقق
finish: Finish|Terminar|Tapusin|Terminar|Terminer|Selesai|إنهاء
again: Try again|Intentar de nuevo|Subukan muli|Tentar de novo|Réessayer|Coba lagi|حاول مرة أخرى
close: Close|Cerrar|Isara|Fechar|Fermer|Tutup|إغلاق
listen: Listen|Escuchar|Pakinggan|Ouvir|Écouter|Dengarkan|استمع
slowly: Slowly|Despacio|Mabagal|Devagar|Lentement|Pelan|ببطء
showAnswer: Show the answer|Ver la respuesta|Ipakita ang sagot|Mostrar a resposta|Voir la réponse|Lihat jawaban|أظهر الإجابة
know: I know it|Lo sé|Alam ko|Eu sei|Je sais|Saya tahu|أعرفها
dontKnow: I don't know yet|Todavía no lo sé|Hindi ko pa alam|Ainda não sei|Je ne sais pas encore|Saya belum tahu|لا أعرف بعد
correct: Correct!|¡Correcto!|Tama!|Correto!|Correct !|Benar!|صحيح!
notYet: Not yet|Todavía no|Hindi pa|Ainda não|Pas encore|Belum tepat|ليس بعد
mistakesHelp: Mistakes help you learn.|Los errores te ayudan a aprender.|Nakakatulong ang mali sa pagkatuto.|Os erros ajudam você a aprender.|Les erreurs aident à apprendre.|Kesalahan membantu kita belajar.|الأخطاء تساعدك على التعلم.
rightAnswer: The right answer is|La respuesta correcta es|Ang tamang sagot ay|A resposta certa é|La bonne réponse est|Jawaban yang benar adalah|الإجابة الصحيحة هي
chooseAnswer: Choose the right answer.|Elige la respuesta correcta.|Piliin ang tamang sagot.|Escolha a resposta certa.|Choisissez la bonne réponse.|Pilih jawaban yang benar.|اختر الإجابة الصحيحة.
fillBlank: Choose the missing word.|Elige la palabra que falta.|Piliin ang nawawalang salita.|Escolha a palavra que falta.|Choisissez le mot qui manque.|Pilih kata yang hilang.|اختر الكلمة الناقصة.
arrange: Put the words in the right order.|Pon las palabras en el orden correcto.|Ayusin ang mga salita sa tamang pagkakasunod.|Coloque as palavras na ordem certa.|Mettez les mots dans le bon ordre.|Susun kata-kata dengan urutan yang benar.|رتب الكلمات بالترتيب الصحيح.
arrangeHow: Tap a word, or drag it here.|Toca una palabra o arrástrala aquí.|I-tap ang salita, o hilahin dito.|Toque em uma palavra ou arraste até aqui.|Touchez un mot, ou faites-le glisser ici.|Ketuk kata, atau seret ke sini.|اضغط على كلمة أو اسحبها إلى هنا.
typeWord: Write the word in English.|Escribe la palabra en inglés.|Isulat ang salita sa Ingles.|Escreva a palavra em inglês.|Écrivez le mot en anglais.|Tulis kata itu dalam bahasa Inggris.|اكتب الكلمة بالإنجليزية.
typeHear: Listen. Then write what you hear.|Escucha. Luego escribe lo que oyes.|Makinig. Isulat ang naririnig mo.|Ouça. Depois escreva o que ouviu.|Écoutez. Puis écrivez ce que vous entendez.|Dengarkan. Lalu tulis yang Anda dengar.|استمع. ثم اكتب ما تسمعه.
listenChoose: Listen. Choose the word you hear.|Escucha. Elige la palabra que oyes.|Makinig. Piliin ang salitang naririnig mo.|Ouça. Escolha a palavra que ouviu.|Écoutez. Choisissez le mot que vous entendez.|Dengarkan. Pilih kata yang Anda dengar.|استمع. اختر الكلمة التي تسمعها.
whatMean: What does this word mean?|¿Qué significa esta palabra?|Ano ang ibig sabihin ng salitang ito?|O que significa esta palavra?|Que veut dire ce mot ?|Apa arti kata ini?|ما معنى هذه الكلمة؟
whichWord: Which English word is this?|¿Qué palabra en inglés es esta?|Aling salitang Ingles ito?|Que palavra em inglês é esta?|Quel mot anglais est-ce ?|Kata bahasa Inggris apakah ini?|ما هي هذه الكلمة بالإنجليزية؟
newWord: New word|Palabra nueva|Bagong salita|Palavra nova|Nouveau mot|Kata baru|كلمة جديدة
example: Example|Ejemplo|Halimbawa|Exemplo|Exemple|Contoh|مثال
meaning: Meaning|Significado|Kahulugan|Significado|Sens|Arti|المعنى
watchOut: Be careful|Ten cuidado|Mag-ingat|Cuidado|Attention|Hati-hati|انتبه
readStory: Read the story|Lee la historia|Basahin ang kuwento|Leia a história|Lisez l'histoire|Baca ceritanya|اقرأ القصة
usefulPhrases: Useful phrases|Frases útiles|Mga kapaki-pakinabang na parirala|Frases úteis|Phrases utiles|Ungkapan berguna|عبارات مفيدة
yourTurn: Your turn to speak|Te toca hablar|Ikaw naman ang magsalita|Sua vez de falar|À vous de parler|Giliran Anda berbicara|دورك في الكلام
sayAloud: Say this out loud|Dilo en voz alta|Sabihin ito nang malakas|Diga em voz alta|Dites-le à voix haute|Ucapkan dengan suara keras|قل هذا بصوت عال
once: One more time|Una vez más|Isa pang beses|Mais uma vez|Encore une fois|Sekali lagi|مرة أخرى
nextLesson: Your next lesson|Tu próxima lección|Ang susunod mong aralin|Sua próxima lição|Votre prochaine leçon|Pelajaran berikutnya|درسك التالي
goal: Today's goal|Meta de hoy|Layunin ngayon|Meta de hoje|Objectif du jour|Target hari ini|هدف اليوم
goalDone: You reached today's goal!|¡Lograste la meta de hoy!|Naabot mo ang layunin ngayon!|Você alcançou a meta de hoje!|Objectif du jour atteint !|Target hari ini tercapai!|حققت هدف اليوم!
answersToday: answers today|respuestas hoy|sagot ngayon|respostas hoje|réponses aujourd'hui|jawaban hari ini|إجابات اليوم
daysInRow: days in a row|días seguidos|sunod-sunod na araw|dias seguidos|jours de suite|hari berturut-turut|أيام متتالية
level: Level|Nivel|Antas|Nível|Niveau|Level|المستوى
lessonsDone: Lessons finished|Lecciones terminadas|Natapos na aralin|Lições terminadas|Leçons terminées|Pelajaran selesai|دروس مكتملة
wordsLearned: Words learned|Palabras aprendidas|Natutunang salita|Palavras aprendidas|Mots appris|Kata dipelajari|كلمات تعلمتها
quizScore: Quiz score|Nota de pruebas|Iskor sa pagsusulit|Nota dos testes|Score aux quiz|Nilai kuis|نتيجة الاختبارات
overall: Whole course|Curso completo|Buong kurso|Curso completo|Cours entier|Seluruh kursus|الدورة كاملة
practiceMore: Practice these more|Practica más esto|Sanayin pa ang mga ito|Pratique mais isto|À travailler encore|Latih lagi ini|تدرب أكثر على هذه
daily: Daily challenge|Reto del día|Hamon sa araw na ito|Desafio do dia|Défi du jour|Tantangan harian|تحدي اليوم
wordOfDay: Word of the day|Palabra del día|Salita ng araw|Palavra do dia|Mot du jour|Kata hari ini|كلمة اليوم
cardsReady: cards ready to review|tarjetas para repasar|flashcards na babalikan|cartões para revisar|cartes à revoir|kartu siap diulang|بطاقات للمراجعة
lessonDone: Lesson finished!|¡Lección terminada!|Tapos na ang aralin!|Lição terminada!|Leçon terminée !|Pelajaran selesai!|انتهى الدرس!
quizDone: Quiz finished!|¡Prueba terminada!|Tapos na ang pagsusulit!|Teste terminado!|Quiz terminé !|Kuis selesai!|انتهى الاختبار!
yourScore: Your score|Tu nota|Ang iyong iskor|Sua nota|Votre score|Nilai Anda|نتيجتك
rightCount: Correct answers|Respuestas correctas|Tamang sagot|Respostas certas|Bonnes réponses|Jawaban benar|إجابات صحيحة
wrongCount: To practice again|Para practicar otra vez|Sasanayin muli|Para praticar de novo|À revoir|Perlu dilatih lagi|للتدرب مرة أخرى
youSaid: Your answer|Tu respuesta|Ang sagot mo|Sua resposta|Votre réponse|Jawaban Anda|إجابتك
lessonsReview: Lessons to review|Lecciones para repasar|Mga araling babalikan|Lições para revisar|Leçons à revoir|Pelajaran untuk diulang|دروس للمراجعة
reviewMistakes: Practice my mistakes|Practicar mis errores|Sanayin ang mga mali ko|Praticar meus erros|Revoir mes erreurs|Latih kesalahan saya|تدرب على أخطائي
locked: Finish the lesson before this one first.|Primero termina la lección anterior.|Tapusin muna ang naunang aralin.|Termine primeiro a lição anterior.|Terminez d'abord la leçon précédente.|Selesaikan dulu pelajaran sebelumnya.|أكمل الدرس السابق أولا.
save: Save|Guardar|I-save|Salvar|Enregistrer|Simpan|حفظ
saveWord: Save to my notebook|Guardar en mi cuaderno|I-save sa kuwaderno|Salvar no meu caderno|Ajouter à mon carnet|Simpan ke buku catatan|احفظ في دفتري
savedWord: In my notebook|En mi cuaderno|Nasa kuwaderno ko|No meu caderno|Dans mon carnet|Ada di buku catatan|في دفتري
mark: Mark as difficult|Marcar como difícil|Markahan bilang mahirap|Marcar como difícil|Marquer comme difficile|Tandai sulit|ضع علامة صعب
marked: Marked as difficult|Marcada como difícil|Minarkahang mahirap|Marcada como difícil|Marquée difficile|Ditandai sulit|معلّم كصعب
tapCard: Tap the card to see the answer.|Toca la tarjeta para ver la respuesta.|I-tap ang card para makita ang sagot.|Toque no cartão para ver a resposta.|Touchez la carte pour voir la réponse.|Ketuk kartu untuk melihat jawaban.|اضغط على البطاقة لترى الإجابة.
getApp: Get the app|Obtener la aplicación|Kunin ang app|Baixar o aplicativo|Obtenir l'application|Dapatkan aplikasi|احصل على التطبيق
install: Install|Instalar|I-install|Instalar|Installer|Pasang|تثبيت
downloadFile: Download the file|Descargar el archivo|I-download ang file|Baixar o arquivo|Télécharger le fichier|Unduh file|تنزيل الملف
iSpeak: I speak|Yo hablo|Nagsasalita ako ng|Eu falo|Je parle|Saya berbicara|أتكلم
yourName: Your name|Tu nombre|Ang pangalan mo|Seu nome|Votre nom|Nama Anda|اسمك
password: Password|Contraseña|Password|Senha|Mot de passe|Kata sandi|كلمة المرور
optional: You can leave this empty.|Puedes dejarlo vacío.|Puwede itong iwanang blangko.|Pode deixar vazio.|Vous pouvez laisser vide.|Boleh dikosongkan.|يمكنك تركها فارغة.
signUp: Create my account|Crear mi cuenta|Gumawa ng account|Criar minha conta|Créer mon compte|Buat akun saya|أنشئ حسابي
logIn: Log in|Entrar|Mag-log in|Entrar|Se connecter|Masuk|تسجيل الدخول
logOut: Log out|Salir|Mag-log out|Sair|Se déconnecter|Keluar|تسجيل الخروج
howMuch: How much English do you know?|¿Cuánto inglés sabes?|Gaano karaming Ingles ang alam mo?|Quanto inglês você sabe?|Quel est votre niveau d'anglais ?|Seberapa banyak bahasa Inggris yang Anda tahu?|كم تعرف من الإنجليزية؟
brandNew: I am new. Start from zero.|Soy nuevo. Empezar desde cero.|Bago ako. Magsimula sa simula.|Sou novo. Começar do zero.|Je débute. Commencer à zéro.|Saya baru. Mulai dari nol.|أنا جديد. ابدأ من الصفر.
testMe: I know some. Check my level.|Sé un poco. Comprobar mi nivel.|May alam na ako. Suriin ang antas ko.|Sei um pouco. Verificar meu nível.|Je connais un peu. Tester mon niveau.|Saya tahu sedikit. Periksa level saya.|أعرف القليل. اختبر مستواي.
chooseLevel: Choose my own level|Elegir mi nivel|Pumili ng sarili kong antas|Escolher meu nível|Choisir mon niveau|Pilih level sendiri|أختار مستواي بنفسي
yourLevel: Your level is|Tu nivel es|Ang antas mo ay|Seu nível é|Votre niveau est|Level Anda adalah|مستواك هو
level1: Absolute beginner|Desde cero|Baguhan|Começando do zero|Grand débutant|Pemula sekali|مبتدئ تماما
level2: Basic English|Inglés básico|Batayang Ingles|Inglês básico|Anglais de base|Bahasa Inggris dasar|إنجليزية أساسية
level3: Elementary|Elemental|Elementarya|Elementar|Élémentaire|Tingkat awal|ابتدائي
level4: Intermediate|Intermedio|Katamtaman|Intermediário|Intermédiaire|Menengah|متوسط
level5: Upper intermediate|Intermedio alto|Mataas na katamtaman|Intermediário avançado|Intermédiaire avancé|Menengah atas|فوق المتوسط
level6: Advanced|Avanzado|Mahusay na|Avançado|Avancé|Mahir|متقدم`;

export const uiStrings = new Map(
  TABLE.trim()
    .split('\n')
    .map((line) => {
      const cut = line.indexOf(': ');
      return [line.slice(0, cut), line.slice(cut + 2).split('|')] as const;
    }),
);

export function text(key: string, lang: Lang): string {
  const row = uiStrings.get(key);
  if (!row) return key;
  return row[lang === 'en' ? 0 : NATIVE_LANGS.indexOf(lang) + 1] ?? row[0];
}
/** Menu and button text, in the language the learner chose for menus. */
export function useT() {
  const { user } = useStore();
  const lang: Lang = user && user.settings.menus === 'native' ? user.lang : 'en';
  return (key: string) => text(key, lang);
}
