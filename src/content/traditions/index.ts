import type { LiturgicalDay } from '../../liturgy/types'
import type { Costume } from '../types'
import { DEZEMBRO } from './dezembro'
import { JANEIRO } from './janeiro'

const MONTHS = [DEZEMBRO, JANEIRO] as const

export const CELEBRATION_COSTUMES: Readonly<Record<string, readonly Costume[]>> = Object.assign(
  {},
  ...MONTHS.map((month) => month.celebracoes),
)

export const SEASON_DAY_COSTUMES: Readonly<Record<string, readonly Costume[]>> = Object.assign(
  {},
  ...MONTHS.map((month) => month.dias),
)

export const ALL_COSTUMES: readonly Costume[] = [
  ...Object.values(CELEBRATION_COSTUMES).flat(),
  ...Object.values(SEASON_DAY_COSTUMES).flat(),
]

export function monthDayKey(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  return `${month}-${day}`
}

export function seasonDayCostumes(day: LiturgicalDay): readonly Costume[] | undefined {
  if (day.season !== 'advento' && day.season !== 'natal') return undefined
  return SEASON_DAY_COSTUMES[monthDayKey(day.date)]
}
