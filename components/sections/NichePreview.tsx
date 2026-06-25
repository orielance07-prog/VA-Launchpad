"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useT } from "@/components/providers/LanguageProvider"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { niches, type Niche } from "@/lib/data/niches"
import { cn } from "@/lib/utils"

const toneGrad: Record<Niche["tone"], string> = {
  emerald: "from-[#1F3BEB] to-[#4F6BFF]",
  violet: "from-[#6366F1] to-[#8B8BFF]",
  amber: "from-[#0EA5E9] to-[#38BDF8]",
}

export function NichePreview() {
  const t = useT()

  return (
    <section id="niches" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>{t("niches.label")}</SectionLabel>
          <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {t("niches.title")}
          </h2>
          <p className="mt-4 text-lg text-ink-2">{t("niches.subtitle")}</p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {niches.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 3) * 0.06, duration: 0.5 }}
            >
              <Link
                href="/assessment"
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass p-6 shadow-card transition-all hover:-translate-y-1.5 hover:shadow-float"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={cn(
                      "inline-grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-card",
                      toneGrad[n.tone],
                    )}
                  >
                    <n.icon className="size-6" />
                  </div>
                  <span className="flex items-center gap-1 rounded-full bg-[rgba(31,59,235,0.1)] px-2.5 py-1 text-[0.7rem] font-bold text-[var(--emerald-dk)]">
                    <TrendingUp className="size-3" /> {n.demand}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight">{n.name}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-2">{n.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {n.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-[var(--page-alt)] px-2.5 py-1 text-[0.7rem] font-medium text-ink-2"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <div>
                    <div className="text-[0.7rem] text-ink-3">Typical pay</div>
                    <div className="text-sm font-bold">{n.payRange}/mo</div>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-semibold text-[var(--emerald-dk)] transition-transform group-hover:translate-x-0.5">
                    {t("niches.cta")} <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
