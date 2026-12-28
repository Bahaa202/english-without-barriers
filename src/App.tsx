import Coach from "./Coach";
import { useEffect, useRef, useState } from "react";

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

type TrackMeta = {
  id: string;
  name: string;
  goal: number;
  count: number;
  needs_review: number;
  unreviewed_meanings: number;
  file: string;
  bytes: number;
};

type TracksManifest = {
  total_words: number;
  total_goal: number;
  tracks: TrackMeta[];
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
  const [manifest, setManifest] = useState<TracksManifest | null>(null);
  const [loadedTracks, setLoadedTracks] = useState<Record<string, Word[]>>({});
  const loadingRef = useRef<Set<string>>(new Set());
  const [loadingTrack, setLoadingTrack] = useState(false);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [field, setField] = useState("all-specialist");
  const [slow, setSlow] = useState(false);
  const [saved, setSaved] = useState(loadSaved);
  const [limit, setLimit] = useState(60);

  async function ensureTrack(track: TrackMeta) {
    if (loadedTracks[track.id] || loadingRef.current.has(track.id)) return;
    loadingRef.current.add(track.id);
    try {
      const r = await fetch(`${import.meta.env.BASE_URL}${track.file}`);
      if (!r.ok) throw new Error("fetch failed");
      const data = (await r.json()) as Word[];
      setLoadedTracks(prev => ({ ...prev, [track.id]: data }));
    } catch {
      setError(true);
    } finally {
      loadingRef.current.delete(track.id);
    }
  }

  // Fast initial paint: fetch tiny index.json + compact specialist tracks (~270 KB total), lazy-load `general.json` (~1.2 MB) on demand.
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const r = await fetch(`${import.meta.env.BASE_URL}data/tracks/index.json`);
        if (!r.ok) throw new Error("manifest failed");
        const m = (await r.json()) as TracksManifest;
        if (!alive) return;
        setManifest(m);

        const specialist = m.tracks.filter(t => t.id !== "general");
        setLoadingTrack(true);
        await Promise.all(specialist.map(ensureTrack));
        if (alive) setLoadingTrack(false);
      } catch {
        if (alive) setError(true);
      }
    })();
    return () => { alive = false; };
  }, []);

  // Lazy-load `general.json` when the user explicitly selects General, All Words, or types a search query
  useEffect(() => {
    if (!manifest) return;
    if (field === "general" || field === "all" || query.trim().length >= 2) {
      const gen = manifest.tracks.find(t => t.id === "general");
      if (gen && !loadedTracks.general && !loadingRef.current.has("general")) {
        setLoadingTrack(true);
        void ensureTrack(gen).finally(() => setLoadingTrack(false));
      }
    }
  }, [field, query, manifest, loadedTracks.general]);

  useEffect(() => {
    localStorage.setItem("saved", JSON.stringify(saved));
  }, [saved]);

  const allLoadedWords = Object.values(loadedTracks).flat();
  const totalWords = manifest?.total_words ?? allLoadedWords.length;
  const totalGoal = manifest?.total_goal ?? 10800;

  const shown = allLoadedWords.filter(w => {
    const matchField =
      field === "all" ||
      (field === "all-specialist" ? w.field !== "general" : w.field === field);
    if (!matchField) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return w.word.toLowerCase().includes(q) || w.meaning.includes(query);
  });

  return (
    <main dir="rtl">
      <header className="hero">
        <img
          src={`${import.meta.env.BASE_URL}icon-192.png`}
          alt="شعار إتقان أكاديمي"
          className="hero-logo"
          width={76}
          height={76}
        />
        <div className="hero-badge">مشروع خيري مجاني 100% للشباب</div>
        <h1>إتقان أكاديمي</h1>
        <p className="hero-en" dir="ltr">English Without Barriers — Learn. Speak. Work. Succeed.</p>
        <p className="hero-sub">
          اتكلم بوضوح بلهجة بريطانية أو أمريكية، واشتغل بثقة. حفظت <strong>{saved.length}</strong> من <strong>{totalWords}</strong> كلمة
        </p>
      </header>
      <Coach saved={saved} total={totalWords} />

      <nav className="tracks">
        <button
          className={field === "all-specialist" ? "active" : ""}
          onClick={() => { setField("all-specialist"); setLimit(60); }}
        >
          <b>مسارات الشغل والطب</b>
          <small dir="ltr">
            {manifest ? manifest.tracks.filter(t => t.id !== "general").reduce((s, t) => s + t.count, 0) : 0} كلمة جاهزة
          </small>
          <progress
            value={manifest ? manifest.tracks.filter(t => t.id !== "general").reduce((s, t) => s + t.count, 0) : 0}
            max={5400}
          />
        </button>

        <button
          className={field === "all" ? "active" : ""}
          onClick={() => { setField("all"); setLimit(60); }}
        >
          <b>كل الكلمات</b>
          <small dir="ltr">{totalWords} / {totalGoal}</small>
          <progress value={totalWords} max={totalGoal} />
        </button>

        {(manifest?.tracks ?? []).map(t => (
          <button
            key={t.id}
            className={field === t.id ? "active" : ""}
            onClick={() => { setField(field === t.id ? "all-specialist" : t.id); setLimit(60); }}
          >
            <b>{t.name}</b>
            <small dir="ltr">{t.count} / {t.goal}</small>
            <progress value={t.count} max={t.goal} />
          </button>
        ))}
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
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="دوّر بالعربي أو الإنجليزي..."
          aria-label="بحث"
        />
        <label className="slow-toggle">
          <input type="checkbox" checked={slow} onChange={e => setSlow(e.target.checked)} />
          نطق بطيء
        </label>
      </div>

      {error && <p className="err">الكلمات ما اتحملتش. اتأكد من public/data/tracks/index.json</p>}
      {loadingTrack && <p style={{ textAlign: "center", fontSize: "0.9rem" }}>جارٍ تحميل القسم...</p>}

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
              <button
                key={a}
                className={a}
                onClick={() => speak(w.word, a === "uk" ? "en-GB" : "en-US", slow ? 0.6 : 0.95)}
              >
                <b>{a.toUpperCase()} ▶</b>
                <span>{w[a]?.ar ?? "تحت المراجعة"}</span>
                <small dir="ltr">{w[a] ? `/${w[a]?.ipa}/` : ""}</small>
              </button>
            ))}
            <footer>
              <a
                target="_blank"
                rel="noreferrer"
                href={`https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(w.word)}`}
              >
                راجعها في Cambridge
              </a>
              <label>
                <input
                  type="checkbox"
                  checked={saved.includes(w.word)}
                  onChange={() =>
                    setSaved(s => (s.includes(w.word) ? s.filter(x => x !== w.word) : [...s, w.word]))
                  }
                />
                حفظتها
              </label>
            </footer>
          </article>
        ))}
      </section>

      {shown.length > limit && (
        <button className="more" onClick={() => setLimit(limit + 60)}>اعرض أكتر</button>
      )}
    </main>
  );
}