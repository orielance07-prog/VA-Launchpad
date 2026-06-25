"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"
import { cn } from "@/lib/utils"

export type Stage = "onboarding" | "execution" | "reporting" | "invoice"
const order: Stage[] = ["onboarding", "execution", "reporting", "invoice"]

export function MissionStepper({ stage }: { stage: Stage }) {
  const t = useT()
  const currentIdx = order.indexOf(stage)

  return (
    <div className="flex items-center justify-between gap-1 sm:gap-2">
      {order.map((s, i) => {
        const done = i < currentIdx
        const active = i === currentIdx
        return (
          <div key={s} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-1.5">
              <motion.span
                animate={active ? { scale: [1, 1.08, 1] } : {}}
                transition={{ duration: 1.4, repeat: active ? Infinity : 0 }}
                className={cn(
                  "grid size-8 place-items-center rounded-full text-xs font-bold shadow-card sm:size-9",
                  done
                    ? "bg-brand-gradient text-white"
                    : active
                      ? "bg-brand-gradient text-white ring-4 ring-[rgba(31,59,235,0.18)]"
                      : "bg-[var(--page-alt)] text-ink-3",
                )}
              >
                {done ? <Check className="size-4" strokeWidth={3} /> : i + 1}
              </motion.span>
              <span
                className={cn(
                  "hidden text-[0.7rem] font-semibold sm:block",
                  active ? "text-ink" : "text-ink-3",
                )}
              >
                {t(`sim.stage.${s}` as never)}
              </span>
            </div>
            {i < order.length - 1 && (
              <div className="mx-1 mt-[-1rem] h-0.5 flex-1 overflow-hidden rounded-full bg-[var(--border-strong)] sm:mx-2">
                <motion.div
                  className="h-full bg-brand-gradient"
                  initial={{ width: "0%" }}
                  animate={{ width: done ? "100%" : "0%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
