"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCheck, Send, Sparkles } from "lucide-react"
import { useAIStatus } from "@/hooks/useAIStatus"
import { useLanguage } from "@/components/providers/LanguageProvider"
import type { Mission, ReplyOption } from "@/lib/data/missions"
import { cn } from "@/lib/utils"

type Msg = { role: "client" | "user"; text: string }
const qualityScore = { great: 2, ok: 1, poor: 0 } as const

export function ClientChat({
  mission,
  onComplete,
}: {
  mission: Mission
  onComplete: (score: number, max: number) => void
}) {
  const ai = useAIStatus()
  if (ai === null) {
    return (
      <div className="grid h-full place-items-center text-sm text-ink-3">
        <span className="animate-pulse-soft">Connecting to {mission.client.name}…</span>
      </div>
    )
  }
  return ai ? (
    <AIChat mission={mission} onComplete={onComplete} />
  ) : (
    <ScriptedChat mission={mission} onComplete={onComplete} />
  )
}

/* ─────────────────────────  Shared shell  ───────────────────────── */

function Header({ mission, status }: { mission: Mission; status: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
      <span className="grid size-10 place-items-center rounded-full bg-brand-gradient text-sm font-bold text-white">{mission.client.avatar}</span>
      <div className="flex-1">
        <div className="text-sm font-bold">{mission.client.name}</div>
        <div className="flex items-center gap-1.5 text-xs text-[var(--emerald-dk)]">
          <span className="size-1.5 rounded-full bg-[var(--emerald)] animate-pulse-soft" />
          {status}
        </div>
      </div>
      <span className="rounded-full bg-[var(--page-alt)] px-2.5 py-1 text-[0.65rem] font-semibold text-ink-2">{mission.client.personality}</span>
    </div>
  )
}

