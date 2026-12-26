import { liturgicalDay } from './calendar'
import { addDays, daysBetween, utc } from './dates'
import { celebrationsOf, isMajorFeast } from './featured'
import { FIXED_CELEBRATIONS } from './fixed'
import type { LiturgicalDay } from './types'

export interface Upcoming {
  readonly day: LiturgicalDay
  readonly daysAway: number
}

const HORIZON = 800

function findFrom(from: Date, start: number, match: (day: LiturgicalDay) => boolean): Upcoming | undefined {
  for (let offset = start; offset <= HORIZON; offset += 1) {
    const day = liturgicalDay(addDays(from, offset))
    if (match(day)) return { day, daysAway: offset }
  }
  return undefined
}

export function nextOccurrence(celebrationId: string, from: Date): Upcoming | undefined {
  return findFrom(
    from,
    0,
    (day) => celebrationsOf(day).some((c) => c.id === celebrationId),
  )
}

export function nextMajorFeast(from: Date): Upcoming | undefined {
  return findFrom(from, 1, isMajorFeast)
}

export interface NominalFeast {
  readonly date: Date
  readonly daysAway: number
}

export function nominalFeast(celebrationId: string, from: Date): NominalFeast | undefined {
  const fixed = FIXED_CELEBRATIONS.find((c) => c.id === celebrationId)
  if (!fixed) return undefined
  const thisYear = utc(from.getUTCFullYear(), fixed.month, fixed.day)
  const date = thisYear.getTime() >= from.getTime() ? thisYear : utc(from.getUTCFullYear() + 1, fixed.month, fixed.day)
  return { date, daysAway: daysBetween(from, date) }
}

const TRANSFER_DAYS = 30

export function daysToFeast(celebrationId: string, from: Date): number | undefined {
  const own = nominalFeast(celebrationId, from)?.daysAway
  const celebrated = nextOccurrence(celebrationId, from)?.daysAway
  if (own === undefined || celebrated === undefined) return own ?? celebrated
  return celebrated <= own + TRANSFER_DAYS ? celebrated : own
}
