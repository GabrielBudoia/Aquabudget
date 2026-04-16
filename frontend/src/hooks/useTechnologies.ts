import { useQuery } from '@tanstack/react-query'
import { technologiesApi } from '@/services/api/technologies.api'

export function useTechnologies() {
  return useQuery({
    queryKey: ['technologies'],
    queryFn: () => technologiesApi.list(),
    staleTime: Infinity, // catálogo estático — nunca recarrega
  })
}
