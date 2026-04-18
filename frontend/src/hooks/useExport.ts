import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useToast } from '@/hooks/use-toast'
import type { BudgetResult } from '@/lib/calculations'
import type { Project } from '@/types/project.types'

/**
 * Hook que orquestra exportação PDF (html2canvas + jsPDF)
 * e exportação Excel (SheetJS).
 * Ambas as bibliotecas são carregadas dinamicamente (lazy import)
 * para não impactar o tempo de carregamento inicial.
 */
export function useExport(project: Project | undefined, result: BudgetResult) {
  const reportRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()
  const { t } = useTranslation('report')

  const exportPdf = async () => {
    if (!reportRef.current) return
    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ])

      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      })

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const imgWidth = 210
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      const pageHeight = 297
      let yPos = 0

      // Paginação automática se o relatório for mais longo que uma página A4
      while (yPos < imgHeight) {
        if (yPos > 0) pdf.addPage()
        pdf.addImage(
          canvas.toDataURL('image/png'),
          'PNG',
          0,
          -yPos,
          imgWidth,
          imgHeight,
        )
        yPos += pageHeight
      }

      const date = new Date().toISOString().slice(0, 10)
      const name = project?.projectName.replace(/\s+/g, '-') ?? 'orcamento'
      pdf.save(`aquabudget-${name}-${date}.pdf`)
      toast({ title: t('export_success') })
    } catch (err) {
      console.error('[exportPdf]', err)
    }
  }

  const exportExcel = async () => {
    if (!project) return
    try {
      const { utils, writeFile } = await import('xlsx')

      const header = ['Tecnologia', 'Categoria', 'CAPEX (€)', 'OPEX/ano (€)']
      const rows = result.lineItems.map((item) => [
        item.name,
        item.category,
        item.capex,
        +(item.capex * 0.035).toFixed(0),
      ])

      rows.push(['', '', '', ''])
      rows.push([`Contingência (${project.contingencyPct}%)`, '', result.contingencyAmount, ''])
      rows.push(['TOTAL CAPEX', '', result.totalCapex, ''])
      rows.push(['TOTAL OPEX/ano', '', '', result.totalOpex])

      const ws = utils.aoa_to_sheet([header, ...rows])
      ws['!cols'] = [{ wch: 36 }, { wch: 16 }, { wch: 16 }, { wch: 16 }]

      const wb = utils.book_new()
      utils.book_append_sheet(wb, ws, 'Orçamento')

      const date = new Date().toISOString().slice(0, 10)
      const name = project.projectName.replace(/\s+/g, '-')
      writeFile(wb, `aquabudget-${name}-${date}.xlsx`)
      toast({ title: t('export_success') })
    } catch (err) {
      console.error('[exportExcel]', err)
    }
  }

  return { reportRef, exportPdf, exportExcel }
}
