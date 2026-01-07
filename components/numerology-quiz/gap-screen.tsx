"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { ProgressBar } from "./progress-bar"

interface GapScreenProps {
  onSubmit: (gap: string) => void
}

const GAPS = [
  { color: "#EF4444", emoji: "🔴", text: "Muy lejos de donde quiero estar" },
  { color: "#F97316", emoji: "🟠", text: "A mitad de camino, pero trabado/a" },
  { color: "#EAB308", emoji: "🟡", text: "Cerca, pero algo me frena en el último paso" },
  { color: "#1F2937", emoji: "⚫", text: "Ni siquiera tengo claro a dónde quiero ir" },
]

export function GapScreen({ onSubmit }: GapScreenProps) {
  const [selected, setSelected] = useState<string | null>(null)

  const handleSelect = (gap: string) => {
    setSelected(gap)
    setTimeout(() => onSubmit(gap), 300)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ProgressBar currentStep={6} totalSteps={7} />

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3 text-center">
            ¿Dónde sentís que deberías estar vs dónde estás?
          </h2>
          <p className="text-gray-400 mb-8 text-center">La distancia entre tu vida actual y la que querés</p>

          <div className="space-y-3">
            {GAPS.map((gap) => (
              <button
                key={gap.text}
                onClick={() => handleSelect(gap.text)}
                className={`w-full glass rounded-xl p-4 flex items-center gap-4 text-left transition-all relative ${
                  selected === gap.text
                    ? "border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                    : "hover:border-white/20"
                }`}
              >
                <span className="text-xl">{gap.emoji}</span>
                <span className="text-white">{gap.text}</span>
                {selected === gap.text && (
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
