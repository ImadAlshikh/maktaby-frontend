"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

// ── Types ────────────────────────────────────────────────────────────────────

export type ToastType = "error" | "warning" | "success" | "info";

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

// ── Context ──────────────────────────────────────────────────────────────────

const ToastContext = createContext<{
  show: (message: string, type?: ToastType) => void;
} | null>(null);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
};

// ── Styles per type ──────────────────────────────────────────────────────────

const ICONS: Record<ToastType, string> = {
  error: "✕",
  warning: "⚠",
  success: "✓",
  info: "ℹ",
};

const COLORS: Record<ToastType, { border: string; icon: string; bg: string }> = {
  error: {
    bg: "rgba(30, 12, 12, 0.97)",
    border: "rgba(220, 80, 80, 0.4)",
    icon: "#e85555",
  },
  warning: {
    bg: "rgba(30, 24, 8, 0.97)",
    border: "rgba(210, 160, 40, 0.4)",
    icon: "#d4a017",
  },
  success: {
    bg: "rgba(8, 28, 15, 0.97)",
    border: "rgba(50, 185, 100, 0.4)",
    icon: "#38b06a",
  },
  info: {
    bg: "rgba(12, 20, 35, 0.97)",
    border: "rgba(80, 130, 220, 0.4)",
    icon: "#4f8de8",
  },
};

// ── Single toast item UI ─────────────────────────────────────────────────────

function ToastCard({
  item,
  onDismiss,
}: {
  item: ToastItem;
  onDismiss: (id: string) => void;
}) {
  const [visible, setVisible] = useState(false);
  const { bg, border, icon: iconColor } = COLORS[item.type];

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDismiss(item.id), 350);
    }, 4500);
    return () => clearTimeout(t);
  }, [item.id, onDismiss]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "0.75rem",
        padding: "0.875rem 1rem",
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: "12px",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.45)",
        direction: "rtl",
        fontFamily: "var(--font-body, system-ui)",
        maxWidth: "360px",
        minWidth: "260px",
        cursor: "pointer",
        transform: visible ? "translateX(0)" : "translateX(120%)",
        opacity: visible ? 1 : 0,
        transition: "transform 0.35s cubic-bezier(0.34,1.36,0.64,1), opacity 0.3s ease",
      }}
      onClick={() => {
        setVisible(false);
        setTimeout(() => onDismiss(item.id), 350);
      }}
    >
      {/* Icon bubble */}
      <div
        style={{
          width: "28px",
          height: "28px",
          borderRadius: "50%",
          background: `${iconColor}22`,
          border: `1px solid ${iconColor}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          fontSize: "0.8rem",
          color: iconColor,
          fontWeight: 700,
          marginTop: "1px",
        }}
      >
        {ICONS[item.type]}
      </div>

      {/* Message */}
      <span
        style={{
          flex: 1,
          fontSize: "0.875rem",
          lineHeight: 1.55,
          color: "rgba(255,255,255,0.9)",
          fontWeight: 400,
        }}
      >
        {item.message}
      </span>
    </div>
  );
}

// ── Provider ─────────────────────────────────────────────────────────────────

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const show = useCallback((message: string, type: ToastType = "error") => {
    const id = `toast-${++idRef.current}`;
    setToasts((prev) => [...prev.slice(-4), { id, message, type }]);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}

      {/* Toast container — bottom-left for RTL */}
      <div
        style={{
          position: "fixed",
          bottom: "1.5rem",
          left: "1.5rem",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          gap: "0.625rem",
          pointerEvents: "none",
        }}
      >
        {toasts.map((t) => (
          <div key={t.id} style={{ pointerEvents: "auto" }}>
            <ToastCard item={t} onDismiss={dismiss} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
