import { Button } from '@/components/ui/button'

export function CtaSection() {
  return (
    <section className="relative py-32 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-[#0066FF] via-[#00D4FF] to-[#0066FF] bg-clip-text text-transparent text-balance">
          Explora la red que entrena la inteligencia del futuro
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            variant="outline"
            className="border-[#00D4FF] text-[#00D4FF] hover:bg-[#00D4FF]/10 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300 text-lg px-8 py-6"
          >
            📄 Whitepaper
          </Button>
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#0066FF] to-[#00D4FF] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300 text-lg px-8 py-6"
          >
            💬 Telegram
          </Button>
        </div>
        <p className="mt-12 text-gray-400">
          © 2026 CORTEXIA Protocol. Construyendo el futuro de la IA descentralizada.
        </p>
      </div>
    </section>
  )
}
