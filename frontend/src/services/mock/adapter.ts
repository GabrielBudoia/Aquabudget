/**
 * Adaptador que comuta entre implementação real e mock
 * com base na variável de ambiente VITE_USE_MOCK.
 *
 * Para usar API real: VITE_USE_MOCK=false no .env
 */
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export function createAdapter<T>(real: T, mock: T): T {
  return USE_MOCK ? mock : real
}
