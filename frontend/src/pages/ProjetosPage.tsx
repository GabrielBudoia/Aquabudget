import { SEOHead } from '@/components/seo/SEOHead'
import { PAGE_SEO } from '@/lib/seo'

export function ProjetosPage() {
  return (
    <>
      <SEOHead {...PAGE_SEO.projetos} />

      <main>
        <h1>Projetos</h1>
        {/* Lista de projetos */}
      </main>
    </>
  )
}
