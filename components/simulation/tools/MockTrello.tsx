"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FolderKanban, ArrowRight, CheckCircle2 } from "lucide-react"
import type { TrelloColumn } from "@/lib/data/missions"
import { cn } from "@/lib/utils"

const cardTone: Record<string, string> = {
  emerald: "border-l-[#1F3BEB]",
  violet: "border-l-[#6366F1]",
  amber: "border-l-[#0EA5E9]",
}

export function MockTrello({
  board,
  onBoardDone,
  done,
}: {
  board: TrelloColumn[]
  onBoardDone: () => void
  done: boolean
}) {
  const colOrder = board.map((c) => c.id)
  const doneCol = colOrder[colOrder.length - 1]

  const [cols, setCols] = useState<TrelloColumn[]>(() =>
    done
      ? board.map((c, i) =>
          c.id === doneCol
            ? { ...c, cards: [...c.cards, ...board[0].cards.slice(0, 2)] }
            : i === 0
              ? { ...c, cards: c.cards.slice(2) }
              : c,
        )
      : board,
  )
  const [moved, setMoved] = useState(done ? 2 : 0)
  const notified = useRef(done)

  useEffect(() => {
    if (moved >= 2 && !notified.current) {
      notified.current = true
      onBoardDone()
    }
  }, [moved, onBoardDone])

  function advance(colId: string, cardId: string) {
    const idx = colOrder.indexOf(colId)
    if (idx >= colOrder.length - 1) return
    const targetId = colOrder[idx + 1]
    setCols((prev) => {
      const card = prev.find((c) => c.id === colId)?.cards.find((c) => c.id === cardId)
      if (!card) return prev
      return prev.map((c) => {
        if (c.id === colId) return { ...c, cards: c.cards.filter((x) => x.id !== cardId) }
        if (c.id === targetId) return { ...c, cards: [card, ...c.cards] }
        return c
      })
    })
    if (targetId === doneCol) setMoved((m) => m + 1)
  }

  const doneTitle = board[board.length - 1]?.title ?? "Done"

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-2.5">
        <FolderKanban className="size-4 text-[#0079BF]" />
        <span className="text-sm font-semibold">Board</span>
        <span className="ml-auto text-[0.7rem] text-ink-3">
          {moved >= 2 ? (
            <span className="flex items-center gap-1 font-semibold text-[var(--emerald-dk)]"><CheckCircle2 className="size-3.5" /> Cleared</span>
          ) : (
            `${moved}/2 to ${doneTitle}`
          )}
        </span>
      </div>

      <div className="no-scrollbar flex flex-1 gap-3 overflow-x-auto p-3">
        {cols.map((col) => (
          <div key={col.id} className="flex w-48 shrink-0 flex-col rounded-2xl bg-[var(--page-alt)] p-2.5">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-wide text-ink-2">{col.title}</span>
              <span className="rounded-full bg-[var(--card)] px-1.5 text-[0.65rem] font-bold text-ink-3">{col.cards.length}</span>
            </div>
            <div className="space-y-2">
              <AnimatePresence>
                {col.cards.map((card) => (
                  <motion.div
                    layout
                    key={card.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={cn("group rounded-xl border-l-[3px] bg-[var(--card)] p-2.5 shadow-soft", cardTone[card.tone])}
                  >
                    <div className="text-xs font-semibold leading-snug">{card.title}</div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="rounded-full bg-[var(--page-alt)] px-1.5 py-0.5 text-[0.6rem] font-medium text-ink-3">{card.label}</span>
                      {col.id !== doneCol && (
                        <button onClick={() => advance(col.id, card.id)} className="grid size-6 place-items-center rounded-full text-ink-3 transition-colors hover:bg-[var(--glass-hover)] hover:text-[var(--emerald-dk)] cursor-pointer" aria-label="Move forward">
                          <ArrowRight className="size-3.5" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
