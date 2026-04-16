import { create } from 'zustand'
import type { ProjectType } from '@/lib/constants'

/** Estado do formulário multi-step de criação/edição de projeto */
export interface ProjectDraft {
  clientName: string
  projectName: string
  location: string
  notes: string
  type: ProjectType | ''
  flowRateM3Day: number | ''
  waterQualityPreset: string
}

interface ProjectStoreState {
  currentStep: number
  draft: ProjectDraft
  setStep: (step: number) => void
  nextStep: () => void
  prevStep: () => void
  updateDraft: (partial: Partial<ProjectDraft>) => void
  resetDraft: () => void
}

const INITIAL_DRAFT: ProjectDraft = {
  clientName: '',
  projectName: '',
  location: '',
  notes: '',
  type: '',
  flowRateM3Day: '',
  waterQualityPreset: '',
}

export const useProjectStore = create<ProjectStoreState>((set) => ({
  currentStep: 1,
  draft: INITIAL_DRAFT,

  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((s) => ({ currentStep: Math.min(s.currentStep + 1, 4) })),
  prevStep: () => set((s) => ({ currentStep: Math.max(s.currentStep - 1, 1) })),
  updateDraft: (partial) => set((s) => ({ draft: { ...s.draft, ...partial } })),
  resetDraft: () => set({ currentStep: 1, draft: INITIAL_DRAFT }),
}))
