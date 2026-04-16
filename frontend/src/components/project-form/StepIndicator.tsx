import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const STEPS = ['steps.step1', 'steps.step2', 'steps.step3', 'steps.step4'] as const

interface Props {
  currentStep: number // 1-based
}

/**
 * Indicador visual de progresso do formulário multi-step
 */
export default function StepIndicator({ currentStep }: Props) {
  const { t } = useTranslation('project')

  return (
    <nav aria-label="Progresso do formulário" className="mb-8">
      <ol className="flex items-center gap-0">
        {STEPS.map((key, idx) => {
          const step = idx + 1
          const isDone = step < currentStep
          const isActive = step === currentStep

          return (
            <li key={key} className="flex flex-1 items-center">
              {/* Círculo de passo */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors',
                    isDone  && 'border-primary bg-primary text-primary-foreground',
                    isActive && 'border-primary bg-background text-primary',
                    !isDone && !isActive && 'border-muted-foreground/30 bg-background text-muted-foreground'
                  )}
                >
                  {isDone ? <Check className="h-4 w-4" /> : step}
                </div>
                <span
                  className={cn(
                    'mt-1 hidden sm:block text-xs text-center w-24',
                    isActive ? 'font-semibold text-foreground' : 'text-muted-foreground'
                  )}
                >
                  {t(key)}
                </span>
              </div>

              {/* Linha de separação (excepto após o último) */}
              {idx < STEPS.length - 1 && (
                <div
                  className={cn(
                    'flex-1 h-0.5 mt-[-16px] sm:mt-[-24px] mx-1',
                    isDone ? 'bg-primary' : 'bg-muted-foreground/20'
                  )}
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
