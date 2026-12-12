import type { LiturgicalDay } from '../../liturgy/types'
import type { Costume } from '../types'
import { DEZEMBRO } from './dezembro'
import { JANEIRO } from './janeiro'
import { FEVEREIRO } from './fevereiro'
import { MARCO, QUARESMA_DIAS, QUARESMA_SEXTA } from './marco'
import { ABRIL } from './abril'
import { MAIO } from './maio'
import { JUNHO } from './junho'
import { JULHO } from './julho'
import { AGOSTO } from './agosto'
import { SETEMBRO } from './setembro'
import { OUTUBRO } from './outubro'
import { NOVEMBRO } from './novembro'

const MONTHS = [JANEIRO, FEVEREIRO, MARCO, ABRIL, MAIO, JUNHO, JULHO, AGOSTO, SETEMBRO, OUTUBRO, NOVEMBRO, DEZEMBRO] as const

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

const FRIDAY = 5

export function seasonDayCostumes(day: LiturgicalDay): readonly Costume[] | undefined {
  if (day.season === 'quaresma') return day.date.getUTCDay() === FRIDAY ? QUARESMA_SEXTA : QUARESMA_DIAS
  const month = day.date.getUTCMonth()
  const isChristmasCycleMonth = month === 0 || month === 11
  if (isChristmasCycleMonth && day.season !== 'advento' && day.season !== 'natal') return undefined
  return SEASON_DAY_COSTUMES[monthDayKey(day.date)]
}
