"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Rocket } from "lucide-react"
import { useT } from "@/components/providers/LanguageProvider"
import { ThemeToggle } from "./ThemeToggle"
import { LanguageToggle } from "./LanguageToggle"
import { ScrollProgress } from "@/components/effects/ScrollProgress"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const links = [
  { key: "nav.howItWorks", href: "/#how" },
  { key: "nav.features", href: "/#features" },
  { key: "nav.niches", href: "/#niches" },
  { key: "nav.pricing", href: "/#pricing" },
  { key: "nav.dashboard", href: "/dashboard" },
] as const

const extraLinks = [
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "Hire a VA", href: "/hire" },
] as const

export function Navbar() {
  const t = useT()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <ScrollProgress />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "py-2.5" : "py-4",
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            className={cn(
              "flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300",
              scrolled ? "glass shadow-card" : "bg-transparent",
            )}
          >
            <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
              <span className="grid size-9 place-items-center rounded-xl bg-brand-gradient text-white shadow-card">
                <Rocket className="size-5" />
              </span>
              <span className="text-[1.05rem]">
                VA <span className="text-gradient">Launchpad</span>
              </span>
            </Link>

            <div className="hidden items-center gap-1 lg:flex">
              {links.map((l) => (
                <Link
                  key={l.key}
                  href={l.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-[var(--glass-hover)] hover:text-ink"
                >
                  {t(l.key)}
                </Link>
              ))}
              {extraLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-[var(--glass-hover)] hover:text-ink"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="hidden items-center gap-2 lg:flex">
              <LanguageToggle />
              <ThemeToggle />
              <Button href="/simulation" size="sm">
                {t("nav.launch")}
              </Button>
            </div>

            {/* Mobile */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle />
              <button
                aria-label="Menu"
                onClick={() => setOpen((v) => !v)}
                className="grid size-9 place-items-center rounded-full border border-[var(--border-md)] glass text-ink cursor-pointer"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                className="mt-2 overflow-hidden rounded-2xl glass shadow-card lg:hidden"
              >
                <div className="flex flex-col p-3">
                  {links.map((l) => (
                    <Link
                      key={l.key}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-sm font-medium text-ink-2 hover:bg-[var(--glass-hover)] hover:text-ink"
                    >
                      {t(l.key)}
                    </Link>
                  ))}
                  {extraLinks.map((l) => (
                    <Link
                      key={l.label}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-sm font-medium text-ink-2 hover:bg-[var(--glass-hover)] hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  ))}
                  <div className="mt-2 flex items-center justify-between gap-3 px-2">
                    <LanguageToggle />
                    <Button href="/simulation" size="sm" className="flex-1">
                      {t("nav.launch")}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  )
}
