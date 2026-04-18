import { useTranslation } from 'react-i18next'
import {
  Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow, TableFooter,
} from '@/components/ui/table'
import { formatCurrency } from '@/lib/formatters'
import type { BudgetResult } from '@/lib/calculations'

interface Props {
  result: BudgetResult
  contingencyPct: number
}

/**
 * Tabela detalhada de CAPEX por linha de tecnologia + contingência + OPEX
 */
export default function CapexOpexTable({ result, contingencyPct }: Props) {
  const { t } = useTranslation('budget')

  const categoryLabels: Record<string, string> = {
    filtration:   t('categories.filtration'),
    disinfection: t('categories.disinfection'),
    biological:   t('categories.biological'),
    sludge:       t('categories.sludge'),
    contingency:  t('categories.contingency'),
  }

  return (
    <div className="rounded-lg border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('table.technology')}</TableHead>
            <TableHead className="hidden sm:table-cell">{t('table.category')}</TableHead>
            <TableHead className="text-right">{t('table.capex_value')}</TableHead>
            <TableHead className="text-right hidden md:table-cell">{t('table.opex_value')}</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {result.lineItems.map((item) => {
            const opex = item.capex * 0.035 // fallback — opexAnnualPct per item not stored in lineItem
            return (
              <TableRow key={item.technologyId}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="hidden sm:table-cell text-muted-foreground">
                  <span className="rounded-full bg-aqua-100 text-aqua-800 px-2 py-0.5 text-xs">
                    {categoryLabels[item.category] ?? item.category}
                  </span>
                </TableCell>
                <TableCell className="text-right tabular-nums">{formatCurrency(item.capex)}</TableCell>
                <TableCell className="text-right tabular-nums hidden md:table-cell text-muted-foreground">
                  {formatCurrency(opex)}
                </TableCell>
              </TableRow>
            )
          })}

          {/* Linha de contingência */}
          {result.contingencyAmount > 0 && (
            <TableRow className="bg-amber-50/50">
              <TableCell className="font-medium text-amber-700" colSpan={2}>
                {t('contingency', { pct: contingencyPct })}
              </TableCell>
              <TableCell className="text-right tabular-nums text-amber-700">
                {formatCurrency(result.contingencyAmount)}
              </TableCell>
              <TableCell className="hidden md:table-cell" />
            </TableRow>
          )}
        </TableBody>

        <TableFooter>
          <TableRow className="font-bold bg-muted/40">
            <TableCell colSpan={2}>{t('total')} CAPEX</TableCell>
            <TableCell className="text-right tabular-nums text-primary text-base">
              {formatCurrency(result.totalCapex)}
            </TableCell>
            <TableCell className="hidden md:table-cell" />
          </TableRow>
          <TableRow className="font-bold bg-muted/40">
            <TableCell colSpan={2}>{t('opex')} (anual)</TableCell>
            <TableCell className="text-right tabular-nums text-base" />
            <TableCell className="text-right tabular-nums text-primary text-base hidden md:table-cell">
              {formatCurrency(result.totalOpex)}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
