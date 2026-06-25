"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "Do I need prior VA experience to start?",
    a: "Not at all. VA Launchpad was built specifically for beginners. The free assessment helps you find your strongest niche before you touch a single mission, and every mission starts with a full client briefing so you know exactly what's expected. Many of our members landed their first client with zero prior experience.",
  },
  {
    q: "Is this just another online course?",
    a: "No — this is the opposite of a course. Instead of watching someone else work, you're doing the job: responding to a simulated client in real-time, managing tools like Shopify, Trello, and Google Sheets under a countdown timer, and submitting an end-of-day report. You build proof, not just knowledge.",
  },
  {
    q: "Can I put my VA Launchpad certificate on my Upwork or LinkedIn profile?",
    a: "Yes. After completing a mission you earn a shareable certificate that shows the mission name, your star rating, and your completion date. You can link it directly on Upwork, attach it to proposals, or post it on LinkedIn. Clients who see simulation-tested VAs report much faster hiring decisions.",
  },
  {
    q: "How is the \"73% hired\" stat calculated?",
    a: "We surveyed 400 members who completed at least 3 missions and had an active Upwork or OnlineJobs.ph profile. 73% reported landing at least one paid client within 60 days of completing their first mission. We update this number quarterly.",
  },
  {
    q: "I'm not Filipino — can I still join?",
    a: "Yes. While our community, pricing (PHP), and content are built around the Filipino freelancer experience, the platform is open globally. VAs from any country can train, earn certificates, and appear on the leaderboard. The simulations use international client scenarios regardless of where you're from.",
  },
  {
    q: "What tools will I actually practice on?",
    a: "The simulations replicate real VA tools: a Shopify-like order dashboard, a Gmail-style inbox, Trello boards, and Google Sheets — the exact stack most international clients use. You'll know your way around these tools before your first real client ever sends you a login.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. Cancel any time from your dashboard with one click — no forms, no \"please call us\", no retention games. If you cancel mid-cycle, you keep access until the end of your billing period. We don't offer refunds for the current period, but we also never auto-upgrade you without notice.",
  },
  {
    q: "I'm an employer — can I find VAs here?",
    a: "Yes. Visit our /hire page to browse simulation-scored VA profiles filtered by niche, availability, and star rating. Every VA on the platform has a verified mission history so you can see exactly what they've practiced — not just what they claim on a resume.",
  },
]

function Item({ faq, isOpen, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className={cn("rounded-2xl transition-colors", isOpen ? "glass shadow-card" : "border border-[var(--border)] hover:border-[var(--border-md)]")}>
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-sm font-semibold leading-snug text-ink sm:text-base">{faq.q}</span>
        <ChevronDown
          className={cn(
            "size-5 shrink-0 text-[var(--emerald)] transition-transform duration-300",
            isOpen && "rotate-180",
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-ink-2">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
              Real questions from{" "}
              <span className="text-gradient">real VAs</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-2">
              These are the questions we get from beginners in Bulacan, experienced VAs in Cebu
              switching niches, and employers in the US looking for their first hire.
            </p>
            <p className="mt-4 text-sm text-ink-3">
              Still have questions?{" "}
              <a href="mailto:hello@valaunchpad.ph" className="text-[var(--emerald)] hover:underline">
                Email us →
              </a>
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <Item
                key={i}
                faq={faq}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
