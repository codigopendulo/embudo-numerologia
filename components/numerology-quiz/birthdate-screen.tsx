"use client"

import { useState, useRef } from "react"
import { ProgressBar } from "./progress-bar"

interface BirthdateScreenProps {
  onSubmit: (day: number, month: number, year: number) => void
}

export function BirthdateScreen({ onSubmit }: BirthdateScreenProps) {
  const [day, setDay] = useState("")
  const [month, setMonth] = useState("")
  const [year, setYear] = useState("")

  const monthRef = useRef<HTMLInputElement>(null)
  const yearRef = useRef<HTMLInputElement>(null)

  const validateDay = (value: string) => {
    const num = Number.parseInt(value)
    return num >= 1 && num <= 31
  }

  const validateMonth = (value: string) => {
    const num = Number.parseInt(value)
    return num >= 1 && num <= 12
  }

  const validateYear = (value: string) => {
    const num = Number.parseInt(value)
    return num >= 1900 && num <= 2025
  }

  const isValid =
    day.length === 2 &&
    validateDay(day) &&
    month.length === 2 &&
    validateMonth(month) &&
    year.length === 4 &&
    validateYear(year)

  const handleDayChange = (value: string) => {
    const filtered = value.replace(/\D/g, "").slice(0, 2)
    setDay(filtered)
    if (filtered.length === 2) {
      monthRef.current?.focus()
    }
  }

  const handleMonthChange = (value: string) => {
    const filtered = value.replace(/\D/g, "").slice(0, 2)
    setMonth(filtered)
    if (filtered.length === 2) {
      yearRef.current?.focus()
    }
  }

  const handleYearChange = (value: string) => {
    const filtered = value.replace(/\D/g, "").slice(0, 4)
    setYear(filtered)
  }

  const handleSubmit = () => {
    if (isValid) {
      onSubmit(Number.parseInt(day), Number.parseInt(month), Number.parseInt(year))
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ProgressBar currentStep={2} totalSteps={7} />

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">¿Cuándo naciste?</h2>
          <p className="text-gray-400 mb-8">Tu código está encriptado en esta fecha</p>

          <div className="flex gap-3 justify-center mb-8">
            <input
              type="text"
              inputMode="numeric"
              value={day}
              onChange={(e) => handleDayChange(e.target.value)}
              placeholder="DD"
              className="w-20 glass rounded-xl px-4 py-4 text-2xl text-center text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all"
              autoFocus
            />
            <input
              ref={monthRef}
              type="text"
              inputMode="numeric"
              value={month}
              onChange={(e) => handleMonthChange(e.target.value)}
              placeholder="MM"
              className="w-20 glass rounded-xl px-4 py-4 text-2xl text-center text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all"
            />
            <input
              ref={yearRef}
              type="text"
              inputMode="numeric"
              value={year}
              onChange={(e) => handleYearChange(e.target.value)}
              placeholder="AAAA"
              className="w-28 glass rounded-xl px-4 py-4 text-2xl text-center text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className={`w-full py-4 px-8 rounded-xl text-lg font-bold transition-all ${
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
