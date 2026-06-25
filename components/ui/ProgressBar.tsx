"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type ProgressBarProps = {
  /** 0–100 */
  value: number
  className?: string
  height?: number
  /** Use the XP gradient fill. */
  xp?: boolean
  showShimmer?: boolean
}

export function ProgressBar({
  value,
  className,
  height = 10,
  xp = true,
  showShimmer = true,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div
      className={cn("relative w-full overflow-hidden rounded-full", className)}
      style={{ height, background: "var(--xp-track)" }}
    >
      <motion.div
        className="relative h-full rounded-full"
        style={{ background: xp ? "var(--xp-fill)" : "var(--emerald)" }}
        initial={{ width: 0 }}
        whileInView={{ width: `${clamped}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {showShimmer && (
          <span
            className="absolute inset-0 rounded-full opacity-60"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
              backgroundSize: "200% 100%",
              animation: "var(--animate-shimmer)",
            }}
          />
        )}
      </motion.div>
    </div>
  )
}
