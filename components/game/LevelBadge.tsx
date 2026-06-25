import { cn } from "@/lib/utils"

export function LevelBadge({
  level,
  size = "md",
  className,
}: {
  level: number
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const dim = size === "lg" ? "size-16 text-2xl" : size === "sm" ? "size-9 text-sm" : "size-12 text-lg"
  return (
    <div className={cn("relative grid shrink-0 place-items-center", className)}>
      <div
        className={cn(
          "stat-num grid place-items-center rounded-2xl bg-brand-gradient font-extrabold text-white shadow-float",
          dim,
        )}
      >
        {level}
      </div>
      <span className="absolute -bottom-1.5 rounded-full bg-card px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-ink-2 shadow-card ring-1 ring-[var(--border-md)]">
        LVL
      </span>
    </div>
  )
}
