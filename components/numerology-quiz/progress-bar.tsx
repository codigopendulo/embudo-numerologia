"use client"

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
  isProcessing?: boolean
}

export function ProgressBar({ currentStep, totalSteps, isProcessing = false }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className="sticky top-0 z-50 w-full px-4 py-3 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-md mx-auto">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-300">
            {isProcessing ? "Procesando..." : `Paso ${currentStep} de ${totalSteps}`}
          </span>
          <span className="text-sm text-[#D4AF37] font-medium">{Math.round(progress)}%</span>
        </div>
        <div className="h-1 bg-[#1a1a2e] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F8E7B6] rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(212,175,55,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
