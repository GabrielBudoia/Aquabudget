import { forwardRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Separator } from '@/components/ui/separator'
import CapexOpexTable from '@/components/budget/CapexOpexTable'
import CostDonutChart from '@/components/budget/CostDonutChart'
import { formatCurrency, formatFlowM3Day, formatDate } from '@/lib/formatters'
import { useUiStore } from '@/store/uiStore'
import type { Project } from '@/types/project.types'
import type { BudgetResult } from '@/lib/calculations'

interface Props {
  project: Project
  result: BudgetResult
  contingencyPct: number
}

/**
 * Componente de preview do relatório — layout A4-like, capturado pelo html2canvas.
 * Usa forwardRef para expor o ref ao hook useExport.
 */
const ReportPreview = forwardRef<HTMLDivElement, Props>(
  ({ project, result, contingencyPct }, ref) => {
    const { t } = useTranslation('report')
    const { reportConfig } = useUiStore()

    return (
      <div
        ref={ref}
        className="bg-white text-gray-900 rounded-lg border shadow-sm overflow-hidden"
        style={{ fontFamily: 'system-ui, sans-serif' }}
      >
        {/* === CAPA === */}
        {reportConfig.showCover && (
          <div className="bg-gradient-to-br from-aqua-700 to-aqua-900 text-white p-12 text-center space-y-4">
            {reportConfig.companyLogo && (
              <img
                src={reportConfig.companyLogo}
                alt="Logo"
                className="mx-auto h-14 object-contain"
              />
            )}
            <div>
              <p className="text-aqua-200 text-sm uppercase tracking-widest mb-1">
                {t('preview.cover_title')}
              </p>
              <h1 className="text-3xl font-bold leading-snug">{project.projectName}</h1>
              <p className="mt-2 text-aqua-200">{project.clientName} · {project.location}</p>
            </div>
            <div className="pt-4 flex flex-wrap justify-center gap-8 text-sm text-aqua-200">
              <div>
                <p className="font-semibold text-white text-lg">{project.type}</p>
                <p>Tipo de projeto</p>
              </div>
              <div>
                <p className="font-semibold text-white text-lg">
                  {formatFlowM3Day(project.flowRateM3Day)}
                </p>
                <p>Caudal</p>
              </div>
              <div>
                <p className="font-semibold text-white text-lg">
                  {formatCurrency(result.totalCapex)}
                </p>
                <p>CAPEX Total</p>
              </div>
            </div>
            <p className="text-xs text-aqua-300 pt-4">
              {reportConfig.companyName && <span>{t('preview.prepared_by')}: {reportConfig.companyName} · </span>}
              {t('preview.date')}: {formatDate(new Date().toISOString())}
            </p>
          </div>
        )}

        <div className="p-8 space-y-8">
          {/* === SUMÁRIO EXECUTIVO === */}
          {reportConfig.showSummary && (
            <section>
              <h2 className="text-xl font-bold mb-3 text-aqua-800">{t('preview.executive_summary')}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'CAPEX Total',  value: formatCurrency(result.totalCapex) },
                  { label: 'OPEX Anual',   value: formatCurrency(result.totalOpex) },
                  { label: 'Contingência', value: `${contingencyPct}%` },
                  { label: 'Tecnologias', value: `${result.lineItems.length}` },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-lg bg-aqua-50 p-3 text-center">
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="mt-1 font-bold text-aqua-700">{value}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {reportConfig.showSummary && <Separator />}

          {/* === TABELA CAPEX === */}
          {reportConfig.showCapexTable && (
            <section>
              <h2 className="text-xl font-bold mb-3 text-aqua-800">Detalhe CAPEX / OPEX</h2>
              <CapexOpexTable result={result} contingencyPct={contingencyPct} />
            </section>
          )}

          {reportConfig.showCapexTable && reportConfig.showChart && <Separator />}

          {/* === GRÁFICO === */}
          {reportConfig.showChart && (
            <section>
              <h2 className="text-xl font-bold mb-3 text-aqua-800">{t('preview.executive_summary')}</h2>
              <div className="max-w-sm mx-auto">
                <CostDonutChart result={result} />
              </div>
            </section>
          )}

          {reportConfig.showChart && reportConfig.showAssumptions && <Separator />}

          {/* === PREMISSAS === */}
          {reportConfig.showAssumptions && (
            <section>
              <h2 className="text-xl font-bold mb-3 text-aqua-800">{t('preview.assumptions')}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {t('assumptions_text')}
              </p>
            </section>
          )}
        </div>
      </div>
    )
  }
)

ReportPreview.displayName = 'ReportPreview'
export default ReportPreview
