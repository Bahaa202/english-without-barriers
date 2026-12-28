import { useState } from "react";

const lessons = [
  { title: "Present Simple",
    text: ["بنستخدمه للعادات والحقائق والشغل الثابت. مثال: I work in sales.",
      "مع he / she / it الفعل بياخد s: She works.", "النفي: don't / doesn't + المصدر.",
      "السؤال: Do / Does + الفاعل + المصدر.", "الصح: He doesn't work، مش He doesn't works."],
    quiz: "He ___ in IT.|works|work|working;They ___ in Cairo.|live|lives|living;She ___ like coffee.|doesn't|don't|isn't;___ you speak English?|Do|Does|Are;___ he work here?|Does|Do|Is;We ___ a meeting every Monday.|have|has|having;The server ___ at night.|restarts|restart|restarting;I ___ know.|don't|doesn't|am not;My manager ___ emails daily.|sends|send|sending;He doesn't ___ here.|work|works|working" },
  { title: "Past Simple",
    text: ["لحدث خلص في وقت معروف: yesterday, last week.", "الأفعال العادية بتاخد ed: fix → fixed.",
      "الشاذة بتتحفظ: go → went, send → sent.", "النفي والسؤال بـ did والفعل يرجع للمصدر.",
      "الصح: I didn't go، مش I didn't went."],
    quiz: "I ___ the bug yesterday.|fixed|fix|fixing;She ___ the email last night.|sent|send|sends;We ___ to Alex last year.|went|go|gone;Did you ___ him?|call|called|calls;He didn't ___.|come|came|comes;They ___ the app last week.|launched|launch|launching;I ___ busy yesterday.|was|were|am;You ___ late yesterday.|were|was|be;___ she finish?|Did|Does|Was;The client ___ a refund yesterday.|requested|request|requesting" },
  { title: "Present Perfect",
    text: ["have / has + التصريف التالت.", "لخبرة أو حاجة أثرها موجود دلوقتي: I have finished the task.",
      "مع for للمدة، و since لنقطة البداية.", "مع he / she / it بنستخدم has.",
      "لو ذكرت وقت خلص زي yesterday استخدم الماضي البسيط."],
    quiz: "I have ___ the report.|finished|finish|finishing;She ___ worked here since 2024.|has|have|is;We have ___ the email.|sent|send|sending;I have lived here ___ three years.|for|since|from;He has worked here ___ May.|since|for|during;___ you ever used Linux?|Have|Has|Did;They ___ not replied yet.|have|has|are;She has ___ to Dubai twice.|been|be|being;I ___ him yesterday.|saw|have seen|seen;The team has ___ the issue.|fixed|fix|fixes" },
];

export default function Grammar() {
  const [passed, setPassed] = useState(() => Number(localStorage.getItem("grammar") ?? 0));
  const [open, setOpen] = useState<number | null>(null);
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [score, setScore] = useState<number | null>(null);

  if (open === null)
    return (
      <main>
        {lessons.map((l, i) => (
          <div className="box" key={l.title}>
            <button disabled={i > passed}
              onClick={() => { setOpen(i); setPicks({}); setScore(null); }}>
              {i > passed ? "🔒" : i < passed ? "✅" : "▶"} <bdi>{l.title}</bdi>
            </button>
          </div>
        ))}
      </main>
    );

  const lesson = lessons[open];
  const qs = lesson.quiz.split(";").map((s, n) => {
    const [q, right, ...wrong] = s.split("|");
    const options = [right, ...wrong];
    const k = n % options.length;
    return { q, right, options: [...options.slice(k), ...options.slice(0, k)] };
  });

  return (
    <main>
      <div className="box">
        <button onClick={() => setOpen(null)}>رجوع للدروس</button>
        <h2 dir="ltr">{lesson.title}</h2>
        {lesson.text.map(t => <p key={t} dir="rtl">{t}</p>)}
      </div>
      <form className="box" onSubmit={e => {
        e.preventDefault();
        const s = qs.filter((x, n) => picks[n] === x.right).length;
        setScore(s);
        if (s >= 7 && open >= passed) {
          localStorage.setItem("grammar", String(open + 1));
          setPassed(open + 1);
        }
      }}>
        {qs.map((x, n) => (
          <fieldset key={x.q} dir="ltr">
            <legend>{x.q}</legend>
            {x.options.map(o => (
              <label key={o}>
                <input type="radio" name={`q${n}`} required checked={picks[n] === o}
                  onChange={() => { setPicks({ ...picks, [n]: o }); setScore(null); }} /> {o}{" "}
              </label>
            ))}
            {score !== null && (picks[n] === x.right ? " ✅" : " ❌")}
          </fieldset>
        ))}
        <button type="submit">صحّح</button>
        {score !== null &&
          <p>{score} من 10. {score >= 7 ? "🎉 نجحت! الدرس اللي بعده اتفتح." : "محتاج 7، راجع وجرّب تاني."}</p>}
      </form>
    </main>
  );
}
