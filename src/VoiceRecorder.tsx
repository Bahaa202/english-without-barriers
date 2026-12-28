import { useEffect, useRef, useState } from "react";

/**
 * Local-only Shadowing voice recorder using the browser MediaRecorder API.
 * Audio stays strictly in local browser memory (never uploaded to any server).
 */
export default function VoiceRecorder({ label = "سجّل صوتك وقارن" }: { label?: string }) {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (recorderRef.current && recorderRef.current.state !== "inactive") {
        recorderRef.current.stop();
      }
      streamRef.current?.getTracks().forEach(t => t.stop());
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  async function start() {
    setError(null);
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("المتصفح مش بيدعم تسجيل الصوت محليًا.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const rec = new MediaRecorder(stream);
      recorderRef.current = rec;

      rec.ondataavailable = e => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };

      rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        streamRef.current = null;
        const mime = rec.mimeType || "audio/webm";
        const blob = new Blob(chunksRef.current, { type: mime });
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        const nextUrl = URL.createObjectURL(blob);
        urlRef.current = nextUrl;
        setAudioUrl(nextUrl);
        setRecording(false);
      };

      rec.start();
      setRecording(true);
    } catch {
      setError("اترفض إذن الميكروفون. اسمح بالمايك من المتصفح وجرّب تاني.");
    }
  }

  function stop() {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
  }

  function clearRecording() {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setAudioUrl(null);
    setError(null);
  }

  return (
    <div className="recorder-box">
      <div className="recorder-row">
        {!recording ? (
          <button type="button" className="rec-btn" onClick={start}>
            <span>🎙 {audioUrl ? "أعد التسجيل" : label}</span>
          </button>
        ) : (
          <button type="button" className="rec-btn active" onClick={stop}>
            <span>⏹ إيقاف التسجيل...</span>
          </button>
        )}
        {audioUrl && !recording && (
          <button type="button" className="rec-clear" onClick={clearRecording} aria-label="مسح التسجيل">
            مسح
          </button>
        )}
      </div>

      {audioUrl && !recording && (
        <audio controls src={audioUrl} className="rec-audio" preload="none" />
      )}

      {error && <small className="rec-err">{error}</small>}
      <small className="rec-note">محلي على جهازك فقط — لا يُرفع لأي سيرفر</small>
    </div>
  );
}
