import { anchorsFor } from './anchors'
import { addDays, daysBetween, weekday } from './dates'
import type { LiturgicalColor, Season } from './types'

export interface SeasonPosition {
  readonly season: Season
  readonly week: number
}

export function seasonOf(date: Date): SeasonPosition {
  const a = anchorsFor(date.getUTCFullYear())
  const t = date.getTime()
  if (t <= a.baptism.getTime()) return { season: 'natal', week: 0 }
  if (t < a.ashWednesday.getTime()) {
    return { season: 'comum', week: Math.floor(daysBetween(a.ordinaryBase, date) / 7) + 1 }
  }
  if (t < a.holyThursday.getTime()) {
    const fromFirstSunday = daysBetween(a.firstSundayOfLent, date)
    return { season: 'quaresma', week: fromFirstSunday < 0 ? 0 : Math.floor(fromFirstSunday / 7) + 1 }
  }
  if (t < a.easter.getTime()) return { season: 'triduo', week: 0 }
  if (t <= a.pentecost.getTime()) {
    return { season: 'pascoa', week: Math.floor(daysBetween(a.easter, date) / 7) + 1 }
  }
  if (t < a.firstSundayOfAdvent.getTime()) {
    return { season: 'comum', week: 34 + Math.floor(daysBetween(a.christTheKing, date) / 7) }
  }
  if (t < a.christmas.getTime()) {
    return { season: 'advento', week: Math.floor(daysBetween(a.firstSundayOfAdvent, date) / 7) + 1 }
  }
  return { season: 'natal', week: 0 }
}

const SEASON_COLORS: Readonly<Record<Season, LiturgicalColor>> = {
  advento: 'roxo',
  natal: 'branco',
  comum: 'verde',
  quaresma: 'roxo',
  triduo: 'roxo',
  pascoa: 'branco',
}

export function isGaudete(date: Date): boolean {
  const a = anchorsFor(date.getUTCFullYear())
  return daysBetween(a.firstSundayOfAdvent, date) === 14
}

export function isLaetare(date: Date): boolean {
  const a = anchorsFor(date.getUTCFullYear())
  return daysBetween(a.easter, date) === -21
}

export function seasonColor(date: Date, season: Season): LiturgicalColor {
  if (isGaudete(date) || isLaetare(date)) return 'rosa'
  return SEASON_COLORS[season]
}

export function basePrecedence(date: Date, season: Season): number {
  const a = anchorsFor(date.getUTCFullYear())
  const isSunday = weekday(date) === 0
  const fromEaster = daysBetween(a.easter, date)
  if (season === 'triduo') return 1
  if (fromEaster >= -6 && fromEaster <= 7) return 2
  if (isSunday && (season === 'advento' || season === 'quaresma' || season === 'pascoa')) return 2
  if (isSunday) return 6
  if (season === 'quaresma') return 9
  if (season === 'advento' && date.getUTCMonth() === 11 && date.getUTCDate() >= 17) return 9
  if (season === 'natal' && date.getUTCMonth() === 11) return 9
  return 13
}

export function isInHolyWeekOrEasterOctave(date: Date): boolean {
  const a = anchorsFor(date.getUTCFullYear())
  const fromEaster = daysBetween(a.easter, date)
  return fromEaster >= -7 && fromEaster <= 7
}

export function mondayAfterDivineMercy(year: number): Date {
  return addDays(anchorsFor(year).easter, 8)
}

export function saturdayBeforePalmSunday(year: number): Date {
  return addDays(anchorsFor(year).palmSunday, -1)
}
