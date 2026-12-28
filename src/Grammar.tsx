import { useState } from "react";
import Toast from "./Toast";

type Lesson = {
  id: string;
  level: "A1" | "A2" | "B1" | "B2";
  title: string;
  titleAr: string;
  formula: string;
  intro: string;
  formation: { pos: string; neg: string; q: string };
  whenToUse: string[];
  examples: { en: string; ar: string }[];
  mistakes: { wrong: string; right: string; why: string }[];
  youtube: { title: string; channel: string; url: string };
  quiz: string;
};

const lessons: Lesson[] = [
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
    quiz: "He ___ in IT.|works|work|working;They ___ in Cairo.|live|lives|living;She ___ like coffee.|doesn't|don't|isn't;___ you speak English?|Do|Does|Are;___ he work here?|Does|Do|Is;We ___ a meeting every Monday.|have|has|having;The server ___ at night.|restarts|restart|restarting;I ___ know.|don't|doesn't|am not;My manager ___ emails daily.|sends|send|sending;He doesn't ___ here.|work|works|working",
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
    quiz: "I ___ an email right now.|am writing|write|writes;Look! The server ___ again.|is restarting|restarts|restart;They ___ from home this week.|are working|work|working;___ she speaking with the client?|Is|Does|Do;We ___ studying French now.|aren't|don't|doesn't;I ___ your help right now.|need|am needing|needs;He is ___ a meeting.|joining|join|joins;___ you watching the video?|Are|Do|Is;My colleague ___ the bug at the moment.|is fixing|fix|fixed;She isn't ___ today.|coming|come|comes",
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
    quiz: "___ you ready for the call?|Are|Do|Have;___ she work in marketing?|Does|Is|Has;I ___ agree with that point.|don't|am not|haven't;___ you ever used Linux?|Have|Do|Are;They ___ happy with the result.|are|do|have;___ he call the client yesterday?|Did|Was|Has;We ___ finished the report yet.|haven't|don't|aren't;___ you like working in a team?|Do|Are|Have;The manager ___ not at the office.|is|does|has;___ she finished her shift?|Has|Does|Is",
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
    quiz: "I ___ the bug yesterday.|fixed|fix|fixing;She ___ the email last night.|sent|send|sends;We ___ to Alex last year.|went|go|gone;Did you ___ him?|call|called|calls;He didn't ___.|come|came|comes;They ___ the app last week.|launched|launch|launching;I ___ busy yesterday.|was|were|am;You ___ late yesterday.|were|was|be;___ she finish?|Did|Does|Was;The client ___ a refund yesterday.|requested|request|requesting",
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
    quiz: "I ___ send you the quote right now.|will|am going|going;She ___ study programming next month (planned).|is going to|will to|goes to;We ___ forget your support.|won't|don't|aren't;___ you help me with this ticket?|Will|Do|Are;They ___ to launch next week.|are going|will|going;I promise I ___ be on time.|will|am|go;He ___ take the exam soon.|is going to|will to|are going;The phone is ringing! I ___ answer it.|will|am going to|going to;Are you ___ apply for that role?|going to|will|go;She will ___ the report tomorrow.|finish|finishes|to finish",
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
    quiz: "I have ___ the report.|finished|finish|finishing;She ___ worked here since 2024.|has|have|is;We have ___ the email.|sent|send|sending;I have lived here ___ three years.|for|since|from;He has worked here ___ May.|since|for|during;___ you ever used Linux?|Have|Has|Did;They ___ not replied yet.|have|has|are;She has ___ to Dubai twice.|been|be|being;I ___ him yesterday.|saw|have seen|seen;The team has ___ the issue.|fixed|fix|fixes",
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
    quiz: "___ you repeat the question, please?|Could|Are|Do;She ___ speak three languages.|can|cans|can to;You ___ check the logs first.|should|shoulds|should to;I ___ be a few minutes late.|might|am might|mights;___ I have your order number?|May|Do|Am;He must ___ on time.|arrive|arrives|to arrive;You ___ share your password with anyone.|shouldn't|don't should|aren't;___ you like to start next week?|Would|Do|Have;They ___ fix it without access.|can't|don't can|aren't;She might ___ the job offer.|accept|accepts|accepting",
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
    quiz: "If you ___ now, we will ship today.|order|will order|ordered;She will help if you ___ her.|ask|will ask|asked;If the server ___, we will restart it.|crashes|will crash|crashed;We ___ give a refund if it's damaged.|will|would|are;If he ___ study, he won't pass.|doesn't|won't|didn't;If you pay annually, you ___ 20%.|will save|saved|saving;What ___ happen if we delay?|will|does|is;If I get the job, I ___ move to Cairo.|will|would|am;Call me if you ___ any problem.|have|will have|had;If the client agrees, we ___ start Monday.|can|could|did",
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
    quiz: "Your refund has been ___.|processed|process|processing;The email ___ yesterday.|was sent|sent|is send;The server is ___ right now.|being updated|updating|update;English ___ around the world.|is spoken|speaks|spoken;The bug ___ by the senior team.|was fixed|fixed|is fix;The report will be ___ tomorrow.|shared|share|sharing;Has the order ___ yet?|been shipped|shipped|shipping;The error ___ yesterday (no passive!).|happened|was happened|is happened;Passwords must be ___ regularly.|changed|change|changing;All tickets are ___ within 24 hours.|answered|answer|answering",
  },
];

