# دليل تفعيل تسجيل الدخول بحساب جوجل (Firebase Spark — مجاني 100%)

تم تجهيز كل الكود المطلوب في المشروع (`src/cloudSync.ts`, `firestore.rules`, `public/privacy.html`, `.github/workflows/deploy.yml`).
الوضع الحالي يظل **Guest Mode** يعمل بالكامل محليًا بدون أي أخطاء، وبمجرد إضافة الـ 6 متغيرات العامة بالأسفل سيتم تفعيل زر **«تسجيل الدخول بحساب جوجل»** ومزامنة التقدم تلقائيًا على الموقع المباشر.

## خطوات التفعيل (5 دقائق — مجانًا بدون كارت بنكي)

1. افتح **[Firebase Console](https://console.firebase.google.com/)** بحساب جوجل الخاص بك واضغط **Create a project**.
   - تأكد إن الخطة هي **Spark (Free)** (بدون إضافة Billing).
2. من القائمة الجانبية افتح **Build → Authentication → Get started**:
   - اختر **Google** → فعّل **Enable** → اختر إيميل الدعم → اضغط **Save**.
   - افتح تبويب **Settings → Authorized domains** وتأكد من إضافة:
     - `bahaa202.github.io`
3. من القائمة الجانبية افتح **Build → Firestore Database → Create database**:
   - اختر أقرب موقع (مثل `eur3` أو `europe-west3`) واختر وضع الإنتاج.
   - افتح تبويب **Rules**، انسخ محتوى الملف **[`firestore.rules`](./firestore.rules)** بالكامل واضغط **Publish**.
4. افتح **Project settings (أيقونة الترس) → General → Your apps → Web (`</>`)**:
   - سجّل تطبيق ويب باسم `itqan-academy`.
   - انسخ الـ 6 قيم التالية (هذه **إعدادات عميل عامة وليست أسرار سيرفر**؛ الأمان يفرضه `firestore.rules`):
     - `VITE_FIREBASE_API_KEY` ← من `apiKey`
     - `VITE_FIREBASE_AUTH_DOMAIN` ← من `authDomain`
     - `VITE_FIREBASE_PROJECT_ID` ← من `projectId`
     - `VITE_FIREBASE_STORAGE_BUCKET` ← من `storageBucket`
     - `VITE_FIREBASE_MESSAGING_SENDER_ID` ← من `messagingSenderId`
     - `VITE_FIREBASE_APP_ID` ← من `appId`
5. افتح مستودع GitHub: **Settings → Secrets and variables → Actions → تبويب Variables**:
   - أضف كل واحد من الـ 6 متغيرات فوق بنفس الاسم والقيمة.
   - اذهب إلى **Actions → Deploy to GitHub Pages → Run workflow** لإعادة البناء وتفعيل تسجيل الدخول فورًا!
6. رابط **سياسة الخصوصية** الجاهز لشاشة موافقة جوجل (OAuth Consent Screen):
   - `https://bahaa202.github.io/english-without-barriers/privacy.html`

> **تذكير:** لا ترسل أي مفاتيح خدمة إدارية (`serviceAccountKey.json`) أو كلمات مرور لأي شخص أو داخل الشات أو داخل Git.
