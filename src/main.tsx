import Grammar from "./Grammar";
import Pronunciation from "./Pronunciation";
import VoiceRecorder from "./VoiceRecorder";
import InterviewSim from "./InterviewSim";
import { Component, StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import Quiz, { type Q } from "./Quiz";
import { sentences } from "./content";

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; message: string }> {
  state = { hasError: false, message: "" };
  static getDerivedStateFromError(err: Error) {
    return { hasError: true, message: err?.message || "خطأ غير متوقع" };
  }
  async resetCache() {
    try {
      if ("serviceWorker" in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.unregister()));
      }
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
    } catch {}
    window.location.reload();
  }
  render() {
    if (this.state.hasError) {
      return (
        <main dir="rtl" style={{ maxWidth: "34rem", margin: "4rem auto", textAlign: "center" }}>
          <div className="box">
            <h2>حصلت مشكلة مؤقتة في التحميل</h2>
            <p>غالبًا ده بسبب نسخة قديمة محفوظة في كاش المتصفح. اضغط الزرار ده لتحديث الكاش (تقدمك المحفوظ مش هيتمسح).</p>
            <button className="primary" onClick={() => void this.resetCache()}>
              تحديث الصفحة ومسح الكاش القديم
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

type W = { word: string; meaning: string };
const mix = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

function makeQuiz(words: W[]): Q[] {
  return mix(words).slice(0, 10).map(w => {
    const others = mix([...new Set(words.map(x => x.meaning))].filter(m => m !== w.meaning));
    const options = mix([w.meaning, ...others.slice(0, 3)]);
    return { q: w.word, options, answer: options.indexOf(w.meaning) };
  });
}

function say(text: string, lang: string, rate = 0.85) {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rate;
  const voice = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-") === lang);
  if (voice) u.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

const SENTENCE_TRACKS = [
  ["all", "الكل"],
  ["interviews", "المقابلات"],
  ["customer-service", "خدمة العملاء"],
  ["sales", "المبيعات والتفاوض"],
  ["marketing", "التسويق"],
  ["it", "الـ IT"],
  ["hr", "الـ HR"],
  ["business", "بيئة العمل"],
  ["medical", "المجال الطبي"],
];

function SentencesTab() {
  const [track, setTrack] = useState("all");
  const [q, setQ] = useState("");
  const [slow, setSlow] = useState(false);

  const shown = sentences.filter(s =>
    (track === "all" || s.track === track) &&
    (s.en.toLowerCase().includes(q.toLowerCase()) || s.ar.includes(q) || s.when.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <main>
      <div className="page-intro">
        <h2>جمل الشغل والإنترفيو ({sentences.length} جملة جاهزة)</h2>
        <p>اختار مجالك، اسمع الجملة بلهجة UK أو US، وبعدين <strong>سجّل صوتك محليًا</strong> وقارن نطقك بالأصل (التسجيل بيفضل على جهازك فقط).</p>
      </div>

      <nav className="tracks" style={{ maxWidth: "60rem", marginInline: "auto" }}>
        {SENTENCE_TRACKS.map(([id, label]) => {
          const cnt = id === "all" ? sentences.length : sentences.filter(s => s.track === id).length;
          return (
            <button key={id} className={track === id ? "active" : ""} onClick={() => setTrack(id)}>
              <b>{label}</b>
              <small dir="ltr">{cnt}</small>
            </button>
          );
        })}
      </nav>

      <div className="tools">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="دوّر في الجمل بالعربي أو الإنجليزي..." aria-label="بحث في الجمل" />
        <label className="slow-toggle">
          <input type="checkbox" checked={slow} onChange={e => setSlow(e.target.checked)} />
          نطق بطيء
        </label>
      </div>

      <section className="grid">
        {shown.map(s => (
          <article key={s.en}>
            <div className="card-head">
              <span className="pill subtle">{s.when}</span>
            </div>
            <h2 dir="ltr" style={{ fontSize: "1.08rem" }}>{s.en}</h2>
            <p className="meaning">{s.ar}</p>
            <button className="uk" onClick={() => say(s.en, "en-GB", slow ? 0.6 : 0.9)}><b>UK ▶</b><span>استماع بريطاني</span></button>
            <button className="us" onClick={() => say(s.en, "en-US", slow ? 0.6 : 0.9)}><b>US ▶</b><span>استماع أمريكي</span></button>
            <VoiceRecorder />
          </article>
        ))}
      </section>
    </main>
  );
}

function getInitialTheme(): "light" | "dark" {
  try {
    const saved = localStorage.getItem("ewb_theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function Root() {
  const [tab, setTab] = useState("words");
  const [quiz, setQuiz] = useState<Q[]>([]);
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ewb_theme", next); } catch {}
  }

  async function open(id: string) {
    setTab(id);
    if (id === "quiz") {
      const mRes = await fetch(`${import.meta.env.BASE_URL}data/tracks/index.json`);
      const m = (await mRes.json()) as { tracks: { id: string; file: string }[] };
      const chosen = m.tracks.filter(t => t.id !== "general");
      const lists = await Promise.all(
        chosen.map(t => fetch(`${import.meta.env.BASE_URL}${t.file}`).then(r => r.json() as Promise<W[]>))
      );
      setQuiz(makeQuiz(lists.flat()));
    }
  }

  return (
    <div dir="rtl">
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand-mini" onClick={() => open("words")} aria-label="الرئيسية — إتقان أكاديمي">
            <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" width={30} height={30} />
            <span>إتقان أكاديمي</span>
          </button>

          <nav className="tabs" aria-label="الأقسام الرئيسية">
            {[
              ["words", "الكلمات"],
              ["sentences", "الجمل"],
              ["pronunciation", "النطق"],
              ["grammar", "القواعد"],
              ["interview", "إنترفيو"],
              ["quiz", "كويز"],
            ].map(([id, label]) => (
              <button key={id} className={tab === id ? "active" : ""} onClick={() => open(id)}>
                {label}
              </button>
            ))}
          </nav>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title={theme === "dark" ? "التبديل للوضع النهاري" : "التبديل للوضع الليلي"}
            aria-label={theme === "dark" ? "التبديل للوضع النهاري" : "التبديل للوضع الليلي"}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l1.41 1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {tab === "words" && <App />}
      {tab === "words" && (
        <p className="credits">
          Sources: FreeDict eng-ara (GPL), FrequencyWords (CC BY-SA 4.0), ipa-dict. Automatic meanings marked «غير مراجَع» are not reviewed yet.
        </p>
      )}

      {tab === "sentences" && <SentencesTab />}

      {tab === "pronunciation" && <Pronunciation />}

      {tab === "grammar" && <Grammar />}

      {tab === "interview" && <InterviewSim />}

      {tab === "quiz" && <main>{quiz.length > 0 && <Quiz questions={quiz} />}</main>}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <Root />
    </ErrorBoundary>
  </StrictMode>
);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloaded = false;

  // When a newer deployment's SW replaces an already-active SW, refresh once so open tabs never stay stale.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloaded) return;
    reloaded = true;
    window.location.reload();
  });

  window.addEventListener("load", () => {
    const swUrl = `${import.meta.env.BASE_URL}sw.js`;
    navigator.serviceWorker
      .register(swUrl, { scope: import.meta.env.BASE_URL, updateViaCache: "none" })
      .then(reg => {
        void reg.update();
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") void reg.update();
        });
      })
      .catch(() => {
        // Ignore registration errors on unsupported/restricted environments
      });
  });
}