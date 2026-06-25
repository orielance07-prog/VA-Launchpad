"use client"

import { motion } from "framer-motion"
import { Lock } from "lucide-react"
import type { Achievement } from "@/lib/data/achievements"
import { cn } from "@/lib/utils"

const toneGrad: Record<Achievement["tone"], string> = {
  emerald: "from-[#1F3BEB] to-[#4F6BFF]",
  violet: "from-[#6366F1] to-[#8B8BFF]",
  amber: "from-[#0EA5E9] to-[#38BDF8]",
}

export function AchievementCard({ a }: { a: Achievement }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={cn(
        "relative flex flex-col items-center rounded-2xl p-4 text-center shadow-card",
        a.unlocked ? "glass" : "glass-2 opacity-70",
      )}
    >
      <span
        className={cn(
          "grid size-12 place-items-center rounded-2xl text-white shadow-card",
          a.unlocked ? `bg-gradient-to-br ${toneGrad[a.tone]}` : "bg-[var(--page-alt)] !text-ink-3",
        )}
      >
        {a.unlocked ? <a.icon className="size-6" /> : <Lock className="size-5" />}
      </span>
      <h4 className="mt-3 text-sm font-bold leading-tight">{a.name}</h4>
      <p className="mt-1 text-[0.7rem] leading-snug text-ink-3">{a.desc}</p>
      {a.unlocked && (
        <span className="mt-2 rounded-full bg-[rgba(31,59,235,0.14)] px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-[var(--emerald-dk)]">
          Unlocked
        </span>
      )}
    </motion.div>
  )
}
