import { useEffect, useRef, useState } from "react";
import Toast from "./Toast";
import {
  isCloudConfigured,
  signInWithGoogle,
  signOutGoogle,
  subscribeAuth,
  syncProgressWithCloud,
  type CloudUser,
} from "./cloudSync";

type Cup = {
  id: string;
  emoji: string;
  tier: string;
  title: string;
  met: boolean;
};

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
  const [streakInfo] = useState(updateStreak);
  const [cloudUser, setCloudUser] = useState<CloudUser | null>(null);
  const [syncBusy, setSyncBusy] = useState(false);
  const prevSavedCount = useRef(saved.length);

  useEffect(() => {
    if (!isCloudConfigured) return;
    let active = true;
    let unsub: (() => void) | null = null;
    void subscribeAuth(u => {
      if (active) setCloudUser(u);
    }).then(fn => {
      if (active) unsub = fn;
      else fn();
    });
    return () => {
      active = false;
      if (unsub) unsub();
    };
  }, []);

  async function handleGoogleSignIn() {
    setSyncBusy(true);
    try {
      const user = await signInWithGoogle();
      setCloudUser(user);
      if (!name && user.displayName) {
        localStorage.setItem("name", user.displayName);
        setName(user.displayName);
      }
      const { pulledRemote } = await syncProgressWithCloud(user);
      if (pulledRemote) {
        setPopup(`✅ أهلاً بيك يا ${user.displayName}! تمت مزامنة تقدمك من حساب جوجل — جاري تحديث الشاشة.`);
        setTimeout(() => window.location.reload(), 900);
      } else {
        setPopup(`✅ تم ربط حساب جوجل (${user.email}) وحفظ تقدمك السحابي بنجاح!`);
      }
    } catch (err) {
      const code = (err as { code?: string })?.code ?? "";
      if (code === "auth/popup-closed-by-user") {
        setPopup("تم إلغاء نافذة تسجيل الدخول بجوجل.");
      } else if (code === "auth/unauthorized-domain") {
        setPopup("الدومين ده لسه مش مضاف في Authorized domains داخل Firebase Console.");
      } else {
        setPopup("تعذر تسجيل الدخول بجوجل حاليًا. تقدر تكمّل استخدام الموقع محليًا بشكل طبيعي.");
      }
    } finally {
      setSyncBusy(false);
    }
  }

  async function handleManualSync() {
    if (!cloudUser) return;
    setSyncBusy(true);
    try {
      await syncProgressWithCloud(cloudUser);
      setPopup("☁️ تمت مزامنة تقدمك وكؤوسك وسجل اختباراتك مع حساب جوجل بنجاح!");
    } catch {
      setPopup("تعذرت المزامنة حاليًا. تأكد من الاتصال بالإنترنت وحاول تاني.");
    } finally {
      setSyncBusy(false);
    }
  }

  async function handleGoogleSignOut() {
    try {
      await signOutGoogle();
      setCloudUser(null);
      setPopup("تم تسجيل الخروج. تقدمك المحلي لسه محفوظ على جهازك بأمان.");
    } catch {
      setPopup("حصلت مشكلة أثناء تسجيل الخروج.");
    }
  }

  const n = saved.length;
  const grammarPassed = Number(localStorage.getItem("grammar") ?? 0);
  let testPassed = false;
  try {
    const hist = JSON.parse(localStorage.getItem("ewb_test_history") ?? "[]") as { passed?: boolean; mode?: string }[];
    testPassed = Array.isArray(hist) && hist.some(h => h.passed && (h.mode === "mini" || h.mode === "comprehensive"));
  } catch {}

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

  // Milestone pop-ups when user saves words or unlocks a new cup
  useEffect(() => {
    if (!name) return;
    const prev = prevSavedCount.current;
    prevSavedCount.current = n;

    const seenKey = "ewb_seen_cups";
    let seenCups: string[] = [];
    try { seenCups = JSON.parse(localStorage.getItem(seenKey) ?? "[]"); } catch {}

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

  // Comeback popup once per session if user returned after 2+ days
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
        {isCloudConfigured && (
          <div style={{ marginTop: "0.75rem", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem" }}>
            <button type="button" className="btn-ghost" disabled={syncBusy} onClick={() => void handleGoogleSignIn()}>
              {syncBusy ? "جاري الربط..." : "🔐 دخول بحساب جوجل (مزامنة اختيارية)"}
            </button>
            <a href={`${import.meta.env.BASE_URL}privacy.html`} target="_blank" rel="noreferrer" style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
              سياسة الخصوصية
            </a>
          </div>
        )}
      </form>
    );
  }

  let tip = "";
  if (n === 0) tip = "ابدأ بحفظ أول 5 كلمات في مجال شغلك عشان تفتح أول كأس برونزية 🥉.";
  else if (grammarPassed === 0) tip = "ممتاز في الكلمات! جرّب تبويب «القواعد» وابدأ بدرس Present Simple.";
  else if (grammarPassed < 3) tip = `قطعت شوط حلو في القواعد (${grammarPassed}/26). كمّل درس جديد النهارده!`;
  else tip = `أداءك قوي جدًا! فاضلك ${nextMilestone - n} كلمة للوصول لـ ${nextMilestone} كلمة محفوظة.`;

  function exportProgress() {
    const data = {
      app: "english-without-barriers",
      exported_at: new Date().toISOString(),
      name: localStorage.getItem("name") ?? "",
      saved: JSON.parse(localStorage.getItem("saved") ?? "[]"),
      grammar: Number(localStorage.getItem("grammar") ?? 0),
      grammar_passed_ids: JSON.parse(localStorage.getItem("grammar_passed_ids") ?? "[]"),
      grammar_read: JSON.parse(localStorage.getItem("grammar_read") ?? "[]"),
      pron_done: JSON.parse(localStorage.getItem("pron_done") ?? "[]"),
      ewb_streak: Number(localStorage.getItem("ewb_streak") ?? 0),
      ewb_last_day: localStorage.getItem("ewb_last_day") ?? "",
      ewb_seen_cups: JSON.parse(localStorage.getItem("ewb_seen_cups") ?? "[]"),
      ewb_interview_done: JSON.parse(localStorage.getItem("ewb_interview_done") ?? "[]"),
      ewb_test_history: JSON.parse(localStorage.getItem("ewb_test_history") ?? "[]"),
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
          <span className="pill subtle">🔥 سلسلة: {streakInfo.streak} يوم</span>
          <span className="pill subtle">🏆 {earned.length}/{cups.length} كؤوس</span>
        </div>
        <span className="coach-note">رفيق محلي ذكي (<span dir="ltr">$0</span> — بدون API مدفوع)</span>
      </div>

      <p>{n === 0 ? `يلا يا ${name}، حفظت 0 من ${total} كلمة.` : `آخر كلمة حفظتها: ${saved[n - 1]} • معاك ${n} من ${total}.`}</p>
      <div className="coach-progress-wrap">
        <progress value={n} max={nextMilestone} aria-label="التقدم نحو الهدف التالي" />
        <small dir="ltr">{n} / {nextMilestone}</small>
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
        {isCloudConfigured && !cloudUser && (
          <button type="button" className="primary" style={{ width: "auto", margin: 0, padding: "0.44rem 0.9rem", fontSize: "0.84rem" }} disabled={syncBusy} onClick={() => void handleGoogleSignIn()}>
            {syncBusy ? "جاري الربط..." : "🔐 دخول بحساب جوجل للمزامنة"}
          </button>
        )}
        {isCloudConfigured && cloudUser && (
          <>
            <span className="pill subtle" title={cloudUser.email}>
              ☁️ {cloudUser.displayName}
            </span>
            <button type="button" className="btn-ghost" disabled={syncBusy} onClick={() => void handleManualSync()}>
              {syncBusy ? "جاري المزامنة..." : "🔄 مزامنة الآن"}
            </button>
            <button type="button" className="btn-ghost" onClick={() => void handleGoogleSignOut()}>
              تسجيل خروج
            </button>
          </>
        )}
        <button type="button" className="btn-ghost" onClick={exportProgress}>
          ⬇ تصدير تقدمك (نسخة احتياطية)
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
        <a href={`${import.meta.env.BASE_URL}privacy.html`} target="_blank" rel="noreferrer" style={{ fontSize: "0.78rem", color: "var(--muted)", alignSelf: "center", marginInlineStart: "auto" }}>
          الخصوصية
        </a>
      </div>

      {popup && (
        <Toast onClose={() => setPopup(null)}>
          <p>{popup}</p>
        </Toast>
      )}
    </div>
  );
}