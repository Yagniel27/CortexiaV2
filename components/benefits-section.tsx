export function BenefitsSection() {
  const benefits = [
    { label: 'Token', value: '$CORTEX' },
    { label: 'Preventa', value: '30% del supply' },
    { label: 'Vesting', value: '6 meses' },
    { label: 'Emisión', value: 'Decreciente' },
    { label: 'Recompensas', value: 'Real Yield' },
  ]

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-transparent via-[#0066FF]/5 to-transparent">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">
          Beneficios para Inversores
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16 text-balance">
          Equipo técnico con background en IA + blockchain
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-[#0A0A0A] border-2 border-[#0066FF]/30 rounded-2xl p-6 text-center hover:border-[#00D4FF] hover:shadow-[0_0_25px_rgba(0,102,255,0.3)] transition-all duration-300"
            >
              <p className="text-sm text-gray-400 mb-2">{benefit.label}</p>
              <p className="text-xl font-bold text-[#00D4FF]">
                {benefit.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
