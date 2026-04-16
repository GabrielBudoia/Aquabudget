import { useEffect } from 'react'
import { useProjectStore, type ProjectDraft } from '@/store/projectStore'

const DRAFT_KEY = 'aquabudget_draft'

/**
 * Persiste o rascunho do formulário de projeto em localStorage.
 * O rascunho é carregado na montagem e guardado a cada alteração.
 */
export function useLocalDraft() {
  const { draft, updateDraft } = useProjectStore()

  // Carregar rascunho existente na montagem
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ProjectDraft>
        updateDraft(parsed)
      }
    } catch {
      // Ignora erros de parse silenciosamente
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Guardar rascunho a cada alteração
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
    } catch {
      // Ignora erros de quota silenciosamente
    }
  }, [draft])

  const clearDraft = () => {
    localStorage.removeItem(DRAFT_KEY)
  }

  return { clearDraft }
}
