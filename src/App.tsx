import Coach from "./Coach";
import { useEffect, useRef, useState } from "react";
import { SpeedToggle, speakOnce, speakTwice, useSpeechRate } from "./speechRate";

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
  subspecialty?: string;
  subspecialty_name?: string;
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
  subtracks_index?: string;
};

type TracksManifest = {
  total_words: number;
  total_goal: number;
  tracks: TrackMeta[];
};

type MedSubMeta = {
  id: string;
  name: string;
  count: number;
  needs_review: number;
  file: string;
  bytes: number;
};

type MedIndex = {
  total_words: number;
  specialties: MedSubMeta[];
};

function loadSaved(): string[] {
  try { return JSON.parse(localStorage.getItem("saved") ?? "[]"); }
  catch { return []; }
}

const SUBTRACK_DESCRIPTIONS: Record<string, { title: string; note: string; aria: string }> = {
  medical: {
    title: "المجال الطبي (7 تخصصات):",
    note: "(لأغراض تعليم اللغة الإنجليزية فقط وليس للاستشارة أو التشخيص الطبي.)",
    aria: "التخصصات الطبية",
  },
  engineering: {
    title: "المجال الهندسي (7 تخصصات):",
    note: "(مرجع لتعلّم المصطلحات الهندسية بالإنجليزية فقط وليس استشارة هندسية أو كود تصميم.)",
    aria: "التخصصات الهندسية",
  },
  science: {
    title: "المجال العلمي (6 تخصصات):",
    note: "(مرجع لتعلّم المصطلحات العلمية والأكاديمية لطلبة الكليات والباحثين.)",
    aria: "التخصصات العلمية",
  },
};

