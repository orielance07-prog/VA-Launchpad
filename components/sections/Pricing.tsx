"use client"

import { motion } from "framer-motion"
import { Check, Sparkles } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Button } from "@/components/ui/Button"
import { plans } from "@/lib/data/pricing"
import { cn } from "@/lib/utils"

export function Pricing() {
  const t = useT()

  return (
    <section id="pricing" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>{t("pricing.label")}</SectionLabel>
          <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {t("pricing.title")}
          </h2>
          <p className="mt-4 text-lg text-ink-2">{t("pricing.subtitle")}</p>
        </div>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              className={cn(
                "relative flex flex-col rounded-3xl p-7 shadow-card",
                plan.popular
                  ? "border-gradient lg:-mt-4 lg:mb-0 shadow-float"
                  : "glass",
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-gradient px-3.5 py-1 text-xs font-bold text-white shadow-card">
                  <Sparkles className="size-3.5" /> {t("pricing.popular")}
                </span>
              )}

              <h3 className="text-lg font-bold tracking-tight">{plan.name}</h3>
              <p className="mt-1.5 text-sm text-ink-2">{plan.blurb}</p>

              <div className="mt-5 flex items-end gap-1">
                <span className="text-4xl font-extrabold tracking-tight">
                  {plan.price === 0 ? "Free" : `₱${plan.price}`}
                </span>
                {plan.price > 0 && (
                  <span className="mb-1 text-sm text-ink-3">{t("pricing.perMonth")}</span>
                )}
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[rgba(31,59,235,0.14)] text-[var(--emerald-dk)]">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    <span className="text-ink-2">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Button
                  href="/dashboard"
                  variant={plan.popular ? "primary" : "secondary"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
