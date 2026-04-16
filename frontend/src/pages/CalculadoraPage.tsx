import { SEOHead } from '@/components/seo/SEOHead'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { PAGE_SEO, SITE_URL } from '@/lib/seo'

export function CalculadoraPage() {
  const breadcrumbs = [
    { name: 'Início', url: SITE_URL },
    { name: 'Calculadora', url: `${SITE_URL}/calculadora` },
  ]

  return (
    <>
      <SEOHead {...PAGE_SEO.calculadora} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main>
        <h1>Calculadora de Orçamento para ETA</h1>
        {/* Formulário da calculadora */}
      </main>
    </>
  )
}
