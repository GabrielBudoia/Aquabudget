import { SEOHead } from '@/components/seo/SEOHead'
import { FAQJsonLd } from '@/components/seo/FAQJsonLd'
import { OrganizationJsonLd } from '@/components/seo/OrganizationJsonLd'
import { PAGE_SEO } from '@/lib/seo'

export function HomePage() {
  const seo = PAGE_SEO.home

  return (
    <>
      <SEOHead {...seo} />
      <FAQJsonLd />
      <OrganizationJsonLd />

      <main>
        <h1>Aquabudget — Orçamentação Inteligente para ETAs</h1>
        {/* Conteúdo da landing page */}
      </main>
    </>
  )
}
