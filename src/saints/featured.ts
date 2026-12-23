import { stableShuffle } from '../design/random'
import { liturgicalDay } from '../liturgy/calendar'
import { addDays, daysBetween, fromIsoKey, utc } from '../liturgy/dates'
import { celebrationsOf } from '../liturgy/featured'
import { saintForCelebration } from '.'
import { COVERS, coverOf } from './encontros'
import type { EncounterCover } from './encontros/types'

const FIRST_DAY = utc(2026, 1, 1)
const NEARBY_DAYS = 7
const SHOWCASE = stableShuffle(COVERS.filter((cover) => cover.vitrine), (cover) => cover.id)

export function coverOfDay(date: Date): EncounterCover | undefined {
  const saint = celebrationsOf(liturgicalDay(date)).map((celebration) => saintForCelebration(celebration.id)).find(Boolean)
  return saint && coverOf(saint.id)
}

function hasFeastNear(cover: EncounterCover, date: Date): boolean {
  return Array.from({ length: NEARBY_DAYS * 2 + 1 }, (_, index) => addDays(date, index - NEARBY_DAYS)).some((near) => coverOfDay(near)?.id === cover.id)
}

function fromShowcase(date: Date): EncounterCover | undefined {
  const turn = daysBetween(FIRST_DAY, date)
  const pick = SHOWCASE[turn % SHOWCASE.length]
  if (!pick || !hasFeastNear(pick, date)) return pick
  return SHOWCASE[(turn + Math.floor(SHOWCASE.length / 2)) % SHOWCASE.length]
}

export function featuredCover(dayKey: string): EncounterCover | undefined {
  const date = fromIsoKey(dayKey)
  return coverOfDay(date) ?? fromShowcase(date)
}
