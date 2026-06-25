export type Plan = {
  name: string
  price: number // PHP / month
  blurb: string
  features: string[]
  cta: string
  popular?: boolean
  tone: "emerald" | "violet" | "amber"
}

export const plans: Plan[] = [
  {
    name: "Explorer",
    price: 0,
    blurb: "Find your niche and run your first missions free.",
    features: [
      "AI Niche Assessment",
      "3 starter missions",
      "Mock Gmail & Trello tools",
      "Daily streak & XP",
    ],
    cta: "Start free",
    tone: "emerald",
  },
  {
    name: "Apprentice",
    price: 499,
    blurb: "The full simulation engine for serious career switchers.",
    features: [
      "Everything in Explorer",
      "All 7 niche tracks",
      "Every mock tool unlocked",
      "AI client roleplay",
      "Auto-generated portfolio",
      "Freelancer toolkit",
    ],
    cta: "Go Apprentice",
    popular: true,
    tone: "violet",
  },
  {
    name: "Pro",
    price: 999,
    blurb: "For VAs scaling to agency-level work and teams.",
    features: [
      "Everything in Apprentice",
      "Advanced timed challenges",
      "Client-screening + contracts",
      "Priority new scenarios",
      "Verified skill certificates",
    ],
    cta: "Go Pro",
    tone: "amber",
  },
]
