"use client"

import { useState } from "react"
import { ProgressBar } from "./progress-bar"

interface NameScreenProps {
  onSubmit: (name: string) => void
}

export function NameScreen({ onSubmit }: NameScreenProps) {
  const [name, setName] = useState("")

  const isValid = name.trim().length >= 2

  const handleSubmit = () => {
    if (isValid) {
      onSubmit(name.trim())
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ProgressBar currentStep={1} totalSteps={7} />

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">¿Cuál es tu nombre?</h2>
          <p className="text-gray-400 mb-8">Así personalizamos tu lectura</p>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ingresá tu nombre..."
            className="w-full glass rounded-xl px-6 py-4 text-2xl text-center text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all"
            autoFocus
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />

          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className={`w-full mt-8 py-4 px-8 rounded-xl text-lg font-bold transition-all ${
              isValid ? "btn-gold shadow-lg shadow-[#D4AF37]/20" : "bg-gray-700 text-gray-400 cursor-not-allowed"
            }`}
          >
            CONTINUAR
          </button>
        </div>
      </div>
    </div>
  )
}
