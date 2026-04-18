import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useUiStore } from '@/store/uiStore'

/**
 * Upload de logótipo da empresa para o relatório (PNG/SVG, máx 2MB)
 */
export default function CompanyLogoUpload() {
  const { t } = useTranslation('report')
  const { reportConfig, updateReportConfig } = useUiStore()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      alert('Ficheiro demasiado grande. Máximo 2MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => {
      updateReportConfig({ companyLogo: ev.target?.result as string })
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{t('company.logo')}</p>
      {reportConfig.companyLogo ? (
        <div className="relative inline-flex">
          <img
            src={reportConfig.companyLogo}
            alt="Logo da empresa"
            className="h-12 w-auto rounded border object-contain"
          />
          <button
            onClick={() => updateReportConfig({ companyLogo: null })}
            className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
            aria-label="Remover logo"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="h-4 w-4" />
          {t('company.upload_logo')}
        </Button>
      )}
      <p className="text-xs text-muted-foreground">{t('company.logo_hint')}</p>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/svg+xml"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  )
}
