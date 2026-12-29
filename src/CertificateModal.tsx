import { useState } from "react";

type RankId = "starter" | "bronze" | "silver" | "gold" | "diamond";
type CertFormat = "landscape" | "square";

type RankSpec = {
  id: RankId;
  order: number;
  label: string;
  badge: string;
  titleEn: string;
  stars: number;
  unlockHint: string;
  outerStart: string;
  outerEnd: string;
  innerBg: string;
  frameColor: string;
  accent: string;
  accentSoft: string;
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
  swatch: string;
  dark: boolean;
  crown?: boolean;
};

const RANKS: RankSpec[] = [
  {
    id: "starter",
    order: 0,
    label: "انطلاقة",
    badge: "🚀 انطلاقة جديدة",
    titleEn: "Self-Paced Learning Starter",
    stars: 1,
    unlockHint: "متاحة فور بداية رحلتك على المنصة",
    outerStart: "#334155",
    outerEnd: "#475569",
    innerBg: "#ffffff",
    frameColor: "#94a3b8",
    accent: "#64748b",
    accentSoft: "rgba(100, 116, 139, 0.16)",
    titleColor: "#334155",
    ink: "#0f172a",
    muted: "#526277",
    chipBg: "#f4f6f9",
    chipBorder: "#d9e1eb",
    badgeBg: "#f1f5f9",
    badgeInk: "#334155",
    badgeBorder: "#cbd5e1",
    sealBg: "#475569",
    sealInk: "#f8fafc",
    swatch: "linear-gradient(135deg, #334155 50%, #94a3b8 50%)",
    dark: false,
  },
  {
    id: "bronze",
    order: 1,
    label: "برونزي",
    badge: "🥉 المستوى البرونزي",
    titleEn: "Bronze Milestone Certificate",
    stars: 2,
    unlockHint: "أكمل درس قواعد واحد أو احفظ 5 كلمات",
    outerStart: "#5c2d14",
    outerEnd: "#9a4f23",
    innerBg: "#fffaf4",
    frameColor: "#cd7f32",
    accent: "#b86b28",
    accentSoft: "rgba(205, 127, 50, 0.22)",
    titleColor: "#8a4218",
    ink: "#23150d",
    muted: "#6b5040",
    chipBg: "#fdf3e7",
    chipBorder: "#ead0b3",
    badgeBg: "#fcebd6",
    badgeInk: "#7c3712",
    badgeBorder: "#e3b380",
    sealBg: "#a35221",
    sealInk: "#fff4e2",
    swatch: "linear-gradient(135deg, #6b3416 50%, #cd7f32 50%)",
    dark: false,
  },
  {
    id: "silver",
    order: 2,
    label: "فضي",
    badge: "🥈 المستوى الفضي (B1–B2)",
    titleEn: "Silver Progress Certificate",
    stars: 3,
    unlockHint: "اجتز 9 دروس قواعد (أو 50 كلمة + اختبار 75% فأعلى)",
    outerStart: "#102442",
    outerEnd: "#244775",
    innerBg: "#f9fbff",
    frameColor: "#94a3b8",
    accent: "#64748b",
    accentSoft: "rgba(148, 163, 184, 0.26)",
    titleColor: "#1a3c6b",
    ink: "#0f1e33",
    muted: "#4f627d",
    chipBg: "#eef3fa",
    chipBorder: "#ccd7e8",
    badgeBg: "#e6eef9",
    badgeInk: "#173763",
    badgeBorder: "#aec2df",
    sealBg: "#334e75",
    sealInk: "#f1f5f9",
    swatch: "linear-gradient(135deg, #102442 50%, #cbd5e1 50%)",
    dark: false,
  },
  {
    id: "gold",
    order: 3,
    label: "ذهبي",
    badge: "🥇 المستوى الذهبي (C1–C2)",
    titleEn: "Gold Excellence Certificate",
    stars: 4,
    unlockHint: "اجتز 18 درس قواعد (أو 150 كلمة + اختبار 85% فأعلى)",
    outerStart: "#04312d",
    outerEnd: "#0d6359",
    innerBg: "#fffdf6",
    frameColor: "#d4af37",
    accent: "#c59624",
    accentSoft: "rgba(212, 175, 55, 0.24)",
    titleColor: "#0c655c",
    ink: "#0f221f",
    muted: "#4e6460",
    chipBg: "#f2f8f5",
    chipBorder: "#c9dfd8",
    badgeBg: "#fef6d8",
    badgeInk: "#7a5805",
    badgeBorder: "#e8ca6b",
    sealBg: "#0d6359",
    sealInk: "#ffefc0",
    swatch: "linear-gradient(135deg, #064a42 50%, #e6be4a 50%)",
    dark: false,
    crown: true,
  },
  {
    id: "diamond",
    order: 4,
    label: "ماسي",
    badge: "💎 الوسام الماسي — إتقان شامل",
    titleEn: "Diamond Mastery Certificate",
    stars: 5,
    unlockHint: "أنهِ جميع دروس القواعد (26 من 26) + نتيجة اختبار 85% فأعلى",
    outerStart: "#080c14",
    outerEnd: "#132238",
    innerBg: "#0f1622",
    frameColor: "#38bdf8",
    accent: "#f2cb57",
    accentSoft: "rgba(56, 189, 248, 0.2)",
    titleColor: "#7dd3fc",
    ink: "#f8fafc",
    muted: "#a8b6ca",
    chipBg: "#172233",
    chipBorder: "#29405e",
    badgeBg: "rgba(56, 189, 248, 0.14)",
    badgeInk: "#bae6fd",
    badgeBorder: "rgba(125, 211, 252, 0.55)",
    sealBg: "#f2cb57",
    sealInk: "#0f1622",
    swatch: "linear-gradient(135deg, #0b111c 35%, #38bdf8 68%, #f2cb57 100%)",
    dark: true,
    crown: true,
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

function computeEarnedRank(
  grammarPassed: number,
  grammarTotal: number,
  bestScore: number,
  savedCount: number,
): RankSpec {
  if (grammarPassed >= grammarTotal && bestScore >= 85) return RANKS[4];
  if (grammarPassed >= 18 || (savedCount >= 150 && bestScore >= 85)) return RANKS[3];
  if (grammarPassed >= 9 || (savedCount >= 50 && bestScore >= 75)) return RANKS[2];
  if (grammarPassed >= 1 || savedCount >= 5) return RANKS[1];
  return RANKS[0];
}

function getHonorRibbon(bestScore: number, testsCount: number, streak: number): string | null {
  if (testsCount > 0 && bestScore === 100) return "🏆 مرتبة الشرف — درجة كاملة 100%";
  if (testsCount > 0 && bestScore >= 90) return "⭐ تقدير امتياز (90% فأعلى)";
  if (testsCount > 0 && bestScore >= 85) return "✓ اجتياز متميز (85% فأعلى)";
  if (streak >= 7) return `🔥 التزام بطولي (${streak} يوم متواصل)`;
  return null;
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
  diamond = false,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = diamond ? 3.5 : 3;
  ctx.beginPath();
  ctx.moveTo(cx + dx * 40, cy);
  ctx.lineTo(cx, cy);
  ctx.lineTo(cx, cy + dy * 40);
  ctx.stroke();

  ctx.fillStyle = color;
  if (diamond) {
    ctx.beginPath();
    const ox = cx + dx * 12;
    const oy = cy + dy * 12;
    ctx.moveTo(ox, oy - 6);
    ctx.lineTo(ox + 6, oy);
    ctx.lineTo(ox, oy + 6);
    ctx.lineTo(ox - 6, oy);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(cx + dx * 10, cy + dy * 10, 4, 0, Math.PI * 2);
    ctx.fill();
  }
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
  stars: number,
) {
  ctx.save();
  // Ribbons
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.42, cy + r * 0.4);
  ctx.lineTo(cx - r * 0.68, cy + r * 1.44);
  ctx.lineTo(cx - r * 0.3, cy + r * 1.24);
  ctx.lineTo(cx - r * 0.08, cy + r * 1.48);
  ctx.lineTo(cx, cy + r * 0.65);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + r * 0.42, cy + r * 0.4);
  ctx.lineTo(cx + r * 0.68, cy + r * 1.44);
  ctx.lineTo(cx + r * 0.3, cy + r * 1.24);
  ctx.lineTo(cx + r * 0.08, cy + r * 1.48);
  ctx.lineTo(cx, cy + r * 0.65);
  ctx.closePath();
  ctx.fill();

  // Starburst outer circle
  const spikes = 16 + stars * 2;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.87;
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
  ctx.font = `800 ${Math.round(r * 0.34)}px "IBM Plex Sans Arabic", "Segoe UI", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "ltr";
  ctx.fillText("ITQAN", cx, cy - r * 0.1);
  ctx.font = `700 ${Math.round(r * (stars >= 5 ? 0.18 : 0.21))}px "IBM Plex Sans Arabic", "Segoe UI", sans-serif`;
  ctx.fillText("★".repeat(stars), cx, cy + r * 0.24);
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
  rank: RankSpec;
  honor: string | null;
  format: CertFormat;
  cefrLevel: string;
  cefrLabel: string;
  stats: { value: string; label: string; ltr?: boolean }[];
  issueDate: string;
  refId: string;
}): Promise<Blob> {
  const { displayName, rank, honor, format, cefrLevel, cefrLabel, stats, issueDate, refId } = params;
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

  // Rich rank-specific outer background
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, rank.outerStart);
  bgGrad.addColorStop(1, rank.outerEnd);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative glow tailored to rank
  const sheen = ctx.createRadialGradient(W * 0.5, H * 0.14, 30, W * 0.5, H * 0.5, W * 0.65);
  sheen.addColorStop(0, rank.accentSoft);
  sheen.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);

  // Diamond rank gets a subtle secondary gold glow
  if (rank.id === "diamond") {
    const g2 = ctx.createRadialGradient(W * 0.15, H * 0.85, 10, W * 0.15, H * 0.85, W * 0.45);
    g2.addColorStop(0, "rgba(242, 203, 87, 0.16)");
    g2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);
  }

  // Outer fine frame
  ctx.strokeStyle = rank.accent;
  ctx.lineWidth = rank.order >= 3 ? 3 : 2;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Main inner panel
  const padX = isSq ? 54 : 62;
  const padY = isSq ? 54 : 50;
  const pW = W - padX * 2;
  const pH = H - padY * 2;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.34)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  roundRectPath(ctx, padX, padY, pW, pH, 24);
  ctx.fillStyle = rank.innerBg;
  ctx.fill();
  ctx.restore();

  roundRectPath(ctx, padX, padY, pW, pH, 24);
  ctx.strokeStyle = rank.frameColor;
  ctx.lineWidth = rank.order >= 3 ? 4.5 : 3.5;
  ctx.stroke();

  roundRectPath(ctx, padX + 14, padY + 14, pW - 28, pH - 28, 16);
  ctx.strokeStyle = rank.accentSoft;
  ctx.lineWidth = 2;
  ctx.stroke();

  drawCornerAccent(ctx, padX + 26, padY + 26, 1, 1, rank.accent, rank.order >= 3);
  drawCornerAccent(ctx, padX + pW - 26, padY + 26, -1, 1, rank.accent, rank.order >= 3);
  drawCornerAccent(ctx, padX + 26, padY + pH - 26, 1, -1, rank.accent, rank.order >= 3);
  drawCornerAccent(ctx, padX + pW - 26, padY + pH - 26, -1, -1, rank.accent, rank.order >= 3);

  // Logo + Brand Header
  const logo = await loadLogoImage(`${import.meta.env.BASE_URL}icon-192.png`);
  const topY = isSq ? 124 : 102;
  if (logo) {
    ctx.save();
    roundRectPath(ctx, W / 2 - 34, topY - 34, 68, 68, 16);
    ctx.clip();
    ctx.drawImage(logo, W / 2 - 34, topY - 34, 68, 68);
    ctx.restore();
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "rtl";
  ctx.fillStyle = rank.titleColor;
  ctx.font = `800 ${isSq ? 32 : 29}px ${font}`;
  ctx.fillText("إتقان أكاديمي", W / 2, topY + (isSq ? 62 : 52));

  ctx.direction = "ltr";
  ctx.fillStyle = rank.muted;
  ctx.font = `600 16px ${font}`;
  ctx.fillText("English Without Barriers  •  Learn. Speak. Work. Succeed.", W / 2, topY + (isSq ? 94 : 80));

  // Rank Badge + Star row
  const badgeY = topY + (isSq ? 148 : 124);
  ctx.font = `800 21px ${font}`;
  ctx.direction = "rtl";
  const badgeW = Math.min(pW - 120, Math.max(300, ctx.measureText(rank.badge).width + 64));
  roundRectPath(ctx, W / 2 - badgeW / 2, badgeY - 24, badgeW, 48, 24);
  ctx.fillStyle = rank.badgeBg;
  ctx.fill();
  ctx.strokeStyle = rank.badgeBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = rank.badgeInk;
  ctx.fillText(rank.badge, W / 2, badgeY + 1);

  ctx.direction = "ltr";
  ctx.fillStyle = rank.muted;
  ctx.font = `700 15px ${font}`;
  ctx.fillText(rank.titleEn.toUpperCase(), W / 2, badgeY + 42);

  if (honor) {
    ctx.direction = "rtl";
    ctx.fillStyle = rank.accent;
    ctx.font = `800 17px ${font}`;
    ctx.fillText(honor, W / 2, badgeY + 68);
  }

  // Presents line & Learner Name
  const nameY = badgeY + (honor ? (isSq ? 160 : 138) : (isSq ? 142 : 124));
  ctx.direction = "rtl";
  ctx.fillStyle = rank.muted;
  ctx.font = `500 20px ${font}`;
  ctx.fillText("تُقدّم بكل فخر هذه الشهادة التحفيزية إلى المتعلّم/ـة", W / 2, nameY - 52);

  const maxNameW = pW - 180;
  let nameSize = isSq ? 58 : 54;
  ctx.font = `800 ${nameSize}px ${font}`;
  while (ctx.measureText(displayName).width > maxNameW && nameSize > 28) {
    nameSize -= 2;
    ctx.font = `800 ${nameSize}px ${font}`;
  }
  ctx.fillStyle = rank.ink;
  ctx.fillText(displayName, W / 2, nameY + 4);

  const lineW = Math.min(maxNameW, Math.max(320, ctx.measureText(displayName).width + 90));
  ctx.strokeStyle = rank.accent;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - lineW / 2, nameY + 42);
  ctx.lineTo(W / 2 + lineW / 2, nameY + 42);
  ctx.stroke();

  ctx.fillStyle = rank.ink;
  ctx.font = `500 20px ${font}`;
  ctx.fillText(
    `لإنجازه خطوات تعلّم ذاتي حقيقية بمستوى تقديري  ${cefrLevel}  (${cefrLabel})`,
    W / 2,
    nameY + 80,
  );

  // Stats Grid
  const gridY = nameY + (isSq ? 124 : 118);
  const gap = 14;
  const cols = isSq ? 3 : stats.length;
  const gridW = pW - (isSq ? 120 : 140);
  const tileW = (gridW - gap * (cols - 1)) / cols;
  const tileH = isSq ? 98 : 86;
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
    ctx.fillStyle = rank.chipBg;
    ctx.fill();
    ctx.strokeStyle = rank.chipBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.direction = s.ltr ? "ltr" : "rtl";
    ctx.fillStyle = rank.titleColor;
    ctx.font = `800 ${isSq ? 26 : 24}px ${font}`;
    ctx.fillText(s.value, tx + tileW / 2, ty + tileH * 0.4);

    ctx.direction = "rtl";
    ctx.fillStyle = rank.muted;
    ctx.font = `600 15px ${font}`;
    ctx.fillText(s.label, tx + tileW / 2, ty + tileH * 0.74);
  });

  // Rank-specific starburst seal with earned stars
  const sealY = isSq ? 842 : 624;
  drawSeal(ctx, W / 2, sealY, isSq ? 34 : 30, rank.sealBg, rank.accent, rank.sealInk, rank.stars);

  // Meta row
  const metaY = isSq ? 948 : 708;
  ctx.strokeStyle = rank.chipBorder;
  ctx.setLineDash([7, 6]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padX + 52, metaY - 26);
  ctx.lineTo(padX + pW - 52, metaY - 26);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.font = `600 16px ${font}`;
  ctx.fillStyle = rank.muted;
  ctx.textAlign = "right";
  ctx.direction = "rtl";
  ctx.fillText(`تاريخ الإصدار: ${issueDate}`, padX + pW - 56, metaY);

  ctx.textAlign = "left";
  ctx.direction = "ltr";
  ctx.fillText(`REF: ${refId}`, padX + 56, metaY);

  if (!isSq) {
    ctx.textAlign = "center";
    ctx.direction = "ltr";
    ctx.fillStyle = rank.titleColor;
    ctx.font = `700 16px ${font}`;
    ctx.fillText(SHORT_URL, W / 2, metaY);
  }

  // Honest footer note
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  ctx.fillStyle = rank.muted;
  ctx.font = `500 14px ${font}`;
  ctx.fillText(
    isSq
      ? `مبادرة مجانية لوجه الله • ${SHORT_URL} • شهادة تحفيز ذاتي غير معتمدة رسميًا`
      : "شهادة تقدير وتحفيز ذاتي صادرة محليًا من مبادرة إتقان أكاديمي المجانية — غير معتمدة أكاديميًا أو حكوميًا",
    W / 2,
    isSq ? 990 : 742,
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

  const earnedRank = computeEarnedRank(grammarPassed, grammarTotal, bestScore, savedCount);
  const nextRank = RANKS.find(r => r.order === earnedRank.order + 1) ?? null;
  const honor = getHonorRibbon(bestScore, testsCount, streak);

  const [displayName, setDisplayName] = useState(name);
  const [previewRankId, setPreviewRankId] = useState<RankId>(earnedRank.id);
  const [format, setFormat] = useState<CertFormat>("landscape");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const viewRank = RANKS.find(r => r.id === previewRankId) ?? earnedRank;
  const isLockedPreview = viewRank.order > earnedRank.order;
  const cleanName = displayName.trim() || name || "متعلّم إتقان أكاديمي";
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
    `الحمد لله! وصلت إلى ${earnedRank.badge} على منصة «إتقان أكاديمي» المجانية بالكامل 🎯`,
    ...(honor ? [honor] : []),
    ``,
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
    window.setTimeout(() => setStatus(prev => (prev === msg ? "" : prev)), 3600);
  };

  async function buildEarnedBlob() {
    return renderCertificateBlob({
      displayName: cleanName,
      rank: earnedRank,
      honor,
      format,
      cefrLevel,
      cefrLabel,
      stats,
      issueDate,
      refId,
    });
  }

  async function handleDownloadPng() {
    if (isLockedPreview) return;
    try {
      setBusy(true);
      const blob = await buildEarnedBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `itqan-${earnedRank.id}-${format}-${refId}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      flash(`✅ تم تحميل شهادة «${earnedRank.label}» بجودة عالية! جاهزة للنشر والتريند 🎉`);
    } catch {
      flash("⚠️ تعذّر إنشاء الصورة في هذا المتصفح — جرّب زر الطباعة/PDF.");
    } finally {
      setBusy(false);
    }
  }

  async function handleNativeShare() {
    if (isLockedPreview) return;
    try {
      setBusy(true);
      const blob = await buildEarnedBlob();
      const file = new File([blob], `itqan-${earnedRank.id}-${refId}.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: `شهادتي من إتقان أكاديمي — ${earnedRank.badge}`,
          text: shareText,
          files: [file],
        });
        flash("🚀 تمت المشاركة بنجاح!");
      } else {
        await handleDownloadPng();
      }
    } catch {
      // Dismissed share sheet
    } finally {
      setBusy(false);
    }
  }

  async function handleCopyCaption() {
    try {
      await navigator.clipboard.writeText(shareText);
      flash("📋 اتنسخ نص البوست مع الهاشتاجات واللينك! الصقه على لينكد إن أو فيسبوك.");
    } catch {
      flash("⚠️ تعذّر النسخ التلقائي — حدّد النص يدويًا.");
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
            <h2 id="cert-title">🏆 شهادتك تتطوّر حسب مستواك وأدائك</h2>
            <small className="cert-sub">
              رتبتك الحالية: <strong>{earnedRank.badge}</strong>
              {nextRank ? ` — للترقية إلى «${nextRank.label}»: ${nextRank.unlockHint}` : " — وصلت لأعلى وسام على المنصة!"}
            </small>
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

          <div className="cert-rank-strip" role="tablist" aria-label="مستويات الشهادة">
            {RANKS.map(r => {
              const locked = r.order > earnedRank.order;
              const isCurrent = r.id === earnedRank.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={previewRankId === r.id}
                  className={`cert-rank-btn ${previewRankId === r.id ? "active" : ""} ${locked ? "locked" : ""}`}
                  onClick={() => setPreviewRankId(r.id)}
                  title={locked ? `مغلق — ${r.unlockHint}` : isCurrent ? "رتبتك الحالية" : "مفتوح"}
                >
                  <span className="cert-swatch" style={{ background: r.swatch }} aria-hidden="true" />
                  <span>{locked ? "🔒 " : ""}{r.label}</span>
                  <small className="cert-stars-mini" aria-hidden="true">{"★".repeat(r.stars)}</small>
                </button>
              );
            })}
          </div>

          <div className="cert-picks">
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
            {isLockedPreview && (
              <span className="cert-lock-note">
                👁 معاينة فقط — للفتح: {viewRank.unlockHint}
              </span>
            )}
          </div>
        </div>

        <article
          className={`cert-paper cert-rank-${viewRank.id} ${isLockedPreview ? "is-preview" : ""}`}
          style={{
            background: `linear-gradient(135deg, ${viewRank.outerStart}, ${viewRank.outerEnd})`,
            borderColor: viewRank.accent,
          }}
        >
          <div
            className="cert-inner"
            style={{
              background: viewRank.innerBg,
              borderColor: viewRank.frameColor,
              color: viewRank.ink,
            }}
          >
            {isLockedPreview && (
              <div className="cert-watermark no-print" aria-hidden="true">
                معاينة المستوى — {viewRank.label}
              </div>
            )}

            <div className="cert-brand">
              <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" width={46} height={46} />
              <div>
                <strong style={{ color: viewRank.titleColor }}>إتقان أكاديمي</strong>
                <span dir="ltr" style={{ color: viewRank.muted }}>English Without Barriers</span>
              </div>
            </div>

            <div
              className="cert-badge"
              style={{
                background: viewRank.badgeBg,
                color: viewRank.badgeInk,
                borderColor: viewRank.badgeBorder,
              }}
            >
              {viewRank.crown ? "👑 " : ""}{viewRank.badge}
            </div>
            <p className="cert-en-title" dir="ltr" style={{ color: viewRank.muted }}>{viewRank.titleEn}</p>
            {honor && !isLockedPreview && (
              <div className="cert-honor" style={{ color: viewRank.accent }}>{honor}</div>
            )}

            <p className="cert-presents" style={{ color: viewRank.muted }}>
              تُقدّم بكل فخر هذه الشهادة التحفيزية إلى المتعلّم/ـة
            </p>
            <h3
              className="cert-name"
              style={{ color: viewRank.ink, borderBottomColor: viewRank.accent }}
            >
              {cleanName}
            </h3>
            <p className="cert-desc" style={{ color: viewRank.ink }}>
              لإنجازه خطوات تعلّم ذاتي حقيقية بمستوى تقديري{" "}
              <strong>
                <span dir="ltr" style={{ display: "inline-block", unicodeBidi: "isolate" }}>{cefrLevel}</span> ({cefrLabel})
              </strong>
            </p>

            <div className="cert-stats">
              {stats.map(s => (
                <div
                  key={s.label}
                  style={{ background: viewRank.chipBg, borderColor: viewRank.chipBorder }}
                >
                  <b
                    style={{ color: viewRank.titleColor, display: "inline-block", unicodeBidi: "isolate" }}
                    dir={s.ltr ? "ltr" : "rtl"}
                  >
                    {s.value}
                  </b>
                  <span style={{ color: viewRank.muted }}>{s.label}</span>
                </div>
              ))}
            </div>

            <div
              className="cert-seal"
              style={{ background: viewRank.sealBg, borderColor: viewRank.accent, color: viewRank.sealInk }}
              aria-hidden="true"
            >
              <span dir="ltr">ITQAN</span>
              <small style={{ letterSpacing: viewRank.stars >= 5 ? "0" : "0.04em" }}>
                {"★".repeat(viewRank.stars)}
              </small>
            </div>

            <div className="cert-meta" style={{ color: viewRank.muted, borderTopColor: viewRank.chipBorder }}>
              <span>تاريخ الإصدار: <b>{issueDate}</b></span>
              <span dir="ltr" className="cert-url" style={{ color: viewRank.titleColor }}>{SHORT_URL}</span>
              <span>المرجع: <b dir="ltr">{refId}</b></span>
            </div>

            <p className="cert-disclaimer" style={{ color: viewRank.muted }}>
              شهادة تقدير وتحفيز ذاتي من مبادرة إتقان أكاديمي المجانية (صدقة جارية لوجه الله) — غير معتمدة أكاديميًا أو حكوميًا.
            </p>
          </div>
        </article>

        {status && <p className="cert-status no-print" role="status">{status}</p>}

        <div className="modal-actions cert-actions no-print">
          {isLockedPreview ? (
            <button type="button" className="primary" onClick={() => setPreviewRankId(earnedRank.id)}>
              ↩ ارجع لشهادتك المتاحة ({earnedRank.label})
            </button>
          ) : (
            <>
              <button type="button" className="primary" onClick={() => void handleDownloadPng()} disabled={busy}>
                {busy ? "جاري التجهيز…" : `🖼 تحميل شهادة «${earnedRank.label}» (PNG)`}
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
            </>
          )}
        </div>
      </div>
    </div>
  );
}
