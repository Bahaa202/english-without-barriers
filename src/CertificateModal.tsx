import { useState } from "react";

type CertThemeId = "emerald" | "navy" | "obsidian";
type CertFormat = "landscape" | "square";

type ThemePalette = {
  id: CertThemeId;
  label: string;
  swatch: string;
  outerStart: string;
  outerEnd: string;
  innerBg: string;
  innerBorder: string;
  gold: string;
  goldSoft: string;
  titleColor: string;
  ink: string;
  muted: string;
  chipBg: string;
  chipBorder: string;
  badgeBg: string;
  badgeInk: string;
  badgeBorder: string;
  sealBg: string;
  sealInk: string;
  dark: boolean;
};

const THEMES: ThemePalette[] = [
  {
    id: "emerald",
    label: "زمردي ملكي",
    swatch: "linear-gradient(135deg, #064e46 50%, #d4af37 50%)",
    outerStart: "#05332f",
    outerEnd: "#0e645b",
    innerBg: "#fffdf8",
    innerBorder: "#d4af37",
    gold: "#c89d2c",
    goldSoft: "rgba(212, 175, 55, 0.22)",
    titleColor: "#0f766e",
    ink: "#10221f",
    muted: "#536864",
    chipBg: "#f2f8f6",
    chipBorder: "#cde2dc",
    badgeBg: "#e6f7f1",
    badgeInk: "#065f46",
    badgeBorder: "#9ee2ca",
    sealBg: "#0f766e",
    sealInk: "#fff6d6",
    dark: false,
  },
  {
    id: "navy",
    label: "كحلي لينكد إن",
    swatch: "linear-gradient(135deg, #0c2345 50%, #e0b94b 50%)",
    outerStart: "#08172e",
    outerEnd: "#173766",
    innerBg: "#fbfcff",
    innerBorder: "#d7b044",
    gold: "#c99b2e",
    goldSoft: "rgba(215, 176, 68, 0.2)",
    titleColor: "#143566",
    ink: "#0f1c30",
    muted: "#4f6078",
    chipBg: "#f1f5fc",
    chipBorder: "#d2def0",
    badgeBg: "#eaf1fc",
    badgeInk: "#173b73",
    badgeBorder: "#bdd1f0",
    sealBg: "#143566",
    sealInk: "#fff3cc",
    dark: false,
  },
  {
    id: "obsidian",
    label: "أسود وذهبي",
    swatch: "linear-gradient(135deg, #11151c 50%, #f0c954 50%)",
    outerStart: "#090b0f",
    outerEnd: "#1f252e",
    innerBg: "#13171e",
    innerBorder: "#e8be4a",
    gold: "#f0c954",
    goldSoft: "rgba(240, 201, 84, 0.16)",
    titleColor: "#f2cd5c",
    ink: "#f8fafc",
    muted: "#a9b4c4",
    chipBg: "#1b212b",
    chipBorder: "#323b4a",
    badgeBg: "rgba(240, 201, 84, 0.14)",
    badgeInk: "#f7dc84",
    badgeBorder: "rgba(240, 201, 84, 0.42)",
    sealBg: "#e8be4a",
    sealInk: "#13171e",
    dark: true,
  },
];

const SITE_URL = "https://bahaa202.github.io/english-without-barriers/";
const SHORT_URL = "bahaa202.github.io/english-without-barriers";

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
  streak: number;
  onClose: () => void;
};

