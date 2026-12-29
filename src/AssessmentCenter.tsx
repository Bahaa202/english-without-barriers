import { useMemo, useState } from "react";
import { GRAMMAR_LESSONS } from "./Grammar";
import Toast from "./Toast";

export const PASS_PERCENT = 85;
export const HISTORY_KEY = "ewb_test_history";

type TrackWord = { word: string; meaning: string; field: string };

type QuestionType = "grammar-fill" | "grammar-mistake" | "vocab-en-ar" | "vocab-ar-en";

type AssessmentQ = {
  id: string;
  type: QuestionType;
  typeLabel: string;
  topic: string;
  level?: string;
  prompt: string;
  promptDir: "ltr" | "rtl";
  options: string[];
  optionDir: "ltr" | "rtl";
  answer: number;
  explanation?: string;
};

export type AttemptRecord = {
  id: string;
  date: string;
  mode: "quick" | "mini" | "comprehensive";
  modeLabel: string;
  track: string;
  trackLabel: string;
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  weakTopics: { topic: string; missed: number; total: number }[];
};

const TRACK_LABELS: Record<string, string> = {
  all: "كل المسارات المتخصصة",
  it: "تكنولوجيا المعلومات (IT)",
  "customer-service": "خدمة العملاء",
  sales: "المبيعات",
  marketing: "التسويق",
  medical: "المجال الطبي",
  engineering: "المجال الهندسي",
  science: "المجال العلمي",
  business: "البيزنس",
  hr: "الموارد البشرية (HR)",
  interviews: "المقابلات",
};

const MODE_META = {
  quick: { count: 10, label: "كويز سريع (10 أسئلة)", desc: "مراجعة خفيفة وسريعة لمفردات وقواعد مختارة." },
  mini: { count: 30, label: "اختبار مصغّر (30 سؤالًا)", desc: "تقييم شامل بدون وقت يجمع القواعد واكتشاف الأخطاء والمفردات." },
  comprehensive: { count: 45, label: "اختبار شامل (45 سؤالًا)", desc: "محاكاة متكاملة من A1 حتى C2 عبر كل المهارات والمسارات." },
} as const;

const shuffle = <T,>(arr: T[]): T[] => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

function loadHistory(): AttemptRecord[] {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveHistory(items: AttemptRecord[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 50)));
  } catch {}
}

function buildGrammarFillPool(): AssessmentQ[] {
  const out: AssessmentQ[] = [];
  for (const lesson of GRAMMAR_LESSONS) {
    lesson.quiz.split(";").forEach((raw, idx) => {
      const [q, right, ...wrong] = raw.split("|");
      if (!q || !right || wrong.length < 2) return;
      const opts = shuffle([right, ...wrong]);
      out.push({
        id: `gf-${lesson.id}-${idx}`,
        type: "grammar-fill",
        typeLabel: "أكمل الفراغ (قواعد)",
        topic: `قاعدة: ${lesson.title}`,
        level: lesson.level,
        prompt: q,
        promptDir: "ltr",
        options: opts,
        optionDir: "ltr",
        answer: opts.indexOf(right),
      });
    });
  }
  return out;
}

function buildMistakePool(): AssessmentQ[] {
  const out: AssessmentQ[] = [];
  for (const lesson of GRAMMAR_LESSONS) {
    lesson.mistakes.forEach((m, idx) => {
      const opts = shuffle([m.right, m.wrong]);
      out.push({
        id: `gm-${lesson.id}-${idx}`,
        type: "grammar-mistake",
        typeLabel: "اختر الجملة الصحيحة",
        topic: `قاعدة: ${lesson.title}`,
        level: lesson.level,
        prompt: "أي جملة من الاتنين صحيحة لغويًا؟",
        promptDir: "rtl",
        options: opts,
        optionDir: "ltr",
        answer: opts.indexOf(m.right),
        explanation: m.why,
      });
    });
  }
  return out;
}

