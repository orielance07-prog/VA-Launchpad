import { Hero } from "@/components/sections/Hero"
import { FeatureShowcase } from "@/components/sections/FeatureShowcase"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { NichePreview } from "@/components/sections/NichePreview"
import { Testimonials } from "@/components/sections/Testimonials"
import { AboutFounder } from "@/components/sections/AboutFounder"
import { Pricing } from "@/components/sections/Pricing"
import { EmailCapture } from "@/components/sections/EmailCapture"
import { FAQ } from "@/components/sections/FAQ"
import { CTASection } from "@/components/sections/CTASection"

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureShowcase />
      <HowItWorks />
      <NichePreview />
      <Testimonials />
      <AboutFounder />
      <Pricing />
      <EmailCapture />
      <FAQ />
      <CTASection />
    </>
  )
}
