import { addDays, isoKey, utc, weekday } from './dates'
import { FIXED_CELEBRATIONS } from './fixed'
import { movableCelebrations } from './movable'
import {
  basePrecedence,
  isGaudete,
  isInHolyWeekOrEasterOctave,
  isLaetare,
  mondayAfterDivineMercy,
  saturdayBeforePalmSunday,
  seasonColor,
  seasonOf,
} from './season'
import { dayTitle } from './titles'
import type { Celebration, LiturgicalDay } from './types'

const SOLEMNITY_PRECEDENCE = 4
const DEVOTION_PRECEDENCE = 14

export function precedenceOf(celebration: Celebration): number {
  if (celebration.precedence !== undefined) return celebration.precedence
  if (celebration.rank === 'solenidade') return SOLEMNITY_PRECEDENCE
  if (celebration.rank === 'festa') return celebration.kind === 'senhor' ? 5 : 7
  if (celebration.rank === 'memoria') return 10
  return celebration.rank === 'memoria-facultativa' ? 12 : DEVOTION_PRECEDENCE
}

type YearMap = ReadonlyMap<string, readonly Celebration[]>

const yearCache = new Map<number, YearMap>()

function blocksSolemnity(date: Date, occupied: Map<string, Celebration[]>): boolean {
  const { season } = seasonOf(date)
  if (basePrecedence(date, season) <= 2) return true
  return (occupied.get(isoKey(date)) ?? []).some((c) => precedenceOf(c) <= SOLEMNITY_PRECEDENCE)
}

function placeSolemnity(id: string, date: Date, occupied: Map<string, Celebration[]>): Date {
  const year = date.getUTCFullYear()
  if (isInHolyWeekOrEasterOctave(date)) {
    return id === 'sao-jose' ? saturdayBeforePalmSunday(year) : mondayAfterDivineMercy(year)
  }
  const sharesDay = (occupied.get(isoKey(date)) ?? []).some((c) => c.id === 'sagrado-coracao')
  if (id === 'natividade-de-sao-joao-batista' && sharesDay) return addDays(date, -1)
  let candidate = date
  while (blocksSolemnity(candidate, occupied)) candidate = addDays(candidate, 1)
  return candidate
}

function push(map: Map<string, Celebration[]>, date: Date, celebration: Celebration): void {
  const key = isoKey(date)
  map.set(key, [...(map.get(key) ?? []), celebration])
}

function buildYear(year: number): YearMap {
  const map = new Map<string, Celebration[]>()
  movableCelebrations(year).forEach(({ date, celebration }) => push(map, date, celebration))
  FIXED_CELEBRATIONS.forEach((fixed) => {
    const { month, day, ...celebration } = fixed
    const date = utc(year, month, day)
    const isMovableSolemnity = celebration.rank === 'solenidade' && celebration.precedence === undefined
    push(map, isMovableSolemnity ? placeSolemnity(celebration.id, date, map) : date, celebration)
  })
  return map
}

function celebrationsOn(date: Date): readonly Celebration[] {
  const year = date.getUTCFullYear()
  const cached = yearCache.get(year)
  const map = cached ?? buildYear(year)
  if (!cached) yearCache.set(year, map)
  return map.get(isoKey(date)) ?? []
}

function isOptionalMemorial(celebration: Celebration): boolean {
  return celebration.rank === 'memoria-facultativa'
}

export function liturgicalDay(date: Date): LiturgicalDay {
  const { season, week } = seasonOf(date)
  const base = basePrecedence(date, season)
  const candidates = [...celebrationsOn(date)].sort((x, y) => precedenceOf(x) - precedenceOf(y))
  const winner = candidates.find((c) => {
    const p = precedenceOf(c)
    return (p < base || p <= 2) && !isOptionalMemorial(c)
  })
  const losers = candidates.filter((c) => c !== winner)
  const allowsCommemorations = winner === undefined ? base >= 9 : precedenceOf(winner) >= 10
  const commemorations = allowsCommemorations
    ? losers.filter((c) => c.rank === 'memoria' || isOptionalMemorial(c))
    : []
  const devotions = losers.filter((c) => c.rank === 'devocao')
  const isSunday = weekday(date) === 0
  const color = winner?.color ?? seasonColor(date, season)
  return {
    key: isoKey(date),
    date,
    season,
    week,
    color,
    isSunday,
    celebration: winner,
    commemorations,
    devotions,
    title: winner?.name ?? dayTitle(date, season, week, { gaudete: isGaudete(date), laetare: isLaetare(date) }),
  }
}

export function monthDays(year: number, month: number): readonly LiturgicalDay[] {
  const first = utc(year, month, 1)
  const days: LiturgicalDay[] = []
  for (let d = first; d.getUTCMonth() === month - 1; d = addDays(d, 1)) days.push(liturgicalDay(d))
  return days
}
