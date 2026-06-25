"use client"

import { motion } from "framer-motion"
import { ArrowRight, Rocket } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"
import { Button } from "@/components/ui/Button"

export function CTASection() {
  const t = useT()

  return (
    <section className="relative px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] p-10 text-center shadow-float sm:p-16"
        >
          {/* gradient bg */}
          <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-95" />
          <div
            className="absolute inset-0 -z-10 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4), transparent 40%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.25), transparent 40%)",
            }}
          />

          <span className="inline-grid size-14 place-items-center rounded-2xl bg-white/20 text-white backdrop-blur">
            <Rocket className="size-7" />
          </span>
          <h2 className="mt-6 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t("cta.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-white/85">
            {t("cta.subtitle")}
          </p>
          <div className="mt-8 flex justify-center">
            <Button
              href="/simulation"
              size="lg"
              className="bg-white !text-[#0B1220] hover:!brightness-95"
            >
              {t("cta.button")} <ArrowRight className="size-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
