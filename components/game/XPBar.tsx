"use client"

import { LevelBadge } from "./LevelBadge"
import { ProgressBar } from "@/components/ui/ProgressBar"
import { useT } from "@/components/providers/LanguageProvider"
import { formatNumber } from "@/lib/utils"

export function XPBar({
  level,
  xp,
  xpToNext,
  compact = false,
}: {
  level: number
  xp: number
  xpToNext: number
  compact?: boolean
}) {
  const t = useT()
  const pct = Math.min(100, (xp / xpToNext) * 100)

  if (compact) {
    return (
      <div className="flex items-center gap-3">
        <LevelBadge level={level} size="sm" />
        <div className="min-w-[8rem] flex-1">
          <div className="mb-1 flex justify-between text-[0.7rem] font-semibold text-ink-2">
            <span>{t("common.level")} {level}</span>
            <span className="stat-num">{formatNumber(xp)}/{formatNumber(xpToNext)}</span>
          </div>
          <ProgressBar value={pct} height={7} />
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-4 rounded-2xl glass p-4 shadow-card">
      <LevelBadge level={level} />
      <div className="flex-1">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-sm font-bold">
            {t("common.level")} {level}
          </span>
          <span className="stat-num text-xs font-semibold text-ink-2">
            {formatNumber(xp)} / {formatNumber(xpToNext)} {t("common.xp")}
          </span>
        </div>
        <ProgressBar value={pct} height={10} />
        <p className="mt-1.5 text-xs text-ink-3">
          {formatNumber(xpToNext - xp)} XP to level {level + 1}
        </p>
      </div>
    </div>
  )
}
