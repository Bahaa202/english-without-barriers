import { useState } from "react";

export default function Coach({ saved, total }: { saved: string[]; total: number }) {
  const [name, setName] = useState(() => localStorage.getItem("name") ?? "");
  const [draft, setDraft] = useState("");
  const n = saved.length;

  if (!name)
    return (
      <form className="coach" onSubmit={e => {
        e.preventDefault();
        const v = draft.trim();
        if (v) { localStorage.setItem("name", v); setName(v); }
      }}>
        <p>أهلاً بيك 👋 أنا هتابع معاك. اسمك إيه؟</p>
        <input value={draft} onChange={e => setDraft(e.target.value)} aria-label="اسمك" />{" "}
        <input type="submit" value="ابدأ" />
      </form>
    );

  const next = (Math.floor(n / 10) + 1) * 10;
  return (
    <div className="coach">
      {n === 0
        ? <p>يلا يا {name}، احفظ أول كلمة النهارده 💪</p>
        : <>
            <p>نورت يا {name} 👋 آخر كلمة حفظتها: <bdi>{saved[n - 1]}</bdi></p>
            <p>معاك {n} من {total}، فاضلك {next - n} وتوصل لـ {next}. كمّل!</p>
          </>}
    </div>
  );
}