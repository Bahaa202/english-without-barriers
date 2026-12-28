import Grammar from "./Grammar";
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import Quiz, { type Q } from "./Quiz";
import { sentences } from "./content";

type W = { word: string; meaning: string };
const mix = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

function makeQuiz(words: W[]): Q[] {
  return mix(words).slice(0, 10).map(w => {
    const others = mix([...new Set(words.map(x => x.meaning))].filter(m => m !== w.meaning));
    const options = mix([w.meaning, ...others.slice(0, 3)]);
    return { q: w.word, options, answer: options.indexOf(w.meaning) };
  });
}

function say(text: string, lang: string) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function Root() {
  const [tab, setTab] = useState("words");
  const [quiz, setQuiz] = useState<Q[]>([]);

  async function open(id: string) {
    setTab(id);
    if (id === "quiz") {
      const r = await fetch(`${import.meta.env.BASE_URL}data/words.json`);
      setQuiz(makeQuiz(await r.json()));
    }
  }

  return (
    <div dir="rtl">
      <nav className="tabs">
        {[["words", "الكلمات"], ["sentences", "الجمل"], ["grammar", "القواعد"], ["quiz", "كويز"]]
          .map(([id, label]) => (
            <button key={id} className={tab === id ? "active" : ""} onClick={() => open(id)}>{label}</button>
          ))}
      </nav>

      {tab === "words" && <App />}
      {tab === "words" && <p className="credits">Sources: FreeDict eng-ara (GPL), FrequencyWords (CC BY-SA 4.0), ipa-dict. Automatic meanings are not reviewed yet.</p>}

      {tab === "sentences" && (
        <main className="grid">
          {sentences.map(s => (
            <article key={s.en}>
              <h2 dir="ltr">{s.en}</h2>
              <p>{s.ar}</p>
              <p>تستخدمها: {s.when}</p>
              <button className="uk" onClick={() => say(s.en, "en-GB")}>UK ▶</button>
              <button className="us" onClick={() => say(s.en, "en-US")}>US ▶</button>
            </article>
          ))}
        </main>
      )}

      {tab === "grammar" && <Grammar />}

      {tab === "quiz" && <main>{quiz.length > 0 && <Quiz questions={quiz} />}</main>}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Root /></StrictMode>);