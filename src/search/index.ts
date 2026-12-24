import { HELP_GROUP, searchGroups, type SearchGroup, type SearchItem } from './catalog'
import { isCallForHelp } from './crisis'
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

let index: readonly ReadyGroup[] | undefined

function readyIndex(): readonly ReadyGroup[] {
  index ??= searchGroups().map((group) => ({ group, ready: group.itens.map((item) => ({ item, words: prepare(item) })) }))
  return index
}

const isHelp = ({ leva }: SearchItem) => leva.tipo === 'pagina' && leva.page.kind === 'ajuda'

function withHelp(found: readonly FoundGroup[]): readonly FoundGroup[] {
  const others = found.map((group) => {
    const itens = group.itens.filter((item) => !isHelp(item))
    return { ...group, itens, total: itens.length }
  })
  return [{ ...HELP_GROUP, total: HELP_GROUP.itens.length }, ...others.filter(({ total }) => total > 0)]
}

export function searchAll(query: string): readonly FoundGroup[] {
  const found = searchIndex(query)
  return isCallForHelp(query) ? withHelp(found) : found
}

function searchIndex(query: string): readonly FoundGroup[] {
  const terms = termsOf(query)
  if (terms.reduce((size, [base]) => size + base.length, 0) < 2) return []
  const scored = readyIndex().map(({ group, ready }) => ({
    group,
    hits: ready.map(({ item, words }) => ({ item, score: scoreOf(words, terms) })).filter(({ score }) => score > 0).toSorted((a, b) => b.score - a.score),
  }))
  const best = Math.max(...scored.flatMap(({ hits }) => hits.map(({ score }) => score)), 0)
  return scored
    .map(({ group, hits }) => ({ group, hits: best > WEAK ? hits.filter(({ score }) => score > WEAK) : hits }))
    .filter(({ hits }) => hits.length > 0)
    .toSorted((a, b) => b.hits[0].score - a.hits[0].score)
    .map(({ group, hits }) => ({ ...group, itens: hits.map(({ item }) => item), total: hits.length }))
}
