type CertProps = {
  name: string;
  cefrLevel: string;
  cefrLabel: string;
  savedCount: number;
  grammarPassed: number;
  grammarTotal: number;
  pronDone: number;
  pronTotal: number;
  interviewDone: number;
  interviewTotal: number;
  bestScore: number;
  testsCount: number;
  onClose: () => void;
};

function getTier(grammarPassed: number, grammarTotal: number, bestScore: number, savedCount: number) {
  if (grammarPassed >= grammarTotal && bestScore >= 85) {
    return { badge: "🌟 شهادة الإتقان الشامل", titleEn: "Mastery Completion Certificate", color: "#0f766e" };
  }
  if (grammarPassed >= 18) {
    return { badge: "💎 شهادة إنجاز متقدم (C1–C2)", titleEn: "Advanced English Progress Certificate", color: "#0f766e" };
  }
  if (grammarPassed >= 9) {
    return { badge: "🥇 شهادة إنجاز متوسط (B1–B2)", titleEn: "Intermediate English Progress Certificate", color: "#b45309" };
  }
  if (grammarPassed >= 1 || savedCount >= 5) {
    return { badge: "🥉 شهادة بداية متميزة", titleEn: "Learning Milestone Certificate", color: "#92400e" };
  }
  return { badge: "🌱 شهادة انضمام وتحفيز", titleEn: "Self-Paced Learning Starter Certificate", color: "#475569" };
}

export default function CertificateModal(props: CertProps) {
  const {
    name,
    cefrLevel,
    cefrLabel,
    savedCount,
    grammarPassed,
    grammarTotal,
    pronDone,
    pronTotal,
    interviewDone,
    interviewTotal,
    bestScore,
    testsCount,
    onClose,
  } = props;

  const tier = getTier(grammarPassed, grammarTotal, bestScore, savedCount);
  const issueDate = new Date().toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" });
  const refId = `ITQ-${new Date().getFullYear()}-${String(grammarPassed).padStart(2, "0")}${String(savedCount).padStart(3, "0")}-${String(bestScore).padStart(2, "0")}`;

  return (
    <div
      className="modal-backdrop cert-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-card cert-modal" dir="rtl">
        <div className="modal-head no-print">
          <h2 id="cert-title">شهادة التقدير الذاتي</h2>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="إغلاق">✕</button>
        </div>

        <article className="cert-paper" style={{ borderColor: tier.color }}>
          <div className="cert-inner">
            <div className="cert-brand">
              <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" width={44} height={44} />
              <div>
                <strong>إتقان أكاديمي</strong>
                <span dir="ltr">English Without Barriers</span>
              </div>
            </div>

            <div className="cert-badge">{tier.badge}</div>
            <p className="cert-en-title" dir="ltr">{tier.titleEn}</p>

            <p className="cert-presents">تشهد منصة إتقان أكاديمي التعليمية المجانية بأن المتعلّم/ـة</p>
            <h3 className="cert-name">{name}</h3>
            <p className="cert-desc">
              قد أنجز خطوات تعليمية ذاتية موثّقة محليًا على المنصة بمستوى تقديري{" "}
              <strong><span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>{cefrLevel}</span> ({cefrLabel})</strong>
            </p>

            <div className="cert-stats">
              <div>
                <b>{grammarPassed} من {grammarTotal}</b>
                <span>دروس قواعد</span>
              </div>
              <div>
                <b>{savedCount}</b>
                <span>كلمة محفوظة</span>
              </div>
              <div>
                <b>{pronDone} من {pronTotal}</b>
                <span>دروس نطق</span>
              </div>
              <div>
                <b>{interviewDone} من {interviewTotal}</b>
                <span>أسئلة إنترفيو</span>
              </div>
              <div>
                <b dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>
                  {testsCount > 0 ? `${bestScore}%` : "—"}
                </b>
                <span>أعلى نتيجة اختبار</span>
              </div>
            </div>

            <div className="cert-meta">
              <span>تاريخ الإصدار: <b>{issueDate}</b></span>
              <span>رقم مرجعي محلي: <b dir="ltr">{refId}</b></span>
            </div>

            <p className="cert-disclaimer">
              تنويه أمانة: هذه شهادة تحفيز وإتمام تعلّم ذاتي صادرة محليًا من منصة إتقان أكاديمي المجانية (صدقة جارية لوجه الله)،
              وهي <strong>غير معتمدة أكاديميًا أو حكوميًا</strong> ولا تصلح للتصديق من وزارة الخارجية أو كبديل لاختبارات IELTS/TOEFL.
            </p>
          </div>
        </article>

        <div className="modal-actions no-print">
          <button type="button" className="primary" onClick={() => window.print()}>
            🖨 طباعة / حفظ الشهادة كـ PDF
          </button>
          <button type="button" className="btn-ghost" onClick={onClose}>إغلاق</button>
        </div>
      </div>
    </div>
  );
}
