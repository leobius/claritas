import type { LiturgicalDay } from '../liturgy/types'
import { fromIsoKey, weekday } from '../liturgy/dates'

const FRIDAY = 5

export function isWayDay(key: string, { season }: Pick<LiturgicalDay, 'season'>): boolean {
  return weekday(fromIsoKey(key)) === FRIDAY && (season === 'quaresma' || season === 'triduo')
}
