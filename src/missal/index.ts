import type { LiturgicalDay, Season } from '../liturgy/types'
import { contextOf, type DayContext } from './context'
import { cycleOf, weekdayCycleOf } from './cycle'
import { adventContext } from './data/advento'
import { ordinaryContext } from './data/comum'
import { MASS_PARTS as PARTS } from './data/missa'
import { christmasContext } from './data/natal'
import { easterContext } from './data/pascoa'
import { lentContext } from './data/quaresma'
import { triduumContext } from './data/triduo'
import type { MassPart, SundayCycle, WeekContext, WeekdayCycle } from './types'

export function sundayCycle(day: LiturgicalDay): SundayCycle {
  return cycleOf(day)
}

export function weekdayCycle(day: LiturgicalDay): WeekdayCycle {
  return weekdayCycleOf(day)
}

const BY_SEASON: Readonly<Record<Season, (ctx: DayContext) => WeekContext>> = {
  advento: adventContext,
  natal: christmasContext,
  comum: ordinaryContext,
  quaresma: lentContext,
  triduo: triduumContext,
  pascoa: easterContext,
}

export function weekContext(day: LiturgicalDay): WeekContext {
  return BY_SEASON[day.season](contextOf(day))
}

export const MASS_PARTS: readonly MassPart[] = PARTS
