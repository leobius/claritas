import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey, weekday } from '../liturgy/dates'

const FRIDAY = 5

export function isWayDay(key: string): boolean {
  const date = fromIsoKey(key)
  if (weekday(date) !== FRIDAY) return false
  const { season } = liturgicalDay(date)
  return season === 'quaresma' || season === 'triduo'
}
