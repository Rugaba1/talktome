import { Header } from "@/components/header"
import { EmergencyBanner } from "@/components/emergency-banner"
import { Hero } from "@/components/hero"
import { TrustIndicators } from "@/components/trust-indicators"
import { About } from "@/components/about"
import { HowItWorks } from "@/components/how-it-works"
import { Mission } from "@/components/mission"
import { Statistics } from "@/components/statistics"
import { ConnectNow } from "@/components/connect-now"
import { WhatWeDo } from "@/components/what-we-do"
import { CoreValues } from "@/components/core-values"
import { Testimonials } from "@/components/testimonials"
import { ResourcesPreview } from "@/components/resources-preview"
import { CTABanner } from "@/components/cta-banner"
import { FAQ } from "@/components/faq"
import { Newsletter } from "@/components/newsletter"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <EmergencyBanner />
      <Header />
      <main className="min-h-screen">
        <Hero />
        <TrustIndicators />
        <About />
        <HowItWorks />
        <Mission />
        <Statistics />
        <ConnectNow />
        <WhatWeDo />
        <CoreValues />
        <Testimonials />
        <ResourcesPreview />
        <CTABanner />
        <FAQ />
        <Newsletter />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
