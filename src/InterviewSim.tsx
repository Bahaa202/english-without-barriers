import { useEffect, useState } from "react";
import { analyzeCvLocally, type CvAnalysis } from "./cvAnalyzer";
import { extractCvText } from "./extractCvText";
import Toast from "./Toast";
import VoiceRecorder from "./VoiceRecorder";
import { SpeedToggle, speakOnce, speakTwice, useSpeechRate } from "./speechRate";

type InterviewTrackId = "all" | "cv" | "hr" | "it" | "customer-service" | "sales-marketing" | "medical" | "business";

type InterviewQ = {
  id: string;
  track: Exclude<InterviewTrackId, "all">;
  level: "B1" | "B2" | "C1";
  questionEn: string;
  questionAr: string;
  tipAr: string;
  sampleEn: string;
  sampleAr: string;
  keyPhrases: string[];
};

const TRACKS: [InterviewTrackId, string][] = [
  ["all", "كل التخصصات"],
  ["hr", "HR ومقابلات عامة"],
  ["it", "تكنولوجيا المعلومات (IT)"],
  ["customer-service", "خدمة العملاء"],
  ["sales-marketing", "المبيعات والتسويق"],
  ["medical", "المجال الطبي"],
  ["business", "البيزنس والإدارة"],
];

const QUESTIONS: InterviewQ[] = [
  // --- HR & General (10) ---
  {
    id: "hr-1",
    track: "hr",
    level: "B2",
    questionEn: "Tell me a little about yourself and your background.",
    questionAr: "احكيلي شوية عن نفسك وخلفيتك المهنية.",
    tipAr: "خليك في 60–90 ثانية: الحاضر (أنت مين ودورك إيه) ← الماضي (أهم إنجاز) ← المستقبل (ليه مقدم هنا).",
    sampleEn: "I am a dedicated professional with three years of experience solving practical problems for customers and teams. In my recent role, I improved turnaround times by thirty percent by organizing our daily workflow. I am now excited to bring that energy and discipline to a role where I can grow and add clear value.",
    sampleAr: "أنا شخص ملتزم وعندي خبرة تلات سنين في حل المشكلات العملية للعملاء والفرق. في شغلي الأخير، قلّلت وقت إنجاز المهام بنسبة 30% عن طريق تنظيم الشغل اليومي. وحاليًا متحمس أنقل الحماس والانضباط ده لدور أقدر أتطور فيه وأضيف قيمة واضحة.",
    keyPhrases: ["three years of experience", "turnaround times", "add clear value"],
  },
  {
    id: "hr-2",
    track: "hr",
    level: "B2",
    questionEn: "What is your greatest strength at work?",
    questionAr: "إيه أكبر نقطة قوة عندك في الشغل؟",
    tipAr: "اختار قوة واحدة حقيقية واربطها بمثال قصير يثبتها بدل كلام عام زي 'أنا نشيط'.",
    sampleEn: "My greatest strength is staying calm and structured under pressure. Whenever several urgent tasks arrive at once, I quickly list priorities, confirm deadlines with my team, and focus on the highest-impact item first. That habit has helped me hit every major deadline over the past year.",
    sampleAr: "أكبر نقطة قوة عندي هي إني بفضل هادي ومنظم تحت الضغط. لما تيجي مهام عاجلة كتير مع بعض، برتّب الأولويات بسرعة وبأكد المواعيد مع الفريق وبركز على الأهم أولًا. العادة دي ساعدتني ألتزم بكل المواعيد المهمة السنة اللي فاتت.",
    keyPhrases: ["calm and structured under pressure", "highest-impact item", "hit every major deadline"],
  },
  {
    id: "hr-3",
    track: "hr",
    level: "B2",
    questionEn: "What is one weakness you are actively working to improve?",
    questionAr: "إيه نقطة الضعف اللي شغّال عليها حاليًا عشان تحسّنها؟",
    tipAr: "اذكر ضعف حقيقي بس مش مدمر للوظيفة، واهم حاجة: اشرح الخطوة العملية اللي بتاخدها لتحسينه.",
    sampleEn: "I used to spend too much time trying to polish minor details before sharing my work. I realized that early feedback saves time, so now I share a clean draft early and refine it with input from the team. That shift has made me noticeably faster without hurting quality.",
    sampleAr: "كنت بقضي وقت زيادة في تحسين تفاصيل صغيرة قبل ما أشارك شغلي. أدركت إن الملاحظات المبكرة بتوفّر وقت، فبقيت أشارك مسودة نضيفة بدري وأعدّلها برأي الفريق. ده خلاني أسرع بشكل واضح من غير ما الجودة تقل.",
    keyPhrases: ["early feedback saves time", "share a clean draft", "without hurting quality"],
  },
  {
    id: "hr-4",
    track: "hr",
    level: "B2",
    questionEn: "Why do you want to join our company specifically?",
    questionAr: "ليه عايز تنضم لشركتنا بالذات؟",
    tipAr: "بيّن إنك ذاكرت الشركة قبل الإنترفيو: منتجها، ثقافتها، أو أثرها، واربطه بمهارتك.",
    sampleEn: "I admire how your company combines practical innovation with strong customer focus. When I researched your recent product updates, I saw a clear fit with my experience and the kind of problems I genuinely enjoy solving. I want to contribute long-term to a team that values real impact.",
    sampleAr: "معجب إزاي شركتكم بتجمع بين الابتكار العملي والتركيز الحقيقي على العميل. لما تابعت آخر تحديثاتكم، شفت توافق واضح بين خبرتي وبين المشكلات اللي بستمتع فعلًا بحلها. نفسي أساهم على المدى الطويل مع فريق بيقدّر الأثر الحقيقي.",
    keyPhrases: ["strong customer focus", "a clear fit with my experience", "values real impact"],
  },
  {
    id: "hr-5",
    track: "hr",
    level: "B2",
    questionEn: "Tell me about a time you faced a conflict with a colleague.",
    questionAr: "احكيلي عن موقف حصل فيه خلاف بينك وبين زميل شغل.",
    tipAr: "متلومش الزميل أبدًا — استخدم طريقة STAR وركّز على الحوار الهادي والحل.",
    sampleEn: "A colleague and I disagreed on how to prioritize a client delivery. Instead of arguing in front of the group, I suggested a quick ten-minute call to hear his perspective. We combined both ideas into a phased plan, delivered on time, and ended up working even better together.",
    sampleAr: "اختلفت مع زميل على ترتيب أولويات تسليم عميل. بدل ما نجادل قدام الكل، اقترحت مكالمة سريعة عشر دقايق عشان أسمع وجهة نظره. دمجنا الفكرتين في خطة على مراحل وسلّمنا في الميعاد وعلاقتنا في الشغل بقت أحسن.",
    keyPhrases: ["hear his perspective", "a phased plan", "delivered on time"],
  },
  {
    id: "hr-6",
    track: "hr",
    level: "B2",
    questionEn: "What are your salary expectations for this position?",
    questionAr: "إيه توقعاتك للراتب في الوظيفة دي؟",
    tipAr: "خليك مرن وواثق — اسأل عن النطاق المخصص للوظيفة أو اربط إجابتك بقيمة السوق ومسؤوليات الدور.",
    sampleEn: "I am looking for a fair compensation package that matches the responsibilities of this role and current market standards. Right now, learning more about the scope and full benefits matters most to me, and I am confident we can reach a number that works well for both sides.",
    sampleAr: "بدور على عرض مالي عادل يتناسب مع مسؤوليات الوظيفة ومستوى السوق الحالي. حاليًا يهمني أكتر أفهم تفاصيل الدور والمزايا كاملة، وواثق إننا نقدر نوصل لرقم مناسب للطرفين.",
    keyPhrases: ["a fair compensation package", "current market standards", "works well for both sides"],
  },
  {
    id: "hr-7",
    track: "hr",
    level: "B2",
    questionEn: "How do you prioritize multiple urgent deadlines?",
    questionAr: "إزاي بترتب أولوياتك لما يكون عندك أكتر من موعد تسليم عاجل؟",
    tipAr: "وضّح خطوات محددة: الأثر، الموعد، التواصل المبكر لو في عائق.",
    sampleEn: "I start by mapping each task against its business impact and true deadline. I tackle the most critical blocker first, break larger deliverables into clear milestones, and communicate early if any timeline needs adjusting. That way, nobody is surprised at the last minute.",
    sampleAr: "ببدأ بتقييم كل مهمة حسب أثرها وموعد تسليمها الحقيقي. بحل العائق الأهم الأول، وبقسم الشغل الكبير لمراحل واضحة، وبتواصل بدري لو في أي ميعاد محتاج يتعدل. بكده محدش بيتفاجئ في آخر لحظة.",
    keyPhrases: ["business impact", "most critical blocker", "surprised at the last minute"],
  },
  {
    id: "hr-8",
    track: "hr",
    level: "B2",
    questionEn: "Where do you see yourself in three years?",
    questionAr: "شايف نفسك فين خلال تلات سنين؟",
    tipAr: "اربط طموحك بنمو الشركة نفسها مش بمجرد تغيير وظيفة.",
    sampleEn: "In three years, I aim to master this role, deliver measurable results consistently, and grow into a senior position where I can mentor newer team members. Most importantly, I want to be known as someone the team relies on for both quality and ownership.",
    sampleAr: "خلال تلات سنين، هدفي أتقن الدور ده وأحقق نتائج ملموسة باستمرار، وأتطور لدور أقدم أساعد فيه الزملاء الجدد. وأهم حاجة أكون شخص الفريق بيعتمد عليه في الجودة وتحمّل المسؤولية.",
    keyPhrases: ["measurable results", "mentor newer team members", "quality and ownership"],
  },
  {
    id: "hr-9",
    track: "hr",
    level: "B1",
    questionEn: "Why are you leaving your current job or looking for a new opportunity?",
    questionAr: "ليه بتسيب شغلك الحالي أو بتدور على فرصة جديدة؟",
    tipAr: "دايمًا اتكلم بإيجابية عن مكانك القديم وقدّم سبب متعلق بالنمو والتعلّم.",
    sampleEn: "I learned a great deal in my current role and I am grateful for the experience. At this stage, I am ready for a broader challenge where I can strengthen my skills, take on more responsibility, and contribute to a larger team.",
    sampleAr: "اتعلمت كتير جدًا في شغلي الحالي وممتن للخبرة دي. في المرحلة دي أنا جاهز لتحدي أكبر أقدر فيه أقوّي مهاراتي وآخد مسؤوليات أوسع وأساهم مع فريق أكبر.",
    keyPhrases: ["grateful for the experience", "a broader challenge", "take on more responsibility"],
  },
  {
    id: "hr-10",
    track: "hr",
    level: "B2",
    questionEn: "Do you have any questions for us?",
    questionAr: "هل عندك أي أسئلة لينا؟",
    tipAr: "إياك تقول 'No, thank you' — جهّز دايمًا سؤال ذكي يبيّن اهتمامك الحقيقي.",
    sampleEn: "Yes, thank you. What does a great performance look like in the first ninety days of this role, and what is the biggest challenge the team is currently focusing on? I would also love to know how feedback and growth are supported here.",
    sampleAr: "أيوه شكرًا. الأداء الممتاز في أول 90 يوم بيكون شكله إيه؟ وإيه أكبر تحدي الفريق مركز عليه حاليًا؟ وكمان أحب أعرف إزاي بتدعموا التطور وتقديم الملاحظات هنا.",
    keyPhrases: ["first ninety days", "biggest challenge", "feedback and growth"],
  },

  // --- IT / Software (6) ---
  {
    id: "it-1",
    track: "it",
    level: "B2",
    questionEn: "Can you walk me through a technical project you are proud of?",
    questionAr: "ممكن تشرحلي مشروع تقني أنت فخور بيه؟",
    tipAr: "قول المشكلة ← التكنولوجيا اللي اخترتها وليه ← التحدي الصعب ← النتيجة بالأرقام.",
    sampleEn: "I recently built a responsive web application that simplified daily inventory tracking for a small business. I chose React and TypeScript to keep the code reliable, added caching for offline use, and cut manual lookup time in half. The project taught me how to balance clean architecture with real user needs.",
    sampleAr: "مؤخرًا بنيت تطبيق ويب متجاوب بيسهّل متابعة المخزون اليومية لمشروع صغير. اخترت React وTypeScript عشان الكود يفضل مستقر، وضفت كاش للاستخدام أوفلاين، وقللت وقت البحث اليدوي للنص. المشروع علمني أوازن بين المعمارية النضيفة واحتياج المستخدم الحقيقي.",
    keyPhrases: ["keep the code reliable", "offline use", "cut manual lookup time in half"],
  },
  {
    id: "it-2",
    track: "it",
    level: "B2",
    questionEn: "How do you approach debugging a tricky production issue?",
    questionAr: "إزاي بتتعامل مع خطأ صعب ظاهر في بيئة الإنتاج (Production)؟",
    tipAr: "ابدأ بالثبات وتأمين الخدمة (Rollback لو لزم)، وبعدين التشخيص المنهجي وتوثيق الحل.",
    sampleEn: "First, I check logs and recent deployments to assess the impact and see if a quick rollback restores service safely. Next, I isolate the root cause by reproducing the bug in a staging environment. Once fixed, I add a regression test and document the lesson learned so it does not happen again.",
    sampleAr: "أول حاجة بشوف اللوجز وآخر تحديثات اتعملت عشان أقيم الأثر وأقرر لو Rollback سريع هيرجع الخدمة بأمان. بعدين بعزل السبب الجذري وبعيد إنتاج المشكلة على staging. ولما تتحل بضيف اختبار يمنع تكرارها وأوثق الدرس المستفاد.",
    keyPhrases: ["quick rollback restores service", "isolate the root cause", "regression test"],
  },
  {
    id: "it-3",
    track: "it",
    level: "B2",
    questionEn: "What makes a code review constructive and effective?",
    questionAr: "إيه اللي بيخلي مراجعة الكود (Code Review) فعّالة وبنّاءة؟",
    tipAr: "وضّح إنك بتراجع الكود مش الشخص، وبتركّز على الوضوح والصيانة والأمان.",
    sampleEn: "A great code review focuses on the code, never the person. I check correctness, edge cases, readability, and security first, while leaving small style nitpicks to automated linters. I also try to explain why I suggest a change and highlight clever solutions so the whole team improves together.",
    sampleAr: "مراجعة الكود الناجحة بتركّز على الكود مش الشخص. بشيّك على الصحة والحالات النادرة وسهولة القراءة والأمان الأول، وبسيب تنسيقات الشكل الصغيرة للـ linter التلقائي. وبحاول أشرح ليه بقترح التعديل وأشكر في الحلول الذكية عشان الفريق كله يتطور.",
    keyPhrases: ["focuses on the code, never the person", "edge cases", "automated linters"],
  },
  {
    id: "it-4",
    track: "it",
    level: "B2",
    questionEn: "How do you pick up a new technology or framework quickly?",
    questionAr: "إزاي بتتعلّم تقنية أو إطار عمل جديد بسرعة؟",
    tipAr: "ركّز على التعلّم العملي: التوثيق الرسمي + مشروع صغير حقيقي.",
    sampleEn: "I start with the official documentation to grasp core concepts and design trade-offs rather than memorizing syntax. Then I build a small, working feature from end to end to uncover real gotchas. Asking targeted questions early and reviewing good open-source examples helps me become productive quickly.",
    sampleAr: "ببدأ بالتوثيق الرسمي عشان أفهم المفاهيم الأساسية والمزايا والعيوب بدل حفظ الأوامر. بعدين ببني ميزة صغيرة شغالة من الأول للآخر عشان أكتشف العقبات الحقيقية. وسؤال أسئلة محددة بدري ومراجعة أمثلة مفتوحة المصدر بيخليني أنتج بسرعة.",
    keyPhrases: ["official documentation", "design trade-offs", "working feature from end to end"],
  },
  {
    id: "it-5",
    track: "it",
    level: "C1",
    questionEn: "How do you balance shipping fast with keeping technical debt low?",
    questionAr: "إزاي بتوازن بين سرعة التسليم وتقليل الديون التقنية (Technical Debt)؟",
    tipAr: "اتكلم زي Senior: الوضوح، قرارات واعية، وتخصيص وقت ثابت للإصلاح.",
    sampleEn: "I treat technical debt as a conscious trade-off rather than an accident. When a deadline is tight, we ship the simplest clean solution that works today, keep clear boundaries in the code, and log any deliberate shortcuts as tracked tickets. That lets us deliver quickly without losing long-term stability.",
    sampleAr: "بتعامل مع الدين التقني كقرار واعي مش حادثة. لما الوقت يبقى ضيق، بنسلّم أبسط حل نضيف وشغال النهارده مع حدود واضحة في الكود، وبنسجّل أي اختصار مقصود كتذكرة متابعة. بكده بنسلّم بسرعة من غير ما نخسر الاستقرار على المدى الطويل.",
    keyPhrases: ["conscious trade-off", "deliberate shortcuts", "long-term stability"],
  },
  {
    id: "it-6",
    track: "it",
    level: "B2",
    questionEn: "How do you keep an application secure before releasing it?",
    questionAr: "إزاي بتحافظ على أمان التطبيق قبل إطلاقه؟",
    tipAr: "اذكر أساسيات الأمان العملية: validation، حماية الأسرار، التحديثات، وصلاحيات محدودة.",
    sampleEn: "I validate all inputs carefully, never store secrets or API keys inside frontend code or repositories, and enforce least-privilege access. I also keep dependencies updated to patch known vulnerabilities and test critical flows like authentication and permissions before every release.",
    sampleAr: "بتحقق من كل المدخلات بحرص، ومش بخزن أي أسرار أو مفاتيح API في كود الواجهة أو الريبو، وبطبق مبدأ أقل صلاحية مطلوبة. وكمان بحدّث الحزم باستمرار لسد الثغرات وبختبر خطوات الدخول والصلاحيات قبل كل إصدار.",
    keyPhrases: ["never store secrets", "least-privilege access", "known vulnerabilities"],
  },

  // --- Customer Service (6) ---
  {
    id: "cs-1",
    track: "customer-service",
    level: "B2",
    questionEn: "How would you handle an angry customer who is shouting on the phone?",
    questionAr: "إزاي هتتعامل مع عميل غضبان وبيزعّق في التليفون؟",
    tipAr: "اسمع للآخر ← اعتذر وتعاطف ← حافظ على نبرة هادية ← اعرض حل واضح ومحدد.",
    sampleEn: "I would stay calm, lower my tone slightly, and let the customer finish without interrupting. Then I would acknowledge their frustration sincerely, apologize for the inconvenience, and focus immediately on concrete steps to resolve the issue—confirming a clear timeline before ending the call.",
    sampleAr: "هفضل هادي، وأوطي نبرة صوتي شوية، وأسيب العميل يخلّص كلامه من غير مقاطعة. بعدين هعترف بإحباطه بصدق وأعتذر عن الإزعاج، وأركز فورًا على خطوات عملية لحل المشكلة مع تأكيد ميعاد واضح قبل ما ننهي المكالمة.",
    keyPhrases: ["without interrupting", "acknowledge their frustration", "concrete steps"],
  },
  {
    id: "cs-2",
    track: "customer-service",
    level: "B2",
    questionEn: "How do you say 'no' to a customer politely when policy doesn't allow a refund?",
    questionAr: "إزاي بتقول «لأ» للعميل بأدب لما السياسة متسمحش باسترداد المبلغ؟",
    tipAr: "متبدأش بالرفض الحاد — ابدأ بالتفهم، اشرح السبب بوضوح، وقدّم بديل ممكن.",
    sampleEn: "I start by empathizing and explaining clearly what the policy allows without sounding robotic. Instead of focusing only on what I cannot do, I immediately offer the best available alternative—such as an exchange, store credit, or priority assistance on their next order.",
    sampleAr: "ببدأ بالتفهم وبشرح ببساطة إيه اللي السياسة بتسمح بيه من غير أسلوب آلي جامد. وبدل ما أركز على اللي مقدرش أعمله، بعرض فورًا أحسن بديل متاح زي استبدال أو رصيد بالمتجر أو مساعدة خاصة في الطلب الجاي.",
    keyPhrases: ["without sounding robotic", "best available alternative", "store credit"],
  },
  {
    id: "cs-3",
    track: "customer-service",
    level: "B2",
    questionEn: "How do you explain a technical solution to a non-technical customer?",
    questionAr: "إزاي بتشرح حل تقني لعميل ملوش خلفية تقنية؟",
    tipAr: "تجنب المصطلحات المعقدة، قسمها خطوة بخطوة، وتأكد إن العميل معاك.",
    sampleEn: "I avoid jargon completely and break the solution into short, numbered steps in everyday language. After each step, I politely check that it makes sense and stays clear on their screen. If possible, I follow up with a concise written summary so they can refer back to it anytime.",
    sampleAr: "بتجنب المصطلحات المعقدة تمامًا وبقسم الحل لخطوات قصيرة ومرقمة بلغة يومية بسيطة. بعد كل خطوة بتأكد بلطف إنها واضحة على شاشته. ولو ينفع، ببعت ملخص مكتوب مختصر يرجعله في أي وقت.",
    keyPhrases: ["avoid jargon", "short, numbered steps", "concise written summary"],
  },
  {
    id: "cs-4",
    track: "customer-service",
    level: "B2",
    questionEn: "How do you manage high ticket volume without dropping quality?",
    questionAr: "إزاي بتتعامل مع ضغط التذاكر الكتير من غير ما الجودة تقل؟",
    tipAr: "اذكر الترتيب بالأولوية، قوالب الرد المرنة، والدقة من أول مرة (first contact resolution).",
    sampleEn: "I prioritize urgent and blocking issues first, use well-written templates as a starting point while still personalizing every reply, and aim to solve problems completely on the first contact. Solving accurately once is always faster than replying back and forth three times.",
    sampleAr: "برتب الحالات العاجلة واللي معطلة العميل الأول، وبستخدم قوالب جاهزة كأساس بس بخصص كل رد للعميل، وبهدف أحل المشكلة بالكامل من أول تواصل. الحل الدقيق مرة واحدة أسرع دايمًا من 3 ردود رايحين جايين.",
    keyPhrases: ["personalizing every reply", "first contact", "solving accurately once"],
  },
  {
    id: "cs-5",
    track: "customer-service",
    level: "B1",
    questionEn: "Tell me about a time you turned an unhappy customer into a loyal one.",
    questionAr: "احكيلي عن موقف حوّلت فيه عميل زعلان لعميل راضي ومُخلِص.",
    tipAr: "وضّح السرعة، تحمّل المسؤولية، والمتابعة بعد الحل.",
    sampleEn: "A customer received a damaged gift the day before an event. I took full ownership, apologized sincerely, arranged an express replacement immediately, and followed up the next morning to confirm it arrived safely. She later left a five-star review praising our care.",
    sampleAr: "عميلة استلمت هدية تالفة قبل مناسبة بيوم. تحمّلت المسؤولية كاملة واعتذرت بصدق ورتبت لها بديل بشحن سريع فورًا وتابعت معاها تاني يوم الصبح أتأكد إنه وصل سليم. بعدها سابت تقييم 5 نجوم بتشكر في اهتمامنا.",
    keyPhrases: ["took full ownership", "express replacement", "five-star review"],
  },
  {
    id: "cs-6",
    track: "customer-service",
    level: "B2",
    questionEn: "What would you do if you did not know the answer to a customer's question?",
    questionAr: "هتعمل إيه لو معرفتش إجابة سؤال عميل؟",
    tipAr: "الصدق والثقة أهم من التخمين — وعد بمتابعة بميعاد محدد ونفّذ.",
    sampleEn: "I would never guess or give unreliable information. I would thank the customer for their patience, let them know I am double-checking with the right specialist to get an exact answer, and either put them on a brief hold or promise a clear follow-up time—and always keep that promise.",
    sampleAr: "عمري ما بخمّن أو أدي معلومة مش أكيدة. هشكر العميل على صبره، وأقوله إني بتأكد من المختص عشان أديله إجابة دقيقة، وأخليه على انتظار قصير أو أوعده بميعاد متابعة محدد — وألتزم بالوعد ده دايمًا.",
    keyPhrases: ["never guess", "double-checking with the right specialist", "keep that promise"],
  },

  // --- Sales & Marketing (6) ---
  {
    id: "sm-1",
    track: "sales-marketing",
    level: "B2",
    questionEn: "Sell me this product—or pitch any product you love—in thirty seconds.",
    questionAr: "بيعلي المنتج ده (أو أي منتج بتحبه) في 30 ثانية.",
    tipAr: "ابدأ بمشكلة العميل مش بالمواصفات! مشكلة ← حل ← نتيجة ملموسة ← دعوة لتجربة.",
    sampleEn: "Many skilled professionals lose great job offers simply because they freeze during English interviews. With Itqan Academy, you can practice real workplace questions with British and American audio, record your own answer locally, and sharpen your fluency in fifteen minutes a day—completely free. Would you like to try your first mock question right now?",
    sampleAr: "ناس كتير شاطرة بتضيع فرص شغل ممتازة بس لأنها بتتلبك في إنترفيوهات الإنجليزي. مع إتقان أكاديمي تقدر تتدرب على أسئلة شغل حقيقية بصوت بريطاني وأمريكي وتسجّل إجابتك محليًا وتطور طلاقتك في ربع ساعة يوميًا — مجانًا بالكامل. تحب تجرّب أول سؤال دلوقتي؟",
    keyPhrases: ["sharpen your fluency", "fifteen minutes a day", "try your first"],
  },
  {
    id: "sm-2",
    track: "sales-marketing",
    level: "B2",
    questionEn: "How do you handle a customer who says 'Your price is too high'?",
    questionAr: "إزاي بترد على عميل بيقولك «سعركم غالي جدًا»؟",
    tipAr: "متنزلش السعر فورًا — اسأل بيقارن بإيه، ووضّح العائد (ROI) اللي هيرجعله.",
    sampleEn: "First, I acknowledge the concern and ask what they are comparing us against so I understand the real objection. Then I tie the price back to measurable value—like saved hours, higher quality, or faster results. If budget is genuinely tight, we can explore a smaller starter package instead of discounting blindly.",
    sampleAr: "أولًا بتفهم قلق العميل وبسأله بيقارننا بإيه عشان أعرف الاعتراض الحقيقي. بعدين بربط السعر بالقيمة الملموسة زي الوقت الموفر أو الجودة أو سرعة النتيجة. ولو الميزانية فعلًا محدودة، بنقترح باقة بداية أصغر بدل الخصم العشوائي.",
    keyPhrases: ["understand the real objection", "measurable value", "smaller starter package"],
  },
  {
    id: "sm-3",
    track: "sales-marketing",
    level: "B2",
    questionEn: "How do you measure the success of a marketing campaign?",
    questionAr: "إزاي بتقيس نجاح حملة تسويقية؟",
    tipAr: "الـ Likes مش كفاية! اتكلم عن الهدف، CTR، Conversion Rate، وROI.",
    sampleEn: "I define the primary goal before launching—whether it is awareness, leads, or sales. Then I track core metrics like click-through rate, conversion rate, and cost per acquisition rather than vanity metrics alone. Reviewing those numbers weekly lets us pause weak ads quickly and double down on what works.",
    sampleAr: "بحدد الهدف الأساسي قبل الإطلاق سواء انتشار أو عملاء محتملين أو مبيعات. بعدين بتابع المؤشرات الحقيقية زي نسبة النقر والتحويل وتكلفة العميل بدل اللايكات لوحدها. ومراجعة الأرقام أسبوعيًا بتخلينا نوقف الإعلان الضعيف ونكبر اللي شغال.",
    keyPhrases: ["vanity metrics", "cost per acquisition", "double down on what works"],
  },
  {
    id: "sm-4",
    track: "sales-marketing",
    level: "B2",
    questionEn: "How do you react after losing an important sales deal?",
    questionAr: "بتتصرف إزاي بعد ما تخسر صفقة مبيعات مهمة؟",
    tipAr: "اتكلم بهدوء ومهنية: افهم السبب، احفظ العلاقة، واطبق الدرس على الصفقة الجاية.",
    sampleEn: "I thank the prospect sincerely for their time and leave the door open politely—because needs often change later. Then I politely ask what decided the choice so I can log the real loss reason, learn from it, and refine my discovery questions for the next opportunity.",
    sampleAr: "بشكر العميل بصدق على وقته وبسيب الباب مفتوح بأدب لأن الاحتياجات بتتغير بعدين. بعدين بسأله بلطف إيه اللي حسم القرار عشان أسجّل السبب الحقيقي وأتعلّم منه وأحسّن أسئلة الاستكشاف في الفرصة الجاية.",
    keyPhrases: ["leave the door open", "real loss reason", "refine my discovery questions"],
  },
  {
    id: "sm-5",
    track: "sales-marketing",
    level: "B2",
    questionEn: "What makes content perform well on social media today?",
    questionAr: "إيه اللي بيخلي المحتوى ينجح على السوشيال ميديا النهارده؟",
    tipAr: "ركّز على أول 3 ثواني، قيمة واضحة وسريعة، وأسلوب طبيعي قريب من الناس.",
    sampleEn: "Winning content grabs attention in the first three seconds with a relatable problem, delivers one clear practical takeaway, and feels genuinely human rather than overly scripted. Consistency and strong storytelling turn casual viewers into a trusted community over time.",
    sampleAr: "المحتوى الناجح بيلفت النظر في أول تلات ثواني بمشكلة قريبة من الناس، وبيدي فايدة عملية واحدة واضحة، وبيبان إنساني وطبيعي مش متكلف. والاستمرار في السرد الحقيقي بيحوّل المشاهد العادي لمجتمع واثق فيك.",
    keyPhrases: ["first three seconds", "one clear practical takeaway", "trusted community"],
  },
  {
    id: "sm-6",
    track: "sales-marketing",
    level: "B2",
    questionEn: "How do you qualify a lead before spending hours on a proposal?",
    questionAr: "إزاي بتتأكد إن العميل المحتمل جاد قبل ما تضيع ساعات في تجهيز عرض؟",
    tipAr: "اختصرها بـ BANT أو الاحتياج ← القرار ← الميزانية ← التوقيت.",
    sampleEn: "During a short discovery call, I confirm four things politely: whether there is an urgent need we truly solve, who makes the final decision, whether a realistic budget exists, and what timeline they are targeting. That keeps the pipeline healthy and respects everyone's time.",
    sampleAr: "في مكالمة استكشاف قصيرة بتأكد بأدب من أربع حاجات: هل فيه احتياج عاجل إحنا بنحله فعلًا، مين صاحب القرار النهائي، هل فيه ميزانية واقعية، وإيه الجدول الزمني المستهدف. ده بيحافظ على جودة الصفقات ويحترم وقت الكل.",
    keyPhrases: ["short discovery call", "realistic budget", "keeps the pipeline healthy"],
  },

  // --- Medical & Healthcare (5) ---
  {
    id: "med-1",
    track: "medical",
    level: "B2",
    questionEn: "How do you explain a complex diagnosis to a patient in plain language?",
    questionAr: "إزاي بتشرح تشخيص طبي معقد لمريض بلغة بسيطة؟",
    tipAr: "تجنب اللاتيني الصعب، استخدم تشبيهات بسيطة، واطلب من المريض يلخّص اللي فهمه (teach-back).",
    sampleEn: "I avoid heavy medical jargon and explain the condition step by step using everyday words. I pause to invite questions, then gently ask the patient to explain the next steps back in their own words so I know they feel informed, calm, and confident about their care plan.",
    sampleAr: "بتجنب المصطلحات الطبية الثقيلة وبشرح الحالة خطوة بخطوة بكلمات يومية بسيطة. بقف أسمع أسئلة المريض، وبعدين بطلب منه بلطف يعيد الخطوات الجاية بكلامه عشان أتأكد إنه فاهم ومطمن لخطة العلاج.",
    keyPhrases: ["heavy medical jargon", "in their own words", "care plan"],
  },
  {
    id: "med-2",
    track: "medical",
    level: "B2",
    questionEn: "How do you handle an anxious patient or worried family member?",
    questionAr: "إزاي بتتعامل مع مريض قلقان أو أسرة متوترة؟",
    tipAr: "التعاطف + الهدوء + الشفافية من غير وعود مبالغ فيها.",
    sampleEn: "I listen patiently first without rushing, maintain a calm tone, and validate their concern. Then I share clear, honest updates about what we are doing right now and when they will hear from us next. Predictable communication eases anxiety far better than vague reassurance.",
    sampleAr: "بستمع بصبر من غير استعجال وبحافظ على نبرة هادية وبقدّر قلقهم. بعدين بشارك معلومات واضحة وصادقة عن اللي بنعمله حاليًا وإمتى هنرجع نبلغهم بالجديد. التواصل الواضح بيهدّي القلق أحسن بكتير من الطمأنة العامة.",
    keyPhrases: ["without rushing", "validate their concern", "predictable communication"],
  },
  {
    id: "med-3",
    track: "medical",
    level: "B2",
    questionEn: "How do you ensure patient safety during shift handovers?",
    questionAr: "إزاي بتضمن سلامة المرضى أثناء تسليم الشيفت (Handover)؟",
    tipAr: "استخدم هيكل واضح زي SBAR وركز على الحالات الحرجة والأدوية المعلقة.",
    sampleEn: "I use a structured handover checklist covering the patient's current status, recent changes, pending labs, and urgent medications. I double-check patient IDs, highlight any allergies clearly, and confirm that the incoming colleague understands every open task before I leave.",
    sampleAr: "بستخدم قائمة تسليم منظمة بتشمل حالة المريض الحالية، آخر التغييرات، التحاليل اللي لسه مطلعتش، والأدوية المهمة. برجع أأكد هوية المريض والحساسيات بوضوح، وبتأكد إن الزميل اللي استلم فاهم كل المهام المعلقة قبل ما أمشي.",
    keyPhrases: ["structured handover checklist", "pending labs", "highlight any allergies"],
  },
  {
    id: "med-4",
    track: "medical",
    level: "B2",
    questionEn: "How do you prioritize tasks during a busy emergency shift?",
    questionAr: "إزاي بترتب المهام خلال شيفت طوارئ زحمة؟",
    tipAr: "اعتمد على خطورة الحالة (triage) ومبادئ السلامة مع التواصل السريع مع الفريق.",
    sampleEn: "I prioritize strictly by clinical urgency using triage principles—addressing airway, breathing, and circulation risks immediately before routine tasks. I communicate clearly with the team, delegate safely when appropriate, and reassess patients regularly as conditions can change quickly.",
    sampleAr: "برتّب بدقة حسب الخطورة الإكلينيكية ومبادئ الفرز (Triage) — أعالج مخاطر التنفس والقلب والدورة الدموية فورًا قبل المهام الروتينية. بتواصل بوضوح مع الفريق وبوزّع المهام بأمان وبعيد تقييم المرضى باستمرار.",
    keyPhrases: ["clinical urgency", "triage principles", "reassess patients regularly"],
  },
  {
    id: "med-5",
    track: "medical",
    level: "C1",
    questionEn: "What would you do if you noticed a potential medication error?",
    questionAr: "هتعمل إيه لو لاحظت خطأ محتمل في دواء أو جرعة؟",
    tipAr: "سلامة المريض أولًا: وقّف الإجراء فورًا، تحقّق من المختص، ووثّق بشفافية.",
    sampleEn: "Patient safety always comes first. I would pause administration immediately, double-check the prescription and patient identity, and escalate respectfully to the prescribing physician or senior pharmacist before giving anything. Afterward, I would report the near-miss constructively so the system becomes safer.",
    sampleAr: "سلامة المريض دايمًا رقم واحد. هوقف إعطاء الدواء فورًا، وأراجع الروشتة وهوية المريض مرتين، وأرجع للطبيب أو الصيدلي المسؤول بأدب قبل أي إجراء. وبعدين هبلّغ عن الخطأ القريب بشكل بنّاء عشان النظام يبقى أأمن.",
    keyPhrases: ["patient safety always comes first", "double-check the prescription", "near-miss"],
  },
  {
    id: "med-6",
    track: "medical",
    level: "B2",
    questionEn: "[Medicine] How do you approach taking a thorough patient history under time pressure?",
    questionAr: "[طب بشري] إزاي بتاخد تاريخ مرضي شامل من المريض تحت ضغط الوقت؟",
    tipAr: "ابدأ بسؤال مفتوح قصير، وبعدين امشي بنظام منظم (الشكوى الرئيسية، الأعراض المصاحبة، الأدوية، الحساسية، التاريخ العائلي) وركّز على علامات الخطر (red flags).",
    sampleEn: "I start with one open-ended question to let the patient describe the main complaint in their own words. Then I follow a structured framework covering onset, duration, red flags, current medications, and allergies. I finish by summarizing key points aloud so nothing critical is missed.",
    sampleAr: "ببدأ بسؤال مفتوح عشان المريض يوصف شكواه الرئيسية بطريقته. بعدين بمشي بنظام واضح يغطي بداية الأعراض ومدتها وعلامات الخطر والأدوية الحالية والحساسيات. وفي الآخر بلخّص النقاط الأساسية بصوت واضح عشان مفيش تفصيلة خطيرة تقع مني.",
    keyPhrases: ["open-ended question", "structured framework", "red flags"],
  },
  {
    id: "med-7",
    track: "medical",
    level: "B2",
    questionEn: "[Dentistry] How do you calm a patient who has severe dental anxiety?",
    questionAr: "[طب أسنان] إزاي بتهدّي مريض عنده خوف شديد من عيادة الأسنان؟",
    tipAr: "اشرح كل خطوة قبل ما تبدأ، اتفق معاه على إشارة توقّف باليد، وادّيه إحساس بالتحكّم.",
    sampleEn: "I acknowledge their fear warmly and explain each step before touching anything. We agree on a simple hand signal so they can pause treatment whenever they need a break. Keeping the tone gentle and checking in regularly helps anxious patients feel safe and builds lasting trust.",
    sampleAr: "بقدّر خوفهم بتعاطف وبشرح كل خطوة قبل ما أبدأ أي إجراء. بنتفق على إشارة بسيطة باليد عشان يقدر يوقف لو احتاج يرتاح. نبرة الصوت الهادية والمتابعة المستمرة بتحسّسه بالأمان وتبني ثقة طويلة المدى.",
    keyPhrases: ["acknowledge their fear", "hand signal", "builds lasting trust"],
  },
  {
    id: "med-8",
    track: "medical",
    level: "B2",
    questionEn: "[Pharmacy] How do you counsel a patient starting a new medication with possible side effects?",
    questionAr: "[صيدلة] إزاي بتشرح لمريض دواء جديد ليه أعراض جانبية محتملة؟",
    tipAr: "الجرعة والتوقيت والالتزام أولًا، وبعدين الأعراض الشائعة البسيطة مقابل العلامات اللي تستدعي التواصل فورًا.",
    sampleEn: "I cover the essentials clearly: why the medicine was prescribed, the exact dose and timing, and how long to take it. I mention common mild side effects calmly alongside warning signs that require medical review. Checking if they have allergies or take other drugs helps prevent dangerous interactions.",
    sampleAr: "بوضّح الأساسيات ببساطة: سبب الدواء، الجرعة والتوقيت بالظبط، ومدة الاستخدام. بذكر الأعراض الجانبية البسيطة الشائعة بهدوء مع علامات الخطر اللي تستدعي مراجعة الطبيب. ومراجعة الحساسيات والأدوية الأخرى بتمنع أي تفاعلات خطيرة.",
    keyPhrases: ["exact dose and timing", "mild side effects", "dangerous interactions"],
  },
  {
    id: "med-9",
    track: "medical",
    level: "B2",
    questionEn: "[Veterinary] How do you explain a treatment plan and costs sensitively to a pet owner?",
    questionAr: "[طب بيطري] إزاي بتشرح خطة العلاج والتكاليف بلباقة وتعاطف لصاحب حيوان أليف؟",
    tipAr: "ابدأ بصحة الحيوان وحالته، وبعدين اعرض خيارات علاج واضحة ومتدرّجة بتكلفة شفافة بدون ضغط.",
    sampleEn: "I begin by showing genuine care for their pet and explaining the diagnosis clearly without jargon. Then I present realistic treatment options with transparent cost estimates and expected outcomes, allowing the owner time to ask questions and choose what fits best.",
    sampleAr: "ببدأ بإظهار اهتمام حقيقي بالحيوان وشرح التشخيص بوضوح ومن غير تعقيد. بعدين بعرض خيارات علاج واقعية بتكلفة واضحة ونتيجة متوقعة، وبسيب لصاحب الحالة وقت يسأل ويختار الأنسب.",
    keyPhrases: ["genuine care", "transparent cost estimates", "expected outcomes"],
  },
  {
    id: "med-10",
    track: "medical",
    level: "B2",
    questionEn: "[Physiotherapy] How do you motivate a patient to stick with home exercises between sessions?",
    questionAr: "[علاج طبيعي] إزاي بتشجّع المريض يلتزم بتمارين البيت بين الجلسات؟",
    tipAr: "اربط التمرين بهدف حياتي يهمّه (يمشي من غير ألم، يرجع شغله)، وخلي الخطة قصيرة وواقعية.",
    sampleEn: "I tie every exercise directly to a personal goal the patient cares about, such as walking pain-free or returning to work. I keep the routine short and achievable, demonstrate each movement clearly, and track small weekly wins so they can actually feel their progress.",
    sampleAr: "بربط كل تمرين بهدف شخصي يهم المريض، زي إنه يمشي من غير ألم أو يرجع شغله. بخلي الروتين قصير وقابل للتطبيق، وبورّيه الحركة عملي بوضوح، وبنتابع التقدّم الأسبوعي الصغير عشان يحسّ بالفرق بنفسه.",
    keyPhrases: ["personal goal", "short and achievable", "small weekly wins"],
  },
  {
    id: "med-11",
    track: "medical",
    level: "B2",
    questionEn: "[Nursing] How do you manage conflicting priorities when caring for several patients at once?",
    questionAr: "[تمريض] إزاي بترتّب الأولويات لو عندك كذا مريض محتاج رعاية في نفس الوقت؟",
    tipAr: "قيّم العلامات الحيوية والخطورة الفورية (ABC)، بلّغ المشرف لو الضغط عالي، ووثّق كل حاجة في وقتها.",
    sampleEn: "I assess each patient's stability first, prioritizing airway, breathing, circulation, and sudden changes in vital signs. I organize routine tasks like medications in efficient rounds, delegate appropriately to support staff, and escalate early whenever patient safety could be affected.",
    sampleAr: "بقيّم استقرار كل مريض الأول، مع أولوية لمجرى التنفس والدورة الدموية وأي تغيّر مفاجئ في العلامات الحيوية. بنظّم المهام الروتينية زي الأدوية في جولات مرتّبة، وبوزّع اللي ينفع يتفوّض، وببلّغ بدري لو في أي ضغط ممكن يأثر على السلامة.",
    keyPhrases: ["sudden changes in vital signs", "efficient rounds", "escalate early"],
  },
  {
    id: "med-12",
    track: "medical",
    level: "B2",
    questionEn: "[Labs & Radiology] How do you ensure accuracy and handle a critical lab result?",
    questionAr: "[تحاليل وأشعة] إزاي بتضمن دقة النتائج وبتتصرّف إزاي مع نتيجة تحليل حرجة؟",
    tipAr: "مراجعة الهوية والجودة (QC) أولًا، التحقق من العيّنة، والإبلاغ الفوري الموثّق للطبيب المعالج (read-back).",
    sampleEn: "I follow strict quality control checks, verify patient identifiers on every sample, and inspect for collection errors before releasing any result. If a value falls in the critical range, I re-check the run immediately and notify the ordering physician right away with documented read-back confirmation.",
    sampleAr: "بتبع إجراءات جودة صارمة، وبراجع بيانات المريض على كل عيّنة وأفحص أي أخطاء في السحب قبل إصدار النتيجة. ولو ظهرت قيمة في المدى الحرج، بعيد التحليل فورًا وببلّغ الطبيب المعالج مباشرة مع توثيق تأكيد الاستلام (read-back).",
    keyPhrases: ["strict quality control", "critical range", "read-back confirmation"],
  },

  // --- Business & Management (5) ---
  {
    id: "biz-1",
    track: "business",
    level: "B2",
    questionEn: "Tell me about a time a project fell behind schedule. How did you handle it?",
    questionAr: "احكيلي عن مشروع اتأخر عن ميعاده وإزاي اتصرفت.",
    tipAr: "متخبيش التأخير — اشرح الشفافية المبكرة وخطة الإنقاذ العملية.",
    sampleEn: "When a vendor delay put our launch at risk, I informed stakeholders immediately instead of waiting until the deadline. I presented two realistic recovery options, cut non-essential features for version one, and coordinated daily check-ins until we delivered successfully with minimal impact.",
    sampleAr: "لما تأخير مورد هدد ميعاد الإطلاق، بلّغت أصحاب المصلحة فورًا بدل ما أستنى آخر يوم. عرضت خيارين واقعيين للإنقاذ، وشلنا المزايا غير الضرورية من الإصدار الأول، وتابعنا يوميًا لحد ما سلّمنا بنجاح بأقل أثر ممكن.",
    keyPhrases: ["informed stakeholders immediately", "realistic recovery options", "minimal impact"],
  },
  {
    id: "biz-2",
    track: "business",
    level: "B2",
    questionEn: "How do you convince leadership to approve a new idea?",
    questionAr: "إزاي بتقنع الإدارة العليا توافق على فكرة جديدة؟",
    tipAr: "الإدارة بتحب الأرقام: مشكلة ← تكلفة ← عائد متوقع ← تجربة صغيرة قليلة المخاطر.",
    sampleEn: "I frame the idea as a concise business case rather than an opinion: what problem it solves, the expected return, the cost, and key risks. Suggesting a small low-risk pilot makes it much easier for leaders to say yes and lets real data speak for itself.",
    sampleAr: "بعرض الفكرة كدراسة جدوى مختصرة مش مجرد رأي: المشكلة اللي بتحلها، العائد المتوقع، التكلفة، وأهم المخاطر. واقتراح تجربة صغيرة قليلة المخاطر بيخلّي الموافقة أسهل بكتير والأرقام هي اللي بتتكلم.",
    keyPhrases: ["concise business case", "low-risk pilot", "real data speak"],
  },
  {
    id: "biz-3",
    track: "business",
    level: "B2",
    questionEn: "How do you make a decision when you don't have all the data?",
    questionAr: "إزاي بتاخد قرار لما البيانات متكونش كاملة؟",
    tipAr: "فرّق بين القرار اللي ينفع يتعدل والقرار اللي لا رجعة فيه، وخُد خطوة محسوبة.",
    sampleEn: "I separate reversible decisions from irreversible ones. If a choice can be adjusted later, I use the best available evidence, set a clear checkpoint to review outcomes, and avoid waiting forever for perfect information. That keeps momentum strong while limiting downside risk.",
    sampleAr: "بفرّق بين القرارات اللي ينفع تتعدل واللي صعب الرجوع فيها. لو ينفع يتعدل، بستخدم أحسن بيانات متاحة وبحدد نقطة مراجعة واضحة للنتائج ومستناش للأبد الكمال. ده بيحافظ على سرعة الشغل ويقلل المخاطر.",
    keyPhrases: ["reversible decisions", "clear checkpoint", "limiting downside risk"],
  },
  {
    id: "biz-4",
    track: "business",
    level: "B2",
    questionEn: "How do you keep a remote or cross-functional team aligned?",
    questionAr: "إزاي بتحافظ على انسجام فريق شغال عن بُعد أو من أقسام مختلفة؟",
    tipAr: "الوضوح في الأهداف والمواعيد والتوثيق الكتابي بيمنع أغلب اللخبطة.",
    sampleEn: "Alignment comes from written clarity and predictable rhythm. I share clear owners and deadlines after every meeting, keep updates visible in one shared document, and run brief weekly check-ins focused only on blockers. That respects everyone's focus while keeping goals crystal clear.",
    sampleAr: "الانسجام بيجي من الوضوح المكتوب وإيقاع ثابت. بشارك المسؤولين والمواعيد بوضوح بعد كل اجتماع، وبخلي التحديثات ظاهرة في ملف مشترك واحد، وبعمل متابعة أسبوعية قصيرة للعقبات فقط. ده بيحترم تركيز الجميع.",
    keyPhrases: ["written clarity", "clear owners and deadlines", "crystal clear"],
  },
  {
    id: "biz-5",
    track: "business",
    level: "B2",
    questionEn: "What KPIs do you check first to evaluate a project's health?",
    questionAr: "إيه أهم مؤشرات الأداء (KPIs) اللي بتبص عليها الأول لتقييم صحة مشروع؟",
    tipAr: "اذكر التوازن بين الوقت، الميزانية، الجودة، ورضا المستخدم/العميل.",
    sampleEn: "I track a balanced set of indicators: milestone completion against the timeline, budget burn rate, quality metrics such as defects or rework, and real stakeholder or customer satisfaction. Watching only speed without quality can hide problems until it is too late.",
    sampleAr: "بتابع مجموعة متوازنة من المؤشرات: إنجاز المراحل مقابل الجدول، صرف الميزانية، مؤشرات الجودة زي الأخطاء أو إعادة الشغل، ورضا العملاء أو أصحاب المصلحة. مراقبة السرعة لوحدها بدون جودة بتخبّي المشاكل.",
    keyPhrases: ["budget burn rate", "defects or rework", "customer satisfaction"],
  },
];

