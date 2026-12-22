import { liturgicalDay } from './calendar'
import { addDays, fromIsoKey } from './dates'
import type { LiturgicalDay } from './types'

const DAYS_IN_WEEK = 7

export function weekOf(dayKey: string): readonly LiturgicalDay[] {
  const date = fromIsoKey(dayKey)
  const sunday = addDays(date, -date.getUTCDay())
  return Array.from({ length: DAYS_IN_WEEK }, (_, i) => liturgicalDay(addDays(sunday, i)))
}
