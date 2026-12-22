import { anchorsFor } from '../../liturgy/anchors'
import { weekday } from '../../liturgy/dates'
import type { LiturgicalDay } from '../../liturgy/types'
import { cycleOf } from '../../missal/cycle'
import { monthDayKey } from '../traditions'
import type { CardContent } from '../types'
import { ADVENT_FINAL_DAYS, ADVENT_SUNDAYS, ADVENT_WEEKDAYS } from './advento'
import { ORDINARY_WEEKDAYS_01_09 } from './comum-01-09'
import { ORDINARY_WEEKDAYS_10_17 } from './comum-10-17'
import { ORDINARY_WEEKDAYS_18_25 } from './comum-18-25'
import { ORDINARY_WEEKDAYS_26_34 } from './comum-26-34'
import { ORDINARY_SUNDAYS_A } from './domingos-a'
import { ORDINARY_SUNDAYS_B } from './domingos-b'
import { ORDINARY_SUNDAYS_C } from './domingos-c'
import { AFTER_EPIPHANY, BEFORE_EPIPHANY, CHRISTMAS_OCTAVE } from './natal'
import { EASTER_OCTAVE, EASTER_SUNDAYS, EASTER_WEEKDAYS } from './pascoa'
import { HOLY_WEEK, LENT_AFTER_ASHES, LENT_SUNDAYS, LENT_WEEKDAYS } from './quaresma'

const HOLY_WEEK_NUMBER = 6

const ORDINARY_WEEKDAYS: Readonly<Record<string, CardContent>> = {
  ...ORDINARY_WEEKDAYS_01_09,
  ...ORDINARY_WEEKDAYS_10_17,
  ...ORDINARY_WEEKDAYS_18_25,
  ...ORDINARY_WEEKDAYS_26_34,
}

const ORDINARY_SUNDAYS = { A: ORDINARY_SUNDAYS_A, B: ORDINARY_SUNDAYS_B, C: ORDINARY_SUNDAYS_C } as const

export interface SeasonDayContent {
  readonly content: CardContent
  // Dia privilegiado: o texto do tempo vem antes da memória facultativa do santo,
  // que fica só como comemoração (17 a 24 de dezembro, as Oitavas e a Quaresma).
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

function lentContent(day: LiturgicalDay): SeasonDayContent | undefined {
  if (day.isSunday) {
    const content = LENT_SUNDAYS[day.week]
    return content && { content, privileged: true }
  }
  const dow = weekday(day.date)
  const weekdays = day.week === 0 ? LENT_AFTER_ASHES[dow] : LENT_WEEKDAYS[`${day.week}-${dow}`]
  const content = day.week === HOLY_WEEK_NUMBER ? HOLY_WEEK[dow] : weekdays
  return content && { content, privileged: true }
}

function easterContent(day: LiturgicalDay): SeasonDayContent | undefined {
  const dow = weekday(day.date)
  if (day.week === 1) {
    const content = EASTER_OCTAVE[dow]
    return content && { content, privileged: true }
  }
  const content = day.isSunday ? EASTER_SUNDAYS[day.week] : EASTER_WEEKDAYS[`${day.week}-${dow}`]
  return content && { content, privileged: false }
}

function ordinaryContent(day: LiturgicalDay): SeasonDayContent | undefined {
  const content = day.isSunday ? ORDINARY_SUNDAYS[cycleOf(day)][day.week] : ORDINARY_WEEKDAYS[`${day.week}-${weekday(day.date)}`]
  return content && { content, privileged: false }
}

export function seasonDayContent(day: LiturgicalDay): SeasonDayContent | undefined {
  if (day.celebration) return undefined
  if (day.season === 'advento') return adventContent(day)
  if (day.season === 'natal') return christmasContent(day)
  if (day.season === 'quaresma') return lentContent(day)
  if (day.season === 'pascoa') return easterContent(day)
  if (day.season === 'comum') return ordinaryContent(day)
  return undefined
}
