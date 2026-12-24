import { addDays, isoKey, utc, weekday } from '../liturgy/dates'
import type { MassTime } from '../storage/parish'

const WEEK = 7

interface NextMass {
  readonly dia: string
  readonly hora: string
}

export function nextMass(missas: readonly MassTime[], now: Date = new Date()): NextMass | undefined {
  const today = utc(now.getFullYear(), now.getMonth() + 1, now.getDate())
  const clock = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const upcoming = missas.map(({ dia, hora }) => {
    const away = (dia - weekday(today) + WEEK) % WEEK
    const isOver = away === 0 && hora <= clock
    return { dia: isoKey(addDays(today, isOver ? WEEK : away)), hora }
  })
  return upcoming.toSorted((a, b) => a.dia.localeCompare(b.dia) || a.hora.localeCompare(b.hora))[0]
}
