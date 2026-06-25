"use client"

import { Flame } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"

export function StreakFlame({ days, compact = false }: { days: number; compact?: boolean }) {
  const t = useT()
  if (compact) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(245,158,11,0.14)] px-3 py-1.5 text-sm font-bold text-[var(--amber)]">
        <Flame className="size-4 animate-flame" fill="currentColor" />
        {days}
      </span>
    )
  }
  return (
    <div className="flex items-center gap-3 rounded-2xl glass p-4 shadow-card">
      <span className="grid size-12 place-items-center rounded-2xl bg-warm-gradient text-white shadow-card">
        <Flame className="size-6 animate-flame" fill="currentColor" />
      </span>
      <div>
        <div className="text-2xl font-extrabold leading-none">{days}</div>
        <div className="text-xs text-ink-3">{t("common.streak")}</div>
      </div>
    </div>
  )
}
