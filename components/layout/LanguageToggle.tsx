"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/components/providers/LanguageProvider"
import { cn } from "@/lib/utils"

const options = [
  { code: "en", label: "EN" },
  { code: "tl", label: "TL" },
] as const

export function LanguageToggle() {
  const { lang, setLang } = useLanguage()

  return (
    <div className="relative inline-flex items-center rounded-full border border-[var(--border-md)] glass p-0.5 text-xs font-bold">
      {options.map((o) => {
        const active = lang === o.code
        return (
          <button
            key={o.code}
            onClick={() => setLang(o.code)}
            className={cn(
              "relative z-10 rounded-full px-2.5 py-1 transition-colors cursor-pointer",
              active ? "text-white" : "text-ink-3 hover:text-ink-2",
            )}
            aria-label={`Switch to ${o.label}`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 -z-10 rounded-full bg-brand-gradient"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
