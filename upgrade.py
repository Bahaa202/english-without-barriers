#!/usr/bin/env python3
"""Run from the project folder: python3 upgrade.py"""
import csv, glob, gzip, os, re, shutil, struct, subprocess, sys, tarfile, urllib.request

TOTAL = 6000
DICT_URL = "https://download.freedict.org/dictionaries/eng-ara/0.6.3/freedict-eng-ara-0.6.3.stardict.tar.xz"
FREQ_URL = "https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/en/en_50k.txt"
BAD = re.compile(r"fuck|shit|bitch|bastard|whore|slut|dick|cock|pussy|cunt|porn|sex|rape|nigg|fag|piss|penis|vagina|boob|tits|horny|naked|nude|orgasm|masturb|suicid|cocaine|heroin")
BAD_EXACT = {"ass", "asses", "damn", "hell", "crap", "tit", "cum", "anal", "butt", "kill", "weed", "drug"}

if not os.path.exists("src/main.tsx") or not os.path.exists("build.py"):
    sys.exit("Run this inside ~/english-without-barriers")

shutil.copytree("src", "src.backup", dirs_exist_ok=True)

def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()

def write(p, s):
    with open(p, "w", encoding="utf-8") as f:
        f.write(s)

# ---------- 1. words ----------
def download(url, path):
    if not os.path.exists(path):
        print("Downloading", url)
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req) as r, open(path + ".part", "wb") as f:
            shutil.copyfileobj(r, f)
        os.replace(path + ".part", path)

download(DICT_URL, "dict.tar.xz")
download(FREQ_URL, "freq.txt")

files = {}
with tarfile.open("dict.tar.xz") as t:
    for m in t.getmembers():
        for ext in (".idx", ".idx.gz", ".dict", ".dict.dz"):
            if m.name.endswith(ext):
                data = t.extractfile(m).read()
                if ext.endswith(("gz", "dz")):
                    data = gzip.decompress(data)
                files[ext.split(".")[1]] = data

idx, body, meanings, i = files["idx"], files["dict"], {}, 0
while i < len(idx):
    j = idx.index(b"\0", i)
    off, size = struct.unpack(">II", idx[j + 1:j + 9])
    text = body[off:off + size].decode("utf-8", "ignore")
    ar = [a.strip() for a in re.findall(r"[\u0621-\u0652][\u0621-\u0652 ]*", text)]
    if ar:
        meanings[idx[i:j].decode("utf-8", "ignore").lower()] = "، ".join(list(dict.fromkeys(ar))[:2])
    i = j + 9

done = set()
for p in glob.glob("content/[0-8]*.csv"):
    with open(p, encoding="utf-8-sig") as f:
        done |= {r["word"].lower() for r in csv.DictReader(f)}

rows = []
for line in read("freq.txt").splitlines():
    if len(done) + len(rows) >= TOTAL:
        break
    w = line.split(" ")[0]
    if (re.fullmatch("[a-z]{3,}", w) and w in meanings and w not in done
            and w not in BAD_EXACT and not BAD.search(w)):
        rows.append([w, meanings[w], "", "general"])

os.makedirs("content", exist_ok=True)
with open("content/90-auto.csv", "w", encoding="utf-8", newline="") as f:
    csv.writer(f).writerows([["word", "meaning", "pos", "field"], *rows])
print("Added from dictionary:", len(rows))

