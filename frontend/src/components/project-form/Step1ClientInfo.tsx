import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useProjectStore } from '@/store/projectStore'

const schema = z.object({
  clientName:  z.string().min(1),
  projectName: z.string().min(1),
  location:    z.string().min(1),
  notes:       z.string().optional(),
})
type FormData = z.infer<typeof schema>

interface Props {
  onNext: () => void
}

/**
 * Passo 1 — Dados do cliente e projeto
 */
export default function Step1ClientInfo({ onNext }: Props) {
  const { t } = useTranslation('project')
  const { t: tc } = useTranslation('common')
  const { draft, updateDraft } = useProjectStore()

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      clientName:  draft.clientName,
      projectName: draft.projectName,
      location:    draft.location,
      notes:       draft.notes,
    },
  })

  // Sincroniza formulário com draft ao montar (caso venha do localStorage)
  useEffect(() => {
    reset({
      clientName:  draft.clientName,
      projectName: draft.projectName,
      location:    draft.location,
      notes:       draft.notes,
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onSubmit = (data: FormData) => {
    updateDraft(data)
    onNext()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="clientName">{t('fields.client_name')} *</Label>
          <Input
            id="clientName"
            placeholder={t('placeholders.client_name')}
            {...register('clientName')}
            aria-invalid={!!errors.clientName}
          />
          {errors.clientName && (
            <p className="text-xs text-destructive">{tc('errors.required')}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="projectName">{t('fields.project_name')} *</Label>
          <Input
            id="projectName"
            placeholder={t('placeholders.project_name')}
            {...register('projectName')}
            aria-invalid={!!errors.projectName}
          />
          {errors.projectName && (
            <p className="text-xs text-destructive">{tc('errors.required')}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="location">{t('fields.location')} *</Label>
        <Input
          id="location"
          placeholder={t('placeholders.location')}
          {...register('location')}
          aria-invalid={!!errors.location}
        />
        {errors.location && (
          <p className="text-xs text-destructive">{tc('errors.required')}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="notes">{t('fields.notes')}</Label>
        <textarea
          id="notes"
          rows={3}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder={t('placeholders.notes')}
          {...register('notes')}
        />
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit">{tc('actions.next')}</Button>
      </div>
    </form>
  )
}
