"use client"

import { useEffect, useState } from "react"
import { Clock } from "lucide-react"
import { cn } from "@/lib/utils"

export function CountdownTimer({
  seconds = 300,
  running = true,
}: {
  seconds?: number
  running?: boolean
}) {
  const [left, setLeft] = useState(seconds)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [running])

  const mm = String(Math.floor(left / 60)).padStart(2, "0")
  const ss = String(left % 60).padStart(2, "0")
  const urgent = left <= 60
  const critical = left <= 20

  return (
    <div
      className={cn(
        "stat-num inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-bold tabular-nums shadow-card transition-colors",
        critical
          ? "bg-[rgba(239,68,68,0.16)] text-red-500"
          : urgent
            ? "bg-[rgba(245,158,11,0.16)] text-[var(--amber)]"
            : "glass text-ink",
      )}
    >
      <Clock className={cn("size-4", (urgent || critical) && "animate-pulse")} />
      {mm}:{ss}
    </div>
  )
}
