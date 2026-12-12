import type { DayCard } from '../content/types'
import { APP_INVITE } from './appLinks'

const URL_PATTERN = /https?:\/\/[^\s)]+[^\s).,;]/

function sourceLine(fonte: string): string {
  const url = fonte.match(URL_PATTERN)?.[0]
  return url ?? fonte
}

export function shareMessage(card: Pick<DayCard, 'costumes'>): string {
  const sources = [...new Set(card.costumes.map((costume) => sourceLine(costume.fonte)))]
  const sourceBlock = sources.length === 0 ? [] : [sources.length > 1 ? `Fontes:\n${sources.join('\n')}` : `Fonte: ${sources[0]}`]
  return [...sourceBlock, APP_INVITE].join('\n\n')
}