function buildVocabQuestions(words: TrackWord[], count: number, reverseCount: number): AssessmentQ[] {
  if (words.length < 4) return [];
  const uniqueMeanings = [...new Set(words.map(w => w.meaning))];
  const uniqueWords = [...new Set(words.map(w => w.word))];
  const picked = shuffle(words).slice(0, count + reverseCount);
  const out: AssessmentQ[] = [];

  picked.forEach((w, idx) => {
    const trackName = TRACK_LABELS[w.field] ?? w.field;
    if (idx < count) {
      const distractors = shuffle(uniqueMeanings.filter(m => m !== w.meaning)).slice(0, 3);
      if (distractors.length < 3) return;
      const options = shuffle([w.meaning, ...distractors]);
      out.push({
        id: `ve-${w.field}-${w.word}-${idx}`,
        type: "vocab-en-ar",
        typeLabel: "معنى المصطلح",
        topic: `مفردات: ${trackName}`,
        prompt: w.word,
        promptDir: "ltr",
        options,
        optionDir: "rtl",
        answer: options.indexOf(w.meaning),
      });
    } else {
      const distractors = shuffle(uniqueWords.filter(x => x !== w.word)).slice(0, 3);
      if (distractors.length < 3) return;
      const options = shuffle([w.word, ...distractors]);
      out.push({
        id: `va-${w.field}-${w.word}-${idx}`,
        type: "vocab-ar-en",
        typeLabel: "اختر المصطلح الإنجليزي",
        topic: `مفردات: ${trackName}`,
        prompt: w.meaning,
        promptDir: "rtl",
        options,
        optionDir: "ltr",
        answer: options.indexOf(w.word),
      });
    }
  });
  return out;
}

function generateExam(mode: "quick" | "mini" | "comprehensive", words: TrackWord[]): AssessmentQ[] {
  const fillPool = shuffle(buildGrammarFillPool());
  const mistakePool = shuffle(buildMistakePool());

  if (mode === "quick") {
    return shuffle([
      ...fillPool.slice(0, 3),
      ...mistakePool.slice(0, 1),
      ...buildVocabQuestions(words, 4, 2),
    ]);
  }
  if (mode === "mini") {
    return shuffle([
      ...fillPool.slice(0, 9),
      ...mistakePool.slice(0, 5),
      ...buildVocabQuestions(words, 10, 6),
    ]);
  }
  // Comprehensive 45 questions: broad mix covering A1->C2 + mistakes + active/passive vocab
  return shuffle([
    ...fillPool.slice(0, 14),
    ...mistakePool.slice(0, 7),
    ...buildVocabQuestions(words, 14, 10),
  ]);
}

