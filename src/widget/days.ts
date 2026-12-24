import { focusOf } from '../content/artLight'
import { dayCard } from '../content/dayCard'
import type { ArtImage } from '../content/images'
import { heroText, verbOf } from '../home/heroText'
import { liturgicalDay } from '../liturgy/calendar'
import { addDays, utc } from '../liturgy/dates'
import type { LiturgicalColor, LiturgicalDay } from '../liturgy/types'

export type WidgetDay = readonly [abertura: string, titulo: string, nota: string, cor: LiturgicalColor, pintura: string, focoX: number, focoY: number]

export const WIDGET_YEARS = [2026, 2027, 2028, 2029, 2030, 2031, 2032] as const

const FOLDER = '/imagens/'
const CENTER: readonly [number, number] = [50, 50]

function focusPair(art: ArtImage | undefined): readonly [number, number] {
  if (!art) return CENTER
  const [x, y] = focusOf(art).split(' ').map((part) => Math.round(Number.parseFloat(part)))
  return [x, y]
}

export function widgetDay(day: LiturgicalDay): WidgetDay {
  const card = dayCard(day)
  const { title, note } = heroText(day, card, { isToday: false, hour: 12, name: '' })
  const [x, y] = focusPair(card.arte)
  return [verbOf(day, card), title, note, day.color, card.arte?.arquivo.replace(FOLDER, '') ?? '', x, y]
}

export function widgetYear(year: number): Readonly<Record<string, WidgetDay>> {
  const length = new Date(Date.UTC(year, 1, 29)).getUTCMonth() === 1 ? 366 : 365
  const days = Array.from({ length }, (_, index) => liturgicalDay(addDays(utc(year, 1, 1), index)))
  return Object.fromEntries(days.map((day) => [day.key, widgetDay(day)]))
}

export function yearFile(year: number): string {
  return `{\n${Object.entries(widgetYear(year)).map(([key, value]) => `${JSON.stringify(key)}:${JSON.stringify(value)}`).join(',\n')}\n}\n`
}
