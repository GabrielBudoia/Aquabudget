import { useTranslation } from 'react-i18next'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useUiStore } from '@/store/uiStore'

/**
 * Painel lateral de configuração do relatório:
 * toggles de secções e dados da empresa
 */
export default function ReportConfigPanel() {
  const { t } = useTranslation('report')
  const { reportConfig, updateReportConfig } = useUiStore()

  const toggles: { key: keyof typeof reportConfig; label: string }[] = [
    { key: 'showCover',      label: t('config.show_cover') },
    { key: 'showSummary',    label: t('config.show_summary') },
    { key: 'showCapexTable', label: t('config.show_capex_table') },
    { key: 'showChart',      label: t('config.show_chart') },
    { key: 'showAssumptions',label: t('config.show_assumptions') },
  ]

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-semibold text-sm">{t('config.title')}</h2>
      </div>

      <div className="space-y-3">
        {toggles.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between gap-4">
            <Label htmlFor={key} className="text-sm cursor-pointer">{label}</Label>
            <button
              id={key}
              role="switch"
              aria-checked={!!reportConfig[key]}
              onClick={() => updateReportConfig({ [key]: !reportConfig[key] })}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                reportConfig[key] ? 'bg-primary' : 'bg-input'
              }`}
            >
              <span
                className={`pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform ${
                  reportConfig[key] ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      <Separator />

      <div className="space-y-3">
        <h3 className="font-semibold text-sm">{t('company.title')}</h3>
        <div className="space-y-1.5">
          <Label htmlFor="companyName" className="text-sm">{t('company.name')}</Label>
          <input
            id="companyName"
            type="text"
            value={reportConfig.companyName}
            onChange={(e) => updateReportConfig({ companyName: e.target.value })}
            placeholder="Ex: Hydro Engineering, Lda."
            className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>
    </div>
  )
}
