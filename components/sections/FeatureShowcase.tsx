"use client"

import { motion } from "framer-motion"
import { useT } from "@/components/providers/LanguageProvider"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { features, type Feature } from "@/lib/data/features"
import { cn } from "@/lib/utils"

const toneRing: Record<Feature["tone"], string> = {
  emerald: "from-[#1F3BEB] to-[#4F6BFF]",
  violet: "from-[#6366F1] to-[#8B8BFF]",
  amber: "from-[#0EA5E9] to-[#38BDF8]",
}

export function FeatureShowcase() {
  const t = useT()

  return (
    <section id="features" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>{t("features.label")}</SectionLabel>
          <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {t("features.title")}
          </h2>
          <p className="mt-4 text-lg text-ink-2">{t("features.subtitle")}</p>
        </div>

        <div className="mt-14 grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className={cn(
                "group relative overflow-hidden rounded-3xl border-gradient p-6 shadow-card",
                f.span && "sm:col-span-2 lg:col-span-2",
              )}
            >
              {/* glow on hover */}
              <div
                className={cn(
                  "pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30",
                  toneRing[f.tone],
                )}
              />
              <div
                className={cn(
                  "inline-grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-card",
                  toneRing[f.tone],
                )}
              >
                <f.icon className="size-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
