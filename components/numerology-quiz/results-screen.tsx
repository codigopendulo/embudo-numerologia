"use client"

import { useState, useEffect, useCallback } from "react"
import { Eye, Heart, Link2, AlertTriangle, Check, Lock, Star, Shield, Clock, CreditCard } from "lucide-react"
import { ProductMockup } from "./product-mockup"
import type { LifePathData } from "@/lib/numerology-data"

interface UserResponses {
  name: string
  email: string
  birthDay: number
  birthMonth: number
  birthYear: number
  area: string
  pattern: string
  emotion: string
  gap: string
}

interface ResultsScreenProps {
  lifePathNumber: number
  arquetipo: LifePathData
  userResponses: UserResponses
}

export function ResultsScreen({ lifePathNumber, arquetipo, userResponses }: ResultsScreenProps) {
  const [timer, setTimer] = useState(15 * 60) // 15 minutes in seconds
  const [shakingItem, setShakingItem] = useState<string | null>(null)
  const [showStickyButton, setShowStickyButton] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const offerSection = document.getElementById("offer-section")
      if (offerSection) {
        const rect = offerSection.getBoundingClientRect()
        setShowStickyButton(rect.bottom < 0)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleLockedItemClick = (item: string) => {
    setShakingItem(item)
    setTimeout(() => setShakingItem(null), 400)
  }

  const scrollToOffer = () => {
    document.getElementById("offer-section")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleCheckout = () => {
    // Meta Pixel: InitiateCheckout event
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("track", "InitiateCheckout", {
        content_name: "Expediente de Alma Personal",
        content_category: "Numerologia",
        content_ids: ["47399758004276"],
        value: 19999,
        currency: "ARS",
      })
    }
    window.location.href = getCheckoutUrl()
  }

  const getCheckoutUrl = useCallback(() => {
    const baseUrl = "https://codigopendulo.lat/cart/add"
    const variantId = "47399758004276"

    const params = new URLSearchParams({
      id: variantId,
      quantity: "1",
    })

    params.append("properties[nombre]", userResponses.name)
    params.append("properties[email]", userResponses.email)
    params.append("properties[numero]", lifePathNumber.toString())
    params.append("properties[arquetipo]", arquetipo.title)
    params.append("properties[area_trabada]", userResponses.area)
    params.append("properties[patron]", userResponses.pattern)
    params.append("properties[emocion]", userResponses.emotion)
    params.append("properties[brecha]", userResponses.gap)

    return `${baseUrl}?${params.toString()}`
  }, [lifePathNumber, arquetipo, userResponses])

  // Generate connection text by replacing placeholders
  const connectionText = arquetipo.connectionTemplate
    .replace("{emotion}", userResponses.emotion.toLowerCase())
    .replace("{area}", userResponses.area.toLowerCase())
    .replace("{pattern}", userResponses.pattern)

  const LOCKED_ITEMS = [
    { title: "Origen del Bloqueo", desc: "Trauma o memoria que lo activó" },
    { title: "Mapa de Vínculos", desc: "Por qué atraés lo que atraés" },
    { title: "Código de Abundancia", desc: "Tu relación kármica con el dinero" },
    { title: "Ventana de Acción", desc: "Fechas clave en los próximos 12 meses" },
    { title: "Protocolo de Activación", desc: "Pasos específicos para tu número" },
  ]

  const isUrgent = timer < 300 // less than 5 minutes
  const isCritical = timer < 60 // less than 1 minute

  const INCLUDED_ITEMS = [
    { icon: "📖", text: `Análisis profundo de tu bloqueo en "${userResponses.area}"` },
    { icon: "🔄", text: `Por qué repetís el patrón: "${userResponses.pattern}"` },
    { icon: "💰", text: "Tu código de abundancia y cómo activarlo" },
    { icon: "📅", text: "Calendario personalizado de los próximos 12 meses" },
    { icon: "⚡", text: `Protocolo de activación específico para número ${lifePathNumber}` },
    { icon: "🎁", text: "BONUS: Guía de Compatibilidad Universal" },
  ]

  return (
    <div className="min-h-screen pb-32">
      {/* SECTION 1: Hero del resultado */}
      <section className="px-6 py-12 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: `radial-gradient(ellipse at top, ${arquetipo.color}40 0%, transparent 50%)` }}
        />

        <div className="relative z-10">
          {/* Badge */}
          <div className="inline-block bg-[#D4AF37]/20 border border-[#D4AF37]/40 rounded-full px-4 py-2 mb-6 animate-pulse">
            <span className="text-[#D4AF37] font-medium text-sm">EXPEDIENTE DECODIFICADO</span>
          </div>

          {/* Big number */}
          <div
            className="text-8xl md:text-9xl font-bold text-gold-gradient mb-4 animate-float"
            style={{ textShadow: `0 0 60px ${arquetipo.color}40` }}
          >
            {lifePathNumber}
          </div>

          {/* Arquetipo title */}
          <h1 className="font-serif text-2xl md:text-3xl text-[#F8E7B6] mb-2">{arquetipo.title}</h1>

          {/* Keywords */}
          <p className="text-gray-400 mb-4">{arquetipo.subtitle}</p>

          {/* User name */}
          <p className="text-white">
            <span className="text-[#D4AF37] font-semibold">{userResponses.name}</span>, este es tu código de alma
          </p>
        </div>
      </section>

      {/* SECTION 2: Lo que detectamos */}
      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-2xl p-6 border-l-4 border-[#D4AF37]">
            <h2 className="font-heading text-xl font-bold mb-4 flex items-center gap-2">
              LO QUE DETECTAMOS EN VOS, {userResponses.name.toUpperCase()}
            </h2>
            <div className="space-y-3 text-gray-300">
              <p>
                Marcaste que tu área más trabada es:{" "}
                <span className="text-white font-medium">{userResponses.area}</span>
              </p>
              <p>
                El patrón que identificaste: <span className="text-white italic">"{userResponses.pattern}"</span>
              </p>
              <p>
                Tu emoción dominante: <span className="text-white font-medium">{userResponses.emotion}</span>
              </p>
              <p>
                Tu brecha percibida: <span className="text-white font-medium">{userResponses.gap}</span>
              </p>
              <p className="text-[#D4AF37] mt-4">
                Esto no es casualidad. Todos estos puntos están conectados con tu número {lifePathNumber} de una forma
                muy específica...
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: La máscara */}
      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-2xl p-6">
            <h2 className="font-heading text-xl font-bold mb-4 flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#D4AF37]" />
              LO QUE VEN LOS DEMÁS
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">{arquetipo.mask}</p>
            <p className="text-[#D4AF37] italic">Eso es lo que todos creen ver... pero tu número esconde algo más.</p>
          </div>
        </div>
      </section>

      {/* SECTION 4: La verdad interna */}
      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-2xl p-6 bg-black/50">
            <h2 className="font-heading text-xl font-bold mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-400" />
              LO QUE TE PASA POR DENTRO
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">{arquetipo.internal}</p>
            <p className="text-[#D4AF37] italic">Y eso no lo ve casi nadie... pero tus números sí lo marcan.</p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Conexión personalizada */}
      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div
            className="glass rounded-2xl p-6"
            style={{ background: `linear-gradient(135deg, ${arquetipo.color}10 0%, transparent 100%)` }}
          >
            <h2 className="font-heading text-xl font-bold mb-4 flex items-center gap-2">
              <Link2 className="w-5 h-5 text-[#D4AF37]" />
              CÓMO SE CONECTA TODO
            </h2>
            <p className="text-gray-300 leading-relaxed">
              <span className="text-white font-semibold">{userResponses.name}</span>, {connectionText}
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-2xl p-6 bg-[#9e2a2b]/10 border border-[#9e2a2b]/30 border-l-4 border-l-[#9e2a2b]">
            <h2 className="font-heading text-xl font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              EL COSTO DE NO ATENDER ESTO
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">{arquetipo.cost}</p>
            <p className="text-red-400/80 italic text-sm">
              Este patrón no se resuelve solo. Si no lo atendés ahora, en 6 meses vas a seguir exactamente igual.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7: Validación Forer */}
      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-2xl p-6 border border-[#D4AF37]/20">
            <h2 className="font-heading text-xl font-bold mb-4 text-center">¿Esto te resuena, {userResponses.name}?</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Si mientras leías sentiste algo en el cuerpo —un nudo en la garganta, una presión en el pecho, o
              simplemente pensaste "esto me describe"— no es casualidad.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">{arquetipo.forerValidation}</p>
            <p className="text-[#D4AF37] font-medium text-center">
              La pregunta ahora es: ¿qué vas a hacer con esta información?
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 8: CTA intermedio */}
      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto text-center">
          <button onClick={scrollToOffer} className="text-[#D4AF37] hover:text-[#F8E7B6] transition-colors font-medium">
            Quiero desbloquear mi expediente completo →
          </button>
        </div>
      </section>

      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-2xl p-6 text-center">
            <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">Progreso de tu Expediente</p>

            {/* Barra visual */}
            <div className="relative h-4 bg-white/5 rounded-full overflow-hidden mb-3">
              {/* Parte revelada */}
              <div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#D4AF37] to-[#F8E7B6] rounded-full"
                style={{ width: "35%" }}
              />
              {/* Parte oculta con patrón */}
              <div
                className="absolute right-0 top-0 h-full"
                style={{
                  width: "65%",
                  background:
                    "repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(255,255,255,0.05) 5px, rgba(255,255,255,0.05) 10px)",
                }}
              />
            </div>

            {/* Labels */}
            <div className="flex justify-between text-sm">
              <span className="text-[#D4AF37] font-bold">35% REVELADO</span>
              <span className="text-gray-500 font-medium">65% OCULTO</span>
            </div>

            {/* Mensaje */}
            <p className="text-gray-400 text-sm mt-4">
              Tu expediente completo contiene el 65% restante con la información más importante para tu transformación.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Items bloqueados */}
      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-2xl p-6">
            {/* Unlocked item */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-green-500/10 border border-green-500/30 mb-4">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <Check className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <p className="text-white font-medium">Arquetipo Base</p>
                <p className="text-green-400 text-sm">Diagnóstico inicial completado</p>
              </div>
            </div>

            {/* Locked items */}
            <div className="space-y-3">
              {LOCKED_ITEMS.map((item) => (
                <button
                  key={item.title}
                  onClick={() => handleLockedItemClick(item.title)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 opacity-70 cursor-pointer hover:opacity-90 transition-all ${
                    shakingItem === item.title ? "animate-shake" : ""
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-gray-300 font-medium">{item.title}</p>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">PRIVADO</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: Teaser censurado */}
      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-2xl p-6 relative overflow-hidden">
            {/* Blurred text */}
            <p className="text-gray-400 leading-relaxed blur-md select-none">{arquetipo.teaserText}</p>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-6">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <p className="text-[#D4AF37] font-medium text-center mb-2">Información Sensible Detectada</p>
              <p className="text-gray-400 text-sm text-center">Este contenido revela el origen exacto de tu bloqueo</p>
              <p className="text-gray-500 text-xs mt-4">Solo visible en tu Expediente Completo</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: Separador */}
      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto text-center">
          <div className="flex items-center justify-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
            <span className="text-[#D4AF37] text-sm font-serif">TU EXPEDIENTE TE ESPERA</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#D4AF37]/50 to-transparent" />
          </div>
        </div>
      </section>

      {/* SECTION 13: Oferta principal */}
      <section id="offer-section" className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-3xl p-6 glow-gold border-2 border-[#D4AF37]/30">
            {/* Badge */}
            <div className="flex justify-center mb-6">
              <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-medium">
                Oferta especial por tiempo limitado
              </span>
            </div>

            {/* Product mockup */}
            <div className="mb-8">
              <ProductMockup
                userName={userResponses.name}
                lifePathNumber={lifePathNumber}
                arquetipo={arquetipo.title}
                userResponses={userResponses}
              />
            </div>

            <h2 className="font-heading text-2xl font-bold text-center mb-2">Tu Expediente de Alma Personal</h2>
            <p className="text-gray-400 text-center mb-2">Personalizado 100% para vos y tu número {lifePathNumber}</p>

            <div className="bg-[#9D4EDD]/10 border border-[#9D4EDD]/30 rounded-xl p-4 mb-6">
              <p className="text-[#9D4EDD] text-sm text-center">
                Tu expediente se genera en minutos después de tu compra, basado en todo lo que compartiste en el test
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-6">
              <span className="bg-[#D4AF37]/20 text-[#D4AF37] px-3 py-1 rounded-full text-xs font-medium">
                Hecho para vos
              </span>
              <span className="bg-[#D4AF37]/20 text-[#D4AF37] px-3 py-1 rounded-full text-xs font-medium">
                Entrega en minutos
              </span>
              <span className="bg-[#D4AF37]/20 text-[#D4AF37] px-3 py-1 rounded-full text-xs font-medium">
                Directo a tu email
              </span>
            </div>

            <div className="space-y-3 mb-8">
              {INCLUDED_ITEMS.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-gray-300">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="space-y-4 mb-8">
              {arquetipo.testimonials.map((testimonial, i) => (
                <div key={i} className="glass rounded-xl p-4">
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm italic mb-2">"{testimonial.text}"</p>
                  <p className="text-[#D4AF37] text-sm font-medium">— {testimonial.name}</p>
                </div>
              ))}
            </div>

            {/* Price */}
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="text-gray-500 line-through text-xl">$39.999</span>
                <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded text-sm font-bold">-50%</span>
              </div>
              <div className="text-5xl font-bold text-gold-gradient mb-2">$19.999</div>
              <p className="text-gray-400 text-sm">Pesos Argentinos - Pago único - Acceso inmediato</p>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleCheckout}
              className="block w-full btn-gold py-5 px-8 rounded-xl text-xl font-bold text-center animate-shimmer bg-[length:200%_100%] shadow-lg shadow-[#D4AF37]/30 animate-pulse-glow"
            >
              DESBLOQUEAR MI EXPEDIENTE AHORA
            </button>

            {/* Guarantee */}
            <div className="flex items-center justify-center gap-2 mt-6 text-gray-400">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-sm">Garantía de 30 días - Si no te sirve, te devolvemos el dinero</span>
            </div>

            {/* Payment methods */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <CreditCard className="w-4 h-4 text-gray-500" />
              <span className="text-gray-500 text-sm">Pagás con: Mercado Pago - Tarjetas - Transferencia</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 mb-8">
        <div className="max-w-md mx-auto">
          <div
            className={`glass rounded-2xl p-6 text-center transition-all duration-500 ${
              isCritical
                ? "bg-red-500/20 border-red-500/50 animate-pulse"
                : isUrgent
                  ? "bg-[#9e2a2b]/20 border-[#9e2a2b]/40"
                  : "bg-[#9e2a2b]/10 border-[#9e2a2b]/30"
            }`}
          >
            <Clock className={`w-8 h-8 mx-auto mb-3 ${isCritical ? "text-red-500 animate-bounce" : "text-red-400"}`} />
            <div className={`text-4xl font-bold mb-2 font-mono ${isCritical ? "text-red-500" : "text-white"}`}>
              {formatTime(timer)}
            </div>
            <p className="text-white font-medium mb-1">
              {isCritical ? "¡ÚLTIMO MINUTO!" : `${userResponses.name}, tu expediente se borra en este tiempo`}
            </p>
            <p className="text-gray-400 text-sm">
              {isCritical
                ? "Después perderás acceso a esta oferta"
                : "Después tendrás que volver a hacer el test completo"}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 15: Disclaimer */}
      <section className="px-6">
        <div className="max-w-md mx-auto">
          <p className="text-gray-600 text-xs text-center">
            Este expediente es una herramienta de autoconocimiento y reflexión personal. No reemplaza el consejo de
            profesionales.
          </p>
        </div>
      </section>

      {showStickyButton && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/95 to-transparent z-50">
          <div className="max-w-md mx-auto">
            <button
              onClick={handleCheckout}
              className="block w-full btn-gold py-4 px-6 rounded-xl text-lg font-bold text-center shadow-lg shadow-[#D4AF37]/30"
            >
              DESBLOQUEAR MI EXPEDIENTE - $19.999
            </button>
            <p className="text-center text-gray-500 text-xs mt-2">Oferta expira en {formatTime(timer)}</p>
          </div>
        </div>
      )}
    </div>
  )
}
