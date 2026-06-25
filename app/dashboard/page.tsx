"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Gem, Target, Trophy, TreePine, Zap, ArrowRight, Lock } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"
import { XPBar } from "@/components/game/XPBar"
import { StreakFlame } from "@/components/game/StreakFlame"
import { SkillTree } from "@/components/game/SkillTree"
import { AchievementCard } from "@/components/game/AchievementCard"
import { CountUp } from "@/components/ui/CountUp"
import { Button } from "@/components/ui/Button"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import { defaultPlayer, activeMissions, type MissionCard } from "@/lib/data/player"
import { achievements } from "@/lib/data/achievements"
import { cn } from "@/lib/utils"

const statusTone: Record<MissionCard["status"], string> = {
  New: "bg-[rgba(31,59,235,0.14)] text-[var(--emerald-dk)]",
  Active: "bg-[rgba(99,102,241,0.14)] text-[var(--violet)]",
  Locked: "bg-[var(--page-alt)] text-ink-3",
}
const cardGrad: Record<MissionCard["tone"], string> = {
  emerald: "from-[#1F3BEB] to-[#4F6BFF]",
  violet: "from-[#6366F1] to-[#8B8BFF]",
  amber: "from-[#0EA5E9] to-[#38BDF8]",
}

export default function DashboardPage() {
  const t = useT()
  const [progress] = useLocalStorage("va-launchpad-progress", {
    level: defaultPlayer.level,
    xp: defaultPlayer.xp,
    xpToNext: defaultPlayer.xpToNext,
  })

  const stats = [
    { icon: Trophy, label: "Missions done", value: 23, tone: "from-[#1F3BEB] to-[#4F6BFF]" },
    { icon: Gem, label: "Gems", value: defaultPlayer.gems, tone: "from-[#6366F1] to-[#8B8BFF]" },
    { icon: Zap, label: "Total XP", value: defaultPlayer.totalXp, tone: "from-[#0EA5E9] to-[#38BDF8]" },
  ]

  return (
    <div className="px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-ink-3">Welcome back 👋</p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {defaultPlayer.name}'s Launchpad
            </h1>
            <p className="mt-1 text-sm text-ink-2">
              Track: <span className="font-semibold text-ink">{defaultPlayer.niche}</span>
            </p>
          </div>
          <Button href="/simulation" size="lg">
            Start a mission <ArrowRight className="size-4" />
          </Button>
        </div>

        {/* top row: XP + streak + stats */}
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <XPBar level={progress.level} xp={progress.xp} xpToNext={progress.xpToNext} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2">
            <StreakFlame days={defaultPlayer.streak} />
            {stats.map((st) => (
              <div key={st.label} className="flex items-center gap-3 rounded-2xl glass p-4 shadow-card">
                <span className={cn("grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-card", st.tone)}>
                  <st.icon className="size-6" />
                </span>
                <div>
                  <div className="text-2xl font-extrabold leading-none">
                    <CountUp to={st.value} />
                  </div>
                  <div className="mt-1 text-xs text-ink-3">{st.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* main grid */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          {/* active missions */}
          <section className="rounded-3xl glass p-5 shadow-card sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <Target className="size-5 text-[var(--emerald-dk)]" />
              <h2 className="text-lg font-bold tracking-tight">Active missions</h2>
            </div>
            <div className="space-y-3">
              {activeMissions.map((m, i) => {
                const locked = m.status === "Locked"
                const Inner = (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className={cn(
                      "group flex items-center gap-4 rounded-2xl border border-[var(--border-md)] bg-[var(--card)] p-4 shadow-soft transition-all",
                      !locked && "hover:-translate-y-0.5 hover:shadow-card",
                    )}
                  >
                    <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-card", cardGrad[m.tone])}>
                      {locked ? <Lock className="size-5" /> : <Target className="size-5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate text-sm font-bold">{m.title}</h3>
                        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[0.6rem] font-bold", statusTone[m.status])}>
                          {m.status}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-ink-3">{m.niche} · +{m.xp} XP</div>
                      {!locked && (
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--xp-track)]">
                          <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${m.progress}%` }} />
                        </div>
                      )}
                    </div>
                    {!locked && (
                      <ArrowRight className="size-4 shrink-0 text-ink-3 transition-transform group-hover:translate-x-0.5" />
                    )}
                  </motion.div>
                )
                return locked ? (
                  <div key={m.id} className="opacity-60">{Inner}</div>
                ) : (
                  <Link key={m.id} href={`/simulation?mission=${m.id}`}>{Inner}</Link>
                )
              })}
            </div>
          </section>

          {/* skill tree */}
          <section className="rounded-3xl glass p-5 shadow-card sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <TreePine className="size-5 text-[var(--violet)]" />
              <h2 className="text-lg font-bold tracking-tight">Skill tree</h2>
            </div>
            <SkillTree />
          </section>
        </div>

        {/* achievements */}
        <section className="mt-4 rounded-3xl glass p-5 shadow-card sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Trophy className="size-5 text-[var(--amber)]" />
            <h2 className="text-lg font-bold tracking-tight">Achievements</h2>
            <span className="ml-auto text-xs font-semibold text-ink-2">
              {achievements.filter((a) => a.unlocked).length}/{achievements.length} unlocked
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {achievements.map((a) => (
              <AchievementCard key={a.id} a={a} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
