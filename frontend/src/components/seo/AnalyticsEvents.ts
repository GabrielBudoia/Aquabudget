// Funções de tracking para eventos de conversão do Aquabudget (GA4)

function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params)
  }
}

/** Dispara quando o utilizador exporta um orçamento em PDF */
export function trackExportPDF(projectId: string, projectName: string) {
  trackEvent('export_pdf', {
    event_category: 'conversao',
    event_label: projectName,
    project_id: projectId,
  })
}

/** Dispara quando o utilizador cria um novo projeto */
export function trackCreateProject(projectType: string) {
  trackEvent('create_project', {
    event_category: 'conversao',
    event_label: projectType,
  })
}

/** Dispara quando o utilizador usa a calculadora de ETA */
export function trackCalculatorUsed(treatmentType: string, capacityM3Day: number) {
  trackEvent('calculator_used', {
    event_category: 'engajamento',
    treatment_type: treatmentType,
    capacity_m3_day: capacityM3Day,
  })
}

/** Dispara quando o utilizador exporta para Excel */
export function trackExportExcel(projectId: string) {
  trackEvent('export_excel', {
    event_category: 'conversao',
    project_id: projectId,
  })
}

/** Dispara quando o utilizador faz login com sucesso */
export function trackLogin(method: string) {
  trackEvent('login', {
    method,
  })
}
