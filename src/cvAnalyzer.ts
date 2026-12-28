export type RoleId =
  | "backend"
  | "devops"
  | "frontend"
  | "data"
  | "customer-service"
  | "sales-marketing"
  | "medical"
  | "business"
  | "student";

export type CvAnalysis = {
  roleId: RoleId;
  roleLabelAr: string;
  roleLabelEn: string;
  mappedTrack: "hr" | "it" | "customer-service" | "sales-marketing" | "medical" | "business";
  skills: string[];
  yearsLabelAr: string;
  yearsEn: string;
  atsChecks: { label: string; ok: boolean }[];
  introEn: string;
  introAr: string;
  projectEn: string;
  projectAr: string;
  roleQuestions: {
    id: string;
    questionEn: string;
    questionAr: string;
    tipAr: string;
    sampleEn: string;
    sampleAr: string;
    keyPhrases: string[];
  }[];
};

const ROLE_DEFS: {
  id: RoleId;
  labelAr: string;
  labelEn: string;
  mappedTrack: CvAnalysis["mappedTrack"];
  keywords: string[];
}[] = [
  {
    id: "devops",
    labelAr: "مهندس DevOps / سحابة",
    labelEn: "DevOps / Cloud Engineer",
    mappedTrack: "it",
    keywords: [
      "docker", "kubernetes", "k8s", "terraform", "ansible", "jenkins", "github actions",
      "gitlab ci", "ci/cd", "cicd", "aws", "azure", "gcp", "linux", "nginx", "prometheus",
      "grafana", "helm", "devops", "sre", "bash", "shell", "argocd", "cloudformation",
    ],
  },
  {
    id: "backend",
    labelAr: "مطور Back-end",
    labelEn: "Backend Developer",
    mappedTrack: "it",
    keywords: [
      "node.js", "nodejs", "express", "nestjs", "django", "fastapi", "flask", "laravel",
      "php", "java", "spring", "spring boot", ".net", "dotnet", "c#", "golang", "go",
      "ruby", "rails", "postgresql", "postgres", "mysql", "mongodb", "redis", "graphql",
      "rest api", "restful", "microservices", "sql", "prisma", "sequelize", "backend", "back-end",
    ],
  },
  {
    id: "frontend",
    labelAr: "مطور Front-end / موبايل",
    labelEn: "Frontend / Mobile Developer",
    mappedTrack: "it",
    keywords: [
      "react", "next.js", "nextjs", "vue", "nuxt", "angular", "svelte", "typescript",
      "javascript", "html", "css", "tailwind", "sass", "redux", "vite", "webpack",
      "flutter", "react native", "swift", "kotlin", "frontend", "front-end", "ui/ux",
    ],
  },
  {
    id: "data",
    labelAr: "تحليل بيانات / ذكاء اصطناعي",
    labelEn: "Data / AI Specialist",
    mappedTrack: "it",
    keywords: [
      "pandas", "numpy", "scikit-learn", "tensorflow", "pytorch", "machine learning",
      "deep learning", "nlp", "power bi", "tableau", "spark", "airflow", "etl",
      "data science", "data analyst", "big query", "bigquery", "excel", "statistics",
    ],
  },
  {
    id: "customer-service",
    labelAr: "خدمة العملاء والدعم",
    labelEn: "Customer Service Specialist",
    mappedTrack: "customer-service",
    keywords: [
      "customer service", "call center", "zendesk", "intercom", "freshdesk", "crm",
      "ticketing", "troubleshooting", "technical support", "help desk", "sla", "csat",
      "nps", "live chat", "bilingual", "complaint", "onboarding", "retention",
    ],
  },
  {
    id: "sales-marketing",
    labelAr: "المبيعات والتسويق",
    labelEn: "Sales / Marketing Specialist",
    mappedTrack: "sales-marketing",
    keywords: [
      "sales", "marketing", "seo", "sem", "google ads", "meta ads", "facebook ads",
      "copywriting", "content", "social media", "hubspot", "salesforce", "lead generation",
      "conversion", "funnel", "analytics", "email marketing", "branding", "b2b", "b2c",
    ],
  },
  {
    id: "medical",
    labelAr: "مجال طبي ورعاية صحية",
    labelEn: "Healthcare Professional",
    mappedTrack: "medical",
    keywords: [
      "physician", "doctor", "medicine", "hospital", "clinic", "patient", "nursing",
      "nurse", "pharmacy", "pharmacist", "dentist", "dentistry", "veterinary", "vet",
      "physiotherapy", "physical therapy", "laboratory", "radiology", "ecg", "triage",
      "pharmacology", "clinical", "diagnosis",
    ],
  },
  {
    id: "business",
    labelAr: "بيزنس وإدارة وموارد بشرية",
    labelEn: "Business / HR / Operations",
    mappedTrack: "business",
    keywords: [
      "project management", "product manager", "scrum", "agile", "jira", "kpi", "okr",
      "budget", "finance", "accounting", "operations", "hr", "human resources",
      "recruitment", "talent acquisition", "payroll", "stakeholder", "strategy", "excel",
    ],
  },
];

