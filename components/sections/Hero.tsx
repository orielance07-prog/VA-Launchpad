"use client"

import { motion } from "framer-motion"
import { Sparkles, ArrowRight, Star, Flame, Trophy, CheckCircle2 } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"
import { Button } from "@/components/ui/Button"
import { CountUp } from "@/components/ui/CountUp"
import { ProgressBar } from "@/components/ui/ProgressBar"

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero() {
  const t = useT()

  return (
    <section className="relative px-4 pt-32 sm:px-6 lg:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ─ Left ─ */}
        <div>
          <motion.div variants={fade} custom={0} initial="hidden" animate="show">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              style={{ background: "var(--label-bg)", color: "var(--label-text)", borderColor: "var(--label-border)" }}
            >
              <Sparkles className="size-3.5" />
              {t("hero.badge")}
            </span>
          </motion.div>

          <motion.h1
            variants={fade}
            custom={1}
            initial="hidden"
            animate="show"
            className="mt-6 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {t("hero.title1")}{" "}
            <span className="text-gradient">{t("hero.titleHighlight")}</span>
            <motion.span
              aria-hidden
              animate={{ scale: [1, 1.18, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="ml-1 inline-block size-3 rounded-full bg-brand-gradient align-[0.05em] shadow-glow-violet sm:size-4"
            />
          </motion.h1>

          <motion.p
            variants={fade}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            variants={fade}
            custom={3}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button href="/assessment" size="lg">
              {t("hero.ctaPrimary")} <ArrowRight className="size-4" />
            </Button>
            <Button href="/simulation" size="lg" variant="secondary">
              {t("hero.ctaSecondary")}
            </Button>

            {/* Hand-drawn "nudge it"-style annotation pointing at the primary CTA */}
            <span aria-hidden className="hidden items-center gap-1 self-center sm:flex">
              <svg width="50" height="34" viewBox="0 0 50 34" fill="none" className="-mt-3 text-[var(--brand)]">
                <path d="M47 5 C33 3 14 7 6 26" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M6 26 L15 23 M6 26 L9 17" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-hand -rotate-3 text-2xl font-semibold text-[var(--brand)]">start here!</span>
            </span>
          </motion.div>

          <motion.div
            variants={fade}
            custom={4}
            initial="hidden"
            animate="show"
            className="mt-12"
          >
            <div className="grid max-w-lg grid-cols-3 gap-6">
              {[
                { value: 12400, suffix: "+", label: t("hero.stat1") },
                { value: 140, suffix: "+", label: t("hero.stat2") },
                { value: 73, suffix: "%", label: t("hero.stat3") },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-ink-3">{s.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink-3">
              <CheckCircle2 className="size-3 text-[var(--teal)]" />
              Verified via member survey · updated quarterly
            </p>
          </motion.div>
        </div>

        {/* ─ Right: floating HUD preview ─ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <HeroHud />
        </motion.div>
      </div>
    </section>
  )
}

function HeroHud() {
  return (
    <div className="relative mx-auto max-w-md">
      {/* main mission card */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass rounded-3xl p-5 shadow-float"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-brand-gradient text-sm font-bold text-white">
              BN
            </span>
            <div>
              <div className="text-sm font-bold">Bella Navarro</div>
              <div className="text-xs text-ink-3">Boutique founder</div>
            </div>
          </div>
          <span className="rounded-full bg-[rgba(245,158,11,0.16)] px-2.5 py-1 text-[0.7rem] font-bold text-[var(--amber)]">
            LIVE
          </span>
        </div>

        <div className="mt-4 rounded-2xl bg-[var(--page-alt)] p-3.5 text-sm text-ink-2">
          “There's an angry customer and an order that never shipped. Can you handle it? 🙏”
        </div>

        <div className="mt-4 space-y-2">
          {[
            { label: "Reply to Karen", done: true },
            { label: "Fulfill order #1042", done: true },
            { label: "Update the board", done: false },
          ].map((o) => (
            <div key={o.label} className="flex items-center gap-2.5 text-sm">
              <CheckCircle2
                className={`size-4 ${o.done ? "text-[var(--teal)]" : "text-ink-3"}`}
                fill={o.done ? "currentColor" : "none"}
              />
              <span className={o.done ? "text-ink-2 line-through" : "text-ink"}>{o.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-ink-2">Mission XP</span>
            <span className="font-bold text-[var(--violet)]">+320 XP</span>
          </div>
          <ProgressBar value={66} height={8} />
        </div>
      </motion.div>

      {/* floating level badge */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-6 top-10 hidden glass rounded-2xl px-3.5 py-3 shadow-card sm:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-warm-gradient text-white">
            <Trophy className="size-4" />
          </span>
          <div>
            <div className="text-xs text-ink-3">Level</div>
            <div className="text-lg font-extrabold leading-none">7</div>
          </div>
        </div>
      </motion.div>

      {/* floating streak */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 bottom-16 hidden glass rounded-2xl px-3.5 py-3 shadow-card sm:block"
      >
        <div className="flex items-center gap-2">
          <Flame className="size-5 text-[var(--streak)]" />
          <div>
            <div className="text-lg font-extrabold leading-none">12</div>
            <div className="text-[0.65rem] text-ink-3">day streak</div>
          </div>
        </div>
      </motion.div>

      {/* floating rating */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-5 left-10 hidden items-center gap-1 glass rounded-full px-3 py-2 shadow-card sm:flex"
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-3.5 text-[var(--amber)]" fill="currentColor" />
        ))}
        <span className="ml-1 text-xs font-bold">5.0</span>
      </motion.div>
    </div>
  )
}
