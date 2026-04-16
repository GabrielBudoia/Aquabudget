/**
 * Converte caudal de m³/dia para m³/h e L/s
 */
export function useFlowConversion(m3PerDay: number | '') {
  if (m3PerDay === '' || isNaN(Number(m3PerDay)) || Number(m3PerDay) <= 0) {
    return { m3PerHour: null, litersPerSecond: null }
  }
  const val = Number(m3PerDay)
  return {
    m3PerHour: val / 24,
    litersPerSecond: val / 86.4,
  }
}
