import { useState } from "react";
import Toast from "./Toast";

export type Q = { q: string; options: string[]; answer: number };

export default function Quiz({ questions }: { questions: Q[] }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [toast, setToast] = useState(true);
  const q = questions[i];

  if (!q) {
    const pass = score / questions.length >= 0.8;
    return (
      <div className="box">
        <p>نتيجتك: {score} من {questions.length}</p>
        {!pass && <p>قربت، راجع وجرّب تاني.</p>}
        <button onClick={() => { setI(0); setScore(0); setPicked(null); setToast(true); }}>
          أعد الاختبار
        </button>
        {pass && toast && (
          <Toast onClose={() => setToast(false)}>
            <p>🎉 مبروك يا {localStorage.getItem("name") ?? "بطل"}! نتيجة ممتازة، كمّل كده.</p>
          </Toast>
        )}
      </div>
    );
  }

  return (
    <div className="box">
      <p><bdi>{q.q}</bdi></p>
      {q.options.map((o, k) => (
        <button key={o} disabled={picked !== null}
          className={picked === null ? "" : k === q.answer ? "right" : k === picked ? "wrong" : ""}
          onClick={() => { setPicked(k); if (k === q.answer) setScore(score + 1); }}>
          <bdi>{o}</bdi>
        </button>
      ))}
      {picked !== null &&
        <button onClick={() => { setI(i + 1); setPicked(null); }}>التالي</button>}
    </div>
  );
}