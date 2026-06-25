import type { LucideIcon } from "lucide-react"
import { Flame, Zap, Crown, Star, ShieldCheck, Rocket, Award, Sparkles } from "lucide-react"

export type Achievement = {
  id: string
  name: string
  desc: string
  icon: LucideIcon
  unlocked: boolean
  tone: "emerald" | "violet" | "amber"
}

export const achievements: Achievement[] = [
  { id: "first-mission", name: "First Contact", desc: "Complete your first mission", icon: Rocket, unlocked: true, tone: "emerald" },
  { id: "streak-7", name: "On Fire", desc: "Hit a 7-day streak", icon: Flame, unlocked: true, tone: "amber" },
  { id: "fast-hands", name: "Fast Hands", desc: "Beat a timed challenge", icon: Zap, unlocked: true, tone: "violet" },
  { id: "five-star", name: "Five Stars", desc: "Earn a perfect client rating", icon: Star, unlocked: true, tone: "amber" },
  { id: "de-escalator", name: "De-escalator", desc: "Calm an angry client", icon: ShieldCheck, unlocked: false, tone: "emerald" },
  { id: "portfolio-5", name: "Showcase", desc: "Bank 5 portfolio pieces", icon: Award, unlocked: false, tone: "violet" },
  { id: "niche-master", name: "Niche Master", desc: "Finish a full niche track", icon: Crown, unlocked: false, tone: "amber" },
  { id: "level-10", name: "Double Digits", desc: "Reach Level 10", icon: Sparkles, unlocked: false, tone: "violet" },
]
