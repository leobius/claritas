import type { LiturgicalDay } from '../liturgy/types'
import type { MassPart, SundayCycle, WeekContext, WeekdayCycle } from './types'

export function sundayCycle(_day: LiturgicalDay): SundayCycle {
  return 'A'
}

export function weekdayCycle(_day: LiturgicalDay): WeekdayCycle {
  return 'I'
}

export function weekContext(day: LiturgicalDay): WeekContext {
  return { rotulo: day.title, titulo: day.title, texto: [], comoViver: '' }
}

export const MASS_PARTS: readonly MassPart[] = []
