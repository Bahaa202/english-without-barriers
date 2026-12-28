<div align="center">
  <img src="public/icon-192.png" width="96" height="96" alt="إتقان أكاديمي — English Without Barriers logo" />
  <h1>إتقان أكاديمي — English Without Barriers</h1>
  <p><strong>Learn. Speak. Work. Succeed.</strong></p>
  <p>
    منصة مجانية تمامًا (صدقة جارية لوجه الله) لتعلّم الإنجليزي العملي لسوق العمل والمجال الطبي، موجّهة للشباب المصري والعربي، مع نطق بريطاني وأمريكي بدون إعلانات أو اشتراكات أو APIs مدفوعة.
  </p>
  <p>
    A 100% free, zero-budget, Arabic-first Progressive Web App (PWA) helping Egyptian and Arab job seekers and medical students build practical English and British/American pronunciation.
  </p>
  <p>
    <a href="https://bahaa202.github.io/english-without-barriers/"><strong>🚀 افتح المنصة مباشرة / Live App</strong></a>
  </p>
  <p>
    <img alt="Live on GitHub Pages" src="https://img.shields.io/badge/Live-GitHub%20Pages-2f6b5f" />
    <img alt="PWA Offline Ready" src="https://img.shields.io/badge/PWA-Offline%20Ready-2f6b5f" />
    <img alt="Cost Free" src="https://img.shields.io/badge/Cost-100%25%20Free-c99a2e" />
    <img alt="React 19 + Vite + TypeScript" src="https://img.shields.io/badge/Stack-React%20%2B%20Vite%20%2B%20TS-35495e" />
  </p>
</div>

---

## الرسالة والهدف | Mission

شباب كتير شاطرين في مجالاتهم بيتعثروا في مقابلات الشغل أو الدراسة الجامعية بسبب النطق أو ضعف الإنجليزي العملي، مع إن الكورسات المدفوعة أسعارها فوق طاقة ناس كتير في بداية حياتهم.

**إتقان أكاديمي** اتبنت كعمل خيري مجاني بالكامل (وقف لله) علشان أي طالب أو خريج يقدر يتدرب على كلمات وجمل الشغل، يفهم القواعد بالعربي ببساطة، ويظبط نطقه باللهجة البريطانية والأمريكية **من موبايله أو جهازه وبدون إنترنت بعد أول فتح**.

---

## المميزات الحالية | Features

| التبويب / الميزة | الوصف |
| --- | --- |
| **الكلمات (`Words`)** | **7,875 كلمة** مقسّمة إلى **9 مسارات** (ومسار المجال الطبي مقسّم داخليًا إلى **7 تخصصات** مستقلة)، مع نطق بريطاني وأمريكي عبر `speechSynthesis`، كتابة `IPA` + تقريبي بالعربي، بحث وتصفية، وحفظ الكلمات. المسارات المتخصصة بتتحمّل بسرعة، ومسار `general` بيتحمّل عند الطلب (`lazy-load`). |
| **الجمل (`Sentences`)** | **341 جملة عملية فريدة** موزعة على مسارات سوق العمل والمجال الطبي (0 تكرار)، مع فلترة وبحث بالعربي والإنجليزي. |
| **التسجيل الصوتي (`Shadowing`)** | تسجيل صوتي محلي على جهاز المتعلم فقط عبر `MediaRecorder` لتقليد الجمل ومقارنة النطق. **الصوت لا يُرفع لأي سيرفر أبدًا.** |
| **النطق (`Pronunciation`)** | **8 دروس عملية بالعربي** للتمييز بين `p/b` و`f/v` و`th` و`r` البريطاني/الأمريكي و`flap t` ونهايات `-ed` والحروف الصامتة وتشديد المقاطع (`Word Stress`). |
| **القواعد (`Grammar`)** | **14 درسًا متدرجًا من `A1` إلى `C1`** (المضارع البسيط حتى `Causative` و`Mixed Conditionals` و`Inversion` و`Cleft Sentences` و`Subjunctive`) مع بوابة قراءة، كويز 10 أسئلة لكل درس (شرط النجاح ≥ 7/10)، وروابط فيديو يوتيوب عربية موثّقة عند الحاجة للمراجعة. |
| **المدرب التحفيزي (`Coach`)** | نظام تحفيز محلي مجاني (`Rule-Based`) يتابع التقدم اليومي (`Streak`) ورسائل التهنئة و**8 كؤوس** من أول 5 كلمات حتى الكأس الماسي (إتمام 14 درس قواعد). |
| **الكويز (`Quiz`)** | اختبارات سريعة من كلمات المسارات المتخصصة لمراجعة الفهم والمعاني. |
| **نسخ احتياطي وتطبيق أوفلاين (`PWA`)** | تصدير واستيراد التقدم بصيغة `JSON`، حفظ محلي عبر `localStorage`، وواجهة RTL مع الوضع الليلي (`Dark Mode`) وتحديث تلقائي للـ Service Worker. |

