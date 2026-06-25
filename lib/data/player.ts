export type PlayerState = {
  name: string
  level: number
  xp: number // xp within current level
  xpToNext: number
  totalXp: number
  streak: number
  niche: string
  gems: number
}

export const defaultPlayer: PlayerState = {
  name: "Liza",
  level: 7,
  xp: 680,
  xpToNext: 1000,
  streak: 12,
  niche: "E-commerce VA",
  totalXp: 6680,
  gems: 24,
}

/* ─────────────────────────  Skill tree  ───────────────────────── */

export type SkillNode = {
  id: string
  name: string
  state: "mastered" | "active" | "locked"
  tone: "emerald" | "violet" | "amber"
}

export type SkillBranch = {
  name: string
  nodes: SkillNode[]
}

export const skillTree: SkillBranch[] = [
  {
    name: "Client Communication",
    nodes: [
      { id: "intro", name: "First Reply", state: "mastered", tone: "emerald" },
      { id: "deescalate", name: "De-escalation", state: "mastered", tone: "emerald" },
      { id: "upsell", name: "Soft Upsell", state: "active", tone: "violet" },
      { id: "retention", name: "Retention Play", state: "locked", tone: "violet" },
    ],
  },
  {
    name: "Operations",
    nodes: [
      { id: "orders", name: "Order Flow", state: "mastered", tone: "emerald" },
      { id: "inventory", name: "Inventory", state: "active", tone: "amber" },
      { id: "automation", name: "Automation", state: "locked", tone: "amber" },
    ],
  },
  {
    name: "Reporting",
    nodes: [
      { id: "eod", name: "EOD Reports", state: "mastered", tone: "emerald" },
      { id: "dashboards", name: "Dashboards", state: "locked", tone: "violet" },
    ],
  },
]

/* ─────────────────────────  Active missions (dashboard)  ───────────────────────── */

export type MissionCard = {
  id: string
  title: string
  niche: string
  progress: number
  xp: number
  status: "Active" | "New" | "Locked"
  tone: "emerald" | "violet" | "amber"
}

export const activeMissions: MissionCard[] = [
  { id: "ecom-rescue", title: "The Monday Morning Rescue", niche: "E-commerce", progress: 0, xp: 320, status: "New", tone: "emerald" },
  { id: "inbox-zero", title: "Inbox Zero by Noon", niche: "Executive Support", progress: 45, xp: 280, status: "Active", tone: "violet" },
  { id: "launch-week", title: "Product Launch Week", niche: "Social Media", progress: 70, xp: 360, status: "Active", tone: "amber" },
  { id: "books-close", title: "Closing the Books", niche: "Bookkeeping", progress: 0, xp: 400, status: "Locked", tone: "emerald" },
]
