import { useTranslation } from 'react-i18next'
import { Slider } from '@/components/ui/slider'
import { useBudgetStore } from '@/store/budgetStore'
import { CONTINGENCY_MIN, CONTINGENCY_MAX } from '@/lib/constants'

/**
 * Slider de contingência (10–25%) com valor em tempo real
 */
export default function ContingencySlider() {
  const { t } = useTranslation('technology')
  const { contingencyPct, setContingency } = useBudgetStore()

  return (
    <div className="rounded-xl border bg-card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-sm">{t('contingency.label')}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {t('contingency.hint', { min: CONTINGENCY_MIN, max: CONTINGENCY_MAX })}
          </p>
        </div>
        <span className="text-2xl font-bold text-primary">{contingencyPct}%</span>
      </div>
      <Slider
        min={CONTINGENCY_MIN}
        max={CONTINGENCY_MAX}
        step={1}
        value={[contingencyPct]}
        onValueChange={([v]) => setContingency(v)}
        className="w-full"
        aria-label="Contingência"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{CONTINGENCY_MIN}%</span>
        <span>{CONTINGENCY_MAX}%</span>
      </div>
    </div>
  )
}