function Bubbles({ messages, typing, streaming, scrollRef }: { messages: Msg[]; typing: boolean; streaming?: string; scrollRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={scrollRef} className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto p-4">
      <AnimatePresence initial={false}>
        {messages.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-[82%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-soft", m.role === "user" ? "rounded-br-md bg-brand-gradient text-white" : "rounded-bl-md glass text-ink")}>
              {m.text}
              {m.role === "user" && <CheckCheck className="ml-1 inline size-3.5 align-[-2px] opacity-80" />}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {streaming !== undefined && streaming.length > 0 && (
        <div className="flex justify-start">
          <div className="max-w-[82%] whitespace-pre-line rounded-2xl rounded-bl-md glass px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-soft">{streaming}</div>
        </div>
      )}

      {typing && (
        <div className="flex justify-start">
          <div className="flex gap-1 rounded-2xl rounded-bl-md glass px-4 py-3">
            {[0, 1, 2].map((d) => (
              <motion.span key={d} className="size-1.5 rounded-full bg-ink-3" animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ─────────────────────────  AI mode  ───────────────────────── */

function AIChat({ mission, onComplete }: { mission: Mission; onComplete: (s: number, m: number) => void }) {
  const { lang } = useLanguage()
  const [messages, setMessages] = useState<Msg[]>([{ role: "client", text: mission.roleplay[0].client.join("\n") }])
  const [streaming, setStreaming] = useState("")
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState("")
  const [sending, setSending] = useState(false)
  const [userTurns, setUserTurns] = useState(0)
  const [doneChat, setDoneChat] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, typing, streaming])

  async function send() {
    const text = input.trim()
    if (!text || sending) return
    setInput("")
    const next: Msg[] = [...messages, { role: "user", text }]
    setMessages(next)
    setUserTurns((n) => n + 1)
    setSending(true)
    setTyping(true)

    const apiMessages = [
      { role: "user" as const, content: "(I've just joined the chat to help you.)" },
      ...next.map((m) => ({ role: m.role === "client" ? ("assistant" as const) : ("user" as const), content: m.text })),
    ]

    try {
      const res = await fetch("/api/roleplay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ persona: mission.client, situation: mission.situation, lang, messages: apiMessages }),
      })
      if (!res.ok || !res.body) throw new Error("no stream")
      setTyping(false)
      const reader = res.body.getReader()
      const dec = new TextDecoder()
      let acc = ""
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        acc += dec.decode(value, { stream: true })
        setStreaming(acc)
      }
      setMessages((m) => [...m, { role: "client", text: acc.trim() || "…" }])
      setStreaming("")
    } catch {
      setTyping(false)
      setStreaming("")
      setMessages((m) => [...m, { role: "client", text: "Sorry, my connection dropped — can you say that again?" }])
    } finally {
      setSending(false)
    }
  }

  function wrapUp() {
    if (doneChat) return
    setDoneChat(true)
    onComplete(6, 6)
  }

  const canWrap = userTurns >= 2 && !sending

  return (
    <div className="flex h-full flex-col">
      <Header mission={mission} status={typing || sending ? "typing…" : "online · live AI"} />
      <Bubbles messages={messages} typing={typing} streaming={streaming} scrollRef={scrollRef} />

      <div className="border-t border-[var(--border)] p-3">
        {canWrap && !doneChat && (
          <button onClick={wrapUp} className="mb-2 w-full rounded-xl bg-[rgba(31,59,235,0.1)] py-2 text-xs font-semibold text-[var(--emerald-dk)] hover:bg-[rgba(31,59,235,0.18)] cursor-pointer">
            Looks aligned — mark briefing done ✓
          </button>
        )}
        {doneChat && (
          <div className="mb-2 rounded-xl bg-[rgba(31,59,235,0.1)] py-2 text-center text-xs font-semibold text-[var(--emerald-dk)]">Briefing complete — keep chatting or jump into the tools →</div>
        )}
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send() } }}
            rows={1}
            placeholder={`Message ${mission.client.name.split(" ")[0]}…`}
            className="max-h-28 min-h-[2.5rem] flex-1 resize-none rounded-xl border border-[var(--border-md)] bg-[var(--card)] px-3 py-2 text-sm text-ink outline-none focus:border-[var(--emerald)]"
          />
          <button onClick={send} disabled={!input.trim() || sending} className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white shadow-card disabled:opacity-50 cursor-pointer">
            <Send className="size-4" />
          </button>
        </div>
        <p className="mt-1.5 flex items-center gap-1 px-1 text-[0.65rem] text-ink-3"><Sparkles className="size-3" /> Live AI client — replies in character</p>
      </div>
    </div>
  )
}

/* ─────────────────────────  Scripted fallback  ───────────────────────── */

function ScriptedChat({ mission, onComplete }: { mission: Mission; onComplete: (s: number, m: number) => void }) {
  const beats = mission.roleplay
  const [messages, setMessages] = useState<Msg[]>([])
  const [beatIndex, setBeatIndex] = useState(0)
  const [typing, setTyping] = useState(false)
  const [options, setOptions] = useState<ReplyOption[] | null>(null)
  const [score, setScore] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const wait = (ms: number) => new Promise<void>((r) => timers.current.push(setTimeout(r, ms)))

  useEffect(() => {
    let cancelled = false
    const beat = beats[beatIndex]
    if (!beat) return
    ;(async () => {
      setOptions(null)
      for (const line of beat.client) {
        if (cancelled) return
        setTyping(true)
        await wait(650 + line.length * 10)
        if (cancelled) return
        setTyping(false)
        setMessages((m) => [...m, { role: "client", text: line }])
        await wait(260)
      }
      if (cancelled) return
      setOptions(beat.options)
    })()
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beatIndex])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, typing, options])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  async function choose(opt: ReplyOption) {
    setOptions(null)
    setMessages((m) => [...m, { role: "user", text: opt.text }])
    const newScore = score + qualityScore[opt.quality]
    setScore(newScore)
    setTyping(true)
    await wait(850)
    setTyping(false)
    setMessages((m) => [...m, { role: "client", text: opt.reaction }])
    await wait(450)
    if (beatIndex < beats.length - 1) setBeatIndex((i) => i + 1)
    else { await wait(300); onComplete(newScore, beats.length * 2) }
  }

  return (
    <div className="flex h-full flex-col">
      <Header mission={mission} status={typing ? "typing…" : "online"} />
      <Bubbles messages={messages} typing={typing} scrollRef={scrollRef} />
      <div className="border-t border-[var(--border)] p-3">
        <AnimatePresence mode="wait">
          {options ? (
            <motion.div key={beatIndex} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-2">
              <p className="px-1 text-[0.7rem] font-semibold uppercase tracking-wider text-ink-3">{beats[beatIndex].prompt}</p>
              {options.map((o) => (
                <button key={o.id} onClick={() => choose(o)} className="block w-full rounded-xl border border-[var(--border-md)] bg-[var(--card)] px-3.5 py-2.5 text-left text-sm text-ink transition-all hover:-translate-y-0.5 hover:border-[var(--emerald)] hover:shadow-card cursor-pointer">
                  {o.text}
                </button>
              ))}
            </motion.div>
          ) : (
            <p className="px-1 py-2 text-center text-xs text-ink-3">{typing ? `${mission.client.name.split(" ")[0]} is replying…` : "…"}</p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
