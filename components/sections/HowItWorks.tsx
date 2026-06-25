"use client"

import { motion } from "framer-motion"
import { ClipboardList, Wrench, FileBarChart, Receipt } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"
import { SectionLabel } from "@/components/ui/SectionLabel"

const icons = [ClipboardList, Wrench, FileBarChart, Receipt]
const tones = [
  "from-[#1F3BEB] to-[#4F6BFF]",
  "from-[#6366F1] to-[#8B8BFF]",
  "from-[#3B82F6] to-[#60A5FA]",
  "from-[#0EA5E9] to-[#38BDF8]",
]

export function HowItWorks() {
  const t = useT()
  const steps = [1, 2, 3, 4].map((n, i) => ({
    n,
    icon: icons[i],
    tone: tones[i],
    title: t(`how.step${n}.title` as never),
    desc: t(`how.step${n}.desc` as never),
  }))

  return (
    <section id="how" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>{t("how.label")}</SectionLabel>
          <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {t("how.title")}
          </h2>
          <p className="mt-4 text-lg text-ink-2">{t("how.subtitle")}</p>
        </div>

        <div className="relative mt-16">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent lg:block" />

          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative text-center lg:text-left"
              >
                <div className="mx-auto flex justify-center lg:mx-0 lg:justify-start">
                  <span
                    className={`relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${s.tone} text-white shadow-float`}
                  >
                    <s.icon className="size-6" />
                    <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-card text-xs font-extrabold text-ink shadow-card ring-1 ring-[var(--border-md)]">
                      {s.n}
                    </span>
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
