"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Star, Shield, Zap, Clock, Globe, Users, ArrowRight, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { cn } from "@/lib/utils"

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

const profiles = [
  { name: "Mariane dela Cruz", niche: "E-commerce VA", missions: 34, rating: 5.0, streak: 82, location: "Cebu", photo: "https://i.pravatar.cc/80?img=47", available: true },
  { name: "Joshua Ramirez",    niche: "Executive Support", missions: 29, rating: 4.9, streak: 61, location: "Davao", photo: "https://i.pravatar.cc/80?img=12", available: true },
  { name: "Aira Bautista",     niche: "Social Media VA", missions: 27, rating: 4.9, streak: 44, location: "Manila", photo: "https://i.pravatar.cc/80?img=44", available: false },
]

const whyPoints = [
  {
    icon: Shield,
    title: "Simulation-tested, not self-reported",
    body: "Every VA has completed timed client scenarios — Shopify orders, difficult client calls, end-of-day reports — before they ever talk to you.",
  },
  {
    icon: Zap,
    title: "Day-one ready",
    body: "They know how to navigate Shopify, Trello, Gmail, and Google Sheets. No onboarding training. No hand-holding. Just results.",
  },
  {
    icon: Star,
    title: "Verified star ratings",
    body: "Each VA has an AI-scored rating from their simulations — based on responsiveness, accuracy, and professionalism. Not a self-assigned number.",
  },
  {
    icon: Clock,
    title: "Hire in 24 hours",
    body: "Post a role, browse matched profiles, and get your shortlist by next business day. No agencies, no middlemen, no surprise fees.",
  },
]

const niches = [
  { label: "E-commerce & Shopify", icon: "🛍️", count: 340 },
  { label: "Executive & Admin Support", icon: "📋", count: 280 },
  { label: "Social Media Management", icon: "📱", count: 220 },
  { label: "Bookkeeping & Finance", icon: "📊", count: 180 },
  { label: "Real Estate Admin", icon: "🏠", count: 150 },
  { label: "Healthcare Admin", icon: "🏥", count: 120 },
]

const targets = [
  {
    icon: Globe,
    title: "International solopreneurs",
    desc: "Running a business in the US, UK, AUS, or Canada and need reliable VA support without the agency markup? Get matched with a simulation-tested Filipino VA who's ready from day one.",
    tags: ["US / UK / AUS / CA", "₱0 agency fees", "Async-ready"],
  },
  {
    icon: Users,
    title: "Filipino agencies & studios",
    desc: "Scaling your team? Every VA on the platform has a verified niche score and mission history. Stop guessing at resumes — see exactly what they can handle before you hire.",
    tags: ["Niche-verified", "Volume matching", "Agency billing"],
  },
]

