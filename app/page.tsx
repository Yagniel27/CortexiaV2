import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { BenefitsSection } from '@/components/benefits-section'
import { ArchitectureSection } from '@/components/architecture-section'
import { TokenomicsSection } from '@/components/tokenomics-section'
import { RoadmapSection } from '@/components/roadmap-section'
import { PresaleSection } from '@/components/presale-section'
import { UseCasesSection } from '@/components/use-cases-section'
import { CtaSection } from '@/components/cta-section'
import { NeuralBackground } from '@/components/neural-background'

export default function Page() {
  return (
    <main className="relative min-h-screen bg-[#0A0A0A] text-white overflow-hidden">
      <NeuralBackground />
      <HeroSection />
      <AboutSection />
      <BenefitsSection />
      <ArchitectureSection />
      <TokenomicsSection />
      <RoadmapSection />
      <PresaleSection />
      <UseCasesSection />
      <CtaSection />
    </main>
  )
}
