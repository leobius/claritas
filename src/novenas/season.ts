import { anchorsFor } from '../liturgy/anchors'
import { addDays, daysBetween, fromIsoKey, isoKey, utc } from '../liturgy/dates'
import type { Novena, NovenaFeast } from './types'

export interface SeasonDates {
  readonly inicio: Date
  readonly festa: Date
}

export interface NextSeason extends SeasonDates {
  readonly faltam: number
  readonly dia: number | null
}

const DAYS_AFTER_EASTER: Readonly<Record<NovenaFeast, number>> = { misericordia: 7, pentecostes: 49, 'sagrado-coracao': 68 }

function dateIn(year: number, monthDay: string): Date {
  const [month, day] = monthDay.split('-').map(Number)
  return utc(year, month, day)
}

export function seasonIn({ epoca, dias }: Novena, year: number): SeasonDates {
  if (epoca.tipo === 'fixa') return { inicio: dateIn(year, epoca.inicio), festa: dateIn(year, epoca.festa) }
  const festa = addDays(anchorsFor(year).easter, DAYS_AFTER_EASTER[epoca.festa])
  return { inicio: addDays(festa, -dias), festa }
}

export function nextSeason(novena: Novena, todayKey: string): NextSeason {
  const today = fromIsoKey(todayKey)
  const year = today.getUTCFullYear()
  const thisYear = seasonIn(novena, year)
  const isOver = daysBetween(thisYear.inicio, today) >= novena.dias
  const season = isOver ? seasonIn(novena, year + 1) : thisYear
  const faltam = Math.max(0, daysBetween(today, season.inicio))
  return { ...season, faltam, dia: faltam === 0 ? daysBetween(season.inicio, today) + 1 : null }
}

export function bySeason(novenas: readonly Novena[], todayKey: string): readonly Novena[] {
  return novenas.toSorted((a, b) => nextSeason(a, todayKey).faltam - nextSeason(b, todayKey).faltam)
}

export function firstDayFor(novena: Novena | undefined, todayKey: string): string {
  return novena?.soNaEpoca ? isoKey(nextSeason(novena, todayKey).inicio) : todayKey
}