export default function HirePage() {
  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="relative px-4 pt-32 pb-20 sm:px-6 lg:pt-40">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div variants={fade} custom={0} initial="hidden" animate="show">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold mb-6"
              style={{ background: "var(--label-bg)", color: "var(--label-text)", borderColor: "var(--label-border)" }}
            >
              <Briefcase className="size-3.5" />
              For employers
            </span>
          </motion.div>

          <motion.h1
            variants={fade}
            custom={1}
            initial="hidden"
            animate="show"
            className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Stop gambling on{" "}
            <span className="text-gradient">VA resumes</span>
          </motion.h1>

          <motion.p
            variants={fade}
            custom={2}
            initial="hidden"
            animate="show"
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-2"
          >
            Every VA on VA Launchpad has been simulation-tested against real client scenarios before they reach you.
            Browse verified profiles, filter by niche, and hire with confidence — not hope.
          </motion.p>

          <motion.div
            variants={fade}
            custom={3}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button size="lg" href="mailto:hire@valaunchpad.ph">
              Post a role <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="secondary" href="#profiles">
              Browse VA profiles
            </Button>
          </motion.div>

          <motion.div
            variants={fade}
            custom={4}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-ink-3"
          >
            {["No agency fees", "24-hour matching", "Niche-verified profiles", "Cancel anytime"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-[var(--emerald)]" />
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who this is for */}
      <section className="relative px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <SectionLabel>Who it's for</SectionLabel>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Built for solopreneurs{" "}
              <span className="text-gradient">and agencies</span>
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {targets.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="rounded-3xl glass p-8 shadow-card"
              >
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-card">
                  <t.icon className="size-6" />
                </div>
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{t.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[var(--page-alt)] px-3 py-1 text-xs font-semibold text-ink-2">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why simulation-tested */}
      <section className="relative px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <SectionLabel>Why it works</SectionLabel>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              These VAs have already{" "}
              <span className="text-gradient">done the job</span>
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyPoints.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.55 }}
                className="rounded-2xl glass p-6 shadow-card"
              >
                <div className="mb-4 grid size-10 place-items-center rounded-xl bg-[rgba(31,59,235,0.1)]">
                  <p.icon className="size-5 text-[var(--emerald)]" />
                </div>
                <h3 className="font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured VA profiles */}
      <section id="profiles" className="relative px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <SectionLabel>Featured VAs</SectionLabel>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Top-rated VAs{" "}
              <span className="text-gradient">available now</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {profiles.map((va, i) => (
              <motion.div
                key={va.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
                className="relative flex flex-col rounded-3xl glass p-6 shadow-card"
              >
                <div className={cn(
                  "absolute right-4 top-4 rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                  va.available
                    ? "bg-[rgba(31,59,235,0.12)] text-[var(--emerald-dk)]"
                    : "bg-[var(--page-alt)] text-ink-3",
                )}>
                  {va.available ? "Available" : "Booked"}
                </div>
                <img
                  src={va.photo}
                  alt={va.name}
                  className="size-16 rounded-2xl object-cover shadow-card"
                />
                <div className="mt-4">
                  <div className="font-bold">{va.name}</div>
                  <div className="text-sm text-ink-3">{va.niche} · {va.location}</div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { label: "Missions", value: va.missions },
                    { label: "Rating", value: va.rating.toFixed(1) },
                    { label: "Streak", value: `${va.streak}d` },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl bg-[var(--page-alt)] p-2 text-center">
                      <div className="text-sm font-bold">{s.value}</div>
                      <div className="text-[10px] text-ink-3">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 mt-auto pt-4">
                  <Button href="mailto:hire@valaunchpad.ph" size="sm" className="w-full" disabled={!va.available}>
                    {va.available ? "Request intro →" : "Join waitlist →"}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-ink-3">
            These 3 are a preview. Email{" "}
            <a href="mailto:hire@valaunchpad.ph" className="text-[var(--emerald)] hover:underline">
              hire@valaunchpad.ph
            </a>{" "}
            to get your full matched shortlist.
          </p>
        </div>
      </section>

      {/* Niche grid */}
      <section className="relative px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <SectionLabel>Available niches</SectionLabel>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Find the right specialist,{" "}
              <span className="text-gradient">not a generalist</span>
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {niches.map((n, i) => (
              <motion.div
                key={n.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-4 rounded-2xl glass p-5 shadow-card"
              >
                <span className="text-2xl">{n.icon}</span>
                <div className="flex-1">
                  <div className="font-semibold">{n.label}</div>
                  <div className="text-xs text-ink-3">{n.count} trained VAs</div>
                </div>
                <ArrowRight className="size-4 text-ink-3" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl rounded-3xl border-gradient p-10 text-center shadow-float">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to hire your first{" "}
            <span className="text-gradient">simulation-tested VA?</span>
          </h2>
          <p className="mt-4 text-ink-2">
            Email us your requirements and we'll send you 3 matched, pre-screened VA profiles within 24 hours — free.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" href="mailto:hire@valaunchpad.ph">
              Email hire@valaunchpad.ph <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="secondary" href="/leaderboard">
              Browse leaderboard
            </Button>
          </div>
          <p className="mt-4 text-xs text-ink-3">No agencies. No middlemen. Just vetted Filipino VAs. 🇵🇭</p>
        </div>
      </section>

    </div>
  )
}
