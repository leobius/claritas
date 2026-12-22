import { anchorsFor } from '../../liturgy/anchors'
import { weekday } from '../../liturgy/dates'
import type { LiturgicalDay } from '../../liturgy/types'
import { cycleOf, weekdayCycleOf } from '../cycle'
import { CELEBRACOES } from './celebracoes'
import { ADVENTO, COMUM, PASCOA, QUARESMA } from './domingos'
import { COMUM_ALTERNATIVAS, COMUM_SEMANA } from './semana-comum'
import {
  ADVENTO_DIAS,
  ADVENTO_SEMANAS,
  CINZAS_DEPOIS,
  EPIFANIA_DEPOIS,
  FORTES_ALTERNATIVAS,
  NATAL_DIAS,
  OITAVA_PASCOA,
  PASCOA_SEMANAS,
  QUARESMA_SEMANAS,
} from './semana-fortes'
import type { ByCycle, Celebration, CycleOverrides, MassReadings, Sunday, Weekday } from './types'

export type { MassReadings } from './types'

const ORDINARY_SUNDAY_INDEX_OFFSET = 2
const LENT_WEEK_AFTER_ASH_WEDNESDAY = 0
const FIRST_EASTER_WEEK = 1

function fromSunday([primeira, salmo, segunda, evangelho]: Sunday): MassReadings {
  return { primeira, salmo, ...(segunda ? { segunda } : {}), evangelho }
}

function fromCelebration([primeira, salmo, segunda, evangelho, nota]: Celebration): MassReadings {
  return {
    primeira,
    salmo,
    ...(segunda ? { segunda } : {}),
    evangelho,
    ...(nota ? { nota } : {}),
  }
}

function fromWeekday([primeira, salmo, evangelho]: Weekday, alt?: { primeira?: string; evangelho?: string }): MassReadings {
  return { primeira: alt?.primeira ?? primeira, salmo, evangelho: alt?.evangelho ?? evangelho }
}

function celebrationReadings(id: string, day: LiturgicalDay): MassReadings | undefined {
  const entry = CELEBRACOES[id]
  if (!entry) return undefined
  return fromCelebration(Array.isArray(entry) ? (entry as Celebration) : (entry as ByCycle<Celebration>)[cycleOf(day)])
}

function sundayReadings(day: LiturgicalDay): MassReadings | undefined {
  const cycle = cycleOf(day)
  const offset = day.week - ORDINARY_SUNDAY_INDEX_OFFSET
  const row: Sunday | undefined =
    day.season === 'advento'
      ? ADVENTO[cycle][day.week - 1]
      : day.season === 'quaresma'
        ? QUARESMA[cycle][day.week - 1]
        : day.season === 'pascoa'
          ? PASCOA[cycle][offset]
          : day.season === 'comum'
            ? COMUM[cycle][offset]
            : undefined
  return row ? fromSunday(row) : undefined
}

function alternative(table: CycleOverrides, day: LiturgicalDay, dow: number) {
  return table[`${day.season}-${day.week}-${dow}`]?.[cycleOf(day)]
}

function ordinaryReadings(day: LiturgicalDay, dow: number): MassReadings | undefined {
  const row = COMUM_SEMANA[(day.week - 1) * 6 + dow - 1]
  if (!row) return undefined
  const [primeiraI, salmoI, primeiraII, salmoII, evangelho] = row
  const yearI = weekdayCycleOf(day) === 'I'
  const alt = alternative(COMUM_ALTERNATIVAS, day, dow)
  return {
    primeira: yearI ? primeiraI : primeiraII,
    salmo: yearI ? salmoI : salmoII,
    evangelho: alt?.evangelho ?? evangelho,
  }
}

function adventReadings(day: LiturgicalDay, dow: number): MassReadings | undefined {
  const dayOfMonth = day.date.getUTCDate()
  const isLateAdvent = day.date.getUTCMonth() === 11 && dayOfMonth >= 17
  const row = isLateAdvent ? ADVENTO_DIAS[dayOfMonth] : ADVENTO_SEMANAS[`${day.week}${dow}`]
  return row ? fromWeekday(row, isLateAdvent ? undefined : alternative(FORTES_ALTERNATIVAS, day, dow)) : undefined
}

function christmasReadings(day: LiturgicalDay, dow: number): MassReadings | undefined {
  const month = day.date.getUTCMonth() + 1
  const dayOfMonth = day.date.getUTCDate()
  const key = `${String(month).padStart(2, '0')}-${String(dayOfMonth).padStart(2, '0')}`
  const epiphany = anchorsFor(day.date.getUTCFullYear()).epiphany
  const afterEpiphany = month === 1 && day.date.getTime() > epiphany.getTime()
  const row = afterEpiphany ? EPIFANIA_DEPOIS[dow - 1] : NATAL_DIAS[key]
  return row ? fromWeekday(row) : undefined
}

function lentReadings(day: LiturgicalDay, dow: number): MassReadings | undefined {
  if (day.week === LENT_WEEK_AFTER_ASH_WEDNESDAY) {
    const row = CINZAS_DEPOIS[dow - 4]
    return row ? fromWeekday(row) : undefined
  }
  const row = QUARESMA_SEMANAS[`${day.week}${dow}`]
  return row ? fromWeekday(row, alternative(FORTES_ALTERNATIVAS, day, dow)) : undefined
}

function easterReadings(day: LiturgicalDay, dow: number): MassReadings | undefined {
  const row = day.week === FIRST_EASTER_WEEK ? OITAVA_PASCOA[dow - 1] : PASCOA_SEMANAS[`${day.week}${dow}`]
  return row ? fromWeekday(row, alternative(FORTES_ALTERNATIVAS, day, dow)) : undefined
}

function weekdayReadings(day: LiturgicalDay): MassReadings | undefined {
  const dow = weekday(day.date)
  switch (day.season) {
    case 'advento':
      return adventReadings(day, dow)
    case 'natal':
      return christmasReadings(day, dow)
    case 'comum':
      return ordinaryReadings(day, dow)
    case 'quaresma':
      return lentReadings(day, dow)
    case 'pascoa':
      return easterReadings(day, dow)
    default:
      return undefined
  }
}

export function readingsFor(day: LiturgicalDay): MassReadings | undefined {
  const own = day.celebration ? celebrationReadings(day.celebration.id, day) : undefined
  if (own) return own
  return day.isSunday ? sundayReadings(day) : weekdayReadings(day)
}