# ---------- 2. sentences ----------
SENTENCES = """Self introduction|My name is Ahmed and I live in Cairo.|اسمي أحمد وساكن في القاهرة.
Self introduction|I graduated from the faculty of commerce.|اتخرجت من كلية التجارة.
Self introduction|I am a fast learner.|أنا بتعلم بسرعة.
Self introduction|I enjoy working with people.|بحب الشغل مع الناس.
Self introduction|I am looking for a new challenge.|بدور على تحدي جديد.
HR interview|My greatest strength is problem solving.|أقوى نقطة عندي هي حل المشاكل.
HR interview|I am working on my public speaking.|بشتغل على مهارة الكلام قدام الناس.
HR interview|I work well under pressure.|بشتغل كويس تحت الضغط.
HR interview|I would like to grow with your company.|حابب أكبر مع شركتكم.
HR interview|I can start next month.|أقدر أبدأ الشهر الجاي.
Customer service|How may I help you today?|أقدر أساعدك إزاي النهارده؟
Customer service|I am sorry for the inconvenience.|آسف على الإزعاج.
Customer service|May I have your order number?|ممكن رقم الطلب؟
Customer service|Please bear with me for a moment.|استحملني لحظة من فضلك.
Customer service|I understand how frustrating this is.|فاهم قد إيه الموضوع مزعج.
Customer service|Your refund has been processed.|تم تنفيذ استرداد فلوسك.
Customer service|Is there anything else I can help with?|في حاجة تانية أقدر أساعد فيها؟
Sales|What are you looking for exactly?|بتدور على إيه بالظبط؟
Sales|This plan fits your budget.|الخطة دي مناسبة لميزانيتك.
Sales|We can offer you a discount.|نقدر نقدملك خصم.
Sales|When would you like to get started?|تحب تبدأ إمتى؟
Sales|I will send you a quote today.|هبعتلك عرض السعر النهارده.
Marketing|Our campaign reached more people this month.|حملتنا وصلت لناس أكتر الشهر ده.
Marketing|We need to define our target audience.|محتاجين نحدد الجمهور المستهدف.
Marketing|Engagement went up after the launch.|التفاعل زاد بعد الإطلاق.
IT interview|I troubleshoot network and server issues.|بشخص وبحل مشاكل الشبكة والسيرفرات.
IT interview|First, I would check the logs.|الأول هراجع السجلات.
IT interview|We automated the deployment process.|عملنا أتمتة لعملية النشر.
IT interview|I have experience with Linux servers.|عندي خبرة في سيرفرات لينكس.
IT interview|I escalated the incident to the senior team.|صعدت المشكلة للفريق الأكبر.
Workplace|Could you send me the report?|ممكن تبعتلي التقرير؟
Workplace|I will get back to you by noon.|هرد عليك قبل الضهر.
Workplace|Can we schedule a quick meeting?|ممكن نحدد اجتماع سريع؟
Workplace|I am running a few minutes late.|هتأخر كام دقيقة.
Workplace|Just to make sure I understood correctly.|بس عشان أتأكد إني فهمت صح.
Negotiation|Could we find a middle ground?|ممكن نلاقي حل وسط؟
Negotiation|Is there any room for flexibility?|في مجال لأي مرونة؟
Negotiation|That sounds fair to me.|ده شايفه عادل."""

content = read("src/content.ts")
if "// more-sentences" not in content:
    new = "".join(
        f'  {{ en: "{en}", ar: "{ar}", when: "{when}" }},\n'
        for when, en, ar in (l.split("|") for l in SENTENCES.splitlines()))
    content = content.replace("export const sentences = [\n",
                              "export const sentences = [\n  // more-sentences\n" + new, 1)
    write("src/content.ts", content)