const ROLE_QUESTIONS: Record<RoleId, CvAnalysis["roleQuestions"]> = {
  backend: [
    {
      id: "cv-be-1",
      questionEn: "How do you design a clean and scalable REST API?",
      questionAr: "إزاي بتصمّم REST API نضيف وقابل للتوسّع؟",
      tipAr: "ركّز على أسماء الـ resources الواضحة، أكواد الحالة الصحيحة، التحقق من المدخلات، و الـ pagination.",
      sampleEn: "I use clear resource-based endpoints, proper HTTP methods and status codes, and consistent JSON error formats. I validate every input on the server side, apply pagination for large lists, version the API cleanly, and protect private routes with secure authentication and rate limiting.",
      sampleAr: "بستخدم روابط واضحة مبنية على الموارد، وطرق وأكواد HTTP صحيحة، وصيغة أخطاء موحّدة. بتحقق من كل المدخلات على السيرفر، وبضيف pagination للقوائم الكبيرة، وبعمل versioning واضح، وبحمي المسارات الخاصة بمصادقة آمنة وحد للطلبات.",
      keyPhrases: ["proper HTTP status codes", "validate every input", "rate limiting"],
    },
    {
      id: "cv-be-2",
      questionEn: "How would you optimize a slow SQL database query?",
      questionAr: "إزاي بتسرّع استعلام SQL بطيء في قاعدة البيانات؟",
      tipAr: "اذكر EXPLAIN / خطة التنفيذ، الفهارس (Indexes)، وتجنّب N+1 وSELECT *.",
      sampleEn: "First, I inspect the execution plan using EXPLAIN to see where time is spent, such as full table scans. Then I add targeted indexes on filtered or joined columns, replace SELECT star with only the needed fields, fix any N+1 query loops, and cache frequent read-only results when appropriate.",
      sampleAr: "أول حاجة بفحص خطة التنفيذ بـ EXPLAIN عشان أشوف الوقت بيضيع فين زي full table scan. بعدين بضيف indexes مناسبة، وبجيب الأعمدة المطلوبة فقط بدل SELECT *، وبعالج مشكلة N+1، وبستخدم cache للبيانات المتكررة لو مناسب.",
      keyPhrases: ["execution plan", "full table scans", "N+1 query loops"],
    },
    {
      id: "cv-be-3",
      questionEn: "How do you handle authentication and authorization safely in backend services?",
      questionAr: "إزاي بتتعامل مع المصادقة والصلاحيات بأمان في الـ Back-end؟",
      tipAr: "فرّق بوضوح بين مين أنت (Authentication) ومسموحلك بإيه (Authorization)!",
      sampleEn: "I separate authentication—verifying who the user is—from authorization—checking what they are allowed to do. I hash passwords securely with algorithms like bcrypt or Argon2, use short-lived tokens with secure HTTP-only cookies where possible, and enforce role or ownership checks on every protected endpoint.",
      sampleAr: "بفرّق بين المصادقة (إثبات هوية المستخدم) والصلاحيات (مسموحله يعمل إيه). بشفّر كلمات السر بـ bcrypt أو Argon2، وبستخدم tokens قصيرة المدة أو كوكيز آمنة HTTP-only، وبتأكد من الصلاحيات على كل endpoint محمي.",
      keyPhrases: ["authentication", "authorization", "HTTP-only cookies"],
    },
  ],
  devops: [
    {
      id: "cv-do-1",
      questionEn: "Walk me through how you would set up a reliable CI/CD pipeline.",
      questionAr: "اشرحلي إزاي بتبني خط CI/CD موثوق ومستقر.",
      tipAr: "رتّب المراحل: Lint ← Tests ← Security scan ← Build ← Staging ← Production مع Rollback.",
      sampleEn: "On every pull request, I run automated linting, unit tests, and dependency security checks. After merging, the pipeline builds an immutable container image, pushes it to a registry, deploys to staging for smoke tests, and finally rolls out to production using safe strategies like blue-green or canary with instant rollback.",
      sampleAr: "مع كل pull request بشغّل فحص كود واختبارات وفحص أمان للحزم تلقائيًا. بعد الدمج بيبني Docker image ثابتة ويرفعها للـ registry وينشرها على staging، وبعدين ينشرها للإنتاج بأمان بطريقة blue-green أو canary مع إمكانية تراجع فوري.",
      keyPhrases: ["immutable container image", "smoke tests", "blue-green or canary"],
    },
    {
      id: "cv-do-2",
      questionEn: "What is the main difference between a Docker container and a virtual machine?",
      questionAr: "إيه الفرق الأساسي بين Docker container و الـ Virtual Machine؟",
      tipAr: "اختصرها ببساطة: الـ VM بيحاكي نظام تشغيل كامل، الـ Container بيشارك نفس الـ OS Kernel.",
      sampleEn: "A virtual machine virtualizes the hardware and runs a full guest operating system, which uses more memory and boots slower. A Docker container shares the host operating system kernel and isolates only the application and its dependencies, making it lightweight, fast to start, and consistent across environments.",
      sampleAr: "الـ VM بيحاكي الهاردوير وبيشغل نظام تشغيل كامل فبياخد ذاكرة أكبر وبيفتح أبطأ. أما الـ Docker container فبيشارك نواة نظام التشغيل المضيف وبيعزل التطبيق واعتمادياته بس، فبيكون خفيف وسريع وثابت بين كل البيئات.",
      keyPhrases: ["shares the host kernel", "lightweight and fast", "consistent across environments"],
    },
    {
      id: "cv-do-3",
      questionEn: "How do you monitor production systems and respond when an alert fires?",
      questionAr: "إزاي بتراقب أنظمة الإنتاج وبتتصرف لما ييجي تنبيه عطل (Alert)؟",
      tipAr: "اتكلم عن metrics/logs/traces وتجنب الـ alert fatigue + postmortem بدون لوم.",
      sampleEn: "I focus on actionable alerts tied to user-facing symptoms like error rate, latency, and availability, backed by centralized logs and dashboards. When an alert fires, I follow the runbook to mitigate impact first, restore service quickly, and later hold a blameless postmortem to fix the root cause permanently.",
      sampleAr: "بركّز على تنبيهات مفيدة مرتبطة بتجربة المستخدم زي نسبة الأخطاء والسرعة والتوافر مع لوجز موحدة. أول ما يضرب تنبيه بمشي على الـ runbook لتقليل الأثر واستعادة الخدمة، وبعدين بنعمل مراجعة بدون لوم عشان نصلح السبب الجذري نهائيًا.",
      keyPhrases: ["actionable alerts", "follow the runbook", "blameless postmortem"],
    },
  ],
  frontend: [
    {
      id: "cv-fe-1",
      questionEn: "How do you optimize web app performance for slow phones and networks?",
      questionAr: "إزاي بتسرّع تطبيق الويب للموبايلات البطيئة والنت الضعيف؟",
      tipAr: "اذكر تقليل حجم الحزمة، lazy loading، كاش، وصور خفيفة.",
      sampleEn: "I keep bundles small through code splitting and lazy loading non-critical routes, compress and size images properly, avoid unnecessary React re-renders, and cache static assets for repeat visits. Always measuring Core Web Vitals on mobile helps me fix the bottlenecks that users actually feel.",
      sampleAr: "بحافظ على حجم ملفات خفيف بـ code splitting وlazy loading، وبضغط الصور صح، وبمنع إعادة الرسم غير الضرورية، وبعمل كاش للأصول الثابتة. وقياس Core Web Vitals على الموبايل بيساعدني أحل المشاكل اللي المستخدم بيحسها فعلًا.",
      keyPhrases: ["code splitting", "lazy loading", "Core Web Vitals"],
    },
    {
      id: "cv-fe-2",
      questionEn: "How do you decide where to store state in a frontend application?",
      questionAr: "إزاي بتقرر تحط الـ State فين في تطبيق Front-end؟",
      tipAr: "ابدأ بأقرب مكان بسيط للـ component، ومتستخدمش global store لكل حاجة.",
      sampleEn: "I keep state as local as possible first—inside the component itself when nothing else needs it. When sibling components share data, I lift it up. I only reach for shared context or a global store for truly app-wide state like authentication, theme, or cached server data.",
      sampleAr: "ببدأ بأقرب مكان ممكن جوه الـ component نفسه لو مفيش غيره محتاجه. لما كذا component يشاركوا البيانات برفعها للأب المشترك، ومبستخدمش context أو store عام إلا للبيانات المشتركة على مستوى التطبيق كله.",
      keyPhrases: ["as local as possible", "lift it up", "app-wide state"],
    },
  ],
  data: [
    {
      id: "cv-dt-1",
      questionEn: "How do you handle missing or messy data before building a report or model?",
      questionAr: "إزاي بتتعامل مع البيانات الناقصة أو غير النظيفة قبل ما تبني تقرير أو موديل؟",
      tipAr: "متحذفش صفوف وخلاص — افهم سبب النقص، وحّد الصيغ، ووثّق افتراضاتك.",
      sampleEn: "I first profile the dataset to understand why values are missing or inconsistent—whether it is a logging bug or a real business rule. Then I standardize formats, remove true duplicates, choose appropriate imputation or filtering carefully, and document every cleaning step so results remain trustworthy and reproducible.",
      sampleAr: "الأول بفحص البيانات عشان أفهم ليه فيه قيم ناقصة أو متعارضة. بعدين بوحّد الصيغ وأشيل التكرارات الحقيقية وأقرر إما أعوّض القيم أو أستبعدها بحذر، وبوثّق كل خطوة تنظيف عشان النتيجة تفضل موثوقة.",
      keyPhrases: ["profile the dataset", "standardize formats", "trustworthy and reproducible"],
    },
    {
      id: "cv-dt-2",
      questionEn: "What is overfitting and how do you prevent it?",
      questionAr: "يعني إيه Overfitting وإزاي بتمنعه؟",
      tipAr: "شرح سهل: الموديل حفظ التدريب بدل ما يتعلّم النمط العام.",
      sampleEn: "Overfitting happens when a model memorizes noise in the training data instead of learning the real pattern, so it performs poorly on unseen data. I prevent it using clean train/validation splits, cross-validation, simpler features, regularization, and gathering more representative data when possible.",
      sampleAr: "الـ Overfitting بيحصل لما الموديل يحفظ الضوضاء في بيانات التدريب بدل ما يفهم النمط الحقيقي، فبيفشل مع البيانات الجديدة. بمنعه بتقسيم البيانات صح وcross-validation وتبسيط المزايا والـ regularization وزيادة بيانات ممثلة.",
      keyPhrases: ["memorizes noise", "unseen data", "cross-validation"],
    },
  ],
  "customer-service": [
    {
      id: "cv-cs-1",
      questionEn: "How do you maintain high CSAT scores during stressful peak hours?",
      questionAr: "إزاي بتحافظ على تقييم رضا العملاء العالي في أوقات الذروة والضغط؟",
      tipAr: "الهدوء في الصوت + السرعة في تحديد المشكلة + تعاطف حقيقي مش كلام محفوظ.",
      sampleEn: "I stay organized by keeping key tools ready, listening carefully on the first pass so customers never repeat themselves, and keeping my tone warm and reassuring even during back-to-back calls. Clear expectations and fast follow-through protect satisfaction far more than rushing.",
      sampleAr: "بنظم أدواتي جاهزة وبسمع باهتمام من أول مرة عشان العميل ميعيدش كلامه، وبحافظ على نبرة دافية ومطمئنة حتى مع ضغط المكالمات. توضيح التوقعات والالتزام بالحل أسرع وأحسن من الاستعجال.",
      keyPhrases: ["never repeat themselves", "warm and reassuring", "fast follow-through"],
    },
  ],
  "sales-marketing": [
    {
      id: "cv-sm-1",
      questionEn: "How do you keep your pipeline or campaigns aligned with revenue goals?",
      questionAr: "إزاي بتربط شغلك في المبيعات أو التسويق بأهداف الإيرادات الفعلية؟",
      tipAr: "اتكلم بلغة المراحل: من الـ lead للـ conversion للـ retention.",
      sampleEn: "I review the full funnel weekly—from lead quality and response speed down to conversion rate and average deal value. By spotting where prospects drop off, I can prioritize the highest-leverage experiment or follow-up instead of chasing busy work.",
      sampleAr: "براجع القمع التسويقي والبيعي أسبوعيًا من جودة العملاء وسرعة الرد لحد نسبة التحويل ومتوسط الصفقة. لما أعرف الناس بتقع فين، بركّز على الخطوة اللي ليها أكبر أثر فعلي بدل الشغل العشوائي.",
      keyPhrases: ["review the full funnel", "where prospects drop off", "highest-leverage"],
    },
  ],
  medical: [
    {
      id: "cv-md-1",
      questionEn: "How do you stay calm and accurate when dealing with multiple urgent cases?",
      questionAr: "إزاي بتحافظ على هدوئك ودقتك لما يكون عندك حالات عاجلة كتير؟",
      tipAr: "الـ triage + قوائم التحقق (checklists) + التواصل الواضح مع الفريق.",
      sampleEn: "I follow structured clinical checklists and triage strictly by patient acuity. Checking patient IDs, allergies, and doses twice prevents avoidable errors even when the unit is busy, while concise communication keeps the whole care team aligned.",
      sampleAr: "بمشي على قوائم فحص منظمة وبفرز الحالات حسب الخطورة الفعلية. مراجعة هوية المريض والحساسيات والجرعات مرتين بتمنع أخطاء يمكن تجنبها حتى وقت الزحمة، والتواصل المختصر بيخلي الفريق كله متناغم.",
      keyPhrases: ["structured clinical checklists", "patient acuity", "prevent avoidable errors"],
    },
  ],
  business: [
    {
      id: "cv-bz-1",
      questionEn: "How do you turn vague stakeholder requests into clear project deliverables?",
      questionAr: "إزاي بتحوّل طلبات عامة من الإدارة أو العملاء لمخرجات مشروع واضحة؟",
      tipAr: "اسأل عن الهدف الحقيقي والمقياس الزمني، ووثّق النطاق (`scope`) كتابةً.",
      sampleEn: "I start by asking clarifying questions about the real business outcome, constraints, and deadline. Then I write a brief scope summary listing deliverables, owners, and acceptance criteria so everyone signs off on the same expectations before execution starts.",
      sampleAr: "ببدأ بأسئلة واضحة عن الهدف الحقيقي والقيود والموعد النهائي. بعدين بكتب ملخص نطاق يوضح المخرجات والمسؤولين ومعايير القبول عشان الكل يوافق على نفس التوقعات قبل ما نبدأ تنفيذ.",
      keyPhrases: ["real business outcome", "scope summary", "acceptance criteria"],
    },
  ],
  student: [
    {
      id: "cv-st-1",
      questionEn: "Since you are a student or recent graduate, why should we hire you?",
      questionAr: "بما إنك لسه بتدرس أو حديث التخرج، ليه نختارك أنت؟",
      tipAr: "عوّض الخبرة بالمشروع العملي، سرعة التعلّم، وحماسك للانضباط والتسليم.",
      sampleEn: "While I am early in my career, I bring strong fundamentals, hands-on projects, and a track record of learning quickly on my own. I ask smart questions, accept feedback eagerly, and treat every task as a chance to deliver reliable, high-quality work for the team.",
      sampleAr: "رغم إني في بداية مشواري، عندي أساسيات قوية ومشاريع عملية وسجل في التعلّم الذاتي السريع. بسأل أسئلة ذكية، وبتقبل الملاحظات برحابة صدر، وبتعامل مع كل مهمة كفرصة أسلّم شغل نضيف يعتمد عليه الفريق.",
      keyPhrases: ["hands-on projects", "learning quickly on my own", "reliable, high-quality work"],
    },
    {
      id: "cv-st-2",
      questionEn: "Tell me about your graduation project or a course project you enjoyed.",
      questionAr: "احكيلي عن مشروع تخرجك أو مشروع عملي اشتغلت عليه وحبيته.",
      tipAr: "ركز على دورك أنت تحديدًا مش 'إحنا عملنا'، وإيه التحدي اللي حليته.",
      sampleEn: "For my project, I focused on solving a real everyday problem by building a practical prototype from scratch. I owned the core implementation, tested it with real users, and fixed the issues they spotted. The biggest lesson was turning feedback quickly into a clearer, more useful result.",
      sampleAr: "في مشروعي ركّزت على حل مشكلة حقيقية وبناء نموذج عملي من الصفر. كنت مسؤول عن الجزء الأساسي، وجربته مع مستخدمين حقيقيين وصلحت الملاحظات اللي قالوها. أهم درس إني أحوّل الملاحظات بسرعة لنتيجة أوضح وأنفع.",
      keyPhrases: ["practical prototype", "owned the core implementation", "real users"],
    },
  ],
};

