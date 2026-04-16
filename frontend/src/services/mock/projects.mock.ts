import type { Project, CreateProjectDto, UpdateProjectDto } from '@/types/project.types'
import seedProjects from '@/data/projects.json'
import { CONTINGENCY_DEFAULT } from '@/lib/constants'

// Loja em memória inicializada com dados de seed
let store: Project[] = [...(seedProjects as Project[])]

/** Simula latência de rede */
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

export const mockProjectsApi = {
  async list(): Promise<Project[]> {
    await delay()
    return [...store]
  },

  async getById(id: string): Promise<Project> {
    await delay()
    const project = store.find((p) => p.id === id)
    if (!project) throw new Error(`Projeto não encontrado: ${id}`)
    return { ...project }
  },

  async create(payload: CreateProjectDto): Promise<Project> {
    await delay()
    const now = new Date().toISOString()
    const newProject: Project = {
      ...payload,
      id: `proj-${crypto.randomUUID().slice(0, 8)}`,
      status: 'draft',
      selectedTechnologies: [],
      contingencyPct: CONTINGENCY_DEFAULT,
      totalCapex: 0,
      totalOpex: 0,
      notes: payload.notes ?? '',
      createdAt: now,
      updatedAt: now,
    }
    store = [...store, newProject]
    return { ...newProject }
  },

  async update(id: string, payload: UpdateProjectDto): Promise<Project> {
    await delay()
    const index = store.findIndex((p) => p.id === id)
    if (index === -1) throw new Error(`Projeto não encontrado: ${id}`)
    const updated: Project = {
      ...store[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    }
    store = store.map((p) => (p.id === id ? updated : p))
    return { ...updated }
  },

  async remove(id: string): Promise<void> {
    await delay()
    store = store.filter((p) => p.id !== id)
  },
}
