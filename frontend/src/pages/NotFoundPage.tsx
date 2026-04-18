import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SEOHead } from '@/components/seo/SEOHead'
import { Button } from '@/components/ui/button'

/**
 * Página 404 — rota não encontrada.
 */
export default function NotFoundPage() {
  const navigate = useNavigate()
  const { t } = useTranslation('common')

  return (
    <>
      <SEOHead
        title="Página não encontrada — Aquabudget"
        description="A página que procura não existe no Aquabudget."
        path="/404"
        noIndex={true}
      />

      <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-6xl font-bold text-muted-foreground">404</h1>
        <h2 className="text-2xl font-semibold">
          {t('errors.not_found', 'Página não encontrada')}
        </h2>
        <p className="max-w-sm text-muted-foreground">
          {t('errors.not_found_desc', 'A página que procura não existe ou foi movida.')}
        </p>
        <Button onClick={() => navigate('/')}>
          {t('nav.go_home', 'Voltar ao início')}
        </Button>
      </div>
    </>
  )
}
