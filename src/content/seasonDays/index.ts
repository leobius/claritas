import { anchorsFor } from '../../liturgy/anchors'
import { weekday } from '../../liturgy/dates'
import type { LiturgicalDay } from '../../liturgy/types'
import { monthDayKey } from '../traditions'
import type { CardContent } from '../types'
import { ADVENT_FINAL_DAYS, ADVENT_SUNDAYS, ADVENT_WEEKDAYS } from './advento'
import { AFTER_EPIPHANY, BEFORE_EPIPHANY, CHRISTMAS_OCTAVE } from './natal'

export interface SeasonDayContent {
  readonly content: CardContent
  // Dia privilegiado: o texto do tempo vem antes da memória facultativa do santo,
  // que fica só como comemoração (17 a 24 de dezembro e a Oitava do Natal).
  readonly privileged: boolean
}

function adventContent(day: LiturgicalDay): SeasonDayContent | undefined {
  if (day.isSunday) {
    const content = ADVENT_SUNDAYS[day.week]
    return content && { content, privileged: false }
  }
  const final = ADVENT_FINAL_DAYS[monthDayKey(day.date)]
  if (final) return { content: final, privileged: true }
  const content = ADVENT_WEEKDAYS[`${day.week}-${weekday(day.date)}`]
  return content && { content, privileged: false }
}

function christmasContent(day: LiturgicalDay): SeasonDayContent | undefined {
  const key = monthDayKey(day.date)
  const octave = CHRISTMAS_OCTAVE[key]
  if (octave) return { content: octave, privileged: true }
  if (day.date.getUTCMonth() !== 0 || day.isSunday) return undefined
  const afterEpiphany = day.date.getTime() > anchorsFor(day.date.getUTCFullYear()).epiphany.getTime()
  const content = afterEpiphany ? AFTER_EPIPHANY[weekday(day.date)] : BEFORE_EPIPHANY[key]
  return content && { content, privileged: false }
}

export function seasonDayContent(day: LiturgicalDay): SeasonDayContent | undefined {
  if (day.celebration) return undefined
  if (day.season === 'advento') return adventContent(day)
  if (day.season === 'natal') return christmasContent(day)
  return undefined
}
