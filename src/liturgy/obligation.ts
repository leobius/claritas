import { liturgicalDay } from './calendar'
import { addDays, fromIsoKey } from './dates'
import type { LiturgicalDay } from './types'

const HOLY_DAYS_IN_BRAZIL: ReadonlySet<string> = new Set(['santa-maria-mae-de-deus', 'corpus-christi', 'imaculada-conceicao', 'natal'])

export function isMassObligation(day: LiturgicalDay): boolean {
  return day.isSunday || (day.celebration !== undefined && HOLY_DAYS_IN_BRAZIL.has(day.celebration.id))
}

export function massObligations(from: string, to: string): readonly LiturgicalDay[] {
  const days: LiturgicalDay[] = []
  for (let date = fromIsoKey(from); date <= fromIsoKey(to); date = addDays(date, 1)) {
    const day = liturgicalDay(date)
    if (isMassObligation(day)) days.push(day)
  }
  return days
}
