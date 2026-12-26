export const DEVOTION_NOTICE_DAYS = 30

export function feastIn(days: number): string {
  if (days === 0) return 'a festa é hoje'
  if (days === 1) return 'a festa é amanhã'
  return `festa em ${days} dias`
}

export function daysLeftLine(days: number): string {
  if (days <= 1) return days === 0 ? 'A festa é hoje' : 'A festa é amanhã'
  return `Faltam ${days} dias para a festa`
}
