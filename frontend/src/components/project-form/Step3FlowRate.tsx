import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useProjectStore } from '@/store/projectStore'
import { useFlowConversion } from '@/hooks/useFlowConversion'

const schema = z.object({
  flowRateM3Day: z.coerce.number({ invalid_type_error: 'required' }).positive(),
})
type FormData = z.infer<typeof schema>

interface Props {
  onNext: () => void
  onBack: () => void
}

/**
 * Passo 3 — Introdução do caudal com conversão automática
 */
export default function Step3FlowRate({ onNext, onBack }: Props) {
  const { t } = useTranslation('project')
  const { t: tc } = useTranslation('common')
  const { draft, updateDraft } = useProjectStore()

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { flowRateM3Day: draft.flowRateM3Day || '' as unknown as number },
  })

  const watchedFlow = watch('flowRateM3Day')
  const { m3PerHour, litersPerSecond } = useFlowConversion(watchedFlow || '')

  const onSubmit = (data: FormData) => {
    updateDraft({ flowRateM3Day: data.flowRateM3Day })
    onNext()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-1.5">
        <Label htmlFor="flowRate">{t('fields.flow_rate')} *</Label>
        <div className="relative">
          <Input
            id="flowRate"
            type="number"
            min={1}
            step={0.1}
            placeholder={t('fields.flow_rate_hint')}
            className="pr-20"
            {...register('flowRateM3Day')}
            aria-invalid={!!errors.flowRateM3Day}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            m³/dia
          </span>
        </div>
        {errors.flowRateM3Day && (
          <p className="text-xs text-destructive">{tc('errors.required')}</p>
        )}
      </div>

      {/* Conversão automática */}
      {m3PerHour !== null && litersPerSecond !== null && (
        <div className="rounded-lg border bg-muted/50 p-4">
          <p className="mb-3 text-sm font-medium text-muted-foreground">
            {t('flow_conversion.title')}
          </p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xl font-bold text-primary">
                {Number(watchedFlow).toLocaleString('pt-PT')}
              </p>
              <p className="text-xs text-muted-foreground">{t('flow_conversion.m3_per_day')}</p>
            </div>
            <div>
              <p className="text-xl font-bold">
                {m3PerHour.toLocaleString('pt-PT', { maximumFractionDigits: 1 })}
              </p>
              <p className="text-xs text-muted-foreground">{t('flow_conversion.m3_per_hour')}</p>
            </div>
            <div>
              <p className="text-xl font-bold">
                {litersPerSecond.toLocaleString('pt-PT', { maximumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-muted-foreground">{t('flow_conversion.liters_per_second')}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between pt-2">
        <Button variant="outline" type="button" onClick={onBack}>{tc('actions.back')}</Button>
        <Button type="submit">{tc('actions.next')}</Button>
      </div>
    </form>
  )
}
