export function RoadmapSection() {
  const roadmap = [
    {
      quarter: 'Q1 2026',
      title: 'MVP Testnet',
      description: 'Lanzamiento de red de pruebas y primeros nodos',
    },
    {
      quarter: 'Q3 2026',
      title: 'Train-to-Earn',
      description: 'Sistema de recompensas por entrenamiento de modelos',
    },
    {
      quarter: 'Q1 2027',
      title: 'Gobernanza DAO',
      description: 'Descentralización completa de decisiones',
    },
    {
      quarter: 'Q3 2027',
      title: 'Mainnet + DeFi',
      description: 'Lanzamiento de red principal y ecosistema DeFi',
    },
  ]

  return (
    <section className="relative py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">
          El Camino
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16 text-balance">
          Roadmap 2026–2027
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {roadmap.map((item, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-[#0066FF]/10 to-transparent border border-[#00D4FF]/30 rounded-3xl p-6 hover:border-[#00D4FF] hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] transition-all duration-300 group"
            >
              <div className="absolute top-6 right-6 text-5xl font-bold text-[#00D4FF]/10 group-hover:text-[#00D4FF]/20 transition-colors">
                0{index + 1}
              </div>
              <p className="text-sm font-mono text-[#00D4FF] mb-2">
                {item.quarter}
              </p>
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
