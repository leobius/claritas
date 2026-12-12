import { anchorsFor, type YearAnchors } from '../liturgy/anchors'
import { daysBetween, weekday } from '../liturgy/dates'
import type { LiturgicalDay } from '../liturgy/types'
import { cycleOf, weekdayCycleOf } from './cycle'
import type { SundayCycle, WeekContext, WeekdayCycle } from './types'

export interface DayContext {
  readonly day: LiturgicalDay
  readonly anchors: YearAnchors
  readonly cycle: SundayCycle
  readonly weekdayCycle: WeekdayCycle
  readonly week: number
  readonly dow: number
  readonly month: number
  readonly dayOfMonth: number
  readonly fromEaster: number
  readonly fromPentecost: number
  readonly isSunday: boolean
}

export function contextOf(day: LiturgicalDay): DayContext {
  const anchors = anchorsFor(day.date.getUTCFullYear())
  return {
    day,
    anchors,
    cycle: cycleOf(day),
    weekdayCycle: weekdayCycleOf(day),
    week: day.week,
    dow: weekday(day.date),
    month: day.date.getUTCMonth() + 1,
    dayOfMonth: day.date.getUTCDate(),
    fromEaster: daysBetween(anchors.easter, day.date),
    fromPentecost: daysBetween(anchors.pentecost, day.date),
    isSunday: weekday(day.date) === 0,
  }
}

export interface Entry {
  readonly titulo: string
  readonly texto: readonly string[]
  readonly comoViver: string
}

export function build(ctx: DayContext, semana: string, entry: Entry): WeekContext {
  return {
    rotulo: `${semana} · Ano ${ctx.cycle}`,
    titulo: entry.titulo,
    texto: entry.texto.filter((p) => p.length > 0),
    comoViver: entry.comoViver,
  }
}
