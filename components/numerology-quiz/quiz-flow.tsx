"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { IntroScreen } from "./intro-screen"
import { NameScreen } from "./name-screen"
import { BirthdateScreen } from "./birthdate-screen"
import { AreaScreen } from "./area-screen"
import { PatternScreen } from "./pattern-screen"
import { EmotionScreen } from "./emotion-screen"
import { GapScreen } from "./gap-screen"
import { LoadingScreen } from "./loading-screen"
import { EmailCaptureScreen } from "./email-capture-screen"
import { ResultsScreen } from "./results-screen"
import { calculateLifePath, LIFE_PATH_DB } from "@/lib/numerology-data"

type Step = "intro" | "name" | "birthdate" | "area" | "pattern" | "emotion" | "gap" | "loading" | "email" | "results"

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

export function QuizFlow() {
  const [step, setStep] = useState<Step>("intro")
  const [responses, setResponses] = useState<UserResponses>({
    name: "",
    email: "",
    birthDay: 0,
    birthMonth: 0,
    birthYear: 0,
    area: "",
    pattern: "",
    emotion: "",
    gap: "",
  })
  const [lifePathNumber, setLifePathNumber] = useState<number>(1)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("numerology-quiz-data")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed.responses && parsed.step) {
          setResponses(parsed.responses)
          // Don't restore step if it was results - require email again
          if (parsed.step !== "results") {
            setStep(parsed.step)
          } else if (parsed.responses.email) {
            setStep("results")
            setLifePathNumber(
              parsed.lifePathNumber ||
                calculateLifePath(parsed.responses.birthDay, parsed.responses.birthMonth, parsed.responses.birthYear),
            )
          }
        }
      } catch (e) {
        console.error("Error loading saved data:", e)
      }
    }
  }, [])

  // Save to localStorage on changes
  useEffect(() => {
    if (step !== "intro") {
      localStorage.setItem(
        "numerology-quiz-data",
        JSON.stringify({
          responses,
          step,
          lifePathNumber,
        }),
      )
    }
  }, [responses, step, lifePathNumber])

  const handleStart = () => setStep("name")

  const handleName = (name: string) => {
    setResponses((prev) => ({ ...prev, name }))
    setStep("birthdate")
  }

  const handleBirthdate = (day: number, month: number, year: number) => {
    setResponses((prev) => ({
      ...prev,
      birthDay: day,
      birthMonth: month,
      birthYear: year,
    }))
    const number = calculateLifePath(day, month, year)
    setLifePathNumber(number)
    setStep("area")
  }

  const handleArea = (area: string) => {
    setResponses((prev) => ({ ...prev, area }))
    setStep("pattern")
  }

  const handlePattern = (pattern: string) => {
    setResponses((prev) => ({ ...prev, pattern }))
    setStep("emotion")
  }

  const handleEmotion = (emotion: string) => {
    setResponses((prev) => ({ ...prev, emotion }))
    setStep("gap")
  }

  const handleGap = (gap: string) => {
    setResponses((prev) => ({ ...prev, gap }))
    setStep("loading")
  }

  const handleLoadingComplete = () => setStep("email")

  // Función para enviar datos a Klaviyo
  const sendToKlaviyo = async (email: string) => {
    const arquetipo = LIFE_PATH_DB[lifePathNumber as keyof typeof LIFE_PATH_DB]
    
    const profileData = {
      "$email": email,
      "$first_name": responses.name,
      "numero_camino": lifePathNumber,
      "arquetipo": arquetipo?.title || "",
      "area_trabada": responses.area,
      "patron": responses.pattern,
      "emocion": responses.emotion,
      "brecha": responses.gap,
      "fecha_nacimiento": `${responses.birthDay}/${responses.birthMonth}/${responses.birthYear}`,
      "fuente": "Quiz Numerologia"
    }
    
    // Usar la API de Klaviyo vía _learnq
    if (typeof window !== "undefined") {
      const _learnq = (window as any)._learnq || [];
      (window as any)._learnq = _learnq;
      
      // Identificar al usuario
      _learnq.push(["identify", profileData])
      
      // Trackear evento de Quiz Completado
      _learnq.push(["track", "Quiz Completado", {
        "numero_camino": lifePathNumber,
        "arquetipo": arquetipo?.title || "",
        "area_trabada": responses.area,
        "patron": responses.pattern,
        "emocion": responses.emotion
      }])
    }
    
    // También enviar directamente a la lista vía API
    try {
      const listData = {
        g: "Xpuhfx",
        email: email,
        $fields: "$first_name,numero_camino,arquetipo,area_trabada,patron,emocion,brecha,fecha_nacimiento,fuente",
        $first_name: responses.name,
        numero_camino: lifePathNumber.toString(),
        arquetipo: arquetipo?.title || "",
        area_trabada: responses.area,
        patron: responses.pattern,
        emocion: responses.emotion,
        brecha: responses.gap,
        fecha_nacimiento: `${responses.birthDay}/${responses.birthMonth}/${responses.birthYear}`,
        fuente: "Quiz Numerologia"
      }
      
      const params = new URLSearchParams()
      Object.entries(listData).forEach(([key, value]) => {
        params.append(key, value as string)
      })
      
      await fetch(`https://a.klaviyo.com/ajax/subscriptions/subscribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString()
      })
      
      console.log("Email enviado a Klaviyo correctamente")
    } catch (error) {
      console.error("Error enviando a Klaviyo:", error)
    }
  }

  const handleEmail = (email: string) => {
    setResponses((prev) => ({ ...prev, email }))
    // Enviar a Klaviyo
    sendToKlaviyo(email)
    setStep("results")
  }

  const arquetipo = LIFE_PATH_DB[lifePathNumber as keyof typeof LIFE_PATH_DB]

  const renderStep = () => {
    switch (step) {
      case "intro":
        return <IntroScreen onStart={handleStart} />
      case "name":
        return <NameScreen onSubmit={handleName} />
      case "birthdate":
        return <BirthdateScreen onSubmit={handleBirthdate} />
      case "area":
        return <AreaScreen onSubmit={handleArea} />
      case "pattern":
        return <PatternScreen onSubmit={handlePattern} />
      case "emotion":
        return <EmotionScreen onSubmit={handleEmotion} />
      case "gap":
        return <GapScreen onSubmit={handleGap} />
      case "loading":
        return <LoadingScreen onComplete={handleLoadingComplete} />
      case "email":
        return <EmailCaptureScreen userName={responses.name} onSubmit={handleEmail} />
      case "results":
        return arquetipo ? (
          <ResultsScreen lifePathNumber={lifePathNumber} arquetipo={arquetipo} userResponses={responses} />
        ) : null
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-[#020205]">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