> **ملاحظة طبية:** محتوى المسار الطبي تعليمي ومخصّص لتعلّم المصطلحات فقط، ولا يُعد مرجعًا تشخيصيًا أو بديلًا عن الاستشارة الطبية المتخصصة.

---

## إحصائيات المحتوى الموثّقة | Verified Content Stats

إجمالي الكلمات الحالي: **7,875 كلمة** (إجمالي المسارات المتخصصة المراجَعة: **2,773 كلمة** + العام: **5,102 كلمة**) — الهدف الكلي: **11,200 كلمة**.

| المسار (`id`) | الاسم | الكلمات الحالية | الهدف | بدون `IPA` موثّق (`needs_review`) | معانٍ غير مراجَعة | حجم الملف |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| `general` | عام | 5,102 | 5,400 | 609 | 5,101 | 1,141 KB |
| `medical` | المجال الطبي (7 تخصصات) | 630 | 800 | 196 | 0 | 200 KB |
| `it` | تكنولوجيا المعلومات | 440 | 1,500 | 127 | 0 | 108 KB |
| `customer-service` | خدمة العملاء | 372 | 800 | 59 | 0 | 102 KB |
| `business` | البيزنس | 354 | 500 | 55 | 0 | 93 KB |
| `marketing` | التسويق | 311 | 700 | 95 | 0 | 82 KB |
| `sales` | المبيعات | 260 | 700 | 55 | 0 | 67 KB |
| `interviews` | المقابلات | 212 | 400 | 28 | 0 | 59 KB |
| `hr` | الوظيفة والـ HR | 194 | 400 | 45 | 0 | 49 KB |
| **الإجمالي** | **9 مسارات** | **7,875** | **11,200** | **1,269** | **5,101** | **1,901 KB** |

### تقسيم المجال الطبي (7 تخصصات مستقلة — CSV وJSON لكل تخصص)

داخل `content/medical/*.csv` و`public/data/tracks/medical/*.json`:

| التخصص (`id`) | الاسم | الكلمات | بدون `IPA` (`needs_review`) |
| --- | --- | ---: | ---: |
| `medicine` | طب بشري | 127 | 29 |
| `pharmacy` | صيدلة | 98 | 32 |
| `physiotherapy` | علاج طبيعي | 87 | 34 |
| `dentistry` | أسنان | 81 | 30 |
| `veterinary` | بيطري | 79 | 25 |
| `nursing` | تمريض | 79 | 19 |
| `labs` | تحاليل وأشعة | 79 | 27 |

> *سياسة الصدق في البيانات:* لا نخترع أي نطق `IPA` أو معنى غير مؤكد. الكلمات غير الموجودة في `ipa-dict` تُعلَّم بـ `needs_review: true`، والمعاني الآلية من `FreeDict` تحمل شارة **«غير مراجَع»** (`meaning_reviewed: false`) حتى يراجعها متطوعون.

---

## التقنية وبنية البيانات | Architecture & Pipeline

- **الواجهة:** React 19 + TypeScript + Vite 8 + `vite-plugin-pwa` (Workbox)
- **التخزين:** ملفات `JSON` ثابتة + `localStorage` محليًا (بدون Backend أو قاعدة بيانات أو تكلفة استضافة)
- **الصوت:** Web Speech API (`speechSynthesis`) للاستماع + `MediaRecorder` للتسجيل المحلي فقط
- **النشر:** GitHub Pages عبر GitHub Actions (`.github/workflows/deploy.yml`)

```text
content/*.csv
   │
   ▼
build.py                  ← يجلب IPA من open-dict-data/ipa-dict ويحوّله لتقريب عربي -> words.json
   │
   ▼
clean_general.py          ← ينظّف الأسماء وشظايا الاختصارات والألفاظ غير المناسبة من general
   │
   ▼
split_and_sync_tracks.py  ← يدمج ملفات CSV الجديدة، يمنع التكرار، ويقسّم المسارات
   │
   ▼
split_medical_specialties.py ← يقسّم المجال الطبي إلى 7 ملفات CSV وJSON مستقلة داخل medical/
   │
   ▼
public/data/tracks/
   ├── index.json
   ├── general.json       ← يتحمّل عند الطلب (Lazy Load)
   ├── medical/           ← 7 تخصصات طبية مستقلة + index.json
   └── <track>.json       ← المسارات المتخصصة (تحمّل سريع عند البدء)
```

> يتم الاحتفاظ بـ `public/data/words.json` للتوافق التاريخي، لكنه مستبعَد من كاش الـ PWA عبر `globIgnores` للحفاظ على حجم التحميل خفيفًا. إذا أعدت تشغيل `build.py`، شغّل بعدها `clean_general.py` ثم `split_and_sync_tracks.py` ثم `split_medical_specialties.py` للحفاظ على نظافة البيانات وتزامن المسارات والتخصصات الطبية.

### هيكل الملفات الرئيسي

