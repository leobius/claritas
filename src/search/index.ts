import { referencesIn, type BibleReference } from '../bible/reference'
import { chapterTitle, placeId } from '../bible/books'
import { numbersIn, passageTitle } from '../bible/verses'
import { HELP_GROUP, searchGroups, type SearchGroup, type SearchGroupId, type SearchItem } from './catalog'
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
const YIELDS: Partial<Record<SearchGroupId, number>> = { palavras: 2, catecismo: 2.5 }

let index: readonly ReadyGroup[] | undefined

function readyIndex(): readonly ReadyGroup[] {
  index ??= searchGroups().map((group) => ({ group, ready: group.itens.map((item) => ({ item, words: prepare(item) })) }))
  return index
}

const isHelp = ({ leva }: SearchItem) => leva.tipo === 'pagina' && leva.page.kind === 'ajuda'

function onlyWhere(found: readonly FoundGroup[], keeps: (item: SearchItem) => boolean): readonly FoundGroup[] {
  return found.map((group) => ({ ...group, itens: group.itens.filter(keeps) })).flatMap((group) => (group.itens.length > 0 ? [{ ...group, total: group.itens.length }] : []))
}

function withHelp(found: readonly FoundGroup[]): readonly FoundGroup[] {
  return [{ ...HELP_GROUP, total: HELP_GROUP.itens.length }, ...onlyWhere(found, (item) => !isHelp(item))]
}

function referenceItem({ place, verses, note }: BibleReference): SearchItem {
  return {
    id: `ir-${placeId(place)}`,
    titulo: verses ? passageTitle({ place, verses: numbersIn(verses.join('-')) }) : chapterTitle(place),
    detalhe: note ?? 'Abrir na Bíblia',
    corpo: [],
    leva: { tipo: 'pagina', page: { kind: 'capitulo', id: placeId(place), versiculo: verses?.[0] } },
  }
}

function referenceGroup(query: string): readonly FoundGroup[] {
  const itens = referencesIn(query).map(referenceItem)
  return itens.length > 0 ? [{ id: 'biblia', titulo: 'Bíblia', itens, total: itens.length }] : []
}

export function searchAll(query: string, { hasCloud = false }: { readonly hasCloud?: boolean } = {}): readonly FoundGroup[] {
  const references = referenceGroup(query)
  const listed = onlyWhere(searchIndex(query), ({ pedeNuvem }) => hasCloud || !pedeNuvem)
  const found = [...references, ...listed.filter(({ id }) => references.length === 0 || id !== 'biblia')]
  return isCallForHelp(query) ? withHelp(found) : found
}

interface Hits {
  readonly group: SearchGroup
  readonly hits: readonly { readonly score: number }[]
}

function rankOf({ group, hits }: Hits): number {
  return hits[0].score - (YIELDS[group.id] ?? 0)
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
    .toSorted((a, b) => rankOf(b) - rankOf(a))
    .map(({ group, hits }) => ({ ...group, itens: hits.map(({ item }) => item), total: hits.length }))
}
