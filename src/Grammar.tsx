import { useEffect, useState } from "react";
import Toast from "./Toast";
import { SpeedToggle, speakOnce, speakTwice, useSpeechRate } from "./speechRate";

export type Lesson = {
  id: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  title: string;
  titleAr: string;
  formula: string;
  intro: string;
  formation: { pos: string; neg: string; q: string };
  whenToUse: string[];
  examples: { en: string; ar: string }[];
  mistakes: { wrong: string; right: string; why: string }[];
  youtube?: { title: string; channel: string; url: string };
  searchQuery?: string;
  quiz: string;
};

export const GRAMMAR_LESSONS: Lesson[] = [
  {
    id: "present-simple",
    level: "A1",
    title: "Present Simple",
    titleAr: "المضارع البسيط (العادات والروتين والشغل الثابت)",
    formula: "I/You/We/They + V1   |   He/She/It + V1(-s/-es)",
    intro:
      "المضارع البسيط مش معناه حاجة بتحصل دلوقتي قدام عينك — ده للروتين اليومي، العادات، الحقائق الثابتة، ووصف شغلك المعتاد. القاعدة الأهم فيه: مع (he / she / it) الفعل بياخد حرف s في الجملة المثبتة فقط، ولما يظهر does في النفي أو السؤال بنشيل الـ s من الفعل.",
    formation: {
      pos: "I work in sales. / She works in IT.",
      neg: "I don't work late. / He doesn't work here.",
      q: "Do you speak English? / Does she send reports?",
    },
    whenToUse: [
      "للروتين والعادات: كلمات زي (always, usually, every day, often).",
      "لوصف وظيفتك ومهامك الدائمة في الإنترفيو.",
      "للحقائق الثابتة ومواعيد العمل الرسمية.",
    ],
    examples: [
      { en: "I help customers every day.", ar: "أنا بساعد العملاء كل يوم." },
      { en: "My manager checks the report every Monday.", ar: "مديري بيراجع التقرير كل يوم إثنين." },
      { en: "She doesn't work on Fridays.", ar: "هي مش بتشتغل أيام الجمعة." },
    ],
    mistakes: [
      { wrong: "He doesn't works here.", right: "He doesn't work here.", why: "بعد doesn't الفعل لازم يرجع للمصدر بدون s." },
      { wrong: "I am work in Cairo.", right: "I work in Cairo.", why: "ما تحطش am قبل فعل أساسي في المضارع البسيط." },
    ],
    youtube: {
      title: "شرح قاعدة المضارع البسيط من الأفلام (Present Simple)",
      channel: "ZAmericanEnglish — إبراهيم عادل",
      url: "https://www.youtube.com/watch?v=E2xhJmIuL2s",
    },
    quiz: "He ___ in IT.|works|work|working;They ___ in Cairo.|live|lives|living;She ___ like coffee.|doesn't|don't|isn't;___ you speak English?|Do|Does|Are;___ he work here?|Does|Do|Is;We ___ a meeting every Monday.|have|has|having;The server ___ at night.|restarts|restart|restarting;I ___ know.|don't|doesn't|am not;My manager ___ emails daily.|sends|send|sending;He doesn't ___ here.|work|works|working;Our support team ___ tickets from 9 AM to 5 PM.|handles|handle|handling;How often ___ your team hold sprint reviews?|does|do|is;Water ___ at 100 degrees Celsius.|boils|boil|boiling;Sarah rarely ___ late for client calls.|arrives|arrive|arriving;They ___ not accept cash payments here.|do|does|are",
  },
  {
    id: "present-continuous",
    level: "A1",
    title: "Present Continuous",
    titleAr: "المضارع المستمر (اللي بيحصل دلوقتي)",
    formula: "Subject + am / is / are + Verb-ing",
    intro:
      "لما تحب تتكلم عن حاجة شغالة في اللحظة اللي بتتكلم فيها دلوقتي، أو مشروع مؤقت شغال عليه الأسبوع ده، استخدم المضارع المستمر. فكر فيه كأنه لايف فيديو شغال حاليًا لسه ما خلصش، ومستحيل تحذف am / is / are.",
    formation: {
      pos: "I am learning. / She is calling a client. / We are testing.",
      neg: "I am not working now. / He isn't attending.",
      q: "Are you listening? / Is the system running?",
    },
    whenToUse: [
      "لأحداث لحظة الكلام: (now, right now, at the moment).",
      "لأوضاع مؤقتة: (currently, this week, these days).",
    ],
    examples: [
      { en: "I am working on a new project this week.", ar: "أنا شغال على مشروع جديد الأسبوع ده." },
      { en: "She is replying to the client right now.", ar: "هي بترد على العميل حالًا." },
    ],
    mistakes: [
      { wrong: "She calling the customer now.", right: "She is calling the customer now.", why: "لازم فعل الكون (am/is/are) قبل Verb-ing." },
      { wrong: "I am knowing the answer.", right: "I know the answer.", why: "أفعال الحالة والشعور (know, like, need, want) ما بتاخدش ing عادةً." },
    ],
    youtube: {
      title: "شرح زمن المضارع المستمر (Present Continuous)",
      channel: "ZAmericanEnglish — إبراهيم عادل",
      url: "https://www.youtube.com/watch?v=ssp4xahm824",
    },
    quiz: "I ___ an email right now.|am writing|write|writes;Look! The server ___ again.|is restarting|restarts|restart;They ___ from home this week.|are working|work|working;___ she speaking with the client?|Is|Does|Do;We ___ studying French now.|aren't|don't|doesn't;I ___ your help right now.|need|am needing|needs;He is ___ a meeting.|joining|join|joins;___ you watching the video?|Are|Do|Is;My colleague ___ the bug at the moment.|is fixing|fix|fixed;She isn't ___ today.|coming|come|comes;Please be quiet — the candidates ___ a live test right now.|are taking|take|takes;These days, I ___ how to automate reports in Python.|am learning|learn|learns;Why ___ you standing outside the meeting room?|are|do|is;This feature ___ properly right now.|seems to work|is seeming to work|work;Our developer ___ the database schema this afternoon.|is migrating|migrates|migrate",
  },
  {
    id: "auxiliary-verbs",
    level: "A1",
    title: "Auxiliary Verbs (be / do / have)",
    titleAr: "الأفعال المساعدة (be / do / have)",
    formula: "Questions & Negatives depend on the right helper: am/is/are | do/does/did | have/has",
    intro:
      "أكتر حاجة بتلخبط المتعلم العربي في الإنترفيو هي تكوين السؤال والنفي. السر كله في الفعل المساعد: لو في صفة أو اسم أو ing استخدم (be). لو في فعل عادي في المضارع أو الماضي استخدم (do / does / did). ولو في تصريف تالت استخدم (have / has).",
    formation: {
      pos: "I am ready. / I do my job. / I have finished.",
      neg: "I am not ready. / I don't agree. / I haven't finished.",
      q: "Are you ready? / Do you agree? / Have you finished?",
    },
    whenToUse: [
      "be: مع الصفات والوظائف والأسماء والمستمر والمبني للمجهول.",
      "do / does / did: في النفي والسؤال مع الأفعال العادية في البسيط.",
      "have / has: في الأزمنة التامة مع التصريف التالت.",
    ],
    examples: [
      { en: "Are you available for an interview tomorrow?", ar: "هل أنت متاح لمقابلة بكرة؟" },
      { en: "Do you have experience with Excel?", ar: "هل عندك خبرة في إكسل؟" },
      { en: "Have you sent the updated resume?", ar: "هل بعتّ الـ CV المحدّث؟" },
    ],
    mistakes: [
      { wrong: "Do you ready?", right: "Are you ready?", why: "ready صفة مش فعل، فتحتاج Are مش Do." },
      { wrong: "Are you speak English?", right: "Do you speak English?", why: "speak فعل عادي في المضارع البسيط فيحتاج Do." },
    ],
    youtube: {
      title: "الأفعال المساعدة في اللغة الإنجليزية (Auxiliary Verbs)",
      channel: "ZAmericanEnglish — إبراهيم عادل",
      url: "https://www.youtube.com/watch?v=EA77V_aLwM0",
    },
    quiz: "___ you ready for the call?|Are|Do|Have;___ she work in marketing?|Does|Is|Has;I ___ agree with that point.|don't|am not|haven't;___ you ever used Linux?|Have|Do|Are;They ___ happy with the result.|are|do|have;___ he call the client yesterday?|Did|Was|Has;We ___ finished the report yet.|haven't|don't|aren't;___ you like working in a team?|Do|Are|Have;The manager ___ not at the office.|is|does|has;___ she finished her shift?|Has|Does|Is;___ he ever led a remote project before?|Has|Does|Is;We ___ waiting for the client's final signature.|are|do|have;Why ___ you miss the stand-up yesterday?|did|were|have;She ___ not seen the updated contract yet.|has|does|is;___ your laptop support two external monitors?|Does|Is|Has",
  },
  {
    id: "articles",
    level: "A1",
    title: "Articles (a / an / the / zero article)",
    titleAr: "أدوات التعريف والتنكير (a / an / the)",
    formula: "a + consonant sound | an + vowel sound | the + specific/known noun | Ø + general plural/uncountable",
    intro:
      "العربي فيه (الـ) بس ومفيهوش أدوات تنكير! في الإنجليزي أي اسم مفرد معدود لازم ياخد أداة: a قبل صوت ساكن (a job, a user — لاحظ نطق user كأنه يـ)، وan قبل صوت متحرك (an email, an hour — لاحظ h صامتة!). وthe لما تتكلم عن حاجة محددة إنت واللي بتكلمه عارفينها.",
    formation: {
      pos: "I got an interview! / The interview is tomorrow. / Engineers love clean code.",
      neg: "He isn't a manager yet. / We don't add 'the' before general ideas (life, work).",
      q: "Did you send the updated CV to an HR recruiter?",
    },
    whenToUse: [
      "a / an: أول مرة تذكر اسم مفرد معدود، ومع الوظائف (She is a doctor / He is an engineer).",
      "the: تاني مرة تذكر الشيء، أو شيء واحد معروف (the internet, the manager, the client we called).",
      "بدون أداة (zero article): لما تتكلم عن جمع أو غير معدود بشكل عام (Coffee helps me focus / Customers expect fast replies).",
    ],
    examples: [
      { en: "She works as an engineer in a software company.", ar: "هي بتشتغل مهندسة في شركة برمجيات." },
      { en: "Please check the attachment I sent you.", ar: "من فضلك راجع المرفق اللي بعتّه لك. (محدد = the)" },
      { en: "Communication is essential for success.", ar: "التواصل أساسي للنجاح. (معنى عام = بدون أداة)" },
    ],
    mistakes: [
      { wrong: "I am software engineer.", right: "I am a software engineer.", why: "الوظيفة المفردة لازم يسبقها a أو an." },
      { wrong: "It takes a hour to deploy.", right: "It takes an hour to deploy.", why: "القرار بالصوت مش الحرف؛ h في hour صامتة فنبدأ بصوت متحرك." },
    ],
    searchQuery: "شرح a an the ادوات التعريف والتنكير بالعربي",
    quiz: "She is ___ experienced developer.|an|a|the;I sent you ___ email five minutes ago.|an|a|—;___ meeting we booked is at 3 PM.|The|A|An;He works as ___ sales manager.|a|an|—;It takes ___ hour to reach the office.|an|a|the;___ internet is down right now.|The|A|An;I like ___ coffee in the morning (general).|—|a|an;She works at ___ university in Cairo.|a|an|—;We need to hire ___ honest candidate.|an|a|—;___ customers always value fast support.|—|A|An;He gave ___ very clear explanation during the demo.|a|an|—;___ Nile is the longest river in Egypt.|The|A|An;Could you share ___ PDF you mentioned earlier?|the|a|an;I usually eat ___ breakfast before checking emails.|—|a|the;That was ___ unforgettable presentation by the intern.|an|a|the",
  },
  {
    id: "past-simple",
    level: "A2",
    title: "Past Simple",
    titleAr: "الماضي البسيط (حدث خلص في وقت معروف)",
    formula: "Positive: V2 (-ed or irregular)   |   Neg/Q: did / didn't + V1",
    intro:
      "لما تحكي عن خبرتك السابقة أو موقف حصل في شغل قديم في وقت انتهى خلاص (yesterday, last week, in 2024)، ده وقت الماضي البسيط. الأفعال العادية بتاخد ed، والشاذة بتتحفظ، وفي النفي والسؤال بنجيب did ونرجّع الفعل لأصله!",
    formation: {
      pos: "I fixed the bug yesterday. / She sent the email.",
      neg: "I didn't go. / We didn't miss the deadline.",
      q: "Did you call the client? / Where did you graduate?",
    },
    whenToUse: [
      "مع كلمات الوقت المنتهي: yesterday, last month, ago, in 2023.",
      "لسرد قصة أو موقف في سؤال الإنترفيو: Tell me about a challenge you solved.",
    ],
    examples: [
      { en: "I resolved thirty customer tickets yesterday.", ar: "حليت تلاتين تذكرة عملاء إمبارح." },
      { en: "We launched the campaign last month.", ar: "أطلقنا الحملة الشهر اللي فات." },
    ],
    mistakes: [
      { wrong: "I didn't went to the meeting.", right: "I didn't go to the meeting.", why: "بعد didn't الفعل يرجع للمصدر الأصلي." },
      { wrong: "Did she sent the quote?", right: "Did she send the quote?", why: "بعد Did نستخدم send مش sent." },
    ],
    youtube: {
      title: "شرح زمن الماضي البسيط (Past Simple Tense)",
      channel: "دروس أونلاين — أحمد أبو زيد",
      url: "https://www.youtube.com/watch?v=5TjpEcrNbCc",
    },
    quiz: "I ___ the bug yesterday.|fixed|fix|fixing;She ___ the email last night.|sent|send|sends;We ___ to Alex last year.|went|go|gone;Did you ___ him?|call|called|calls;He didn't ___.|come|came|comes;They ___ the app last week.|launched|launch|launching;I ___ busy yesterday.|was|were|am;You ___ late yesterday.|were|was|be;___ she finish?|Did|Does|Was;The client ___ a refund yesterday.|requested|request|requesting;Where ___ you work before joining this company?|did|were|do;The team ___ three critical bugs during QA.|found|find|finds;He ___ satisfied with the first draft.|wasn't|didn't|weren't;We ___ our monthly sales target two days early.|hit|hitted|hitting;Why didn't they ___ to our proposal?|respond|responded|responds",
  },
  {
    id: "future-forms",
    level: "A2",
    title: "Future: will vs going to",
    titleAr: "المستقبل والفرق بين will و going to",
    formula: "will + V1 (قرار فوري / وعد)   |   am/is/are + going to + V1 (خطة مسبقة)",
    intro:
      "في الإنترفيو والشغل بنتكلم عن خططنا ووعودنا كتير. لو القرار خدته في نفس اللحظة أو بتوعد عميل بحاجة استخدم will. لو الخطة والنية متحضّرة من قبل ما تتكلم استخدم going to.",
    formation: {
      pos: "I will send it now. / I am going to learn SQL this month.",
      neg: "I won't forget. / We aren't going to cancel.",
      q: "Will you join the call? / Are you going to apply?",
    },
    whenToUse: [
      "will: القرار السريع، الوعد للعميل، العرض، التوقع العام.",
      "going to: الخطة المقررة مسبقًا أو وجود دليل واضح.",
    ],
    examples: [
      { en: "I will call you back in ten minutes.", ar: "هكلمك تاني كمان عشر دقايق. (وعد فوري)" },
      { en: "I am going to improve my accent this quarter.", ar: "أنا ناوي ومخطط أحسّن لهجتي الربع ده. (خطة)" },
    ],
    mistakes: [
      { wrong: "I will to send the file.", right: "I will send the file.", why: "ما فيش to بعد will — مصدر مباشرة." },
      { wrong: "I going to start tomorrow.", right: "I am going to start tomorrow.", why: "لازم am/is/are قبل going to." },
    ],
    youtube: {
      title: "المستقبل البسيط والفرق بين will و going to",
      channel: "ZAmericanEnglish — إبراهيم عادل",
      url: "https://www.youtube.com/watch?v=PRp7qezu02A",
    },
    quiz: "I ___ send you the quote right now.|will|am going|going;She ___ study programming next month (planned).|is going to|will to|goes to;We ___ forget your support.|won't|don't|aren't;___ you help me with this ticket?|Will|Do|Are;They ___ to launch next week.|are going|will|going;I promise I ___ be on time.|will|am|go;He ___ take the exam soon.|is going to|will to|are going;The phone is ringing! I ___ answer it.|will|am going to|going to;Are you ___ apply for that role?|going to|will|go;She will ___ the report tomorrow.|finish|finishes|to finish;Look at those dark clouds — it ___ rain soon.|is going to|will be|go to;Don't worry, I ___ double-check the numbers for you.|will|am going|going;We ___ hire two more designers next quarter (already decided).|are going to|will be|go to;___ you be available for a quick call at 4 PM?|Will|Do|Are;I'm sure your interview ___ go really well.|will|is going|going",
  },
  {
    id: "prepositions-time-place",
    level: "A2",
    title: "Prepositions (in / on / at & Workplace)",
    titleAr: "حروف الجر للوقت والمكان والشغل (in / on / at)",
    formula: "AT (exact time / point)   |   ON (days / dates / surfaces)   |   IN (months / years / enclosed spaces)",
    intro:
      "فكر فيها كهرم من الكبير للصغير: in للفترات والأماكن الكبيرة (شهور، سنين، دول، مدن). on للأيام والتواريخ والسطوح والمنصات (on Monday, on LinkedIn, on the phone). at للساعات الدقيقة والنقاط المحددة (at 9 AM, at the office, at noon).",
    formation: {
      pos: "The meeting is at 10 AM on Monday in Cairo.",
      neg: "I'm not available on Fridays.",
      q: "Are you working at the office or in another city?",
    },
    whenToUse: [
      "in: الشهور، السنين، الفصول، المدن، الدول (in May, in 2026, in the morning, in Egypt).",
      "on: الأيام، التواريخ، وسائل التواصل والعمل (on Tuesday, on June 5th, on Zoom, on time).",
      "at: الساعة الدقيقة، الوجبات، النقاط المحددة (at 3:30 PM, at night, at work, at the moment).",
    ],
    examples: [
      { en: "Our interview is scheduled at 2 PM on Thursday.", ar: "المقابلة محددة الساعة 2 الظهر يوم الخميس." },
      { en: "I updated my profile on LinkedIn in March.", ar: "حدّثت حسابي على لينكدإن في شهر مارس." },
      { en: "Please send the report on time.", ar: "من فضلك ابعت التقرير في الموعد المحدد." },
    ],
    mistakes: [
      { wrong: "The call is in Monday at the morning.", right: "The call is on Monday in the morning.", why: "الأيام تاخد on، وفترات اليوم (morning/afternoon) تاخد in (ما عدا at night)." },
      { wrong: "I will arrive in 5 o'clock.", right: "I will arrive at 5 o'clock.", why: "الساعات المحددة دايمًا بتاخد at." },
    ],
    searchQuery: "شرح حروف الجر in on at بالعربي",
    quiz: "The interview is ___ 10 AM.|at|on|in;We launch the campaign ___ Monday.|on|at|in;She joined the company ___ 2024.|in|on|at;Let's meet ___ Zoom tomorrow.|on|in|at;I usually study English ___ night.|at|in|on;He lives ___ Alexandria.|in|on|at;My birthday is ___ July 12th.|on|in|at;Are you free ___ the morning?|in|on|at;Please call me ___ your earliest convenience.|at|on|in;The file is saved ___ the desktop.|on|in|at;The quarterly report is due ___ Friday.|on|at|in;She prefers working ___ silence when coding.|in|at|on;Our office is located ___ the third floor.|on|at|in;He usually takes a short break ___ noon.|at|on|in;We haven't met face to face ___ 2023.|since|in|on",
  },
  {
    id: "comparatives-superlatives",
    level: "A2",
    title: "Comparatives & Superlatives",
    titleAr: "المقارنة والتفضيل (أفضل من / الأفضل)",
    formula: "Short: -er than / the -est   |   Long: more ... than / the most ...   |   good → better → the best",
    intro:
      "في المبيعات والتقارير والمقابلات بتقارن بين خطط أو أداء أو حلول باستمرار: الصفة القصيرة (مقطع واحد زي fast) تاخد er في المقارنة وthe ... est في التفضيل. الصفة الطويلة (زي professional أو expensive) تاخد more ... than وthe most. واحفظ الشواذ: good ← better ← the best، وbad ← worse ← the worst.",
    formation: {
      pos: "This plan is cheaper than the old one. / It is the most reliable option.",
      neg: "This laptop isn't as fast as the new one.",
      q: "Which tool is better for our team?",
    },
    whenToUse: [
      "المقارنة بين اتنين: -er / more + than (أو للمساواة: as + صفة + as).",
      "التفضيل بين أكتر من اتنين: the -est / the most.",
      "ممنوع تجمع more مع -er في نفس الصفة (غلط: more faster).",
    ],
    examples: [
      { en: "Our new support flow is much faster than before.", ar: "نظام الدعم الجديد أسرع بكتير من قبل كده." },
      { en: "This is the most efficient solution for small teams.", ar: "ده أكتر حل فعّال للفرق الصغيرة." },
      { en: "Remote work is as productive as working in the office.", ar: "الشغل عن بُعد مثمر زي الشغل في المكتب تمامًا." },
    ],
    mistakes: [
      { wrong: "This server is more faster than the old one.", right: "This server is faster than the old one.", why: "ما ينفعش نجمع more مع er لنفس الصفة." },
      { wrong: "He is the most best developer here.", right: "He is the best developer here.", why: "التفضيل من good هو the best فقط بدون most." },
    ],
    searchQuery: "شرح comparatives and superlatives بالعربي",
    quiz: "This phone is ___ than that one.|cheaper|more cheap|cheapest;It is the ___ laptop in the store.|fastest|faster|most fast;Customer satisfaction is ___ than last month.|better|gooder|best;This approach is ___ effective for large teams.|more|most|mucher;Today is the ___ day of the project.|busiest|busier|most busy;The new version isn't ___ slow as the old one.|as|than|so much;My commute is ___ than yours.|longer|more long|longest;That was the ___ outage we ever had.|worst|worse|baddest;She explained it ___ clearly than anyone else.|more|most|much;Which candidate is the ___ qualified?|most|more|much;This update is much ___ stable than the previous one.|more|most|much;Of all three candidates, Omar was the ___ prepared.|best|better|most well;Our response time is getting ___ and faster.|faster|fast|fastest;Remote work is ___ flexible for parents than office work.|more|most|very;The ticket queue isn't as ___ today as yesterday.|long|longer|longest",
  },
  {
    id: "quantifiers",
    level: "A2",
    title: "Countable, Uncountable & Quantifiers",
    titleAr: "المعدود وغير المعدود ومحدّدات الكمية",
    formula: "Countable (many / a few / fewer)   |   Uncountable (much / a little / less)   |   Both (some / any / a lot of)",
    intro:
      "ليه بنقول many emails لكن much information؟ لأن الأسماء في الإنجليزي نوعين: معدود له مفرد وجمع (emails, bugs, clients)، وغير معدود يتعامل دايمًا كمفرد (information, advice, feedback, money, time, equipment). اختيار الكمية الصح بيخلّي كلامك طبيعي جدًا!",
    formation: {
      pos: "We have a few tasks left. / There is a little time remaining.",
      neg: "I don't have much experience yet. / We didn't get many replies.",
      q: "How many clients called today? / How much budget do we have?",
    },
    whenToUse: [
      "many / a few / fewer: مع الجمع المعدود فقط (clients, bugs, meetings).",
      "much / a little / less: مع غير المعدود فقط (time, work, feedback, money).",
      "some في الإثبات والطلب المؤدب، وany في النفي والسؤال، وa lot of / plenty of للاثنين.",
    ],
    examples: [
      { en: "We received a lot of positive feedback from users.", ar: "وصلنا كم كبير من الآراء الإيجابية من المستخدمين." },
      { en: "Do you have any questions about the role?", ar: "هل عندك أي أسئلة عن الوظيفة؟" },
      { en: "There are only a few spots left in the workshop.", ar: "باقي أماكن قليلة فقط في الورشة." },
    ],
    mistakes: [
      { wrong: "How much tickets are open?", right: "How many tickets are open?", why: "tickets اسم معدود جمع فياخد How many." },
      { wrong: "I need some advices.", right: "I need some advice.", why: "advice غير معدود ومفيش منه جمع بـ s." },
    ],
    searchQuery: "شرح countable uncountable quantifiers بالعربي",
    quiz: "How ___ candidates applied for the job?|many|much|a little;We don't have ___ time before the deadline.|much|many|a few;Do you have ___ questions for us?|any|a few of|much;She gave me ___ very helpful advice.|some|an|many;There are ___ bugs left to fix today.|a few|a little|much;He has ___ experience in digital marketing.|a little|a few|many;We need to spend ___ money on ads this month.|less|fewer|many;How ___ water should I drink daily?|much|many|few;There were ___ people at the conference.|a lot of|much|a little;I have ___ emails to answer before noon.|many|much|little;We only have ___ seats left for the workshop.|a few|a little|much;There is very ___ information in this bug report.|little|few|many;Could I have ___ water before we begin?|some|a few|many;She made ___ mistakes on her first test, so she passed easily.|few|little|much;___ applicant must upload a valid CV.|Every|All|Many",
  },
  {
    id: "present-perfect",
    level: "B1",
    title: "Present Perfect vs Past Simple",
    titleAr: "المضارع التام ومقارنته بالماضي البسيط",
    formula: "have / has + V3 (Past Participle)",
    intro:
      "ده من أهم الأزمنة في الإنترفيو! لما تتكلم عن خبرتك لحد النهارده أو إنجاز أثره لسه موجود من غير ما تحدد وقت منتهي، استخدم المضارع التام (have/has + V3). أما لو ذكرت وقت محدد خلص (yesterday / last year) ارجع للماضي البسيط فورًا.",
    formation: {
      pos: "I have finished the task. / She has worked here since 2024.",
      neg: "They have not replied yet. / He hasn't sent it.",
      q: "Have you ever used Linux? / Has the team fixed it?",
    },
    whenToUse: [
      "for + مدة زمنية (for 3 years)  |  since + نقطة بداية (since May).",
      "مع: ever, never, just, already, yet.",
    ],
    examples: [
      { en: "I have worked in customer service for two years.", ar: "اشتغلت في خدمة العملاء بقالي سنتين (ولسه مكمل/أثره موجود)." },
      { en: "I finished the course last week.", ar: "خلصت الكورس الأسبوع اللي فات. (وقت محدد خلص = ماضي بسيط)" },
    ],
    mistakes: [
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", why: "وجود yesterday بيمنع المضارع التام." },
      { wrong: "I live here since 2022.", right: "I have lived here since 2022.", why: "مع since للماضي المستمر للحاضر نستخدم المضارع التام." },
    ],
    youtube: {
      title: "الفرق المنطقي بين المضارع التام والماضي البسيط",
      channel: "ZAmericanEnglish — إبراهيم عادل",
      url: "https://www.youtube.com/watch?v=RV1nAfoKM8s",
    },
    quiz: "I have ___ the report.|finished|finish|finishing;She ___ worked here since 2024.|has|have|is;We have ___ the email.|sent|send|sending;I have lived here ___ three years.|for|since|from;He has worked here ___ May.|since|for|during;___ you ever deployed an app to the cloud?|Have|Has|Did;They ___ not replied yet.|have|has|are;She has ___ to Dubai twice.|been|be|being;I ___ him yesterday.|saw|have seen|seen;The team has ___ the issue.|fixed|fix|fixes;They have ___ launched the mobile app in three countries.|already|yesterday|ago;I ___ never worked in a multinational team before.|have|did|was;We ___ our pricing last quarter.|updated|have updated|updates;Have you finished the code review ___?|yet|since|for;How long ___ she managed the customer support team?|has|did|is",
  },
  {
    id: "modal-verbs",
    level: "B1",
    title: "Modal Verbs in the Workplace",
    titleAr: "الأفعال الناقصة للذوق والاحترافية (Modals)",
    formula: "Subject + can / could / may / might / should / must / would + V1",
    intro:
      "الأفعال الناقصة هي سر الأدب والاحترافية في إيميلات الشغل وخدمة العملاء: بدل ما تقول للعميل Give me your ID (أمر جاف)، قول Could you share your order number? أو May I help you? بعدها دائمًا الفعل في المصدر بدون s وبدون to.",
    formation: {
      pos: "I can help. / You should check the logs.",
      neg: "I can't access it. / You shouldn't miss the deadline.",
      q: "Could you repeat that? / May I have your name?",
    },
    whenToUse: [
      "can / could: القدرة والطلب المؤدب.",
      "should: النصيحة • must / have to: الإلزام • may / might: الاحتمالية والاستئذان المهني.",
    ],
    examples: [
      { en: "Could you please repeat the question?", ar: "ممكن تعيد السؤال من فضلك؟" },
      { en: "You should test the backup before the update.", ar: "المفروض تجرّب النسخة الاحتياطية قبل التحديث." },
    ],
    mistakes: [
      { wrong: "He musts finish today.", right: "He must finish today.", why: "الأفعال الناقصة لا تأخذ s أبدًا." },
      { wrong: "She can to speak English.", right: "She can speak English.", why: "المصدر مباشرة بعد can بدون to." },
    ],
    youtube: {
      title: "شرح أفعال المودال (will/would/can/could/may/might)",
      channel: "ZAmericanEnglish — إبراهيم عادل",
      url: "https://www.youtube.com/watch?v=2qceNc2222g",
    },
    quiz: "___ you repeat the question, please?|Could|Are|Do;She ___ speak three languages.|can|cans|can to;You ___ check the logs first.|should|shoulds|should to;I ___ be a few minutes late.|might|am might|mights;___ I have your order number?|May|Do|Am;He must ___ on time.|arrive|arrives|to arrive;You ___ share your password with anyone.|shouldn't|don't should|aren't;___ you like to start next week?|Would|Do|Have;They ___ fix it without access.|can't|don't can|aren't;She might ___ the job offer.|accept|accepts|accepting;Passengers ___ keep their seatbelts fastened during takeoff.|must|must to|can't to;You ___ stay late today — the deadline moved to Monday.|don't have to|mustn't|shouldn't to;He ___ have missed the bus — that's why he's late.|might|must to|can to;___ I borrow your charger for ten minutes?|May|Would to|Should to;Employees ___ disclose confidential client data.|mustn't|don't have to|haven't",
  },
  {
    id: "subject-verb-agreement",
    level: "B1",
    title: "Subject-Verb Agreement",
    titleAr: "توافق الفاعل والفعل (أساس الكتابة السليمة)",
    formula: "Singular subject → singular verb (-s / is / has)   |   Plural subject → plural verb (are / have)",
    intro:
      "كتير من الأخطاء المحرجة في الـ CV والإيميلات بتحصل لما جملة تكون طويلة فتتوه بين الفاعل الحقيقي وكلمة تانية جنبه! دايمًا ابحث عن الفاعل الأساسي قبل ما تختار is/are أو has/have أو الـ s. كمان كلمات زي everyone وeach وnobody وinformation دايمًا مفرد!",
    formation: {
      pos: "Everyone is ready. / The list of tasks is long. / Neither Sara nor Ali has replied.",
      neg: "This information isn't accurate. / None of the software was damaged.",
      q: "Is each applicant required to bring an ID?",
    },
    whenToUse: [
      "الضمائر غير المحددة دايمًا مفرد: everyone, someone, nobody, each, every, either, neither.",
      "الكلمات غير المعدودة دايمًا مفرد: information, advice, news, feedback, equipment, software.",
      "انتبه من الكلمات اللي بتيجي بين الفاعل والفعل (زي of the reports): الفعل بيتبع الكلمة اللي قبل of.",
    ],
    examples: [
      { en: "The feedback from all customers is very positive.", ar: "آراء كل العملاء إيجابية جدًا. (feedback غير معدود = مفرد)" },
      { en: "Each of the developers has access to the repo.", ar: "كل واحد من المطورين عنده صلاحية للمستودع." },
      { en: "The reports on the server are up to date.", ar: "التقارير اللي على السيرفر محدّثة. (reports جمع)" },
    ],
    mistakes: [
      { wrong: "The informations are useful.", right: "The information is useful.", why: "information غير معدود: بدون s وياخد is." },
      { wrong: "Everyone have their own laptop.", right: "Everyone has their own laptop.", why: "everyone يُعامل معاملة المفرد فيأخذ has." },
    ],
    searchQuery: "شرح subject verb agreement بالعربي",
    quiz: "Everyone ___ ready for the sprint review.|is|are|were;The information you sent ___ very helpful.|is|are|have;Each of the managers ___ a clear target.|has|have|are;The list of bugs ___ getting shorter.|is|are|were;Neither the backend nor the frontend ___ down.|is|are|were;Good advice ___ hard to find.|is|are|be;My team ___ working well together this quarter.|is|are been|be;The files inside that folder ___ corrupted.|are|is|has;Nobody ___ allowed to skip security checks.|is|are|were;Several updates ___ scheduled for tonight.|are|is|has;Ten thousand pounds ___ a fair starting salary.|is|are|were;Either the manager or the team leads ___ approving this.|are|is|has;The news about the merger ___ surprised everyone.|has|have|are;One of my colleagues ___ relocating to Berlin next month.|is|are|were;Mathematics ___ essential for data engineering.|is|are|be",
  },
  {
    id: "gerunds-infinitives",
    level: "B1",
    title: "Gerunds vs Infinitives (-ing vs to + V1)",
    titleAr: "إمتى نستخدم Verb-ing وإمتى to + المصدر؟",
    formula: "enjoy / avoid / keep / suggest / after preposition + V-ing   |   decide / plan / want / agree / promise + to V1",
    intro:
      "دي أكتر قاعدة بتحير في المحادثة السريعة: أقول I enjoy working ولا I enjoy to work؟ القاعدة بسيطة: بعد حروف الجر (in, on, of, for, by, without) دايمًا بنحط ing! وكمان أفعال المشاعر والاستمرار زي enjoy, finish, avoid, keep بتاخد ing. أما أفعال القرار والوعد والمستقبل زي want, plan, decide, promise, agree بتاخد to + المصدر.",
    formation: {
      pos: "I enjoy solving bugs. / I decided to apply for the role.",
      neg: "He avoided mentioning the delay. / We agreed not to rush the launch.",
      q: "Are you interested in joining our team?",
    },
    whenToUse: [
      "V-ing بعد حروف الجر: interested in learning / good at selling / before sending / look forward to meeting.",
      "V-ing بعد: enjoy, finish, avoid, keep, mind, suggest, recommend, practice.",
      "to + V1 بعد: want, need, decide, plan, hope, promise, agree, refuse, offer, learn, afford.",
    ],
    examples: [
      { en: "I look forward to hearing from you soon.", ar: "أتطلع إلى السماع منك قريبًا. (to هنا حرف جر فتأخذ ing!)" },
      { en: "Thank you for helping me fix the issue.", ar: "شكرًا لمساعدتك في حل المشكلة." },
      { en: "She decided to switch from sales to product management.", ar: "قررت تنتقل من المبيعات لإدارة المنتجات." },
    ],
    mistakes: [
      { wrong: "I look forward to hear from you.", right: "I look forward to hearing from you.", why: "في التعبير ده to حرف جر وليس للمصدر، فالفعل ياخد ing." },
      { wrong: "He suggested to postpone the call.", right: "He suggested postponing the call.", why: "الفعل suggest يتبعه Verb-ing (أو that + جملة)، مش to + المصدر." },
    ],
    searchQuery: "شرح gerunds and infinitives بالعربي",
    quiz: "I enjoy ___ with international clients.|working|to work|work;She decided ___ the job offer.|to accept|accepting|accept;Thank you for ___ quickly.|replying|to reply|reply;I look forward to ___ you on Monday.|meeting|meet|to meet;He avoided ___ personal details.|sharing|to share|share;We promised ___ the bug by Friday.|to fix|fixing|fix;Do you mind ___ the link again?|sending|to send|send;She is good at ___ complex topics simply.|explaining|to explain|explain;They agreed ___ the launch until June.|to delay|delaying|delay;Before ___ the email, check the attachment.|sending|to send|send;She offered ___ the new intern with onboarding.|to help|helping|help;We finished ___ the slides ten minutes early.|preparing|to prepare|prepare;It is important ___ your data before upgrading.|to back up|backing up|back up;He kept ___ during the entire call.|interrupting|to interrupt|interrupt;They managed ___ the client despite the delay.|to retain|retaining|retain",
  },
  {
    id: "first-conditional",
    level: "B2",
    title: "First Conditional (Real If Clauses)",
    titleAr: "قاعدة if الحالة الأولى (شروط ونتائج حقيقية)",
    formula: "If + Present Simple,  will / can / should + V1",
    intro:
      "دي الجملة اللي بتحتاجها كل يوم في المبيعات وخدمة العملاء والتفاوض: لو حصل شرط واقعي في المستقبل، النتيجة هتكون كذا! أهم غلطة يقع فيها الكل إنه يحط will بعد if — الصح مضارع بسيط بعد if، وwill في الجزء التاني.",
    formation: {
      pos: "If you confirm today, we will deliver tomorrow.",
      neg: "If the issue isn't fixed, we will escalate it.",
      q: "What will happen if we miss the deadline?",
    },
    whenToUse: [
      "للوعود والاتفاقيات والعروض: If you choose this plan, you'll save 20%.",
      "للتنبيه على عواقب عملية في الشغل.",
    ],
    examples: [
      { en: "If you sign today, we will offer a 10% discount.", ar: "لو وقّعت النهارده هنقدملك خصم 10%." },
      { en: "We will issue a refund if the package doesn't arrive.", ar: "هنعملك استرداد لو الطرد ما وصلش." },
    ],
    mistakes: [
      { wrong: "If it will rain, I will stay home.", right: "If it rains, I will stay home.", why: "بعد if مباشرة بنحط مضارع بسيط، مش will." },
    ],
    youtube: {
      title: "أفضل شرح لقاعدة if الحالة الأولى (First Conditional)",
      channel: "ZAmericanEnglish — إبراهيم عادل",
      url: "https://www.youtube.com/watch?v=7_-J6-zNYF0",
    },
    quiz: "If you ___ now, we will ship today.|order|will order|ordered;She will help if you ___ her.|ask|will ask|asked;If the server ___, we will restart it.|crashes|will crash|crashed;We ___ give a refund if it's damaged.|will|would|are;If he ___ study, he won't pass.|doesn't|won't|didn't;If you pay annually, you ___ 20%.|will save|saved|saving;What ___ happen if we delay?|will|does|is;If I get the job, I ___ move to Cairo.|will|would|am;Call me if you ___ any problem.|have|will have|had;If the client agrees, we ___ start Monday.|can|could|did;Unless you ___ early, you'll miss the morning train.|leave|will leave|left;If she passes the technical test, we ___ invite her back.|will|would|had;Don't push to production unless all checks ___.|pass|will pass|passed;If traffic ___ bad, I might join the call online.|is|will be|was;You ___ get better results if you practice speaking daily.|will|would have|did",
  },
  {
    id: "passive-voice",
    level: "B2",
    title: "Passive Voice",
    titleAr: "المبني للمجهول (الأسلوب المهني والتقارير)",
    formula: "Object + be (in tense) + V3 (Past Participle)",
    intro:
      "في إيميلات الشغل وخدمة العملاء وتقارير الـ IT، المهم غالبًا هو الحدث نفسه مش مين عمله: بدل We processed your refund نقول Your refund has been processed! الصيغة دايمًا هي (فعل to be في الزمن المطلوب + التصريف التالت V3).",
    formation: {
      pos: "The ticket is resolved. / The refund was issued.",
      neg: "The update wasn't deployed yet.",
      q: "Has the issue been fixed?",
    },
    whenToUse: [
      "في الإيميلات والتقارير الرسمية وخدمة العملاء.",
      "لما الفاعل مش مهم أو معروف من السياق.",
    ],
    examples: [
      { en: "Your refund has been processed.", ar: "تم تنفيذ استرداد المبلغ الخاص بك." },
      { en: "The server was restarted last night.", ar: "تمت إعادة تشغيل السيرفر الليلة الماضية." },
    ],
    mistakes: [
      { wrong: "The error was happened yesterday.", right: "The error happened yesterday.", why: "الفعل happen لازم لا يُبنى للمجهول." },
      { wrong: "The email is send.", right: "The email is sent.", why: "لازم التصريف التالت (sent) مش المصدر." },
    ],
    youtube: {
      title: "المبني للمجهول بدون حفظ — طريقة موحدة لكل الأزمنة",
      channel: "ZAmericanEnglish — إبراهيم عادل",
      url: "https://www.youtube.com/watch?v=N5F-Q4PvfmQ",
    },
    quiz: "Your refund has been ___.|processed|process|processing;The email ___ yesterday.|was sent|sent|is send;The server is ___ right now.|being updated|updating|update;English ___ around the world.|is spoken|speaks|spoken;The bug ___ by the senior team.|was fixed|fixed|is fix;The report will be ___ tomorrow.|shared|share|sharing;Has the order ___ yet?|been shipped|shipped|shipping;The error ___ yesterday (no passive!).|happened|was happened|is happened;Passwords must be ___ regularly.|changed|change|changing;All tickets are ___ within 24 hours.|answered|answer|answering;The invoice ___ paid by the finance team last Tuesday.|was|is|has;New security patches ___ released every month.|are|is|were been;A new branch is ___ in Alexandria this year.|being opened|opening|opened;This issue can ___ solved in under five minutes.|be|been|being;The candidate ___ notified once the panel decides.|will be|is been|will",
  },
  {
    id: "causative",
    level: "B2",
    title: "Causative (have / get something done)",
    titleAr: "السببية (لما تخلي حد تاني يعملك الخدمة)",
    formula: "Subject + have / get (in tense) + Object + V3 (Past Participle)",
    intro:
      "لو روحت تصلّح لابتوبك أو تغيّر تصميم موقعك عند حد متخصص، ما تقولش I repaired my laptop لو الفني هو اللي صلّحه! بنستخدم قاعدة السببية عشان نوضح إنك كلّفت شخص متخصص ينفّذ الخدمة بدالك.",
    formation: {
      pos: "I had my laptop repaired. / We got the contract reviewed.",
      neg: "I didn't have the server upgraded yet.",
      q: "Did you have your resume checked by an expert?",
    },
    whenToUse: [
      "للخدمات اللي بتدفع أو بتطلب من متخصص يعملها بدالك (تصميم، تصليح، مراجعة قانونية).",
      "get أكثر استخدامًا في الكلام اليومي، وhave أكثر رسمية في بيئة العمل.",
    ],
    examples: [
      { en: "We had the security audit completed before launch.", ar: "خلّينا فريق متخصص ينجز مراجعة الأمان قبل الإطلاق." },
      { en: "I need to get my CV reviewed before the interview.", ar: "محتاج حد متخصص يراجعلي الـ CV قبل المقابلة." },
    ],
    mistakes: [
      { wrong: "I had repaired my car.", right: "I had my car repaired.", why: "المفعول به (my car) لازم ييجي بين had والتصريف التالت." },
      { wrong: "She got her phone fix.", right: "She got her phone fixed.", why: "لازم التصريف التالت (fixed) مش المصدر." },
    ],
    youtube: {
      title: "شرح قاعدة السببية (have / get something done)",
      channel: "د. عمر أحمد عبد الفتاح",
      url: "https://www.youtube.com/watch?v=uH3JmoMhEZg",
    },
    quiz: "I had my laptop ___ yesterday.|repaired|repair|repairing;We got the contract ___ by a lawyer.|reviewed|review|reviewing;She is ___ her office painted this week.|having|have|had;Did you ___ your CV checked?|have|had|having;They will have the server ___ tonight.|updated|update|updating;He got his passport ___ quickly.|renewed|renew|renewing;We need to have the invoice ___.|approved|approve|approving;I didn't ___ the design changed.|get|got|getting;She has her reports ___ every Friday.|printed|print|printing;You should get your eyes ___.|tested|test|testing;We're going to have the roof ___ before winter.|fixed|fix|fixing;I need to get my laptop battery ___ soon.|replaced|replace|replacing;She ___ her assistant schedule all client calls.|has|gets|making;He got his CV ___ by a senior recruiter.|reviewed|review|reviewing;They had the whole app ___ by an external agency.|audited|audit|auditing",
  },
  {
    id: "relative-clauses",
    level: "B2",
    title: "Relative Clauses (who / which / that / whose / where)",
    titleAr: "جمل وضمائر الوصل لربط الأفكار باحترافية",
    formula: "who (person) | which (thing) | that (person/thing) | whose (possession) | where (place)",
    intro:
      "بدل ما تتكلم بجمل قصيرة مقطّعة زي «I met a developer. He works in Cairo.»، ضمائر الوصل بتربط الجملتين بسلاسة في جملة واحدة احترافية: «I met a developer who works in Cairo.»! أهم فرق بين العربية والإنجليزية: ما بتكرّرش الضمير (he/it) بعد who أو which.",
    formation: {
      pos: "The candidate who passed the test starts Monday. / The tool that saves time is free.",
      neg: "This isn't the server which crashed yesterday.",
      q: "Is that the manager whose team doubled sales?",
    },
    whenToUse: [
      "who للعاقل، which لغير العاقل، that للاثنين في الجمل المحدِّدة (بدون فواصل).",
      "whose للملكية (بمعنى: الذي يخصّه)، وwhere للمكان.",
      "لو المعلومة إضافية بين فاصلتين (non-defining) بنستخدم who / which فقط وممنوع that.",
    ],
    examples: [
      { en: "I work with engineers who care about code quality.", ar: "أشتغل مع مهندسين بيهتموا بجودة الكود." },
      { en: "That is the office where we hold our weekly stand-ups.", ar: "ده المكتب اللي بنعمل فيه اجتماعاتنا الأسبوعية." },
      { en: "The client, whose order arrived late, asked for a discount.", ar: "العميل، اللي طلبه وصل متأخر، طلب خصم." },
    ],
    mistakes: [
      { wrong: "The man who he called me is my boss.", right: "The man who called me is my boss.", why: "في الإنجليزي ما بنكرّرش الفاعل (he) بعد ضمير الوصل who." },
      { wrong: "Cairo, that is the capital of Egypt, is huge.", right: "Cairo, which is the capital of Egypt, is huge.", why: "بين الفواصل (المعلومة الإضافية) نستخدم which وليس that." },
    ],
    searchQuery: "شرح relative clauses ضمائر الوصل بالعربي",
    quiz: "The engineer ___ fixed the bug got promoted.|who|which|where;This is the report ___ I sent yesterday.|which|who|whose;That's the manager ___ team won the award.|whose|who|which;We visited the city ___ our branch opened.|where|which|who;The app, ___ is free, helps thousands of students.|which|that|who;She is the colleague ___ helped me onboard.|who|whose|where;Is there a time ___ you're free to talk?|when|where|whose;The laptop ___ I bought last week is fast.|that|who|where;Clients ___ pay annually get a 20% discount.|who|which|where;My friend, ___ brother works in IT, referred me.|whose|who|which;The clinic ___ I usually visit opens at 8 AM.|that|who|whose;Mr. Hassan, ___ has twenty years of experience, leads the team.|who|that|which;That's the exact reason ___ I changed careers.|why|which|whose;We hired a designer ___ portfolio stood out immediately.|whose|who|which;She returned the laptop ___ stopped charging.|which|who|where",
  },
  {
    id: "reported-speech",
    level: "B2",
    title: "Reported Speech (Direct & Indirect)",
    titleAr: "الكلام المنقول لنقل كلام المدير والعميل",
    formula: "say (that) / tell + someone (that) + Tense Backshift (Present → Past → Past Perfect)",
    intro:
      "في الشغل دايمًا بتنقل كلام حد لحد تاني: «العميل قال إنه عايز التحديث بكرة» أو «المدير سأل لو التقرير خلص». في الكلام المنقول بنرجّع الزمن خطوة للخلف (backshift) ونغيّر الضمائر وكلمات الوقت زي today ← that day وtomorrow ← the next day.",
    formation: {
      pos: "He said (that) he was busy. / She told me (that) she had sent the file.",
      neg: "They said they wouldn't miss the deadline.",
      q: "He asked if I had finished the presentation.",
    },
    whenToUse: [
      "say بدون مفعول شخصي (He said he was ready)، أما tell لازم بعدها شخص (He told me he was ready).",
      "في الأسئلة المنقولة نستخدم if / whether ونرجّع ترتيب الجملة العادي (فاعل ثم فعل — بدون do/does!).",
      "للأوامر والطلبات نستخدم told/asked + person + to + V1.",
    ],
    examples: [
      { en: "The client said that he needed the quote the next day.", ar: "العميل قال إنه محتاج عرض السعر اليوم التالي." },
      { en: "HR asked me whether I could start immediately.", ar: "مسؤول الموارد البشرية سألني لو أقدر أبدأ فورًا." },
      { en: "My lead told us to test the update before deploying.", ar: "مديري قال لنا نختبر التحديث قبل النشر." },
    ],
    mistakes: [
      { wrong: "He told that he was coming.", right: "He told me that he was coming. (or: He said that...)", why: "الفعل tell لازم ييجي بعده شخص (me / us / the team)." },
      { wrong: "She asked me where do I live.", right: "She asked me where I lived.", why: "السؤال المنقول بياخد ترتيب الجملة الخبرية العادية بدون do." },
    ],
    searchQuery: "شرح reported speech الكلام المنقول بالعربي",
    quiz: "He said that he ___ busy then.|was|is|am;She ___ me that the meeting was canceled.|told|said|spoke;They said they ___ finish the task the next day.|would|will|are;He asked me if I ___ the email.|had sent|have sent|send;My boss told us ___ late for the demo.|not to be|don't be|to not;She asked where ___ from.|I worked|do I work|did I work;The manager ___ that we needed more time.|said|told|asked me;\"I can help\" → He said he ___ help.|could|can|will;\"Did you test it?\" → She asked ___ I had tested it.|if|did|do;\"We are deploying\" → They said they ___ deploying.|were|are|will be;He promised that he ___ send the invoice by noon.|would|will|can;She asked me how long I ___ English.|had studied|have studied|study;My mentor advised me ___ nervous during interviews.|not to be|don't be|not be;They told us the office ___ closed the following day.|would be|will be|is;He reminded me ___ the client about the renewal.|to call|call|calling",
  },
  {
    id: "mixed-conditionals",
    level: "C1",
    title: "Mixed Conditionals",
    titleAr: "الجمل الشرطية المختلطة (ربط الماضي بالحاضر)",
    formula: "Type 3 → 2: If + had + V3, would + V1 (now)   |   Type 2 → 3: If + V2, would have + V3 (past)",
    intro:
      "في الحياة الواقعية، قرار في الماضي أحيانًا نتيجته لسه ظاهرة النهارده! عشان كده بنخلط الشرطية التالتة مع التانية: «لو كنت ذاكرت إنجليزي زمان (ماضي)، كان زماني شغال في شركة عالمية دلوقتي (حاضر)». والعكس صحيح لو صفة ثابتة فيك أثّرت على قرار في الماضي.",
    formation: {
      pos: "If I had learned Excel earlier, I would have a better job now.",
      neg: "If he weren't so careful, we wouldn't have caught the bug.",
      q: "Where would we be now if we hadn't automated that process?",
    },
    whenToUse: [
      "سبب في الماضي ← نتيجة مستمرة في الحاضر (If + had V3, would + V1 now).",
      "حالة دائمة أو حاضرة ← نتيجة افتراضية في الماضي (If + V2/were, would have V3).",
    ],
    examples: [
      { en: "If I had practiced speaking earlier, I would feel more confident now.", ar: "لو كنت اتدربت على الكلام بدري، كان زماني واثق أكتر دلوقتي." },
      { en: "If she were less organized, she would have missed the deadline.", ar: "لو ما كانتش منظّمة كده، كانت هتفوّت المعاد النهائي." },
    ],
    mistakes: [
      { wrong: "If I had saved money, I would have a car yesterday.", right: "If I had saved money, I would have bought a car yesterday.", why: "لنتيجة في الماضي نستخدم would have + V3 مش would + V1." },
    ],
    youtube: {
      title: "شرح الحالات المختلطة لـ IF (Mixed Conditionals)",
      channel: "Mixed Conditionals Guide",
      url: "https://www.youtube.com/watch?v=QQYBx4ZmMEE",
    },
    quiz: "If I had learned Linux, I ___ a senior role now.|would have|would had|will have;If she weren't fluent, she ___ the job last week.|wouldn't have gotten|wouldn't get|won't get;We wouldn't be behind if they ___ earlier.|had replied|replied|reply;If I ___ more patient, I would have calmed him down.|were|am|will be;If you had taken that course, you ___ confident today.|would feel|would felt|felt;If he didn't live abroad, he ___ the wedding yesterday.|would have attended|would attend|attended;She ___ tired now if she had slept enough.|wouldn't be|wouldn't have been|isn't;If they had tested the code, it ___ working now.|would be|would been|is;I ___ that mistake if I knew more then.|wouldn't have made|wouldn't make|don't make;Where would you be now if you ___ earlier?|had started|started|start;If I spoke German, I ___ that role in Munich last month.|would have applied for|would apply for|will apply for;She wouldn't need a tutor now if she ___ consistently last year.|had practiced|practiced|practices;If they hadn't ignored the alert, the site ___ down right now.|wouldn't be|wouldn't have been|isn't;He ___ so stressed today if he had delegated those tasks.|wouldn't be|wouldn't have been|wasn't;If we were better funded, we ___ the beta earlier.|would have launched|would launch|will launch",
  },
  {
    id: "inversion",
    level: "C1",
    title: "Inversion for Emphasis",
    titleAr: "القلب اللغوي للتوكيد (أسلوب احترافي متقدم)",
    formula: "Negative/Restrictive Adverb + Auxiliary + Subject + Main Verb",
    intro:
      "لما تحب تبدأ جملتك بتأكيد قوي ورسمي جدًا (في التقارير، المقالات، أو إجابة إنترفيو مميزة) بحاجات زي Never أو Rarely أو Not only أو Hardly، لازم «تقلب» الفاعل مع الفعل المساعد كأنك بتكوّن سؤال — بس بدون علامة استفهام!",
    formation: {
      pos: "Never have I seen such teamwork. / Not only did we finish early, we also cut costs.",
      neg: "Little did they know about the risk.",
      q: "Formal conditional inversion: Had I known, I would have acted sooner.",
    },
    whenToUse: [
      "بعد ظروف النفي والتقييد في بداية الجملة: Never, Rarely, Seldom, Not only, Little, Only after.",
      "للاختصار الرسمي في الشرطيات: Had I known (= If I had known) / Were you to (= If you were to).",
    ],
    examples: [
      { en: "Not only did the team fix the outage, but they also prevented it from returning.", ar: "الفريق مش بس حل العطل، لكنه كمان منع تكراره." },
      { en: "Had we checked the logs earlier, we would have saved hours.", ar: "لو كنا راجعنا السجلات بدري، كنا وفّرنا ساعات." },
    ],
    mistakes: [
      { wrong: "Never I have seen this error.", right: "Never have I seen this error.", why: "بعد ظرف النفي في البداية لازم نضع الفعل المساعد قبل الفاعل." },
      { wrong: "Not only he finished, he helped us.", right: "Not only did he finish, he also helped us.", why: "في الماضي البسيط بنستعين بـ did قبل الفاعل ونرجّع الفعل للمصدر." },
    ],
    youtube: {
      title: "شرح قاعدة القلب اللغوي بالعربي (Grammar Inversion)",
      channel: "Arabic Grammar Explanation",
      url: "https://www.youtube.com/watch?v=EadpbF7qGkA",
    },
    quiz: "Never ___ seen such a dedicated team.|have I|I have|I did;Not only ___ late, but he also forgot the report.|was he|he was|is he;Rarely ___ such high accuracy.|do we see|we see|we did see;___ I known about the bug, I would have warned you.|Had|If had|Have;Little ___ realize how big the market was.|did she|she did|she had;Seldom ___ a second chance like this.|does one get|one gets|one get;Only after the review ___ deploy the update.|did we|we did|we;___ you to accept the offer, we would start Monday.|Were|Are|If were;Hardly ___ arrived when the call started.|had I|I had|did I;Under no circumstances ___ share your password.|should you|you should|you must;No sooner ___ sent the email than the client called.|had I|I had|did I;Only when you practice aloud ___ your accent truly improve.|does|is|your;At no time ___ the team compromise on safety.|did|was|had done;Not until yesterday ___ hear about the policy change.|did we|we did|we;___ I to win that contract, I would expand the team.|Were|If were|Am",
  },
  {
    id: "cleft-sentences",
    level: "C1",
    title: "Cleft Sentences (Emphasis)",
    titleAr: "الجمل المنشقة للتركيز على معلومة محددة",
    formula: "It is/was + [FOCUS] + that/who ...   |   What + clause + is/was + [FOCUS]",
    intro:
      "أحيانًا في عرض أو مقابلة عمل بتبقى عايز تسلّط الضوء على تفصيلة واحدة تحديدًا (الفكرة، الشخص، أو السبب). الجمل المنشقة بتقسّم الجملة نصّين عشان عين وودن اللي بيسمعك تمسك المعلومة دي فورًا!",
    formation: {
      pos: "It was Sara who led the migration. / What matters most is consistency.",
      neg: "It wasn't the budget that delayed us; it was the deadline.",
      q: "What I really need is five minutes to explain.",
    },
    whenToUse: [
      "It-cleft: لتحديد شخص أو وقت أو سبب بعينه.",
      "What-cleft: للتركيز على الشيء الأهم أو الفكرة الرئيسية في حديثك المهني.",
    ],
    examples: [
      { en: "What sets our team apart is clear communication.", ar: "اللي بيميز فريقنا فعلاً هو وضوح التواصل." },
      { en: "It was last quarter that sales doubled.", ar: "الربع اللي فات تحديدًا هو اللي المبيعات اتضاعفت فيه." },
    ],
    mistakes: [
      { wrong: "What I need are a quick update.", right: "What I need is a quick update.", why: "العبارة الاسمية What I need بتُعامل كمفرد لما الخبر يكون مفرد (is)." },
    ],
    youtube: {
      title: "شرح قاعدة Cleft Sentences و Inversion",
      channel: "المعلمة آلاء الشريف",
      url: "https://www.youtube.com/watch?v=u9e6gcaIZOo",
    },
    quiz: "___ I need most right now is practice.|What|It|That;It was the senior engineer ___ fixed the outage.|who|what|which;It ___ until Monday that we got approval.|wasn't|didn't|isn't;What ___ me is her calm tone with angry clients.|impresses|impress|are impressing;It is clear communication ___ builds trust.|that|what|whose;What we decided ___ to postpone the launch.|was|were|did;It was in Cairo ___ we opened our first branch.|that|who|what;All I want ___ a fair chance to prove myself.|is|are|be;It ___ the price that stopped them — it was timing.|wasn't|weren't|didn't;What really matters ___ how fast you learn.|is|are|be;It was the slow checkout ___ caused users to leave.|that|who|whose;What they didn't tell us ___ that the deadline had moved.|was|were|did;All we need right now ___ a clear specification.|is|are|be;It was my sister ___ encouraged me to apply abroad.|who|which|what;What ___ this app stand out is its offline support.|makes|make|are making",
  },
  {
    id: "subjunctive",
    level: "C1",
    title: "The Subjunctive Mood",
    titleAr: "صيغة الطلب والإلزام الرسمية (Subjunctive)",
    formula: "insist / suggest / recommend / essential + that + Subject + (not) + Base Verb (V1)",
    intro:
      "دي لمسة C1 اللي بتفرّق الإيميل الرسمي المحترف: بعد أفعال زي suggest, insist, recommend, demand أو تعبيرات زي It is essential / vital / crucial that، الفعل بيفضل في المصدر الصافي بدون s حتى مع he / she / it — وبنستخدم be بدل is/are!",
    formation: {
      pos: "The manager insisted that he attend the call. / It is vital that she be on time.",
      neg: "They recommended that we not share the link.",
      q: "Is it essential that every applicant submit a portfolio?",
    },
    whenToUse: [
      "في التوصيات والقرارات الرسمية والسياسات المكتوبة.",
      "مع أفعال: recommend, suggest, insist, demand, require, request.",
    ],
    examples: [
      { en: "It is essential that every employee follow the security policy.", ar: "من الضروري أن يلتزم كل موظف بسياسة الأمان." },
      { en: "The doctor recommended that he be monitored closely.", ar: "أوصى الطبيب بأن يُتابَع عن قرب." },
    ],
    mistakes: [
      { wrong: "She insisted that he attends the meeting.", right: "She insisted that he attend the meeting.", why: "في صيغة Subjunctive نحذف الـ s من الفعل ونرجّعه للمصدر." },
      { wrong: "It is vital that he is here.", right: "It is vital that he be here.", why: "فعل الكون في Subjunctive يكون be دائمًا." },
    ],
    youtube: {
      title: "شرح قاعدة Subjunctive Mood (suggest / recommend / essential)",
      channel: "Subjunctive Mood Arabic Guide",
      url: "https://www.youtube.com/watch?v=3kbx26S07eY",
    },
    quiz: "The manager insisted that he ___ on time.|be|is|was;It is essential that she ___ the form today.|submit|submits|submitted;They recommended that we ___ the file publicly.|not share|don't share|not sharing;I suggest that he ___ more speaking practice.|do|does|did;It is crucial that every server ___ backed up.|be|is|are;She demanded that the error ___ fixed immediately.|be|is|was;HR requires that an applicant ___ fluent in English.|be|is|being;He proposed that the meeting ___ postponed.|be|is|were;It is important that you ___ calm during the interview.|stay|stays|stayed;The policy mandates that staff ___ badges at all times.|wear|wears|wearing;They urged that the doctor ___ the patient immediately.|see|sees|saw;It is vital that every password ___ unique and strong.|be|is|are;She asked that he ___ the confidential draft before leaving.|delete|deletes|deleted;The committee recommended that the budget ___ increased.|be|is|was;It is advisable that a candidate ___ questions at the end.|prepare|prepares|prepared",
  },
  {
    id: "c2-participle-clauses",
    level: "C2",
    title: "Participle Clauses (Concise Executive Style)",
    titleAr: "الجمل الوصفية المختصرة لأسلوب التقارير المحترف",
    formula: "V-ing (active)   |   V3 (passive)   |   Having + V3 (earlier action)",
    intro:
      "في مستوى C2، بتبطّل تربط كل جملتين بـ because / after / which. الجمل الوصفية المختصرة بتخلي إيميلاتك وتقاريرك وملخصك في الإنترفيو أذكى وأكثر تركيزًا. القاعدة الذهبية: لازم الفاعل في الجزء المختصر يكون هو نفس الفاعل في الجملة الرئيسية، وإلا الجملة بتكون غلط ومُربكة!",
    formation: {
      pos: "Having reviewed the logs, we identified the root cause. / Built with TypeScript, the app is reliable.",
      neg: "Not knowing the deadline, she asked for clarification.",
      q: "Formal replacement: The candidate selected for the role starts Monday.",
    },
    whenToUse: [
      "V-ing للحدث المتزامن أو السبب المبني للمعلوم (Seeing the drop in sales, we acted quickly).",
      "V3 للمبني للمجهول (Written clearly, the report saved leadership time).",
      "Having + V3 لما حدث أول خلص قبل الحدث التاني (Having finished the audit, we deployed the fix).",
    ],
    examples: [
      { en: "Having led a team of five, I am ready for a senior role.", ar: "بعد قيادتي لفريق من خمسة أفراد، أنا مستعد لدور قيادي." },
      { en: "Driven by strong feedback, we redesigned the onboarding flow.", ar: "بدافع من آراء المستخدمين القوية، أعدنا تصميم خطوات البدء." },
      { en: "Not wanting to delay the launch, we shipped the core features first.", ar: "لعدم رغبتنا في تأخير الإطلاق، أطلقنا الميزات الأساسية أولًا." },
    ],
    mistakes: [
      { wrong: "Walking into the office, the email was already sent.", right: "Walking into the office, I noticed the email had already been sent.", why: "الفاعل لازم يكون واحد (الإيميل مش بيمشي يدخل المكتب!)." },
      { wrong: "Finished the report, he left early.", right: "Having finished the report, he left early.", why: "للحدث المبني للمعلوم الذي اكتمل قبل الآخر نستخدم Having + V3." },
    ],
    searchQuery: "شرح participle clauses بالعربي",
    quiz: "___ reviewed the metrics, we adjusted our pricing.|Having|Have|To have;___ in Cairo, the startup now serves five countries.|Founded|Founding|Found;___ knowing the client's budget, we asked first.|Not|Don't|No;The bug ___ yesterday is now fully resolved.|reported|reporting|report;___ the contract carefully, she noticed a missing clause.|Reading|Read|To read;___ worked in sales for four years, I handle objections calmly.|Having|Has|Was;___ properly, this tool saves hours every week.|Configured|Configuring|Configure;___ to miss the deadline, they split the task.|Not wanting|Don't wanting|Not want;The engineer ___ the outage received great praise.|resolving|resolved|resolve;___ finished the migration, the team ran smoke tests.|Having|Being|Had;___ the feedback, the team rewrote the onboarding flow.|Having reviewed|Review|To reviewed;___ in 2020, the platform quickly gained regional traction.|Launched|Launching|Launch;The document ___ to the email contains the full schedule.|attached|attaching|attach;___ a medical background, she picked up the terms fast.|Having|Have|Had;___ clearly, complex grammar feels far less intimidating.|Explained|Explaining|Explain",
  },
  {
    id: "c2-unreal-past",
    level: "C2",
    title: "Unreal Past (wish / if only / would rather / it's time)",
    titleAr: "الماضي غير الحقيقي للتمني والتفضيل المهني",
    formula: "wish/if only + V2 (present) | + had V3 (past) | would rather + S + V2 | it's high time + S + V2",
    intro:
      "هنا الماضي ما بيعبّرش عن زمن ماضي فعلًا — ده بيعبّر عن واقع تخيّلي أو ندم أو طلب تغيير بأدب! لما تتكلم في الشغل عن حاجة تتمنى إنها تكون مختلفة دلوقتي استخدم الماضي البسيط، ولو بتتمنى قرار فات يتغيّر استخدم الماضي التام، وبعد It's high time نستخدم الماضي البسيط للتأكيد إن الحاجة اتأخرت.",
    formation: {
      pos: "I wish I spoke French. / I'd rather you sent it today. / It's high time we upgraded.",
      neg: "I wish I hadn't rushed that release. / I'd rather he didn't skip testing.",
      q: "If only we had backed up the database before the update!",
    },
    whenToUse: [
      "wish / if only + V2 (أو were): لتمني عكس الواقع الحالي.",
      "wish / if only + had + V3: للندم على شيء حصل أو ما حصلش في الماضي.",
      "would rather + فاعل + V2 / It's high time + فاعل + V2: للتفضيل المهذب أو التأكيد إن الوقت فات لتأجيل قرار.",
    ],
    examples: [
      { en: "It's high time we automated our deployment pipeline.", ar: "حان الوقت فعلًا إننا نأتمت خط نشر التطبيق." },
      { en: "I'd rather you shared the agenda before the call.", ar: "أفضّل لو تبعت جدول الأعمال قبل المكالمة." },
      { en: "If only we had caught that bug during staging!", ar: "يا ريتنا كنا اكتشفنا الخطأ ده في بيئة الاختبار!" },
    ],
    mistakes: [
      { wrong: "It's high time we upgrade the servers.", right: "It's high time we upgraded the servers.", why: "بعد It's high time + فاعل لازم نستخدم الماضي البسيط للتأكيد على أن الفعل متأخر." },
      { wrong: "I wish I can join the conference.", right: "I wish I could join the conference.", why: "بعد wish بنحوّل المضارع إلى صيغة الماضي (could بدل can)." },
    ],
    searchQuery: "شرح unreal past wish if only would rather بالعربي",
    quiz: "I wish I ___ more fluent in spoken English.|were|am|will be;If only we ___ tested the backup earlier.|had|have|would;It's high time we ___ our password policy.|updated|update|updates;I'd rather you ___ this report before noon.|sent|send|sending;She wishes she ___ rushed the client call.|hadn't|didn't|won't;If only he ___ available to help us now.|were|is|will be;It's about time the team ___ a clear roadmap.|built|build|building;I wish I ___ attend the workshop tomorrow.|could|can|will;We'd rather the meeting ___ postponed until Monday.|were|is|be;He acts as if he ___ the entire codebase.|owned|owns|will own;I wish I ___ accepted that low offer without negotiating.|hadn't|didn't|won't;If only our team ___ a bit more time to test this.|had|has|would;It's high time you ___ updating your LinkedIn profile.|started|start|starting;I'd rather we ___ the release until Monday morning.|delayed|delay|delaying;She speaks as though she ___ the whole company.|ran|runs|will run",
  },
  {
    id: "c2-ellipsis-substitution",
    level: "C2",
    title: "Ellipsis & Substitution (Natural Fluency)",
    titleAr: "الحذف والتعويض اللغوي لحديث طبيعي بدون تكرار",
    formula: "so / not (clauses)   |   do so (actions)   |   one / ones / that of (nouns)",
    intro:
      "سر إن كلام المتحدث الأصلي يبان خفيف ومريح إنه ما بيعيدش نفس الجملة أو الفعل مرتين! بدل ما تقول «I hope the server doesn't fail again»، قول «I hope not!». وبدل «We asked him to update it and he updated it»، قول «and he did so». ده بيفرق جدًا في الطلاقة والكتابة الاحترافية.",
    formation: {
      pos: "Will we meet the deadline? I think so. / She asked us to reply, and we did so.",
      neg: "Is the issue solved? I'm afraid not. / I wanted to join, but I couldn't.",
      q: "The new laptop is much faster than the old one.",
    },
    whenToUse: [
      "so / not بعد أفعال الرأي والتوقع: I think so, I hope not, I'm afraid so.",
      "do so كبديل أنيق ورسمي لتكرار فعل سابق في الإيميلات والسياسات.",
      "one / ones لتفادي تكرار الاسم المفرد أو الجمع، وthat / those للمقارنات الرسمية.",
    ],
    examples: [
      { en: "Please review the policy and confirm you have done so.", ar: "يُرجى مراجعة السياسة وتأكيد قيامك بذلك." },
      { en: "Our response time is faster than that of our competitors.", ar: "سرعة استجابتنا أسرع من سرعة منافسينا." },
      { en: "We expected a delay, and unfortunately there was one.", ar: "توقعنا حدوث تأخير، وللأسف حدث بالفعل." },
    ],
    mistakes: [
      { wrong: "I think that no.", right: "I don't think so.", why: "مع think ننفي الفعل (I don't think so) ولا نقول I think not غالبًا." },
      { wrong: "I need a reliable server, not a slow.", right: "I need a reliable server, not a slow one.", why: "ما نسيبش الصفة لوحدها كبديل لاسم مفرد معدود؛ نضيف one." },
    ],
    searchQuery: "شرح ellipsis and substitution بالعربي",
    quiz: "Will the release ship today? I hope ___.|so|it|this;Is there a simpler option? I'm afraid ___.|not|no|don't;Users must verify their email before they can ___.|do so|make so|be so;The new API is faster than the old ___.|one|ones|it;Their uptime is higher than ___ of most rivals.|that|those|one;We wanted to join the call, but we ___ not.|could|do|did;Have you submitted your timesheet? Yes, I just ___.|have|did so|do;These laptops are heavier than the newer ___.|ones|one|them;Does she think we're ready? I ___ think so.|don't|am not|haven't;We were asked to test locally and we promptly ___.|did so|done so|made so;Will they extend the free trial? I think ___.|so|it|that one;Has the fix been deployed? Not ___.|yet|so|do so;I prefer the dark theme to the light ___.|one|ones|it;They promised to follow up, and they actually ___.|did|are|do so;These test cases are clearer than the earlier ___.|ones|one|that",
  },
  {
    id: "c2-discourse-hedging",
    level: "C2",
    title: "Hedging & Diplomatic Nuance",
    titleAr: "لغة التحفّظ واللباقة الدبلوماسية في الاجتماعات",
    formula: "tend to / appear to / seem to / arguably / it would appear that / to some extent",
    intro:
      "في مستوى C2، التعبير المباشر الجاف زي «Your plan is wrong» بيقفل الحوار في الشغل! المحترفين بيستخدموا «Hedging» — عبارات ذكية بتخفّف حدة الاعتراض أو الرأي غير المؤكد وتحافظ على الاحترام والموضوعية العلمية، زي «It would appear that this approach may carry some risks».",
    formation: {
      pos: "Arguably, automation is the strongest lever for quality.",
      neg: "That timeline does not appear to be realistic given our capacity.",
      q: "To some extent, the delay seems to have stemmed from unclear requirements.",
    },
    whenToUse: [
      "للاعتراض المهذب في الاجتماعات والـ Code Reviews ومناقشات الرواتب.",
      "لتقديم استنتاجات أو توقعات علمية/إدارية بدون مبالغة أو جزم خاطئ.",
      "لتجنّب الكلمات القطعية زي (always, never, obviously, definitely) عند وجود هامش شك.",
    ],
    examples: [
      { en: "It would seem that the issue stems from a recent config change.", ar: "يبدو أن المشكلة ناتجة عن تعديل أخير في الإعدادات." },
      { en: "While I understand your point, that approach may not scale well.", ar: "رغم تفهّمي لوجهة نظرك، قد لا يتحمّل هذا الأسلوب التوسع جيدًا." },
      { en: "Arguably, clarity matters more than speed in early interviews.", ar: "يمكن القول إن الوضوح أهم من السرعة في المقابلات الأولى." },
    ],
    mistakes: [
      { wrong: "Your estimate is completely wrong.", right: "Your estimate seems somewhat optimistic given our current workload.", why: "اللباقة المهنية تحافظ على العلاقة وتوصّل نفس الفكرة بدقة." },
      { wrong: "This always fixes the bug.", right: "This tends to resolve the bug in most scenarios.", why: "في التقارير التقنية نتجنب الجزم المطلق إلا بدليل شامل." },
    ],
    searchQuery: "hedging language business english شرح بالعربي",
    quiz: "It would ___ that the delay came from the vendor.|appear|appears|appearing;Remote teams ___ to need clearer written updates.|tend|tends|tending;___, communication is the most critical soft skill.|Arguably|Argue|Argued;That timeline does not ___ to be feasible right now.|seem|seems|seeming;To some ___, both approaches solve the same problem.|extent|extend|extra;The drop in traffic may have ___ from the outage.|stemmed|stem|stemming;I'm ___ that option isn't covered under our current plan.|afraid|fear|scared;This approach is ___ less effective for very small teams.|somewhat|some|any;We might want to ___ the scope before committing.|reconsider|reconsidering|reconsidered;It is generally ___ that testing early reduces risk.|accepted|accept|accepting;The new layout seems to ___ user retention slightly.|improve|improves|improving;___ speaking, shorter meetings keep teams sharper.|Broadly|Broad|Broader;That assumption may not ___ in every regional market.|hold|holds|holding;It could be ___ that clearer feedback speeds up growth.|argued|argue|arguing;In all ___, the server update will finish before dawn.|likelihood|likely|liking",
  },
];

