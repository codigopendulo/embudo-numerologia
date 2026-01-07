"use client"

import { ProgressBar } from "./progress-bar"

interface AreaScreenProps {
  onSubmit: (area: string) => void
}

const AREAS = [
  {
    icon: "💰",
    title: "Dinero y abundancia",
    description: "Sentís que el dinero no fluye o se va rápido",
  },
  {
    icon: "💔",
    title: "Amor y relaciones",
    description: "Repetís patrones o te cuesta conectar",
  },
  {
    icon: "⚡",
    title: "Energía y salud",
    description: "Agotamiento, ansiedad o malestares físicos",
  },
  {
    icon: "🎯",
    title: "Propósito y dirección",
    description: "No sabés para dónde ir o qué decisión tomar",
  },
]

export function AreaScreen({ onSubmit }: AreaScreenProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <ProgressBar currentStep={3} totalSteps={7} />

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3 text-center">
            ¿En qué área te sentís más trabado/a?
          </h2>
          <p className="text-gray-400 mb-8 text-center">Elegí la que más resuene con vos ahora</p>

          <div className="space-y-3">
            {AREAS.map((area) => (
              <button
                key={area.title}
                onClick={() => onSubmit(area.title)}
                className="w-full glass rounded-xl p-4 flex items-center gap-4 text-left hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all group"
              >
                <span className="text-3xl">{area.icon}</span>
                <div>
                  <h3 className="font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-sm text-gray-400">{area.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