export default function Grammar() {
  const [passed, setPassed] = useState(() => Number(localStorage.getItem("grammar") ?? 0));
  const [readDone, setReadDone] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("grammar_read") ?? "[]"); }
    catch { return []; }
  });
  const [open, setOpen] = useState<number | null>(null);
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [score, setScore] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const levels = ["A1", "A2", "B1", "B2"] as const;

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
          <h2>أكاديمية القواعد المتدرّجة (A1 → B2)</h2>
          <p>اقرأ الشرح العربي المبسّط ← علّم «خلصت القراءة» ← اجتز الكويز بـ 7 من 10 عشان يفتحلك الدرس اللي بعده. لو وقعت، الرفيق هيرشحلك فيديو عربي موثوق يشرحها لك.</p>
          <p className="progress-line">التقدم: {Math.min(passed, lessons.length)} / {lessons.length} دروس مجتازة</p>
          <progress value={Math.min(passed, lessons.length)} max={lessons.length} />
        </div>

        {levels.map(lvl => {
          const group = lessons.map((l, idx) => ({ l, idx })).filter(x => x.l.level === lvl);
          return (
            <section className="level-group" key={lvl}>
              <h3 className="level-title">
                <span className="pill">{lvl}</span>
                <span>
                  {lvl === "A1" ? "المستوى التأسيسي" : lvl === "A2" ? "المستوى الأساسي" : lvl === "B1" ? "المستوى المتوسط" : "فوق المتوسط (للشغل والإنترفيو)"}
                </span>
              </h3>
              <div className="lesson-grid">
                {group.map(({ l, idx }) => {
                  const locked = idx > passed;
                  const done = idx < passed;
                  return (
                    <button
                      key={l.id}
                      className={`lesson-card ${locked ? "locked" : done ? "done" : "current"}`}
                      disabled={locked}
                      onClick={() => { setOpen(idx); setPicks({}); setScore(null); }}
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
          <button className="btn-ghost" onClick={() => setOpen(null)}>← رجوع للدروس</button>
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
          <h3>أمثلة عملية من الشغل والحياة</h3>
          {lesson.examples.map(ex => (
            <div className="example-card" key={ex.en}>
              <b dir="ltr">{ex.en}</b>
              <span>{ex.ar}</span>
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
            </div>
          ))}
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

      {hasRead ? (
        <form className="box quiz-form" onSubmit={e => {
          e.preventDefault();
          const s = qs.filter((x, n) => picks[n] === x.right).length;
          setScore(s);
          const name = localStorage.getItem("name") || "بطل";
          if (s >= 7) {
            if (open >= passed) {
              localStorage.setItem("grammar", String(open + 1));
              setPassed(open + 1);
            }
            setToastMsg(
              s === 10
                ? `🎉 علامة كاملة 10/10 يا ${name}! مستوى أسطوري في ${lesson.title}.`
                : `🎉 مبروك يا ${name}! جبت ${s}/10 وفتحت الدرس اللي بعده.`
            );
          } else {
            setToastMsg(`ولا يهمك يا ${name}! جبت ${s}/10 — شوف الفيديو العربي المرشّح تحت الكويز وارجع جرّب تاني.`);
          }
        }}>
          <h3>تطبيق سريع (10 أسئلة — النجاح من 7)</h3>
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

          {score !== null && score >= 7 && (
            <div className="result-box ok">
              <p><b>{score} من 10</b> — ممتاز! الدرس اللي بعده اتفتح لك 🎉</p>
              {open < lessons.length - 1 && (
                <button type="button" onClick={() => { setOpen(open + 1); setPicks({}); setScore(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                  ادخل على الدرس التالي ←
                </button>
              )}
            </div>
          )}

          {score !== null && score < 7 && (
            <div className="result-box warn">
              <p><b>{score} من 10</b> — محتاج 7 عشان تعدّي. راجع الشرح فوق أو اسمع الفيديو ده بالعربي وبعدين جرّب تاني:</p>
              <a className="yt-card" href={lesson.youtube.url} target="_blank" rel="noreferrer">
                <div>
                  <b>▶ {lesson.youtube.title}</b>
                  <small>{lesson.youtube.channel}</small>
                </div>
                <span>افتح على يوتيوب ←</span>
              </a>
            </div>
          )}
        </form>
      ) : (
        <div className="box" style={{ textAlign: "center" }}>
          <p>اقرأ الشرح اللي فوق واضغط <b>«علّم إنك خلّصت قراءة الشرح»</b> عشان يفتحلك كويز التطبيق (10 أسئلة).</p>
        </div>
      )}

      {toastMsg && <Toast onClose={() => setToastMsg(null)}><p>{toastMsg}</p></Toast>}
    </main>
  );
}
