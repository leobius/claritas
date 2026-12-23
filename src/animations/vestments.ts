import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import type { LiturgicalColor } from '../liturgy/types'

export const VESTMENT_HEX: Readonly<Record<LiturgicalColor, string>> = {
  verde: '#4f7a3a',
  roxo: '#5b3a7e',
  rosa: '#cf86a2',
  branco: '#f1e8d3',
  vermelho: '#a8302b',
  preto: '#2b2a2e',
}

export function vestmentOn(dayKey: string): string {
  return VESTMENT_HEX[liturgicalDay(fromIsoKey(dayKey)).color]
}
