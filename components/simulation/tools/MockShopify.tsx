"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ShoppingBag, CheckCircle2, Package } from "lucide-react"
import type { Order } from "@/lib/data/missions"
import { formatPHP, cn } from "@/lib/utils"

const statusTone: Record<Order["status"], string> = {
  Unfulfilled: "bg-[rgba(245,158,11,0.16)] text-[var(--amber)]",
  Fulfilled: "bg-[rgba(31,59,235,0.14)] text-[var(--emerald-dk)]",
  Refunded: "bg-[var(--page-alt)] text-ink-3",
}

export function MockShopify({
  orders: seed,
  onFulfilled,
  done,
}: {
  orders: Order[]
  onFulfilled: () => void
  done: boolean
}) {
  const [orders, setOrders] = useState<Order[]>(() =>
    done ? seed.map((o) => (o.flagged ? { ...o, status: "Fulfilled" } : o)) : seed,
  )

  function fulfill(id: string) {
    setOrders((list) => list.map((o) => (o.id === id ? { ...o, status: "Fulfilled" } : o)))
    if (seed.find((o) => o.id === id)?.flagged) onFulfilled()
  }

  const unfulfilled = orders.filter((o) => o.status === "Unfulfilled").length

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-2.5">
        <ShoppingBag className="size-4 text-[#95BF47]" />
        <span className="text-sm font-semibold">Orders</span>
        <span className="rounded-full bg-[var(--page-alt)] px-2 py-0.5 text-[0.65rem] font-bold text-ink-2">{unfulfilled} unfulfilled</span>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto p-3">
        <div className="space-y-2">
          {orders.map((o) => (
            <motion.div
              layout
              key={o.id}
              className={cn(
                "rounded-2xl border p-3.5 shadow-soft",
                o.flagged && o.status === "Unfulfilled" ? "border-[var(--amber)] bg-[rgba(245,158,11,0.06)]" : "border-[var(--border-md)] bg-[var(--card)]",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-xl bg-[var(--page-alt)] text-ink-2"><Package className="size-4" /></span>
                  <div>
                    <div className="text-sm font-bold">{o.id} · {o.customer}</div>
                    <div className="text-xs text-ink-3">{o.item}</div>
                  </div>
                </div>
                <span className={cn("rounded-full px-2.5 py-1 text-[0.65rem] font-bold", statusTone[o.status])}>{o.status}</span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-semibold">{formatPHP(o.total)}</span>
                {o.status === "Unfulfilled" ? (
                  <button onClick={() => fulfill(o.id)} className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-3.5 py-1.5 text-xs font-bold text-white shadow-card hover:brightness-110 cursor-pointer">
                    Fulfill order
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--emerald-dk)]"><CheckCircle2 className="size-3.5" /> Shipped</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
