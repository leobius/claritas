import { paragraphOf, unitOf } from '../catechism/units'
import type { TopicId } from '../learn/topics'
import type { PathId } from '../paths/types'
import type { RosaryMysterySet } from '../prayers/types'
import type { DoorId } from '../saints/encontros'

export type Tab = 'hoje' | 'santos' | 'missario' | 'oracoes' | 'aprender'

export type DoorList = 'vivi' | 'sou'

export type Page =
  | { readonly kind: 'santo'; readonly id: string }
  | { readonly kind: 'encontro'; readonly id: string }
  | { readonly kind: 'santos' }
  | { readonly kind: 'portas'; readonly id: DoorList }
  | { readonly kind: 'porta'; readonly id: DoorId }
  | { readonly kind: 'evangelhos' }
  | { readonly kind: 'evangelho'; readonly data: string; readonly leitura?: string }
  | { readonly kind: 'jesus'; readonly id: string }
  | { readonly kind: 'imagens' }
  | { readonly kind: 'caminho'; readonly id: PathId }
  | { readonly kind: 'perguntas' }
  | { readonly kind: 'pergunta'; readonly id: string }
  | { readonly kind: 'tema'; readonly id: TopicId }
  | { readonly kind: 'canto'; readonly id: string }
  | { readonly kind: 'pessoas' }
  | { readonly kind: 'paroquia' }
  | { readonly kind: 'rotina' }
  | { readonly kind: 'convites' }
  | { readonly kind: 'junto' }
  | { readonly kind: 'convite'; readonly id: string }
  | { readonly kind: 'terco-juntos' }
  | { readonly kind: 'pedir-oracao' }
  | { readonly kind: 'rosario-vivo' }
  | { readonly kind: 'rezar-dezena'; readonly olhosFechados?: boolean }
  | { readonly kind: 'costumes' }
  | { readonly kind: 'glossario' }
  | { readonly kind: 'palavra'; readonly id: string }
  | { readonly kind: 'biblia'; readonly texto?: string }
  | { readonly kind: 'livro'; readonly id: string }
  | { readonly kind: 'capitulo'; readonly id: string; readonly versiculo?: number }
  | { readonly kind: 'catecismo'; readonly texto?: string }
  | { readonly kind: 'catecismo-tema'; readonly id: string }
  | { readonly kind: 'paragrafo'; readonly id: string }
  | { readonly kind: 'glossario-assunto'; readonly id: string }
  | { readonly kind: 'conta' }
  | { readonly kind: 'termos' }
  | { readonly kind: 'mural' }
  | { readonly kind: 'pedido'; readonly id: string }
  | { readonly kind: 'moderacao' }
  | { readonly kind: 'costume'; readonly id: string }
  | { readonly kind: 'ajuda' }
  | { readonly kind: 'buscar'; readonly texto?: string }
  | { readonly kind: 'pais' }
  | { readonly kind: 'calendario' }
  | { readonly kind: 'salvos' }
  | { readonly kind: 'ajustes' }
  | { readonly kind: 'devocao' }
  | { readonly kind: 'oracao'; readonly id: string }
  | { readonly kind: 'terco' }
  | { readonly kind: 'rezar-misterio'; readonly lugar: number }
  | { readonly kind: 'rezar-terco'; readonly olhosFechados?: boolean; readonly conjunto?: RosaryMysterySet['id'] }
  | { readonly kind: 'via-sacra' }
  | { readonly kind: 'rezar-via-sacra'; readonly curta?: boolean }
  | { readonly kind: 'tridentina'; readonly id: string }
  | { readonly kind: 'acompanhar-missa' }
  | { readonly kind: 'rezar-novena'; readonly id: string }
  | { readonly kind: 'guiada'; readonly id: string }
  | { readonly kind: 'especial'; readonly id: string; readonly parte?: string }

export interface TabView {
  readonly parte?: string
  readonly data?: string
}

export interface NavState {
  readonly tab: Tab
  readonly view?: TabView
  readonly visit?: number
  readonly stack: readonly Page[]
}

export const INITIAL_NAV: NavState = { tab: 'hoje', stack: [] }

function samePage(a: Page, b: Page): boolean {
  return a.kind === b.kind && ('id' in a ? a.id : '') === ('id' in b ? b.id : '')
}

function isExactly(a: Page, b: Page): boolean {
  const [from, to] = [Object.entries(a), new Map<string, unknown>(Object.entries(b))]
  return from.length === to.size && from.every(([key, value]) => to.get(key) === value)
}

export function openPage(state: NavState, page: Page): NavState {
  const top = state.stack[state.stack.length - 1]
  if (top && samePage(top, page)) return state
  const below = state.stack[state.stack.length - 2]
  if (below && isExactly(below, page)) return { ...state, stack: state.stack.slice(0, -1) }
  return { ...state, stack: [...state.stack, page] }
}

function listBelow(below: Page, page: Page): Page {
  if (below.kind === 'livro' && page.kind === 'capitulo') return { kind: 'livro', id: page.id.split(' ')[0] }
  if (below.kind === 'catecismo-tema' && page.kind === 'paragrafo') return { kind: 'catecismo-tema', id: String(unitOf(paragraphOf(page.id) ?? 1).from) }
  return below
}

export function replacePage(state: NavState, page: Page): NavState {
  const below = state.stack.slice(0, -1).map((item, index, { length }) => (index === length - 1 ? listBelow(item, page) : item))
  return openPage({ ...state, stack: below }, page)
}

export function selectTab(state: NavState, tab: Tab, view?: TabView): NavState {
  if (view) return { tab, view, visit: (state.visit ?? 0) + 1, stack: [] }
  if (state.tab === tab && state.stack.length === 0) return state
  return { tab, stack: [] }
}

export function goBack(state: NavState): NavState | null {
  if (state.stack.length > 0) return { ...state, stack: state.stack.slice(0, -1) }
  if (state.tab !== 'hoje') return INITIAL_NAV
  return null
}

export function currentPage(state: NavState): Page | undefined {
  return state.stack[state.stack.length - 1]
}
