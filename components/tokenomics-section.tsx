'use client'

import { useState } from 'react'

export function TokenomicsSection() {
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null)

  const segments = [
    {
      label: 'Preventa (3 fases)',
      percentage: 30,
      color: '#0066FF',
      description: 'Fase 1: 5% | Fase 2: 10% | Fase 3: 15%',
    },
    {
      label: 'Recompensas/Nodos',
      percentage: 30,
      color: '#00D4FF',
      description: 'Incentivos para operadores de nodos y validadores',
    },
    {
      label: 'Ecosistema',
      percentage: 15,
      color: '#0099FF',
      description: 'Desarrollo, partnerships y crecimiento',
    },
    {
      label: 'DAO Treasury',
      percentage: 10,
      color: '#3399FF',
      description: 'Gobernanza descentralizada y propuestas',
    },
    {
      label: 'Equipo',
      percentage: 10,
      color: '#6699FF',
      description: 'Vesting de 24 meses para el equipo fundador',
    },
    {
      label: 'Airdrop',
      percentage: 5,
      color: '#99CCFF',
      description: 'Distribución comunitaria y early adopters',
    },
  ]

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-transparent via-[#00D4FF]/5 to-transparent">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">
          Tokenomics Interactivo
        </h2>
        <p className="text-xl text-gray-400 text-center mb-4 text-balance">
          Supply Total: 1,000,000,000 $CORTEX
        </p>
        <p className="text-lg text-[#00D4FF] text-center mb-16 font-mono">
          Hover sobre cada segmento para ver detalles
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Visual Pie Chart */}
          <div className="relative aspect-square max-w-md mx-auto w-full">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {segments.map((segment, index) => {
                const startAngle = segments
                  .slice(0, index)
                  .reduce((sum, s) => sum + (s.percentage / 100) * 360, 0)
                const endAngle = startAngle + (segment.percentage / 100) * 360
                const startRad = (startAngle - 90) * (Math.PI / 180)
                const endRad = (endAngle - 90) * (Math.PI / 180)

                const largeArcFlag = segment.percentage > 50 ? 1 : 0

                const x1 = 100 + 80 * Math.cos(startRad)
                const y1 = 100 + 80 * Math.sin(startRad)
                const x2 = 100 + 80 * Math.cos(endRad)
                const y2 = 100 + 80 * Math.sin(endRad)

                const scale = hoveredSegment === index ? 1.05 : 1
                const opacity = hoveredSegment === null || hoveredSegment === index ? 1 : 0.5

                return (
                  <g
                    key={index}
                    style={{
                      transform: `scale(${scale})`,
                      transformOrigin: '100px 100px',
                      transition: 'all 0.3s ease',
                      opacity,
                    }}
                    onMouseEnter={() => setHoveredSegment(index)}
                    onMouseLeave={() => setHoveredSegment(null)}
                    className="cursor-pointer"
                  >
                    <path
                      d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                      fill={segment.color}
                      stroke="#0A0A0A"
                      strokeWidth="2"
                    />
                  </g>
                )
              })}
              <circle cx="100" cy="100" r="45" fill="#0A0A0A" />
              <text
                x="100"
                y="95"
                textAnchor="middle"
                fill="#00D4FF"
                fontSize="16"
                fontWeight="bold"
              >
                1B
              </text>
              <text
                x="100"
                y="110"
                textAnchor="middle"
                fill="#00D4FF"
                fontSize="12"
              >
                $CORTEX
              </text>
            </svg>
          </div>

          {/* Legend */}
          <div className="space-y-4">
            {segments.map((segment, index) => (
              <div
                key={index}
                className={`bg-[#0A0A0A] border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                  hoveredSegment === index
                    ? 'border-[#00D4FF] shadow-[0_0_25px_rgba(0,212,255,0.3)] scale-105'
                    : 'border-[#0066FF]/30'
                }`}
                onMouseEnter={() => setHoveredSegment(index)}
                onMouseLeave={() => setHoveredSegment(null)}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-6 h-6 rounded-lg flex-shrink-0"
                    style={{ backgroundColor: segment.color }}
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-bold">{segment.label}</p>
                      <p className="text-xl font-bold text-[#00D4FF]">
                        {segment.percentage}%
                      </p>
                    </div>
                    {hoveredSegment === index && (
                      <p className="text-sm text-gray-400 mt-2">
                        {segment.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