function getTier(grammarPassed: number, grammarTotal: number, bestScore: number, savedCount: number) {
  if (grammarPassed >= grammarTotal && bestScore >= 85) {
    return { badge: "🌟 شهادة الإتقان الشامل", titleEn: "Mastery Achievement Certificate" };
  }
  if (grammarPassed >= 18) {
    return { badge: "💎 إنجاز متقدم (C1–C2)", titleEn: "Advanced English Progress Certificate" };
  }
  if (grammarPassed >= 9) {
    return { badge: "🥇 إنجاز متوسط (B1–B2)", titleEn: "Intermediate English Progress Certificate" };
  }
  if (grammarPassed >= 1 || savedCount >= 5) {
    return { badge: "🥉 بداية متميزة", titleEn: "Learning Milestone Certificate" };
  }
  return { badge: "🚀 انطلاقة جديدة", titleEn: "Self-Paced Learning Starter Certificate" };
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawCornerAccent(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
  color: string,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx + dx * 34, cy);
  ctx.lineTo(cx, cy);
  ctx.lineTo(cx, cy + dy * 34);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx + dx * 10, cy + dy * 10, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  bg: string,
  ring: string,
  ink: string,
) {
  ctx.save();
  // Ribbons
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.42, cy + r * 0.4);
  ctx.lineTo(cx - r * 0.68, cy + r * 1.48);
  ctx.lineTo(cx - r * 0.3, cy + r * 1.28);
  ctx.lineTo(cx - r * 0.08, cy + r * 1.52);
  ctx.lineTo(cx, cy + r * 0.65);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + r * 0.42, cy + r * 0.4);
  ctx.lineTo(cx + r * 0.68, cy + r * 1.48);
  ctx.lineTo(cx + r * 0.3, cy + r * 1.28);
  ctx.lineTo(cx + r * 0.08, cy + r * 1.52);
  ctx.lineTo(cx, cy + r * 0.65);
  ctx.closePath();
  ctx.fill();

  // Starburst outer circle
  const spikes = 20;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.88;
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    const px = cx + Math.cos(angle) * rad;
    const py = cy + Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = ring;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
  ctx.strokeStyle = ring;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = ink;
  ctx.font = `800 ${Math.round(r * 0.36)}px "IBM Plex Sans Arabic", "Segoe UI", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "ltr";
  ctx.fillText("ITQAN", cx, cy - r * 0.08);
  ctx.font = `600 ${Math.round(r * 0.22)}px "IBM Plex Sans Arabic", "Segoe UI", sans-serif`;
  ctx.fillText("★ ★ ★", cx, cy + r * 0.24);
  ctx.restore();
}

function loadLogoImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function renderCertificateBlob(params: {
  displayName: string;
  tier: { badge: string; titleEn: string };
  theme: ThemePalette;
  format: CertFormat;
  cefrLevel: string;
  cefrLabel: string;
  stats: { value: string; label: string; ltr?: boolean }[];
  issueDate: string;
  refId: string;
}): Promise<Blob> {
  const { displayName, tier, theme, format, cefrLevel, cefrLabel, stats, issueDate, refId } = params;
  if ("fonts" in document && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fall back to system font gracefully
    }
  }

  const isSq = format === "square";
  const W = isSq ? 1080 : 1280;
  const H = isSq ? 1080 : 820;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");

  const font = `"IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif`;

  // Rich outer gradient background
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, theme.outerStart);
  bgGrad.addColorStop(1, theme.outerEnd);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative radial sheen
  const sheen = ctx.createRadialGradient(W * 0.5, H * 0.12, 30, W * 0.5, H * 0.5, W * 0.65);
  sheen.addColorStop(0, theme.goldSoft);
  sheen.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);

  // Outer fine gold frame
  ctx.strokeStyle = theme.gold;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Main certificate panel
  const padX = isSq ? 54 : 62;
  const padY = isSq ? 54 : 52;
  const pW = W - padX * 2;
  const pH = H - padY * 2;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.32)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  roundRectPath(ctx, padX, padY, pW, pH, 24);
  ctx.fillStyle = theme.innerBg;
  ctx.fill();
  ctx.restore();

  roundRectPath(ctx, padX, padY, pW, pH, 24);
  ctx.strokeStyle = theme.innerBorder;
  ctx.lineWidth = 4;
  ctx.stroke();

  roundRectPath(ctx, padX + 14, padY + 14, pW - 28, pH - 28, 16);
  ctx.strokeStyle = theme.goldSoft;
  ctx.lineWidth = 2;
  ctx.stroke();

  drawCornerAccent(ctx, padX + 26, padY + 26, 1, 1, theme.gold);
  drawCornerAccent(ctx, padX + pW - 26, padY + 26, -1, 1, theme.gold);
  drawCornerAccent(ctx, padX + 26, padY + pH - 26, 1, -1, theme.gold);
  drawCornerAccent(ctx, padX + pW - 26, padY + pH - 26, -1, -1, theme.gold);

  // Logo + Brand Header
  const logo = await loadLogoImage(`${import.meta.env.BASE_URL}icon-192.png`);
  const topY = isSq ? 128 : 104;
  if (logo) {
    ctx.save();
    roundRectPath(ctx, W / 2 - 36, topY - 36, 72, 72, 18);
    ctx.clip();
    ctx.drawImage(logo, W / 2 - 36, topY - 36, 72, 72);
    ctx.restore();
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "rtl";
  ctx.fillStyle = theme.titleColor;
  ctx.font = `800 ${isSq ? 34 : 30}px ${font}`;
  ctx.fillText("إتقان أكاديمي", W / 2, topY + (isSq ? 66 : 56));

  ctx.direction = "ltr";
  ctx.fillStyle = theme.muted;
  ctx.font = `600 17px ${font}`;
  ctx.fillText("English Without Barriers  •  Learn. Speak. Work. Succeed.", W / 2, topY + (isSq ? 100 : 84));

  // Tier Badge Pill
  const badgeY = topY + (isSq ? 156 : 128);
  ctx.font = `800 21px ${font}`;
  ctx.direction = "rtl";
  const badgeW = Math.min(pW - 120, Math.max(300, ctx.measureText(tier.badge).width + 64));
  roundRectPath(ctx, W / 2 - badgeW / 2, badgeY - 24, badgeW, 48, 24);
  ctx.fillStyle = theme.badgeBg;
  ctx.fill();
  ctx.strokeStyle = theme.badgeBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = theme.badgeInk;
  ctx.fillText(tier.badge, W / 2, badgeY + 1);

  ctx.direction = "ltr";
  ctx.fillStyle = theme.muted;
  ctx.font = `600 16px ${font}`;
  ctx.fillText(tier.titleEn.toUpperCase(), W / 2, badgeY + 46);

  // Presents line & BIG Learner Name
  const nameY = badgeY + (isSq ? 148 : 126);
  ctx.direction = "rtl";
  ctx.fillStyle = theme.muted;
  ctx.font = `500 20px ${font}`;
  ctx.fillText("تُقدّم بكل فخر هذه الشهادة التحفيزية إلى المتعلّم/ـة", W / 2, nameY - 54);

  // Auto-shrink long names so they never clip
  const maxNameW = pW - 180;
  let nameSize = isSq ? 60 : 56;
  ctx.font = `800 ${nameSize}px ${font}`;
  while (ctx.measureText(displayName).width > maxNameW && nameSize > 28) {
    nameSize -= 2;
    ctx.font = `800 ${nameSize}px ${font}`;
  }
  ctx.fillStyle = theme.ink;
  ctx.fillText(displayName, W / 2, nameY + 4);

  // Gold underline beneath name
  const lineW = Math.min(maxNameW, Math.max(320, ctx.measureText(displayName).width + 90));
  ctx.strokeStyle = theme.gold;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - lineW / 2, nameY + 44);
  ctx.lineTo(W / 2 + lineW / 2, nameY + 44);
  ctx.stroke();

  // Description + CEFR
  ctx.fillStyle = theme.ink;
  ctx.font = `500 21px ${font}`;
  ctx.fillText(
    `لإنجازه خطوات تعلّم ذاتي حقيقية بمستوى تقديري  ${cefrLevel}  (${cefrLabel})`,
    W / 2,
    nameY + 86,
  );

  // Stats Grid
  const gridY = nameY + (isSq ? 130 : 128);
  const gap = 14;
  const cols = isSq ? 3 : stats.length;
  const gridW = pW - (isSq ? 120 : 140);
  const tileW = (gridW - gap * (cols - 1)) / cols;
  const tileH = isSq ? 102 : 88;
  const startX = W / 2 - gridW / 2;

  stats.forEach((s, i) => {
    const col = isSq ? i % 3 : i;
    const row = isSq ? Math.floor(i / 3) : 0;
    const rowCount = isSq && row === 1 ? stats.length - 3 : cols;
    const rowW = rowCount * tileW + (rowCount - 1) * gap;
    const rowStartX = isSq ? W / 2 - rowW / 2 : startX;
    const tx = rowStartX + col * (tileW + gap);
    const ty = gridY + row * (tileH + gap);

    roundRectPath(ctx, tx, ty, tileW, tileH, 14);
    ctx.fillStyle = theme.chipBg;
    ctx.fill();
    ctx.strokeStyle = theme.chipBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.direction = s.ltr ? "ltr" : "rtl";
    ctx.fillStyle = theme.titleColor;
    ctx.font = `800 ${isSq ? 27 : 24}px ${font}`;
    ctx.fillText(s.value, tx + tileW / 2, ty + tileH * 0.4);

    ctx.direction = "rtl";
    ctx.fillStyle = theme.muted;
    ctx.font = `600 15px ${font}`;
    ctx.fillText(s.label, tx + tileW / 2, ty + tileH * 0.74);
  });

  // Celebratory Geometric Seal (well-spaced above the dashed divider)
  const sealY = isSq ? 842 : 622;
  drawSeal(ctx, W / 2, sealY, isSq ? 34 : 30, theme.sealBg, theme.gold, theme.sealInk);

  // Meta row (date + ref + site link)
  const metaY = isSq ? 948 : 706;
  ctx.strokeStyle = theme.chipBorder;
  ctx.setLineDash([7, 6]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padX + 52, metaY - 26);
  ctx.lineTo(padX + pW - 52, metaY - 26);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.font = `600 16px ${font}`;
  ctx.fillStyle = theme.muted;
  ctx.textAlign = "right";
  ctx.direction = "rtl";
  ctx.fillText(`تاريخ الإصدار: ${issueDate}`, padX + pW - 56, metaY);

  ctx.textAlign = "left";
  ctx.direction = "ltr";
  ctx.fillText(`REF: ${refId}`, padX + 56, metaY);

  if (!isSq) {
    ctx.textAlign = "center";
    ctx.direction = "ltr";
    ctx.fillStyle = theme.titleColor;
    ctx.font = `700 16px ${font}`;
    ctx.fillText(SHORT_URL, W / 2, metaY);
  }

  // Tasteful honest footer note
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  ctx.fillStyle = theme.muted;
  ctx.font = `500 14px ${font}`;
  ctx.fillText(
    isSq
      ? `مبادرة مجانية لوجه الله • ${SHORT_URL} • شهادة تحفيز ذاتي غير معتمدة رسميًا`
      : "شهادة تقدير وتحفيز ذاتي صادرة محليًا من مبادرة إتقان أكاديمي المجانية — غير معتمدة أكاديميًا أو حكوميًا",
    W / 2,
    isSq ? 990 : 740,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error("Could not export PNG"));
    }, "image/png");
  });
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
    streak,
    onClose,
  } = props;

  const [displayName, setDisplayName] = useState(name);
  const [themeId, setThemeId] = useState<CertThemeId>("emerald");
  const [format, setFormat] = useState<CertFormat>("landscape");
  const [status, setStatus] = useState<string>("");
  const [busy, setBusy] = useState(false);

  const cleanName = displayName.trim() || name || "متعلّم إتقان أكاديمي";
  const theme = THEMES.find(t => t.id === themeId) ?? THEMES[0];
  const tier = getTier(grammarPassed, grammarTotal, bestScore, savedCount);
  const issueDate = new Date().toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" });
  const refId = `ITQ-${new Date().getFullYear()}-${String(grammarPassed).padStart(2, "0")}${String(savedCount).padStart(3, "0")}-${String(bestScore).padStart(2, "0")}`;

  const stats: { value: string; label: string; ltr?: boolean }[] = [
    { value: `${grammarPassed} من ${grammarTotal}`, label: "دروس قواعد" },
    { value: String(savedCount), label: "كلمة محفوظة", ltr: true },
    { value: `${pronDone} من ${pronTotal}`, label: "دروس نطق" },
    { value: `${interviewDone} من ${interviewTotal}`, label: "أسئلة إنترفيو" },
    testsCount > 0
      ? { value: `${bestScore}%`, label: "أعلى اختبار", ltr: true }
      : { value: `${streak} يوم`, label: "سلسلة التعلّم" },
  ];

  const shareText = [
    `الحمد لله! مستمر في تطوير الإنجليزي العملي والنطق (UK/US) على منصة «إتقان أكاديمي» المجانية بالكامل 🎯`,
    ``,
    `${tier.badge}`,
    `• المستوى التقديري: ${cefrLevel} (${cefrLabel})`,
    `• دروس القواعد: ${grammarPassed} من ${grammarTotal}`,
    `• كلمات محفوظة: ${savedCount}`,
    testsCount > 0 ? `• أعلى نتيجة اختبار: ${bestScore}%` : `• سلسلة التعلّم: ${streak} يوم متواصل 🔥`,
    ``,
    `المنصة مجانية 100% (صدقة جارية لوجه الله) وبتشتغل على الموبايل وأوفلاين — جرّبها وشاركني تحدّي الـ English:`,
    SITE_URL,
    ``,
    `#إتقان_أكاديمي #EnglishWithoutBarriers #تعلم_الانجليزي #تطوير_الذات`,
  ].join("\n");

  const flash = (msg: string) => {
    setStatus(msg);
    window.setTimeout(() => setStatus(prev => (prev === msg ? "" : prev)), 3200);
  };

  async function buildBlob() {
    return renderCertificateBlob({
      displayName: cleanName,
      tier,
      theme,
      format,
      cefrLevel,
      cefrLabel,
      stats,
      issueDate,
      refId,
    });
  }

  async function handleDownloadPng() {
    try {
      setBusy(true);
      const blob = await buildBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `itqan-certificate-${format}-${refId}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      flash("✅ تم تحميل الصورة بجودة عالية! جاهزة تنشرها على لينكد إن وفيسبوك 🎉");
    } catch {
      flash("⚠️ تعذّر إنشاء الصورة في هذا المتصفح — جرّب زر الطباعة/PDF.");
    } finally {
      setBusy(false);
    }
  }

  async function handleNativeShare() {
    try {
      setBusy(true);
      const blob = await buildBlob();
      const file = new File([blob], `itqan-certificate-${refId}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: `شهادتي من إتقان أكاديمي — ${tier.badge}`,
          text: shareText,
          files: [file],
        });
        flash("🚀 تمت المشاركة بنجاح! شجّع صحابك يبدأوا!");
      } else {
        await handleDownloadPng();
      }
    } catch {
      // User dismissed native share sheet silently
    } finally {
      setBusy(false);
    }
  }

  async function handleCopyCaption() {
    try {
      await navigator.clipboard.writeText(shareText);
      flash("📋 اتنسخ نص البوست مع الهاشتاجات واللينك! الصقه على لينكد إن أو فيسبوك.");
    } catch {
      flash("⚠️ تعذّر النسخ التلقائي — حدّد النص يدويًا من المعاينة.");
    }
  }

  const canFileShare = typeof navigator !== "undefined" && typeof navigator.canShare === "function";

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
          <div>
            <h2 id="cert-title">🏆 شهادتك التحفيزية للمشاركة</h2>
            <small className="cert-sub">عدّل اسمك، اختار التصميم، ونزّلها صورة جاهزة للبوست والتريند!</small>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="إغلاق">✕</button>
        </div>

        <div className="cert-controls no-print">
          <label className="cert-name-field">
            <span>الاسم على الشهادة:</span>
            <input
              type="text"
              value={displayName}
              maxLength={48}
              placeholder="اكتب اسمك الكامل بالعربي أو الإنجليزي"
              onChange={e => setDisplayName(e.target.value)}
            />
          </label>
          <div className="cert-picks">
            <div className="cert-pick-group" role="group" aria-label="تصميم الشهادة">
              {THEMES.map(t => (
                <button
                  key={t.id}
                  type="button"
                  className={`cert-theme-btn ${themeId === t.id ? "active" : ""}`}
                  onClick={() => setThemeId(t.id)}
                >
                  <span className="cert-swatch" style={{ background: t.swatch }} aria-hidden="true" />
                  {t.label}
                </button>
              ))}
            </div>
            <div className="cert-pick-group" role="group" aria-label="مقاس الصورة">
              <button
                type="button"
                className={`pill-btn ${format === "landscape" ? "active" : ""}`}
                onClick={() => setFormat("landscape")}
              >
                أفقي (لينكد إن/فيسبوك)
              </button>
              <button
                type="button"
                className={`pill-btn ${format === "square" ? "active" : ""}`}
                onClick={() => setFormat("square")}
              >
                مربع (ستوري/إنستجرام)
              </button>
            </div>
          </div>
        </div>

        <article
          className={`cert-paper cert-theme-${themeId}`}
          style={{
            background: `linear-gradient(135deg, ${theme.outerStart}, ${theme.outerEnd})`,
            borderColor: theme.gold,
          }}
        >
          <div
            className="cert-inner"
            style={{
              background: theme.innerBg,
              borderColor: theme.innerBorder,
              color: theme.ink,
            }}
          >
            <div className="cert-brand">
              <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" width={46} height={46} />
              <div>
                <strong style={{ color: theme.titleColor }}>إتقان أكاديمي</strong>
                <span dir="ltr" style={{ color: theme.muted }}>English Without Barriers</span>
              </div>
            </div>

            <div
              className="cert-badge"
              style={{
                background: theme.badgeBg,
                color: theme.badgeInk,
                borderColor: theme.badgeBorder,
              }}
            >
              {tier.badge}
            </div>
            <p className="cert-en-title" dir="ltr" style={{ color: theme.muted }}>{tier.titleEn}</p>

            <p className="cert-presents" style={{ color: theme.muted }}>
              تُقدّم بكل فخر هذه الشهادة التحفيزية إلى المتعلّم/ـة
            </p>
            <h3
              className="cert-name"
              style={{ color: theme.ink, borderBottomColor: theme.gold }}
            >
              {cleanName}
            </h3>
            <p className="cert-desc" style={{ color: theme.ink }}>
              لإنجازه خطوات تعلّم ذاتي حقيقية بمستوى تقديري{" "}
              <strong>
                <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>{cefrLevel}</span> ({cefrLabel})
              </strong>
            </p>

            <div className="cert-stats">
              {stats.map(s => (
                <div
                  key={s.label}
                  style={{ background: theme.chipBg, borderColor: theme.chipBorder }}
                >
                  <b
                    style={{ color: theme.titleColor, display: "inline-block", unicodeBidi: "isolate" }}
                    dir={s.ltr ? "ltr" : "rtl"}
                  >
                    {s.value}
                  </b>
                  <span style={{ color: theme.muted }}>{s.label}</span>
                </div>
              ))}
            </div>

            <div className="cert-seal" style={{ background: theme.sealBg, borderColor: theme.gold, color: theme.sealInk }} aria-hidden="true">
              <span dir="ltr">ITQAN</span>
              <small>★ ★ ★</small>
            </div>

            <div className="cert-meta" style={{ color: theme.muted, borderTopColor: theme.chipBorder }}>
              <span>تاريخ الإصدار: <b>{issueDate}</b></span>
              <span dir="ltr" className="cert-url" style={{ color: theme.titleColor }}>{SHORT_URL}</span>
              <span>المرجع: <b dir="ltr">{refId}</b></span>
            </div>

            <p className="cert-disclaimer" style={{ color: theme.muted }}>
              شهادة تقدير وتحفيز ذاتي من مبادرة إتقان أكاديمي المجانية (صدقة جارية لوجه الله) — غير معتمدة أكاديميًا أو حكوميًا.
            </p>
          </div>
        </article>

        {status && <p className="cert-status no-print" role="status">{status}</p>}

        <div className="modal-actions cert-actions no-print">
          <button type="button" className="primary" onClick={() => void handleDownloadPng()} disabled={busy}>
            {busy ? "جاري التجهيز…" : "🖼 تحميل كصورة (PNG)"}
          </button>
          <button type="button" className="btn-ghost" onClick={() => void handleCopyCaption()}>
            📋 نسخ نص البوست
          </button>
          {canFileShare && (
            <button type="button" className="btn-ghost" onClick={() => void handleNativeShare()} disabled={busy}>
              📤 مشاركة
            </button>
          )}
          <button type="button" className="btn-ghost" onClick={() => window.print()}>
            🖨 PDF / طباعة
          </button>
        </div>
      </div>
    </div>
  );
}
