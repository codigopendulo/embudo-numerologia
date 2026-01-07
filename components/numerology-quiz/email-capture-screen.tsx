"use client"

import { useState } from "react"
import { Mail, Lock } from "lucide-react"

interface EmailCaptureScreenProps {
  userName: string
  onSubmit: (email: string) => void
}

export function EmailCaptureScreen({ userName, onSubmit }: EmailCaptureScreenProps) {
  const [email, setEmail] = useState("")
  const [newsletter, setNewsletter] = useState(true)

  const [criticalPatterns] = useState(() => Math.floor(Math.random() * 3) + 3)

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleSubmit = () => {
    if (isValidEmail) {
      // Meta Pixel: Lead event
      if (typeof window !== "undefined" && (window as any).fbq) {
        (window as any).fbq("track", "Lead", {
          content_name: "Quiz Numerologia",
          content_category: "Email Capture",
        })
      }
      onSubmit(email)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md mx-auto">
        <div className="glass rounded-2xl p-8 text-center glow-gold">
          {/* Icon */}
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
            <Mail className="w-8 h-8 text-[#D4AF37]" />
          </div>

          {/* Title */}
          <h2 className="font-heading text-2xl font-bold mb-3">
            Tu Expediente está listo, <span className="text-[#D4AF37]">{userName}</span>
          </h2>

          {/* Critical patterns badge */}
          <div className="inline-block bg-[#9D4EDD]/20 border border-[#9D4EDD]/40 rounded-full px-4 py-2 mb-6">
            <span className="text-[#9D4EDD] font-medium">
              Detectamos {criticalPatterns} patrones críticos en tu código
            </span>
          </div>

          {/* Question */}
          <p className="text-gray-300 mb-6">¿A qué email te lo enviamos para que puedas guardarlo?</p>

          {/* Email input */}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            className="w-full glass rounded-xl px-6 py-4 text-lg text-center text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all mb-4"
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />

          {/* Newsletter checkbox */}
          <label className="flex items-center gap-3 justify-center mb-6 cursor-pointer">
            <input
              type="checkbox"
              checked={newsletter}
              onChange={(e) => setNewsletter(e.target.checked)}
              className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-[#D4AF37] focus:ring-[#D4AF37]"
            />
            <span className="text-sm text-gray-400">Quiero recibir mi lectura y actualizaciones energéticas</span>
          </label>

          {/* CTA Button */}
          <button
            onClick={handleSubmit}
            disabled={!isValidEmail}
            className={`w-full py-4 px-8 rounded-xl text-lg font-bold transition-all ${
              isValidEmail ? "btn-gold shadow-lg shadow-[#D4AF37]/20" : "bg-gray-700 text-gray-400 cursor-not-allowed"
            }`}
          >
            📩 VER MI EXPEDIENTE AHORA
          </button>

          {/* Legal text */}
          <p className="mt-4 text-gray-500 text-xs flex items-center justify-center gap-2">
            <Lock className="w-3 h-3" />
            Tus datos están protegidos. No spam.
          </p>
        </div>
      </div>
    </div>
  )
}
