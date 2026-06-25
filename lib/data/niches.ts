import type { LucideIcon } from "lucide-react"
import {
  ShoppingCart,
  Home,
  Share2,
  Calculator,
  CalendarClock,
  HeartPulse,
  Scale,
} from "lucide-react"

export type Niche = {
  id: string
  name: string
  icon: LucideIcon
  tagline: string
  demand: "High" | "Very high" | "Growing"
  payRange: string // monthly PHP range
  skills: string[]
  tone: "emerald" | "violet" | "amber"
}

export const niches: Niche[] = [
  {
    id: "ecommerce",
    name: "E-commerce VA",
    icon: ShoppingCart,
    tagline: "Order fulfillment, product listings, and customer support for online stores.",
    demand: "Very high",
    payRange: "₱35k–₱65k",
    skills: ["Shopify", "Order processing", "Customer support", "Returns"],
    tone: "emerald",
  },
  {
    id: "real-estate",
    name: "Real Estate VA",
    icon: Home,
    tagline: "Lead management, listing coordination, and transaction support for agents.",
    demand: "High",
    payRange: "₱40k–₱70k",
    skills: ["CRM", "MLS", "Lead nurture", "Scheduling"],
    tone: "violet",
  },
  {
    id: "social-media",
    name: "Social Media VA",
    icon: Share2,
    tagline: "Content calendars, scheduling, community management, and reporting.",
    demand: "Very high",
    payRange: "₱30k–₱60k",
    skills: ["Scheduling", "Canva", "Analytics", "Engagement"],
    tone: "emerald",
  },
  {
    id: "bookkeeping",
    name: "Bookkeeping VA",
    icon: Calculator,
    tagline: "Invoicing, reconciliation, and clean books for small businesses.",
    demand: "High",
    payRange: "₱45k–₱80k",
    skills: ["QuickBooks", "Reconciliation", "Invoicing", "Reports"],
    tone: "amber",
  },
  {
    id: "executive",
    name: "Executive Support",
    icon: CalendarClock,
    tagline: "Inbox zero, calendar control, and travel for busy founders.",
    demand: "Very high",
    payRange: "₱50k–₱90k",
    skills: ["Inbox", "Calendar", "Travel", "Briefings"],
    tone: "violet",
  },
  {
    id: "healthcare",
    name: "Healthcare VA",
    icon: HeartPulse,
    tagline: "Patient scheduling, intake, and HIPAA-aware admin for clinics.",
    demand: "Growing",
    payRange: "₱45k–₱75k",
    skills: ["Scheduling", "EHR", "Intake", "Compliance"],
    tone: "emerald",
  },
  {
    id: "legal",
    name: "Legal VA",
    icon: Scale,
    tagline: "Document prep, calendaring, and case organization for law firms.",
    demand: "Growing",
    payRange: "₱50k–₱85k",
    skills: ["Docs", "Calendaring", "Research", "Filing"],
    tone: "violet",
  },
]