# ---------- 3. grammar ----------
GRAMMAR = r'''import { useState } from "react";

const lessons = [
  { title: "Present Simple",
    text: ["بنستخدمه للعادات والحقائق والشغل الثابت. مثال: I work in sales.",
      "مع he / she / it الفعل بياخد s: She works.", "النفي: don't / doesn't + المصدر.",
      "السؤال: Do / Does + الفاعل + المصدر.", "الصح: He doesn't work، مش He doesn't works."],
    quiz: "He ___ in IT.|works|work|working;They ___ in Cairo.|live|lives|living;She ___ like coffee.|doesn't|don't|isn't;___ you speak English?|Do|Does|Are;___ he work here?|Does|Do|Is;We ___ a meeting every Monday.|have|has|having;The server ___ at night.|restarts|restart|restarting;I ___ know.|don't|doesn't|am not;My manager ___ emails daily.|sends|send|sending;He doesn't ___ here.|work|works|working" },
  { title: "Past Simple",
    text: ["لحدث خلص في وقت معروف: yesterday, last week.", "الأفعال العادية بتاخد ed: fix → fixed.",
      "الشاذة بتتحفظ: go → went, send → sent.", "النفي والسؤال بـ did والفعل يرجع للمصدر.",
      "الصح: I didn't go، مش I didn't went."],
    quiz: "I ___ the bug yesterday.|fixed|fix|fixing;She ___ the email last night.|sent|send|sends;We ___ to Alex last year.|went|go|gone;Did you ___ him?|call|called|calls;He didn't ___.|come|came|comes;They ___ the app last week.|launched|launch|launching;I ___ busy yesterday.|was|were|am;You ___ late yesterday.|were|was|be;___ she finish?|Did|Does|Was;The client ___ a refund yesterday.|requested|request|requesting" },
  { title: "Present Perfect",
    text: ["have / has + التصريف التالت.", "لخبرة أو حاجة أثرها موجود دلوقتي: I have finished the task.",
      "مع for للمدة، و since لنقطة البداية.", "مع he / she / it بنستخدم has.",
      "لو ذكرت وقت خلص زي yesterday استخدم الماضي البسيط."],
    quiz: "I have ___ the report.|finished|finish|finishing;She ___ worked here since 2024.|has|have|is;We have ___ the email.|sent|send|sending;I have lived here ___ three years.|for|since|from;He has worked here ___ May.|since|for|during;___ you ever used Linux?|Have|Has|Did;They ___ not replied yet.|have|has|are;She has ___ to Dubai twice.|been|be|being;I ___ him yesterday.|saw|have seen|seen;The team has ___ the issue.|fixed|fix|fixes" },
];

export default function Grammar() {
  const [passed, setPassed] = useState(() => Number(localStorage.getItem("grammar") ?? 0));
  const [open, setOpen] = useState<number | null>(null);
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [score, setScore] = useState<number | null>(null);

  if (open === null)
    return (
      <main>
        {lessons.map((l, i) => (
          <div className="box" key={l.title}>
            <button disabled={i > passed}
              onClick={() => { setOpen(i); setPicks({}); setScore(null); }}>
              {i > passed ? "🔒" : i < passed ? "✅" : "▶"} <bdi>{l.title}</bdi>
            </button>
          </div>
        ))}
      </main>
    );

  const lesson = lessons[open];
  const qs = lesson.quiz.split(";").map((s, n) => {
    const [q, right, ...wrong] = s.split("|");
    const options = [right, ...wrong];
    const k = n % options.length;
    return { q, right, options: [...options.slice(k), ...options.slice(0, k)] };
  });

  return (
    <main>
      <div className="box">
        <button onClick={() => setOpen(null)}>رجوع للدروس</button>
        <h2 dir="ltr">{lesson.title}</h2>
        {lesson.text.map(t => <p key={t} dir="rtl">{t}</p>)}
      </div>
      <form className="box" onSubmit={e => {
        e.preventDefault();
        const s = qs.filter((x, n) => picks[n] === x.right).length;
        setScore(s);
        if (s >= 7 && open >= passed) {
          localStorage.setItem("grammar", String(open + 1));
          setPassed(open + 1);
        }
      }}>
        {qs.map((x, n) => (
          <fieldset key={x.q} dir="ltr">
            <legend>{x.q}</legend>
            {x.options.map(o => (
              <label key={o}>
                <input type="radio" name={`q${n}`} required checked={picks[n] === o}
                  onChange={() => { setPicks({ ...picks, [n]: o }); setScore(null); }} /> {o}{" "}
              </label>
            ))}
            {score !== null && (picks[n] === x.right ? " ✅" : " ❌")}
          </fieldset>
        ))}
        <button type="submit">صحّح</button>
        {score !== null &&
          <p>{score} من 10. {score >= 7 ? "🎉 نجحت! الدرس اللي بعده اتفتح." : "محتاج 7، راجع وجرّب تاني."}</p>}
      </form>
    </main>
  );
}
'''
write("src/Grammar.tsx", GRAMMAR)

# ---------- 4. wire up ----------
main = read("src/main.tsx")
if "<Grammar />" not in main:
    main = re.sub(r'\{tab === "grammar".*?(?=\{tab === "quiz")',
                  '{tab === "grammar" && <Grammar />}\n\n      ', main, flags=re.S)
    main = main.replace("import { sentences, grammar }", "import { sentences }")
if 'import Grammar from' not in main:
    main = 'import Grammar from "./Grammar";\n' + main
if 'className="credits"' not in main:
    main = main.replace(
        '{tab === "words" && <App />}',
        '{tab === "words" && <App />}\n      {tab === "words" && <p className="credits">Sources: '
        'FreeDict eng-ara (GPL), FrequencyWords (CC BY-SA 4.0), ipa-dict. '
        'Automatic meanings are not reviewed yet.</p>}', 1)
write("src/main.tsx", main)

app = read("src/App.tsx")
general = len(rows) + 0
for p in glob.glob("content/[0-8]*.csv"):
    with open(p, encoding="utf-8-sig") as f:
        general += sum(r["field"] == "general" for r in csv.DictReader(f))
app = re.sub(r'general: \["عام", \d+\]', f'general: ["عام", {max(general, 1000)}]', app)
write("src/App.tsx", app)

vite = read("vite.config.ts")
if "maximumFileSizeToCacheInBytes" not in vite:
    vite = vite.replace("workbox: {", "workbox: { maximumFileSizeToCacheInBytes: 8000000,", 1)
    write("vite.config.ts", vite)

# ---------- 5. build ----------
subprocess.run([sys.executable, "build.py"], check=True, stdout=subprocess.DEVNULL)
os.makedirs("public/data", exist_ok=True)
shutil.copy("words.json", "public/data/words.json")
subprocess.run(["npm", "run", "build"], check=True)
print("\nDONE. Now run: npm run dev -- --host")