const SELF_CHECKS = [
  "بدأت بثقة وبنبرة صوت واضحة",
  "جاوبت بشكل مباشر ومختصر (45–90 ثانية)",
  "استخدمت مثال محدد أو رقم مقنع",
  "نطقت الأصوات الصعبة بوضوح (p/b, f/v, th, r)",
];

export default function InterviewSim() {
  const [track, setTrack] = useState<InterviewTrackId>("all");
  const [accent, setAccent] = useState<"en-GB" | "en-US">("en-US");
  const [speed, setSpeed] = useSpeechRate();
  const [prepSec, setPrepSec] = useState(30);
  const [idx, setIdx] = useState(0);
  const [timerLeft, setTimerLeft] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [checks, setChecks] = useState<Record<number, boolean>>({});
  const [completed, setCompleted] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("ewb_interview_done") ?? "[]"); }
    catch { return []; }
  });
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [cvText, setCvText] = useState("");
  const [cvAnalysis, setCvAnalysis] = useState<CvAnalysis | null>(null);
  const [cvError, setCvError] = useState<string | null>(null);
  const [cvLoading, setCvLoading] = useState(false);

  const cvQuestions: InterviewQ[] = cvAnalysis
    ? [
        {
          id: `cv-intro-${cvAnalysis.roleId}`,
          track: cvAnalysis.mappedTrack,
          level: "B2",
          questionEn: "Tell me about yourself, your core skills, and what role you are targeting.",
          questionAr: "عرّفني بنفسك، مهاراتك الأساسية، والوظيفة اللي بتستهدفها.",
          tipAr: `مبني على المهارات المكتشفة من الـ CV بتاعك (${cvAnalysis.roleLabelAr}). عدّل الأمثلة بأرقامك الحقيقية!`,
          sampleEn: cvAnalysis.introEn,
          sampleAr: cvAnalysis.introAr,
          keyPhrases: cvAnalysis.skills.slice(0, 3).length > 0 ? cvAnalysis.skills.slice(0, 3) : ["clear communication", "problem solving"],
        },
        {
          id: `cv-proj-${cvAnalysis.roleId}`,
          track: cvAnalysis.mappedTrack,
          level: "B2",
          questionEn: "Walk me through a key project from your CV and the biggest challenge you solved.",
          questionAr: "احكيلي عن مشروع مهم من الـ CV بتاعك وأكبر تحدي حليته فيه.",
          tipAr: "استخدم طريقة STAR: الموقف ← دورك ← الخطوة العملية ← النتيجة.",
          sampleEn: cvAnalysis.projectEn,
          sampleAr: cvAnalysis.projectAr,
          keyPhrases: ["from planning to delivery", "clear milestones", "under deadlines"],
        },
        ...cvAnalysis.roleQuestions.map(q => ({
          ...q,
          track: cvAnalysis.mappedTrack,
          level: "B2" as const,
        })),
      ]
    : [];

  const pool =
    track === "cv" && cvQuestions.length > 0
      ? cvQuestions
      : track === "all"
      ? QUESTIONS
      : QUESTIONS.filter(q => q.track === track);
  const current = pool[idx] ?? pool[0];

  useEffect(() => {
    if (timerLeft === null || timerLeft <= 0) return;
    const t = window.setTimeout(() => setTimerLeft(v => (v !== null ? v - 1 : null)), 1000);
    return () => window.clearTimeout(t);
  }, [timerLeft]);

  function resetQuestionState() {
    setTimerLeft(null);
    setShowHint(false);
    setShowSample(false);
    setChecks({});
  }

  function changeTrack(next: InterviewTrackId) {
    setTrack(next);
    setIdx(0);
    resetQuestionState();
  }

  function runCvAnalysis(textOverride?: string) {
    const raw = (textOverride ?? cvText).trim();
    const res = analyzeCvLocally(raw);
    if (!res) {
      setCvError("اكتب أو الصق نص الـ CV (على الأقل سطرين فيهم المسمى أو المهارات).");
      return;
    }
    setCvError(null);
    setCvAnalysis(res);
    setTrack("cv");
    setIdx(0);
    resetQuestionState();
    setToastMsg(`🎯 تم تحليل الـ CV محليًا! اتجهّزلك ${res.roleQuestions.length + 2} أسئلة مخصصة لمجال «${res.roleLabelAr}».`);
  }

  async function handleCvFile(file: File | undefined) {
    if (!file) return;
    setCvError(null);
    setCvLoading(true);
    try {
      const txt = await extractCvText(file);
      setCvText(txt);
      runCvAnalysis(txt);
    } catch (err) {
      setCvError(
        err instanceof Error
          ? err.message
          : "معرفتش أقرأ الملف. جرّب ملف PDF نصي أو Word (.docx) أو الصق النص يدويًا."
      );
    } finally {
      setCvLoading(false);
    }
  }

  function clearCv() {
    setCvText("");
    setCvAnalysis(null);
    setCvError(null);
    if (track === "cv") changeTrack("all");
  }

  function askQuestion() {
    speakOnce(current.questionEn, accent, speed);
    setTimerLeft(prepSec);
  }

  function markPracticedAndNext() {
    if (!completed.includes(current.id)) {
      const next = [...completed, current.id];
      setCompleted(next);
      localStorage.setItem("ewb_interview_done", JSON.stringify(next));
      if (next.length === 1 || next.length % 5 === 0) {
        const name = localStorage.getItem("name") || "بطل";
        setToastMsg(`🎉 عاش يا ${name}! اتدربت على ${next.length} سؤال إنترفيو بصوتك — خطوة حقيقية نحو قبولك بإذن الله!`);
      }
    }
    setIdx(i => (i + 1) % pool.length);
    resetQuestionState();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const checkedCount = Object.values(checks).filter(Boolean).length;
  const doneInPool = pool.filter(q => completed.includes(q.id)).length;

  return (
    <main>
      <div className="page-intro">
        <h2>محاكي الإنترفيو الصوتي التفاعلي</h2>
        <p>
          اسمع سؤال المحاور باللهجة البريطانية أو الأمريكية، فكّر مع العداد، <strong>سجّل إجابتك محليًا بصوتك</strong>، وبعدين قارنها بإجابة نموذجية مكتوبة ومسموعة — <strong>مجاني 100% وبدون أي API مدفوع</strong>.
        </p>
        <p className="progress-line">
          التدريب المكتمل: {doneInPool} / {pool.length} سؤال في القسم ده (إجمالي: {completed.length} / {QUESTIONS.length})
        </p>
        <progress value={doneInPool} max={pool.length} />
        <small className="int-honest">
          * التسجيل والتقييم ذاتي ومحلي على جهازك فقط — لا ندّعي وجود تصحيح ذكاء اصطناعي مدفوع، والسر الحقيقي هو إنك تسمع نفسك وتقارنها بالنطق النموذجي يوميًا.
        </small>
      </div>

      {/* Local Privacy-First CV Matcher */}
      <section className="box cv-panel">
        <div className="cv-head">
          <div>
            <h3>🎯 خصّص الإنترفيو من الـ CV بتاعك (اختياري)</h3>
            <p className="cv-sub">
              يدعم <strong>PDF</strong> و<strong>Word (.docx)</strong> — تحليل محلي داخل متصفحك فقط (<strong><span dir="ltr">$0</span> — لا يُرفع لأي سيرفر ولا يُحفظ بعد إغلاق الصفحة</strong>).
            </p>
          </div>
          <button type="button" className="btn-ghost" onClick={() => setCvOpen(v => !v)}>
            {cvOpen ? "إخفاء" : cvAnalysis ? "عرض / تعديل الـ CV" : "ارفع الـ CV بتاعك ←"}
          </button>
        </div>

        {cvOpen && (
          <div className="cv-body">
            <textarea
              className="cv-textarea"
              rows={6}
              dir="auto"
              value={cvText}
              onChange={e => setCvText(e.target.value)}
              placeholder="أو الصق نص السيرة الذاتية هنا مباشرة (يفضّل أن تكون بالإنجليزية حتى يتم التقاط المهارات والأدوات بدقة)..."
              aria-label="نص السيرة الذاتية"
            />
            <small className="int-honest" style={{ marginTop: "0.25rem" }}>
              ارفع ملف <strong>PDF</strong> أو <strong>Word (.docx)</strong> أو <strong>TXT / MD</strong> (الحد الأقصى 15 ميجابايت) — قراءة الملف بتتم بالكامل على جهازك. لو ملفك صورة ممسوحة ضوئيًا، استخدم نسخة نصية ATS.
            </small>
            {cvError && <p className="err" style={{ marginTop: "0.5rem" }}>{cvError}</p>}
            <div className="cv-actions">
              <button type="button" className="primary" disabled={cvLoading} onClick={() => runCvAnalysis()}>
                {cvLoading ? "⏳ جارٍ قراءة الملف..." : "حلّل الـ CV محليًا وخصّص أسئلتي"}
              </button>
              <label className="import-label" aria-disabled={cvLoading}>
                {cvLoading ? "⏳ جارٍ القراءة محليًا..." : "📄 ارفع CV (PDF / Word / TXT)"}
                <input
                  type="file"
                  accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,text/markdown"
                  disabled={cvLoading}
                  style={{ display: "none" }}
                  onChange={e => { void handleCvFile(e.target.files?.[0]); e.target.value = ""; }}
                />
              </label>
              {(cvText || cvAnalysis) && (
                <button type="button" className="btn-ghost" disabled={cvLoading} onClick={clearCv}>
                  امسح الـ CV
                </button>
              )}
            </div>
          </div>
        )}

        {cvAnalysis && (
          <div className="cv-result">
            <div className="cv-result-top">
              <span className="pill">الدور الأقرب: {cvAnalysis.roleLabelAr}</span>
              <span className="pill subtle">{cvAnalysis.yearsLabelAr}</span>
            </div>

            {cvAnalysis.skills.length > 0 && (
              <div className="cv-skills">
                <small>المهارات المكتشفة:</small>
                <div className="subtrack-chips" style={{ marginTop: "0.35rem" }}>
                  {cvAnalysis.skills.map(sk => (
                    <span key={sk} className="pill subtle" dir="ltr">{sk}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="cv-ats">
              <small>فحص سريع لجاهزية الـ ATS:</small>
              <div className="cv-ats-grid">
                {cvAnalysis.atsChecks.map(ch => (
                  <div key={ch.label} className={`cv-ats-item ${ch.ok ? "ok" : "warn"}`}>
                    {ch.ok ? "✅" : "⚠️"} {ch.label}
                  </div>
                ))}
              </div>
            </div>
            <small className="int-honest">
              * الإجابات النموذجية المخصصة تحت تبويب «🎯 مخصّص لـ CV بتاعك» هي قوالب محلية مبنية على مهاراتك المكتشفة — عدّلها بأمثلتك وأرقامك الحقيقية!
            </small>
          </div>
        )}
      </section>

      {/* Track Chips */}
      <nav className="subtrack-chips int-tracks" aria-label="اختر مجال المقابلة">
        {cvAnalysis && (
          <button className={track === "cv" ? "active" : ""} onClick={() => changeTrack("cv")}>
            <span>🎯 مخصّص لـ CV ({cvAnalysis.roleLabelAr})</span>
            <small dir="ltr">{cvQuestions.length}</small>
          </button>
        )}
        {TRACKS.map(([id, label]) => {
          const cnt = id === "all" ? QUESTIONS.length : QUESTIONS.filter(q => q.track === id).length;
          return (
            <button key={id} className={track === id ? "active" : ""} onClick={() => changeTrack(id)}>
              <span>{label}</span>
              <small dir="ltr">{cnt}</small>
            </button>
          );
        })}
      </nav>

      {/* Controls Bar */}
      <div className="box int-controls">
        <div className="int-ctrl-group">
          <span>لهجة المحاور:</span>
          <button
            type="button"
            className={`pill-btn ${accent === "en-GB" ? "uk active" : ""}`}
            onClick={() => setAccent("en-GB")}
          >
            🇬🇧 UK
          </button>
          <button
            type="button"
            className={`pill-btn ${accent === "en-US" ? "us active" : ""}`}
            onClick={() => setAccent("en-US")}
          >
            🇺🇸 US
          </button>
        </div>

        <div className="int-ctrl-group">
          <span>وقت التفكير:</span>
          {[15, 30, 45].map(sec => (
            <button
              key={sec}
              type="button"
              className={`pill-btn ${prepSec === sec ? "active" : ""}`}
              onClick={() => { setPrepSec(sec); setTimerLeft(null); }}
            >
              <span dir="ltr">{sec}s</span>
            </button>
          ))}
        </div>

        <SpeedToggle speed={speed} onChange={setSpeed} />
      </div>

      {/* Active Interview Question Card */}
      <section className="box int-stage" key={current.id}>
        <div className="lesson-topbar">
          <span className="pill">
            سؤال <span dir="ltr">{idx + 1} / {pool.length}</span>
          </span>
          <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
            <span className="pill subtle">{current.level}</span>
            {completed.includes(current.id) && <span className="pill" style={{ background: "var(--ok-bg)", color: "var(--ok-ink)" }}>✅ اتدربت عليه</span>}
          </div>
        </div>

        <div className="int-question-box">
          <small className="int-step-label">1. المحاور بيسألك:</small>
          <h2 dir="ltr" className="int-question">{current.questionEn}</h2>
          <div className="int-actions">
            <button type="button" className="primary int-ask-btn" onClick={askQuestion}>
              ▶ اسمع السؤال ({accent === "en-GB" ? "UK" : "US"}) وابدأ العداد
            </button>
            <button
              type="button"
              className="btn-ghost"
              title="تكرار السؤال مرتين"
              onClick={() => speakTwice(current.questionEn, accent, speed)}
              dir="ltr"
            >
              ×2
            </button>
            <button type="button" className="btn-ghost" onClick={() => setShowHint(v => !v)}>
              {showHint ? "إخفاء الترجمة والنصيحة" : "💡 ترجمة السؤال ونصيحة سريعة"}
            </button>
          </div>
          {showHint && (
            <div className="int-hint">
              <p><strong>الترجمة:</strong> {current.questionAr}</p>
              <p><strong>نصيحة ذهبية:</strong> {current.tipAr}</p>
            </div>
          )}
        </div>

        {/* Countdown Timer */}
        {timerLeft !== null && (
          <div className={`int-timer ${timerLeft === 0 ? "go" : ""}`}>
            <div className="int-timer-row">
              <strong>
                {timerLeft > 0 ? `⏳ فكّر ورتّب أفكارك: ${timerLeft} ثانية` : "🎙 وقتك بدأ! اضغط سجّل إجابتك واتكلم بثقة"}
              </strong>
              {timerLeft > 0 && (
                <button type="button" className="btn-ghost" onClick={() => setTimerLeft(0)}>
                  ابدأ الإجابة دلوقتي
                </button>
              )}
            </div>
            <progress value={prepSec - timerLeft} max={prepSec} />
          </div>
        )}

        {/* Step 2: Record Answer Locally */}
        <div className="lesson-sec">
          <h3>2. سجّل إجابتك بصوتك (محليًا)</h3>
          <VoiceRecorder key={`rec-${current.id}`} label="ابدأ تسجيل إجابتك" />
        </div>

        {/* Step 3: Compare with Model Answer */}
        <div className="lesson-sec">
          <div className="int-compare-head">
            <h3>3. قارن إجابتك بالإجابة النموذجية</h3>
            <button type="button" className="btn-ghost" onClick={() => setShowSample(v => !v)}>
              {showSample ? "إخفاء الإجابة النموذجية" : "اعرض الإجابة النموذجية وقارن"}
            </button>
          </div>

          {showSample && (
            <div className="int-sample">
              <div className="int-sample-audio">
                <div className="accent-row" style={{ marginTop: 0 }}>
                  <button type="button" className="uk" onClick={() => speakOnce(current.sampleEn, "en-GB", speed)}>
                    <b>UK ▶</b><span>اسمع الإجابة النموذجية بالبريطاني</span>
                  </button>
                  <button type="button" className="repeat-btn" title="تكرار UK مرتين" aria-label="تكرار الإجابة UK مرتين" onClick={() => speakTwice(current.sampleEn, "en-GB", speed)} dir="ltr">×2</button>
                </div>
                <div className="accent-row" style={{ marginTop: 0 }}>
                  <button type="button" className="us" onClick={() => speakOnce(current.sampleEn, "en-US", speed)}>
                    <b>US ▶</b><span>اسمع الإجابة النموذجية بالأمريكي</span>
                  </button>
                  <button type="button" className="repeat-btn" title="تكرار US مرتين" aria-label="تكرار الإجابة US مرتين" onClick={() => speakTwice(current.sampleEn, "en-US", speed)} dir="ltr">×2</button>
                </div>
              </div>
              <p dir="ltr" className="int-sample-en">{current.sampleEn}</p>
              <p className="int-sample-ar">{current.sampleAr}</p>

              <div className="int-phrases">
                <small>عبارات قوية تقدر تستخدمها (اضغط لسماع النطق):</small>
                <div className="subtrack-chips" style={{ marginTop: "0.4rem" }}>
                  {current.keyPhrases.map(p => (
                    <button key={p} type="button" onClick={() => speakOnce(p, accent, speed)}>
                      <span dir="ltr">🔊 {p}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="int-checklist">
                <small>قيّم إجابتك بنفسك ({checkedCount}/{SELF_CHECKS.length}):</small>
                {SELF_CHECKS.map((item, i) => (
                  <label key={item} className={checks[i] ? "checked" : ""}>
                    <input
                      type="checkbox"
                      checked={Boolean(checks[i])}
                      onChange={() => setChecks(c => ({ ...c, [i]: !c[i] }))}
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Navigation Footer */}
        <div className="int-nav">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => { setIdx(i => (i - 1 + pool.length) % pool.length); resetQuestionState(); }}
          >
            → السؤال السابق
          </button>
          <button type="button" className="primary" onClick={markPracticedAndNext}>
            {completed.includes(current.id) ? "السؤال التالي ←" : "✅ تم التدريب • السؤال التالي ←"}
          </button>
        </div>
      </section>

      {toastMsg && <Toast onClose={() => setToastMsg(null)}><p>{toastMsg}</p></Toast>}
    </main>
  );
}
