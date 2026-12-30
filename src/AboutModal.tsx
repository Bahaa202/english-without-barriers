export default function AboutModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-card" dir="rtl">
        <div className="modal-head">
          <h2 id="about-title">عن إتقان أكاديمي والتراخيص</h2>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="إغلاق">✕</button>
        </div>

        <section className="about-sec">
          <p className="about-mission">
            <strong>إتقان أكاديمي (English Without Barriers)</strong> منصة خيرية مجانية تمامًا (<strong>صدقة جارية لوجه الله</strong>) لمساعدة الشباب والطلبة في مصر والعالم العربي على إتقان الإنجليزي العملي لسوق العمل والدراسة الجامعية بنطق بريطاني وأمريكي واضح — بدون إعلانات أو اشتراكات أو APIs مدفوعة.
          </p>
        </section>

        <section className="about-sec">
          <h3>ماذا تضم المنصة الآن؟</h3>
          <ul className="about-list">
            <li><strong>13,395 كلمة مراجَعة بشريًا 100%</strong> عبر <strong>11 مسارًا</strong>: العمل والإنترفيو والعام + <strong>7 تخصصات طبية</strong> + <strong>7 تخصصات هندسية</strong> + <strong>6 تخصصات علمية</strong> (العدد مفتوح ويزيد تلقائيًا مع كل تحديث).</li>
            <li><strong>738 جملة عملية فريدة</strong> + <strong>12 قصة مسموعة متدرّجة</strong> (<code>A1 → C1</code>، من المدارس حتى الطب والهندسة والعلوم) بلكنة أمريكية أو بريطانية وتظليل جملة بجملة، مع تحكم سرعة (<code>0.75× / 1× / 1.25×</code>) وتكرار <code>×2</code> وتسجيل صوتي محلي.</li>
            <li><strong>26 درس قواعد متدرّج</strong> (<span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>A1 → C2</span>) مع <strong>390 سؤالًا</strong> فريدًا وعتبة نجاح <strong>85%</strong>.</li>
            <li><strong>12 درس نطق</strong> (<code>UK vs US</code> + وصل الكلام والـ Schwa) و<strong>82 سؤال إنترفيو</strong> (10 لكل مسار + 12 للطبي!) + محلّل CV محلي (PDF / Word / TXT).</li>
            <li><strong>لوحة تقدّم وشهادة تحفيزية من 5 مستويات</strong> (انطلاقة ← برونزي ← فضي ← ذهبي ← ماسي) قابلة للتحميل كصورة <code>PNG</code> والمشاركة والطباعة + 11 كأسًا ومركز اختبارات غير مؤقت (10 / 30 / 45 سؤالًا).</li>
          </ul>
        </section>

        <section className="about-sec">
          <h3>المصادر والتراخيص (Sources &amp; Licenses)</h3>
          <ul className="about-list">
            <li>
              <a href="https://freedict.org/" target="_blank" rel="noreferrer"><strong>FreeDict eng-ara</strong></a> — معانٍ عربية أولية (ترخيص <strong>GPL</strong>).
            </li>
            <li>
              <a href="https://github.com/hermitdave/FrequencyWords" target="_blank" rel="noreferrer"><strong>FrequencyWords</strong></a> — ترتيب شيوع الكلمات الإنجليزية (ترخيص <strong>CC BY-SA 4.0</strong>).
            </li>
            <li>
              <a href="https://github.com/open-dict-data/ipa-dict" target="_blank" rel="noreferrer"><strong>open-dict-data/ipa-dict</strong></a> — بيانات النطق الصوتي <code>IPA</code> للإنجليزية البريطانية والأمريكية <em>(يُراجع الترخيص قبل أي استخدام تجاري مستقبلي)</em>.
            </li>
            <li>
              <a href="https://github.com/JoseLlarena/Britfone" target="_blank" rel="noreferrer"><strong>JoseLlarena/Britfone</strong></a> — قاموس النطق البريطاني <code>RP</code> لسد فجوات <code>en_UK</code> (ترخيص <strong>MIT</strong>).
            </li>
            <li>
              <a href="https://en.wiktionary.org/" target="_blank" rel="noreferrer"><strong>English Wiktionary</strong></a> — نطق <code>IPA</code> إضافي للمصطلحات الطبية والتقنية الحديثة (ترخيص <strong>CC BY-SA 4.0</strong>).
            </li>
          </ul>
        </section>

        <section className="about-sec">
          <h3>الخصوصية والصدق في البيانات</h3>
          <ul className="about-list">
            <li>كل بيانات تقدمك، تسجيلاتك الصوتية، وملفات الـ CV تُعالَج <strong>محليًا على جهازك فقط</strong> ولا تُرفع لأي سيرفر.</li>
            <li>الكلمات غير الموجودة في القواميس الموثّقة تُوسَم بـ <strong>«تحت المراجعة»</strong> دون اختراع أي نطق.</li>
            <li>المحتوى الطبي والهندسي والعلمي <strong>تعليمي لتعلّم المصطلحات فقط</strong> ولا يُعد مرجعًا تشخيصيًا أو استشارة مهنية.</li>
          </ul>
        </section>

        <div className="modal-actions">
          <a
            href="https://github.com/Bahaa202/english-without-barriers"
            target="_blank"
            rel="noreferrer"
            className="primary-link"
          >
            ساهم معنا على GitHub ↗
          </a>
          <button type="button" className="btn-ghost" onClick={onClose}>إغلاق</button>
        </div>
      </div>
    </div>
  );
}