function detectYears(lower: string): { labelAr: string; en: string; isStudent: boolean } {
  const m = lower.match(/(\d{1,2})\s*\+?\s*(?:years?|yrs?)(?:\s+of)?\s+(?:experience|exp)/);
  if (m) {
    const n = Number(m[1]);
    if (n === 1) return { labelAr: "خبرة ~سنة واحدة", en: "one year of hands-on experience", isStudent: false };
    if (n === 2) return { labelAr: "خبرة ~سنتين", en: "two years of hands-on experience", isStudent: false };
    if (n >= 3 && n <= 15) return { labelAr: `خبرة ~${n} سنوات`, en: `${n} years of hands-on experience`, isStudent: false };
  }
  if (/\b(student|undergraduate|fresh graduate|final year|bachelor|intern|internship|graduation project)\b/.test(lower)) {
    return { labelAr: "طالب / حديث التخرج أو متدرّب", en: "a strong academic foundation and hands-on projects", isStudent: true };
  }
  return { labelAr: "لم تُذكر سنوات الخبرة بوضوح", en: "practical hands-on experience", isStudent: false };
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsKeyword(lower: string, kw: string): boolean {
  const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(kw)}(?:$|[^a-z0-9])`, "i");
  return re.test(lower);
}

const DISPLAY_CASE: Record<string, string> = {
  "aws": "AWS", "gcp": "GCP", "k8s": "K8s", "ci/cd": "CI/CD", "cicd": "CI/CD", "sre": "SRE",
  "devops": "DevOps", "docker": "Docker", "kubernetes": "Kubernetes", "terraform": "Terraform",
  "ansible": "Ansible", "jenkins": "Jenkins", "github actions": "GitHub Actions", "gitlab ci": "GitLab CI",
  "azure": "Azure", "linux": "Linux", "nginx": "Nginx", "prometheus": "Prometheus", "grafana": "Grafana",
  "helm": "Helm", "bash": "Bash", "argocd": "ArgoCD", "cloudformation": "CloudFormation",
  "node.js": "Node.js", "nodejs": "Node.js", "nestjs": "NestJS", "fastapi": "FastAPI", "php": "PHP",
  "postgresql": "PostgreSQL", "postgres": "PostgreSQL", "mysql": "MySQL", "mongodb": "MongoDB",
  "graphql": "GraphQL", "rest api": "REST API", "restful": "RESTful", "sql": "SQL", ".net": ".NET",
  "c#": "C#", "next.js": "Next.js", "nextjs": "Next.js", "typescript": "TypeScript", "javascript": "JavaScript",
  "html": "HTML", "css": "CSS", "ui/ux": "UI/UX", "nlp": "NLP", "power bi": "Power BI", "etl": "ETL",
  "bigquery": "BigQuery", "crm": "CRM", "sla": "SLA", "csat": "CSAT", "nps": "NPS",
  "seo": "SEO", "sem": "SEM", "b2b": "B2B", "b2c": "B2C", "ecg": "ECG", "kpi": "KPI", "okr": "OKR", "hr": "HR",
};

function formatSkill(kw: string): string {
  return DISPLAY_CASE[kw] ?? kw.replace(/\b\w/g, c => c.toUpperCase());
}

/**
 * 100% local, privacy-first, rule-based CV keyword analyzer.
 * Runs purely in browser memory — never uploads text to any server and never pretends to be paid AI.
 */
export function analyzeCvLocally(rawText: string): CvAnalysis | null {
  const text = rawText.trim();
  if (text.length < 25) return null;
  const lower = text.toLowerCase();

  let bestDef = ROLE_DEFS[0];
  let bestScore = 0;
  let bestSkills: string[] = [];

  for (const def of ROLE_DEFS) {
    const matched = def.keywords.filter(kw => containsKeyword(lower, kw));
    if (matched.length > bestScore) {
      bestScore = matched.length;
      bestDef = def;
      bestSkills = matched;
    }
  }

  const years = detectYears(lower);
  const useStudent = bestScore === 0 || (years.isStudent && bestScore < 2);
  const roleId: RoleId = useStudent ? "student" : bestDef.id;
  const roleLabelAr = useStudent ? "طالب / حديث التخرج" : bestDef.labelAr;
  const roleLabelEn = useStudent ? "motivated graduate and quick learner" : bestDef.labelEn;
  const mappedTrack: CvAnalysis["mappedTrack"] = useStudent ? "hr" : bestDef.mappedTrack;

  // Gather a few extra skills from all profiles so templates feel richly personalized
  const allMatched = new Set<string>(bestSkills.map(formatSkill));
  for (const def of ROLE_DEFS) {
    for (const kw of def.keywords) {
      if (containsKeyword(lower, kw)) allMatched.add(formatSkill(kw));
      if (allMatched.size >= 10) break;
    }
    if (allMatched.size >= 10) break;
  }
  const skills = Array.from(allMatched).slice(0, 10);
  const top3 = skills.slice(0, 3);
  const skillsPhraseEn =
    top3.length >= 2
      ? `${top3.slice(0, -1).join(", ")} and ${top3[top3.length - 1]}`
      : top3[0] ?? "problem-solving and clear communication";
  const skillsPhraseAr = top3.length > 0 ? `(${top3.join("، ")})` : "حل المشكلات والتواصل الواضح";

  const atsChecks = [
    { label: "وجود قسم مهارات / أدوات واضح (Skills)", ok: skills.length >= 3 || /\bskills?\b/.test(lower) },
    { label: "وجود خبرات أو مشاريع عملية (Experience / Projects)", ok: /\b(experience|projects?|worked|built|developed|managed|handled)\b/.test(lower) },
    { label: "وجود المؤهل الدراسي (Education)", ok: /\b(education|university|bachelor|degree|faculty|college|bsc|msc|student)\b/.test(lower) },
    { label: "وجود أرقام وإنجازات قابلة للقياس (% أو أعداد)", ok: /\d+\s*(%|percent|\+|clients|users|projects|customers|deals|hours|days)/.test(lower) },
  ];

  const introEn = `I am a ${roleLabelEn} with ${years.en}, specializing in ${skillsPhraseEn}. I focus on delivering reliable, well-structured results and communicating clearly with both technical and non-technical teammates. I am now looking to join a team where I can apply these strengths and keep growing fast.`;
  const introAr = `أنا ${roleLabelAr} وعندي ${years.labelAr}، بركّز في شغلي على ${skillsPhraseAr}، وبهتم إني أسلّم نتائج منظمة وموثوقة وأتواصل بوضوح مع كل أعضاء الفريق. ودلوقتي بدور على فرصة أطبق فيها قوتي وأتطور بسرعة.`;

  const projectEn = `In a recent project using ${skillsPhraseEn}, I took ownership from planning to delivery. I broke the goal into clear milestones, solved the trickiest bottleneck systematically, and double-checked quality before sharing the final result. That experience sharpened both my practical skills and my confidence under deadlines.`;
  const projectAr = `في مشروع أخير باستخدام ${skillsPhraseAr}، تحمّلت المسؤولية من التخطيط للتسليم. قسّمت الهدف لمراحل واضحة، وحليت أصعب عائق بشكل منهجي، وراجعت الجودة قبل التسليم النهائي. التجربة دي قوّت مهاراتي العملية وثقتي تحت الضغط.`;

  return {
    roleId,
    roleLabelAr,
    roleLabelEn,
    mappedTrack,
    skills,
    yearsLabelAr: years.labelAr,
    yearsEn: years.en,
    atsChecks,
    introEn,
    introAr,
    projectEn,
    projectAr,
    roleQuestions: ROLE_QUESTIONS[roleId],
  };
}
