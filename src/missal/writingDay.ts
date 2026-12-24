export interface Writing {
  readonly dia: string
  readonly em: number
}

const NIGHT_MS = 5 * 3_600_000

export function writingDay(writing: Writing | null, todayKey: string, now: number): string {
  if (!writing) return todayKey
  const age = now - writing.em
  return age >= 0 && age <= NIGHT_MS ? writing.dia : todayKey
}
