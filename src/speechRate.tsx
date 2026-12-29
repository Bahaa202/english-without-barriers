import { useEffect, useState } from "react";

export type SpeechSpeed = 0.75 | 1 | 1.25;

const STORAGE_KEY = "ewb_speech_rate";
const EVENT_NAME = "ewb-rate-change";

function loadSpeed(): SpeechSpeed {
  try {
    const raw = Number(localStorage.getItem(STORAGE_KEY));
    if (raw === 0.75 || raw === 1 || raw === 1.25) return raw;
  } catch {}
  return 1;
}

export function speedToSynthRate(speed: SpeechSpeed): number {
  if (speed === 0.75) return 0.65;
  if (speed === 1.25) return 1.15;
  return 0.9;
}

let repeatTimer: number | null = null;

export function clearRepeatTimer() {
  if (repeatTimer !== null) {
    window.clearTimeout(repeatTimer);
    repeatTimer = null;
  }
}

export function speakOnce(text: string, lang: string, speed: SpeechSpeed) {
  if (!("speechSynthesis" in window)) return;
  clearRepeatTimer();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = speedToSynthRate(speed);
  const voice = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-") === lang);
  if (voice) u.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

export function speakTwice(text: string, lang: string, speed: SpeechSpeed) {
  if (!("speechSynthesis" in window)) return;
  clearRepeatTimer();
  speechSynthesis.cancel();
  const rate = speedToSynthRate(speed);
  const first = new SpeechSynthesisUtterance(text);
  first.lang = lang;
  first.rate = rate;
  const voice = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-") === lang);
  if (voice) first.voice = voice;
  first.onend = () => {
    repeatTimer = window.setTimeout(() => {
      const second = new SpeechSynthesisUtterance(text);
      second.lang = lang;
      second.rate = rate;
      if (voice) second.voice = voice;
      speechSynthesis.speak(second);
    }, 450);
  };
  speechSynthesis.speak(first);
}

export function useSpeechRate(): [SpeechSpeed, (s: SpeechSpeed) => void] {
  const [speed, setSpeedState] = useState<SpeechSpeed>(loadSpeed);

  useEffect(() => {
    const onChange = () => setSpeedState(loadSpeed());
    window.addEventListener(EVENT_NAME, onChange);
    return () => window.removeEventListener(EVENT_NAME, onChange);
  }, []);

  const setSpeed = (next: SpeechSpeed) => {
    setSpeedState(next);
    try { localStorage.setItem(STORAGE_KEY, String(next)); } catch {}
    window.dispatchEvent(new Event(EVENT_NAME));
  };

  return [speed, setSpeed];
}

export function SpeedToggle({ speed, onChange }: { speed: SpeechSpeed; onChange: (s: SpeechSpeed) => void }) {
  const options: { value: SpeechSpeed; label: string; title: string }[] = [
    { value: 0.75, label: "0.75×", title: "سرعة بطيئة للـ Shadowing" },
    { value: 1, label: "1×", title: "السرعة الطبيعية" },
    { value: 1.25, label: "1.25×", title: "سرعة متقدمة" },
  ];
  return (
    <div className="speed-toggle" role="group" aria-label="سرعة النطق">
      <span className="speed-label">السرعة:</span>
      {options.map(o => (
        <button
          key={o.value}
          type="button"
          className={speed === o.value ? "active" : ""}
          onClick={() => onChange(o.value)}
          title={o.title}
          aria-pressed={speed === o.value}
          dir="ltr"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
