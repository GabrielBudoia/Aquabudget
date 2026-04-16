import { SEOHead } from '@/components/seo/SEOHead'
import { PAGE_SEO } from '@/lib/seo'

export function LoginPage() {
  return (
    <>
      {/* noIndex: true — página de login não deve ser indexada */}
      <SEOHead {...PAGE_SEO.login} />

      <main>
        <h1>Entrar no Aquabudget</h1>
        {/* Formulário de login */}
      </main>
    </>
  )
}
