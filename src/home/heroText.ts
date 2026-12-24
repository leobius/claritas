import { longDate, ownDayLabel, rankLabel, seasonalTitle, weekLine } from '../liturgy/labels'
import { shortCelebrationName } from '../liturgy/format'
import type { DayCard } from '../content/types'
import type { LiturgicalDay, Season } from '../liturgy/types'
import { greeting } from './greeting'

export type TitleSize = 'grande' | 'media' | 'pequena'

export interface HeroText {
  readonly lead: string
  readonly title: string
  readonly note: string
  readonly size: TitleSize
  readonly hook?: string
}

interface HeroContext {
  readonly isToday: boolean
  readonly hour: number
  readonly name: string
  readonly hook?: string
}

const LARGE_MAX = 20
const MEDIUM_MAX = 40
const GOSPEL_TITLES: ReadonlySet<Season> = new Set(['comum', 'pascoa'])

export function titleSize(title: string): TitleSize {
  if (title.length <= LARGE_MAX) return 'grande'
  return title.length <= MEDIUM_MAX ? 'media' : 'pequena'
}

function titleOf(card: DayCard): string {
  return card.destaque ? shortCelebrationName(card.destaque.name) : card.titulo
}

function noteOf(day: LiturgicalDay, card: DayCard): string {
  const own = card.destaque && ownDayLabel(card.destaque)
  if (own) return own
  const rank = card.destaque && card.destaque.rank !== 'devocao' ? rankLabel(card.destaque) : undefined
  const season = !card.destaque && day.isSunday ? seasonalTitle(day) : weekLine(day.season, day.week)
  return rank ? `${rank} · ${season}` : season
}

export function verbOf(day: LiturgicalDay, card: DayCard): string {
  if (!card.destaque) return GOSPEL_TITLES.has(day.season) ? 'Hoje no Evangelho' : 'Hoje na Igreja'
  return card.destaque.rank === 'devocao' ? 'Hoje se lembra' : 'Hoje a Igreja celebra'
}

export function heroText(day: LiturgicalDay, card: DayCard, { isToday, hour, name, hook }: HeroContext): HeroText {
  const title = titleOf(card)
  return {
    lead: isToday ? `${greeting(hour, name)}. ${verbOf(day, card)}` : longDate(day.date),
    title,
    note: noteOf(day, card),
    size: titleSize(title),
    hook,
  }
}
