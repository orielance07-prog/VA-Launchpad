"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mail, Star, CornerUpLeft, Send, ArrowLeft, CheckCircle2 } from "lucide-react"
import type { Email } from "@/lib/data/missions"
import { cn } from "@/lib/utils"

export function MockGmail({
  inbox,
  onReplied,
  done,
}: {
  inbox: Email[]
  onReplied: () => void
  done: boolean
}) {
  const [open, setOpen] = useState<Email | null>(null)
  const [composing, setComposing] = useState(false)
  const [body, setBody] = useState("")
  const [sentId, setSentId] = useState<string | null>(done ? (inbox.find((e) => e.flagged)?.id ?? null) : null)

  function startReply(email: Email) {
    setBody(
      `Hi ${email.from.split(" ")[0]},\n\nThank you for reaching out — I'm on it. ` +
        `I've reviewed the details and here's how we'll make this right:\n\n• \n• \n\nBest regards,\nYour VA`,
    )
    setComposing(true)
  }

  function send() {
    if (open) setSentId(open.id)
    setComposing(false)
    if (open?.flagged) onReplied()
    setOpen(null)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-2.5">
        <Mail className="size-4 text-[#EA4335]" />
        <span className="text-sm font-semibold">Inbox</span>
        <span className="rounded-full bg-[var(--page-alt)] px-2 py-0.5 text-[0.65rem] font-bold text-ink-2">
          {inbox.filter((e) => e.unread).length} unread
        </span>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.ul key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="divide-y divide-[var(--border)]">
              {inbox.map((e) => (
                <li key={e.id}>
                  <button
                    onClick={() => setOpen(e)}
                    className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--glass-hover)] cursor-pointer"
                  >
                    <Star className={cn("mt-0.5 size-4 shrink-0", e.flagged ? "text-[var(--amber)]" : "text-ink-3")} fill={e.flagged ? "currentColor" : "none"} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={cn("truncate text-sm", e.unread ? "font-bold" : "text-ink-2")}>{e.from}</span>
                        <span className="shrink-0 text-[0.7rem] text-ink-3">{e.time}</span>
                      </div>
                      <div className={cn("truncate text-sm", e.unread ? "font-semibold" : "text-ink-2")}>{e.subject}</div>
                      <div className="flex items-center gap-1.5 truncate text-xs text-ink-3">
                        {sentId === e.id && <CheckCircle2 className="size-3 shrink-0 text-[var(--emerald)]" />}
                        {e.preview}
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </motion.ul>
          ) : (
            <motion.div key="thread" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="p-4">
              <button
                onClick={() => { setOpen(null); setComposing(false) }}
                className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-ink cursor-pointer"
              >
                <ArrowLeft className="size-4" /> Back
              </button>
              <h3 className="text-base font-bold">{open.subject}</h3>
              <div className="mt-1 flex items-center gap-2 text-xs text-ink-3">
                <span className="grid size-7 place-items-center rounded-full bg-brand-gradient text-[0.65rem] font-bold text-white">
                  {open.from.slice(0, 2).toUpperCase()}
                </span>
                {open.from} · {open.fromEmail}
              </div>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink-2">{open.body}</p>

              {!composing && sentId !== open.id && (
                <button onClick={() => startReply(open)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-card hover:brightness-110 cursor-pointer">
                  <CornerUpLeft className="size-4" /> Reply
                </button>
              )}
              {sentId === open.id && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[rgba(31,59,235,0.12)] px-4 py-2 text-sm font-semibold text-[var(--emerald-dk)]">
                  <CheckCircle2 className="size-4" /> You replied to {open.from}
                </div>
              )}

              <AnimatePresence>
                {composing && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-md)] bg-[var(--card)]">
                    <div className="border-b border-[var(--border)] px-3 py-2 text-xs text-ink-3">To: {open.fromEmail}</div>
                    <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={8} className="w-full resize-none bg-transparent p-3 text-sm leading-relaxed text-ink outline-none" />
                    <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2">
                      <span className="text-[0.7rem] text-ink-3">Draft suggested by VA Launchpad</span>
                      <button onClick={send} className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-4 py-1.5 text-sm font-semibold text-white shadow-card hover:brightness-110 cursor-pointer">
                        <Send className="size-3.5" /> Send
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
