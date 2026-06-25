"use client"

import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, CheckCircle2, Circle, Clock, Target, CalendarClock, Sparkles, Star, Trophy, FileText, Award, Share2, Copy, Check } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"
import { Button } from "@/components/ui/Button"
import { XPBar } from "@/components/game/XPBar"
import { MissionStepper, type Stage } from "@/components/simulation/MissionStepper"
import { CountdownTimer } from "@/components/simulation/CountdownTimer"
import { ClientChat } from "@/components/simulation/ClientChat"
import { ToolPanel } from "@/components/simulation/tools/ToolPanel"
import { InvoiceCard } from "@/components/simulation/InvoiceCard"
import { Confetti } from "@/components/effects/Confetti"
import { getMission, type Mission, type ToolAction } from "@/lib/data/missions"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import { defaultPlayer } from "@/lib/data/player"
import { cn, formatNumber } from "@/lib/utils"

export default function SimulationPage() {
  return (
    <Suspense fallback={<div className="grid min-h-[60vh] place-items-center pt-24 text-ink-3">Loading mission…</div>}>
      <SimulationInner />
    </Suspense>
  )
}

function SimulationInner() {
  const t = useT()
  const params = useSearchParams()
  const mission = useMemo(() => getMission(params.get("mission")), [params])

  const [stage, setStage] = useState<Stage>("onboarding")
  const [chatDone, setChatDone] = useState(false)
  const [chatScore, setChatScore] = useState({ score: 0, max: 6 })
  const [actions, setActions] = useState<Set<ToolAction>>(new Set())

  const [progress, setProgress] = useLocalStorage("va-launchpad-progress", {
    level: defaultPlayer.level,
    xp: defaultPlayer.xp,
    xpToNext: defaultPlayer.xpToNext,
  })

  const completed: Record<ToolAction, boolean> = {
    reply: actions.has("reply"),
    fulfill: actions.has("fulfill"),
    board: actions.has("board"),
    sheet: actions.has("sheet"),
  }
  const satisfied = (o: Mission["objectives"][number]) => (o.via === "chat" ? chatDone : actions.has(o.via.action))
  const doneCount = mission.objectives.filter(satisfied).length
  const allDone = doneCount === mission.objectives.length

  function addAction(a: ToolAction) {
    setActions((prev) => (prev.has(a) ? prev : new Set(prev).add(a)))
  }

  return (
    <div className="px-4 pb-20 pt-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-col gap-4 rounded-3xl glass p-4 shadow-card sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-ink">
              <ArrowLeft className="size-4" /> Dashboard
            </Link>
            <div className="hidden sm:block">
              <XPBar level={progress.level} xp={progress.xp} xpToNext={progress.xpToNext} compact />
            </div>
            {stage === "execution" && <CountdownTimer seconds={300} running />}
          </div>
          <MissionStepper stage={stage} />
        </div>

        <AnimatePresence mode="wait">
          {stage === "onboarding" && (
            <motion.div key="onboarding" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Onboarding mission={mission} onAccept={() => setStage("execution")} />
            </motion.div>
          )}

          {stage === "execution" && (
            <motion.div key="execution" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="mb-4 rounded-3xl glass p-4 shadow-card">
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-bold"><Target className="size-4 text-[var(--emerald-dk)]" /> Objectives</span>
                  <span className="text-xs font-semibold text-ink-2">{doneCount}/{mission.objectives.length} complete</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {mission.objectives.map((o) => {
                    const done = satisfied(o)
                    return (
                      <div key={o.id} className={cn("flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors", done ? "bg-[rgba(31,59,235,0.08)]" : "bg-[var(--page-alt)]")}>
                        {done ? <CheckCircle2 className="size-4 shrink-0 text-[var(--emerald)]" /> : <Circle className="size-4 shrink-0 text-ink-3" />}
                        <span className={done ? "text-ink-2 line-through" : "text-ink"}>{o.label}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="h-[62vh] min-h-[480px] overflow-hidden rounded-3xl glass shadow-card lg:h-[70vh]">
                  <ClientChat mission={mission} onComplete={(score, max) => { setChatDone(true); setChatScore({ score, max }) }} />
                </div>
                <div className="h-[62vh] min-h-[480px] lg:h-[70vh]">
                  <ToolPanel tools={mission.tools} data={mission.data} completed={completed} onAction={addAction} />
                </div>
              </div>

              <div className="mt-5 flex flex-col items-center gap-2">
                <Button size="lg" disabled={!allDone} onClick={() => setStage("reporting")}>Continue to reporting</Button>
                {!allDone && <p className="text-xs text-ink-3">Finish all objectives — brief {mission.client.name.split(" ")[0]} and use the tools.</p>}
              </div>
            </motion.div>
          )}

          {stage === "reporting" && (
            <motion.div key="reporting" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <Reporting mission={mission} onSubmit={() => setStage("invoice")} />
            </motion.div>
          )}

          {stage === "invoice" && (
            <motion.div key="invoice" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Reward mission={mission} chatScore={chatScore} progress={progress} setProgress={setProgress} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ─────────────────────────  Onboarding  ───────────────────────── */

function Onboarding({ mission, onAccept }: { mission: Mission; onAccept: () => void }) {
  const t = useT()
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
      <div className="rounded-3xl border-gradient p-6 shadow-card">
        <div className="flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-gradient text-lg font-bold text-white shadow-card">{mission.client.avatar}</span>
          <div>
            <div className="text-lg font-bold">{mission.client.name}</div>
            <div className="text-sm text-ink-3">{mission.client.business}</div>
          </div>
        </div>
        <div className="mt-5 space-y-3 text-sm">
          <div>
            <div className="text-[0.7rem] uppercase tracking-wide text-ink-3">{t("sim.personality")}</div>
            <div className="font-semibold">{mission.client.personality}</div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {mission.client.traits.map((tr) => (
              <span key={tr} className="rounded-full bg-[var(--page-alt)] px-2.5 py-1 text-[0.7rem] font-medium text-ink-2">{tr}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl glass p-6 shadow-card">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[rgba(31,59,235,0.12)] px-2.5 py-1 text-xs font-bold text-[var(--emerald-dk)]">{mission.niche}</span>
          <span className="rounded-full bg-[rgba(99,102,241,0.12)] px-2.5 py-1 text-xs font-bold text-[var(--violet)]">{mission.difficulty}</span>
          <span className="flex items-center gap-1 rounded-full bg-[var(--page-alt)] px-2.5 py-1 text-xs font-semibold text-ink-2"><Clock className="size-3" /> ~{mission.durationMin} min</span>
          <span className="ml-auto flex items-center gap-1 rounded-full bg-warm-gradient px-3 py-1 text-xs font-bold text-white"><Sparkles className="size-3" /> +{mission.xpReward} XP</span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight">{mission.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-2">{mission.brief}</p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-sm font-bold"><Target className="size-4 text-[var(--emerald-dk)]" /> {t("sim.deliverables")}</div>
            <ul className="space-y-1.5">
              {mission.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm text-ink-2"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--emerald)]" />{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-sm font-bold"><CalendarClock className="size-4 text-[var(--amber)]" /> {t("sim.deadline")}</div>
            <div className="rounded-2xl bg-[rgba(245,158,11,0.1)] px-3.5 py-2.5 text-sm font-semibold text-[var(--amber)]">{mission.deadline}</div>
          </div>
        </div>

        <div className="mt-6">
          <Button size="lg" onClick={onAccept} className="w-full sm:w-auto">{t("sim.accept")} →</Button>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────  Reporting  ───────────────────────── */

function Reporting({ mission, onSubmit }: { mission: Mission; onSubmit: () => void }) {
  const t = useT()
  const prefilled = useMemo(
    () =>
      `End-of-day report — ${mission.client.business.split(" — ")[0]}\n\n` +
      mission.deliverables.map((d) => `• ${d} — done.`).join("\n") +
      `\n\nClient: ${mission.client.name} (${mission.client.personality}). Status: handled and on track.\nNext: I'll keep monitoring and flag anything that needs your input.`,
    [mission],
  )
  const [report, setReport] = useState(prefilled)

  return (
    <div className="mx-auto max-w-2xl rounded-3xl glass p-6 shadow-card sm:p-8">
      <div className="flex items-center gap-2.5">
        <span className="grid size-10 place-items-center rounded-2xl bg-brand-gradient text-white shadow-card"><FileText className="size-5" /></span>
        <div>
          <h2 className="text-lg font-bold">End-of-day report</h2>
          <p className="text-sm text-ink-3">Summarize the day for {mission.client.name.split(" ")[0]} before you invoice.</p>
        </div>
      </div>
      <textarea value={report} onChange={(e) => setReport(e.target.value)} rows={12} className="mt-5 w-full resize-none rounded-2xl border border-[var(--border-md)] bg-[var(--card)] p-4 text-sm leading-relaxed text-ink outline-none focus:border-[var(--emerald)]" />
      <div className="mt-5 flex justify-end">
        <Button size="lg" onClick={onSubmit}>{t("sim.submitReport")} →</Button>
      </div>
    </div>
  )
}

/* ─────────────────────────  Reward  ───────────────────────── */

function Reward({
  mission,
  chatScore,
  progress,
  setProgress,
}: {
  mission: Mission
  chatScore: { score: number; max: number }
  progress: { level: number; xp: number; xpToNext: number }
  setProgress: (v: { level: number; xp: number; xpToNext: number }) => void
}) {
  const t = useT()
  const applied = useRef(false)
  const [leveledUp, setLeveledUp] = useState(false)
  const stars = Math.max(3, Math.round((chatScore.score / chatScore.max) * 5))

  useEffect(() => {
    if (applied.current) return
    applied.current = true
    let { level, xp, xpToNext } = progress
    xp += mission.xpReward
    let didLevel = false
    while (xp >= xpToNext) {
      xp -= xpToNext
      level += 1
      xpToNext = Math.round(xpToNext * 1.15)
      didLevel = true
    }
    setProgress({ level, xp, xpToNext })
    if (didLevel) setLeveledUp(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="relative">
      <Confetti />
      <div className="mx-auto max-w-2xl text-center">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 220, damping: 16 }} className="mx-auto grid size-20 place-items-center rounded-3xl bg-brand-gradient text-white shadow-float">
          <Trophy className="size-10" />
        </motion.div>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">{t("sim.reward.title")}</h1>

        <div className="mt-3 flex items-center justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span key={i} initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 300 }}>
              <Star className={cn("size-7", i < stars ? "text-[var(--amber)]" : "text-ink-3")} fill={i < stars ? "currentColor" : "none"} />
            </motion.span>
          ))}
        </div>
        <p className="mt-2 text-sm text-ink-2">{mission.client.name.split(" ")[0]} rated your work {stars}.0 — they'd rehire you.</p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <motion.span initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="inline-flex items-center gap-2 rounded-2xl bg-warm-gradient px-4 py-2.5 text-sm font-bold text-white shadow-card">
            <Sparkles className="size-4" /> +{formatNumber(mission.xpReward)} XP
          </motion.span>
          {leveledUp && (
            <motion.span initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.65 }} className="inline-flex items-center gap-2 rounded-2xl bg-brand-gradient px-4 py-2.5 text-sm font-bold text-white shadow-card">
              <Trophy className="size-4" /> Level up! → Lv {progress.level}
            </motion.span>
          )}
          <motion.span initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }} className="inline-flex items-center gap-2 rounded-2xl glass px-4 py-2.5 text-sm font-bold text-ink shadow-card">
            🏆 Portfolio piece added
          </motion.span>
        </div>

        <div className="mt-9"><InvoiceCard mission={mission} /></div>

        {/* Certificate */}
        <Certificate mission={mission} stars={stars} />

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/dashboard" size="lg">{t("sim.reward.addPortfolio")}</Button>
          <Button href="/leaderboard" size="lg" variant="secondary">View Leaderboard</Button>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────  Certificate  ───────────────────────── */

function Certificate({ mission, stars }: { mission: Mission; stars: number }) {
  const [copied, setCopied] = useState(false)
  const date = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" })

  function copyLink() {
    navigator.clipboard.writeText("https://valaunchpad.ph/leaderboard").then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.0, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mt-10 mx-auto max-w-lg"
    >
      <div className="rounded-3xl border-2 border-[var(--border-strong)] bg-[var(--card)] p-7 shadow-float text-center relative overflow-hidden">
        {/* decorative corner lines */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-0 size-10 border-l-2 border-t-2 border-[var(--emerald)] rounded-tl-2xl opacity-40" />
          <div className="absolute right-0 top-0 size-10 border-r-2 border-t-2 border-[var(--emerald)] rounded-tr-2xl opacity-40" />
          <div className="absolute bottom-0 left-0 size-10 border-b-2 border-l-2 border-[var(--emerald)] rounded-bl-2xl opacity-40" />
          <div className="absolute bottom-0 right-0 size-10 border-b-2 border-r-2 border-[var(--emerald)] rounded-br-2xl opacity-40" />
        </div>

        <div className="flex items-center justify-center gap-2 mb-1">
          <div className="h-px flex-1 bg-[var(--border)]" />
          <Award className="size-5 text-[var(--emerald)]" />
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <p className="text-[10px] uppercase tracking-[0.18em] font-bold text-ink-3 mt-2">Certificate of Completion</p>
        <p className="mt-4 text-sm text-ink-2">This certifies that</p>
        <p className="mt-1 text-xl font-extrabold tracking-tight text-ink">You</p>
        <p className="mt-2 text-sm text-ink-2">
          successfully completed the mission
        </p>
        <p className="mt-1 font-bold text-[var(--emerald)]">{mission.title}</p>

        <div className="mt-4 flex items-center justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn("size-4", i < stars ? "text-[var(--amber)]" : "text-ink-3")}
              fill={i < stars ? "currentColor" : "none"}
            />
          ))}
          <span className="ml-1.5 text-xs font-semibold text-ink-2">{stars}.0 / 5.0</span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <div className="text-left">
            <p className="text-[10px] text-ink-3 uppercase tracking-wide">Issued by</p>
            <p className="text-xs font-bold">Shena Mae Pacheco</p>
            <p className="text-[10px] text-ink-3">Founder, VA Launchpad</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-ink-3 uppercase tracking-wide">Date</p>
            <p className="text-xs font-bold">{date}</p>
            <p className="text-[10px] text-ink-3">{mission.niche}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button
          onClick={copyLink}
          className="inline-flex items-center gap-2 rounded-xl glass border border-[var(--border-md)] px-4 py-2 text-xs font-semibold text-ink-2 transition-colors hover:text-ink"
        >
          {copied ? <Check className="size-3.5 text-[var(--emerald)]" /> : <Copy className="size-3.5" />}
          {copied ? "Copied!" : "Copy share link"}
        </button>
        <button
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: "VA Launchpad Certificate", text: `I just completed "${mission.title}" on VA Launchpad — ${stars}/5 stars!`, url: "https://valaunchpad.ph/leaderboard" })
            } else {
              copyLink()
            }
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-4 py-2 text-xs font-semibold text-white shadow-card"
        >
          <Share2 className="size-3.5" />
          Share certificate
        </button>
      </div>
    </motion.div>
  )
}
