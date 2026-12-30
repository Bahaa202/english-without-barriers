import { useEffect, useRef, useState } from "react";
import { SpeedToggle, clearRepeatTimer, speakOnce, speakTwice, speedToSynthRate, useSpeechRate } from "./speechRate";
import Toast from "./Toast";

type Accent = "en-US" | "en-GB";

type StorySentence = {
  en: string;
  ar: string;
};

type StoryVocab = {
  word: string;
  meaning: string;
};

type StoryQuizQ = {
  q: string;
  options: string[];
  answer: number;
};

type Story = {
  id: string;
  level: "A2" | "B1" | "B2" | "C1";
  titleEn: string;
  titleAr: string;
  tag: string;
  readTime: string;
  summaryAr: string;
  sentences: StorySentence[];
  vocab: StoryVocab[];
  quiz: StoryQuizQ[];
};

const STORIES: Story[] = [
  {
    id: "first-day",
    level: "A2",
    titleEn: "My First Day at Work",
    titleAr: "أول يوم في شغل جديد",
    tag: "عمل يومي",
    readTime: "دقيقتين",
    summaryAr: "كريم كان متوتر في أول يوم شغل ليه عشان الإنجليزي، لكن اكتشف إن الهدوء والوضوح أهم من المثالية.",
    sentences: [
      { en: "On Monday morning, Karim arrived at his new office fifteen minutes early.", ar: "صباح يوم الاتنين، وصل كريم لمكتبه الجديد قبل الميعاد بربع ساعة." },
      { en: "His hands were a little cold because he worried about speaking English with the team.", ar: "إيديه كانت ساقعة شوية لأنه كان قلقان من الكلام بالإنجليزي مع الفريق." },
      { en: "At the front desk, a friendly manager smiled and welcomed him warmly.", ar: "عند الاستقبال، مدير لطيف ابتسم له ورحّب بيه بحرارة." },
      { en: "She said, \"Don't worry about being perfect. Just speak clearly and ask whenever you need help.\"", ar: "قالتله: «متقلقش من إنك تكون مثالي. اتكلم بوضوح واسأل في أي وقت تحتاج مساعدة»." },
      { en: "During the morning meeting, Karim introduced himself in four simple sentences.", ar: "خلال اجتماع الصباح، عرّف كريم نفسه بأربع جمل بسيطة." },
      { en: "He spoke slowly, smiled, and listened carefully to everyone's names.", ar: "اتكلم بهدوء، وابتسم، وسمع أسماء الكل بتركيز." },
      { en: "After the meeting, a colleague invited him for a quick cup of tea.", ar: "بعد الاجتماع، زميل عزمه على كوباية شاي سريعة." },
      { en: "They laughed about how nervous everyone feels on the very first day.", ar: "ضحكوا سوا على التوتر اللي كل الناس بتحس بيه في أول يوم." },
      { en: "By five o'clock, Karim walked home feeling proud and much more confident.", ar: "مع الساعة خمسة، روّح كريم وهو حاسس بفخر وثقة أكبر بكتير." },
      { en: "He realized that progress starts the moment you stop being afraid to try.", ar: "أدرك إن التقدّم بيبدأ من اللحظة اللي بتبطّل فيها تخاف تجرّب." },
    ],
    vocab: [
      { word: "early", meaning: "مبكرًا" },
      { word: "worried", meaning: "قلقان" },
      { word: "warmly", meaning: "بحرارة ولطف" },
      { word: "clearly", meaning: "بوضوح" },
      { word: "colleague", meaning: "زميل عمل" },
      { word: "confident", meaning: "واثق من نفسه" },
    ],
    quiz: [
      { q: "When did Karim arrive at the office?", options: ["Fifteen minutes early", "Ten minutes late", "At five o'clock"], answer: 0 },
      { q: "What advice did the manager give him?", options: ["Speak as fast as possible", "Speak clearly and ask for help", "Avoid talking in meetings"], answer: 1 },
      { q: "How did Karim feel at the end of the day?", options: ["Angry and tired", "Afraid to return", "Proud and more confident"], answer: 2 },
    ],
  },
  {
    id: "missing-charger",
    level: "A2",
    titleEn: "The Missing Charger",
    titleAr: "الشاحن اللي اختفى قبل البرزنتيشن",
    tag: "مواقف يومية",
    readTime: "دقيقتين",
    summaryAr: "موقف طريف في الجامعة لما سلمى افتكرت إنها نسيت شاحن اللابتوب قبل عرض مشروعها بعشر دقائق.",
    sentences: [
      { en: "Salma had an important presentation at ten o'clock in the main hall.", ar: "سلمى كان عندها عرض تقديمي مهم الساعة عشرة في القاعة الرئيسية." },
      { en: "She opened her backpack and froze when she saw her laptop battery at eight percent.", ar: "فتحت شنطة الضهر واتجمّدت مكانها لما شافت بطارية اللابتوب 8% بس." },
      { en: "She searched every pocket, but her charger was nowhere to be found.", ar: "دوّرت في كل جيب، بس الشاحن مكانش موجود في أي حتة." },
      { en: "Instead of panicking, she took a deep breath and asked her classmate Omar for help.", ar: "بدل ما تتوتر وتنهار، خدت نفَس عميق وطلبت مساعدة زميلها عمر." },
      { en: "\"Excuse me, Omar, do you happen to have a spare charger I could borrow for ten minutes?\" she asked.", ar: "سألته: «لو سمحت يا عمر، معاك شاحن زيادة أستلفه عشر دقايق؟»" },
      { en: "Omar smiled and handed her a cable from his side bag right away.", ar: "عمر ابتسم وناولها كابل من جيبه الجانبي فورًا." },
      { en: "She plugged it in, copied her slides onto a flash drive, and waited calmly.", ar: "وصّلته، ونسخت الشرايح على فلاشة، واستنّت بهدوء." },
      { en: "Her presentation went smoothly, and the professor praised her clear explanation.", ar: "العرض مشي بسلاسة، والدكتور أشاد بشرحها الواضح." },
      { en: "When Salma got home that evening, she found her own charger resting quietly on her desk.", ar: "لما رجعت البيت بالليل، لقت شاحنها مستنيها بهدوء على مكتبها." },
      { en: "She laughed and promised herself to pack a checklist the night before every big day.", ar: "ضحكت ووعدت نفسها تعمل قائمة حاجاتها ليلة أي يوم مهم." },
    ],
    vocab: [
      { word: "presentation", meaning: "عرض تقديمي" },
      { word: "backpack", meaning: "حقيبة ظهر" },
      { word: "panic", meaning: "يتوتر / يُذعر" },
      { word: "spare", meaning: "احتياطي / زيادة" },
      { word: "borrow", meaning: "يستعير" },
      { word: "smoothly", meaning: "بسلاسة" },
    ],
    quiz: [
      { q: "What problem did Salma face before the presentation?", options: ["Her laptop had only 8% battery", "She forgot the room number", "Her slides were deleted"], answer: 0 },
      { q: "How did she solve the problem?", options: ["She went back home", "She asked Omar politely for a spare charger", "She canceled the presentation"], answer: 1 },
      { q: "Where was her own charger?", options: ["In Omar's bag", "At the cafe", "On her desk at home"], answer: 2 },
    ],
  },
  {
    id: "unexpected-interview",
    level: "B1",
    titleEn: "The Unexpected Interview",
    titleAr: "الإنترفيو اللي كسر حاجز الخوف",
    tag: "إنترفيو وثقة",
    readTime: "3 دقايق",
    summaryAr: "قصة قريبة من قلب كل شاب — يوسف اترفض كتير بسبب التوتر والأكسنت، لحد ما غيّر طريقته في الكلام ونجح.",
    sentences: [
      { en: "For eight months, Youssef had been rejected from several online interviews.", ar: "لمدة تمن شهور، يوسف اترفض من كذا إنترفيو أونلاين." },
      { en: "He knew his technical skills were strong, yet he always froze when the recruiter switched to English.", ar: "كان عارف إن مهاراته التقنية قوية، لكنه كان بيتجمّد أول ما المحاور يبدأ يتكلم إنجليزي." },
      { en: "One evening, he decided to stop trying to sound like a movie actor.", ar: "في يوم بالليل، قرر يبطّل يحاول يتكلم زي ممثلين الأفلام." },
      { en: "Instead, he practiced shadowing ten sentences every morning in a calm, steady voice.", ar: "بدل كده، بدأ يتدرّب على تكرار عشر جمل كل صباح بصوت هادي وثابت." },
      { en: "He also recorded himself answering common questions and listened back without judging himself harshly.", ar: "وكمان كان بيسجّل نفسه وهو بيجاوب أسئلة مشهورة ويسمع صوته من غير ما يقسو على نفسه." },
      { en: "Three weeks later, a foreign company invited him for an urgent video interview.", ar: "بعد تلات أسابيع، شركة أجنبية بعتتله دعوة لإنترفيو فيديو عاجل." },
      { en: "Before joining the call, he smiled, checked his microphone, and reminded himself to pause between ideas.", ar: "قبل ما يدخل المكالمة، ابتسم وجرّب المايك وفكّر نفسه إنه يقف ثانية بين الأفكار." },
      { en: "When the interviewer asked about a tough bug he had fixed, Youssef explained the story clearly step by step.", ar: "لما المحاور سأله عن مشكلة صعبة حلّها، يوسف حكى القصة بوضوح خطوة بخطوة." },
      { en: "There was one word he forgot, so he simply described it in easier words and kept going.", ar: "نسي كلمة واحدة، فبساطة شرحها بكلمات أسهل وكمّل كلامه." },
      { en: "Two days later, the email arrived: they were impressed by his clarity and wanted to move forward with an offer.", ar: "بعد يومين وصل الإيميل: انبهروا بوضوحه وعاوزين يكملوا معاه لعرض عمل." },
      { en: "Youssef realized that fluent communication is not about a fancy accent; it is about making the listener understand you effortlessly.", ar: "فهم يوسف إن الطلاقة مش معناها أكسنت استعراضية، معناها تخلي اللي بيسمعك يفهمك بسهولة." },
    ],
    vocab: [
      { word: "rejected", meaning: "مرفوض" },
      { word: "recruiter", meaning: "مسؤول توظيف" },
      { word: "steady", meaning: "ثابت / متزن" },
      { word: "harshly", meaning: "بقسوة" },
      { word: "clarity", meaning: "وضوح" },
      { word: "effortlessly", meaning: "بسهولة ودون مجهود" },
    ],
    quiz: [
      { q: "What habit helped Youssef improve in three weeks?", options: ["Memorizing 500 words in one night", "Daily shadowing and recording his answers", "Watching movies without sound"], answer: 1 },
      { q: "What did Youssef do when he forgot a word during the interview?", options: ["He stayed silent", "He ended the call", "He described it in simpler words and kept going"], answer: 2 },
      { q: "What is the main lesson of the story?", options: ["Clarity matters more than a fancy accent", "Only native speakers get hired", "Technical skills are useless"], answer: 0 },
    ],
  },
  {
    id: "complaint-to-trust",
    level: "B1",
    titleEn: "Turning a Complaint into Trust",
    titleAr: "مكالمة عميل صعبة اتحوّلت لثقة",
    tag: "خدمة العملاء",
    readTime: "3 دقايق",
    summaryAr: "إزاي مريم هدّت عميل غاضب بالإنجليزي الاحترافي والإنصات الحقيقي بدل الدفاع والتبرير.",
    sentences: [
      { en: "On Thursday afternoon, Mariam picked up the support line and heard an upset customer on the other end.", ar: "يوم الخميس بعد الظهر، ردّت مريم على خط الدعم وسمعت صوت عميل متضايق جدًا." },
      { en: "His urgent shipment had arrived damaged, and he needed a replacement before a client event on Saturday.", ar: "شحنته المستعجلة وصلت متضررة، وكان محتاج بديل قبل إيفنت مهم يوم السبت." },
      { en: "Rather than interrupting him, Mariam listened quietly until he finished explaining everything.", ar: "بدل ما تقاطعه، مريم سمعته بهدوء لحد ما خلّص شرح كل حاجة." },
      { en: "Then she responded calmly, \"I completely understand how frustrating this must be, and I am going to fix it for you today.\"", ar: "بعدين ردّت بهدوء: «أنا فاهمة تمامًا قد إيه الموقف مزعج، وهحلّه لحضرتك النهاردة»." },
      { en: "Her gentle tone instantly lowered the tension in the call.", ar: "نبرتها الهادية خفّضت التوتر في المكالمة فورًا." },
      { en: "She verified his order number, checked the local warehouse stock, and arranged an express replacement for Friday morning.", ar: "اتأكدت من رقم الطلب، وفحصت رصيد المخزن المحلي، ورتّبت شحنة بديلة سريعة صباح الجمعة." },
      { en: "Before ending the call, she promised to send him the tracking link within ten minutes.", ar: "قبل ما تقفل، وعدته تبعتله رابط التتبع خلال عشر دقايق." },
      { en: "True to her word, she followed up twice: once when the package left, and once after it arrived safely.", ar: "التزمت بوعدها، وتابعت معاه مرتين: مرة وقت خروج الشحنة ومرة بعد ما وصلت سليمة." },
      { en: "The next week, the same customer sent an email thanking Mariam for her professionalism and care.", ar: "الأسبوع اللي بعده، نفس العميل بعت إيميل يشكر مريم على احترافيتها واهتمامها." },
      { en: "Great customer service is rarely about avoiding every mistake; it is about how honestly you handle them.", ar: "خدمة العملاء الممتازة مش إنك عمرك ما تغلط، لكن إزاي تتعامل مع الغلط بأمانة واحترام." },
    ],
    vocab: [
      { word: "upset", meaning: "متضايق / منزعج" },
      { word: "replacement", meaning: "بديل" },
      { word: "frustrating", meaning: "مُحبط / مزعج" },
      { word: "tension", meaning: "توتر" },
      { word: "express", meaning: "سريع / عاجل" },
      { word: "professionalism", meaning: "احترافية" },
    ],
    quiz: [
      { q: "What did Mariam do first while the customer was speaking?", options: ["She interrupted to defend the company", "She listened quietly until he finished", "She put him on hold for an hour"], answer: 1 },
      { q: "How did she solve the issue?", options: ["She arranged an express replacement for Friday morning", "She asked him to wait until next month", "She ignored his email"], answer: 0 },
      { q: "What happened the following week?", options: ["He canceled his account", "He sent a thank-you email", "He filed a complaint"], answer: 1 },
    ],
  },
  {
    id: "launch-night",
    level: "B2",
    titleEn: "Launch Night",
    titleAr: "ليلة إطلاق المشروع تحت الضغط",
    tag: "IT وفريق عمل",
    readTime: "3 دقايق",
    summaryAr: "قبل إطلاق موقع جديد بساعة ظهر عطل مفاجئ، وهدوء الفريق وتوزيع المهام هم اللي أنقذوا الموقف.",
    sentences: [
      { en: "At nine o'clock at night, the engineering team was one hour away from launching their new learning platform.", ar: "الساعة تسعة بالليل، كان فريق الهندسة فاضلله ساعة واحدة على إطلاق منصة التعلّم الجديدة." },
      { en: "Suddenly, the staging tests turned red: the login page was crashing for mobile users.", ar: "فجأة، اختبارات التشغيل اتحولت للأحمر: صفحة تسجيل الدخول كانت بتقع على الموبايل." },
      { en: "For a brief moment, the chat channel went completely silent.", ar: "للحظة سريعة، شات الفريق سكت تمامًا." },
      { en: "Then Nada, the team lead, stepped in with calm precision.", ar: "بعدين ندى، قائدة الفريق، دخلت بدقة وهدوء." },
      { en: "\"Let's split the investigation,\" she suggested. \"Tarek, check the recent API logs; Hany, reproduce the crash on Safari.\"", ar: "اقترحت: «خلينا نقسّم التحقيق. يا طارق راجع لوجات الـ API، ويا هاني جرّب تكرّر العطل على سفاري»." },
      { en: "Within twelve minutes, Tarek spotted a missing environment variable inside the deployment configuration.", ar: "في خلال 12 دقيقة، لقط طارق متغير بيئة ناقص جوه إعدادات الرفع." },
      { en: "Rather than rushing a risky hotfix, they wrote a regression test, reviewed the change together, and redeployed cleanly.", ar: "بدل ما يستعجلوا بتعديل خطير، كتبوا اختبار حماية، وراجعوا التغيير سوا، ورفعوا النسخة بنضافة." },
      { en: "When the dashboard turned green again, a wave of relieved emojis filled the screen.", ar: "لما لوحة المتابعة رجعت خضرا تاني، الشاشة اتملت إيموجي ارتياح وفرحة." },
      { en: "Instead of pointing fingers, Nada ended the night by documenting what they had learned in a short postmortem.", ar: "بدل لوم أي حد، ندى ختمت الليلة بتوثيق الدروس المستفادة في ملخص قصير." },
      { en: "In high-pressure moments, clear English and steady teamwork turn potential disasters into stories of growth.", ar: "في لحظات الضغط العالي، الإنجليزي الواضح والشغل الجماعي الهادئ بيحوّلوا الأزمات المحتملة لقصص نجاح ونمو." },
    ],
    vocab: [
      { word: "launching", meaning: "إطلاق" },
      { word: "staging", meaning: "بيئة اختبار قبل الإطلاق" },
      { word: "investigation", meaning: "تحقيق / فحص سبب المشكلة" },
      { word: "hotfix", meaning: "إصلاح عاجل" },
      { word: "regression test", meaning: "اختبار يمنع رجوع العطل" },
      { word: "postmortem", meaning: "مراجعة فنية بعد الحادث" },
    ],
    quiz: [
      { q: "What broke an hour before launch?", options: ["The login page crashed on mobile", "The database was deleted", "The logo disappeared"], answer: 0 },
      { q: "What caused the crash?", options: ["Slow Wi-Fi", "A missing environment variable", "A bad font"], answer: 1 },
      { q: "How did Nada finish the night?", options: ["Blaming the junior developer", "Deleting the logs", "Documenting lessons learned in a short postmortem"], answer: 2 },
    ],
  },
  {
    id: "turning-point-cairo",
    level: "C1",
    titleEn: "A Turning Point in Cairo",
    titleAr: "القرار اللي غيّر المسار",
    tag: "تطوير الذات C1",
    readTime: "4 دقايق",
    summaryAr: "قصة ملهمة عن طالب من خارج العاصمة أثبت إن الاستمرارية اليومية الهادية ممكن تفتح أبواب الشغل الدولي من غير كورسات غالية.",
    sentences: [
      { en: "Growing up in a small town far from expensive language institutes, Rami assumed global opportunities were simply meant for other people.", ar: "لما كبر في مدينة صغيرة بعيدة عن معاهد اللغات الغالية، افترض رامي إن الفرص الدولية معمولة لناس تانية بس." },
      { en: "Although he graduated at the top of his class, his hesitation during English conversations consistently overshadowed his achievements.", ar: "رغم إنه اتخرّج من الأوائل، تردده في محادثات الإنجليزي كان دايمًا بيغطّي على إنجازاته." },
      { en: "Rather than waiting for ideal circumstances that might never arrive, he treated his daily routine like a long-term investment.", ar: "بدل ما يستنّى ظروف مثالية ممكن ما تيجيش أبدًا، اتعامل مع روتينه اليومي كأنه استثمار طويل المدى." },
      { en: "Every morning before breakfast, he read one short story aloud, comparing the subtle rhythm of British and American speakers.", ar: "كل يوم الصبح قبل الفطار، كان بيقرأ قصة قصيرة بصوت عالي ويقارن إيقاع النطق البريطاني والأمريكي." },
      { en: "Whenever he encountered an unfamiliar phrase, he paused to understand its context instead of memorizing isolated translations.", ar: "كل ما يقابل عبارة جديدة، كان بيقف يفهم سياقها بدل ما يحفظ ترجمة معزولة وخلاص." },
      { en: "Progress felt frustratingly slow during the first month, yet by week ten something remarkable shifted.", ar: "التقدّم كان بطيء ومُحبط في أول شهر، لكن على الأسبوع العاشر حاجة مميزة جدًا اتغيّرت." },
      { en: "He no longer translated every sentence in his head before answering; the words began arriving naturally in logical clusters.", ar: "مابقاش يترجم كل جملة في دماغه قبل ما يرد؛ الكلمات بدأت تيجي تلقائيًا في مجموعات منطقية." },
      { en: "Months later, when he landed a remote role collaborating with engineers across London and Toronto, he did not feel lucky—he felt prepared.", ar: "بعد شهور، لما حصل على شغل ريموت مع مهندسين في لندن وتورونتو، محسّش إنها ضربة حظ — حس إنه كان مستعد." },
      { en: "True confidence is rarely built overnight; it is earned quietly through dozens of honest repetitions that nobody else sees.", ar: "الثقة الحقيقية نادرًا بتتبني في يوم وليلة؛ بتتكسب بهدوء من عشرات التكرارات الصادقة اللي محدش غيرك بيشوفها." },
      { en: "And the most rewarding part for Rami was sharing the exact free resources that helped him succeed with the students coming after him.", ar: "وأجمل جزء لرامي كان إنه يشارك نفس المصادر المجانية اللي ساعدته ينجح مع الطلبة اللي جايين بعده." },
    ],
    vocab: [
      { word: "hesitation", meaning: "تردّد" },
      { word: "overshadowed", meaning: "غطّى على / طغى على" },
      { word: "circumstances", meaning: "ظروف" },
      { word: "subtle", meaning: "دقيق / خفي" },
      { word: "clusters", meaning: "مجموعات مترابطة" },
      { word: "rewarding", meaning: "مُجزٍ / مُرضٍ نفسيًا" },
    ],
    quiz: [
      { q: "What used to hold Rami back despite graduating top of his class?", options: ["Lack of technical talent", "Hesitation during English conversations", "Not having a laptop"], answer: 1 },
      { q: "What changed around week ten?", options: ["He stopped translating every sentence in his head", "He quit practicing altogether", "He moved away permanently"], answer: 0 },
      { q: "What did Rami do after landing his remote role?", options: ["Kept his resources secret", "Shared the free resources with younger students", "Stopped learning English"], answer: 1 },
    ],
  },
];

