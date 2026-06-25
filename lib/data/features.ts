import type { LucideIcon } from "lucide-react"
import {
  Compass,
  Target,
  AppWindow,
  MessagesSquare,
  Trophy,
  Timer,
  FolderKanban,
  Workflow,
  Briefcase,
} from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  desc: string
  tone: "emerald" | "violet" | "amber"
  span?: boolean // span 2 columns in the bento grid
}

export const features: Feature[] = [
  {
    icon: Compass,
    title: "AI Niche Assessment",
    desc: "A smart intake that reads your strengths and matches you to the VA niche where you'll earn fastest — with a confidence breakdown across all 7 specializations.",
    tone: "emerald",
    span: true,
  },
  {
    icon: Target,
    title: "Mission-Based Learning",
    desc: "Real-world tasks and scenarios instead of lectures. You learn by shipping deliverables a paying client would actually ask for.",
    tone: "violet",
  },
  {
    icon: AppWindow,
    title: "Interactive Mock Tools",
    desc: "Hands-on Shopify, Gmail, Trello, CRM, and Spreadsheet replicas. Build real muscle memory in the tools clients hire for.",
    tone: "emerald",
  },
  {
    icon: MessagesSquare,
    title: "AI Client Roleplay",
    desc: "Chat with clients who each have a distinct personality — the impatient founder, the kind boutique owner, the detail-obsessed lawyer.",
    tone: "violet",
    span: true,
  },
  {
    icon: Trophy,
    title: "XP, Levels & Skill Trees",
    desc: "Earn XP, unlock skill nodes, collect achievements, and keep a daily streak alive. Progress you can feel.",
    tone: "amber",
  },
  {
    icon: Timer,
    title: "Timed Pressure Challenges",
    desc: "Beat-the-clock missions that simulate real deadlines, so chaos on the job becomes routine.",
    tone: "amber",
  },
  {
    icon: FolderKanban,
    title: "Auto-Generated Portfolio",
    desc: "Every completed mission becomes a polished portfolio piece — proof of work, ready to show clients.",
    tone: "emerald",
  },
  {
    icon: Workflow,
    title: "End-to-End Simulation",
    desc: "The full client lifecycle: onboarding → execution → reporting → invoice. Nothing about the real job is skipped.",
    tone: "violet",
    span: true,
  },
  {
    icon: Briefcase,
    title: "Freelancer Toolkit",
    desc: "Proposals, contracts, a pricing calculator, and client-screening checklists — everything to run the business side.",
    tone: "amber",
  },
]
