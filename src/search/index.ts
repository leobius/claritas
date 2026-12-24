import { searchGroups, type SearchGroup, type SearchItem } from './catalog'
import { prepare, scoreOf, termsOf, type Prepared } from './match'

export type { SearchGroup, SearchItem } from './catalog'

export interface FoundGroup extends SearchGroup {
  readonly total: number
}

interface ReadyGroup {
  readonly group: SearchGroup
  readonly ready: readonly { readonly item: SearchItem; readonly words: Prepared }[]
}

export const SHOWN = 5
const WEAK = 1
const URGENT = 4

let index: readonly ReadyGroup[] | undefined

function readyIndex(): readonly ReadyGroup[] {
  index ??= searchGroups().map((group) => ({ group, ready: group.itens.map((item) => ({ item, words: prepare(item) })) }))
  return index
}

const weigh = ({ urgente }: SearchItem, score: number) => (urgente && score > 0 ? score + URGENT : score)

export function searchAll(query: string): readonly FoundGroup[] {
  const terms = termsOf(query)
  if (terms.join('').length < 2) return []
  const scored = readyIndex().map(({ group, ready }) => ({
    group,
    hits: ready.map(({ item, words }) => ({ item, score: weigh(item, scoreOf(words, terms)) })).filter(({ score }) => score > 0).toSorted((a, b) => b.score - a.score),
  }))
  const best = Math.max(...scored.flatMap(({ hits }) => hits.filter(({ item }) => !item.urgente).map(({ score }) => score)), 0)
  return scored
    .map(({ group, hits }) => ({ group, hits: best > WEAK ? hits.filter(({ score }) => score > WEAK) : hits }))
    .filter(({ hits }) => hits.length > 0)
    .toSorted((a, b) => b.hits[0].score - a.hits[0].score)
    .map(({ group, hits }) => ({ ...group, itens: hits.map(({ item }) => item), total: hits.length }))
}
