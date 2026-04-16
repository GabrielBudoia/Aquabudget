import type { Technology } from '@/types/technology.types'
import seedTechnologies from '@/data/technologies.json'

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms))

export const mockTechnologiesApi = {
  async list(): Promise<Technology[]> {
    await delay()
    return [...(seedTechnologies as Technology[])]
  },
}
