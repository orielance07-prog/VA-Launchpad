"use client"

import { motion } from "framer-motion"
import { Quote, Rocket, ArrowRight, MessageCircle, Star, Users, Award } from "lucide-react"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Button } from "@/components/ui/Button"

const credStrips = [
  { icon: Users, value: "12,400+", label: "VAs trained" },
  { icon: Star, value: "4.9/5", label: "Avg rating" },
  { icon: Award, value: "73%", label: "Hired in 60 days" },
]

export function AboutFounder() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <SectionLabel>Meet the Founder</SectionLabel>
          <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            She failed her first VA job.{" "}
            <span className="text-gradient">Then she built this.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-2">
            VA Launchpad was not built in a boardroom. It was built from rejection, ₱12,000 in wasted courses, and a promise to make sure the next Filipino freelancer never goes through the same thing.
          </p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* ─ Photo column ─ */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Photo card */}
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl shadow-float border border-[var(--border-md)]">
              <img
                src="/shena.png"
                alt="Shena Mae Pacheco, founder of VA Launchpad"
                className="aspect-[3/4] w-full object-cover object-top"
              />
              {/* Bottom gradient for name overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(6,4,14,0.88) 0%, rgba(6,4,14,0.3) 35%, transparent 60%)",
                }}
              />
              {/* Name overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="text-lg font-extrabold text-white">Shena Mae Pacheco</div>
                <div className="text-sm text-white/70">Founder &amp; CEO, VA Launchpad</div>
                <div className="mt-2 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 text-[var(--amber)]" fill="currentColor" />
                  ))}
                  <span className="ml-2 text-xs text-white/60">Top-rated VA trainer</span>
                </div>
              </div>
            </div>

            {/* Floating launch badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-8 rounded-2xl glass px-4 py-3 shadow-float hidden sm:block"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-brand-gradient text-white shadow-card">
                  <Rocket className="size-5" />
                </span>
                <div>
                  <div className="text-xs font-bold">VA Launchpad</div>
                  <div className="text-[10px] text-ink-3">Since 2024 &middot; Philippines</div>
                </div>
              </div>
            </motion.div>

            {/* Cred strips below photo */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {credStrips.map((c) => (
                <div key={c.label} className="rounded-2xl glass p-3 text-center shadow-card">
                  <div className="text-lg font-extrabold tracking-tight">{c.value}</div>
                  <div className="mt-0.5 text-[10px] text-ink-3">{c.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ─ Text column ─ */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Pull quote */}
            <div className="rounded-3xl border-l-4 border-[var(--violet)] glass p-6 shadow-card">
              <Quote className="mb-3 size-7 text-[var(--violet)] opacity-50" />
              <p className="text-lg font-medium leading-relaxed text-ink">
                &ldquo;I spent ₱12,000 on VA courses. Watched 80 hours of video. And still completely froze when my first real client asked me to manage their Shopify store. Nobody teaches you what to actually do when the client is angry, the deadline is in 2 hours, and you have no idea where to start.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <img
                  src="/shena.png"
                  alt="Shena Mae Pacheco"
                  className="size-10 rounded-full object-cover object-top ring-2 ring-[var(--violet)]/40"
                />
                <div>
                  <div className="text-sm font-bold">Shena Mae Pacheco</div>
                  <div className="text-xs text-ink-3">On her first year as a VA</div>
                </div>
              </div>
            </div>

            {/* Story */}
            <div className="space-y-4 text-base leading-relaxed text-ink-2">
              <p>
                Shena started freelancing from Bulacan in 2021 with ₱0 capital and a second-hand laptop. She took every VA course she could afford. She had certificates. She had notes. But the moment a real client landed, she realized: <strong className="text-ink">watching videos is not the same as doing the work.</strong>
              </p>
              <p>
                After her first client contract ended early &mdash; she wasn&apos;t prepared for the pace, the tools, or the communication style &mdash; she spent six months rebuilding. Not with more courses, but with practice. She ran herself through fake client scenarios, timed herself on real deliverables, and rehearsed difficult client conversations until they felt easy.
              </p>
              <p>
                In 2024, she turned that process into <strong className="text-ink">VA Launchpad</strong>: the training she wished had existed. Not lectures. Not templates. Real simulations, real tools, real pressure &mdash; in a safe environment where mistakes don&apos;t cost you the client.
              </p>
            </div>

            {/* Achievement pills */}
            <div className="flex flex-wrap gap-2">
              {[
                "Former freelance VA",
                "Bulacan, Philippines",
                "Self-funded founder",
                "12,400+ students trained",
                "Featured in Filipino Freelancer Community",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--border-md)] glass px-3 py-1 text-xs font-semibold text-ink-2"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/simulation" size="lg">
                Try a simulation free <ArrowRight className="size-4" />
              </Button>
              <Button href="/#pricing" size="lg" variant="secondary">
                See pricing
              </Button>
              <Button href="mailto:hello@valaunchpad.ph" size="md" variant="ghost">
                <MessageCircle className="size-4" /> Message Shena
              </Button>
            </div>

            {/* Social proof line */}
            <p className="flex items-center gap-2 text-xs text-ink-3">
              <span className="flex -space-x-2">
                {[47, 32, 15, 23, 8].map((n) => (
                  <img
                    key={n}
                    src={`https://i.pravatar.cc/32?img=${n}`}
                    alt="VA graduate"
                    className="size-6 rounded-full ring-2 ring-[var(--page)] object-cover"
                  />
                ))}
              </span>
              Join 12,400+ Filipino freelancers already training with VA Launchpad
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
