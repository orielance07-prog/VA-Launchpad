"use client"

import { motion } from "framer-motion"
import { Rocket } from "lucide-react"
import type { Mission } from "@/lib/data/missions"
import { formatPHP } from "@/lib/utils"

export function InvoiceCard({ mission }: { mission: Mission }) {
  const rate = 600
  const lineItems = mission.deliverables.map((label) => ({ label, amount: rate * 0.5 }))
  const subtotal = lineItems.reduce((s, li) => s + li.amount, 0)
  const invNo = `INV-${mission.id.slice(0, 3).toUpperCase()}-1042`

  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-lg overflow-hidden rounded-3xl glass shadow-float">
      <div className="flex items-center justify-between bg-brand-gradient px-6 py-5 text-white">
        <div className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-xl bg-white/20"><Rocket className="size-5" /></span>
          <div>
            <div className="text-sm font-bold">Invoice · {invNo}</div>
            <div className="text-xs text-white/80">VA Launchpad freelancer</div>
          </div>
        </div>
        <div className="text-right text-xs text-white/85">
          <div>Issued today</div>
          <div>Due in 7 days</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 px-6 py-4 text-sm">
        <div>
          <div className="text-[0.7rem] uppercase tracking-wide text-ink-3">Billed to</div>
          <div className="font-semibold">{mission.client.business.split(" — ")[0]}</div>
          <div className="text-xs text-ink-3">{mission.client.name}</div>
        </div>
        <div className="text-right">
          <div className="text-[0.7rem] uppercase tracking-wide text-ink-3">From</div>
          <div className="font-semibold">Your VA · {mission.niche}</div>
          <div className="text-xs text-ink-3">Philippines</div>
        </div>
      </div>

      <div className="px-6">
        <div className="overflow-hidden rounded-2xl border border-[var(--border-md)]">
          {lineItems.map((li, i) => (
            <div key={i} className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-3.5 py-2.5 text-sm last:border-0">
              <span className="flex-1 text-ink-2">{li.label}</span>
              <span className="shrink-0 font-semibold">{formatPHP(li.amount)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-6 py-5">
        <span className="text-sm text-ink-2">Total due</span>
        <span className="text-2xl font-extrabold text-gradient">{formatPHP(subtotal)}</span>
      </div>
    </motion.div>
  )
}
