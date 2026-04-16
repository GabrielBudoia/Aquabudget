import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useProjectStore } from '@/store/projectStore'
import waterQualityOptions from '@/data/waterQualityOptions.json'

interface Props {
  onSubmit: () => void
  onBack: () => void
  loading?: boolean
}

/**
 * Passo 4 — Seleção da qualidade da água de entrada
 */
export default function Step4WaterQuality({ onSubmit, onBack, loading }: Props) {
  const { t: tc } = useTranslation('common')
  const { draft, updateDraft } = useProjectStore()

  const handleSelect = (id: string) => updateDraft({ waterQualityPreset: id })

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2">
        {waterQualityOptions.map((option) => {
          const isSelected = draft.waterQualityPreset === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleSelect(option.id)}
              className={cn(
                'relative flex flex-col gap-2 rounded-xl border-2 p-4 text-left transition-all hover:border-primary/50',
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card hover:bg-accent/30'
              )}
            >
              {isSelected && (
                <div className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              )}
              <p className={cn('font-medium text-sm', isSelected && 'text-primary')}>
                {option.label}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                {option.parameters.bod !== undefined && (
                  <span>CBO₅: {option.parameters.bod} mg/L</span>
                )}
                {option.parameters.cod !== undefined && (
                  <span>CQO: {option.parameters.cod} mg/L</span>
                )}
                {option.parameters.tss !== undefined && (
                  <span>SST: {option.parameters.tss} mg/L</span>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {!draft.waterQualityPreset && (
        <p className="text-sm text-muted-foreground text-center">{tc('errors.required')}</p>
      )}

      <div className="flex justify-between pt-2">
        <Button variant="outline" type="button" onClick={onBack} disabled={loading}>
          {tc('actions.back')}
        </Button>
        <Button
          onClick={onSubmit}
          disabled={!draft.waterQualityPreset || loading}
        >
          {loading ? tc('loading') : tc('actions.save')}
        </Button>
      </div>
    </div>
  )
}
