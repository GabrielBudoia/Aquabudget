import { useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import ReportConfigPanel from '@/components/report/ReportConfigPanel'
import CompanyLogoUpload from '@/components/report/CompanyLogoUpload'
import ReportPreview from '@/components/report/ReportPreview'
import ExportBar from '@/components/budget/ExportBar'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { useProject } from '@/hooks/useProjects'
import { useTechnologies } from '@/hooks/useTechnologies'
import { useBudgetStore } from '@/store/budgetStore'
import { useExport } from '@/hooks/useExport'
import { Separator } from '@/components/ui/separator'

/**
 * Página de relatório: preview WYSIWYG + configurações + export PDF/Excel
 */
export default function ReportPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation('report')
  const { t: tc } = useTranslation('common')

  const { data: project, isLoading: loadingProject } = useProject(id)
  const { data: technologies = [], isLoading: loadingTech } = useTechnologies()
  const { init, setTechnologies, contingencyPct, getResult } = useBudgetStore()

  useEffect(() => {
    if (project && technologies.length > 0) {
      init(project.id, project.flowRateM3Day, project.selectedTechnologies, project.contingencyPct)
      setTechnologies(technologies)
    }
  }, [project, technologies, init, setTechnologies])

  const result = getResult()

  // O ref é passado directamente ao ReportPreview para captura pelo html2canvas
  const previewRef = useRef<HTMLDivElement>(null)
  const { exportPdf, exportExcel } = useExport(project, result)

  // Função de export que passa o ref correcto ao hook
  const handleExportPdf = async () => {
    if (!previewRef.current) return
    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ])
      const canvas = await html2canvas(previewRef.current, {
        scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false,
      })
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const imgWidth = 210
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      const pageH = 297
      let y = 0
      while (y < imgHeight) {
        if (y > 0) pdf.addPage()
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, -y, imgWidth, imgHeight)
        y += pageH
      }
      const date = new Date().toISOString().slice(0, 10)
      pdf.save(`aquabudget-${project?.projectName.replace(/\s+/g, '-') ?? 'relatorio'}-${date}.pdf`)
    } catch (err) { console.error('[exportPdf]', err) }
  }

  if (loadingProject || loadingTech) {
    return <div className="flex h-64 items-center justify-center"><LoadingSpinner size="lg" /></div>
  }
  if (!project) {
    return <p className="text-destructive">{tc('errors.generic')}</p>
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-muted-foreground">{project.projectName} — {project.clientName}</p>
        </div>
        <Button variant="outline" onClick={() => navigate(`/projects/${id}/budget`)}>
          ← {tc('actions.back')}
        </Button>
      </div>

      {/* Layout: config + preview */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Painel de configuração */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">{t('config.title')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ReportConfigPanel />
              <Separator />
              <CompanyLogoUpload />
            </CardContent>
          </Card>

          <ExportBar onExportPdf={handleExportPdf} onExportExcel={exportExcel} />
        </div>

        {/* Preview do relatório */}
        <div className="lg:col-span-3">
          <p className="text-xs text-muted-foreground mb-3">{t('preview.title')}</p>
          <ReportPreview
            ref={previewRef}
            project={project}
            result={result}
            contingencyPct={contingencyPct}
          />
        </div>
      </div>
    </div>
  )
}
