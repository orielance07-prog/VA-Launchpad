export type Lang = "en" | "tl"

/**
 * Lightweight i18n dictionary. Keys are dot-namespaced by surface.
 * Only UI chrome + key marketing copy are translated for the prototype —
 * enough to demonstrate a full English / Tagalog experience.
 */
export const dictionaries = {
  en: {
    "nav.howItWorks": "How it works",
    "nav.features": "Features",
    "nav.niches": "Niches",
    "nav.pricing": "Pricing",
    "nav.dashboard": "Dashboard",
    "nav.signin": "Sign in",
    "nav.launch": "Launch app",

    "hero.badge": "Train like you're already hired",
    "hero.title1": "Become a job-ready VA by",
    "hero.titleHighlight": "doing the actual job",
    "hero.subtitle":
      "VA Launchpad drops you into realistic client simulations — real tools, real deadlines, real client personalities. No more passive video courses. Level up by getting the work done.",
    "hero.ctaPrimary": "Find my niche",
    "hero.ctaSecondary": "Try a live mission",
    "hero.stat1": "Active learners",
    "hero.stat2": "Mission scenarios",
    "hero.stat3": "Hired in 90 days",

    "features.label": "The platform",
    "features.title": "Everything a real client throws at you — simulated",
    "features.subtitle":
      "Nine systems working together to turn practice into a portfolio, and a portfolio into a paycheck.",

    "how.label": "The mission loop",
    "how.title": "Every mission mirrors a real client engagement",
    "how.subtitle": "Onboarding to invoice — the full freelance lifecycle, gamified.",
    "how.step1.title": "Onboarding",
    "how.step1.desc": "Meet your client, read the brief, accept the deliverables and deadline.",
    "how.step2.title": "Execution",
    "how.step2.desc": "Work the real tools while your client messages you in character.",
    "how.step3.title": "Reporting",
    "how.step3.desc": "Summarize results into a clean end-of-day report.",
    "how.step4.title": "Invoice",
    "how.step4.desc": "Auto-generate an invoice, earn XP, and bank a portfolio piece.",

    "niches.label": "Specializations",
    "niches.title": "Pick a niche. Master a craft.",
    "niches.subtitle": "Seven in-demand VA specializations, each with its own mission track.",
    "niches.cta": "Explore track",

    "pricing.label": "Pricing",
    "pricing.title": "Start free. Upgrade when you land clients.",
    "pricing.subtitle": "Every plan includes the full simulation engine.",
    "pricing.cta": "Get started",
    "pricing.popular": "Most popular",
    "pricing.perMonth": "/mo",

    "cta.title": "Your first client is waiting.",
    "cta.subtitle": "Run a real mission in the next five minutes — no card, no fluff.",
    "cta.button": "Start a mission",

    "footer.tagline": "Practice the job. Land the job.",
    "footer.rights": "All rights reserved.",

    "sim.title": "Live Mission",
    "sim.accept": "Accept mission",
    "sim.brief": "Client brief",
    "sim.deliverables": "Deliverables",
    "sim.deadline": "Deadline",
    "sim.personality": "Personality",
    "sim.send": "Send",
    "sim.submitReport": "Submit report",
    "sim.completeMission": "Complete mission",
    "sim.timeLeft": "Time left",
    "sim.stage.onboarding": "Onboarding",
    "sim.stage.execution": "Execution",
    "sim.stage.reporting": "Reporting",
    "sim.stage.invoice": "Invoice",
    "sim.reward.title": "Mission complete!",
    "sim.reward.addPortfolio": "Add to portfolio",
    "sim.reward.backDash": "Back to dashboard",

    "common.level": "Level",
    "common.xp": "XP",
    "common.streak": "day streak",
    "common.backHome": "Back to home",
  },
  tl: {
    "nav.howItWorks": "Paano gumagana",
    "nav.features": "Mga feature",
    "nav.niches": "Mga niche",
    "nav.pricing": "Presyo",
    "nav.dashboard": "Dashboard",
    "nav.signin": "Mag-sign in",
    "nav.launch": "Buksan ang app",

    "hero.badge": "Mag-ensayo na parang empleyado ka na",
    "hero.title1": "Maging handa sa trabaho bilang VA sa",
    "hero.titleHighlight": "paggawa mismo ng trabaho",
    "hero.subtitle":
      "Ihuhulog ka ng VA Launchpad sa makatotohanang client simulations — totoong tools, totoong deadline, totoong ugali ng kliyente. Tapos na ang mga panonood lang ng video. Mag-level up sa pamamagitan ng pagtapos ng trabaho.",
    "hero.ctaPrimary": "Hanapin ang niche ko",
    "hero.ctaSecondary": "Subukan ang live mission",
    "hero.stat1": "Aktibong mag-aaral",
    "hero.stat2": "Mga mission scenario",
    "hero.stat3": "Na-hire sa 90 araw",

    "features.label": "Ang platform",
    "features.title": "Lahat ng ibibigay ng totoong kliyente — na-simulate",
    "features.subtitle":
      "Siyam na sistema na magkakasama para gawing portfolio ang ensayo, at sahod ang portfolio.",

    "how.label": "Ang mission loop",
    "how.title": "Bawat mission ay tulad ng totoong client engagement",
    "how.subtitle": "Mula onboarding hanggang invoice — buong freelance lifecycle, gamified.",
    "how.step1.title": "Onboarding",
    "how.step1.desc": "Kilalanin ang kliyente, basahin ang brief, tanggapin ang deliverables at deadline.",
    "how.step2.title": "Execution",
    "how.step2.desc": "Gamitin ang totoong tools habang nagme-message ang kliyente in character.",
    "how.step3.title": "Reporting",
    "how.step3.desc": "Ibuod ang resulta sa malinis na end-of-day report.",
    "how.step4.title": "Invoice",
    "how.step4.desc": "Awtomatikong invoice, kumita ng XP, at magdagdag ng portfolio piece.",

    "niches.label": "Mga espesyalisasyon",
    "niches.title": "Pumili ng niche. Husayan ang craft.",
    "niches.subtitle": "Pitong in-demand na VA specialization, bawat isa may sariling mission track.",
    "niches.cta": "Tuklasin ang track",

    "pricing.label": "Presyo",
    "pricing.title": "Simula nang libre. Mag-upgrade kapag may kliyente na.",
    "pricing.subtitle": "Kasama sa lahat ng plano ang buong simulation engine.",
    "pricing.cta": "Magsimula",
    "pricing.popular": "Pinakasikat",
    "pricing.perMonth": "/buwan",

    "cta.title": "Naghihintay na ang unang kliyente mo.",
    "cta.subtitle": "Mag-run ng totoong mission sa susunod na limang minuto — walang card, walang arte.",
    "cta.button": "Magsimula ng mission",

    "footer.tagline": "Ensayuhin ang trabaho. Makuha ang trabaho.",
    "footer.rights": "Nakalaan ang lahat ng karapatan.",

    "sim.title": "Live na Mission",
    "sim.accept": "Tanggapin ang mission",
    "sim.brief": "Brief ng kliyente",
    "sim.deliverables": "Mga deliverable",
    "sim.deadline": "Deadline",
    "sim.personality": "Ugali",
    "sim.send": "Ipadala",
    "sim.submitReport": "Isumite ang report",
    "sim.completeMission": "Tapusin ang mission",
    "sim.timeLeft": "Natitirang oras",
    "sim.stage.onboarding": "Onboarding",
    "sim.stage.execution": "Execution",
    "sim.stage.reporting": "Reporting",
    "sim.stage.invoice": "Invoice",
    "sim.reward.title": "Tapos na ang mission!",
    "sim.reward.addPortfolio": "Idagdag sa portfolio",
    "sim.reward.backDash": "Bumalik sa dashboard",

    "common.level": "Antas",
    "common.xp": "XP",
    "common.streak": "araw streak",
    "common.backHome": "Bumalik sa home",
  },
} as const

export type TranslationKey = keyof (typeof dictionaries)["en"]
