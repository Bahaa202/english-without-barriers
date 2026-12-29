import { useState } from "react";
import { SpeedToggle, speakOnce, speakTwice, useSpeechRate } from "./speechRate";

type Example = { word: string; tip: string; ipaUk?: string; ipaUs?: string };
type PronLesson = {
  id: string;
  title: string;
  badge: string;
  summary: string;
  howTo: string[];
  examples: Example[];
};

const LESSONS: PronLesson[] = [
  {
    id: "p-b",
    title: "الفرق بين P و B (أشهر غلطة عند المصريين)",
    badge: "أساسي جدًا",
    summary:
      "في العربي معندناش صوت /p/ الهوائي، فناس كتير بتنطق paper زي baber أو support زي subbort. في الإنترفيو الفرق ده بيغيّر معنى الكلمة تمامًا وبيبان فورًا!",
    howTo: [
      "حط إيدك قدّام بُقك وقول P: لازم تحس نفخة هوا واضحة جدًا (زي ما بتنفخ شمعة خفيفة).",
      "جرّب B بنفس المكان: مفيش نفخة هوا قوية، بس في اهتزاز واضح في الحنجرة (أحبالك الصوتية).",
    ],
    examples: [
      { word: "pay / bay", tip: "يدفع / خليج — اسمع النفخة في أول pay", ipaUk: "/peɪ/ · /beɪ/" },
      { word: "park / bark", tip: "يركن / نباح", ipaUk: "/pɑːk/ · /bɑːk/", ipaUs: "/pɑːrk/ · /bɑːrk/" },
      { word: "price", tip: "سعر — مهم جدًا في المبيعات", ipaUk: "/praɪs/" },
      { word: "support", tip: "دعم — ركّز على النفخة في الـ p الأولى", ipaUk: "/səˈpɔːt/", ipaUs: "/səˈpɔːrt/" },
    ],
  },
  {
    id: "f-v",
    title: "الفرق بين F و V",
    badge: "أساسي جدًا",
    summary:
      "العربي فيه (ف) بس معندوش (ڤ). لما تقول safe بدل save أو ferry بدل very المعنى بيتغير خالص قدام العميل الأجنبي.",
    howTo: [
      "الأسنان الفوقانية بتلمس الشفة السفلية في الصوتين بنفس الوضع بالظبط.",
      "في F: هوا فقط بدون صوت من الحنجرة. في V: شغّل صوتك واهتزاز الحنجرة مع نفس اللمسة.",
    ],
    examples: [
      { word: "fast / vast", tip: "سريع / واسع جدًا", ipaUk: "/fɑːst/ · /vɑːst/", ipaUs: "/fæst/ · /væst/" },
      { word: "safe / save", tip: "آمن / يحفظ — قارن آخر صوت", ipaUk: "/seɪf/ · /seɪv/" },
      { word: "very", tip: "جدًا — مش ferry!", ipaUk: "/ˈver.i/" },
      { word: "interview", tip: "مقابلة عمل — ركّز على صوت v", ipaUk: "/ˈɪn.tə.vjuː/", ipaUs: "/ˈɪn.t̬ɚ.vjuː/" },
    ],
  },
  {
    id: "th",
    title: "صوت TH: ث (/θ/) و ذ (/ð/)",
    badge: "مفتاح الأكسنت",
    summary:
      "كتير مننا بينطق think زي sink وthis زي zis. السر إنك تطّلع طرف لسانك سنة بسيطة بين الأسنان، زي (ث) و(ذ) في اللغة العربية الفصحى بالظبط!",
    howTo: [
      "لصوت /θ/ (ث): think, three, thank you, month — هوا ناعم بدون اهتزاز.",
      "لصوت /ð/ (ذ): this, that, they, there, weather — مع اهتزاز الحنجرة.",
    ],
    examples: [
      { word: "thank you", tip: "ثانك يو (مش سانك يو!)", ipaUk: "/ˈθæŋk juː/" },
      { word: "three", tip: "رقم 3 (ثري — مش تري ومش سري)", ipaUk: "/θriː/" },
      { word: "this", tip: "ذِس (مش زِس)", ipaUk: "/ðɪs/" },
      { word: "there", tip: "ذير", ipaUk: "/ðeə/", ipaUs: "/ðer/" },
    ],
  },
  {
    id: "uk-us-r",
    title: "فرق UK و US: حرف الـ R",
    badge: "UK vs US",
    summary:
      "أوضح فرق بين اللهجة البريطانية والأمريكية هو حرف الـ r في آخر الكلمة أو قبل حرف ساكن. في الأمريكية بننطقه دايمًا بوضوح، وفي البريطانية غالبًا بنسيبه خفيف أو مش بيتنطق!",
    howTo: [
      "لو بتتدرّب على الأمريكية (US): لفّ طرف لسانك لفوق شوية من غير ما يلمس سقف الحلق.",
      "لو بتتدرّب على البريطانية (UK): مدّ الحركة اللي قبل الـ r وخلي النهاية ناعمة.",
    ],
    examples: [
      { word: "customer", tip: "عميل — اسمع آخر الكلمة بين UK و US", ipaUk: "/ˈkʌs.tə.mə/", ipaUs: "/ˈkʌs.tə.mɚ/" },
      { word: "server", tip: "سيرفر", ipaUk: "/ˈsɜː.və/", ipaUs: "/ˈsɝː.vɚ/" },
      { word: "manager", tip: "مدير", ipaUk: "/ˈmæn.ɪ.dʒə/", ipaUs: "/ˈmæn.ə.dʒɚ/" },
      { word: "order", tip: "طلب", ipaUk: "/ˈɔː.də/", ipaUs: "/ˈɔːr.dɚ/" },
    ],
  },
  {
    id: "flap-t",
    title: "الـ Flap T في الأكسنت الأمريكية",
    badge: "US Accent",
    summary:
      "لما حرف t ييجي بين صوتين متحركين (زي water أو meeting)، الأمريكان بينطقوه بسرعة خفيفة أقرب لـ d ناعمة أو (ر) سريعة، عشان كده الكلام الأمريكي بيبدو سلس وسريع!",
    howTo: [
      "في البريطانية (UK): انطق الـ t واضحة ومحددة (wɔː-tə).",
      "في الأمريكية (US): المس سقف الحلق بطرف لسانك لمسة خاطفة (wɑː-dɚ).",
    ],
    examples: [
      { word: "water", tip: "أشهر مثال في العالم!", ipaUk: "/ˈwɔː.tə/", ipaUs: "/ˈwɑː.t̬ɚ/" },
      { word: "meeting", tip: "اجتماع", ipaUk: "/ˈmiː.tɪŋ/", ipaUs: "/ˈmiː.t̬ɪŋ/" },
      { word: "better", tip: "أفضل", ipaUk: "/ˈbet.ə/", ipaUs: "/ˈbet̬.ɚ/" },
      { word: "data", tip: "بيانات — مهم في الـ IT", ipaUk: "/ˈdeɪ.tə/", ipaUs: "/ˈdeɪ.t̬ə/" },
    ],
  },
  {
    id: "ed-endings",
    title: "نطق نهاية -ed في الماضي (تلات أصوات!)",
    badge: "مهم للإنترفيو",
    summary:
      "أوعى تنطق كل الأفعال الماضية بـ «إد» في الآخر (زي worked = ووركيد ❌)! نهاية -ed ليها 3 أصوات بس حسب آخر حرف قبلها.",
    howTo: [
      "/t/ (ت خفيفة): بعد الأصوات المهموسة (k, p, f, s, sh, ch) → worked, fixed, launched.",
      "/d/ (د خفيفة): بعد باقي الأصوات المجهورة وحروف العلة → called, solved, improved.",
      "/ɪd/ (إِد): فقط لو الفعل أصلًا بينتهي بـ t أو d → updated, started, escalated.",
    ],
    examples: [
      { word: "fixed", tip: "تُنطق /fɪkst/ (مقطع واحد بس!)", ipaUk: "/fɪkst/" },
      { word: "worked", tip: "تُنطق /wɜːkt/ مش ووركيد", ipaUk: "/wɜːkt/", ipaUs: "/wɝːkt/" },
      { word: "resolved", tip: "تُنطق /rɪˈzɒlvd/ بدال ناعمة", ipaUk: "/rɪˈzɒlvd/", ipaUs: "/rɪˈzɑːlvd/" },
      { word: "updated", tip: "تُنطق /ʌpˈdeɪ.tɪd/ لأنها تنتهي بـ t", ipaUk: "/ʌpˈdeɪ.tɪd/" },
    ],
  },
  {
    id: "silent-letters",
    title: "الحروف الصامتة اللي ما بتتنطقش",
    badge: "شائعة جدًا",
    summary:
      "الفرق بين الكتابة والنطق في الإنجليزي بيخلي ناس كتير تغلط في كلمات شغل يومية زي answer وreceipt وknowledge.",
    howTo: [
      "في answer: حرف w صامت تمامًا.",
      "في receipt: حرف p صامت!",
      "في knowledge وknow: حرف k صامت! وفي design: حرف g صامت!",
      "في listen: حرف t صامت! وفي debt وdoubt: حرف b صامت!",
    ],
    examples: [
      { word: "answer", tip: "الـ w صامتة تمامًا", ipaUk: "/ˈɑːn.sə/", ipaUs: "/ˈæn.sɚ/" },
      { word: "receipt", tip: "إيصال — الـ p صامتة!", ipaUk: "/rɪˈsiːt/" },
      { word: "schedule", tip: "فرق شهير: UK ش / US سك", ipaUk: "/ˈʃed.juːl/", ipaUs: "/ˈskedʒ.uːl/" },
      { word: "knowledge", tip: "الـ k صامتة", ipaUk: "/ˈnɒl.ɪdʒ/", ipaUs: "/ˈnɑː.lɪdʒ/" },
    ],
  },
  {
    id: "word-stress",
    title: "التشديد (Word Stress) — سر الفهم من أول مرة",
    badge: "احترافي",
    summary:
      "لو شدّدت على المقطع الصح في الكلمة، الأجنبي هيفهمك فورًا حتى لو في حرف بسيط مش مثالي. التشديد معناه إن مقطع واحد بيتقال أعلى وأطول وأوضح شوية.",
    howTo: [
      "الأسماء من مقطعين غالبًا التشديد على الأول: REcord (سجل)، PROject (مشروع)، CONtract (عقد).",
      "الأفعال من نفس الشكل غالبًا التشديد على التاني: reCORD (يسجّل)، proJECT (يتوقع).",
      "كلمات زي develop وdevelopment: التشديد بيتحرك! (de-VEL-op).",
    ],
    examples: [
      { word: "development", tip: "de-VEL-op-ment (المقطع التاني)", ipaUk: "/dɪˈvel.əp.mənt/" },
      { word: "interview", tip: "IN-ter-view (المقطع الأول)", ipaUk: "/ˈɪn.tə.vjuː/", ipaUs: "/ˈɪn.t̬ɚ.vjuː/" },
      { word: "opportunity", tip: "op-por-TU-ni-ty (المقطع التالت)", ipaUk: "/ˌɒp.əˈtʃuː.nə.ti/", ipaUs: "/ˌɑː.pɚˈtuː.nə.t̬i/" },
      { word: "infrastructure", tip: "IN-fra-struc-ture (الأول)", ipaUk: "/ˈɪn.frə.strʌk.tʃə/", ipaUs: "/ˈɪn.frə.strʌk.tʃɚ/" },
    ],
  },
  {
    id: "schwa-weak",
    title: "صوت الـ Schwa (/ə/) والـ Weak Forms — سر السرعة الطبيعية",
    badge: "طلاقة",
    summary:
      "صوت /ə/ هو أكثر صوت متكرر في الإنجليزي كله! أي حرف علة مش مشدّد بيتحول غالبًا لـ «أه» خفيفة وسريعة جدًا (زي أول a في about). لو نطقت كل كلمة قصيرة بقوة، كلامك هيبان متقطع وروبوتي!",
    howTo: [
      "كلمات الربط القصيرة (to, for, of, at, can) بتتنطق خفيفة وسريعة جوه الجملة: to → /tə/، for → /fə/.",
      "رخّي الفك واللسان تمامًا وطلّع صوت قصير محايد جدًا من نص الفم.",
      "تشديدك على الكلمات المهمة (الأسماء والأفعال) وإرخاء الكلمات القصيرة بيخلّي إنجليزيتك طبيعية فورًا!",
    ],
    examples: [
      { word: "about", tip: "أَ-باوت (الـ a الأولى خفيفة جدًا)", ipaUk: "/əˈbaʊt/" },
      { word: "support", tip: "سَ-پُورت (الـ u مش مضمومة بقوة!)", ipaUk: "/səˈpɔːt/", ipaUs: "/səˈpɔːrt/" },
      { word: "a cup of tea", tip: "بتتلصق بسرعة: أَ كَپ أَڤ تِي", ipaUk: "/ə ˈkʌp əv ˈtiː/" },
      { word: "ready to go", tip: "to خفيفة: رِيدِي تَ جُو", ipaUk: "/ˈred.i tə ˈɡəʊ/", ipaUs: "/ˈred.i tə ˈɡoʊ/" },
    ],
  },
  {
    id: "linking",
    title: "وصل الكلام (Connected Speech & Linking)",
    badge: "استماع + طلاقة",
    summary:
      "ليه لما تسمع أجنبي بتحس إنه بيتكلم بسرعة رهيبة مع إنك عارف الكلمات؟ عشان هو بيوصل آخر حرف ساكن في كلمة بأول حرف متحرك في الكلمة اللي بعدها كأنهم كلمة واحدة!",
    howTo: [
      "ساكن + متحرك: ادمجهم فورًا → check it out = che-ki-tout، an email = a-nemail.",
      "لو نفس الصوت الساكن اتكرر بين كلمتين: انطقه مرة واحدة مطوّلة شوية → best time = bes-time.",
      "مفيش داعي توقف بين كل كلمة والتانية — اتدرّب على نطق الجملة في نفَس واحد سلس.",
    ],
    examples: [
      { word: "check it out", tip: "تْشِـكِـت آوت (كلمة واحدة)", ipaUk: "/ˈtʃek ɪt ˈaʊt/" },
      { word: "turn it off", tip: "تِـرْنِـت أوف", ipaUk: "/ˈtɜːn ɪt ˈɒf/", ipaUs: "/ˈtɝːn ɪt ˈɑːf/" },
      { word: "hold on", tip: "هُولْـدُون", ipaUk: "/ˈhəʊld ˈɒn/", ipaUs: "/ˈhoʊld ˈɑːn/" },
      { word: "next time", tip: "الـ t بتندمج: نِكس-تَايم", ipaUk: "/ˈnekst ˈtaɪm/" },
    ],
  },
  {
    id: "sh-ch-j",
    title: "الفرق بين /ʃ/ (ش) و /tʃ/ (تش) و /dʒ/ (دج)",
    badge: "دقة النطق",
    summary:
      "ناس كتير بتخلط بين share وchair أو cash وcatch أو بين ج/دج. الفرق الصغير ده بيوضح احترافيتك جدًا في عروض البيزنس ومكالمات العملاء!",
    howTo: [
      "/ʃ/ (ش مستمرة): هواء ناعم وممتد → share, ship, cash, issue.",
      "/tʃ/ (تش مقطوعة): المس طرف اللسان سقف الحلق واقطعه فورًا → chair, chip, catch, launch.",
      "/dʒ/ (دج مجهورة): نفس وضع /tʃ/ لكن باهتزاز واضح في الحنجرة → job, project, manager.",
    ],
    examples: [
      { word: "share / chair", tip: "يشارك / كرسي — ركّز على وقفة البداية", ipaUk: "/ʃeə/ · /tʃeə/", ipaUs: "/ʃer/ · /tʃer/" },
      { word: "cash / catch", tip: "كاش / يمسك", ipaUk: "/kæʃ/ · /kætʃ/" },
      { word: "cheap / jeep", tip: "رخيص / جيب — هوا فقط مقابل اهتزاز", ipaUk: "/tʃiːp/ · /dʒiːp/" },
      { word: "project", tip: "پـرُودجِكت (دج واضحة)", ipaUk: "/ˈprɒdʒ.ekt/", ipaUs: "/ˈprɑːdʒ.ekt/" },
    ],
  },
  {
    id: "uk-us-vowels",
    title: "فروق الحركات بين UK و US (can't و ask و process)",
    badge: "UK vs US",
    summary:
      "في كلمات مشهورة جدًا بتلخبط حتى المستويات المتقدمة لأن نطق حرف العلة أو حرف كامل بيختلف بين البريطاني والأمريكي — وأشهرها الفرق بين can (أقدر) وcan't (مقدرش)!",
    howTo: [
      "في البريطانية (UK): ask, fast, bath, can't بصوت /ɑː/ الطويل العميق (أَااسك، كانت).",
      "في الأمريكية (US): نفس الكلمات بصوت /æ/ العريض المسطّح (آسك، كآنت) — الفرق في الجملة إن can't بتتقال أطول وأشد من can.",
      "اختار أكسنت واحدة تتكلم بيها باتساق، وافهم التانية عشان السمع!",
    ],
    examples: [
      { word: "can't", tip: "UK بصوت آ عميق / US بصوت æ واضح", ipaUk: "/kɑːnt/", ipaUs: "/kænt/" },
      { word: "ask", tip: "يسأل — أوضح فرق يومي في الاجتماعات", ipaUk: "/ɑːsk/", ipaUs: "/æsk/" },
      { word: "process", tip: "عملية — UK /əʊ/ قصير / US /ɑː/", ipaUk: "/ˈprəʊ.ses/", ipaUs: "/ˈprɑː.ses/" },
      { word: "privacy", tip: "خصوصية — UK /ɪ/ / US /aɪ/", ipaUk: "/ˈprɪv.ə.si/", ipaUs: "/ˈpraɪ.və.si/" },
    ],
  },
];