export default function App() {
  const [manifest, setManifest] = useState<TracksManifest | null>(null);
  const [loadedTracks, setLoadedTracks] = useState<Record<string, Word[]>>({});
  const loadingRef = useRef<Set<string>>(new Set());
  const [loadingTrack, setLoadingTrack] = useState(false);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [field, setField] = useState("all-specialist");
  const [subIndexes, setSubIndexes] = useState<Record<string, MedIndex>>({});
  const [activeSub, setActiveSub] = useState("all");
  const [loadedSubs, setLoadedSubs] = useState<Record<string, Word[]>>({});
  const loadingSubRef = useRef<Set<string>>(new Set());
  const [speed, setSpeed] = useSpeechRate();
  const [reviewedOnly, setReviewedOnly] = useState(false);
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

  async function ensureSub(trackId: string, sub: MedSubMeta) {
    const key = `${trackId}:${sub.id}`;
    if (loadedSubs[key] || loadingSubRef.current.has(key)) return;
    loadingSubRef.current.add(key);
    setLoadingTrack(true);
    try {
      const r = await fetch(`${import.meta.env.BASE_URL}${sub.file}`);
      if (!r.ok) throw new Error("subtrack fetch failed");
      const data = (await r.json()) as Word[];
      setLoadedSubs(prev => ({ ...prev, [key]: data }));
    } catch {
      setError(true);
    } finally {
      loadingSubRef.current.delete(key);
      setLoadingTrack(false);
    }
  }

  // Fast initial paint: fetch tiny index.json + compact specialist tracks, lazy-load `general.json` on demand.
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

  const currentTrackMeta = manifest?.tracks.find(t => t.id === field);
  const hasSubtracks = Boolean(currentTrackMeta?.subtracks_index);

  // Load the small sub-specialty index when entering medical, engineering, or science
  useEffect(() => {
    if (!hasSubtracks || !currentTrackMeta?.subtracks_index) {
      if (activeSub !== "all") setActiveSub("all");
      return;
    }
    if (subIndexes[currentTrackMeta.id]) return;
    let alive = true;
    const tid = currentTrackMeta.id;
    const subUrl = currentTrackMeta.subtracks_index;
    (async () => {
      try {
        const r = await fetch(`${import.meta.env.BASE_URL}${subUrl}`);
        if (!r.ok) return;
        const mi = (await r.json()) as MedIndex;
        if (alive) setSubIndexes(prev => ({ ...prev, [tid]: mi }));
      } catch {
        // Fallback smoothly to combined track if sub-index fails
      }
    })();
    return () => { alive = false; };
  }, [hasSubtracks, currentTrackMeta, subIndexes, activeSub]);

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
  const totalGoal = manifest?.total_goal ?? 12050;
  const subKey = `${field}:${activeSub}`;

  const baseWords =
    hasSubtracks && activeSub !== "all"
      ? (loadedSubs[subKey] ?? (loadedTracks[field] ?? []).filter(w => w.subspecialty === activeSub))
      : allLoadedWords;

  const shown = baseWords.filter(w => {
    const matchField =
      hasSubtracks && activeSub !== "all"
        ? true
        : field === "all" ||
          (field === "all-specialist" ? w.field !== "general" : w.field === field);
    if (!matchField) return false;
    if (reviewedOnly && w.meaning_reviewed === false) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return w.word.toLowerCase().includes(q) || w.meaning.includes(query);
  });

  const activeSubIndex = hasSubtracks ? subIndexes[field] : undefined;
  const activeSubInfo = SUBTRACK_DESCRIPTIONS[field];

  return (
    <main dir="rtl">
      <header className="hero">
        <img
          src={`${import.meta.env.BASE_URL}icon-192.png`}
          alt="شعار إتقان أكاديمي"
          className="hero-logo"
          width={70}
          height={70}
        />
        <h1>إتقان أكاديمي</h1>
        <p className="hero-en" dir="ltr">English Without Barriers — Learn. Speak. Work. Succeed.</p>
        <p className="hero-sub">
          منصة خيرية مجانية لتعلّم إنجليزي الشغل والمجال الطبي والهندسي والعلمي بنطق بريطاني وأمريكي واضح، مريحة للعين وسريعة على أي جهاز.
        </p>
        <div className="hero-stats" aria-label="ملخص التقدم والمنصة">
          <span>حفظت <strong>{saved.length}</strong> / <strong>{totalWords}</strong> كلمة</span>
          <span className="hero-dot" aria-hidden="true" />
          <span><strong>{manifest?.tracks.length ?? 11}</strong> مسارات (<strong>7</strong> طبية · <strong>7</strong> هندسية · <strong>6</strong> علمية)</span>
          <span className="hero-dot" aria-hidden="true" />
          <span>مجاني ويعمل أوفلاين</span>
        </div>
      </header>
      <Coach saved={saved} total={totalWords} />

      <nav className="tracks">
        {(() => {
          const specialistTracks = manifest ? manifest.tracks.filter(t => t.id !== "general") : [];
          const specCount = specialistTracks.reduce((s, t) => s + t.count, 0);
          const specGoal = specialistTracks.reduce((s, t) => s + t.goal, 0) || 6650;
          return (
            <button
              className={field === "all-specialist" ? "active" : ""}
              title="يجمع كل كلمات المسارات المتخصصة (العمل + الطب + الهندسة + العلوم) بدون الكلمات العامة"
              onClick={() => { setField("all-specialist"); setActiveSub("all"); setLimit(60); }}
            >
              <b>كل المسارات المتخصصة</b>
              <small>
                <span dir="ltr">{specCount} / {specGoal}</span> مراجَعة
              </small>
              <progress value={specCount} max={specGoal} />
            </button>
          );
        })()}

        <button
          className={field === "all" ? "active" : ""}
          title="يعرض كل الكلمات المتخصصة بالإضافة إلى الكلمات العامة (general)"
          onClick={() => { setField("all"); setActiveSub("all"); setLimit(60); }}
        >
          <b>القاموس كامل (مع العام)</b>
          <small dir="ltr">{totalWords} / {totalGoal}</small>
          <progress value={totalWords} max={totalGoal} />
        </button>

        {(manifest?.tracks ?? []).map(t => (
          <button
            key={t.id}
            className={field === t.id ? "active" : ""}
            onClick={() => { setField(field === t.id ? "all-specialist" : t.id); setActiveSub("all"); setLimit(60); }}
          >
            <b>{t.name}</b>
            <small dir="ltr">{t.count} / {t.goal}</small>
            <progress value={t.count} max={t.goal} />
          </button>
        ))}
      </nav>

      {hasSubtracks && activeSubInfo && (
        <div className="med-panel">
          <p>
            <strong>{activeSubInfo.title}</strong> اختار تخصصك مباشرة من تحت لتصفية الكلمات (كل تخصص في ملف JSON وCSV مستقل).
            {" "}<em>{activeSubInfo.note}</em>
          </p>
          {activeSubIndex && (
            <nav className="subtrack-chips" aria-label={activeSubInfo.aria}>
              <button
                className={activeSub === "all" ? "active" : ""}
                onClick={() => { setActiveSub("all"); setLimit(60); }}
              >
                <span>الكل</span>
                <small dir="ltr">{activeSubIndex.total_words}</small>
              </button>
              {activeSubIndex.specialties.map(s => (
                <button
                  key={s.id}
                  className={activeSub === s.id ? "active" : ""}
                  onClick={() => {
                    setActiveSub(s.id);
                    setLimit(60);
                    void ensureSub(field, s);
                  }}
                >
                  <span>{s.name}</span>
                  <small dir="ltr">{s.count}</small>
                </button>
              ))}
            </nav>
          )}
        </div>
      )}

      <div className="tools">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="دوّر بالعربي أو الإنجليزي..."
          aria-label="بحث"
        />
        <SpeedToggle speed={speed} onChange={setSpeed} />
        <label className="slow-toggle" title="إخفاء المعاني الآلية من FreeDict التي لم تُراجع بعد">
          <input
            type="checkbox"
            checked={reviewedOnly}
            onChange={e => { setReviewedOnly(e.target.checked); setLimit(60); }}
          />
          المراجَعة فقط
        </label>
      </div>

      {error && <p className="err">الكلمات ما اتحملتش. اتأكد من public/data/tracks/index.json</p>}
      {loadingTrack && <p className="loading-line">جارٍ تحميل القسم...</p>}

      <section className="grid">
        {shown.slice(0, limit).map(w => (
          <article key={`${w.field}-${w.subspecialty ?? ""}-${w.word}`}>
            <div className="card-head">
              <h2 dir="ltr">{w.word}</h2>
              {w.subspecialty_name && (
                <span className="pill med-pill">{w.subspecialty_name}</span>
              )}
              {w.meaning_reviewed === false && (
                <span className="pill warn-pill" title="معنى تلقائي من FreeDict لم يُراجع بشريًا بعد">غير مراجَع</span>
              )}
            </div>
            <p className="meaning">{w.meaning}</p>
            {(["uk", "us"] as const).map(a => (
              <div key={a} className="accent-row">
                <button
                  className={a}
                  onClick={() => speakOnce(w.word, a === "uk" ? "en-GB" : "en-US", speed)}
                >
                  <b>{a.toUpperCase()} ▶</b>
                  <span>{w[a]?.ar ?? "تحت المراجعة"}</span>
                  <small dir="ltr">{w[a] ? `/${w[a]?.ipa}/` : ""}</small>
                </button>
                <button
                  type="button"
                  className="repeat-btn"
                  title={`تكرار ${a.toUpperCase()} مرتين للتدريب (Shadowing)`}
                  aria-label={`تكرار النطق ${a.toUpperCase()} مرتين`}
                  onClick={() => speakTwice(w.word, a === "uk" ? "en-GB" : "en-US", speed)}
                  dir="ltr"
                >
                  ×2
                </button>
              </div>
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