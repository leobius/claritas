import type { DayCard } from './types'

const LIST = new Intl.ListFormat('pt-BR', { type: 'conjunction' })

type Message = Pick<DayCard, 'costumes' | 'oracoes' | 'paraViverHoje' | 'pratica'>

function costumesLabel(count: number): string | undefined {
  if (count === 0) return undefined
  return count === 1 ? 'um costume' : 'costumes'
}

export function messageSummary({ costumes, oracoes, paraViverHoje, pratica }: Message): string {
  const parts = [costumesLabel(costumes.length), (paraViverHoje ?? pratica) && 'algo para viver', oracoes.length > 0 && 'orações']
  const text = LIST.format(parts.filter((part): part is string => Boolean(part)))
  return text.charAt(0).toUpperCase() + text.slice(1)
}
