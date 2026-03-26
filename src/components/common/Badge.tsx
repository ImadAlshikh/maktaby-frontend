interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info";
}

const VARIANT_STYLES: Record<string, { bg: string; color: string }> = {
  default: {
    bg: "var(--surface-container)",
    color: "var(--on-surface-variant)",
  },
  success: {
    bg: "rgba(197, 160, 89, 0.18)",  // subtle gold-bronze
    color: "var(--on-secondary-container)",
  },
  warning: {
    bg: "var(--secondary-container)",
    color: "var(--on-secondary-container)",
  },
  danger: {
    bg: "var(--error-container)",
    color: "var(--on-error-container)",
  },
  info: {
    bg: "var(--on-primary-container)",
    color: "var(--primary)",
  },
};

export function Badge({ children, variant = "default" }: BadgeProps) {
  const styles = VARIANT_STYLES[variant] ?? VARIANT_STYLES.default;

  return (
    <span
      className="verdict-chip"
      style={{
        background: styles.bg,
        color: styles.color,
      }}
    >
      {children}
    </span>
  );
}
