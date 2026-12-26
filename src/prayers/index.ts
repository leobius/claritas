import { BASICAS } from './data/basicas'
import { GUIDE_SECTIONS } from './data/guide'
import { MARIANAS } from './data/marianas'
import { MOMENTOS } from './data/momentos'
import { NOVENAS } from './data/novenas'
import { MYSTERIES, STEPS } from './data/rosary'
import { SALMOS } from './data/salmos'
import { NOVENAS as NOVENA_PAGES } from '../novenas'
import { novenaAsPrayer } from '../novenas/asPrayer'
import type { GuideSection, Prayer, RosaryMysterySet } from './types'

export const PRAYER_GUIDE: readonly GuideSection[] = GUIDE_SECTIONS
export const PRAYERS: readonly Prayer[] = [...BASICAS, ...MARIANAS, ...MOMENTOS, ...SALMOS, ...NOVENAS, ...NOVENA_PAGES.filter(({ id }) => NOVENAS.every((prayer) => prayer.id !== id)).map(novenaAsPrayer)]
export { ABOUT_ROSARY, ROSARY_SOURCES } from './data/rosary'
export const ROSARY_STEPS: readonly string[] = STEPS
export const ROSARY_MYSTERIES: readonly RosaryMysterySet[] = MYSTERIES

export function prayerById(id: string): Prayer | undefined {
  return PRAYERS.find((prayer) => prayer.id === id)
}

export function mysteriesForWeekday(weekday: number): RosaryMysterySet | undefined {
  return ROSARY_MYSTERIES.find((set) => set.dias.includes(weekday))
}