function cleanPronText(text: string): string {
  return text.replace(/\s*\/\s*/g, ", ");
}

export default function Pronunciation() {
  const [speed, setSpeed] = useSpeechRate();
  const [doneIds, setDoneIds] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("pron_done") ?? "[]"); }
    catch { return []; }
  });

  const toggleDone = (id: string) => {
    const next = doneIds.includes(id) ? doneIds.filter(x => x !== id) : [...doneIds, id];
    setDoneIds(next);
    localStorage.setItem("pron_done", JSON.stringify(next));
  };

  return (
    <main>
      <div className="page-intro">
        <h2>دروس النطق والأكسنت للمتحدث العربي (UK vs US)</h2>
        <p>{LESSONS.length} {LESSONS.length >= 11 ? "قاعدة" : "قواعد"} نطق عملية تعالج أشهر الأخطاء اللي بتوقع الشباب في الإنترفيو. اضغط <b>UK</b> أو <b>US</b>، اختار السرعة أو التكرار <b>×2</b>، وكرّر بصوت عالي ورا النطق.</p>
        <div className="tools" style={{ marginBlock: "0.75rem 0" }}>
          <SpeedToggle speed={speed} onChange={setSpeed} />
          <span className="pill">مكتمل: {doneIds.length} من {LESSONS.length}</span>
        </div>
        <progress value={doneIds.length} max={LESSONS.length} style={{ marginTop: "0.6rem" }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {LESSONS.map(l => {
          const isDone = doneIds.includes(l.id);
          return (
            <section key={l.id} className="box" style={{ marginBottom: 0 }}>
              <div className="lesson-topbar">
                <span className="pill">{l.badge}</span>
                <button className={`btn-ghost ${isDone ? "checked" : ""}`} onClick={() => toggleDone(l.id)}>
                  {isDone ? "✅ اتدرّبت عليه" : "علّم إنك اتدرّبت"}
                </button>
              </div>
              <h3>{l.title}</h3>
              <p style={{ color: "var(--ink)" }}>{l.summary}</p>
              <ul style={{ margin: "0.5rem 0 0.85rem", paddingInlineStart: "1.25rem", fontSize: "0.92rem" }}>
                {l.howTo.map(h => <li key={h}>{h}</li>)}
              </ul>
              <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 15rem), 1fr))" }}>
                {l.examples.map(ex => {
                  const spoken = cleanPronText(ex.word);
                  return (
                    <div key={ex.word} className="example-card" style={{ marginBottom: 0 }}>
                      <strong dir="ltr" style={{ fontSize: "1.05rem" }}>{ex.word}</strong>
                      <small style={{ color: "var(--muted)" }}>{ex.tip}</small>
                      {(ex.ipaUk || ex.ipaUs) && (
                        <small dir="ltr" style={{ fontFamily: "ui-monospace, monospace", opacity: 0.8 }}>
                          {ex.ipaUk ? `UK ${ex.ipaUk}` : ""}{ex.ipaUs ? ` · US ${ex.ipaUs}` : ""}
                        </small>
                      )}
                      <div className="inline-audio" dir="ltr" style={{ marginTop: "0.35rem" }}>
                        <button
                          type="button"
                          className="mini-audio uk"
                          onClick={() => speakOnce(spoken, "en-GB", speed)}
                        >
                          UK ▶
                        </button>
                        <button
                          type="button"
                          className="mini-audio"
                          title="تكرار UK مرتين"
                          onClick={() => speakTwice(spoken, "en-GB", speed)}
                        >
                          UK ×2
                        </button>
                        <button
                          type="button"
                          className="mini-audio us"
                          onClick={() => speakOnce(spoken, "en-US", speed)}
                        >
                          US ▶
                        </button>
                        <button
                          type="button"
                          className="mini-audio"
                          title="تكرار US مرتين"
                          onClick={() => speakTwice(spoken, "en-US", speed)}
                        >
                          US ×2
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