```text
english-without-barriers/
├── content/                  # ملفات CSV للمصطلحات والكلمات (general + الدفعات المتخصصة)
├── public/
│   ├── data/tracks/          # ملفات JSON المقسّمة + index.json
│   ├── favicon.svg           # شعار إتقان أكاديمي (SVG)
│   └── icon-192.png / 512    # أيقونات تطبيق الـ PWA
├── reports/                  # تقارير التدقيق والتصنيف والتنظيف
├── src/
│   ├── App.tsx               # شاشة الكلمات والبحث والنطق
│   ├── main.tsx              # التنقل، تبويب الجمل، الكويز، و ErrorBoundary
│   ├── content.ts            # 341 جملة عملية فريدة
│   ├── Pronunciation.tsx     # 8 دروس نطق بالعربي
│   ├── Grammar.tsx           # 14 درس قواعد (A1 -> C1) مع بوابة قراءة وكويز
│   ├── VoiceRecorder.tsx     # تسجيل محلي للـ Shadowing
│   ├── Coach.tsx             # المدرب التحفيزي والكؤوس والنسخ الاحتياطي
│   └── Quiz.tsx              # محرك الاختبار
├── build.py                  # بناء القاموس وجلب IPA
├── classify_words.py         # تصنيف كلمات العمل من general
├── clean_general.py          # تنظيف كلمات الضوضاء والأسماء من general
└── split_and_sync_tracks.py  # مزامنة CSV وتقسيم المسارات
```

---

## التشغيل المحلي | Local Development

```bash
# 1) تثبيت الحزم
npm install

# 2) تشغيل بيئة التطوير
npm run dev

# 3) فحص الأنواع وبناء نسخة الإنتاج
npm run build

# 4) معاينة نسخة الإنتاج محليًا
npm run preview
```

لتحديث ملفات الـ JSON بعد تعديل أو إضافة ملفات داخل `content/`:

```bash
python3 clean_general.py && python3 split_and_sync_tracks.py && npm run build
```

---

## كيف تساهم؟ (صدقة جارية بعلمك) | How to Contribute

نرحب بأي مساهمة تطوعية لتحسين دقة المحتوى وتوسيعه للشباب العربي:

1. **مراجعة المعاني الآلية (`غير مراجَع`):** افتح المسارات في `public/data/tracks/` أو تقارير `reports/` وصحّح المعاني التلقائية غير الدقيقة، خصوصًا الكلمات الأكثر شيوعًا ومسارات العمل (`business`, `customer-service`, `it`, `sales`, `marketing`, `hr`, `interviews`).
2. **إضافة مصطلحات جديدة بصيغة `CSV`:** أضف ملفًا جديدًا أو عدّل في `content/` بنفس الأعمدة:
   ```csv
   word,meaning,pos,field
   deployment,نشر التطبيق على السيرفر,noun,it
   ```
   ثم شغّل `python3 split_and_sync_tracks.py && npm run build`.
3. **مراجعة الكلمات التي ينقصها `IPA` (`needs_review: true`):** ساعدنا في التحقق من النطق البريطاني والأمريكي الصحيح من مصادر مرخّصة فقط — **لا تخترع نطقًا تقريبيًا ولا تنسخ من قواميس أو كورسات محمية بحقوق نشر.**
4. **مراجعة المجال الطبي والتقني:** الأطباء، الصيادلة، أطباء الأسنان، التمريض، العلاج الطبيعي، البيطريون، ومهندسو البرمجيات مرحّب بهم لمراجعة دقة المصطلحات والسياقات.
5. **إرسال `Pull Request`:** اعمل `Fork` للريبو، عدّل فرعك، وتأكد أن `npm run build` ينجح بدون أخطاء قبل فتح PR.

---

## المصادر والتراخيص | Sources & Attribution

يلتزم المشروع بالحفاظ على نسب المصادر وشروط تراخيصها:

- **[FreeDict `eng-ara`](https://freedict.org/):** معانٍ عربية أولية تلقائية (ترخيص **GPL** — الموسومة بـ «غير مراجَع» لحين المراجعة البشرية).
- **[FrequencyWords](https://github.com/hermitdave/FrequencyWords):** ترتيب شيوع الكلمات الإنجليزية (ترخيص **CC BY-SA 4.0**).
- **[`open-dict-data/ipa-dict`](https://github.com/open-dict-data/ipa-dict):** بيانات النطق الصوتي `IPA` للإنجليزية البريطانية والأمريكية *(يُرجى التحقق من شروط ترخيص `ipa-dict` ومراجعتها قبل أي إعادة توزيع مختلفة أو استخدام تجاري مستقبلي)*.

لا يحتوي هذا المستودع على أي مفاتيح سرية أو محتوى منسوخ من كورسات أو قواميس تجارية.

---

<div align="center">
  صُنع بحب ليكون <strong>صدقة جارية</strong> وعلمًا يُنتفع به — ساهم بنشره لكل شاب يبحث عن فرصة أفضل.
</div>