function pickVoice(lang: Accent): SpeechSynthesisVoice | undefined {
  if (!("speechSynthesis" in window)) return undefined;
  const voices = speechSynthesis.getVoices();
  const exact = voices.find(v => v.lang.replace("_", "-") === lang);
  if (exact) return exact;
  return voices.find(v => v.lang.replace("_", "-").toLowerCase().startsWith(lang.toLowerCase()));
}

function loadDoneStories(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem("ewb_stories_done") ?? "[]");
    return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function loadAccent(): Accent {
  try {
    const v = localStorage.getItem("ewb_story_accent");
    if (v === "en-GB" || v === "en-US") return v;
  } catch {}
  return "en-US";
}

export default function Stories() {
  const [accent, setAccentState] = useState<Accent>(loadAccent);
  const [speed, setSpeed] = useSpeechRate();
  const [selectedId, setSelectedId] = useState<string>(STORIES[0].id);
  const [showAr, setShowAr] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [doneIds, setDoneIds] = useState<string[]>(loadDoneStories);
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [quizChecked, setQuizChecked] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const playTokenRef = useRef(0);
  const sentenceRefs = useRef<(HTMLDivElement | null)[]>([]);

  const story = STORIES.find(s => s.id === selectedId) ?? STORIES[0];
  const accentLabel = accent === "en-GB" ? "بريطاني (UK)" : "أمريكي (US)";
  const accentCode = accent === "en-GB" ? "UK" : "US";
  const isDone = doneIds.includes(story.id);

  function stopPlayback() {
    playTokenRef.current += 1;
    clearRepeatTimer();
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    setPlaying(false);
    setActiveIdx(null);
  }

  useEffect(() => {
    return () => {
      playTokenRef.current += 1;
      clearRepeatTimer();
      if ("speechSynthesis" in window) speechSynthesis.cancel();
    };
  }, []);

  function setAccent(next: Accent) {
    stopPlayback();
    setAccentState(next);
    try { localStorage.setItem("ewb_story_accent", next); } catch {}
  }

  function selectStory(id: string) {
    stopPlayback();
    setSelectedId(id);
    setPicks({});
    setQuizChecked(false);
    sentenceRefs.current = [];
  }

  function playFrom(startIndex: number) {
    if (!("speechSynthesis" in window)) {
      setToastMsg("متصفحك لا يدعم القراءة الصوتية المدمجة. جرّب Chrome أو Edge أو Safari.");
      return;
    }
    stopPlayback();
    const token = playTokenRef.current;
    const rate = speedToSynthRate(speed);
    const voice = pickVoice(accent);
    setPlaying(true);

    const speakStep = (idx: number) => {
      if (token !== playTokenRef.current) return;
      if (idx >= story.sentences.length) {
        setPlaying(false);
        setActiveIdx(null);
        setToastMsg(`أحسنت! سمعت القصة كاملة باللكنة الـ ${accentCode} 🎧 — جرّب تجاوب الـ 3 أسئلة تحت!`);
        return;
      }
      setActiveIdx(idx);
      sentenceRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      const u = new SpeechSynthesisUtterance(story.sentences[idx].en);
      u.lang = accent;
      u.rate = rate;
      if (voice) u.voice = voice;
      u.onend = () => {
        if (token !== playTokenRef.current) return;
        window.setTimeout(() => speakStep(idx + 1), 280);
      };
      u.onerror = () => {
        if (token !== playTokenRef.current) return;
        setPlaying(false);
        setActiveIdx(null);
      };
      speechSynthesis.speak(u);
    };

    speakStep(startIndex);
  }

  function toggleDone(id: string) {
    const next = doneIds.includes(id) ? doneIds.filter(x => x !== id) : [...doneIds, id];
    setDoneIds(next);
    try { localStorage.setItem("ewb_stories_done", JSON.stringify(next)); } catch {}
    if (!doneIds.includes(id)) {
      setToastMsg("ممتاز! اتسجّلت القصة كمكتملة 🌟 جرّب تسمعها باللكنة التانية كمان!");
    }
  }

  function handleCheckQuiz() {
    setQuizChecked(true);
    const score = story.quiz.reduce((s, q, i) => s + (picks[i] === q.answer ? 1 : 0), 0);
    if (score === story.quiz.length && !doneIds.includes(story.id)) {
      const next = [...doneIds, story.id];
      setDoneIds(next);
      try { localStorage.setItem("ewb_stories_done", JSON.stringify(next)); } catch {}
      setToastMsg(`ممتاز جدًا! جاوبت ${score} من ${story.quiz.length} صح واتسجّلت القصة كمكتملة 🎉`);
    }
  }

  const quizScore = story.quiz.reduce((s, q, i) => s + (picks[i] === q.answer ? 1 : 0), 0);

  return (
    <main>
      <div className="page-intro">
        <h2>مكتبة القصص المسموعة (UK vs US)</h2>
        <p>
          اختار قصة، حدّد اللكنة <strong>الأمريكية (US)</strong> أو <strong>البريطانية (UK)</strong>، واسمعها جملة بجملة مع التظليل المباشر — تقدر تخفي الترجمة عشان تتدرّب على السمع، وبعدين تقرّب المعنى وتجاوب 3 أسئلة فهم!
        </p>
        <p className="progress-line">القصص المكتملة: {doneIds.length} من {STORIES.length}</p>
        <progress value={doneIds.length} max={STORIES.length} />
      </div>

      <div className="story-picker" role="tablist" aria-label="اختيار القصة">
        {STORIES.map(s => {
          const active = s.id === story.id;
          const completed = doneIds.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`story-pick-card ${active ? "active" : ""}`}
              onClick={() => selectStory(s.id)}
            >
              <div className="story-pick-top">
                <span className="pill subtle" dir="ltr">{s.level}</span>
                <span>{completed ? "✅ مكتملة" : s.readTime}</span>
              </div>
              <strong>{s.titleAr}</strong>
              <small dir="ltr">{s.titleEn}</small>
            </button>
          );
        })}
      </div>

      <section className="box story-player-bar" aria-label="أدوات تشغيل القصة">
        <div className="int-ctrl-group">
          <span>اللكنة:</span>
          <button
            type="button"
            className={`pill-btn uk ${accent === "en-GB" ? "active" : ""}`}
            onClick={() => setAccent("en-GB")}
            aria-pressed={accent === "en-GB"}
          >
            🇬🇧 بريطاني (UK)
          </button>
          <button
            type="button"
            className={`pill-btn us ${accent === "en-US" ? "active" : ""}`}
            onClick={() => setAccent("en-US")}
            aria-pressed={accent === "en-US"}
          >
            🇺🇸 أمريكي (US)
          </button>
        </div>

        <SpeedToggle speed={speed} onChange={s => { stopPlayback(); setSpeed(s); }} />

        <div className="story-main-actions">
          {!playing ? (
            <button type="button" className="primary story-play-btn" onClick={() => playFrom(0)}>
              ▶ اسمع القصة ({accentCode})
            </button>
          ) : (
            <button type="button" className="btn-ghost story-stop-btn" onClick={stopPlayback}>
              ⏹ إيقاف الصوت
            </button>
          )}
          <button type="button" className="btn-ghost" onClick={() => setShowAr(v => !v)}>
            {showAr ? "🙈 إخفاء الترجمة" : "👁 إظهار الترجمة"}
          </button>
        </div>
      </section>

      <article className="box story-reader">
        <div className="lesson-topbar">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", alignItems: "center" }}>
            <span className="pill" dir="ltr">{story.level}</span>
            <span className="pill subtle">{story.tag}</span>
            <span className="pill subtle">الصوت: {accentLabel}</span>
          </div>
          <button
            type="button"
            className={`btn-ghost ${isDone ? "checked" : ""}`}
            onClick={() => toggleDone(story.id)}
          >
            {isDone ? "✅ مكتملة" : "علّم إنك خلّصتها"}
          </button>
        </div>

        <h3 className="story-title-en" dir="ltr">{story.titleEn}</h3>
        <p className="story-title-ar">{story.titleAr} — <span>{story.summaryAr}</span></p>

        <div className="story-lines">
          {story.sentences.map((s, idx) => {
            const isActive = activeIdx === idx;
            return (
              <div
                key={idx}
                ref={el => { sentenceRefs.current[idx] = el; }}
                className={`story-line ${isActive ? "is-playing" : ""}`}
              >
                <div className="story-line-en" dir="ltr">
                  <span className="story-line-num">{idx + 1}</span>
                  <p>{s.en}</p>
                </div>
                {showAr && <p className="story-line-ar">{s.ar}</p>}
                <div className="story-line-actions" dir="ltr">
                  <button
                    type="button"
                    className={`mini-audio ${accent === "en-GB" ? "uk" : "us"}`}
                    onClick={() => { stopPlayback(); speakOnce(s.en, accent, speed); }}
                  >
                    {accentCode} ▶
                  </button>
                  <button
                    type="button"
                    className="mini-audio"
                    onClick={() => { stopPlayback(); speakTwice(s.en, accent, speed); }}
                  >
                    {accentCode} ×2
                  </button>
                  <button
                    type="button"
                    className="mini-audio"
                    title="كمّل القصة من هنا"
                    onClick={() => playFrom(idx)}
                  >
                    كمّل من هنا
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="story-honest">
          * القراءة الصوتية تتم محليًا بصوت المتصفح المدمج (مجاني 100% ويعمل أوفلاين بدون API مدفوع) — نقاء اللكنة البريطانية/الأمريكية بيعتمد على الأصوات المثبّتة على جهازك.
        </p>
      </article>

      <section className="box story-vocab">
        <h3>كلمات مفتاحية من القصة</h3>
        <div className="story-vocab-grid">
          {story.vocab.map(v => (
            <div key={v.word} className="story-vocab-chip">
              <strong dir="ltr">{v.word}</strong>
              <span>{v.meaning}</span>
              <div className="inline-audio" dir="ltr">
                <button type="button" className="mini-audio uk" onClick={() => { stopPlayback(); speakOnce(v.word, "en-GB", speed); }}>UK</button>
                <button type="button" className="mini-audio us" onClick={() => { stopPlayback(); speakOnce(v.word, "en-US", speed); }}>US</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="box story-quiz">
        <h3>اختبر فهمك (3 أسئلة سريعة)</h3>
        {story.quiz.map((item, qi) => (
          <fieldset key={item.q} dir="ltr">
            <legend>{qi + 1}. {item.q}</legend>
            <div className="story-opts">
              {item.options.map((opt, oi) => {
                const picked = picks[qi] === oi;
                const cls = quizChecked
                  ? oi === item.answer
                    ? "right"
                    : picked
                      ? "wrong"
                      : ""
                  : picked
                    ? "active-pick"
                    : "";
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    onClick={() => {
                      setQuizChecked(false);
                      setPicks(prev => ({ ...prev, [qi]: oi }));
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}

        <div className="story-quiz-actions">
          <button
            type="button"
            className="primary"
            style={{ width: "auto", margin: 0 }}
            disabled={Object.keys(picks).length < story.quiz.length}
            onClick={handleCheckQuiz}
          >
            صحّح إجاباتي
          </button>
          {quizChecked && (
            <span className={`pill ${quizScore === story.quiz.length ? "ok-pill" : "warn-pill"}`}>
              نتيجتك: {quizScore} من {story.quiz.length}
            </span>
          )}
        </div>
      </section>

      {toastMsg && <Toast onClose={() => setToastMsg(null)}><p>{toastMsg}</p></Toast>}
    </main>
  );
}
