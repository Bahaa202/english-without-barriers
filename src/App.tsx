import Coach from "./Coach";
import { useEffect, useState } from "react";

type Accent = { ipa: string; ar: string } | null;
type Word = {
  word: string;
  meaning: string;
  field: string;
  uk: Accent;
  us: Accent;
  needs_review?: boolean;
  meaning_reviewed?: boolean;
  auto_classified?: boolean;
};

const TRACKS: Record<string, [string, number]> = {
  general: ["عام", 5411], "customer-service": ["خدمة العملاء", 800],
  sales: ["المبيعات", 700], marketing: ["التسويق", 700], it: ["تكنولوجيا المعلومات", 1500],
  business: ["البيزنس", 500], hr: ["الوظيفة والـ HR", 400], interviews: ["المقابلات", 400],
  medical: ["المجال الطبي", 800],
};

function speak(text: string, lang: "en-GB" | "en-US", rate: number) {
  if (!("speechSynthesis" in window)) return alert("المتصفح ده مش بيدعم النطق");
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rate;
  const voice = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-") === lang);
  if (voice) u.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function loadSaved(): string[] {
  try { return JSON.parse(localStorage.getItem("saved") ?? "[]"); }
  catch { return []; }
}

export default function App() {
  const [words, setWords] = useState<Word[]>([]);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [field, setField] = useState("all");
  const [slow, setSlow] = useState(false);
  const [saved, setSaved] = useState(loadSaved);
  const [limit, setLimit] = useState(60);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/words.json`)
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(setWords)
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    localStorage.setItem("saved", JSON.stringify(saved));
  }, [saved]);

  const shown = words.filter(w =>
    (field === "all" || w.field === field) &&
    (w.word.toLowerCase().includes(query.toLowerCase()) || w.meaning.includes(query))
  );

  return (
    <main dir="rtl">
      <header className="hero">
        <div className="hero-badge">مشروع خيري مجاني 100% للشباب</div>
        <h1>إتقان أكاديمي</h1>
        <p className="hero-en" dir="ltr">English Without Barriers — Learn. Speak. Work. Succeed.</p>
        <p className="hero-sub">اتكلم بوضوح بلهجة بريطانية أو أمريكية، واشتغل بثقة. حفظت <strong>{saved.length}</strong> من <strong>{words.length}</strong> كلمة</p>
      </header>
      <Coach saved={saved} total={words.length} />

      <nav className="tracks">
        <button className={field === "all" ? "active" : ""}
          onClick={() => { setField("all"); setLimit(60); }}>
          <b>كل الكلمات</b><small dir="ltr">{words.length} / 10800</small>
          <progress value={words.length} max={10800} />
        </button>
        {Object.entries(TRACKS).map(([id, [name, goal]]) => {
          const n = words.filter(w => w.field === id).length;
          return (
            <button key={id} className={field === id ? "active" : ""}
              onClick={() => { setField(field === id ? "all" : id); setLimit(60); }}>
              <b>{name}</b><small dir="ltr">{n} / {goal}</small>
              <progress value={n} max={goal} />
            </button>
          );
        })}
      </nav>

      {field === "medical" && (
        <div className="box" style={{ marginTop: "0.9rem", padding: "0.85rem 1.1rem", borderInlineStart: "4px solid var(--brand)" }}>
          <p style={{ margin: 0, color: "var(--ink)", fontSize: "0.9rem" }}>
            <strong>المجال الطبي:</strong> يشمل طب بشري، أسنان، صيدلة، بيطري، علاج طبيعي، تمريض، وتحاليل وأشعة.
            {" "}<em>(لأغراض تعليم اللغة الإنجليزية فقط وليس للاستشارة أو التشخيص الطبي.)</em>
          </p>
        </div>
      )}

      <div className="tools">
        <input value={query} onChange={e => setQuery(e.target.value)}
          placeholder="دوّر بالعربي أو الإنجليزي..." aria-label="بحث" />
        <label className="slow-toggle">
          <input type="checkbox" checked={slow} onChange={e => setSlow(e.target.checked)} />
          نطق بطيء
        </label>
      </div>

      {error && <p className="err">الكلمات ما اتحملتش. اتأكد من public/data/words.json</p>}

      <section className="grid">
        {shown.slice(0, limit).map(w => (
          <article key={`${w.field}-${w.word}`}>
            <div className="card-head">
              <h2 dir="ltr">{w.word}</h2>
              {w.meaning_reviewed === false && (
                <span className="pill warn-pill" title="معنى تلقائي من FreeDict لم يُراجع بشريًا بعد">غير مراجَع</span>
              )}
            </div>
            <p className="meaning">{w.meaning}</p>
            {(["uk", "us"] as const).map(a => (
              <button key={a} className={a}
                onClick={() => speak(w.word, a === "uk" ? "en-GB" : "en-US", slow ? 0.6 : 0.95)}>
                <b>{a.toUpperCase()} ▶</b>
                <span>{w[a]?.ar ?? "تحت المراجعة"}</span>
                <small dir="ltr">{w[a] ? `/${w[a]?.ipa}/` : ""}</small>
              </button>
            ))}
            <footer>
              <a target="_blank" rel="noreferrer"
                href={`https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(w.word)}`}>
                راجعها في Cambridge
              </a>
              <label>
                <input type="checkbox" checked={saved.includes(w.word)}
                  onChange={() => setSaved(s =>
                    s.includes(w.word) ? s.filter(x => x !== w.word) : [...s, w.word])} />
                حفظتها
              </label>
            </footer>
          </article>
        ))}
      </section>

      {shown.length > limit &&
        <button className="more" onClick={() => setLimit(limit + 60)}>اعرض أكتر</button>}
    </main>
  );
}