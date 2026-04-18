import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SEOHead } from '@/components/seo/SEOHead'
import StepIndicator from '@/components/project-form/StepIndicator'
import Step1ClientInfo from '@/components/project-form/Step1ClientInfo'
import Step2ProjectType from '@/components/project-form/Step2ProjectType'
import Step3FlowRate from '@/components/project-form/Step3FlowRate'
import Step4WaterQuality from '@/components/project-form/Step4WaterQuality'
import { useProjectStore } from '@/store/projectStore'
import { useLocalDraft } from '@/hooks/useLocalDraft'
import { useCreateProject } from '@/hooks/useProjects'
import { useToast } from '@/hooks/use-toast'
import type { CreateProjectDto } from '@/types/project.types'
import type { ProjectType } from '@/lib/constants'

/**
 * Página de criação de projeto — orquestra os 4 passos do formulário.
 * O rascunho é persistido automaticamente em localStorage a cada alteração.
 */
export default function NewProjectPage() {
  const { t } = useTranslation('project')
  const navigate = useNavigate()
  const { toast } = useToast()
  const { currentStep, draft, nextStep, prevStep, resetDraft } = useProjectStore()
  const { clearDraft } = useLocalDraft()
  const createProject = useCreateProject()

  const handleFinalSubmit = () => {
    if (
      !draft.clientName ||
      !draft.projectName ||
      !draft.location ||
      !draft.type ||
      !draft.flowRateM3Day ||
      !draft.waterQualityPreset
    ) return

    const dto: CreateProjectDto = {
      clientName:        draft.clientName,
      projectName:       draft.projectName,
      location:          draft.location,
      notes:             draft.notes,
      type:              draft.type as ProjectType,
      flowRateM3Day:     Number(draft.flowRateM3Day),
      waterQualityPreset: draft.waterQualityPreset,
    }

    createProject.mutate(dto, {
      onSuccess: (project) => {
        toast({ title: t('created_success') })
        clearDraft()
        resetDraft()
        navigate(`/projects/${project.id}/technologies`)
      },
    })
  }

  const STEP_TITLES: Record<number, string> = {
    1: t('steps.step1'),
    2: t('steps.step2'),
    3: t('steps.step3'),
    4: t('steps.step4'),
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <SEOHead
        title="Novo Projeto de ETA | Aquabudget"
        description="Crie um novo orçamento para Estação de Tratamento de Água. Preencha os dados do cliente, tipo de projeto e características da água."
        path="/projects/new"
        noIndex={true}
      />
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t('new_project')}</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base text-muted-foreground">
            {STEP_TITLES[currentStep]}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <StepIndicator currentStep={currentStep} />

          {currentStep === 1 && <Step1ClientInfo onNext={nextStep} />}
          {currentStep === 2 && <Step2ProjectType onNext={nextStep} onBack={prevStep} />}
          {currentStep === 3 && <Step3FlowRate onNext={nextStep} onBack={prevStep} />}
          {currentStep === 4 && (
            <Step4WaterQuality
              onSubmit={handleFinalSubmit}
              onBack={prevStep}
              loading={createProject.isPending}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
