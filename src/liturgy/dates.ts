const DAY_MS = 86_400_000

export function utc(year: number, month: number, day: number): Date {
  return new Date(Date.UTC(year, month - 1, day))
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS)
}

export function daysBetween(from: Date, to: Date): number {
  return Math.round((to.getTime() - from.getTime()) / DAY_MS)
}

export function isoKey(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function fromIsoKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  return utc(year, month, day)
}

export function weekday(date: Date): number {
  return date.getUTCDay()
}

export function sundayOnOrAfter(date: Date): Date {
  return addDays(date, (7 - weekday(date)) % 7)
}

export function easterSunday(year: number): Date {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return utc(year, month, day)
}

export function todayKey(now: Date = new Date()): string {
  return isoKey(utc(now.getFullYear(), now.getMonth() + 1, now.getDate()))
}
