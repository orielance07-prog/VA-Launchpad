import { cn } from "@/lib/utils"

type BadgeProps = {
  children: React.ReactNode
  className?: string
  tone?: "emerald" | "violet" | "amber" | "neutral"
}

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  emerald: "bg-[rgba(31,59,235,0.12)] text-[var(--emerald-dk)] border-[rgba(31,59,235,0.25)]",
  violet: "bg-[rgba(99,102,241,0.12)] text-[var(--violet)] border-[rgba(99,102,241,0.28)]",
  amber: "bg-[rgba(245,158,11,0.14)] text-[var(--amber)] border-[rgba(245,158,11,0.3)]",
  neutral: "bg-[var(--glass)] text-ink-2 border-[var(--border-md)]",
}

export function Badge({ children, className, tone = "emerald" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-tight",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
