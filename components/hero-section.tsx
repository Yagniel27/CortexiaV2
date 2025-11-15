'use client'

import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="container mx-auto text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#0066FF] via-[#00D4FF] to-[#0066FF] bg-clip-text text-transparent animate-gradient bg-[length:200%_auto] text-balance">
          Descentraliza la inteligencia. Democratiza el poder.
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto text-balance">
          La red neuronal descentralizada que entrena, valida y monetiza
          inteligencia artificial.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#0066FF] to-[#00D4FF] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300 text-lg px-8 py-6"
            onClick={() =>
              document
                .getElementById('presale')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Únete a la Preventa
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-[#00D4FF] text-[#00D4FF] hover:bg-[#00D4FF]/10 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300 text-lg px-8 py-6"
          >
            Whitepaper
          </Button>
        </div>
      </div>
    </section>
  )
}
