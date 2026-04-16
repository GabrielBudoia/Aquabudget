/**
 * Formata um valor em euros (€)
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value)
}

/**
 * Formata caudal em m³/dia
 */
export function formatFlowM3Day(value: number): string {
  return `${new Intl.NumberFormat('pt-PT').format(value)} m³/dia`
}

/**
 * Formata caudal em m³/h
 */
export function formatFlowM3H(value: number): string {
  return `${new Intl.NumberFormat('pt-PT', { maximumFractionDigits: 1 }).format(value)} m³/h`
}

/**
 * Formata caudal em L/s
 */
export function formatFlowLs(value: number): string {
  return `${new Intl.NumberFormat('pt-PT', { maximumFractionDigits: 2 }).format(value)} L/s`
}

/**
 * Formata uma data ISO para dd/mm/aaaa
 */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('pt-PT')
}

/**
 * Formata percentagem
 */
export function formatPercent(value: number): string {
  return `${value}%`
}