export default function AssessmentCenter({ onOpenGrammarLesson }: { onOpenGrammarLesson?: (lessonId: string) => void } = {}) {
  const [selectedTrack, setSelectedTrack] = useState("all");
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [mode, setMode] = useState<"quick" | "mini" | "comprehensive" | null>(null);
  const [questions, setQuestions] = useState<AssessmentQ[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [history, setHistory] = useState<AttemptRecord[]>(loadHistory);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const stats = useMemo(() => {
    if (history.length === 0) return null;
    const avg = Math.round(history.reduce((s, a) => s + a.percent, 0) / history.length);
    const best = Math.max(...history.map(a => a.percent));
    const failed = history.filter(a => !a.passed).length;
    const passed = history.filter(a => a.passed).length;
    return { total: history.length, avg, best, failed, passed };
  }, [history]);

  async function startTest(nextMode: "quick" | "mini" | "comprehensive") {
    setLoading(true);
    setLoadError(null);
    try {
      const mRes = await fetch(`${import.meta.env.BASE_URL}data/tracks/index.json`);
      const m = (await mRes.json()) as { tracks: { id: string; file: string }[] };
      const chosen = m.tracks.filter(t =>
        selectedTrack === "all" ? t.id !== "general" : t.id === selectedTrack
      );
      const lists = await Promise.all(
        chosen.map(async t => {
          const rows = (await fetch(`${import.meta.env.BASE_URL}${t.file}`).then(r => r.json())) as Omit<TrackWord, "field">[];
          return rows.map(r => ({ word: r.word, meaning: r.meaning, field: t.id }));
        })
      );
      const pool = lists.flat();
      const built = generateExam(nextMode, pool);
      setMode(nextMode);
      setQuestions(built);
      setIndex(0);
      setAnswers({});
      setSubmitted(false);
      setShowReview(false);
      setOnlyWrong(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setLoadError("تعذر تحميل أسئلة المسار حاليًا. اتأكد من الاتصال أو جرّب مسار تاني.");
    } finally {
      setLoading(false);
    }
  }

  function submitExam() {
    if (!mode || questions.length === 0) return;
    const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
    const percent = Math.round((score / questions.length) * 100);
    const passed = percent >= PASS_PERCENT;

    const topicMap: Record<string, { missed: number; total: number }> = {};
    questions.forEach((q, i) => {
      if (!topicMap[q.topic]) topicMap[q.topic] = { missed: 0, total: 0 };
      topicMap[q.topic].total += 1;
      if (answers[i] !== q.answer) topicMap[q.topic].missed += 1;
    });
    const weakTopics = Object.entries(topicMap)
      .filter(([, v]) => v.missed > 0)
      .map(([topic, v]) => ({ topic, ...v }))
      .sort((a, b) => b.missed - a.missed);

    const prevSame = history.find(h => h.mode === mode);
    const record: AttemptRecord = {
      id: `${Date.now()}`,
      date: new Date().toLocaleDateString("ar-EG", { year: "numeric", month: "short", day: "numeric" }),
      mode,
      modeLabel: MODE_META[mode].label,
      track: selectedTrack,
      trackLabel: TRACK_LABELS[selectedTrack] ?? selectedTrack,
      score,
      total: questions.length,
      percent,
      passed,
      weakTopics: weakTopics.slice(0, 6),
    };

    const nextHistory = [record, ...history].slice(0, 50);
    setHistory(nextHistory);
    saveHistory(nextHistory);
    setSubmitted(true);
    setShowReview(true);

    const name = localStorage.getItem("name") || "بطل";
    if (percent === 100) {
      setToastMsg(`🏆 أداء أسطوري 100% يا ${name}! أتقنت كل الأسئلة بالكامل.`);
    } else if (prevSame && percent > prevSame.percent) {
      setToastMsg(`📈 تقدّم واضح يا ${name}! نتيجتك زادت من ${prevSame.percent}% إلى ${percent}% — كمّل كده!`);
    } else if (passed) {
      setToastMsg(`🎉 مبروك يا ${name}! نجحت بنسبة ${percent}% (الحد الأدنى ${PASS_PERCENT}%).`);
    } else {
      setToastMsg(`💪 ولا يهمك يا ${name}! جبت ${percent}% والمطلوب ${PASS_PERCENT}%. راجع نقاط الضعف تحت وجرّب تاني.`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Landing / Mode selection view
  if (!mode || questions.length === 0) {
    return (
      <main>
        <div className="page-intro">
          <h2>مركز الاختبارات والتقييم الشامل</h2>
          <p>
            اختبارات <strong>بدون وقت محدد</strong> (Untimed) — تقدر ترجع لأي سؤال وتعدّل إجابتك قبل التسليم.
            معيار النجاح والإتقان هو <strong><span dir="ltr">{PASS_PERCENT}%</span> أو أعلى</strong>، والتصحيح آلي بالكامل على أسئلة موضوعية واضحة.
          </p>
        </div>

        <div className="box assess-panel">
          <div className="assess-track-row">
            <label htmlFor="assess-track"><b>اختر مجال المفردات للاختبار:</b></label>
            <select
              id="assess-track"
              value={selectedTrack}
              onChange={e => setSelectedTrack(e.target.value)}
            >
              {Object.entries(TRACK_LABELS).map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          </div>

          <div className="assess-modes">
            {(Object.entries(MODE_META) as [keyof typeof MODE_META, (typeof MODE_META)[keyof typeof MODE_META]][]).map(([id, meta]) => (
              <div key={id} className="assess-mode-card">
                <div className="lesson-head">
                  <span className="pill">{meta.count} سؤال</span>
                  <span className="pill subtle">بدون تايمر</span>
                </div>
                <h3>{meta.label}</h3>
                <p>{meta.desc}</p>
                <button
                  type="button"
                  className={id === "comprehensive" ? "primary" : "btn-ghost assess-start-btn"}
                  disabled={loading}
                  onClick={() => void startTest(id)}
                >
                  {loading ? "جاري التجهيز..." : "ابدأ الاختبار الآن ←"}
                </button>
              </div>
            ))}
          </div>

          {loadError && <p className="assess-error">{loadError}</p>}
        </div>

        {stats && (
          <section className="box assess-history">
            <h3>سجل محاولاتك وتقدمك</h3>
            <div className="assess-kpis">
              <div className="assess-kpi"><b dir="ltr">{stats.total}</b><span>محاولة</span></div>
              <div className="assess-kpi"><b dir="ltr">{stats.avg}%</b><span>المتوسط</span></div>
              <div className="assess-kpi"><b dir="ltr">{stats.best}%</b><span>أفضل درجة</span></div>
              <div className="assess-kpi"><b dir="ltr">{stats.passed}</b><span>نجاح</span></div>
              <div className="assess-kpi"><b dir="ltr">{stats.failed}</b><span>تحتاج إعادة</span></div>
            </div>

            <div className="assess-history-list">
              {history.slice(0, 8).map(item => (
                <div key={item.id} className="assess-history-row">
                  <div>
                    <strong>{item.modeLabel}</strong>
                    <small>{item.trackLabel} • {item.date}</small>
                  </div>
                  <div className="assess-history-score">
                    <span className={`pill ${item.passed ? "ok-pill" : "warn-pill"}`} dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>
                      {item.score}/{item.total} ({item.percent}%)
                    </span>
                    <small>{item.passed ? "ناجح ✅" : "للمراجعة"}</small>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {toastMsg && <Toast onClose={() => setToastMsg(null)}><p>{toastMsg}</p></Toast>}
      </main>
    );
  }

  // Submitted results view
  if (submitted) {
    const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
    const percent = Math.round((score / questions.length) * 100);
    const passed = percent >= PASS_PERCENT;
    const last = history[0];

    return (
      <main>
        <section className={`box assess-result ${passed ? "ok" : "warn"}`}>
          <div className="lesson-topbar">
            <span className="pill">{MODE_META[mode].label}</span>
            <span className="pill subtle">{TRACK_LABELS[selectedTrack]}</span>
          </div>
          <h2 dir="ltr" className="assess-big-score">{percent}% ({score} / {questions.length})</h2>
          <p>
            {passed
              ? `ممتاز! تجاوزت حد الإتقان (${PASS_PERCENT}%) بنجاح وأثبت فهمًا قويًا للمحتوى 🎉`
              : `قربت جدًا! الحد المطلوب للنجاح هو ${PASS_PERCENT}%. راجع الموضوعات اللي أخطأت فيها تحت وأعد الاختبار.`}
          </p>

          {last && last.weakTopics.length > 0 && (
            <div className="assess-weak">
              <h3>الموضوعات التي تحتاج مراجعة</h3>
              <ul>
                {last.weakTopics.map(w => {
                  const lessonMatch = w.topic.startsWith("قاعدة: ")
                    ? GRAMMAR_LESSONS.find(l => `قاعدة: ${l.title}` === w.topic)
                    : undefined;
                  return (
                    <li key={w.topic}>
                      <span>{w.topic}</span>
                      <div style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: "0.4rem" }}>
                        <span className="pill warn-pill">أخطأت في {w.missed} من {w.total}</span>
                        {lessonMatch && onOpenGrammarLesson && (
                          <button
                            type="button"
                            className="btn-ghost"
                            style={{ width: "auto", margin: 0, padding: "0.26rem 0.65rem", fontSize: "0.78rem" }}
                            onClick={() => onOpenGrammarLesson(lessonMatch.id)}
                          >
                            راجع الدرس ←
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="assess-actions">
            <button type="button" className="primary" onClick={() => void startTest(mode)}>
              أعد نفس الاختبار بأسئلة جديدة
            </button>
            <button type="button" className="btn-ghost" onClick={() => setMode(null)}>
              رجوع لمركز الاختبارات
            </button>
            <button type="button" className="btn-ghost" onClick={() => { setShowReview(r => (onlyWrong ? true : !r)); setOnlyWrong(false); }}>
              {showReview && !onlyWrong ? "إخفاء المراجعة" : "عرض كل الإجابات"}
            </button>
            {score < questions.length && (
              <button type="button" className="btn-ghost" onClick={() => { setShowReview(r => (onlyWrong ? !r : true)); setOnlyWrong(true); }}>
                {showReview && onlyWrong ? "إخفاء الأخطاء" : `راجع أخطاءك فقط (${questions.length - score})`}
              </button>
            )}
          </div>
        </section>

        {showReview && (
          <section className="box assess-review-list">
            <h3>{onlyWrong ? "مراجعة الأسئلة التي أخطأت فيها فقط" : "مراجعة الإجابات سؤالًا بسؤال"}</h3>
            {questions.map((q, i) => {
              const userPick = answers[i];
              const ok = userPick === q.answer;
              if (onlyWrong && ok) return null;
              return (
                <article key={q.id} className={`assess-review-item ${ok ? "is-ok" : "is-bad"}`}>
                  <div className="lesson-head">
                    <span><b>{i + 1}.</b> {q.typeLabel} {q.level ? `(${q.level})` : ""}</span>
                    <span>{ok ? "✅ صح" : "❌ خطأ"}</span>
                  </div>
                  <p dir={q.promptDir} className="assess-q-text">{q.prompt}</p>
                  <p className="assess-ans-line">
                    إجابتك: <b dir={q.optionDir}>{userPick !== undefined ? q.options[userPick] : "لم تتم الإجابة"}</b>
                  </p>
                  {!ok && (
                    <p className="assess-ans-line ok-text">
                      الإجابة الصحيحة: <b dir={q.optionDir}>{q.options[q.answer]}</b>
                    </p>
                  )}
                  {q.explanation && <small className="assess-why">💡 {q.explanation}</small>}
                </article>
              );
            })}
          </section>
        )}

        {toastMsg && <Toast onClose={() => setToastMsg(null)}><p>{toastMsg}</p></Toast>}
      </main>
    );
  }

  // Active untimed test view
  const current = questions[index];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  return (
    <main>
      <div className="box assess-runner">
        <div className="lesson-topbar">
          <button type="button" className="btn-ghost" onClick={() => setMode(null)}>
            ← خروج للاختبارات
          </button>
          <span className="pill subtle">بدون مؤقت • تم الإجابة: <span dir="ltr">{answeredCount}/{questions.length}</span></span>
        </div>

        <progress value={answeredCount} max={questions.length} aria-label="تقدم الإجابات" />

        <div className="assess-q-head">
          <span className="pill">{current.typeLabel}</span>
          {current.level && <span className="pill subtle" dir="ltr">{current.level}</span>}
          <small>{current.topic}</small>
        </div>

        <p className="assess-q-counter">سؤال {index + 1} من {questions.length}</p>
        <h2 dir={current.promptDir} className="assess-prompt">{current.prompt}</h2>

        <div className="assess-options">
          {current.options.map((opt, optIdx) => (
            <button
              key={`${current.id}-${optIdx}`}
              type="button"
              dir={current.optionDir}
              className={`assess-opt ${answers[index] === optIdx ? "picked" : ""}`}
              onClick={() => setAnswers(prev => ({ ...prev, [index]: optIdx }))}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="assess-nav">
          <button
            type="button"
            className="btn-ghost"
            disabled={index === 0}
            onClick={() => setIndex(i => Math.max(0, i - 1))}
          >
            السابق →
          </button>

          {index < questions.length - 1 ? (
            <button
              type="button"
              className="primary"
              onClick={() => setIndex(i => Math.min(questions.length - 1, i + 1))}
            >
              ← السؤال التالي
            </button>
          ) : (
            <button type="button" className="primary" onClick={submitExam}>
              {allAnswered ? "سلّم الاختبار وصحّحه ✅" : `سلّم الاختبار (${answeredCount}/${questions.length})`}
            </button>
          )}
        </div>

        <div className="assess-map" aria-label="التنقل بين الأسئلة">
          {questions.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`assess-dot ${i === index ? "active" : ""} ${answers[i] !== undefined ? "done" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`سؤال ${i + 1}`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {allAnswered && index < questions.length - 1 && (
          <div style={{ textAlign: "center", marginTop: "0.75rem" }}>
            <button type="button" className="primary" onClick={submitExam}>
              جاوبت كل الأسئلة — سلّم الاختبار وصحّحه الآن ✅
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
