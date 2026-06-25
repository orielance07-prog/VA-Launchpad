import type { Metadata } from "next"
import { Schibsted_Grotesk, Hanken_Grotesk, JetBrains_Mono, Caveat } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/providers/ThemeProvider"
import { LanguageProvider } from "@/components/providers/LanguageProvider"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { BackgroundOrbs } from "@/components/effects/BackgroundOrbs"

// Display: clean, confident geometric headings (invoko vibe). Body: warm + readable. Mono: HUD numbers.
const display = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"], display: "swap" })
const body = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], display: "swap" })
const mono = JetBrains_Mono({ variable: "--font-jb", subsets: ["latin"], display: "swap" })
// Hand-drawn annotation accent (invoko "nudge it" vibe)
const hand = Caveat({ variable: "--font-caveat", subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: "VA Launchpad — Become a job-ready Virtual Assistant by doing the job",
  description:
    "VA Launchpad turns Filipino freelancers into job-ready Virtual Assistants through immersive client simulations — real tools, real deadlines, real client personalities. Practice the job, land the job.",
  keywords: [
    "virtual assistant",
    "VA training",
    "Filipino freelancer",
    "client simulation",
    "gamified learning",
    "remote work",
  ],
  authors: [{ name: "VA Launchpad" }],
  openGraph: {
    title: "VA Launchpad — Practice the job. Land the job.",
    description: "Immersive client simulations that turn Filipino freelancers into job-ready Virtual Assistants. 12,400+ trained. 73% hired in 60 days.",
    type: "website",
    locale: "en_PH",
    siteName: "VA Launchpad",
  },
  twitter: {
    card: "summary_large_image",
    title: "VA Launchpad — Train like a VA. Get hired like one.",
    description: "Immersive client simulations that turn Filipino freelancers into job-ready VAs.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${hand.variable} antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen selection:bg-emerald-500 selection:text-white">
        <ThemeProvider>
          <LanguageProvider>
            <BackgroundOrbs />
            <Navbar />
            <main className="relative z-10">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
