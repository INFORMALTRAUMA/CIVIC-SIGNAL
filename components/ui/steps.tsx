import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface Step {
  id: string
  title: string
  description?: string
}

interface StepsProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export function Steps({ steps, currentStep, className }: StepsProps) {
  return (
    <div className={cn("flex items-center justify-between", className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep
        const isCurrent = index === currentStep
        const isUpcoming = index > currentStep

        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium",
                  {
                    "border-gray-300 bg-white text-gray-500": isUpcoming,
                    "border-indigo-600 bg-indigo-600 text-white": isCurrent,
                    "border-green-600 bg-green-600 text-white": isCompleted,
                  }
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <div className="mt-2 text-center">
                <div
                  className={cn("text-sm font-medium", {
                    "text-gray-500": isUpcoming,
                    "text-indigo-600": isCurrent,
                    "text-green-600": isCompleted,
                  })}
                >
                  {step.title}
                </div>
                {step.description && (
                  <div className="text-xs text-gray-500 mt-1 max-w-24">
                    {step.description}
                  </div>
                )}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn("mx-4 h-0.5 w-12", {
                  "bg-gray-300": isUpcoming || isCurrent,
                  "bg-green-600": isCompleted,
                })}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}