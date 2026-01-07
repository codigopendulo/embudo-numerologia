"use client"

interface ProductMockupProps {
  userName: string
  lifePathNumber: number
  arquetipo: string
  userResponses?: {
    area?: string
    pattern?: string
  }
}

export function ProductMockup({ userName, lifePathNumber, arquetipo, userResponses }: ProductMockupProps) {
  return (
    <div className="relative mx-auto w-full max-w-xs">
      <div className="absolute inset-0 bg-[#D4AF37]/30 blur-[40px] rounded-3xl animate-pulse-glow" />

      {/* Main document */}
      <div className="relative">
        <div className="absolute -bottom-3 -right-3 w-full h-full bg-[#0a0a12] rounded-2xl border border-[#D4AF37]/10" />
        <div className="absolute -bottom-2 -right-2 w-full h-full bg-[#12121a] rounded-2xl border border-[#D4AF37]/20" />
        <div className="absolute -bottom-1 -right-1 w-full h-full bg-[#1a1a2e] rounded-2xl border border-[#D4AF37]/30" />

        {/* Main document */}
        <div className="relative glass rounded-2xl border-2 border-[#D4AF37]/50 p-6 glow-gold">
          <div className="absolute -top-3 -right-3 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            PERSONAL
          </div>

          {/* Header con sello */}
          <div className="text-center mb-4">
            <div className="text-[#D4AF37] text-[10px] font-medium tracking-[0.3em] mb-1">EXPEDIENTE NUMEROLÓGICO</div>
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto" />
          </div>

          <div className="text-center mb-3 relative">
            <div className="absolute inset-0 bg-[#D4AF37]/10 blur-xl rounded-full" />
            <span className="relative text-5xl font-bold text-gold-gradient">{lifePathNumber}</span>
          </div>

          {/* Arquetipo */}
          <div className="text-center mb-3">
            <span className="font-serif text-base text-[#F8E7B6]">{arquetipo}</span>
          </div>

          {/* Separador */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-3" />

          {/* User name destacado */}
          <div className="text-center mb-4">
            <span className="text-white font-bold text-lg">{userName}</span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-start gap-2 text-gray-400">
              <span className="text-[#D4AF37] mt-0.5">▸</span>
              <span className="line-clamp-1">Área: {userResponses?.area || "Personalizado"}</span>
            </div>
            <div className="flex items-start gap-2 text-gray-400">
              <span className="text-[#D4AF37] mt-0.5">▸</span>
              <span className="line-clamp-1">Patrón detectado</span>
            </div>
            <div className="flex items-start gap-2 text-gray-400">
              <span className="text-[#D4AF37] mt-0.5">▸</span>
              <span className="line-clamp-1">Protocolo de activación</span>
            </div>
            <div className="flex items-start gap-2 text-gray-400">
              <span className="text-[#D4AF37] mt-0.5">▸</span>
              <span className="line-clamp-1">Calendario 12 meses</span>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-white/10 text-center">
            <span className="text-[10px] text-gray-500">Creado exclusivamente para vos</span>
          </div>
        </div>
      </div>
    </div>
  )
}
