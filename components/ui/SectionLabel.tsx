export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]"
      style={{
        background: "var(--label-bg)",
        color: "var(--label-text)",
        borderColor: "var(--label-border)",
      }}
    >
      <span
        className="size-1.5 rounded-full animate-pulse-soft"
        style={{ background: "var(--label-dot)" }}
      />
      {children}
    </span>
  )
}
