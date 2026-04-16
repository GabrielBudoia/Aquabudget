import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'

/**
 * Botão toggle PT ↔ ES
 */
export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const isEs = i18n.language === 'es'

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => i18n.changeLanguage(isEs ? 'pt' : 'es')}
      className="font-mono text-xs"
      title="Mudar idioma / Cambiar idioma"
    >
      {isEs ? '🇵🇹 PT' : '🇪🇸 ES'}
    </Button>
  )
}
