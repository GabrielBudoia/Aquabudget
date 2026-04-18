import { useTranslation } from 'react-i18next'
import { FileText, Table } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  onExportPdf: () => void
  onExportExcel: () => void
}

/**
 * Barra de botões de exportação PDF + Excel
 */
export default function ExportBar({ onExportPdf, onExportExcel }: Props) {
  const { t } = useTranslation('budget')

  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" className="gap-2" onClick={onExportPdf}>
        <FileText className="h-4 w-4" />
        {t('export.pdf_label')}
      </Button>
      <Button variant="outline" className="gap-2" onClick={onExportExcel}>
        <Table className="h-4 w-4" />
        {t('export.excel_label')}
      </Button>
    </div>
  )
}