const lessons = GRAMMAR_LESSONS;

function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1) || null;
    if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
  } catch {}
  return null;
}

function VideoEmbed({
  video,
  open,
  onToggle,
}: {
  video: { title: string; channel: string; url: string };
  open: boolean;
  onToggle: () => void;
}) {
  const id = getYouTubeId(video.url);
  return (
    <div className="yt-embed-shell">
      <div className="yt-embed-poster">
        <div className="yt-embed-meta">
          <b>🎬 {video.title}</b>
          <small>{video.channel} • يتشغل جوه الموقع بدون ما تطلع منه</small>
        </div>
        <div className="yt-embed-actions">
          {id && (
            <button type="button" className="yt-play-btn" onClick={onToggle}>
              {open ? "إخفاء الفيديو" : "▶ شغّل الفيديو هنا"}
            </button>
          )}
          <a className="btn-ghost" href={video.url} target="_blank" rel="noreferrer" style={{ padding: "0.42rem 0.78rem", borderRadius: "999px", fontSize: "0.82rem", border: "1px solid var(--line)" }}>
            يوتيوب ↗
          </a>
        </div>
      </div>
      {open && id && (
        <div className="yt-embed-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}

const LEGACY_ORDER = [
  "present-simple",
  "present-continuous",
  "auxiliary-verbs",
  "past-simple",
  "future-forms",
  "present-perfect",
  "modal-verbs",
  "first-conditional",
  "passive-voice",
  "causative",
  "mixed-conditionals",
  "inversion",
  "cleft-sentences",
  "subjunctive",
  "c2-participle-clauses",
  "c2-unreal-past",
  "c2-ellipsis-substitution",
  "c2-discourse-hedging",
];

function loadPassedIds(): string[] {
  try {
    const raw = localStorage.getItem("grammar_passed_ids");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === "string");
    }
  } catch {}
  const legacyCount = Math.max(0, Number(localStorage.getItem("grammar") ?? 0));
  if (legacyCount > 0) {
    const migrated = LEGACY_ORDER.slice(0, legacyCount);
    try { localStorage.setItem("grammar_passed_ids", JSON.stringify(migrated)); } catch {}
    return migrated;
  }
  return [];
}

type GrammarProps = {
  initialLessonId?: string | null;
  onConsumeInitial?: () => void;
};

export default function Grammar({ initialLessonId, onConsumeInitial }: GrammarProps = {}) {
  const [passedIds, setPassedIds] = useState<string[]>(loadPassedIds);
  const [readDone, setReadDone] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("grammar_read") ?? "[]"); }
    catch { return []; }
  });
  const [open, setOpen] = useState<number | null>(() => {
    if (!initialLessonId) return null;
    const idx = lessons.findIndex(l => l.id === initialLessonId);
    return idx >= 0 ? idx : null;
  });
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [score, setScore] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [speed, setSpeed] = useSpeechRate();

  useEffect(() => {
    if (!initialLessonId) return;
    const idx = lessons.findIndex(l => l.id === initialLessonId);
    if (idx >= 0) {
      setOpen(idx);
      setPicks({});
      setScore(null);
      setVideoOpen(false);
    }
    onConsumeInitial?.();
  }, [initialLessonId, onConsumeInitial]);

  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
  const passedSet = new Set(passedIds);
  const nextOpenIdx = lessons.findIndex(l => !passedSet.has(l.id));

  const markRead = (id: string) => {
    if (!readDone.includes(id)) {
      const next = [...readDone, id];
      setReadDone(next);
      localStorage.setItem("grammar_read", JSON.stringify(next));
      setToastMsg("أحسنت! خلّصت قراءة الشرح — دلوقتي طبّق في الكويز عشان تثبّت الفهم 💪");
    }
  };

  if (open === null) {
    return (
      <main>
        <div className="page-intro">
          <h2>أكاديمية القواعد المتدرّجة (<span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>A1 → C2</span>)</h2>
          <p>{lessons.length} درسًا شاملًا من التأسيس حتى الاحتراف بدون فجوات! اقرأ الشرح العربي المبسّط ← علّم «خلصت القراءة» ← اجتز الكويز بـ 13 من 15 (85% فأعلى) عشان يفتحلك الدرس اللي بعده. وبعدها اختبر نفسك في تبويب «اختبارات» باختبارات شاملة (30 أو 45 سؤال بدون وقت، نجاح من 85%).</p>
          <p className="progress-line">التقدم: {passedIds.length} / {lessons.length} دروس مجتازة</p>
          <progress value={passedIds.length} max={lessons.length} />
        </div>

        {levels.map(lvl => {
          const group = lessons.map((l, idx) => ({ l, idx })).filter(x => x.l.level === lvl);
          return (
            <section className="level-group" key={lvl}>
              <h3 className="level-title">
                <span className="pill">{lvl}</span>
                <span>
                  {lvl === "A1"
                    ? "المستوى التأسيسي"
                    : lvl === "A2"
                    ? "المستوى الأساسي"
                    : lvl === "B1"
                    ? "المستوى المتوسط"
                    : lvl === "B2"
                    ? "فوق المتوسط (للشغل والإنترفيو)"
                    : lvl === "C1"
                    ? "المستوى المتقدم (C1 — احتراف الإيميلات والمقابلات)"
                    : "مستوى الإتقان (C2 — أسلوب تنفيذي ولباقة دبلوماسية)"}
                </span>
              </h3>
              <div className="lesson-grid">
                {group.map(({ l, idx }) => {
                  const done = passedSet.has(l.id);
                  const locked = !done && nextOpenIdx !== -1 && idx !== nextOpenIdx;
                  return (
                    <button
                      key={l.id}
                      className={`lesson-card ${locked ? "locked" : done ? "done" : "current"}`}
                      disabled={locked}
                      onClick={() => { setOpen(idx); setPicks({}); setScore(null); setVideoOpen(false); }}
                    >
                      <div className="lesson-head">
                        <span>{locked ? "🔒 مقفل" : done ? "✅ مجتاز" : "▶ متاح الآن"}</span>
                        <span className="pill">{l.level}</span>
                      </div>
                      <strong dir="ltr">{l.title}</strong>
                      <small>{l.titleAr}</small>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
        {toastMsg && <Toast onClose={() => setToastMsg(null)}><p>{toastMsg}</p></Toast>}
      </main>
    );
  }

  const lesson = lessons[open];
  const hasRead = readDone.includes(lesson.id);
  const qs = lesson.quiz.split(";").map((s, n) => {
    const [q, right, ...wrong] = s.split("|");
    const options = [right, ...wrong];
    const k = n % options.length;
    return { q, right, options: [...options.slice(k), ...options.slice(0, k)] };
  });

  return (
    <main>
      <article className="box lesson-reader">
        <div className="lesson-topbar">
          <button className="btn-ghost" onClick={() => { setOpen(null); setVideoOpen(false); }}>← رجوع للدروس</button>
          <span className="pill">{lesson.level}</span>
        </div>
        <h2 dir="ltr">{lesson.title}</h2>
        <p className="subtitle">{lesson.titleAr}</p>

        <div className="formula" dir="ltr">{lesson.formula}</div>

        <section className="lesson-sec">
          <h3>الفكرة ببساطة</h3>
          <p>{lesson.intro}</p>
        </section>

        <section className="lesson-sec">
          <h3>التكوين (Formation)</h3>
          <div className="form-grid" dir="ltr">
            <div className="mini ok"><b>+ Positive</b><span>{lesson.formation.pos}</span></div>
            <div className="mini bad"><b>- Negative</b><span>{lesson.formation.neg}</span></div>
            <div className="mini info"><b>? Question</b><span>{lesson.formation.q}</span></div>
          </div>
        </section>

        <section className="lesson-sec">
          <h3>إمتى نستخدم القاعدة؟</h3>
          <ul>{lesson.whenToUse.map(u => <li key={u}>{u}</li>)}</ul>
        </section>

        <section className="lesson-sec">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <h3 style={{ margin: 0 }}>أمثلة عملية من الشغل والحياة (مع نطق بريطاني وأمريكي)</h3>
            <SpeedToggle speed={speed} onChange={setSpeed} />
          </div>
          {lesson.examples.map(ex => (
            <div className="example-card" key={ex.en}>
              <b dir="ltr">{ex.en}</b>
              <span>{ex.ar}</span>
              <div className="inline-audio" dir="ltr">
                <button
                  type="button"
                  className="mini-audio uk"
                  onClick={() => speakOnce(ex.en, "en-GB", speed)}
                  aria-label={`Listen British: ${ex.en}`}
                >
                  UK ▶
                </button>
                <button
                  type="button"
                  className="mini-audio"
                  onClick={() => speakTwice(ex.en, "en-GB", speed)}
                  title="تكرار UK مرتين"
                  aria-label={`Repeat British twice: ${ex.en}`}
                >
                  UK ×2
                </button>
                <button
                  type="button"
                  className="mini-audio us"
                  onClick={() => speakOnce(ex.en, "en-US", speed)}
                  aria-label={`Listen American: ${ex.en}`}
                >
                  US ▶
                </button>
                <button
                  type="button"
                  className="mini-audio"
                  onClick={() => speakTwice(ex.en, "en-US", speed)}
                  title="تكرار US مرتين"
                  aria-label={`Repeat American twice: ${ex.en}`}
                >
                  US ×2
                </button>
              </div>
            </div>
          ))}
        </section>

        <section className="lesson-sec">
          <h3>أشهر الأخطاء (خلي بالك منها!)</h3>
          {lesson.mistakes.map(m => (
            <div className="mistake-card" key={m.wrong}>
              <div className="w" dir="ltr">✗ {m.wrong}</div>
              <div className="r" dir="ltr">✓ {m.right}</div>
              <small>{m.why}</small>
              <div className="inline-audio" dir="ltr">
                <button
                  type="button"
                  className="mini-audio uk"
                  onClick={() => speakOnce(m.right, "en-GB", speed)}
                  aria-label={`Listen correct British: ${m.right}`}
                >
                  UK ▶
                </button>
                <button
                  type="button"
                  className="mini-audio"
                  onClick={() => speakTwice(m.right, "en-GB", speed)}
                  title="تكرار UK مرتين"
                  aria-label={`Repeat correct British twice: ${m.right}`}
                >
                  UK ×2
                </button>
                <button
                  type="button"
                  className="mini-audio us"
                  onClick={() => speakOnce(m.right, "en-US", speed)}
                  aria-label={`Listen correct American: ${m.right}`}
                >
                  US ▶
                </button>
                <button
                  type="button"
                  className="mini-audio"
                  onClick={() => speakTwice(m.right, "en-US", speed)}
                  title="تكرار US مرتين"
                  aria-label={`Repeat correct American twice: ${m.right}`}
                >
                  US ×2
                </button>
              </div>
            </div>
          ))}
        </section>

        <section className="lesson-sec">
          <h3>شرح بالفيديو (اختياري)</h3>
          {lesson.youtube ? (
            <VideoEmbed video={lesson.youtube} open={videoOpen} onToggle={() => setVideoOpen(v => !v)} />
          ) : (
            <div className="yt-embed-shell">
              <div className="yt-embed-poster">
                <div className="yt-embed-meta">
                  <b>🔎 ابحث عن شرح عربي للقاعدة دي على يوتيوب</b>
                  <small>ما بنضيفش لينك فيديو قبل ما نتحقق منه — اضغط للبحث المباشر بأعلى نتائج عربية.</small>
                </div>
                <div className="yt-embed-actions">
                  <a
                    className="yt-play-btn"
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(lesson.searchQuery ?? `${lesson.title} شرح بالعربي`)}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
                  >
                    ابحث على يوتيوب ↗
                  </a>
                </div>
              </div>
            </div>
          )}
        </section>

        <div className="read-check">
          <button
            className={hasRead ? "checked" : "primary"}
            onClick={() => markRead(lesson.id)}
          >
            {hasRead ? "✅ تمام، خلّصت قراءة وفهم الدرس" : "علّم إنك خلّصت قراءة الشرح وابدأ التطبيق"}
          </button>
        </div>
      </article>

      {hasRead ? (() => {
        const passMark = Math.ceil((qs.length * 85) / 100);
        return (
        <form className="box quiz-form" onSubmit={e => {
          e.preventDefault();
          const s = qs.filter((x, n) => picks[n] === x.right).length;
          const pct = Math.round((s / qs.length) * 100);
          setScore(s);
          const name = localStorage.getItem("name") || "بطل";
          if (s >= passMark) {
            if (!passedSet.has(lesson.id)) {
              const next = [...passedIds, lesson.id];
              setPassedIds(next);
              localStorage.setItem("grammar_passed_ids", JSON.stringify(next));
              localStorage.setItem("grammar", String(next.length));
            }
            setToastMsg(
              s === qs.length
                ? `🎉 علامة كاملة ${s}/${qs.length} (100%) يا ${name}! مستوى أسطوري في ${lesson.title}.`
                : `🎉 مبروك يا ${name}! جبت ${s}/${qs.length} (${pct}%) وفتحت الدرس اللي بعده.`
            );
          } else {
            setToastMsg(`ولا يهمك يا ${name}! جبت ${s}/${qs.length} (${pct}%) — راجع الشرح أو شوف فيديو عربي وارجع جرّب تاني (المطلوب ${passMark}/${qs.length} = 85% فأعلى).`);
          }
        }}>
          <h3>تطبيق شامل على الدرس ({qs.length} سؤال — النجاح من {passMark} بنسبة 85% فأعلى)</h3>
          {qs.map((x, n) => (
            <fieldset key={x.q} dir="ltr">
              <legend>{n + 1}. {x.q}</legend>
              {x.options.map(o => (
                <label key={o} className={picks[n] === o ? "picked" : ""}>
                  <input type="radio" name={`q${n}`} required checked={picks[n] === o}
                    onChange={() => { setPicks({ ...picks, [n]: o }); setScore(null); }} />
                  <span>{o}</span>
                </label>
              ))}
              {score !== null && (picks[n] === x.right ? <span className="mark ok"> ✅ صح</span> : <span className="mark bad"> ❌ الصح: {x.right}</span>)}
            </fieldset>
          ))}
          <button type="submit" className="primary">صحّح الاختبار</button>

          {score !== null && score >= passMark && (
            <div className="result-box ok">
              <p><b>{score} من {qs.length} ({Math.round((score / qs.length) * 100)}%)</b> — ممتاز! الدرس اللي بعده اتفتح لك 🎉</p>
              {(() => {
                const target = lessons.findIndex(l => l.id !== lesson.id && !passedSet.has(l.id));
                const nextIdx = target !== -1 ? target : open < lessons.length - 1 ? open + 1 : -1;
                return nextIdx !== -1 ? (
                  <button type="button" onClick={() => { setOpen(nextIdx); setPicks({}); setScore(null); setVideoOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                    ادخل على الدرس التالي ←
                  </button>
                ) : null;
              })()}
            </div>
          )}

          {score !== null && score < passMark && (
            <div className="result-box warn">
              <p><b>{score} من {qs.length} ({Math.round((score / qs.length) * 100)}%)</b> — محتاج {passMark} (85% فأعلى) عشان تعدّي. راجع الشرح فوق أو استعين بشرح عربي وبعدين جرّب تاني:</p>
              {lesson.youtube ? (
                <VideoEmbed video={lesson.youtube} open={videoOpen} onToggle={() => setVideoOpen(v => !v)} />
              ) : (
                <a
                  className="yt-play-btn"
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(lesson.searchQuery ?? `${lesson.title} شرح بالعربي`)}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", marginTop: "0.4rem" }}
                >
                  🔎 ابحث عن شرح عربي على يوتيوب ↗
                </a>
              )}
            </div>
          )}
        </form>
        );
      })() : (
        <div className="box" style={{ textAlign: "center" }}>
          <p>اقرأ الشرح اللي فوق واضغط <b>«علّم إنك خلّصت قراءة الشرح»</b> عشان يفتحلك كويز التطبيق ({qs.length} سؤالًا — النجاح من {Math.ceil((qs.length * 85) / 100)} بنسبة 85% فأعلى).</p>
        </div>
      )}

      {toastMsg && <Toast onClose={() => setToastMsg(null)}><p>{toastMsg}</p></Toast>}
    </main>
  );
}
