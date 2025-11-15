export function UseCasesSection() {
  const useCases = [
    {
      title: 'Startups AI',
      description: 'Acceso a poder de cómputo descentralizado sin infraestructura costosa',
      icon: '🚀',
    },
    {
      title: 'Investigadores',
      description: 'Monetiza tus datasets y modelos entrenados en un marketplace abierto',
      icon: '🔬',
    },
    {
      title: 'DePIN',
      description: 'Contribuye con tu hardware y gana recompensas en $CORTEX',
      icon: '⚡',
    },
    {
      title: 'Comunidad',
      description: 'Participa en la gobernanza y el futuro de la IA descentralizada',
      icon: '🌐',
    },
  ]

  return (
    <section className="relative py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">
          Casos de Uso
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16 text-balance">
          Construyendo valor para todos los participantes del ecosistema
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#0A0A0A] to-[#1A1A2E] border border-[#0066FF]/30 rounded-3xl p-8 hover:border-[#00D4FF] hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] transition-all duration-300"
            >
              <div className="text-5xl mb-4">{useCase.icon}</div>
              <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
              <p className="text-gray-400">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
