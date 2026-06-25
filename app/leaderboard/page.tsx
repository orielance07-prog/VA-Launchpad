"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Trophy, Flame, Star, Rocket, Crown, Medal } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const niches = ["All Niches", "E-commerce", "Executive Support", "Social Media", "Bookkeeping", "Real Estate", "Healthcare"]

const allVAs = [
  { rank: 1,  name: "Mariane dela Cruz",   location: "Cebu City",    niche: "E-commerce",        xp: 48_200, missions: 34, streak: 82, stars: 5.0, photo: "https://i.pravatar.cc/56?img=47" },
  { rank: 2,  name: "Joshua Ramirez",       location: "Davao City",   niche: "Executive Support", xp: 41_650, missions: 29, streak: 61, stars: 4.9, photo: "https://i.pravatar.cc/56?img=12" },
  { rank: 3,  name: "Aira Bautista",        location: "Manila",       niche: "Social Media",      xp: 38_800, missions: 27, streak: 44, stars: 4.9, photo: "https://i.pravatar.cc/56?img=44" },
  { rank: 4,  name: "Kevin Tan",            location: "Iloilo City",  niche: "Bookkeeping",       xp: 31_400, missions: 22, streak: 38, stars: 4.8, photo: "https://i.pravatar.cc/56?img=68" },
  { rank: 5,  name: "Patricia Lim",         location: "Quezon City",  niche: "Real Estate",       xp: 28_900, missions: 20, streak: 33, stars: 4.8, photo: "https://i.pravatar.cc/56?img=48" },
  { rank: 6,  name: "Daniel Reyes",         location: "Baguio City",  niche: "Healthcare",        xp: 26_550, missions: 19, streak: 64, stars: 4.7, photo: "https://i.pravatar.cc/56?img=33" },
  { rank: 7,  name: "Kyla Santos",          location: "Cagayan de Oro", niche: "E-commerce",      xp: 22_100, missions: 16, streak: 21, stars: 4.7, photo: "https://i.pravatar.cc/56?img=49" },
  { rank: 8,  name: "Andrei Villanueva",    location: "Pasig City",   niche: "Social Media",      xp: 19_800, missions: 14, streak: 18, stars: 4.6, photo: "https://i.pravatar.cc/56?img=15" },
  { rank: 9,  name: "Clarisse Mendoza",     location: "Marikina",     niche: "Bookkeeping",       xp: 17_200, missions: 12, streak: 14, stars: 4.6, photo: "https://i.pravatar.cc/56?img=50" },
  { rank: 10, name: "Rhea Ocampo",          location: "Zamboanga",    niche: "Real Estate",       xp: 15_400, missions: 11, streak: 9,  stars: 4.5, photo: "https://i.pravatar.cc/56?img=45" },
  { rank: 11, name: "Marc Tolentino",       location: "San Fernando", niche: "Executive Support", xp: 13_700, missions: 10, streak: 11, stars: 4.5, photo: "https://i.pravatar.cc/56?img=17" },
  { rank: 12, name: "Ina Ferrer",           location: "Batangas",     niche: "Healthcare",        xp: 11_900, missions: 9,  streak: 7,  stars: 4.4, photo: "https://i.pravatar.cc/56?img=36" },
]

function formatXP(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
}

const podiumOrder = [allVAs[1], allVAs[0], allVAs[2]]

