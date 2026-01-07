"use client"

import { useState, useEffect } from "react"
import { ProgressBar } from "./progress-bar"

interface LoadingScreenProps {
  onComplete: () => void
}

const LOADING_TEXTS = [
  { threshold: 15, main: "Conectando con la matriz numérica...", sub: "" },
  { threshold: 30, main: "Analizando tu fecha de nacimiento...", sub: "" },
  { threshold: 45, main: "Detectando patrones en tu código...", sub: "" },
  { threshold: 60, main: "Cruzando con tu área de bloqueo...", sub: "" },
  { threshold: 75, main: "Identificando ciclos kármicos...", sub: "Encontramos algo importante..." },
  { threshold: 90, main: "Desencriptando tu expediente personal...", sub: "" },
  { threshold: 99, main: "Preparando revelaciones...", sub: "" },
  { threshold: 100, main: "EXPEDIENTE LISTO", sub: "Lo que vas a ver puede incomodarte un poco." },
]

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [currentText, setCurrentText] = useState(LOADING_TEXTS[0])

  useEffect(() => {
    const duration = 5500 // 5.5 seconds total
    const interval = 50 // Update every 50ms
    const steps = duration / interval
    const increment = 100 / steps

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + increment, 100)

        // Find the appropriate text based on progress
        const textEntry = LOADING_TEXTS.find((t) => next <= t.threshold) || LOADING_TEXTS[LOADING_TEXTS.length - 1]
        setCurrentText(textEntry)

        if (next >= 100) {
          clearInterval(timer)
          setTimeout(onComplete, 800)
        }

        return next
      })
    }, interval)

    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <ProgressBar currentStep={7} totalSteps={7} isProcessing />

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="text-center">
          {/* Spinning circle with percentage */}
          <div className="relative w-32 h-32 mx-auto mb-8">
            {/* Outer spinning ring */}
            <div className="absolute inset-0 rounded-full border-4 border-[#D4AF37]/20" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#D4AF37] animate-spin-slow" />

            {/* Percentage text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-3xl text-gold-gradient font-bold">{Math.round(progress)}%</span>
            </div>
          </div>

          {/* Status text */}
          <p className="text-white text-lg font-medium mb-2 h-7">{currentText.main}</p>
          <p className="text-[#D4AF37] text-sm h-5">{currentText.sub}</p>

          {/* Progress bar */}
          <div className="w-64 h-1 bg-white/10 rounded-full mx-auto mt-8 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F8E7B6] rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
