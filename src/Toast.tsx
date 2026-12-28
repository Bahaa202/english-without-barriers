import type { ReactNode } from "react";

export default function Toast({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="toast" role="status" dir="rtl">
      <button className="x" onClick={onClose} aria-label="إغلاق">✕</button>
      {children}
    </div>
  );
}