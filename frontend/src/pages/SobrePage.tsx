import { SEOHead } from '@/components/seo/SEOHead'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { PAGE_SEO, SITE_URL } from '@/lib/seo'

export function SobrePage() {
  const breadcrumbs = [
    { name: 'Início', url: SITE_URL },
    { name: 'Sobre', url: `${SITE_URL}/sobre` },
  ]

  return (
    <>
      <SEOHead {...PAGE_SEO.sobre} />
      <OrganizationJsonLd />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <main>
        <h1>Sobre o Aquabudget</h1>
        {/* Conteúdo institucional */}
      </main>
    </>
  )
}
