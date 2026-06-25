"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, CheckCircle2 } from "lucide-react"

export function EmailCapture() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    // Simulate async — in production, POST to your email service
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 800)
  }

  return (
    <section className="relative px-4 pb-8 pt-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-xl rounded-3xl border-gradient p-8 shadow-float text-center"
      >
        {submitted ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <CheckCircle2 className="mx-auto size-12 text-[var(--emerald)]" strokeWidth={1.5} />
            <h3 className="mt-4 text-xl font-extrabold">You're on the list!</h3>
            <p className="mt-2 text-sm text-ink-2">
              We'll email you when new missions drop, plus VA tips straight from Shena.
            </p>
          </motion.div>
        ) : (
          <>
            <h3 className="text-xl font-extrabold sm:text-2xl">
              Get new missions before anyone else
            </h3>
            <p className="mt-2 text-sm text-ink-2">
              New simulations, niche-specific tips, and early access to leaderboard events — straight to your inbox. No spam. Unsubscribe anytime.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 rounded-xl border border-[var(--border-md)] bg-[var(--card)] px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-3 focus:border-[var(--emerald)] transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-card transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {loading ? (
                  <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <Send className="size-4" />
                )}
                {loading ? "Sending…" : "Notify me"}
              </button>
            </form>
            <p className="mt-3 text-[11px] text-ink-3">
              Join 2,400+ VAs already subscribed. 🇵🇭
            </p>
          </>
        )}
      </motion.div>
    </section>
  )
}
