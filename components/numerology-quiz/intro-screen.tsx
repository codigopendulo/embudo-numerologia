"use client"

import { Sparkles, Lock } from "lucide-react"

interface IntroScreenProps {
  onStart: () => void
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 bg-gradient-radial from-[#9D4EDD]/20 via-transparent to-transparent"
        style={{ background: "radial-gradient(ellipse at top, rgba(157, 78, 221, 0.15) 0%, transparent 50%)" }}
      />

      <div className="relative z-10 text-center max-w-md mx-auto">
        {/* Sparkles icon */}
        <div className="mb-8 flex justify-center">
          <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center animate-pulse">
            <Sparkles className="w-8 h-8 text-[#D4AF37]" />
          </div>
        </div>

        {/* Main title */}
        <h1 className="font-heading text-3xl md:text-4xl font-extrabold mb-6 leading-tight animate-in fade-in duration-700">
          Decodificá <span className="text-gold-gradient">Tu Fecha</span> de Nacimiento
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 text-lg mb-10 leading-relaxed animate-in fade-in duration-700 delay-200">
          Tu fecha de nacimiento no es un dato: es un código.
          <br />
          <span className="text-white">En los próximos 2 minutos vas a descubrir qué revela sobre vos.</span>
        </p>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="btn-gold w-full py-4 px-8 rounded-xl text-lg font-bold animate-shimmer bg-[length:200%_100%] shadow-lg shadow-[#D4AF37]/20"
        >
          🔮 DESCUBRIR MI CÓDIGO
        </button>

        {/* Security text */}
        <p className="mt-6 text-gray-500 text-sm flex items-center justify-center gap-2">
          <Lock className="w-4 h-4" />
          100% Privado y Seguro
        </p>
      </div>
    </div>
  )
}
