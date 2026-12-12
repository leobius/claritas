import { anchorsFor } from '../liturgy/anchors'
import type { LiturgicalDay } from '../liturgy/types'
import type { SundayCycle, WeekdayCycle } from './types'

const CYCLES: readonly SundayCycle[] = ['C', 'A', 'B']

export function liturgicalYearEnd(date: Date): number {
  const year = date.getUTCFullYear()
  const advent = anchorsFor(year).firstSundayOfAdvent
  return date.getTime() >= advent.getTime() ? year + 1 : year
}

export function cycleOf(day: LiturgicalDay): SundayCycle {
  return CYCLES[liturgicalYearEnd(day.date) % 3]
}

export function weekdayCycleOf(day: LiturgicalDay): WeekdayCycle {
  return liturgicalYearEnd(day.date) % 2 === 1 ? 'I' : 'II'
}
