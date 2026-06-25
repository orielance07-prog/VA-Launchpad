"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import {
  Calculator,
  FileText,
  ShieldCheck,
  Sparkles,
  Check,
  TrendingUp,
  FileSignature,
} from "lucide-react"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { formatPHP, cn } from "@/lib/utils"

export default function ToolkitPage() {
  return (
    <div className="px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <SectionLabel>Freelancer toolkit</SectionLabel>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Run the <span className="text-gradient">business</span> side like a pro
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-ink-2">
            Price your work, send polished proposals, and screen clients before you commit.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <PricingCalculator />
          <ClientScreening />
        </div>

        <Templates />
      </div>
    </div>
  )
}

/* ─────────────────────────  Pricing calculator  ───────────────────────── */

function PricingCalculator() {
  const [rate, setRate] = useState(550)
  const [hours, setHours] = useState(20)
  const [clients, setClients] = useState(2)

  const monthly = useMemo(() => rate * hours * 4.3, [rate, hours])
  const withClients = monthly // hours assumed total across clients
  const annual = withClients * 12

  const sliders = [
    { label: "Hourly rate", value: rate, set: setRate, min: 300, max: 1500, step: 50, fmt: (v: number) => formatPHP(v) },
    { label: "Billable hours / week", value: hours, set: setHours, min: 5, max: 40, step: 1, fmt: (v: number) => `${v} hrs` },
    { label: "Active clients", value: clients, set: setClients, min: 1, max: 6, step: 1, fmt: (v: number) => `${v}` },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl glass p-6 shadow-card"
    >
      <div className="flex items-center gap-2.5">
        <span className="grid size-10 place-items-center rounded-2xl bg-brand-gradient text-white shadow-card">
          <Calculator className="size-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold">Pricing calculator</h2>
          <p className="text-sm text-ink-3">See your earning potential</p>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {sliders.map((s) => (
          <div key={s.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-ink-2">{s.label}</span>
              <span className="font-bold">{s.fmt(s.value)}</span>
            </div>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={s.value}
              onChange={(e) => s.set(Number(e.target.value))}
              className="w-full accent-[var(--emerald)]"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[var(--page-alt)] p-4">
          <div className="text-xs text-ink-3">Monthly</div>
          <div className="mt-1 text-2xl font-extrabold text-gradient">{formatPHP(Math.round(withClients))}</div>
        </div>
        <div className="rounded-2xl bg-[var(--page-alt)] p-4">
          <div className="flex items-center gap-1 text-xs text-ink-3">
            <TrendingUp className="size-3" /> Annual
          </div>
          <div className="mt-1 text-2xl font-extrabold">{formatPHP(Math.round(annual))}</div>
        </div>
      </div>
      <p className="mt-3 text-xs text-ink-3">
        Tip: most VAs raise rates 20–30% after their first 3 happy clients.
      </p>
    </motion.div>
  )
}

/* ─────────────────────────  Client screening  ───────────────────────── */

const flags = [
  { text: "Clear scope and deliverables", good: true },
  { text: "Realistic budget for the work", good: true },
  { text: "Responsive and respectful in chat", good: true },
  { text: "Wants 'quick favor', won't define scope", good: false },
  { text: "Pushes to start before any contract", good: false },
  { text: "Haggles aggressively on a fair rate", good: false },
]

function ClientScreening() {
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  const score = useMemo(() => {
    let s = 50
    flags.forEach((f, i) => {
      if (checked[i]) s += f.good ? 12 : -16
    })
    return Math.max(0, Math.min(100, s))
  }, [checked])

  const verdict = score >= 70 ? "Green light" : score >= 45 ? "Proceed with care" : "Red flags"
  const verdictTone =
    score >= 70 ? "text-[var(--emerald-dk)]" : score >= 45 ? "text-[var(--amber)]" : "text-red-500"

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl glass p-6 shadow-card"
    >
      <div className="flex items-center gap-2.5">
        <span className="grid size-10 place-items-center rounded-2xl bg-warm-gradient text-white shadow-card">
          <ShieldCheck className="size-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold">Client screening</h2>
          <p className="text-sm text-ink-3">Check what's true of this client</p>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {flags.map((f, i) => (
          <button
            key={i}
            onClick={() => setChecked((c) => ({ ...c, [i]: !c[i] }))}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition-colors cursor-pointer",
              checked[i]
                ? f.good
                  ? "border-[var(--emerald)] bg-[rgba(31,59,235,0.08)]"
                  : "border-red-400 bg-[rgba(239,68,68,0.07)]"
                : "border-[var(--border-md)] bg-[var(--card)] hover:bg-[var(--glass-hover)]",
            )}
          >
            <span
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-md border",
                checked[i]
                  ? f.good
                    ? "border-[var(--emerald)] bg-[var(--emerald)] text-white"
                    : "border-red-400 bg-red-400 text-white"
                  : "border-[var(--border-strong)]",
              )}
            >
              {checked[i] && <Check className="size-3" strokeWidth={3} />}
            </span>
            <span className="flex-1">{f.text}</span>
            <span className={cn("text-xs font-bold", f.good ? "text-[var(--emerald-dk)]" : "text-red-500")}>
              {f.good ? "+" : "–"}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-[var(--page-alt)] p-4">
        <div>
          <div className="text-xs text-ink-3">Client health</div>
          <div className={cn("text-lg font-extrabold", verdictTone)}>{verdict}</div>
        </div>
        <div className="text-3xl font-extrabold tabular-nums">{score}</div>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────  Templates  ───────────────────────── */

const templates = [
  {
    icon: FileText,
    title: "Project proposal",
    tag: "Proposal",
    lines: ["Overview & goals", "Scope of work", "Timeline & milestones", "Investment & terms"],
  },
  {
    icon: FileSignature,
    title: "Service contract",
    tag: "Contract",
    lines: ["Parties & term", "Deliverables", "Payment schedule", "Confidentiality"],
  },
  {
    icon: Sparkles,
    title: "Onboarding welcome",
    tag: "Template",
    lines: ["Warm intro", "How we'll work", "Tools & access", "First-week plan"],
  },
]

function Templates() {
  return (
    <section className="mt-5">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold tracking-tight">
        <FileText className="size-5 text-[var(--violet)]" /> Templates
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {templates.map((tpl, i) => (
          <motion.div
            key={tpl.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group cursor-pointer rounded-3xl glass p-5 shadow-card hover:shadow-float"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-2xl bg-brand-gradient text-white shadow-card">
                <tpl.icon className="size-5" />
              </span>
              <span className="rounded-full bg-[var(--page-alt)] px-2.5 py-1 text-[0.65rem] font-bold text-ink-2">
                {tpl.tag}
              </span>
            </div>
            <h3 className="mt-4 font-bold tracking-tight">{tpl.title}</h3>
            {/* mock doc preview */}
            <div className="mt-3 space-y-2 rounded-2xl bg-[var(--page-alt)] p-3.5">
              {tpl.lines.map((line) => (
                <div key={line} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-[var(--emerald)]" />
                  <span className="text-xs text-ink-2">{line}</span>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full rounded-full border border-[var(--border-md)] py-2 text-sm font-semibold text-ink-2 transition-colors group-hover:border-[var(--emerald)] group-hover:text-ink cursor-pointer">
              Use template
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
