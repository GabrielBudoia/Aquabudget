import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ProjectSummary } from '@/types'

interface ProjectStore {
  projects: ProjectSummary[]
  addProject: (project: ProjectSummary) => void
  updateProject: (id: string, patch: Partial<ProjectSummary>) => void
  removeProject: (id: string) => void
}

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set) => ({
      projects: [],

      addProject: (project) =>
        set((state) => ({
          projects: [project, ...state.projects],
        })),

      updateProject: (id, patch) =>
        set((state) => ({
          projects: state.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        })),

      removeProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
        })),
    }),
    { name: 'aquabudget-projects' }
  )
)
