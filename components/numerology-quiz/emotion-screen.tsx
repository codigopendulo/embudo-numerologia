"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { ProgressBar } from "./progress-bar"

interface EmotionScreenProps {
  onSubmit: (emotion: string) => void
}

const EMOTIONS = [
  { emoji: "😰", text: "Ansiedad o inquietud constante" },
  { emoji: "😮‍💨", text: "Agotamiento, sin energía para nada" },
  { emoji: "😤", text: "Frustración o bronca contenida" },
  { emoji: "😶", text: "Vacío o falta de propósito" },
  { emoji: "😨", text: "Miedo o inseguridad sobre el futuro" },
]

export function EmotionScreen({ onSubmit }: EmotionScreenProps) {
  const [selected, setSelected] = useState<string | null>(null)

  const handleSelect = (emotion: string) => {
    setSelected(emotion)
    setTimeout(() => onSubmit(emotion), 300)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ProgressBar currentStep={5} totalSteps={7} />

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3 text-center">
            ¿Cómo te sentís la mayoría de los días?
          </h2>
          <p className="text-gray-400 mb-8 text-center">La emoción que más te domina últimamente</p>

          <div className="space-y-3">
            {EMOTIONS.map((emotion) => (
              <button
                key={emotion.text}
                onClick={() => handleSelect(emotion.text)}
                className={`w-full glass rounded-xl p-4 flex items-center gap-4 text-left transition-all relative ${
                  selected === emotion.text
                    ? "border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                    : "hover:border-white/20"
                }`}
              >
                <span className="text-2xl">{emotion.emoji}</span>
                <span className="text-white">{emotion.text}</span>
                {selected === emotion.text && (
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
