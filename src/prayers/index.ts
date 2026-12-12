import type { GuideSection, Prayer, RosaryMysterySet } from './types'

export const PRAYER_GUIDE: readonly GuideSection[] = []
export const PRAYERS: readonly Prayer[] = []
export const ROSARY_STEPS: readonly string[] = []
export const ROSARY_MYSTERIES: readonly RosaryMysterySet[] = []

export function prayerById(id: string): Prayer | undefined {
  return PRAYERS.find((prayer) => prayer.id === id)
}

export function mysteriesForWeekday(weekday: number): RosaryMysterySet | undefined {
  return ROSARY_MYSTERIES.find((set) => set.dias.includes(weekday))
}
