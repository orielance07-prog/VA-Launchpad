"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, ArrowRight, ArrowLeft, Loader2, Trophy } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { ProgressBar } from "@/components/ui/ProgressBar"
import { useAIStatus } from "@/hooks/useAIStatus"
import { niches } from "@/lib/data/niches"
import { cn } from "@/lib/utils"

type Weights = Record<string, number>
type Option = { label: string; weights: Weights }
type Question = { q: string; sub: string; options: Option[] }

const questions: Question[] = [
  {
    q: "What kind of work energizes you most?",
    sub: "Pick the one that feels most like 'you'.",
    options: [
      { label: "Helping customers and smoothing things over", weights: { ecommerce: 3, healthcare: 2, "real-estate": 1 } },
      { label: "Organizing chaos into clean systems", weights: { executive: 3, bookkeeping: 2, legal: 1 } },
      { label: "Creating content and growing an audience", weights: { "social-media": 3, ecommerce: 1 } },
      { label: "Working with numbers and getting them exact", weights: { bookkeeping: 3, legal: 1 } },
    ],
  },
  {
    q: "How do you feel about deadlines and pressure?",
    sub: "Be honest — it shapes your match.",
    options: [
      { label: "I thrive under fast, high-volume pressure", weights: { ecommerce: 2, executive: 2, "social-media": 1 } },
      { label: "I prefer steady, detail-heavy focus", weights: { bookkeeping: 3, legal: 2, healthcare: 1 } },
      { label: "I like a mix of both", weights: { "real-estate": 2, executive: 1, ecommerce: 1 } },
    ],
  },
  {
    q: "Which tools are you most excited to master?",
    sub: "Don't worry if you haven't used them yet.",
    options: [
      { label: "Shopify, order systems, support inboxes", weights: { ecommerce: 3 } },
      { label: "CRMs, calendars, listing portals", weights: { "real-estate": 3, executive: 1 } },
      { label: "Canva, schedulers, analytics", weights: { "social-media": 3 } },
      { label: "QuickBooks, spreadsheets, invoicing", weights: { bookkeeping: 3 } },
    ],
  },
  {
    q: "What environment do you want to work in?",
    sub: "Your ideal client world.",
    options: [
      { label: "Fast-moving online stores", weights: { ecommerce: 3, "social-media": 1 } },
      { label: "Busy founders and executives", weights: { executive: 3 } },
      { label: "Clinics and care providers", weights: { healthcare: 3 } },
      { label: "Law firms and formal processes", weights: { legal: 3 } },
    ],
  },
  {
    q: "Pick a compliment you'd love to hear from a client.",
    sub: "Last one!",
    options: [
      { label: "'You saved the sale and kept them happy.'", weights: { ecommerce: 3, "real-estate": 1 } },
      { label: "'My inbox and calendar have never been calmer.'", weights: { executive: 3 } },
      { label: "'Our engagement has never been higher.'", weights: { "social-media": 3 } },
      { label: "'The books are spotless and on time.'", weights: { bookkeeping: 3, legal: 1 } },
    ],
  },
]

type Phase = "quiz" | "analyzing" | "result"
type Ranked = { id: string; score: number }[]
type Result = { ranked: Ranked; topId: string; reasoning?: string; path?: string[] }

