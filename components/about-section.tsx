export function AboutSection() {
  const features = [
    { icon: '💰', text: 'Compute-to-Earn' },
    { icon: '🧠', text: 'Train-to-Earn' },
    { icon: '💵', text: 'Monetización de datos y modelos' },
    { icon: '🔗', text: 'Infraestructura descentralizada' },
  ]

  return (
    <section className="relative py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">
          Red DePIN + AI sobre BNB Smart Chain
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto text-balance">
          Construyendo la infraestructura descentralizada del futuro de la IA
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#0A0A0A] to-[#1A1A2E] border border-[#00D4FF]/20 rounded-3xl p-8 hover:border-[#00D4FF] hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] transition-all duration-300"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <p className="text-lg font-medium">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
