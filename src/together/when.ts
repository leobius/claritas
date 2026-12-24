const HOUR = /^([01]\d|2[0-3]):[0-5]\d$/
const DAY = /^\d{4}-\d{2}-\d{2}$/

export function isHour(value: unknown): value is string {
  return typeof value === 'string' && HOUR.test(value)
}

export function hasPassed(dia: string, hora: string, now: Date = new Date()): boolean {
  const [year, month, day] = dia.split('-').map(Number)
  const [hour, minute] = hora.split(':').map(Number)
  return new Date(year, month - 1, day, hour, minute) <= now
}

export function isDayKey(value: unknown): value is string {
  if (typeof value !== 'string' || !DAY.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}
