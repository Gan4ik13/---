import { HeroSection } from '@/components/sections/hero'
import { ServicesSection } from '@/components/sections/services'
import { HowItWorksSection } from '@/components/sections/how-it-works'
import { TrustSection } from '@/components/sections/trust'
import { StatsSection } from '@/components/sections/stats'
import { ReviewsSection } from '@/components/sections/reviews'
import { FAQSection } from '@/components/sections/faq'
import { CTASection } from '@/components/sections/cta'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <TrustSection />
      <StatsSection />
      <ReviewsSection />
      <FAQSection />
      <CTASection />
    </>
  )
}
