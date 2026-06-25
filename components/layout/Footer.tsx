"use client"

import Link from "next/link"
import { Rocket, Globe, Send, MessageCircle } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"

const columns = [
  {
    title: "Product",
    items: [
      { label: "How it works", href: "/#how" },
      { label: "Features", href: "/#features" },
      { label: "Niches", href: "/#niches" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    title: "App",
    items: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Live mission", href: "/simulation" },
      { label: "Niche assessment", href: "/assessment" },
      { label: "Freelancer toolkit", href: "/toolkit" },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "Leaderboard", href: "/leaderboard" },
      { label: "Hire a VA", href: "/hire" },
      { label: "About Shena", href: "/#about" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
]

export function Footer() {
  const t = useT()
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 mt-24 border-t border-[var(--border)] px-4 pb-10 pt-16 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
              <span className="grid size-9 place-items-center rounded-xl bg-brand-gradient text-white shadow-card">
                <Rocket className="size-5" />
              </span>
              <span className="text-[1.05rem]">
                VA <span className="text-gradient">Launchpad</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-2">
              {t("footer.tagline")} Immersive client simulations that turn freelancers into
              job-ready Virtual Assistants.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[Send, MessageCircle, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid size-9 place-items-center rounded-full border border-[var(--border-md)] glass text-ink-2 transition-colors hover:text-ink hover:bg-[var(--glass-hover)]"
                  aria-label="social"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold tracking-tight">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-ink-2 transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-sm text-ink-3 sm:flex-row">
          <p>© {year} VA Launchpad. {t("footer.rights")}</p>
          <p className="flex items-center gap-1.5">
            Made for Filipino freelancers <span className="text-base">🇵🇭</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
