"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { toolMeta, type ToolKey, type ToolAction, type Mission } from "@/lib/data/missions"
import { MockGmail } from "./MockGmail"
import { MockShopify } from "./MockShopify"
import { MockTrello } from "./MockTrello"
import { MockSpreadsheet } from "./MockSpreadsheet"
import { cn } from "@/lib/utils"

const toolAction: Record<ToolKey, ToolAction> = {
  gmail: "reply",
  shopify: "fulfill",
  trello: "board",
  sheet: "sheet",
}

type Completed = Record<ToolAction, boolean>

export function ToolPanel({
  tools,
  data,
  completed,
  onAction,
}: {
  tools: ToolKey[]
  data: Mission["data"]
  completed: Completed
  onAction: (action: ToolAction) => void
}) {
  const [active, setActive] = useState<ToolKey>(tools[0])

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl glass shadow-card">
      <div className="flex items-center gap-1 border-b border-[var(--border)] bg-[var(--glass-2)] px-2 py-1.5">
        {tools.map((key) => {
          const isActive = active === key
          const complete = completed[toolAction[key]]
          const meta = toolMeta[key]
          return (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={cn(
                "relative flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer",
                isActive ? "text-ink" : "text-ink-3 hover:text-ink-2",
              )}
            >
              {isActive && (
                <motion.span layoutId="tool-tab" className="absolute inset-0 -z-10 rounded-xl bg-[var(--card)] shadow-soft" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <meta.icon className="size-4" />
              <span className="hidden sm:inline">{meta.name}</span>
              {complete && <span className="size-1.5 rounded-full bg-[var(--emerald)]" />}
            </button>
          )
        })}
      </div>

      <div className="min-h-0 flex-1">
        {active === "gmail" && data.inbox && <MockGmail inbox={data.inbox} onReplied={() => onAction("reply")} done={completed.reply} />}
        {active === "shopify" && data.orders && <MockShopify orders={data.orders} onFulfilled={() => onAction("fulfill")} done={completed.fulfill} />}
        {active === "trello" && data.board && <MockTrello board={data.board} onBoardDone={() => onAction("board")} done={completed.board} />}
        {active === "sheet" && data.sheet && (
          <MockSpreadsheet sheet={data.sheet} onAction={data.sheet.actionLabel ? () => onAction("sheet") : undefined} done={completed.sheet} />
        )}
      </div>
    </div>
  )
}
