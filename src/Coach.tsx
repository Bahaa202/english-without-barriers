import { useEffect, useRef, useState } from "react";
import Toast from "./Toast";
import CertificateModal from "./CertificateModal";

type Cup = {
  id: string;
  emoji: string;
  tier: string;
  title: string;
  met: boolean;
};

type TestAttempt = {
  passed?: boolean;
  mode?: string;
  percent?: number;
  weakTopics?: { topic: string; missed: number; total: number }[];
};

const GRAMMAR_TOTAL = 26;
const PRON_TOTAL = 12;
const INTERVIEW_TOTAL = 82;

function estimateCefr(grammarPassed: number, hasStrongTest: boolean): { level: string; label: string } {
  if (grammarPassed >= 24 && hasStrongTest) return { level: "C2", label: "إتقان متقدم" };
  if (grammarPassed >= 19) return { level: "C1", label: "متقدم" };
  if (grammarPassed >= 14) return { level: "B2", label: "فوق المتوسط" };
  if (grammarPassed >= 9) return { level: "B1", label: "متوسط" };
  if (grammarPassed >= 4) return { level: "A2", label: "أساسي متقدم" };
  return { level: "A1", label: "تأسيسي" };
}

function readArray(key: string): unknown[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function updateStreak(): { streak: number; gapDays: number } {
  const today = new Date().toISOString().slice(0, 10);
  const last = localStorage.getItem("ewb_last_day");
  let streak = Number(localStorage.getItem("ewb_streak") ?? 0);
  let gapDays = 0;

  if (!last) {
    streak = 1;
  } else if (last !== today) {
    gapDays = Math.max(0, Math.round((new Date(today).getTime() - new Date(last).getTime()) / 86400000));
    streak = gapDays === 1 ? streak + 1 : 1;
  } else if (streak === 0) {
    streak = 1;
  }

  localStorage.setItem("ewb_last_day", today);
  localStorage.setItem("ewb_streak", String(streak));
  return { streak, gapDays };
}

export default function Coach({ saved, total }: { saved: string[]; total: number }) {
  const [name, setName] = useState(() => localStorage.getItem("name") ?? "");
  const [draft, setDraft] = useState("");
  const [popup, setPopup] = useState<string | null>(null);
  const [showDash, setShowDash] = useState(false);
  const [showCert, setShowCert] = useState(false);
  const [streakInfo] = useState(updateStreak);
  const prevSavedCount = useRef(saved.length);

  const n = saved.length;
  const passedIds = readArray("grammar_passed_ids");
  const grammarPassed = Math.max(Number(localStorage.getItem("grammar") ?? 0), passedIds.length);
  const grammarRemaining = Math.max(0, GRAMMAR_TOTAL - grammarPassed);
  const pronDone = readArray("pron_done").length;
  const interviewDone = readArray("ewb_interview_done").length;

  const history = readArray("ewb_test_history") as TestAttempt[];
  const testsCount = history.length;
  const passedTests = history.filter(h => h.passed).length;
  const failedTests = testsCount - passedTests;
  const percents = history.map(h => (typeof h.percent === "number" ? h.percent : 0));
  const avgScore = testsCount > 0 ? Math.round(percents.reduce((a, b) => a + b, 0) / testsCount) : 0;
  const bestScore = testsCount > 0 ? Math.max(...percents) : 0;
  const testPassed = history.some(h => h.passed && (h.mode === "mini" || h.mode === "comprehensive"));

  // Aggregate weak grammar topics across all attempts
  const weakMap = new Map<string, number>();
  for (const h of history) {
    if (!Array.isArray(h.weakTopics)) continue;
    for (const wt of h.weakTopics) {
      if (!wt?.topic || !wt.missed) continue;
      weakMap.set(wt.topic, (weakMap.get(wt.topic) ?? 0) + wt.missed);
    }
  }
  const weakTopics = [...weakMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const cefr = estimateCefr(grammarPassed, testPassed);

  // Weighted overall learning progress (transparent local formula)
  const wordScore = Math.min(1, n / 200);
  const grammarScore = Math.min(1, grammarPassed / GRAMMAR_TOTAL);
  const pronScore = Math.min(1, pronDone / PRON_TOTAL);
  const intScore = Math.min(1, interviewDone / INTERVIEW_TOTAL);
  const overallPct = Math.round((wordScore * 0.25 + grammarScore * 0.45 + pronScore * 0.15 + intScore * 0.15) * 100);

  const cups: Cup[] = [
    { id: "b1", emoji: "🥉", tier: "برونزية", title: "أول 5 كلمات", met: n >= 5 },
    { id: "b2", emoji: "🥉", tier: "برونزية", title: "أول درس قواعد", met: grammarPassed >= 1 },
    { id: "s1", emoji: "🥈", tier: "فضية", title: "25 كلمة محفوظة", met: n >= 25 },
    { id: "s2", emoji: "🥈", tier: "فضية", title: "3 دروس قواعد", met: grammarPassed >= 3 },
    { id: "s3", emoji: "🥈", tier: "فضية", title: "سلسلة 7 أيام", met: streakInfo.streak >= 7 },
    { id: "g1", emoji: "🥇", tier: "ذهبية", title: "100 كلمة محفوظة", met: n >= 100 },
    { id: "g2", emoji: "🥇", tier: "ذهبية", title: "6 دروس قواعد", met: grammarPassed >= 6 },
    { id: "g3", emoji: "🥇", tier: "ذهبية", title: "اجتياز اختبار (85% فأعلى)", met: testPassed },
    { id: "d1", emoji: "💎", tier: "ماسية", title: "إتمام 14 درس قواعد", met: grammarPassed >= 14 },
    { id: "d2", emoji: "👑", tier: "إتقان", title: "إتمام 18 درس قواعد", met: grammarPassed >= 18 },
    { id: "d3", emoji: "🌟", tier: "إتقان شامل", title: "كل القواعد (26 درس)", met: grammarPassed >= 26 },
  ];

  const earned = cups.filter(c => c.met);
  const earnedKey = earned.map(c => c.id).join(",");
  const nextMilestone = (Math.floor(n / 10) + 1) * 10;

  useEffect(() => {
    if (!name) return;
    const prev = prevSavedCount.current;
    prevSavedCount.current = n;

    const seenKey = "ewb_seen_cups";
    const seenCups = readArray(seenKey) as string[];

    const newlyEarned = earned.filter(c => !seenCups.includes(c.id));
    if (newlyEarned.length > 0) {
      const c = newlyEarned[0];
      localStorage.setItem(seenKey, JSON.stringify([...seenCups, ...newlyEarned.map(x => x.id)]));
      setPopup(`${c.emoji} مبروك يا ${name}! كسبت كأس ${c.tier}: «${c.title}». كمّل طريقك نحو الوظيفة اللي بتستاهلها!`);
      return;
    }

    if (n > prev && (n === 1 || n % 10 === 0)) {
      setPopup(
        n === 1
          ? `🎉 أول كلمة اتحفظت يا ${name}! كل رحلة كبيرة بتبدأ بخطوة.`
          : `🔥 عاش يا ${name}! وصلت لـ ${n} كلمة محفوظة — فاضلك ${nextMilestone - n} للهدف الجاي.`
      );
    }
  }, [n, name, earnedKey, nextMilestone]);

  useEffect(() => {
    if (!name || streakInfo.gapDays < 2) return;
    const shown = sessionStorage.getItem("ewb_comeback_shown");
    if (!shown) {
      sessionStorage.setItem("ewb_comeback_shown", "1");
      setPopup(`👋 نورت تاني يا ${name}! غبت ${streakInfo.gapDays} أيام والأهم إنك رجعت. خلينا نراجع 5 كلمات بسرعة النهارده!`);
    }
  }, [name, streakInfo.gapDays]);

  if (!name) {
    return (
      <form
        className="coach"
        onSubmit={e => {
          e.preventDefault();
          const v = draft.trim();
          if (v) {
            localStorage.setItem("name", v);
            setName(v);
            setPopup(`أهلاً بيك يا ${v} في إتقان أكاديمي! أنا رفيقك الذكي المجاني، هتابع تقدمك وكؤوسك خطوة بخطوة 💪`);
          }
        }}
      >
        <p><strong>أهلاً بيك في إتقان أكاديمي 👋</strong></p>
        <p>أنا رفيقك في الرحلة (نظام ذكي مجاني بيتابع تقدمك محليًا). اسمك إيه؟</p>
        <div className="coach-form">
          <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="اكتب اسمك هنا..." aria-label="اسمك" />
          <button type="submit" className="primary">ابدأ</button>
        </div>
      </form>
    );
  }

  let tip = "";
  if (weakTopics.length > 0) tip = `أكتر نقطة محتاجة مراجعة حاليًا: «${weakTopics[0][0]}» — ارجع لدرسها في تبويب القواعد وجرّب الكويز تاني.`;
  else if (n === 0) tip = "ابدأ بحفظ أول 5 كلمات في مجال شغلك عشان تفتح أول كأس برونزية 🥉.";
  else if (grammarPassed === 0) tip = "ممتاز في الكلمات! جرّب تبويب «القواعد» وابدأ بدرس Present Simple.";
  else if (grammarPassed < 3) tip = `قطعت شوط حلو في القواعد (${grammarPassed} من ${GRAMMAR_TOTAL}). كمّل درس جديد النهارده!`;
  else tip = `أداءك قوي جدًا! فاضلك ${nextMilestone - n} كلمة للوصول لـ ${nextMilestone} كلمة محفوظة.`;

  function exportProgress() {
    const data = {
      app: "english-without-barriers",
      exported_at: new Date().toISOString(),
      name: localStorage.getItem("name") ?? "",
      saved: readArray("saved"),
      grammar: Number(localStorage.getItem("grammar") ?? 0),
      grammar_passed_ids: readArray("grammar_passed_ids"),
      grammar_read: readArray("grammar_read"),
      pron_done: readArray("pron_done"),
      ewb_streak: Number(localStorage.getItem("ewb_streak") ?? 0),
      ewb_last_day: localStorage.getItem("ewb_last_day") ?? "",
      ewb_seen_cups: readArray("ewb_seen_cups"),
      ewb_interview_done: readArray("ewb_interview_done"),
      ewb_test_history: readArray("ewb_test_history"),
      ewb_theme: localStorage.getItem("ewb_theme") ?? "",
      ewb_speech_rate: localStorage.getItem("ewb_speech_rate") ?? "",
      ewb_stories_done: readArray("ewb_stories_done"),
      ewb_story_accent: localStorage.getItem("ewb_story_accent") ?? "",
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `itqan-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setPopup("تم تنزيل ملف النسخة الاحتياطية لتقدمك على جهازك ✅");
  }

  async function importProgress(file: File | undefined) {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as Record<string, unknown>;
      if (parsed.app !== "english-without-barriers" || !Array.isArray(parsed.saved)) {
        setPopup("ملف النسخة الاحتياطية ده مش صالح. اختار ملف مصدَّر من إتقان أكاديمي.");
        return;
      }
      if (typeof parsed.name === "string" && parsed.name.trim()) {
        localStorage.setItem("name", parsed.name.trim());
      }
      localStorage.setItem("saved", JSON.stringify(parsed.saved));
      localStorage.setItem("grammar", String(Number(parsed.grammar ?? 0)));
      if (Array.isArray(parsed.grammar_passed_ids)) {
        localStorage.setItem("grammar_passed_ids", JSON.stringify(parsed.grammar_passed_ids));
      } else {
        localStorage.removeItem("grammar_passed_ids");
      }
      if (Array.isArray(parsed.grammar_read)) localStorage.setItem("grammar_read", JSON.stringify(parsed.grammar_read));
      if (Array.isArray(parsed.pron_done)) localStorage.setItem("pron_done", JSON.stringify(parsed.pron_done));
      if (typeof parsed.ewb_streak === "number") localStorage.setItem("ewb_streak", String(parsed.ewb_streak));
      if (typeof parsed.ewb_last_day === "string" && parsed.ewb_last_day) localStorage.setItem("ewb_last_day", parsed.ewb_last_day);
      if (Array.isArray(parsed.ewb_seen_cups)) localStorage.setItem("ewb_seen_cups", JSON.stringify(parsed.ewb_seen_cups));
      if (Array.isArray(parsed.ewb_interview_done)) localStorage.setItem("ewb_interview_done", JSON.stringify(parsed.ewb_interview_done));
      if (Array.isArray(parsed.ewb_test_history)) localStorage.setItem("ewb_test_history", JSON.stringify(parsed.ewb_test_history));
      if (parsed.ewb_theme === "light" || parsed.ewb_theme === "dark") localStorage.setItem("ewb_theme", parsed.ewb_theme);
      if (typeof parsed.ewb_speech_rate === "string" && parsed.ewb_speech_rate) localStorage.setItem("ewb_speech_rate", parsed.ewb_speech_rate);
      if (Array.isArray(parsed.ewb_stories_done)) localStorage.setItem("ewb_stories_done", JSON.stringify(parsed.ewb_stories_done));
      if (parsed.ewb_story_accent === "en-GB" || parsed.ewb_story_accent === "en-US") localStorage.setItem("ewb_story_accent", parsed.ewb_story_accent);
      window.location.reload();
    } catch {
      setPopup("حصل خطأ أثناء قراءة الملف. اتأكد إنه ملف JSON سليم.");
    }
  }

  return (
    <div className="coach">
      <div className="coach-top">
        <div>
          <strong>نورت يا {name} 👋</strong>
          <span className="pill" title="تقدير تقريبي بناءً على الدروس المجتازة محليًا">المستوى: <span dir="ltr">{cefr.level}</span></span>
          <span className="pill subtle">🔥 {streakInfo.streak} يوم</span>
          <span className="pill subtle">🏆 {earned.length}/{cups.length}</span>
        </div>
        <span className="coach-note">تقدمك محفوظ محليًا (<span dir="ltr">$0</span> — بدون سيرفر)</span>
      </div>

      <div className="coach-kpis" aria-label="ملخّص التقدّم">
        <div className="kpi-item">
          <b dir="ltr" style={{ unicodeBidi: "isolate" }}>{grammarPassed} / {GRAMMAR_TOTAL}</b>
          <span>دروس قواعد مجتازة</span>
        </div>
        <div className="kpi-item">
          <b dir="ltr" style={{ unicodeBidi: "isolate" }}>{n}</b>
          <span>كلمة محفوظة (من {total})</span>
        </div>
        <div className="kpi-item">
          <b dir="ltr" style={{ unicodeBidi: "isolate" }}>{testsCount > 0 ? `${avgScore}%` : "—"}</b>
          <span>متوسط الاختبارات ({testsCount})</span>
        </div>
        <div className="kpi-item">
          <b dir="ltr" style={{ unicodeBidi: "isolate" }}>{overallPct}%</b>
          <span>التقدّم العام</span>
        </div>
      </div>

      <div className="coach-progress-wrap">
        <progress value={overallPct} max={100} aria-label="التقدم العام في المنصة" />
        <small dir="ltr">{overallPct}%</small>
      </div>
      <div className="coach-tip-box">💡 {tip}</div>

      <div className="cups-strip" aria-label="الكؤوس والإنجازات">
        {cups.map(c => (
          <span key={c.id} className={`cup-pill ${c.met ? "met" : ""}`} title={`${c.tier}: ${c.title}`}>
            {c.emoji} {c.title}
          </span>
        ))}
      </div>

      <div className="backup-row">
        <button type="button" className="btn-ghost" onClick={() => setShowDash(v => !v)} aria-expanded={showDash}>
          {showDash ? "▲ إخفاء لوحة التقدّم" : "📊 لوحة التقدّم ونقاط الضعف"}
        </button>
        <button type="button" className="btn-ghost" onClick={() => setShowCert(true)}>
          🏆 شهادتك للمشاركة
        </button>
        <button type="button" className="btn-ghost" onClick={exportProgress}>
          ⬇ تصدير تقدمك
        </button>
        <label className="btn-ghost import-label">
          ⬆ استيراد تقدم
          <input
            type="file"
            accept="application/json"
            style={{ display: "none" }}
            onChange={e => { void importProgress(e.target.files?.[0]); e.target.value = ""; }}
          />
        </label>
      </div>

      {showDash && (
        <section className="coach-dashboard" aria-label="لوحة التقدم التفصيلية">
          <div className="dash-grid">
            <div className="dash-card">
              <h4>المستوى والدروس</h4>
              <p>مستواك التقديري: <strong>{cefr.level} ({cefr.label})</strong></p>
              <ul>
                <li>القواعد المكتملة: <b>{grammarPassed} من {GRAMMAR_TOTAL}</b> (المتبقي: <b>{grammarRemaining}</b>)</li>
                <li>دروس النطق: <b>{pronDone} من {PRON_TOTAL}</b></li>
                <li>أسئلة الإنترفيو المتدرَّب عليها: <b>{interviewDone} من {INTERVIEW_TOTAL}</b></li>
                <li>الهدف التالي في الكلمات: <b>{n} من {nextMilestone}</b></li>
              </ul>
            </div>
            <div className="dash-card">
              <h4>نتائج الاختبارات (<span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>85%+</span>)</h4>
              {testsCount === 0 ? (
                <p className="dash-muted">لسه ما خضتش أي اختبار في تبويب «اختبارات». ابدأ باختبار سريع 10 أسئلة عشان تظهرلك تحليلاتك!</p>
              ) : (
                <ul>
                  <li>إجمالي المحاولات: <b dir="ltr">{testsCount}</b> (ناجح: <b dir="ltr">{passedTests}</b> • محتاج إعادة: <b dir="ltr">{failedTests}</b>)</li>
                  <li>متوسط الدرجات: <b dir="ltr">{avgScore}%</b></li>
                  <li>أعلى درجة: <b dir="ltr">{bestScore}%</b></li>
                </ul>
              )}
            </div>
          </div>

          <div className="dash-card">
            <h4>أضعف الموضوعات اللي محتاجة مراجعة</h4>
            {weakTopics.length === 0 ? (
              <p className="dash-muted">
                {testsCount === 0
                  ? "هتظهر هنا الموضوعات اللي تغلط فيها تلقائيًا بعد أول اختبار في تبويب «اختبارات»."
                  : "ممتاز! مفيش نقاط ضعف متكررة مسجلة في محاولاتك الحالية 🎉"}
              </p>
            ) : (
              <div className="weak-chips">
                {weakTopics.map(([topic, missed]) => (
                  <span key={topic} className="pill warn-pill">
                    {topic} (<b dir="ltr">{missed}</b> خطأ)
                  </span>
                ))}
              </div>
            )}
          </div>
          <p className="dash-footnote">ملاحظة أمانة: المستوى التقديري والتوصيات بتتحسب محليًا بقواعد واضحة (Rule-Based) من سجل جهازك بدون AI مدفوع أو إرسال أي بيانات لسيرفر خارجي.</p>
        </section>
      )}

      {showCert && (
        <CertificateModal
          name={name}
          cefrLevel={cefr.level}
          cefrLabel={cefr.label}
          savedCount={n}
          grammarPassed={grammarPassed}
          grammarTotal={GRAMMAR_TOTAL}
          pronDone={pronDone}
          pronTotal={PRON_TOTAL}
          interviewDone={interviewDone}
          interviewTotal={INTERVIEW_TOTAL}
          bestScore={bestScore}
          testsCount={testsCount}
          streak={streakInfo.streak}
          onClose={() => setShowCert(false)}
        />
      )}

      {popup && (
        <Toast onClose={() => setPopup(null)}>
          <p>{popup}</p>
        </Toast>
      )}
    </div>
  );
}