export default function LeaderboardPage() {
  const [activeNiche, setActiveNiche] = useState("All Niches")

  const filtered = activeNiche === "All Niches"
    ? allVAs
    : allVAs.filter((v) => v.niche === activeNiche)

  return (
    <div className="min-h-screen px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold mb-5"
              style={{ background: "var(--label-bg)", color: "var(--label-text)", borderColor: "var(--label-border)" }}>
              <Trophy className="size-3.5" /> Updated weekly
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              VA Launchpad{" "}
              <span className="text-gradient">Leaderboard</span>
            </h1>
            <p className="mt-4 text-lg text-ink-2">
              The most dedicated VAs in the Philippines — ranked by XP, missions completed, and client ratings.
            </p>
          </motion.div>
        </div>

        {/* Podium */}
        <div className="mb-14 flex items-end justify-center gap-4">
          {podiumOrder.map((va, idx) => {
            const heights = ["h-28", "h-36", "h-24"]
            const icons = [<Medal key={0} className="size-5 text-[#C0C0C0]" />, <Crown key={1} className="size-6 text-[#FFD700]" />, <Medal key={2} className="size-5 text-[#CD7F32]" />]
            const labels = ["2nd", "1st", "3rd"]
            return (
              <motion.div
                key={va.rank}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="flex flex-col items-center gap-2"
              >
                <img
                  src={va.photo}
                  alt={va.name}
                  className="size-14 rounded-full object-cover ring-2 ring-[var(--border-md)]"
                />
                <div className="text-center">
                  <div className="text-sm font-bold">{va.name.split(" ")[0]}</div>
                  <div className="text-xs text-ink-3">{formatXP(va.xp)} XP</div>
                </div>
                <div className={cn("flex w-24 items-end justify-center rounded-t-2xl bg-brand-gradient shadow-card", heights[idx])}>
                  <div className="pb-3 text-center">
                    {icons[idx]}
                    <div className="mt-1 text-xs font-bold text-white">{labels[idx]}</div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Niche filter */}
        <div className="mb-6 flex flex-wrap gap-2">
          {niches.map((n) => (
            <button
              key={n}
              onClick={() => setActiveNiche(n)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                activeNiche === n
                  ? "bg-brand-gradient text-white shadow-card"
                  : "border border-[var(--border-md)] text-ink-2 hover:text-ink",
              )}
            >
              {n}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-3xl glass shadow-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-xs text-ink-3">
                <th className="px-5 py-3.5 text-left font-semibold">#</th>
                <th className="px-4 py-3.5 text-left font-semibold">VA</th>
                <th className="hidden px-4 py-3.5 text-left font-semibold sm:table-cell">Niche</th>
                <th className="px-4 py-3.5 text-right font-semibold">XP</th>
                <th className="hidden px-4 py-3.5 text-right font-semibold md:table-cell">Missions</th>
                <th className="hidden px-4 py-3.5 text-right font-semibold lg:table-cell">Streak</th>
                <th className="px-5 py-3.5 text-right font-semibold">Rating</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((va, i) => (
                <motion.tr
                  key={va.rank}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.35 }}
                  className={cn(
                    "border-b border-[var(--border)] transition-colors hover:bg-[var(--glass-hover)]",
                    i === filtered.length - 1 && "border-0",
                  )}
                >
                  <td className="px-5 py-4">
                    <span className={cn(
                      "inline-flex size-7 items-center justify-center rounded-full text-xs font-bold",
                      va.rank === 1 && "bg-[rgba(255,215,0,0.15)] text-[#B8960C]",
                      va.rank === 2 && "bg-[rgba(192,192,192,0.15)] text-[#7A7A7A]",
                      va.rank === 3 && "bg-[rgba(205,127,50,0.15)] text-[#9A5C1A]",
                      va.rank > 3 && "text-ink-3",
                    )}>
                      {va.rank}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={va.photo}
                        alt={va.name}
                        className="size-9 shrink-0 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-semibold text-ink">{va.name}</div>
                        <div className="text-xs text-ink-3">{va.location}</div>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-4 sm:table-cell">
                    <span className="rounded-full bg-[var(--page-alt)] px-2.5 py-1 text-xs font-medium text-ink-2">
                      {va.niche}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right font-bold text-ink">{formatXP(va.xp)}</td>
                  <td className="hidden px-4 py-4 text-right text-ink-2 md:table-cell">{va.missions}</td>
                  <td className="hidden px-4 py-4 text-right lg:table-cell">
                    <span className="inline-flex items-center gap-1 text-[var(--amber)]">
                      <Flame className="size-3.5" fill="currentColor" />
                      {va.streak}d
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="inline-flex items-center gap-1 font-semibold text-ink">
                      <Star className="size-3.5 text-[var(--amber)]" fill="currentColor" />
                      {va.stars.toFixed(1)}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <p className="mb-4 text-sm text-ink-2">Want to appear on this leaderboard?</p>
          <Button href="/simulation" size="lg">
            Start your first mission <Rocket className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
