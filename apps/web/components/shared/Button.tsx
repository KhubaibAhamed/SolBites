export default function Button({
  children,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}) {
  return (
    <button
      onClick={onClick}
      style={{
        borderRadius: "var(--radius-button)",
        background: variant === "primary" ? "var(--color-primary)" : "var(--color-secondary)",
        color: "white",
        padding: "var(--space-1) var(--space-2)",
        border: "none",
      }}
    >
      {children}
    </button>
  );
}