export default function AssessmentPage() {
  const ai = useAIStatus()
  const [phase, setPhase] = useState<Phase>("quiz")
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState<Weights>({})
  const [picked, setPicked] = useState<{ question: string; answer: string }[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [result, setResult] = useState<Result | null>(null)

  function localResult(finalScores: Weights): Result {
    const ranked = niches
      .map((n) => ({ id: n.id, score: finalScores[n.id] ?? 0 }))
      .sort((a, b) => b.score - a.score)
    const max = Math.max(...ranked.map((r) => r.score), 1)
    return { ranked: ranked.map((r) => ({ id: r.id, score: Math.round((r.score / max) * 100) })), topId: ranked[0].id }
  }

  async function finish(finalScores: Weights, answers: { question: string; answer: string }[]) {
    setPhase("analyzing")
    if (ai) {
      try {
        const res = await fetch("/api/assessment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers }),
        })
        if (res.ok) {
          const d = await res.json()
          const ranked: Ranked = (d.confidence ?? [])
            .map((c: { nicheId: string; score: number }) => ({ id: c.nicheId, score: c.score }))
            .sort((a: { score: number }, b: { score: number }) => b.score - a.score)
          if (ranked.length && d.nicheId) {
            setResult({ ranked, topId: d.nicheId, reasoning: d.reasoning, path: d.path })
            setTimeout(() => setPhase("result"), 1400)
            return
          }
        }
      } catch {
        /* fall through to local */
      }
    }
    setResult(localResult(finalScores))
    setTimeout(() => setPhase("result"), ai ? 1400 : 2000)
  }

  function choose(optIdx: number) {
    setSelected(optIdx)
    const opt = questions[step].options[optIdx]
    const nextScores = { ...scores }
    for (const [k, v] of Object.entries(opt.weights)) nextScores[k] = (nextScores[k] ?? 0) + v
    setScores(nextScores)
    const nextPicked = [...picked, { question: questions[step].q, answer: opt.label }]
    setPicked(nextPicked)

    setTimeout(() => {
      if (step < questions.length - 1) {
        setStep((s) => s + 1)
        setSelected(null)
      } else {
        finish(nextScores, nextPicked)
      }
    }, 280)
  }

  const pct = ((step + (selected !== null ? 1 : 0)) / questions.length) * 100

  return (
    <div className="px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold" style={{ background: "var(--label-bg)", color: "var(--label-text)", borderColor: "var(--label-border)" }}>
            <Sparkles className="size-3.5" /> AI Niche Assessment {ai ? "· live" : ""}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Find the niche where you'll <span className="text-gradient">earn fastest</span>
          </h1>
        </div>

        <AnimatePresence mode="wait">
          {phase === "quiz" && (
            <motion.div key={`q-${step}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
              <div className="mb-5">
                <div className="mb-2 flex justify-between text-xs font-semibold text-ink-2">
                  <span>Question {step + 1} of {questions.length}</span>
                  <span>{Math.round(pct)}%</span>
                </div>
                <ProgressBar value={pct} height={8} showShimmer={false} />
              </div>

              <div className="rounded-3xl glass p-6 shadow-card sm:p-7">
                <h2 className="text-xl font-bold tracking-tight">{questions[step].q}</h2>
                <p className="mt-1 text-sm text-ink-3">{questions[step].sub}</p>
                <div className="mt-5 space-y-2.5">
                  {questions[step].options.map((o, i) => (
                    <button key={i} onClick={() => choose(i)} className={cn("flex w-full items-center gap-3 rounded-2xl border p-4 text-left text-sm font-medium transition-all cursor-pointer", selected === i ? "border-[var(--emerald)] bg-[rgba(31,59,235,0.08)]" : "border-[var(--border-md)] bg-[var(--card)] hover:-translate-y-0.5 hover:border-[var(--emerald)] hover:shadow-card")}>
                      <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border text-xs font-bold", selected === i ? "border-[var(--emerald)] bg-[var(--emerald)] text-white" : "border-[var(--border-strong)] text-ink-3")}>{String.fromCharCode(65 + i)}</span>
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              {step > 0 && (
                <button onClick={() => { setStep((s) => s - 1); setSelected(null) }} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-ink cursor-pointer">
                  <ArrowLeft className="size-4" /> Previous
                </button>
              )}
            </motion.div>
          )}

          {phase === "analyzing" && (
            <motion.div key="analyzing" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="rounded-3xl glass p-12 text-center shadow-card">
              <Loader2 className="mx-auto size-10 animate-spin text-[var(--emerald-dk)]" />
              <h2 className="mt-5 text-lg font-bold">{ai ? "Claude is analyzing your strengths…" : "Analyzing your strengths…"}</h2>
              <div className="mx-auto mt-4 max-w-xs space-y-2 text-left text-sm text-ink-3">
                {["Matching against 7 niches", "Weighing demand & pay", "Building your learning path"].map((s, i) => (
                  <motion.div key={s} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.4 }} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-[var(--emerald)]" /> {s}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === "result" && result && <ResultView result={result} live={!!ai} />}
        </AnimatePresence>
      </div>
    </div>
  )
}

function ResultView({ result, live }: { result: Result; live: boolean }) {
  const byId = (id: string) => niches.find((n) => n.id === id)!
  const top = byId(result.topId)

  return (
    <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="overflow-hidden rounded-3xl border-gradient p-7 text-center shadow-float">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-warm-gradient px-3 py-1 text-xs font-bold text-white"><Trophy className="size-3.5" /> Your best-fit niche</span>
        <div className="mt-4 flex justify-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-brand-gradient text-white shadow-float"><top.icon className="size-8" /></span>
        </div>
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight">{top.name}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-2">{result.reasoning ?? top.tagline}</p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[rgba(31,59,235,0.1)] px-3 py-1 text-sm font-bold text-[var(--emerald-dk)]">{top.payRange}/mo · {top.demand} demand</div>
      </div>

      {result.path && result.path.length > 0 && (
        <div className="mt-4 rounded-3xl glass p-6 shadow-card">
          <h3 className="mb-3 text-sm font-bold tracking-tight">{live ? "Your AI-recommended learning path" : "Recommended first steps"}</h3>
          <ol className="space-y-2">
            {result.path.map((stepText, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-gradient text-xs font-bold text-white">{i + 1}</span>
                <span className="text-ink-2">{stepText}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="mt-4 rounded-3xl glass p-6 shadow-card">
        <h3 className="mb-4 text-sm font-bold tracking-tight">Match confidence across all niches</h3>
        <div className="space-y-3">
          {result.ranked.map((r, i) => {
            const n = byId(r.id)
            return (
              <div key={r.id}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium"><n.icon className="size-4 text-ink-2" /> {n.name}</span>
                  <span className="font-bold text-ink-2">{r.score}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--xp-track)]">
                  <motion.div className="h-full rounded-full bg-brand-gradient" initial={{ width: 0 }} animate={{ width: `${r.score}%` }} transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button href="/simulation" size="lg">Start a {top.name} mission <ArrowRight className="size-4" /></Button>
        <Button href="/dashboard" size="lg" variant="secondary">Go to dashboard</Button>
      </div>
    </motion.div>
  )
}
