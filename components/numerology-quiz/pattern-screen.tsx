"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { ProgressBar } from "./progress-bar"

interface PatternScreenProps {
  onSubmit: (pattern: string) => void
}

const PATTERNS = [
  "Arranco cosas con entusiasmo y después las abandono",
  "Siempre atraigo el mismo tipo de personas",
  "El dinero entra pero nunca se queda",
  "Me cuesta poner límites y termino agotado/a",
  "Siento que estoy para más pero algo me frena",
]

export function PatternScreen({ onSubmit }: PatternScreenProps) {
  const [selected, setSelected] = useState<string | null>(null)

  const handleSelect = (pattern: string) => {
    setSelected(pattern)
    setTimeout(() => onSubmit(pattern), 300)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ProgressBar currentStep={4} totalSteps={7} />

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3 text-center">
            ¿Qué patrón sentís que se repite en tu vida?
          </h2>
          <p className="text-gray-400 mb-8 text-center">Sé honesto/a, nadie más ve esto</p>

          <div className="space-y-3">
            {PATTERNS.map((pattern) => (
              <button
                key={pattern}
                onClick={() => handleSelect(pattern)}
                className={`w-full glass rounded-xl p-4 text-left transition-all relative ${
                  selected === pattern
                    ? "border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                    : "hover:border-white/20"
                }`}
              >
                <span className="text-white">{pattern}</span>
                {selected === pattern && (
                  <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
