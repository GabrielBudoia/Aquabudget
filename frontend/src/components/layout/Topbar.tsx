import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import LanguageSwitcher from '@/components/common/LanguageSwitcher'
import { useUiStore } from '@/store/uiStore'
import { APP_NAME } from '@/lib/constants'
import { Droplets } from 'lucide-react'

/**
 * Barra de topo (topbar) com toggle de sidebar e seletor de idioma
 */
export default function Topbar() {
  const { toggleSidebar } = useUiStore()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      {/* Botão de toggle sidebar (desktop) / menu (mobile) */}
      <Button variant="ghost" size="icon" onClick={toggleSidebar} className="shrink-0">
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle menu</span>
      </Button>

      {/* Logo mobile */}
      <div className="flex items-center gap-2 md:hidden">
        <Droplets className="h-5 w-5 text-primary" />
        <span className="font-bold">{APP_NAME}</span>
      </div>

      {/* Espaço flex */}
      <div className="flex-1" />

      <LanguageSwitcher />
    </header>
  )
}
