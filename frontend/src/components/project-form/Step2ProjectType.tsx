import { useTranslation } from 'react-i18next'
import { Factory, Building2, Waves, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useProjectStore } from '@/store/projectStore'
import type { ProjectType } from '@/lib/constants'

const TYPE_ICONS: Record<string, React.ElementType> = {
  industrial: Factory,
  municipal:  Building2,
  ETAR:       Waves,
}

const TYPES: ProjectType[] = ['industrial', 'municipal', 'ETAR']

interface Props {
  onNext: () => void
  onBack: () => void
}

/**
 * Passo 2 — Seleção do tipo de projeto via cards
 */
export default function Step2ProjectType({ onNext, onBack }: Props) {
  const { t } = useTranslation('project')
  const { t: tc } = useTranslation('common')
  const { draft, updateDraft } = useProjectStore()

  const handleSelect = (type: ProjectType) => updateDraft({ type })

  const handleNext = () => {
    if (draft.type) onNext()
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {TYPES.map((type) => {
          const Icon = TYPE_ICONS[type]
          const isSelected = draft.type === type

          return (
            <button
              key={type}
              type="button"
              onClick={() => handleSelect(type)}
              className={cn(
                'relative flex flex-col items-center gap-3 rounded-xl border-2 p-6 text-center transition-all hover:border-primary/50',
                isSelected
                  ? 'border-primary bg-primary/5 shadow-sm'
                  : 'border-border bg-card hover:bg-accent/30'
              )}
            >
              {isSelected && (
                <div className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              )}
              <div className={cn(
                'flex h-12 w-12 items-center justify-center rounded-full',
                isSelected ? 'bg-primary/10' : 'bg-muted'
              )}>
                <Icon className={cn('h-6 w-6', isSelected ? 'text-primary' : 'text-muted-foreground')} />
              </div>
              <div>
                <p className="font-semibold">{t(`type_cards.${type}.label`)}</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {t(`type_cards.${type}.description`)}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {!draft.type && (
        <p className="text-sm text-muted-foreground text-center">
          {tc('errors.required')}
        </p>
      )}

      <div className="flex justify-between pt-2">
        <Button variant="outline" onClick={onBack}>{tc('actions.back')}</Button>
        <Button onClick={handleNext} disabled={!draft.type}>{tc('actions.next')}</Button>
      </div>
    </div>
  )
}
