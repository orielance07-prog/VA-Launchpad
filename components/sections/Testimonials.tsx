"use client"

import { Star, Quote } from "lucide-react"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { testimonials, type Testimonial } from "@/lib/data/testimonials"
import { cn } from "@/lib/utils"

function Card({ tt }: { tt: Testimonial }) {
  return (
    <figure className="flex w-[340px] shrink-0 flex-col rounded-3xl glass p-6 shadow-card">
      <Quote className="size-7 text-[var(--violet)] opacity-50" />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">
        &ldquo;{tt.quote}&rdquo;
      </blockquote>
      <div className="mt-5 flex items-center gap-3 border-t border-[var(--border)] pt-4">
        <img
          src={tt.photo}
          alt={tt.name}
          width={40}
          height={40}
          className={cn(
            "size-10 shrink-0 rounded-full object-cover ring-2",
            tt.tone === "emerald" && "ring-[rgba(139,92,246,0.45)]",
            tt.tone === "violet" && "ring-[rgba(6,182,212,0.45)]",
            tt.tone === "amber" && "ring-[rgba(244,63,94,0.40)]",
          )}
        />
        <div className="flex-1">
          <figcaption className="text-sm font-bold">{tt.name}</figcaption>
          <div className="text-xs text-ink-3">
            {tt.role} &middot; {tt.location}
          </div>
        </div>
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-3 text-[var(--amber)]" fill="currentColor" />
          ))}
        </div>
      </div>
    </figure>
  )
}

export function Testimonials() {
  const row = [...testimonials, ...testimonials]
  return (
    <section className="relative overflow-hidden py-24">
      <div className="mx-auto mb-12 max-w-2xl px-4 text-center sm:px-6">
        <SectionLabel>Loved by VAs</SectionLabel>
        <h2 className="mt-5 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          From &ldquo;just practicing&rdquo; to{" "}
          <span className="text-gradient">getting hired</span>
        </h2>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--page)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--page)] to-transparent" />

        <div className="flex w-max gap-4 animate-marquee hover:[animation-play-state:paused]">
          {row.map((tt, i) => (
            <Card key={i} tt={tt} />
          ))}
        </div>
      </div>
    </section>
  )
}
