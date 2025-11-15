export function ArchitectureSection() {
  const techStack = [
    { title: 'Blockchain', value: 'BNB Smart Chain' },
    { title: 'Almacenamiento', value: 'Arweave + Filecoin' },
    { title: 'Integraciones', value: 'Render, Akash, Chainlink' },
    { title: 'Consenso', value: 'PoCI – Proof of Compute Integrity' },
  ]

  return (
    <section className="relative py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">
          Arquitectura Técnica
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16 text-balance">
          Infraestructura robusta y escalable para la IA descentralizada
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-[#0066FF]/10 to-transparent border border-[#0066FF]/30 rounded-2xl p-8 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <p className="text-sm font-mono text-[#00D4FF] mb-2">
                  {tech.title}
                </p>
                <p className="text-2xl font-bold">{tech.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
